<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Auth\Events\PasswordReset;

class RecuperarPasswordController extends Controller
{
    /**
     * Enviar enlace de recuperación al correo electrónico.
     */
    public function enviarEnlace(Request $request)
    {
        $request->merge([
            'email' => mb_strtolower(trim((string) $request->input('email'))),
        ]);

        $request->validate([
            'email' => ['required', 'email', 'max:255'],
        ]);

        // El enlace caduca a los 60 min y solo se envía uno por minuto (config/auth.php).
        Password::sendResetLink($request->only('email'));

        // Misma respuesta exista o no la cuenta: no se puede averiguar qué correos están registrados.
        return back()->with(
            'status',
            'Si el correo está registrado, recibirás un enlace para restablecer tu contraseña. Revisa también tu carpeta de spam.'
        );
    }

    /**
     * Mostrar formulario para crear una nueva contraseña.
     */
    public function mostrarFormularioRestablecimiento(
        Request $request,
        string $token
    ) {
        return view('html.login.new-password', [
            'token' => $token,
            'email' => $request->query('email'),
        ]);
    }

    /**
     * Validar token y guardar la nueva contraseña.
     */
    public function restablecerPassword(Request $request)
    {
        $request->merge([
            'email' => mb_strtolower(trim((string) $request->input('email'))),
        ]);

        $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string', 'min:8', 'max:255', 'confirmed'],
        ], [
            'password.min' => 'La contraseña debe tener al menos :min caracteres.',
            'password.confirmed' => 'La confirmación no coincide con la nueva contraseña.',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),

            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                event(new PasswordReset($user));
            }
        );

        return $status === Password::PASSWORD_RESET
            ? redirect('/login')->with('success', 'Tu contraseña se restableció correctamente. Ya puedes iniciar sesión.')
            : back()->withErrors(['email' => __($status)]);
    }
}
