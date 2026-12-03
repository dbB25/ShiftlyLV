<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Medicina, Gastronomía, Derecho, Arquitectura e Inglés General pasan, igual
 * que Sistemas (2026_12_03_000001), de 8 lecciones ("medicina-01" … "-08") a
 * un curso de 50 lecciones en 5 etapas ("medicina-001" … "-050") con examen
 * obligatorio al final de cada etapa:
 *   A1 1–6 · A2 7–18 · B1 19–31 · B2 32–38 · C1 39–50.
 *
 * - Avance: quien había completado en orden N lecciones del curso anterior
 *   conserva el mismo punto del recorrido A1 → C1 (COMPLETADAS_EQUIVALENTES),
 *   y cada etapa terminada cuenta como examen aprobado.
 *   Ej.: 5 lecciones → lecciones 1–31 y exámenes A1, A2 y B1, sigue la 32.
 * - Resultados de ejercicios y errores para repaso: pasan a la lección nueva
 *   con el mismo tema (TEMA_EQUIVALENTE), donde siguen los ejercicios escritos a mano.
 * - Lección de ubicación del diagnóstico: se traduce al inicio de la etapa.
 */
return new class extends Migration
{
    private const CARRERAS = ['medicina', 'gastronomia', 'derecho', 'arquitectura', 'general'];

    /** Última lección de cada etapa (A1 … C1). */
    private const FIN_DE_ETAPA = [6, 18, 31, 38, 50];

    /** N lecciones completadas del curso anterior → lecciones completadas del nuevo. */
    private const COMPLETADAS_EQUIVALENTES = [0, 6, 12, 18, 25, 31, 38, 44, 50];

    /** Lección anterior → lección nueva con el mismo tema (y ejercicios escritos a mano). */
    private const TEMA_EQUIVALENTE = [1 => 1, 2 => 7, 3 => 9, 4 => 19, 5 => 22, 6 => 33, 7 => 39, 8 => 50];

    public function up(): void
    {
        $examenes = $this->examenes();
        DB::transaction(function () use ($examenes) {
            foreach (self::CARRERAS as $carrera) {
                foreach (DB::table('progreso_rutas')->where('carrera', $carrera)->get() as $ruta) {
                    $this->migrarRuta($ruta, $carrera);
                    $examenes->aprobarEtapasTerminadas($ruta->id, $carrera, self::FIN_DE_ETAPA);
                }
            }
        });
    }

    public function down(): void
    {
        $examenes = $this->examenes();
        DB::transaction(function () use ($examenes) {
            foreach (self::CARRERAS as $carrera) {
                foreach (DB::table('progreso_rutas')->where('carrera', $carrera)->get() as $ruta) {
                    $examenes->quitarExamenes($ruta->id, $carrera, self::FIN_DE_ETAPA);
                    $this->revertirRuta(DB::table('progreso_rutas')->find($ruta->id), $carrera);
                }
            }
        });
    }

    /** La migración de exámenes de etapa (aprueba los de etapas terminadas y rehace el orden). */
    private function examenes(): object
    {
        return require __DIR__.'/2026_12_03_000002_agregar_examenes_de_etapa.php';
    }

    public static function xpDeLeccion(int $numero): int
    {
        return match (true) {
            $numero === 50 => 50,
            $numero <= 6 => 10,
            $numero <= 18 => 15,
            $numero <= 31 => 20,
            $numero <= 38 => 25,
            default => 30,
        };
    }

    private function migrarRuta(object $ruta, string $c): void
    {
        $lecciones = DB::table('progreso_lecciones')->where('progreso_ruta_id', $ruta->id)->get();
        $viejas = $lecciones->filter(fn ($l) => preg_match('/^'.$c.'-0[1-8]$/', $l->leccion_clave))
            ->keyBy('leccion_clave');

        // Lecciones del curso anterior completadas en orden
        $n = 0;
        while ($n < 8 && ($viejas[sprintf('%s-%02d', $c, $n + 1)]->completada ?? false)) {
            $n++;
        }
        $m = self::COMPLETADAS_EQUIVALENTES[$n];

        // Las personalizadas completadas van después del curso base
        DB::table('progreso_lecciones')
            ->where('progreso_ruta_id', $ruta->id)
            ->where('leccion_clave', 'like', 'p-%')
            ->whereNotNull('orden')
            ->update(['orden' => DB::raw('orden + '.($m - $n))]);

        // Resultados de ejercicios → lección nueva del mismo tema
        foreach ($viejas as $clave => $fila) {
            DB::table('progreso_lecciones')->where('id', $fila->id)->update([
                'leccion_clave' => $this->claveNueva($clave, $c),
                'completada' => false,
                'orden' => null,
                'xp' => 0,
            ]);
        }

        // Avance equivalente: lecciones 1..m completadas
        for ($i = 1; $i <= $m; $i++) {
            $this->marcarCompletada($ruta->id, sprintf('%s-%03d', $c, $i), $i - 1, self::xpDeLeccion($i));
        }

        $this->cambiarErrores($ruta->id, '/^('.$c.'-0[1-8])\|/', fn ($clave) => $this->claveNueva($clave, $c));

        if ($ruta->ubicacion_leccion) {
            $numero = min(8, max(1, (int) $ruta->ubicacion_leccion));
            DB::table('progreso_rutas')->where('id', $ruta->id)
                ->update(['ubicacion_leccion' => self::COMPLETADAS_EQUIVALENTES[$numero - 1] + 1]);
        }
    }

    private function revertirRuta(object $ruta, string $c): void
    {
        $lecciones = DB::table('progreso_lecciones')->where('progreso_ruta_id', $ruta->id)->get();
        $nuevas = $lecciones->filter(fn ($l) => preg_match('/^'.$c.'-\d{3}$/', $l->leccion_clave))
            ->keyBy('leccion_clave');

        $m = 0;
        while ($m < 50 && ($nuevas[sprintf('%s-%03d', $c, $m + 1)]->completada ?? false)) {
            $m++;
        }
        $n = 0;
        while ($n < 8 && self::COMPLETADAS_EQUIVALENTES[$n + 1] <= $m) {
            $n++;
        }

        $temaAnterior = array_flip(self::TEMA_EQUIVALENTE);
        foreach ($nuevas as $clave => $fila) {
            $numero = (int) substr($clave, -3);
            if (isset($temaAnterior[$numero])) {
                DB::table('progreso_lecciones')->where('id', $fila->id)->update([
                    'leccion_clave' => sprintf('%s-%02d', $c, $temaAnterior[$numero]),
                    'completada' => false,
                    'orden' => null,
                    'xp' => 0,
                ]);
            } else {
                DB::table('progreso_lecciones')->where('id', $fila->id)->delete();
            }
        }

        $xpAnterior = [10, 15, 20, 20, 25, 25, 30, 50];
        for ($i = 1; $i <= $n; $i++) {
            $this->marcarCompletada($ruta->id, sprintf('%s-%02d', $c, $i), $i - 1, $xpAnterior[$i - 1]);
        }

        DB::table('progreso_lecciones')
            ->where('progreso_ruta_id', $ruta->id)
            ->where('leccion_clave', 'like', 'p-%')
            ->whereNotNull('orden')
            ->where('orden', '>=', $m)
            ->update(['orden' => DB::raw('orden - '.($m - $n))]);

        $this->cambiarErrores($ruta->id, '/^('.$c.'-\d{3})\|/', function ($clave) use ($temaAnterior, $c) {
            $numero = (int) substr($clave, -3);

            return isset($temaAnterior[$numero]) ? sprintf('%s-%02d', $c, $temaAnterior[$numero]) : $clave;
        });

        if ($ruta->ubicacion_leccion) {
            $completadas = (int) $ruta->ubicacion_leccion - 1;
            $anterior = 1;
            foreach (self::COMPLETADAS_EQUIVALENTES as $i => $equivalente) {
                if ($i < 8 && $equivalente <= $completadas) {
                    $anterior = $i + 1;
                }
            }
            DB::table('progreso_rutas')->where('id', $ruta->id)->update(['ubicacion_leccion' => $anterior]);
        }
    }

    private function claveNueva(string $claveVieja, string $c): string
    {
        return sprintf('%s-%03d', $c, self::TEMA_EQUIVALENTE[(int) substr($claveVieja, -2)]);
    }

    private function marcarCompletada(int $rutaId, string $clave, int $orden, int $xp): void
    {
        $existe = DB::table('progreso_lecciones')
            ->where('progreso_ruta_id', $rutaId)->where('leccion_clave', $clave)->exists();
        $datos = ['completada' => true, 'orden' => $orden, 'xp' => $xp, 'updated_at' => now()];

        if ($existe) {
            DB::table('progreso_lecciones')
                ->where('progreso_ruta_id', $rutaId)->where('leccion_clave', $clave)->update($datos);
        } else {
            DB::table('progreso_lecciones')->insert($datos + [
                'progreso_ruta_id' => $rutaId,
                'leccion_clave' => $clave,
                'created_at' => now(),
            ]);
        }
    }

    /** Cambia la lección de cada error guardado (y su firma, que empieza con el ID). */
    private function cambiarErrores(int $rutaId, string $patron, callable $nuevaClave): void
    {
        $errores = DB::table('errores_ejercicios')->where('progreso_ruta_id', $rutaId)->get();
        foreach ($errores as $error) {
            if (! preg_match($patron, $error->clave, $m)) {
                continue;
            }
            $leccion = $nuevaClave($m[1]);
            $clave = $leccion.substr($error->clave, strlen($m[1]));
            $hash = sha1($clave);

            // Si ya existe ese mismo error en la lección nueva, se conserva uno solo
            $duplicado = DB::table('errores_ejercicios')
                ->where('progreso_ruta_id', $rutaId)->where('clave_hash', $hash)->where('id', '!=', $error->id)->exists();
            if ($duplicado) {
                DB::table('errores_ejercicios')->where('id', $error->id)->delete();

                continue;
            }

            DB::table('errores_ejercicios')->where('id', $error->id)->update([
                'leccion_clave' => $leccion,
                'clave' => $clave,
                'clave_hash' => $hash,
            ]);
        }
    }
};
