<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * Curso de Sistemas de 50 lecciones: migración del avance del curso
 * anterior (8 lecciones) y rechazo de IDs que ya no existen.
 */
class CursoSistemasTest extends TestCase
{
    use RefreshDatabase;

    private function migracion(): object
    {
        return require database_path('migrations/2026_12_03_000001_ampliar_curso_sistemas_a_50_lecciones.php');
    }

    /** Alumno del curso anterior: lecciones 1–5 completadas (ubicado en B2) y práctica en la 6. */
    private function rutaDelCursoAnterior(): int
    {
        $usuario = User::factory()->create();
        $rutaId = DB::table('progreso_rutas')->insertGetId([
            'user_id' => $usuario->id, 'carrera' => 'sistemas', 'ubicacion_leccion' => 6,
            'created_at' => now(), 'updated_at' => now(),
        ]);
        $xp = [10, 15, 20, 20, 25];
        foreach (range(1, 5) as $i) {
            DB::table('progreso_lecciones')->insert([
                'progreso_ruta_id' => $rutaId, 'leccion_clave' => sprintf('sistemas-%02d', $i),
                'completada' => true, 'orden' => $i - 1, 'xp' => $xp[$i - 1],
                'created_at' => now(), 'updated_at' => now(),
            ]);
        }
        DB::table('progreso_lecciones')->insert([
            ['progreso_ruta_id' => $rutaId, 'leccion_clave' => 'sistemas-06', 'completada' => false, 'orden' => null,
                'xp' => 0, 'aciertos_primer_intento' => 4, 'total_ejercicios' => 5, 'created_at' => now(), 'updated_at' => now()],
            ['progreso_ruta_id' => $rutaId, 'leccion_clave' => 'p-1', 'completada' => true, 'orden' => 5,
                'xp' => 30, 'aciertos_primer_intento' => null, 'total_ejercicios' => null, 'created_at' => now(), 'updated_at' => now()],
        ]);
        $clave = 'sistemas-06|opcion|Add a ___ on line 42';
        DB::table('errores_ejercicios')->insert([
            'progreso_ruta_id' => $rutaId, 'leccion_clave' => 'sistemas-06', 'leccion_titulo' => 'Debugging',
            'clave' => $clave, 'clave_hash' => sha1($clave), 'ejercicio' => json_encode(['tipo' => 'opcion']),
            'created_at' => now(), 'updated_at' => now(),
        ]);

        return $rutaId;
    }

    private function leccion(int $rutaId, string $clave): ?object
    {
        return DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)->where('leccion_clave', $clave)->first();
    }

    public function test_la_migracion_conserva_el_punto_del_recorrido_a1_c1(): void
    {
        $rutaId = $this->rutaDelCursoAnterior();
        $this->migracion()->up();

        // 5 lecciones del curso anterior (B2) → lecciones 1–31 completadas, sigue la 32 (B2)
        $completadas = DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('completada', true)->where('leccion_clave', 'like', 'sistemas-%')->orderBy('orden')->pluck('leccion_clave')->all();
        $this->assertSame(array_map(fn ($i) => sprintf('sistemas-%03d', $i), range(1, 31)), $completadas);
        $this->assertSame(0, DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('leccion_clave', 'like', 'sistemas-0__')->whereRaw('length(leccion_clave) = 11')->count());

        // XP de la etapa de cada lección
        $this->assertSame(10, (int) $this->leccion($rutaId, 'sistemas-006')->xp);
        $this->assertSame(15, (int) $this->leccion($rutaId, 'sistemas-018')->xp);
        $this->assertSame(20, (int) $this->leccion($rutaId, 'sistemas-031')->xp);

        // La práctica de Debugging (antes la 6) pasa a la 33 y sigue sin completar
        $debugging = $this->leccion($rutaId, 'sistemas-033');
        $this->assertSame(4, (int) $debugging->aciertos_primer_intento);
        $this->assertFalse((bool) $debugging->completada);

        // La personalizada va después del curso base; ubicación y errores se traducen
        $this->assertSame(31, (int) $this->leccion($rutaId, 'p-1')->orden);
        $this->assertSame(32, (int) DB::table('progreso_rutas')->where('id', $rutaId)->value('ubicacion_leccion'));
        $error = DB::table('errores_ejercicios')->where('progreso_ruta_id', $rutaId)->first();
        $this->assertSame('sistemas-033', $error->leccion_clave);
        $this->assertSame('sistemas-033|opcion|Add a ___ on line 42', $error->clave);
        $this->assertSame(sha1($error->clave), $error->clave_hash);
    }

    public function test_la_migracion_se_puede_revertir(): void
    {
        $rutaId = $this->rutaDelCursoAnterior();
        $this->migracion()->up();
        $this->migracion()->down();

        $completadas = DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('completada', true)->where('leccion_clave', 'like', 'sistemas-%')->orderBy('orden')->pluck('leccion_clave')->all();
        $this->assertSame(['sistemas-01', 'sistemas-02', 'sistemas-03', 'sistemas-04', 'sistemas-05'], $completadas);
        $this->assertSame(4, (int) $this->leccion($rutaId, 'sistemas-06')->aciertos_primer_intento);
        $this->assertSame(5, (int) $this->leccion($rutaId, 'p-1')->orden);
        $this->assertSame(6, (int) DB::table('progreso_rutas')->where('id', $rutaId)->value('ubicacion_leccion'));
        $this->assertSame('sistemas-06', DB::table('errores_ejercicios')->where('progreso_ruta_id', $rutaId)->value('leccion_clave'));
    }

    public function test_el_servidor_rechaza_ids_del_curso_anterior_en_sistemas(): void
    {
        $usuario = User::factory()->create();

        $this->actingAs($usuario)
            ->putJson('/progreso/rutas/sistemas', ['completadas' => ['sistemas-01', 'sistemas-02']])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('completadas');

        $this->actingAs($usuario)
            ->putJson('/progreso/rutas/sistemas', ['completadas' => [], 'ejercicios' => ['sistemas-06' => ['total' => 5]]])
            ->assertUnprocessable();

        // Los IDs nuevos se aceptan; las demás carreras también pasaron a 50 lecciones
        $this->actingAs($usuario)
            ->putJson('/progreso/rutas/sistemas', ['completadas' => ['sistemas-001'], 'xp' => ['sistemas-001' => 10]])
            ->assertOk();
        $this->actingAs($usuario)
            ->putJson('/progreso/rutas/medicina', ['completadas' => ['medicina-01'], 'xp' => ['medicina-01' => 10]])
            ->assertUnprocessable();
        $this->actingAs($usuario)
            ->putJson('/progreso/rutas/medicina', ['completadas' => ['medicina-001'], 'xp' => ['medicina-001' => 10]])
            ->assertOk();
    }
}
