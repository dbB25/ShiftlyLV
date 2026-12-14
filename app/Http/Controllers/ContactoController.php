<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactoRequest;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactoController extends Controller
{
    public function index()
    {
        return view('html.index.contacto');
    }

    public function enviar(ContactoRequest $request)
    {
        $datos = $request->validated();

        // El mensaje no se guarda en la base de datos (minimización de datos):
        // se reenvía al buzón del equipo configurado en SHIFTLY_CORREO_CONTACTO.
        try {
            Mail::raw(
                "Nombre: {$datos['nombre']}\nCorreo: {$datos['email']}\n\n{$datos['mensaje']}",
                function ($correo) use ($datos) {
                    $correo->to(config('shiftly.correo_contacto'))
                        ->replyTo($datos['email'], $datos['nombre'])
                        ->subject('ShiftlyLV · Nuevo mensaje de contacto');
                }
            );
        } catch (\Throwable $e) {
            Log::error('No se pudo enviar el mensaje de contacto: '.$e->getMessage());

            return back()->withInput()->with(
                'error',
                'No pudimos enviar tu mensaje en este momento. Intenta de nuevo más tarde.'
            );
        }

        return back()->with(
            'success',
            '¡Tu mensaje se envió correctamente! Te responderemos al correo que indicaste.'
        );
    }
}
