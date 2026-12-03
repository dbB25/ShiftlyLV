<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * La ruta de Sistemas y TI pasa de 8 lecciones ("sistemas-01" … "-08") a un
 * curso de 50 lecciones en 5 etapas ("sistemas-001" … "-050"):
 *   A1 1–6 · A2 7–18 · B1 19–31 · B2 32–38 · C1 39–50.
 *
 * - Avance: quien había completado en orden N lecciones del curso anterior
 *   conserva el mismo punto del recorrido A1 → C1 (COMPLETADAS_EQUIVALENTES).
 *   Ej.: 5 lecciones (ubicado en B2) → lecciones 1–31 completadas, sigue la 32.
 * - Resultados de ejercicios y errores para repaso: pasan a la lección nueva
 *   con el mismo tema (TEMA_EQUIVALENTE).
 * - Lección de ubicación del diagnóstico: se traduce al inicio de la etapa.
 */
return new class extends Migration
{
    /** N lecciones completadas del curso anterior → lecciones completadas del nuevo. */
    private const COMPLETADAS_EQUIVALENTES = [0, 6, 12, 18, 25, 31, 38, 44, 50];

    /** Lección anterior → lección nueva con el mismo tema (y ejercicios escritos a mano). */
    private const TEMA_EQUIVALENTE = [1 => 1, 2 => 7, 3 => 9, 4 => 19, 5 => 22, 6 => 33, 7 => 39, 8 => 50];

    public function up(): void
    {
        DB::transaction(function () {
            foreach ($this->rutasDeSistemas() as $ruta) {
                $this->migrarRuta($ruta);
            }
        });
    }

    public function down(): void
    {
        DB::transaction(function () {
            foreach ($this->rutasDeSistemas() as $ruta) {
                $this->revertirRuta($ruta);
            }
        });
    }

    /** XP de la lección nueva según su etapa (igual que tools/generar-rutas). */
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

    private function rutasDeSistemas()
    {
        return DB::table('progreso_rutas')->where('carrera', 'sistemas')->get();
    }

    private function migrarRuta(object $ruta): void
    {
        $lecciones = DB::table('progreso_lecciones')->where('progreso_ruta_id', $ruta->id)->get();
        $viejas = $lecciones->filter(fn ($l) => preg_match('/^sistemas-0[1-8]$/', $l->leccion_clave))
            ->keyBy('leccion_clave');

        // Lecciones del curso anterior completadas en orden
        $n = 0;
        while ($n < 8 && ($viejas[sprintf('sistemas-%02d', $n + 1)]->completada ?? false)) {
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
                'leccion_clave' => $this->claveNueva($clave),
                'completada' => false,
                'orden' => null,
                'xp' => 0,
            ]);
        }

        // Avance equivalente: lecciones 1..m completadas
        for ($i = 1; $i <= $m; $i++) {
            $this->marcarCompletada($ruta->id, sprintf('sistemas-%03d', $i), $i - 1, self::xpDeLeccion($i));
        }

        $this->cambiarErrores($ruta->id, '/^(sistemas-0[1-8])\|/', fn ($clave) => $this->claveNueva($clave));

        if ($ruta->ubicacion_leccion) {
            $numero = min(8, max(1, (int) $ruta->ubicacion_leccion));
            DB::table('progreso_rutas')->where('id', $ruta->id)
                ->update(['ubicacion_leccion' => self::COMPLETADAS_EQUIVALENTES[$numero - 1] + 1]);
        }
    }

    private function revertirRuta(object $ruta): void
    {
        $lecciones = DB::table('progreso_lecciones')->where('progreso_ruta_id', $ruta->id)->get();
        $nuevas = $lecciones->filter(fn ($l) => preg_match('/^sistemas-\d{3}$/', $l->leccion_clave))
            ->keyBy('leccion_clave');

        $m = 0;
        while ($m < 50 && ($nuevas[sprintf('sistemas-%03d', $m + 1)]->completada ?? false)) {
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
                    'leccion_clave' => sprintf('sistemas-%02d', $temaAnterior[$numero]),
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
            $this->marcarCompletada($ruta->id, sprintf('sistemas-%02d', $i), $i - 1, $xpAnterior[$i - 1]);
        }

        DB::table('progreso_lecciones')
            ->where('progreso_ruta_id', $ruta->id)
            ->where('leccion_clave', 'like', 'p-%')
            ->whereNotNull('orden')
            ->where('orden', '>=', $m)
            ->update(['orden' => DB::raw('orden - '.($m - $n))]);

        $this->cambiarErrores($ruta->id, '/^(sistemas-\d{3})\|/', function ($clave) use ($temaAnterior) {
            $numero = (int) substr($clave, -3);

            return isset($temaAnterior[$numero]) ? sprintf('sistemas-%02d', $temaAnterior[$numero]) : $clave;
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

    private function claveNueva(string $claveVieja): string
    {
        return sprintf('sistemas-%03d', self::TEMA_EQUIVALENTE[(int) substr($claveVieja, -2)]);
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
