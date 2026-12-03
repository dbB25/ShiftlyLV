<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RegistroController;
use App\Http\Controllers\LoginController;
use App\Http\Controllers\PerfilController;
use App\Http\Controllers\RecuperarPasswordController;
use App\Http\Controllers\EjercicioController;
use App\Http\Controllers\LeccionController;
use App\Http\Controllers\ContactoController;
use App\Http\Controllers\LeccionPersonalizadaController;
use App\Http\Controllers\ProgresoController;
use App\Http\Controllers\MicrosoftLoginController;

/*
|--------------------------------------------------------------------------
| 1. PAGINAS PUBLICAS
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return view('html.index.index');
})->name('index');

Route::get('/contacto', [ContactoController::class, 'index'])
    ->name('contacto');

Route::post('/contacto', [ContactoController::class, 'enviar'])
    ->middleware('throttle:5,1') // evita usar el formulario para enviar correos masivos
    ->name('contacto.enviar');

Route::get('/servicios', function () {
    return view('html.index.servicios');
})->name('servicios');

// Documentos legales
Route::view('/privacidad', 'html.legal.privacidad')->name('legal.privacidad');
Route::view('/terminos', 'html.legal.terminos')->name('legal.terminos');
Route::view('/cookies', 'html.legal.cookies')->name('legal.cookies');
Route::view('/reembolsos', 'html.legal.reembolsos')->name('legal.reembolsos');
// Créditos: incluye las fuentes abiertas de las lecciones (generadas por tools/generar-rutas)
Route::get('/creditos', function () {
    $archivo = resource_path('data/fuentes-lecciones.json');
    $fuentesLecciones = is_file($archivo) ? json_decode(file_get_contents($archivo), true) ?? [] : [];

    return view('html.legal.creditos', ['fuentesLecciones' => $fuentesLecciones]);
})->name('legal.creditos');

/*
|--------------------------------------------------------------------------
| 2. AUTENTICACION Y REGISTRO
|--------------------------------------------------------------------------
*/

// Solo para visitantes sin sesión: con la sesión iniciada estas páginas
// redirigen al dashboard, así nunca se ve "Iniciar sesión" estando dentro.
Route::middleware('guest')->group(function () {

    // Inicio de sesion
    Route::get('/login', function () {
        return view('html.login.login');
    })->name('login');

    Route::post('/login', [LoginController::class, 'iniciarSesion'])
        ->middleware('throttle:20,1') // por IP; el controlador además bloquea por correo + IP
        ->name('login.autenticar');

    // Registro
    Route::get('/registro', function () {
        return view('html.login.registro');
    })->name('registro');

    Route::post('/registro', [RegistroController::class, 'registrar'])
        ->middleware('throttle:5,1')
        ->name('registro.registrar');

    // Recuperacion de contraseña
    Route::get('/recuperar-password', function () {
        return view('html.login.recuperar-password');
    })->name('recuperar-password');

    Route::post('/recuperar-password', [
        RecuperarPasswordController::class,
        'enviarEnlace'
    ])->middleware('throttle:5,1')->name('password.email');

    // Restablecimiento de contraseña
    Route::get('/new-password/{token}', [
        RecuperarPasswordController::class,
        'mostrarFormularioRestablecimiento'
    ])->name('password.reset');

    Route::get('/new-password', function () {
        return redirect('/recuperar-password');
    });

    Route::post('/new-password', [
        RecuperarPasswordController::class,
        'restablecerPassword'
    ])->middleware('throttle:5,1')->name('password.update');
});

// Inicio de sesion con Microsoft Entra ID (para el panel de gestion)
Route::get('/auth/microsoft/redirect', [MicrosoftLoginController::class, 'redirect'])
    ->middleware('throttle:20,1')
    ->name('microsoft.redirect');

Route::get('/auth/microsoft/callback', [MicrosoftLoginController::class, 'callback'])
    ->middleware('throttle:20,1')
    ->name('microsoft.callback');

// Verificacion de correo
// El antiguo código de 4 dígitos se validaba solo en el navegador (cualquier código pasaba).
// La recuperación real usa el enlace firmado que Laravel envía por correo.
Route::redirect('/verificacion-correo', '/recuperar-password')->name('verificacion-correo');

/*
|--------------------------------------------------------------------------
| 3. PAGINAS PRIVADAS
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {

    // Perfil de usuario
    Route::get('/perfil', function () {
        return view('html.login.perfil');
    })->name('perfil');

    Route::post('/perfil', [PerfilController::class, 'actualizar'])
        ->name('perfil.actualizar');

    // Derechos ARCO: descargar todos mis datos y eliminar mi cuenta
    Route::get('/perfil/mis-datos', [PerfilController::class, 'exportar'])
        ->middleware('throttle:10,1')
        ->name('perfil.exportar');

    Route::delete('/perfil', [PerfilController::class, 'eliminar'])
        ->middleware('throttle:5,1')
        ->name('perfil.eliminar');

    // Cerrar sesion
    Route::post('/logout', [LoginController::class, 'cerrarSesion'])
        ->name('logout');

    // Dashboard
    Route::get('/dashboard', function () {
        return view('html.dashboard.dashboard');
    })->name('dashboard');

    // Modulos de aprendizaje
    Route::get('/ruta-aprendizaje', function () {
        return view('html.dashboard.rutaDeAprendizaje');
    })->name('ruta-aprendizaje');

    Route::get('/diagnostico', function () {
        return view('html.dashboard.diagnostico');
    })->name('diagnostico');

    Route::get('/ejercicios', function () {
        return view('html.dashboard.Ejercicios');
    })->name('ejercicios');

    Route::get('/glosario', function () {
        return view('html.dashboard.glosario');
    })->name('glosario');

    Route::get('/recomendaciones', function () {
        return view('html.dashboard.recomendaciones');
    })->name('recomendaciones');

    Route::get('/resultado', function () {
        return view('html.dashboard.resultado');
    })->name('resultado');

    Route::get('/resultados-leccion', function () {
        return view('html.dashboard.resultados-leccion');
    })->name('resultados-leccion');

    // Rutas por area profesional
    Route::get('/ruta-sistemas', function () {
        return view('html.dashboard.ruta-sistemas');
    })->name('ruta-sistemas');

    Route::get('/ruta-medicina', function () {
        return view('html.dashboard.ruta-medicina');
    })->name('ruta-medicina');

    Route::get('/ruta-gastronomia', function () {
        return view('html.dashboard.ruta-gastronomia');
    })->name('ruta-gastronomia');

    Route::get('/ruta-derecho', function () {
        return view('html.dashboard.ruta-derecho');
    })->name('ruta-derecho');

    Route::get('/ruta-arquitectura', function () {
        return view('html.dashboard.ruta-arquitectura');
    })->name('ruta-arquitectura');

    Route::get('/ruta-general', function () {
        return view('html.dashboard.ruta-general');
    })->name('ruta-general');

    // Progreso del alumno guardado en la base de datos
    Route::prefix('progreso')->name('progreso.')->middleware('throttle:120,1')->group(function () {
        Route::get('/', [ProgresoController::class, 'mostrar'])->name('mostrar');
        Route::put('/rutas/{carrera}', [ProgresoController::class, 'guardarRuta'])->name('ruta');
        Route::put('/actividad', [ProgresoController::class, 'guardarActividad'])->name('actividad');
        Route::put('/practica', [ProgresoController::class, 'guardarPractica'])->name('practica');
        Route::post('/diagnostico', [ProgresoController::class, 'guardarDiagnostico'])->name('diagnostico');
    });

    // CRUD del alumno: lecciones personalizadas de cada ruta
    Route::apiResource('lecciones-personalizadas', LeccionPersonalizadaController::class)
        ->middleware('throttle:60,1')
        ->except('show')
        ->parameters(['lecciones-personalizadas' => 'leccion']);

    // Panel de contenido: CRUD de lecciones y ejercicios.
    // Solo para quien inicio sesion con Microsoft Entra ID (middleware SoloMicrosoft).
    Route::middleware('solo.microsoft')->prefix('gestion')->name('gestion.')->group(function () {
        Route::resource('lecciones', LeccionController::class)
            ->except('show')
            ->parameters(['lecciones' => 'leccion']);

        Route::resource('ejercicios', EjercicioController::class)
            ->except('show');
    });

});
