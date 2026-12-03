<?php

namespace Database\Seeders;

use App\Models\ErrorEjercicio;
use Illuminate\Database\Seeder;

/**
 * Tabla errores_ejercicios: dos retos fallados de la lección 2 de Sistemas,
 * tomados de public/js/ejercicios-sistemas.js, para probar el modo repaso.
 */
class ErrorEjercicioSeeder extends Seeder
{
    public function run(): void
    {
        $ruta = ProgresoRutaSeeder::ruta('sistemas');
        $leccion = 'sistemas-003';
        $titulo = 'Software y aplicaciones';

        $ejercicios = [
            [
                'tipo' => 'opcion',
                'enunciado' => 'Elige el término que completa la frase',
                'frase' => 'Chrome is a web ___.',
                'opciones' => ['browser', 'app', 'update', 'operating system'],
                'correcta' => 0,
                'explicacion' => '«Browser» = navegador. Chrome, Firefox y Edge son navegadores web.',
            ],
            [
                'tipo' => 'completar',
                'enunciado' => 'Completa la frase con el término correcto',
                'antes' => 'There is a new',
                'despues' => 'today.',
                'respuestas' => ['update'],
                'pista' => 'Significa «actualización» y empieza con «up…».',
                'explicacion' => '«Update» = actualización. Hoy hay una actualización nueva.',
            ],
        ];

        foreach ($ejercicios as $ejercicio) {
            // Misma firma que claveEjercicio() en ejercicios-leccion.js
            $firma = $ejercicio['frase'] ?? $ejercicio['antes'];
            $clave = "{$leccion}|{$ejercicio['tipo']}|{$firma}";

            ErrorEjercicio::updateOrCreate(
                ['progreso_ruta_id' => $ruta->id, 'clave_hash' => sha1($clave)],
                [
                    'leccion_clave' => $leccion,
                    'leccion_titulo' => $titulo,
                    'clave' => $clave,
                    'ejercicio' => $ejercicio,
                    'fallado_en' => now()->subDays(2)->setTime(18, 32),
                ]
            );
        }
    }
}
