<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Identificador del usuario en Microsoft Entra ID (claim "oid").
            // Es único: una cuenta de Microsoft solo puede vincularse a un usuario.
            $table->string('azure_id')->nullable()->unique()->after('email');

            // Quien entra con Microsoft no tiene contraseña local.
            $table->string('password')->nullable()->change();
        });
    }

    public function down(): void
    {
        // Antes de volver a hacer "password" obligatoria, los usuarios creados
        // con Microsoft (password = null) reciben una contraseña aleatoria que
        // nadie conoce. Así la columna NOT NULL no falla y esas cuentas no
        // quedan con un acceso fácil; si las necesitan, usan "Recuperar contraseña".
        DB::table('users')
            ->whereNull('password')
            ->orderBy('id')
            ->each(function ($usuario) {
                DB::table('users')
                    ->where('id', $usuario->id)
                    ->update(['password' => Hash::make(Str::random(64))]);
            });

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['azure_id']);
            $table->dropColumn('azure_id');
            $table->string('password')->nullable(false)->change();
        });
    }
};
