<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class LoginController extends Controller
{
    // Intentos fallidos permitidos por correo + IP antes del bloqueo temporal
    private const MAX_INTENTOS = 5;

    private const BLOQUEO_SEGUNDOS = 60;

    public function iniciarSesion(Request $request)
    {
        // Normalizar el correo (PostgreSQL distingue mayúsculas)
        $request->merge([
            'email' => mb_strtolower(trim((string) $request->input('email'))),
        ]);

        // Validar los datos
        $credenciales = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        // Protección contra fuerza bruta: 5 fallos por correo + IP = 60 s de bloqueo
        $clave = $this->claveLimite($request);

        if (RateLimiter::tooManyAttempts($clave, self::MAX_INTENTOS)) {
            $segundos = RateLimiter::availableIn($clave);

            return back()->withErrors([
                'email' => "Demasiados intentos fallidos. Inténtalo de nuevo en {$segundos} segundos.",
            ])->onlyInput('email');
        }

        // Comprobar las credenciales
        if (Auth::attempt($credenciales)) {
            RateLimiter::clear($clave);

            $request->session()->regenerate();

            return redirect('/dashboard')->with('success', '¡Bienvenido de nuevo!');
        }

        RateLimiter::hit($clave, self::BLOQUEO_SEGUNDOS);

        // Si los datos son incorrectos (mismo mensaje exista o no el correo)
        return back()->withErrors([
            'email' => 'El correo o la contraseña son incorrectos.',
        ])->onlyInput('email');
    }

    public function cerrarSesion(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }

    private function claveLimite(Request $request): string
    {
        return 'login:'.Str::transliterate($request->input('email')).'|'.$request->ip();
    }
}
