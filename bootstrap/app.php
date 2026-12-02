<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Alias para proteger el panel de gestión con el login de Microsoft.
        $middleware->alias([
            'solo.microsoft' => \App\Http\Middleware\SoloMicrosoft::class,
        ]);

        // Cabeceras de seguridad (clickjacking, MIME sniffing, Referrer, permisos)
        $middleware->web(append: [
            \App\Http\Middleware\CabecerasSeguridad::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
