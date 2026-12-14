@extends('layouts.legal')

@section('titulo', 'Política de cookies')

@section('contenido')
    <p>
        Las cookies y el almacenamiento local (<code>localStorage</code>) son pequeños archivos que guarda tu navegador.
        ShiftlyLV <strong>no usa cookies de publicidad ni de analítica</strong>. Solo cargamos contenido de terceros que
        puede instalar cookies si tú lo aceptas.
    </p>
    <p>
        <button type="button" class="btn-cookies" style="max-width: 280px;" data-abrir-preferencias-cookies>Cambiar mis preferencias de cookies</button>
    </p>

    <h2>1. Cookies propias necesarias (no requieren consentimiento)</h2>
    <div class="table-responsive">
        <table class="table table-sm align-middle">
            <caption class="small">Cookies que instala ShiftlyLV</caption>
            <thead>
                <tr><th scope="col">Nombre</th><th scope="col">Finalidad</th><th scope="col">Duración</th></tr>
            </thead>
            <tbody>
                <tr><td><code>{{ config('session.cookie') }}</code></td><td>Mantener tu sesión iniciada.</td><td>{{ config('session.lifetime') }} minutos de inactividad</td></tr>
                <tr><td><code>XSRF-TOKEN</code></td><td>Proteger los formularios contra ataques CSRF.</td><td>Igual que la sesión</td></tr>
                <tr><td><code>remember_web_*</code></td><td>Recordar tu sesión, solo si se usa la opción de recordar.</td><td>Hasta cerrar sesión</td></tr>
            </tbody>
        </table>
    </div>

    <h2>2. Almacenamiento local del navegador</h2>
    <div class="table-responsive">
        <table class="table table-sm align-middle">
            <caption class="small">Claves de localStorage que usa ShiftlyLV</caption>
            <thead>
                <tr><th scope="col">Clave</th><th scope="col">Finalidad</th><th scope="col">Tipo</th></tr>
            </thead>
            <tbody>
                <tr><td><code>shiftly_consentimiento_cookies</code></td><td>Recordar tu decisión sobre cookies.</td><td>Necesaria</td></tr>
                <tr><td><code>shiftly_progreso_*</code>, <code>shiftlyDiagnosticoResultado</code></td><td>Copia local de tu progreso y del diagnóstico para que la app funcione sin conexión.</td><td>Necesaria (funcional)</td></tr>
                <tr><td><code>shiftly_usuario_activo</code>, <code>shiftly_user_profile_full</code></td><td>Mostrar tu nombre en la barra de navegación.</td><td>Funcional</td></tr>
                <tr><td><code>shiftly_openai_api_key</code></td><td>Tu API Key de OpenAI, solo si tú la configuras.</td><td>Funcional, opcional</td></tr>
            </tbody>
        </table>
    </div>
    <p>Puedes borrar todo este almacenamiento desde Mi Perfil → «Borrar datos de este navegador» o desde la configuración de tu navegador.</p>

    <h2>3. Contenido de terceros (requiere tu consentimiento)</h2>
    <div class="table-responsive">
        <table class="table table-sm align-middle">
            <caption class="small">Servicios externos</caption>
            <thead>
                <tr><th scope="col">Proveedor</th><th scope="col">Dónde</th><th scope="col">¿Cookies?</th><th scope="col">Consentimiento</th></tr>
            </thead>
            <tbody>
                <tr><td>Google Maps (Google LLC)</td><td>Contacto</td><td>Sí, de Google</td><td>Bloqueado hasta que aceptes</td></tr>
                <tr><td>jsDelivr (Bootstrap y Bootstrap Icons)</td><td>Todas las páginas</td><td>No</td><td>Necesario para mostrar la página</td></tr>
                <tr><td>Google Fonts</td><td>Todas las páginas</td><td>No</td><td>Necesario para mostrar la página</td></tr>
                <tr><td>Unsplash (imágenes)</td><td>Inicio y Glosario</td><td>No</td><td>Necesario para mostrar la página</td></tr>
                <tr><td>OpenAI</td><td>Practicar</td><td>No</td><td>Solo si configuras tu propia API Key</td></tr>
            </tbody>
        </table>
    </div>
    <p>
        Los proveedores sin cookies reciben tu dirección IP al descargar sus archivos, como ocurre con cualquier recurso de
        internet. Consulta sus políticas de privacidad para más detalle.
    </p>

    <h2>4. Cómo retirar tu consentimiento</h2>
    <p>
        Usa el botón «Configurar cookies» del pie de página en cualquier momento. Retirar el consentimiento es tan fácil
        como darlo: el mapa dejará de cargarse en tu siguiente visita a Contacto.
    </p>
@endsection
