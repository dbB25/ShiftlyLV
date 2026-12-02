<?php

namespace Tests\Feature;

use App\Models\LeccionPersonalizada;
use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as UsuarioSocialite;
use Tests\TestCase;

/**
 * Pruebas de la auditoría AppSec: control de acceso, IDOR, mass assignment,
 * fuerza bruta, recuperación de contraseña y cabeceras.
 */
class SeguridadTest extends TestCase
{
    use RefreshDatabase;

    // ---------- Control de acceso al panel /gestion ----------

    public function test_una_cuenta_microsoft_sin_permiso_no_entra_al_panel(): void
    {
        // Cualquier persona del tenant puede iniciar sesión con Microsoft...
        $alumno = User::factory()->microsoft()->create();
        config(['shiftly.gestion_admins' => ['otra-persona@escuela.edu']]);

        // ...pero sin estar en GESTION_ADMINS recibe 403 en lectura y escritura.
        $sesion = $this->actingAs($alumno)->withSession(['login_microsoft' => $alumno->azure_id]);
        $sesion->get('/gestion/lecciones')->assertForbidden();
        $sesion->post('/gestion/lecciones', ['titulo' => 'x'])->assertForbidden();
    }

    public function test_sin_lista_de_administradores_nadie_entra_al_panel(): void
    {
        $usuario = User::factory()->microsoft()->create();
        config(['shiftly.gestion_admins' => []]);

        $this->actingAs($usuario)->withSession(['login_microsoft' => $usuario->azure_id])
            ->get('/gestion/ejercicios')->assertForbidden();
    }

    public function test_el_callback_de_microsoft_manda_al_dashboard_a_quien_no_es_administrador(): void
    {
        config(['shiftly.gestion_admins' => []]);
        $usuario = (new UsuarioSocialite)
            ->setRaw(['id' => 'oid-alumno', 'mail' => 'alumno@escuela.edu'])
            ->map(['id' => 'oid-alumno', 'name' => 'Alumno', 'email' => 'alumno@escuela.edu']);
        Socialite::shouldReceive('driver->user')->andReturn($usuario);

        $this->get('/auth/microsoft/callback?code=abc&state=xyz')
            ->assertRedirect(route('dashboard'))
            ->assertSessionHas('error');
    }

    public function test_se_rechaza_un_tenant_multi_organizacion(): void
    {
        config([
            'services.azure.client_id' => 'cliente',
            'services.azure.tenant' => 'common',
        ]);

        $this->get('/auth/microsoft/redirect')
            ->assertRedirect(route('login'))
            ->assertSessionHas('error');
    }

    // ---------- IDOR ----------

    public function test_un_alumno_no_puede_editar_ni_borrar_lecciones_de_otro(): void
    {
        $duena = User::factory()->create();
        $leccion = $duena->leccionesPersonalizadas()->create([
            'carrera' => 'sistemas', 'titulo' => 'Mi lección', 'descripcion' => null,
            'vocabulario' => [], 'xp' => 10, 'forma' => 'circulo', 'icono' => 'bi-star',
        ]);

        $atacante = User::factory()->create();
        $datos = ['titulo' => 'Hackeada', 'vocab' => [], 'xp' => 10, 'forma' => 'circulo', 'icono' => 'bi-star'];

        $this->actingAs($atacante)->putJson("/lecciones-personalizadas/{$leccion->id}", $datos)->assertForbidden();
        $this->actingAs($atacante)->deleteJson("/lecciones-personalizadas/{$leccion->id}")->assertForbidden();
        $this->actingAs($atacante)->getJson('/lecciones-personalizadas')->assertJsonCount(0, 'lecciones');

        $this->assertSame('Mi lección', $leccion->fresh()->titulo);
        $this->assertInstanceOf(LeccionPersonalizada::class, $leccion->fresh());
    }

    // ---------- Mass assignment ----------

    public function test_el_registro_ignora_campos_extra_como_azure_id(): void
    {
        $this->post('/registro', [
            'nombre' => 'Eva',
            'carrera' => 'Arquitectura',
            'email' => 'eva@example.com',
            'password' => 'Secreta123',
            'acepta_privacidad' => '1',
            'confirma_edad' => '1',
            'azure_id' => 'oid-falso',
            'role' => 'admin',
            'es_admin' => true,
            'email_verified_at' => now()->toDateTimeString(),
        ])->assertRedirect('/login');

        $usuario = User::where('email', 'eva@example.com')->firstOrFail();
        $this->assertNull($usuario->azure_id);
        $this->assertNull($usuario->email_verified_at);
    }

    public function test_el_perfil_no_permite_cambiar_correo_ni_azure_id(): void
    {
        $usuario = User::factory()->create(['email' => 'ana@example.com']);

        $this->actingAs($usuario)->post('/perfil', [
            'nombre' => 'Ana', 'apellido' => 'López', 'area_profesional' => 'Medicina',
            'email' => 'robada@example.com', 'azure_id' => 'oid-admin',
        ])->assertSessionHasNoErrors();

        $this->assertSame('ana@example.com', $usuario->fresh()->email);
        $this->assertNull($usuario->fresh()->azure_id);
    }

    // ---------- Fuerza bruta ----------

    public function test_el_login_se_bloquea_tras_cinco_intentos_fallidos(): void
    {
        User::factory()->create(['email' => 'ana@example.com', 'password' => 'Correcta123']);

        for ($i = 0; $i < 5; $i++) {
            $this->post('/login', ['email' => 'ana@example.com', 'password' => 'mala'.$i]);
        }

        // Incluso con la contraseña correcta, el sexto intento queda bloqueado
        $this->post('/login', ['email' => 'ana@example.com', 'password' => 'Correcta123'])
            ->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_la_ruta_de_login_tiene_limite_por_ip(): void
    {
        for ($i = 0; $i < 20; $i++) {
            $this->post('/login', ['email' => "u{$i}@example.com", 'password' => 'x']);
        }

        $this->post('/login', ['email' => 'otro@example.com', 'password' => 'x'])->assertStatus(429);
    }

    // ---------- Recuperación de contraseña ----------

    public function test_recuperar_no_revela_si_el_correo_existe(): void
    {
        Notification::fake();
        User::factory()->create(['email' => 'ana@example.com']);

        $this->post('/recuperar-password', ['email' => 'ana@example.com'])->assertSessionHasNoErrors();
        $mensajeExiste = session('status');

        $this->post('/recuperar-password', ['email' => 'nadie@example.com'])->assertSessionHasNoErrors();
        $mensajeNoExiste = session('status');

        $this->assertNotEmpty($mensajeExiste);
        $this->assertSame($mensajeExiste, $mensajeNoExiste);
        Notification::assertSentTimes(ResetPassword::class, 1);
    }

    public function test_el_formulario_de_nueva_contrasena_envia_el_token_al_servidor(): void
    {
        $html = $this->get('/new-password/token-de-prueba?email=ana@example.com')->assertOk()->getContent();

        $this->assertStringContainsString('name="token" value="token-de-prueba"', $html);
        $this->assertStringContainsString('action="'.route('password.update').'"', $html);
        $this->assertStringContainsString('name="password_confirmation"', $html);
    }

    public function test_restablece_la_contrasena_solo_con_un_token_valido(): void
    {
        $usuario = User::factory()->create(['email' => 'ana@example.com']);

        $this->post('/new-password', [
            'token' => 'token-inventado', 'email' => 'ana@example.com',
            'password' => 'NuevaClave123', 'password_confirmation' => 'NuevaClave123',
        ])->assertSessionHasErrors('email');
        $this->assertFalse(Hash::check('NuevaClave123', $usuario->fresh()->password));

        $token = Password::createToken($usuario);
        $this->post('/new-password', [
            'token' => $token, 'email' => 'ana@example.com',
            'password' => 'NuevaClave123', 'password_confirmation' => 'NuevaClave123',
        ])->assertRedirect('/login');
        $this->assertTrue(Hash::check('NuevaClave123', $usuario->fresh()->password));
    }

    public function test_el_codigo_falso_de_verificacion_ya_no_existe(): void
    {
        $this->get('/verificacion-correo')->assertRedirect('/recuperar-password');
    }

    // ---------- Cabeceras ----------

    public function test_las_respuestas_llevan_cabeceras_de_seguridad(): void
    {
        $this->get('/')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_las_paginas_con_sesion_no_se_guardan_en_el_navegador(): void
    {
        $usuario = User::factory()->create();

        $cabecera = $this->actingAs($usuario)->get('/dashboard')->assertOk()->headers->get('Cache-Control');

        $this->assertStringContainsString('no-store', $cabecera);
    }

    public function test_el_service_worker_no_guarda_paginas_ni_archivos(): void
    {
        $sw = file_get_contents(public_path('sw.js'));

        // La app instalada debe pedir todo al servidor: ningún caché de páginas o recursos
        $this->assertStringNotContainsString('caches.open', $sw);
        $this->assertStringNotContainsString('.put(', $sw);
        $this->assertStringContainsString('caches.delete', $sw);
    }

    // ---------- XSS ----------

    public function test_el_nombre_del_usuario_se_escapa_en_el_perfil(): void
    {
        $usuario = User::factory()->create(['name' => '<script>alert(1)</script>']);

        $this->actingAs($usuario)->get('/perfil')
            ->assertOk()
            ->assertDontSee('<script>alert(1)</script>', false)
            ->assertSee('&lt;script&gt;alert(1)&lt;/script&gt;', false);
    }
}
