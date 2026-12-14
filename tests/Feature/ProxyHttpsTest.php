<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Route;
use Tests\TestCase;

/**
 * En producción la app recibe el tráfico desde el balanceador de la
 * plataforma: el HTTPS termina ahí y llega a Laravel por HTTP. Laravel debe
 * respetar X-Forwarded-Proto para generar enlaces https:// (la PWA y el
 * inicio de sesión con Microsoft los necesitan).
 */
class ProxyHttpsTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        Route::get('/_prueba-esquema', fn () => response()->json([
            'segura' => request()->isSecure(),
            'url' => url('/dashboard'),
        ]));
    }

    public function test_respeta_el_https_que_informa_el_balanceador(): void
    {
        $this->getJson('/_prueba-esquema', [
            'X-Forwarded-Proto' => 'https',
            'X-Forwarded-Host' => 'shiftly.example.com',
            'X-Forwarded-Port' => '443',
        ])
            ->assertOk()
            ->assertJsonPath('segura', true)
            ->assertJsonPath('url', 'https://shiftly.example.com/dashboard');
    }

    public function test_sin_balanceador_sigue_funcionando_por_http(): void
    {
        $this->getJson('/_prueba-esquema')
            ->assertOk()
            ->assertJsonPath('segura', false);
    }
}
