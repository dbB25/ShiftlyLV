<?php

/*
|--------------------------------------------------------------------------
| Datos legales de ShiftlyLV
|--------------------------------------------------------------------------
| Se muestran en el pie de página, el aviso de privacidad, los términos y
| la política de cookies. Si el proyecto se comercializa, completar la
| razón social y el RFC en el .env (SHIFTLY_RAZON_SOCIAL, SHIFTLY_RFC).
*/

return [

    'responsable' => env('SHIFTLY_RESPONSABLE', 'Luis David Balandrano Delgado (líder del proyecto ShiftlyLV)'),

    'razon_social' => env('SHIFTLY_RAZON_SOCIAL', 'ShiftlyLV, proyecto académico sin fines de lucro'),

    'rfc' => env('SHIFTLY_RFC'),

    'institucion' => 'Universidad Politécnica de Pachuca',

    'domicilio' => env(
        'SHIFTLY_DOMICILIO',
        'Carretera Pachuca-Sahagún Km 20, Ex-Hacienda de Santa Bárbara, Zempoala, Hidalgo, C.P. 43830, México'
    ),

    // Correo para ejercer derechos ARCO. Si está vacío se usa el formulario de /contacto.
    'correo_privacidad' => env('SHIFTLY_CORREO_PRIVACIDAD'),

    // Destino de los mensajes del formulario de contacto.
    'correo_contacto' => env('SHIFTLY_CORREO_CONTACTO', env('MAIL_FROM_ADDRESS', 'hello@example.com')),

    // Cambiar la versión obliga a pedir de nuevo el consentimiento de cookies.
    'version_politicas' => '2026-12-02',

    'fecha_politicas' => '2 de diciembre de 2026',

    'edad_minima' => 15,

    /*
    | Administradores del panel /gestion: correos u object IDs (oid) de Microsoft
    | Entra ID separados por comas. Vacío = nadie puede administrar contenidos.
    */
    'gestion_admins' => array_values(array_filter(array_map(
        'trim',
        explode(',', (string) env('GESTION_ADMINS', ''))
    ))),

];
