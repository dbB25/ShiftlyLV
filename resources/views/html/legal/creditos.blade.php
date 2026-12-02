@extends('layouts.legal')

@section('titulo', 'Créditos y licencias')

@section('contenido')
    <p>Recursos de terceros que usa Shiftly y la licencia que permite usarlos.</p>

    <div class="table-responsive">
        <table class="table table-sm align-middle">
            <caption class="small">Recursos y licencias</caption>
            <thead>
                <tr><th scope="col">Recurso</th><th scope="col">Uso</th><th scope="col">Licencia</th></tr>
            </thead>
            <tbody>
                <tr><td>Logotipo e íconos PWA de Shiftly</td><td>Marca</td><td>Creación propia del equipo Shiftly</td></tr>
                <tr><td>Capturas de pantalla (<code>img/capturas</code>, <code>img/*.jpeg</code>)</td><td>Documentación</td><td>Capturas propias de la aplicación</td></tr>
                <tr><td>Fotografías de carreras (images.unsplash.com)</td><td>Inicio y Glosario</td><td><a href="https://unsplash.com/license" rel="noopener noreferrer" target="_blank">Licencia Unsplash</a>: uso comercial gratuito, sin atribución obligatoria</td></tr>
                <tr><td>Plus Jakarta Sans</td><td>Tipografía principal</td><td>SIL Open Font License 1.1</td></tr>
                <tr><td>Inter</td><td>Tipografía de Recomendaciones</td><td>SIL Open Font License 1.1</td></tr>
                <tr><td>Bootstrap 5.3</td><td>Estilos y componentes</td><td>MIT</td></tr>
                <tr><td>Bootstrap Icons 1.11</td><td>Íconos</td><td>MIT</td></tr>
                <tr><td>Laravel 13 y Socialite</td><td>Servidor</td><td>MIT</td></tr>
                <tr><td>Mapa de Google Maps</td><td>Contacto</td><td>Términos de servicio de Google Maps (inserción oficial)</td></tr>
                <tr><td>Voz de pronunciación</td><td>Audio</td><td>Síntesis de voz del navegador o API de OpenAI (voz generada por computadora)</td></tr>
            </tbody>
        </table>
    </div>

    <p class="small">
        Las fotografías de Unsplash son de sus respectivos autores; agradecemos su trabajo. Si eres titular de algún
        recurso y crees que se usa sin permiso, escríbenos por el <a href="{{ route('contacto') }}">formulario de contacto</a>
        y lo retiraremos.
    </p>
@endsection
