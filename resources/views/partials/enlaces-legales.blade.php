{{-- Enlaces legales y datos del responsable. Se incluye dentro de cada <footer>. --}}
<div class="container-xl pie-legal mt-3 pt-3">
    <nav aria-label="Información legal">
        <ul class="list-unstyled d-flex flex-wrap justify-content-center justify-content-md-start gap-3 small mb-2">
            <li><a href="{{ route('legal.privacidad') }}">Aviso de privacidad</a></li>
            <li><a href="{{ route('legal.terminos') }}">Términos y condiciones</a></li>
            <li><a href="{{ route('legal.cookies') }}">Política de cookies</a></li>
            <li><a href="{{ route('legal.reembolsos') }}">Cancelación y reembolsos</a></li>
            <li><a href="{{ route('legal.creditos') }}">Créditos y licencias</a></li>
            <li><button type="button" class="btn-enlace-legal" data-abrir-preferencias-cookies>Configurar cookies</button></li>
        </ul>
    </nav>
    <p class="small mb-0 text-center text-md-start">
        Responsable: {{ config('shiftly.responsable') }} · {{ config('shiftly.razon_social') }}@if(config('shiftly.rfc')) · RFC {{ config('shiftly.rfc') }}@endif
        · {{ config('shiftly.institucion') }}, {{ config('shiftly.domicilio') }}
        · <a href="{{ route('contacto') }}">Contacto</a>
    </p>
</div>
