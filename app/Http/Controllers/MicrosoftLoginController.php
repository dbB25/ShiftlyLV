<?php

namespace App\Http\Controllers;

use App\Http\Middleware\SoloMicrosoft;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Facades\Socialite;
use Throwable;

/**
 * Inicio de sesión con Microsoft Entra ID (OAuth 2.0 / OpenID Connect).
 * Solo quien entra por aquí puede usar el panel de /gestion.
 */
class MicrosoftLoginController extends Controller
{
    /**
     * Manda al usuario a la página de inicio de sesión de Microsoft.
     */
    public function redirect()
    {
        // Sin client_id o tenant no hay a dónde mandar al usuario.
        if (blank(config('services.azure.client_id')) || blank(config('services.azure.tenant'))) {
            return redirect()->route('login')
                ->with('error', 'El inicio de sesión con Microsoft todavía no está configurado.');
        }

        // "common", "organizations" o "consumers" aceptarían cuentas de cualquier organización
        // o personales: solo se permite el tenant propio (un GUID o dominio).
        if (in_array(mb_strtolower((string) config('services.azure.tenant')), ['common', 'organizations', 'consumers'], true)) {
            Log::error('AZURE_TENANT_ID multi-tenant rechazado: configure el ID del tenant propio.');

            return redirect()->route('login')
                ->with('error', 'El inicio de sesión con Microsoft no está bien configurado.');
        }

        return Socialite::driver('azure')->redirect();
    }

    /**
     * Microsoft regresa aquí con un código (o con un error si el usuario canceló).
     */
    public function callback(Request $request)
    {
        // El usuario canceló o Microsoft rechazó el acceso (por ejemplo, no pasó el MFA).
        if ($request->filled('error')) {
            Log::warning('Inicio de sesión con Microsoft rechazado', [
                'error' => $request->input('error'),
                'descripcion' => $request->input('error_description'),
            ]);

            return $this->volverAlLogin();
        }

        try {
            // Socialite cambia el código por un token y pide los datos del usuario a Microsoft Graph.
            $usuarioMicrosoft = Socialite::driver('azure')->user();
        } catch (Throwable $e) {
            // Estado inválido, código vencido, secreto incorrecto, etc.
            Log::error('Error al iniciar sesión con Microsoft', ['mensaje' => $e->getMessage()]);

            return $this->volverAlLogin();
        }

        $azureId = (string) $usuarioMicrosoft->getId();

        // Normalizar el correo igual que en LoginController (PostgreSQL distingue mayúsculas).
        // Se prefiere "mail"; si viene vacío se usa el userPrincipalName.
        $correo = $usuarioMicrosoft->user['mail'] ?? null;

        if (blank($correo)) {
            $correo = $usuarioMicrosoft->getEmail();
        }

        $email = mb_strtolower(trim((string) $correo));

        if ($azureId === '' || $email === '') {
            return $this->volverAlLogin();
        }

        // 1) ¿Ya hay un usuario vinculado a esta cuenta de Microsoft?
        $usuario = User::where('azure_id', $azureId)->first();

        if (! $usuario) {
            // 2) ¿Existe una cuenta con el mismo correo? Se le vincula el azure_id.
            $usuario = User::where('email', $email)->first();

            if ($usuario) {
                $usuario->update(['azure_id' => $azureId]);
            } else {
                // 3) No existe: se crea la cuenta sin contraseña local.
                $usuario = User::create([
                    'name' => $usuarioMicrosoft->getName() ?: $email,
                    'email' => $email,
                    'azure_id' => $azureId,
                ]);
            }
        }

        Auth::login($usuario);

        // Nueva sesión para evitar fijación de sesión.
        $request->session()->regenerate();

        // Marca que ESTA sesión se abrió con Microsoft (la revisa el middleware SoloMicrosoft).
        $request->session()->put('login_microsoft', $azureId);

        // Solo los administradores autorizados van al panel; el resto, a su dashboard.
        if (! SoloMicrosoft::esAdministrador($usuario)) {
            return redirect()->route('dashboard')
                ->with('error', 'Tu cuenta de Microsoft no tiene permiso para administrar contenidos.');
        }

        return redirect()->route('gestion.lecciones.index')
            ->with('success', '¡Bienvenido! Iniciaste sesión con Microsoft.');
    }

    /**
     * Regresa al login con un mensaje controlado (nunca un error 500).
     */
    private function volverAlLogin()
    {
        return redirect()->route('login')
            ->with('error', 'No se pudo iniciar sesión con Microsoft. Inténtalo de nuevo.');
    }
}
