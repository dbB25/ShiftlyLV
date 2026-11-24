<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Deja pasar solo a quien inició sesión con Microsoft Entra ID.
 * Los alumnos que entran con correo y contraseña se mandan al login de Microsoft.
 */
class SoloMicrosoft
{
    public function handle(Request $request, Closure $next): Response
    {
        $usuario = $request->user();

        // Se piden dos cosas:
        // 1) que la cuenta esté vinculada a Microsoft (tiene azure_id), y
        // 2) que la sesión actual se haya abierto con Microsoft. Así, si esa misma
        //    cuenta entra con contraseña, no se salta el MFA de Microsoft.
        $esMicrosoft = $usuario
            && filled($usuario->azure_id)
            && $request->session()->get('login_microsoft') === $usuario->azure_id;

        if (! $esMicrosoft) {
            return redirect()->route('microsoft.redirect')
                ->with('error', 'El panel de gestión requiere iniciar sesión con Microsoft.');
        }

        return $next($request);
    }
}
