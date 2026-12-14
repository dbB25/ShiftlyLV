<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

/**
 * Datos de prueba de todas las tablas, con el alumno prueba@shiftly.com
 * (contraseña Password123). Se puede correr varias veces sin duplicar datos.
 *
 *   php artisan db:seed                        → todas las tablas
 *   php artisan db:seed --class=DiagnosticoSeeder   → solo una tabla
 *
 * En producción (APP_ENV=production) solo se carga el contenido: áreas,
 * lecciones, términos y ejercicios. El alumno de prueba y su avance no se
 * crean, porque su contraseña es pública en el README.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Contenido del panel de gestión
        $this->call([
            AreaSeeder::class,
            LeccionSeeder::class,
            TerminoSeeder::class,
            EjercicioSeeder::class,
        ]);

        if (app()->isProduction()) {
            return;
        }

        $this->call([
            // Alumno de prueba
            UsuarioSeeder::class,
            ProgresoSeeder::class,

            // Avance del alumno en las rutas (el orden importa por las llaves foráneas)
            ProgresoRutaSeeder::class,
            ProgresoLeccionSeeder::class,
            ErrorEjercicioSeeder::class,
            ActividadDiariaSeeder::class,
            LeccionPersonalizadaSeeder::class,
            PracticaLibreSeeder::class,
            DiagnosticoSeeder::class,
        ]);
    }
}
