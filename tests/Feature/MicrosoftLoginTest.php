<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as UsuarioSocialite;
use RuntimeException;
use Tests\TestCase;

/**
 * Acceso al panel /gestion con Microsoft Entra ID.
 */
class MicrosoftLoginTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Simula la respuesta de Microsoft sin salir a internet.
     */
    private function simularUsuarioMicrosoft(string $id, string $email, string $nombre = 'Ana Admin'): void
    {
        $usuario = (new UsuarioSocialite)
            ->setRaw(['id' => $id, 'mail' => $email, 'userPrincipalName' => $email])
            ->map(['id' => $id, 'name' => $nombre, 'email' => $email]);

        Socialite::shouldReceive('driver->user')->andReturn($usuario);
    }

    // ---------- Middleware SoloMicrosoft ----------

    public function test_un_alumno_normal_no_puede_entrar_a_gestion(): void
    {
        $this->actingAs(User::factory()->create());

        $this->get('/gestion/lecciones')
            ->assertRedirect(route('microsoft.redirect'))
            ->assertSessionHas('error');

        $this->get('/gestion/ejercicios')->assertRedirect(route('microsoft.redirect'));
        $this->post('/gestion/lecciones', [])->assertRedirect(route('microsoft.redirect'));
    }

    public function test_un_alumno_normal_no_puede_borrar_contenido(): void
    {
        $leccion = \App\Models\Leccion::factory()->create();
        $this->actingAs(User::factory()->create());

        $this->delete("/gestion/lecciones/{$leccion->id}")
            ->assertRedirect(route('microsoft.redirect'));

        $this->assertModelExists($leccion);
    }

    public function test_un_usuario_con_azure_id_que_entro_con_microsoft_si_puede_entrar(): void
    {
        $administrador = User::factory()->microsoft()->create();
        config(['shiftly.gestion_admins' => [$administrador->email]]);

        $this->actingAs($administrador)
            ->withSession(['login_microsoft' => $administrador->azure_id])
            ->get('/gestion/lecciones')
            ->assertOk();
    }

    public function test_una_cuenta_vinculada_que_entro_con_contrasena_no_puede_entrar(): void
    {
        // Tiene azure_id, pero esta sesión no se abrió con Microsoft (no pasó por el MFA).
        $this->actingAs(User::factory()->microsoft()->create());

        $this->get('/gestion/lecciones')->assertRedirect(route('microsoft.redirect'));
    }

    public function test_el_alumno_normal_sigue_entrando_a_sus_rutas(): void
    {
        $this->actingAs(User::factory()->create());

        $this->get('/dashboard')->assertOk();
        $this->get('/ruta-aprendizaje')->assertOk();
    }

    // ---------- MicrosoftLoginController ----------

    public function test_el_login_muestra_el_boton_de_microsoft(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSee('Iniciar sesión con Microsoft')
            ->assertSee(route('microsoft.redirect'), false);
    }

    public function test_redirect_sin_configuracion_regresa_al_login_con_error(): void
    {
        config(['services.azure.client_id' => null, 'services.azure.tenant' => null]);

        $this->get('/auth/microsoft/redirect')
            ->assertRedirect(route('login'))
            ->assertSessionHas('error');
    }

    public function test_redirect_manda_a_microsoft(): void
    {
        config([
            'services.azure.client_id' => 'cliente-de-prueba',
            'services.azure.client_secret' => 'secreto-de-prueba',
            'services.azure.redirect' => 'http://localhost:8123/auth/microsoft/callback',
            'services.azure.tenant' => 'tenant-de-prueba',
        ]);

        $respuesta = $this->get('/auth/microsoft/redirect');

        $respuesta->assertRedirect();
        $this->assertStringStartsWith(
            'https://login.microsoftonline.com/tenant-de-prueba/oauth2/v2.0/authorize',
            $respuesta->headers->get('Location')
        );
    }

    public function test_si_el_usuario_cancela_regresa_al_login_con_error(): void
    {
        $this->get('/auth/microsoft/callback?error=access_denied&error_description=cancelado')
            ->assertRedirect(route('login'))
            ->assertSessionHas('error');

        $this->assertGuest();
    }

    public function test_si_microsoft_falla_regresa_al_login_sin_error_500(): void
    {
        Socialite::shouldReceive('driver->user')->andThrow(new RuntimeException('Estado inválido'));

        $this->get('/auth/microsoft/callback?code=abc&state=xyz')
            ->assertRedirect(route('login'))
            ->assertSessionHas('error');

        $this->assertGuest();
    }

    public function test_crea_el_usuario_si_no_existe(): void
    {
        config(['shiftly.gestion_admins' => ['ana.admin@escuela.edu']]);
        $this->simularUsuarioMicrosoft('oid-nuevo', 'Ana.Admin@Escuela.edu');

        $this->get('/auth/microsoft/callback?code=abc&state=xyz')
            ->assertRedirect(route('gestion.lecciones.index'))
            ->assertSessionHas('success');

        $usuario = User::where('azure_id', 'oid-nuevo')->first();

        $this->assertNotNull($usuario);
        $this->assertSame('ana.admin@escuela.edu', $usuario->email);
        $this->assertNull($usuario->password);
        $this->assertAuthenticatedAs($usuario);

        // Después del login con Microsoft ya puede usar el panel.
        $this->get('/gestion/lecciones')->assertOk();
    }

    public function test_vincula_el_azure_id_a_una_cuenta_existente_con_el_mismo_correo(): void
    {
        $existente = User::factory()->create(['email' => 'profe@escuela.edu']);
        config(['shiftly.gestion_admins' => ['profe@escuela.edu']]);
        $this->simularUsuarioMicrosoft('oid-profe', 'PROFE@escuela.edu');

        $this->get('/auth/microsoft/callback?code=abc&state=xyz')
            ->assertRedirect(route('gestion.lecciones.index'));

        $this->assertSame('oid-profe', $existente->fresh()->azure_id);
        $this->assertDatabaseCount('users', 1);
        $this->assertAuthenticatedAs($existente);
    }

    public function test_encuentra_al_usuario_por_azure_id(): void
    {
        $existente = User::factory()->create(['azure_id' => 'oid-123', 'email' => 'viejo@escuela.edu']);
        config(['shiftly.gestion_admins' => ['oid-123']]); // también se acepta el object ID
        $this->simularUsuarioMicrosoft('oid-123', 'nuevo@escuela.edu');

        $this->get('/auth/microsoft/callback?code=abc&state=xyz')
            ->assertRedirect(route('gestion.lecciones.index'));

        $this->assertDatabaseCount('users', 1);
        $this->assertAuthenticatedAs($existente);
    }

    public function test_un_usuario_sin_contrasena_no_puede_entrar_por_el_login_normal(): void
    {
        User::factory()->create(['email' => 'solo-ms@escuela.edu', 'password' => null, 'azure_id' => 'oid-x']);

        $this->post('/login', ['email' => 'solo-ms@escuela.edu', 'password' => ''])
            ->assertSessionHasErrors();

        $this->assertGuest();
    }
}
