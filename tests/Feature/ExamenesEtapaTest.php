<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * Exámenes obligatorios de etapa: quien ya terminó etapas no queda bloqueado
 * (la migración los da por aprobados) y el servidor guarda su resultado.
 */
class ExamenesEtapaTest extends TestCase
{
    use RefreshDatabase;

    private function migracion(): object
    {
        return require database_path('migrations/2026_12_03_000002_agregar_examenes_de_etapa.php');
    }

    /** Lecciones 1–20 de Sistemas completadas (A1 y A2 terminadas) y una personal. */
    private function rutaConAvance(): int
    {
        $usuario = User::factory()->create();
        $rutaId = DB::table('progreso_rutas')->insertGetId([
            'user_id' => $usuario->id, 'carrera' => 'sistemas', 'created_at' => now(), 'updated_at' => now(),
        ]);
        foreach (range(1, 20) as $i) {
            DB::table('progreso_lecciones')->insert([
                'progreso_ruta_id' => $rutaId, 'leccion_clave' => sprintf('sistemas-%03d', $i),
                'completada' => true, 'orden' => $i - 1, 'xp' => 10, 'created_at' => now(), 'updated_at' => now(),
            ]);
        }
        DB::table('progreso_lecciones')->insert([
            'progreso_ruta_id' => $rutaId, 'leccion_clave' => 'p-4', 'completada' => true, 'orden' => 20,
            'xp' => 30, 'created_at' => now(), 'updated_at' => now(),
        ]);

        return $rutaId;
    }

    private function claves(int $rutaId): array
    {
        return DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('completada', true)->orderBy('orden')->pluck('leccion_clave')->all();
    }

    public function test_las_etapas_terminadas_cuentan_como_examen_aprobado(): void
    {
        $rutaId = $this->rutaConAvance();
        $this->migracion()->up();

        $claves = $this->claves($rutaId);
        $this->assertCount(23, $claves);
        // El examen va justo después de la última lección de su etapa; la personal al final
        $this->assertSame('sistemas-examen-1', $claves[6]);
        $this->assertSame('sistemas-examen-2', $claves[19]);
        $this->assertSame('p-4', end($claves));
        $this->assertNotContains('sistemas-examen-3', $claves, 'La etapa B1 (19–31) no está terminada');
        $this->assertSame(30, (int) DB::table('progreso_lecciones')->where('leccion_clave', 'sistemas-examen-2')->value('xp'));

        // Se puede ejecutar dos veces sin duplicar
        $this->migracion()->up();
        $this->assertCount(23, $this->claves($rutaId));
    }

    public function test_la_migracion_de_examenes_se_puede_revertir(): void
    {
        $rutaId = $this->rutaConAvance();
        $this->migracion()->up();
        $this->migracion()->down();

        $claves = $this->claves($rutaId);
        $this->assertCount(21, $claves);
        $this->assertSame('sistemas-020', $claves[19]);
        $this->assertSame(0, DB::table('progreso_lecciones')->where('leccion_clave', 'like', 'sistemas-examen-%')->count());
    }

    public function test_las_lecciones_no_se_pueden_marcar_como_completadas_a_mano(): void
    {
        $usuario = User::factory()->create();
        foreach (['sistemas', 'medicina', 'derecho', 'gastronomia', 'arquitectura', 'general'] as $carrera) {
            $this->actingAs($usuario)->get("/ruta-{$carrera}")
                ->assertOk()
                ->assertDontSee('btnCompletarLeccion', false)
                ->assertDontSee('Completar Lección', false)
                ->assertSee('Empezar lección', false);
            $js = file_get_contents(public_path("js/ruta-{$carrera}.js"));
            $this->assertStringNotContainsString('completarLeccion', $js, $carrera);
        }
        // El examen para saltar exige más que el examen de etapa
        $this->assertStringContainsString('"aprobarSalto": 80', file_get_contents(public_path('js/rutas-catalogo.js')));
    }

    public function test_el_servidor_guarda_el_examen_aprobado_y_su_calificacion(): void
    {
        $usuario = User::factory()->create();
        $completadas = array_map(fn ($i) => sprintf('sistemas-%03d', $i), range(1, 6));

        $this->actingAs($usuario)->putJson('/progreso/rutas/sistemas', [
            'completadas' => [...$completadas, 'sistemas-examen-1'],
            'xp' => array_fill_keys($completadas, 10) + ['sistemas-examen-1' => 20],
            'ejercicios' => ['sistemas-examen-1' => ['aciertosPrimerIntento' => 8, 'total' => 10, 'vidas' => 3, 'fuente' => 'local']],
        ])->assertOk()->assertJson(['xp' => 80]);

        $this->assertDatabaseHas('progreso_lecciones', [
            'leccion_clave' => 'sistemas-examen-1', 'completada' => true, 'xp' => 20,
            'aciertos_primer_intento' => 8, 'total_ejercicios' => 10,
        ]);
        $this->actingAs($usuario)->getJson('/progreso')
            ->assertJsonPath('rutas.sistemas.ejercicios.sistemas-examen-1.aciertosPrimerIntento', 8);
    }
}
