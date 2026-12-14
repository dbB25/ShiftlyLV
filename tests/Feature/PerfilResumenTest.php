<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * El encabezado del perfil coincide con el Dashboard: mismo XP (incluye la
 * ubicación del diagnóstico) y el área de la carrera elegida al registrarse.
 */
class PerfilResumenTest extends TestCase
{
    use RefreshDatabase;

    public function test_el_perfil_muestra_el_xp_de_las_rutas_y_el_area_de_la_carrera(): void
    {
        $usuario = User::factory()->create(['carrera' => 'Medicina y Salud', 'area_profesional' => null]);
        $rutaId = DB::table('progreso_rutas')->insertGetId([
            'user_id' => $usuario->id, 'carrera' => 'medicina', 'created_at' => now(), 'updated_at' => now(),
        ]);
        // Ubicación del diagnóstico (lecciones 1–6 + examen A1) sin actividad diaria, y una práctica sin completar
        foreach (['medicina-001' => 10, 'medicina-002' => 10, 'medicina-examen-1' => 20, 'medicina-009' => 15] as $clave => $xp) {
            DB::table('progreso_lecciones')->insert([
                'progreso_ruta_id' => $rutaId, 'leccion_clave' => $clave, 'completada' => $clave !== 'medicina-009',
                'xp' => $xp, 'created_at' => now(), 'updated_at' => now(),
            ]);
        }

        $this->actingAs($usuario)->get('/perfil')
            ->assertOk()
            ->assertSee('40 XP')
            ->assertSee('Medicina · Estudiante ShiftlyLV')
            ->assertSee('<option value="Medicina" selected', false);
    }

    public function test_el_login_fallido_muestra_el_error_una_sola_vez(): void
    {
        User::factory()->create(['email' => 'alumno@shiftly.test']);

        $this->from('/login')->post('/login', ['email' => 'alumno@shiftly.test', 'password' => 'incorrecta'])
            ->assertRedirect('/login');

        $html = $this->get('/login')->getContent();
        $this->assertSame(1, substr_count($html, 'El correo o la contraseña son incorrectos.'));
    }
}
