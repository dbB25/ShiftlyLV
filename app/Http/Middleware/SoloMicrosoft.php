<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Protege el panel de gestión en el SERVIDOR (no basta con ocultar enlaces):
 *  1) la cuenta debe estar vinculada a Microsoft (tiene azure_id),
 *  2) la sesión actual debe haberse abierto con Microsoft (pasó por su MFA), y
 *  3) la cuenta debe estar en la lista de administradores (GESTION_ADMINS).
 *
 * Sin el punto 3, cualquier persona del tenant de Microsoft (todo el alumnado
 * de la organización) podía crear, editar y borrar lecciones y ejercicios.
 */
class SoloMicrosoft
{
    public function handle(Request $request, Closure $next): Response
    {
        $usuario = $request->user();

        $esMicrosoft = $usuario
            && filled($usuario->azure_id)
            && $request->session()->get('login_microsoft') === $usuario->azure_id;

        if (! $esMicrosoft) {
            return redirect()->route('microsoft.redirect')
                ->with('error', 'El panel de gestión requiere iniciar sesión con Microsoft.');
        }

        // Entró con Microsoft pero no es administrador: 403, nunca otro redirect (evita bucles).
        abort_unless(self::esAdministrador($usuario), 403, 'Tu cuenta no tiene permiso para administrar contenidos.');

        return $next($request);
    }

    /**
     * La lista sale de config/shiftly.php (variable GESTION_ADMINS del .env):
     * correos o identificadores de objeto (oid) de Microsoft separados por comas.
     * Lista vacía = nadie entra (cerrado por defecto).
     */
    public static function esAdministrador($usuario): bool
    {
        if (! $usuario || blank($usuario->azure_id)) {
            return false;
        }

        $permitidos = array_map(
            fn ($valor) => mb_strtolower(trim((string) $valor)),
            (array) config('shiftly.gestion_admins', [])
        );

        return in_array(mb_strtolower((string) $usuario->email), $permitidos, true)
            || in_array(mb_strtolower((string) $usuario->azure_id), $permitidos, true);
    }
}
