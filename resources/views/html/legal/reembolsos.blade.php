@extends('layouts.legal')

@section('titulo', 'Política de cancelación y reembolsos')

@section('contenido')
    <h2>1. ShiftlyLV es gratuito</h2>
    <p>
        Todas las funciones de ShiftlyLV —registro, diagnóstico, lecciones, ejercicios, glosario y progreso— son
        <strong>gratuitas</strong>. ShiftlyLV no solicita datos de tarjetas, no procesa pagos, no ofrece suscripciones ni
        pruebas gratuitas que se conviertan en pagos automáticos. Por lo tanto, no existen cargos que reembolsar.
    </p>

    <h2>2. Cancelación</h2>
    <p>
        Puedes dejar de usar ShiftlyLV cuando quieras. Para cancelar tu cuenta entra a
        @auth<a href="{{ route('perfil') }}">Mi Perfil → Mis datos y privacidad → Eliminar mi cuenta</a>@else<strong>Mi Perfil → Mis datos y privacidad → Eliminar mi cuenta</strong> (después de iniciar sesión)@endauth. La eliminación es
        inmediata, no requiere llamar ni escribir a nadie y no tiene penalización.
    </p>

    <h2>3. Servicios de terceros con costo</h2>
    <p>
        La función opcional de ejercicios con inteligencia artificial y la voz «premium» usan <strong>tu propia API Key de
        OpenAI</strong>. Cada uso genera un cargo que OpenAI cobra directamente a tu cuenta según sus tarifas vigentes.
        ShiftlyLV no recibe ese dinero ni puede reembolsarlo; las aclaraciones se gestionan con OpenAI. Puedes borrar tu
        clave en cualquier momento desde el botón «Configurar API Key de ChatGPT / OpenAI» en Practicar.
    </p>

    <h2>4. Si en el futuro se introducen funciones de pago</h2>
    <p>Antes de cualquier cobro se cumplirá lo siguiente:</p>
    <ul>
        <li>Se mostrará el <strong>precio final en pesos mexicanos con IVA incluido</strong> desde el primer paso, sin comisiones ocultas.</li>
        <li>Se informarán las condiciones de cancelación, devolución y garantía <strong>antes</strong> de pagar, y se pedirá su aceptación expresa.</li>
        <li>La cancelación de una suscripción podrá hacerse en línea, por el mismo medio y con la misma facilidad con que se contrató.</li>
        <li>Se respetará el derecho a revocar la compra en los términos de la Ley Federal de Protección al Consumidor.</li>
    </ul>
    <p>Esta política se actualizará y se te pedirá aceptarla antes de que entre en vigor cualquier cobro.</p>
@endsection
