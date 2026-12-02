<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Prueba del consentimiento (LFPDPPP / RGPD art. 7): cuándo aceptó el usuario
 * el aviso de privacidad y los términos, y qué versión aceptó.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->timestamp('terminos_aceptados_at')->nullable();
            $table->string('version_politicas', 20)->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['terminos_aceptados_at', 'version_politicas']);
        });
    }
};
