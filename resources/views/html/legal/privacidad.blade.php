@extends('layouts.legal')

@section('titulo', 'Aviso de privacidad integral')

@section('contenido')
    <p>
        Este aviso explica qué datos personales trata <strong>ShiftlyLV</strong>, para qué los usamos y cómo puedes
        ejercer tus derechos. Se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los
        Particulares (LFPDPPP) de México y, cuando resulte aplicable, al Reglamento General de Protección de Datos
        (RGPD) de la Unión Europea.
    </p>

    <h2>1. Responsable</h2>
    <p>
        {{ config('shiftly.responsable') }} — {{ config('shiftly.razon_social') }}@if(config('shiftly.rfc')), RFC {{ config('shiftly.rfc') }}@endif,
        desarrollado en la {{ config('shiftly.institucion') }}, con domicilio en {{ config('shiftly.domicilio') }}.
        Medio de contacto:
        @if(config('shiftly.correo_privacidad'))
            <a href="mailto:{{ config('shiftly.correo_privacidad') }}">{{ config('shiftly.correo_privacidad') }}</a> o el
        @endif
        <a href="{{ route('contacto') }}">formulario de contacto</a>.
    </p>

    <h2>2. Datos que recopilamos</h2>
    <ul>
        <li><strong>Registro:</strong> nombre, correo electrónico, contraseña (se guarda cifrada con <em>hash</em>; nadie puede leerla) y carrera.</li>
        <li><strong>Perfil (opcional):</strong> apellidos y área profesional.</li>
        <li><strong>Aprendizaje:</strong> resultados del examen diagnóstico, progreso por ruta y lección, errores en ejercicios, práctica libre, actividad diaria (XP y racha) y lecciones personalizadas que tú creas.</li>
        <li><strong>Contacto:</strong> nombre, correo y el mensaje que nos envíes. No se guardan en la base de datos; se reenvían al buzón del equipo.</li>
        <li><strong>Datos técnicos:</strong> cookie de sesión y token de seguridad (CSRF). Los servidores pueden registrar la dirección IP en sus bitácoras por seguridad.</li>
        <li><strong>Personal del equipo:</strong> quien administra contenidos inicia sesión con Microsoft Entra ID; recibimos su nombre, correo y un identificador de Microsoft.</li>
    </ul>
    <p>
        <strong>No recabamos datos personales sensibles</strong> (salud, origen étnico, creencias, datos biométricos ni financieros).
        No pedimos teléfono, domicilio, fecha de nacimiento ni documentos de identidad.
    </p>

    <h2>3. Finalidades</h2>
    <p><strong>Finalidades primarias</strong> (necesarias para darte el servicio):</p>
    <ol>
        <li>Crear y administrar tu cuenta e iniciar sesión.</li>
        <li>Guardar tu progreso, calcular tu nivel estimado y recomendarte lecciones.</li>
        <li>Responder tus mensajes de contacto y solicitudes de derechos.</li>
        <li>Proteger la seguridad de la plataforma.</li>
    </ol>
    <p>
        <strong>No usamos tus datos para publicidad, perfilamiento comercial ni los vendemos.</strong> No enviamos boletines
        ni correos promocionales. Los únicos correos que podrías recibir son transaccionales (por ejemplo, restablecer tu
        contraseña).
    </p>

    <h2>4. Base de legitimación</h2>
    <p>
        Tratamos tus datos con tu <strong>consentimiento</strong>, que otorgas al marcar la casilla de aceptación al
        registrarte o al enviar el formulario de contacto, y por ser necesarios para cumplir la relación de uso del
        servicio que aceptas en los <a href="{{ route('legal.terminos') }}">Términos y condiciones</a>. Guardamos la fecha
        y versión del aviso que aceptaste como prueba de ese consentimiento.
    </p>

    <h2>5. Transferencias y encargados</h2>
    <p>No transferimos tus datos personales a terceros. Para funcionar usamos estos proveedores:</p>
    <ul>
        <li><strong>jsDelivr</strong> (Bootstrap) y <strong>Google Fonts</strong>: sirven estilos y tipografías; reciben tu IP al descargar archivos, sin cookies.</li>
        <li><strong>Unsplash</strong>: sirve las fotografías de las carreras; recibe tu IP, sin cookies.</li>
        <li><strong>Google Maps</strong> (solo en Contacto y <em>solo si lo aceptas</em> en el banner de cookies): puede instalar cookies propias.</li>
        <li><strong>OpenAI</strong> (opcional): si tú configuras tu propia API Key en Practicar, tu navegador envía directamente a OpenAI el nombre de la carrera, la lección, tu nivel y las frases a pronunciar. No enviamos tu nombre ni tu correo.</li>
        <li><strong>Microsoft</strong>: autenticación del personal que administra contenidos.</li>
        <li><strong>Voz del navegador</strong>: la pronunciación usa la síntesis de voz de tu navegador; algunas voces en línea (por ejemplo de Google o Microsoft) procesan el texto en sus servidores.</li>
    </ul>

    <h2>6. Conservación</h2>
    <p>
        Conservamos tus datos mientras tu cuenta esté activa. Si eliminas tu cuenta, se borran de inmediato y de forma
        permanente tu perfil y todo tu progreso. Los mensajes de contacto y las bitácoras técnicas se conservan solo el
        tiempo necesario para atender tu solicitud o investigar un incidente de seguridad, y después se eliminan.
    </p>

    <h2>7. Tus derechos ARCO (acceso, rectificación, cancelación y oposición)</h2>
    <ul>
        <li><strong>Acceso / portabilidad:</strong> en @auth<a href="{{ route('perfil') }}">Mi Perfil → Mis datos y privacidad</a>@else<strong>Mi Perfil → Mis datos y privacidad</strong> (después de iniciar sesión)@endauth puedes descargar todos tus datos en formato JSON.</li>
        <li><strong>Rectificación:</strong> edita tu nombre, apellidos y área en Mi Perfil.</li>
        <li><strong>Cancelación (borrado):</strong> en Mi Perfil puedes eliminar tu cuenta y todos tus datos en un paso.</li>
        <li><strong>Oposición y revocación del consentimiento:</strong> escríbenos por el formulario de contacto indicando tu correo de registro. Responderemos en un máximo de 20 días hábiles.</li>
    </ul>
    <p>
        Si consideras que tu derecho a la protección de datos fue vulnerado, puedes acudir ante la autoridad mexicana
        competente en materia de protección de datos personales (actualmente, la Secretaría Anticorrupción y Buen Gobierno)
        o, si resides en la Unión Europea, ante tu autoridad de control local.
    </p>

    <h2>8. Menores de edad</h2>
    <p>
        ShiftlyLV está dirigido a estudiantes universitarios y profesionistas. Para registrarte debes tener 18 años o más.
        Si tienes entre {{ config('shiftly.edad_minima') }} y 17 años, solo puedes registrarte con la autorización de tu
        madre, padre o tutor, quien puede solicitarnos en cualquier momento el acceso o la eliminación de tus datos.
        No está permitido el registro de menores de {{ config('shiftly.edad_minima') }} años; si detectamos una cuenta así, la eliminaremos.
    </p>

    <h2>9. Cookies y almacenamiento local</h2>
    <p>Consulta la <a href="{{ route('legal.cookies') }}">Política de cookies</a>.</p>

    <h2>10. Seguridad</h2>
    <p>
        Contraseñas cifradas con <em>hash</em>, protección CSRF en todos los formularios, regeneración de sesión al iniciar
        sesión y acceso al panel de gestión restringido a cuentas de Microsoft autorizadas.
    </p>

    <h2>11. Cambios a este aviso</h2>
    <p>
        Publicaremos cualquier cambio en esta página con su nueva fecha. Si el cambio afecta las finalidades, te pediremos
        de nuevo tu consentimiento.
    </p>
@endsection
