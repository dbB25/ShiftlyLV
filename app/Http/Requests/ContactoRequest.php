<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ContactoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre' => [
                'required',
                'string',
                'max:255',
            ],
            'email' => [
                'required',
                'email',
                'max:255',
            ],
            'mensaje' => [
                'required',
                'string',
                'max:5000',
            ],
            'acepta_privacidad' => ['accepted'],
        ];
    }

    public function messages(): array
    {
        return [
            'nombre.required' => 'El nombre es obligatorio.',
            'email.required' => 'El correo es obligatorio.',
            'email.email' => 'Escribe un correo válido.',
            'mensaje.required' => 'Escribe tu mensaje.',
            'acepta_privacidad.accepted' => 'Debes aceptar el Aviso de privacidad para enviar tu mensaje.',
        ];
    }
}
