<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

/**
 * Cumplimiento legal: documentos públicos, consentimiento expreso,
 * derechos ARCO (acceso y cancelación) y formulario de contacto.
 */
class CumplimientoTest extends TestCase
{
    use RefreshDatabase;

    public function test_los_documentos_legales_son_publicos(): void
    {
        foreach (['/privacidad', '/terminos', '/cookies', '/reembolsos', '/creditos'] as $ruta) {
            $this->get($ruta)->assertOk()->assertSee('Última actualización');
        }
    }

    public function test_creditos_lista_las_fuentes_abiertas_de_las_lecciones_con_su_licencia(): void
    {
        $fuentes = json_decode(file_get_contents(resource_path('data/fuentes-lecciones.json')), true);
        $this->assertNotEmpty($fuentes);

        $respuesta = $this->get('/creditos')->assertOk()->assertSee('Fuentes abiertas de las lecciones');
        foreach ($fuentes as $leccion) {
            foreach ($leccion['fuentes'] as $fuente) {
                $respuesta->assertSee($fuente['url'], false)->assertSee($fuente['licencia']);
                // ShiftlyLV cobra (reembolsos): no se aceptan licencias "no comercial" ni "sin derivados"
                $this->assertDoesNotMatchRegularExpression('/\b(NC|ND)\b/', $fuente['licencia']);
            }
        }
    }

    public function test_las_paginas_publicas_enlazan_los_documentos_legales_y_el_banner(): void
    {
        foreach (['/', '/login', '/registro', '/contacto', '/servicios'] as $ruta) {
            $this->get($ruta)
                ->assertOk()
                ->assertSee(route('legal.privacidad'), false)
                ->assertSee(route('legal.terminos'), false)
                ->assertSee('bannerCookies', false);
        }
    }

    public function test_el_registro_exige_aceptar_privacidad_y_edad(): void
    {
        $this->post('/registro', [
            'nombre' => 'Ana',
            'carrera' => 'Medicina y Salud',
            'email' => 'ana@example.com',
            'password' => 'Secreta123',
        ])->assertSessionHasErrors(['acepta_privacidad', 'confirma_edad']);

        $this->assertDatabaseMissing('users', ['email' => 'ana@example.com']);
    }

    public function test_las_casillas_de_consentimiento_no_vienen_marcadas(): void
    {
        $html = $this->get('/registro')->getContent();

        $this->assertMatchesRegularExpression('/id="acepta_privacidad"(?![^>]*\bchecked\b)[^>]*>/', $html);
        $this->assertMatchesRegularExpression('/id="confirma_edad"(?![^>]*\bchecked\b)[^>]*>/', $html);
    }

    public function test_el_registro_guarda_la_prueba_del_consentimiento(): void
    {
        $this->post('/registro', [
            'nombre' => 'Ana',
            'carrera' => 'Medicina y Salud',
            'email' => 'ana@example.com',
            'password' => 'Secreta123',
            'acepta_privacidad' => '1',
            'confirma_edad' => '1',
        ])->assertRedirect('/login');

        $usuario = User::where('email', 'ana@example.com')->firstOrFail();
        $this->assertNotNull($usuario->terminos_aceptados_at);
        $this->assertSame(config('shiftly.version_politicas'), $usuario->version_politicas);
    }

    public function test_el_contacto_exige_consentimiento_y_envia_el_mensaje(): void
    {
        Mail::fake();

        $this->post('/contacto', [
            'nombre' => 'Ana',
            'email' => 'ana@example.com',
            'mensaje' => 'Hola',
        ])->assertSessionHasErrors('acepta_privacidad');

        $this->post('/contacto', [
            'nombre' => 'Ana',
            'email' => 'ana@example.com',
            'mensaje' => 'Hola',
            'acepta_privacidad' => '1',
        ])->assertSessionHasNoErrors()->assertSessionHas('success');
    }

    public function test_el_formulario_de_perfil_guarda_el_area_profesional(): void
    {
        $usuario = User::factory()->create();

        $this->actingAs($usuario)->post('/perfil', [
            'nombre' => 'Ana',
            'apellido' => 'López',
            'area_profesional' => 'Medicina',
        ])->assertSessionHasNoErrors();

        $this->assertSame('Medicina', $usuario->fresh()->area_profesional);
        $this->actingAs($usuario)->get('/perfil')->assertOk()->assertSee('name="area_profesional"', false);
    }

    public function test_el_usuario_puede_descargar_sus_datos(): void
    {
        $usuario = User::factory()->create(['email' => 'ana@example.com']);

        $respuesta = $this->actingAs($usuario)->get('/perfil/mis-datos');

        $respuesta->assertOk()->assertDownload();
        $datos = json_decode($respuesta->streamedContent(), true);
        $this->assertSame('ana@example.com', $datos['cuenta']['email']);
        $this->assertArrayNotHasKey('password', $datos['cuenta']);
    }

    public function test_el_usuario_puede_eliminar_su_cuenta_y_sus_datos(): void
    {
        $usuario = User::factory()->create();
        $usuario->actividadDiaria()->create(['fecha' => now()->toDateString(), 'xp' => 10]);

        // Sin la confirmación no se borra nada
        $this->actingAs($usuario)->delete('/perfil', ['confirmacion' => 'no'])
            ->assertSessionHasErrors('confirmacion');
        $this->assertDatabaseHas('users', ['id' => $usuario->id]);

        $this->actingAs($usuario)->delete('/perfil', ['confirmacion' => 'ELIMINAR'])
            ->assertRedirect('/');

        $this->assertGuest();
        $this->assertDatabaseMissing('users', ['id' => $usuario->id]);
        $this->assertDatabaseMissing('actividad_diaria', ['user_id' => $usuario->id]);
    }

    public function test_el_mapa_de_google_no_se_carga_sin_consentimiento(): void
    {
        $html = $this->get('/contacto')->getContent();

        $this->assertDoesNotMatchRegularExpression('#\ssrc="https://www\.google\.com/maps#', $html);
        $this->assertStringContainsString('data-src="https://www.google.com/maps', $html);
    }
}
