@extends('layouts.legal')

@section('titulo', 'Créditos y licencias')

@section('contenido')
    <p>Recursos de terceros que usa ShiftlyLV y la licencia que permite usarlos.</p>

    <div class="table-responsive">
        <table class="table table-sm align-middle">
            <caption class="small">Recursos y licencias</caption>
            <thead>
                <tr><th scope="col">Recurso</th><th scope="col">Uso</th><th scope="col">Licencia</th></tr>
            </thead>
            <tbody>
                <tr><td>Logotipo e íconos PWA de ShiftlyLV</td><td>Marca</td><td>Creación propia del equipo ShiftlyLV</td></tr>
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

    <h2 class="h5 mt-4" id="fuentes-lecciones">Fuentes abiertas de las lecciones</h2>
    <p>
        Algunas lecciones se basan en materiales educativos gratuitos con licencia abierta. Los usamos como referencia
        del tema y del vocabulario; los ejercicios, explicaciones y audios son originales de ShiftlyLV. El nivel MCER de
        cada lección es orientativo.
    </p>
    @if (empty($fuentesLecciones ?? []))
        <p class="small text-muted">Todavía no hay lecciones con fuentes externas.</p>
    @else
        <div class="table-responsive">
            <table class="table table-sm align-middle">
                <caption class="small">Fuentes por lección</caption>
                <thead>
                    <tr><th scope="col">Lección</th><th scope="col">Nivel</th><th scope="col">Fuente</th><th scope="col">Licencia</th></tr>
                </thead>
                <tbody>
                    @foreach ($fuentesLecciones as $leccion)
                        @foreach ($leccion['fuentes'] as $fuente)
                            <tr>
                                <td>{{ $leccion['carrera'] }} · Lección {{ $leccion['numero'] }}: {{ $leccion['titulo'] }}</td>
                                <td>{{ $leccion['nivel'] }}</td>
                                <td>
                                    <a href="{{ $fuente['url'] }}" rel="noopener noreferrer" target="_blank">{{ $fuente['titulo'] }}</a>
                                    <span class="d-block small text-muted">{{ $fuente['autor'] }}</span>
                                </td>
                                <td><a href="{{ $fuente['licencia_url'] }}" rel="noopener noreferrer" target="_blank">{{ $fuente['licencia'] }}</a></td>
                            </tr>
                        @endforeach
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif

    <p class="small">
        Las fotografías de Unsplash son de sus respectivos autores; agradecemos su trabajo. Si eres titular de algún
        recurso y crees que se usa sin permiso, escríbenos por el <a href="{{ route('contacto') }}">formulario de contacto</a>
        y lo retiraremos.
    </p>
@endsection
