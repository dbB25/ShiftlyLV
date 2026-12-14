<?php

namespace App\Http\Controllers;

use App\Http\Requests\PerfilRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class PerfilController extends Controller
{
    public function actualizar(PerfilRequest $request)
    {
        $datos = $request->validated();

        $usuario = Auth::user();

        $usuario->name = $datos['nombre'];
        $usuario->apellido = $datos['apellido'];
        $usuario->area_profesional = $datos['area_profesional'];

        $usuario->save();

        return back()->with(
            'success',
            '¡Tu perfil se actualizó correctamente!'
        );
    }

    /**
     * Derecho de acceso / portabilidad: descarga en JSON todos los datos
     * personales y de aprendizaje que ShiftlyLV guarda del usuario.
     */
    public function exportar(Request $request)
    {
        $usuario = $request->user()->load([
            'progresos',
            'progresoRutas.lecciones',
            'progresoRutas.errores',
            'actividadDiaria',
            'leccionesPersonalizadas',
            'diagnosticos',
            'practicasLibres',
        ]);

        $datos = [
            'generado_en' => now()->toIso8601String(),
            'aviso' => 'Copia de tus datos personales en ShiftlyLV (derecho de acceso, LFPDPPP / RGPD art. 15 y 20).',
            'cuenta' => $usuario->only([
                'id', 'name', 'apellido', 'email', 'carrera', 'area_profesional',
                'email_verified_at', 'terminos_aceptados_at', 'version_politicas',
                'created_at', 'updated_at',
            ]),
            'inicio_sesion_microsoft' => filled($usuario->azure_id),
            'progresos' => $usuario->progresos,
            'progreso_rutas' => $usuario->progresoRutas,
            'actividad_diaria' => $usuario->actividadDiaria,
            'lecciones_personalizadas' => $usuario->leccionesPersonalizadas,
            'diagnosticos' => $usuario->diagnosticos,
            'practicas_libres' => $usuario->practicasLibres,
        ];

        return response()->streamDownload(
            fn () => print(json_encode($datos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)),
            'shiftly-mis-datos-'.now()->format('Y-m-d').'.json',
            ['Content-Type' => 'application/json; charset=UTF-8']
        );
    }

    /**
     * Derecho de cancelación: elimina la cuenta y, por las llaves foráneas con
     * cascadeOnDelete, todo su progreso, diagnósticos y lecciones personalizadas.
     */
    public function eliminar(Request $request)
    {
        $request->validate([
            'confirmacion' => ['required', 'in:ELIMINAR'],
        ], [
            'confirmacion.required' => 'Escribe ELIMINAR para confirmar.',
            'confirmacion.in' => 'Escribe ELIMINAR en mayúsculas para confirmar.',
        ]);

        $usuario = $request->user();

        // Primero se cierra la sesión: Auth::logout() guarda un nuevo remember_token
        // en el modelo y, si ya estuviera borrado, Eloquent volvería a insertarlo.
        Auth::logout();

        DB::transaction(function () use ($usuario) {
            DB::table('password_reset_tokens')->where('email', $usuario->email)->delete();
            DB::table('sessions')->where('user_id', $usuario->id)->delete();
            $usuario->delete();
        });

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/')->with('cuenta_eliminada', true);
    }
}
