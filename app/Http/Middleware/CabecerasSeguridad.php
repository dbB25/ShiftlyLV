<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Cabeceras HTTP de seguridad para todas las respuestas web.
 */
class CabecerasSeguridad
{
    public function handle(Request $request, Closure $next): Response
    {
        $respuesta = $next($request);

        $cabeceras = [
            // Impide que otro sitio meta Shiftly en un iframe (clickjacking)
            'X-Frame-Options' => 'SAMEORIGIN',
            // El navegador no "adivina" tipos MIME (evita ejecutar un archivo como script)
            'X-Content-Type-Options' => 'nosniff',
            // No se filtra la URL completa (con tokens de restablecimiento) a otros sitios
            'Referrer-Policy' => 'strict-origin-when-cross-origin',
            // El micrófono se usa para evaluar la pronunciación; cámara y ubicación, nunca
            'Permissions-Policy' => 'camera=(), geolocation=(), payment=(), microphone=(self)',
        ];

        // HSTS solo cuando el sitio ya se sirve por HTTPS
        if ($request->isSecure()) {
            $cabeceras['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
        }

        foreach ($cabeceras as $nombre => $valor) {
            if (! $respuesta->headers->has($nombre)) {
                $respuesta->headers->set($nombre, $valor);
            }
        }

        return $respuesta;
    }
}
