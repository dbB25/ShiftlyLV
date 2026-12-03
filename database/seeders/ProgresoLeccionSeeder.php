<?php

namespace Database\Seeders;

use App\Models\ProgresoLeccion;
use Illuminate\Database\Seeder;

/**
 * Tabla progreso_lecciones: lecciones completadas, XP y resultados de ejercicios.
 * Los IDs y el XP coinciden con public/js/rutas-catalogo.js.
 *
 * Total: 45 XP en Sistemas (3 lecciones), 10 XP en Medicina (1 lección)
 * y una práctica sin terminar en General.
 */
class ProgresoLeccionSeeder extends Seeder
{
    public function run(): void
    {
        $lecciones = [
            // carrera, clave, completada, xp, aciertos, total, vidas, segundos, hace (días)
            // Sistemas: curso de 50 lecciones (etapa A1 = lecciones 1–6, 10 XP cada una)
            ['sistemas', 'sistemas-001', true, 10, 6, 6, 5, 80, 3],
            ['sistemas', 'sistemas-002', true, 10, 5, 6, 4, 120, 2],
            ['sistemas', 'sistemas-003', true, 10, 6, 6, 5, 95, 1],
            ['medicina', 'medicina-001', true, 10, 4, 6, 3, 140, 1],
            ['general', 'general-001', false, 0, 3, 6, 0, 110, 0],
        ];

        $orden = [];
        foreach ($lecciones as [$carrera, $clave, $completada, $xp, $aciertos, $total, $vidas, $segundos, $hace]) {
            $ruta = ProgresoRutaSeeder::ruta($carrera);

            ProgresoLeccion::updateOrCreate(
                ['progreso_ruta_id' => $ruta->id, 'leccion_clave' => $clave],
                [
                    'completada' => $completada,
                    'orden' => $completada ? ($orden[$carrera] = ($orden[$carrera] ?? -1) + 1) : null,
                    'xp' => $xp,
                    'aciertos_primer_intento' => $aciertos,
                    'total_ejercicios' => $total,
                    'vidas' => $vidas,
                    'duracion_seg' => $segundos,
                    'fuente' => 'local',
                    'practicada_en' => now()->subDays($hace)->setTime(18, 30),
                ]
            );
        }
    }
}
