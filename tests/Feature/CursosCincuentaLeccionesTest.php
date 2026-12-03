<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

/**
 * Medicina, Gastronomía, Derecho, Arquitectura e Inglés General pasan a 50
 * lecciones con exámenes de etapa: la migración conserva el avance.
 */
class CursosCincuentaLeccionesTest extends TestCase
{
    use RefreshDatabase;

    private function migracion(): object
    {
        return require database_path('migrations/2026_12_03_000003_ampliar_cursos_a_50_lecciones.php');
    }

    /** Alumno del curso anterior: lecciones 1–5 completadas, práctica en la 6, un error y una personal. */
    private function rutaDelCursoAnterior(string $carrera): int
    {
        $usuario = User::factory()->create();
        $rutaId = DB::table('progreso_rutas')->insertGetId([
            'user_id' => $usuario->id, 'carrera' => $carrera, 'ubicacion_leccion' => 6,
            'created_at' => now(), 'updated_at' => now(),
        ]);
        $xp = [10, 15, 20, 20, 25];
        foreach (range(1, 5) as $i) {
            DB::table('progreso_lecciones')->insert([
                'progreso_ruta_id' => $rutaId, 'leccion_clave' => sprintf('%s-%02d', $carrera, $i),
                'completada' => true, 'orden' => $i - 1, 'xp' => $xp[$i - 1],
                'created_at' => now(), 'updated_at' => now(),
            ]);
        }
        DB::table('progreso_lecciones')->insert([
            ['progreso_ruta_id' => $rutaId, 'leccion_clave' => "{$carrera}-06", 'completada' => false, 'orden' => null,
                'xp' => 0, 'aciertos_primer_intento' => 4, 'total_ejercicios' => 5, 'created_at' => now(), 'updated_at' => now()],
            ['progreso_ruta_id' => $rutaId, 'leccion_clave' => 'p-1', 'completada' => true, 'orden' => 5,
                'xp' => 30, 'aciertos_primer_intento' => null, 'total_ejercicios' => null, 'created_at' => now(), 'updated_at' => now()],
        ]);
        $clave = "{$carrera}-06|opcion|Pregunta";
        DB::table('errores_ejercicios')->insert([
            'progreso_ruta_id' => $rutaId, 'leccion_clave' => "{$carrera}-06", 'leccion_titulo' => 'Tema 6',
            'clave' => $clave, 'clave_hash' => sha1($clave), 'ejercicio' => json_encode(['tipo' => 'opcion']),
            'created_at' => now(), 'updated_at' => now(),
        ]);

        return $rutaId;
    }

    private function leccion(int $rutaId, string $clave): ?object
    {
        return DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)->where('leccion_clave', $clave)->first();
    }

    public static function carreras(): array
    {
        return array_map(fn ($c) => [$c], ['medicina', 'gastronomia', 'derecho', 'arquitectura', 'general']);
    }

    #[DataProvider('carreras')]
    public function test_la_migracion_conserva_el_avance_y_aprueba_los_examenes(string $carrera): void
    {
        $rutaId = $this->rutaDelCursoAnterior($carrera);
        $this->migracion()->up();

        // 5 lecciones del curso anterior → 1–31 (A1, A2 y B1) con sus exámenes
        foreach (range(1, 31) as $i) {
            $this->assertTrue((bool) $this->leccion($rutaId, sprintf('%s-%03d', $carrera, $i))?->completada, "lección $i");
        }
        $this->assertNull($this->leccion($rutaId, "{$carrera}-032")?->completada ?: null);
        foreach ([1 => 20, 2 => 30, 3 => 40] as $n => $xp) {
            $examen = $this->leccion($rutaId, "{$carrera}-examen-{$n}");
            $this->assertTrue((bool) $examen->completada);
            $this->assertSame($xp, (int) $examen->xp);
        }
        $this->assertNull($this->leccion($rutaId, "{$carrera}-examen-4"));

        // Orden: lecciones 1–6, examen 1, 7–18, examen 2, 19–31, examen 3, personal
        $this->assertSame(6, (int) $this->leccion($rutaId, "{$carrera}-examen-1")->orden);
        $this->assertSame(33, (int) $this->leccion($rutaId, "{$carrera}-examen-3")->orden);
        $this->assertSame(34, (int) $this->leccion($rutaId, 'p-1')->orden);

        // Práctica y errores pasan a la lección del mismo tema (6 → 33); ubicación al inicio de la etapa
        $this->assertSame(4, (int) $this->leccion($rutaId, "{$carrera}-033")->aciertos_primer_intento);
        $this->assertSame("{$carrera}-033", DB::table('errores_ejercicios')->where('progreso_ruta_id', $rutaId)->value('leccion_clave'));
        $this->assertSame(32, (int) DB::table('progreso_rutas')->where('id', $rutaId)->value('ubicacion_leccion'));
        $this->assertSame(0, DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('leccion_clave', 'like', "{$carrera}-0_")->count());
    }

    public function test_la_migracion_se_puede_revertir(): void
    {
        $rutaId = $this->rutaDelCursoAnterior('medicina');
        $migracion = $this->migracion();
        $migracion->up();
        $migracion->down();

        foreach (range(1, 5) as $i) {
            $this->assertTrue((bool) $this->leccion($rutaId, sprintf('medicina-%02d', $i))->completada);
            $this->assertSame($i - 1, (int) $this->leccion($rutaId, sprintf('medicina-%02d', $i))->orden);
        }
        $this->assertSame(4, (int) $this->leccion($rutaId, 'medicina-06')->aciertos_primer_intento);
        $this->assertSame(5, (int) $this->leccion($rutaId, 'p-1')->orden);
        $this->assertSame(6, (int) DB::table('progreso_rutas')->where('id', $rutaId)->value('ubicacion_leccion'));
        $this->assertSame('medicina-06', DB::table('errores_ejercicios')->where('progreso_ruta_id', $rutaId)->value('leccion_clave'));
        $this->assertSame(0, DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where(fn ($q) => $q->where('leccion_clave', 'like', 'medicina-___')->orWhere('leccion_clave', 'like', 'medicina-examen-%'))->count());
    }

    public function test_las_otras_carreras_no_se_tocan(): void
    {
        $rutaId = $this->rutaDelCursoAnterior('sistemas');
        $this->migracion()->up();
        $this->assertTrue((bool) $this->leccion($rutaId, 'sistemas-01')->completada);
        $this->assertNull($this->leccion($rutaId, 'sistemas-001'));
    }
}
