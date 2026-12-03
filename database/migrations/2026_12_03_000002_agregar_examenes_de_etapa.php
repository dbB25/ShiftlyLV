<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Migrations\Migration;

/**
 * Exámenes obligatorios de etapa ("sistemas-examen-1" … "-5"): van después de
 * la última lección de cada etapa y, sin aprobarlos, la siguiente etapa queda
 * bloqueada (tools/generar-rutas → "examenes" en areas.py).
 *
 * Para no bloquear a quien ya avanzó: cada etapa que el alumno terminó por
 * completo (sus lecciones en secuencia desde la 1) cuenta como examen aprobado.
 * Ej.: lecciones 1–31 completadas → exámenes A1, A2 y B1 aprobados, sigue la 32.
 * El campo "orden" se rehace con el orden del árbol (lección, examen, …, personales).
 */
return new class extends Migration
{
    /** Carrera → última lección de cada etapa (A1 … C1). */
    private const FIN_DE_ETAPA = ['sistemas' => [6, 18, 31, 38, 50]];

    /** XP de cada examen (igual que XP_EXAMEN en tools/generar-rutas/generar.py). */
    public const XP_EXAMEN = [20, 30, 40, 50, 100];

    public function up(): void
    {
        DB::transaction(function () {
            foreach (self::FIN_DE_ETAPA as $carrera => $finales) {
                foreach (DB::table('progreso_rutas')->where('carrera', $carrera)->get() as $ruta) {
                    $this->aprobarEtapasTerminadas($ruta->id, $carrera, $finales);
                }
            }
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            foreach (self::FIN_DE_ETAPA as $carrera => $finales) {
                foreach (DB::table('progreso_rutas')->where('carrera', $carrera)->get() as $ruta) {
                    $this->quitarExamenes($ruta->id, $carrera, $finales);
                }
            }
        });
    }

    /**
     * Da por aprobado el examen de cada etapa terminada y rehace el orden.
     * También la usa la migración que amplía las demás carreras a 50 lecciones.
     */
    public function aprobarEtapasTerminadas(int $rutaId, string $carrera, array $finales): void
    {
        $hechas = $this->leccionesEnSecuencia($rutaId, $carrera);
        foreach ($finales as $i => $hasta) {
            if ($hechas >= $hasta) {
                $this->aprobarExamen($rutaId, "{$carrera}-examen-".($i + 1), self::XP_EXAMEN[$i]);
            }
        }
        $this->rehacerOrden($rutaId, $carrera, $finales);
    }

    /** Quita los exámenes de una ruta y rehace el orden (para revertir). */
    public function quitarExamenes(int $rutaId, string $carrera, array $finales): void
    {
        DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('leccion_clave', 'like', "{$carrera}-examen-%")->delete();
        $this->rehacerOrden($rutaId, $carrera, $finales);
    }

    /** Cuántas lecciones base (1, 2, 3…) tiene completadas sin saltos. */
    private function leccionesEnSecuencia(int $rutaId, string $carrera): int
    {
        $completadas = DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('completada', true)->pluck('leccion_clave')->flip();
        $n = 0;
        while ($completadas->has(sprintf('%s-%03d', $carrera, $n + 1))) {
            $n++;
        }

        return $n;
    }

    private function aprobarExamen(int $rutaId, string $clave, int $xp): void
    {
        $datos = ['completada' => true, 'xp' => $xp, 'updated_at' => now()];
        $consulta = DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)->where('leccion_clave', $clave);
        if ($consulta->exists()) {
            $consulta->update($datos);

            return;
        }
        DB::table('progreso_lecciones')->insert($datos + [
            'progreso_ruta_id' => $rutaId,
            'leccion_clave' => $clave,
            'orden' => null,
            'created_at' => now(),
        ]);
    }

    /** Orden del árbol: lección 1…N con cada examen tras su etapa; después las personales. */
    private function rehacerOrden(int $rutaId, string $carrera, array $finales): void
    {
        $filas = DB::table('progreso_lecciones')->where('progreso_ruta_id', $rutaId)
            ->where('completada', true)->orderBy('orden')->orderBy('id')->get(['id', 'leccion_clave', 'orden']);

        $posicion = function ($fila) use ($carrera, $finales) {
            $base = preg_quote($carrera, '/');
            if (preg_match("/^{$base}-(\\d{3})$/", $fila->leccion_clave, $m)) {
                return 2 * (int) $m[1];
            }
            if (preg_match("/^{$base}-examen-(\\d)$/", $fila->leccion_clave, $m) && isset($finales[$m[1] - 1])) {
                return 2 * $finales[$m[1] - 1] + 1;
            }

            return 10000 + (int) $fila->orden; // personales y otras, en su orden de antes
        };

        $ordenadas = $filas->sortBy(fn ($fila) => [$posicion($fila), $fila->id])->values();
        foreach ($ordenadas as $i => $fila) {
            if ((int) $fila->orden !== $i || $fila->orden === null) {
                DB::table('progreso_lecciones')->where('id', $fila->id)->update(['orden' => $i]);
            }
        }
    }
};
