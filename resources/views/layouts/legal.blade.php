<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShiftlyLV - @yield('titulo')</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/index.css') }}?v=4">
    <meta name="theme-color" content="#180C2E">
</head>

<body class="d-flex flex-column min-vh-100">
    <a href="#contenido" class="visually-hidden-focusable skip-link">Saltar al contenido</a>

    <nav class="navbar navbar-dark navbar-shiftly py-3" aria-label="Navegación principal">
        <div class="container-xl">
            <a class="navbar-brand d-flex align-items-center gap-2 fw-extrabold fs-3 text-decoration-none text-white" href="{{ url('/') }}">
                <img src="{{ asset('img/logotipo interfaz.svg') }}" alt="" width="40" height="40">
                <span>ShiftlyLV</span>
            </a>
            <div class="d-flex gap-2">
                <a href="{{ url('/') }}" class="btn btn-3d-glass py-2 px-3 fs-6">Inicio</a>
            </div>
        </div>
    </nav>

    <main id="contenido" class="py-5 flex-grow-1">
        <div class="container-xl" style="max-width: 860px;">
            <nav aria-label="Documentos legales" class="mb-4">
                <ul class="nav nav-pills gap-2 small fw-bold">
                    <li class="nav-item"><a class="nav-link legal-tab {{ request()->routeIs('legal.privacidad') ? 'active' : '' }}" href="{{ route('legal.privacidad') }}" @if(request()->routeIs('legal.privacidad')) aria-current="page" @endif>Aviso de privacidad</a></li>
                    <li class="nav-item"><a class="nav-link legal-tab {{ request()->routeIs('legal.terminos') ? 'active' : '' }}" href="{{ route('legal.terminos') }}" @if(request()->routeIs('legal.terminos')) aria-current="page" @endif>Términos y condiciones</a></li>
                    <li class="nav-item"><a class="nav-link legal-tab {{ request()->routeIs('legal.cookies') ? 'active' : '' }}" href="{{ route('legal.cookies') }}" @if(request()->routeIs('legal.cookies')) aria-current="page" @endif>Política de cookies</a></li>
                    <li class="nav-item"><a class="nav-link legal-tab {{ request()->routeIs('legal.reembolsos') ? 'active' : '' }}" href="{{ route('legal.reembolsos') }}" @if(request()->routeIs('legal.reembolsos')) aria-current="page" @endif>Cancelación y reembolsos</a></li>
                    <li class="nav-item"><a class="nav-link legal-tab {{ request()->routeIs('legal.creditos') ? 'active' : '' }}" href="{{ route('legal.creditos') }}" @if(request()->routeIs('legal.creditos')) aria-current="page" @endif>Créditos y licencias</a></li>
                </ul>
            </nav>

            <article class="legal-documento p-4 p-md-5">
                <h1 class="h2 fw-extrabold mb-1">@yield('titulo')</h1>
                <p class="small legal-meta mb-4">Última actualización: {{ config('shiftly.fecha_politicas') }}</p>
                @yield('contenido')
            </article>
        </div>
    </main>

    @include('partials.pie-legal')

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    @include('partials.cumplimiento')
</body>

</html>
