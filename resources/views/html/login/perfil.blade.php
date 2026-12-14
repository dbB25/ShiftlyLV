<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShiftlyLV - Mi Perfil</title>

    <link rel="icon" href="data:,">

    <!-- Bootstrap CSS CDN & Icons -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Google Fonts: Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    <!-- Estilos Exclusivos de Perfil -->
    <link rel="stylesheet" href="{{ asset('css/perfil.css') }}?v=1">
</head>

<body class="d-flex flex-column min-vh-100">
@php
    $usuarioPerfil = Auth::user();
    // Mismo XP que el Dashboard: lecciones y exámenes completados en todas las rutas (incluye la ubicación del diagnóstico)
    $xpTotal = (int) \App\Models\ProgresoLeccion::whereIn('progreso_ruta_id', $usuarioPerfil->progresoRutas()->select('id'))
        ->where('completada', true)->sum('xp');
    // Sin área guardada se propone la de la carrera elegida al registrarse
    $areaPorCarrera = ['Sistemas y Software' => 'Sistemas y Desarrollo', 'Medicina y Salud' => 'Medicina',
        'Derecho Corporativo' => 'Derecho', 'Gastronomía' => 'Gastronomía', 'Arquitectura' => 'Arquitectura'];
    $areaActual = $usuarioPerfil->area_profesional ?: ($areaPorCarrera[$usuarioPerfil->carrera] ?? 'Sistemas y Desarrollo');
    $diasActivos = $usuarioPerfil->actividadDiaria()->count();
    $ultimoDiagnostico = $usuarioPerfil->diagnosticos()->latest('realizado_en')->first();
    $nivelActual = $ultimoDiagnostico?->nivel;
@endphp

    <!-- ==========================================
         NAVBAR MORADO CORPORATIVO
         ========================================== -->
    <nav class="navbar navbar-expand-lg navbar-dark navbar-shiftly sticky-top py-3">
        <div class="container-xl">
            <a class="navbar-brand d-flex align-items-center gap-2 fw-extrabold fs-3 text-decoration-none text-white" href="{{ url('/') }}" style="color: #FFFFFF !important;">
                <img src="{{ asset('img/logotipo interfaz.svg') }}" alt="Logo ShiftlyLV" width="40" height="40">
                <span style="color: #FFFFFF !important;">ShiftlyLV</span>
            </a>

            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarPerfil" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="navbarPerfil">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarPerfil">
                <div class="navbar-nav ms-auto gap-1 my-2 my-lg-0">
                    <a href="{{ url('/') }}" class="nav-link nav-link-app">Inicio</a>
                    <a href="{{ url('/dashboard') }}" class="nav-link nav-link-app">Dashboard</a>
                    <a href="{{ url('/ejercicios') }}" class="nav-link nav-link-app">Aprender</a>
                    <a href="{{ url('/glosario') }}" class="nav-link nav-link-app">Glosario</a>
                    <a href="{{ url('/perfil') }}" class="nav-link nav-link-app active">Mi Perfil</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- ==========================================
         CONTENIDO PRINCIPAL: MI PERFIL 3D
         ========================================== -->
    <main class="profile-wrapper py-5 px-3 flex-grow-1">
        <div class="container-xl" style="max-width: 880px;">

            <!-- TARJETA SUPERIOR: ENCABEZADO DEL USUARIO -->
            <div class="profile-card-3d mb-4">
                <div class="profile-banner-top"></div>

                <div class="px-4 px-md-5 pb-4">
                    <div class="d-flex flex-column flex-md-row align-items-center align-items-md-end gap-3 gap-md-4" style="margin-top: -52px;">
                        <!-- Avatar Circular con Iniciales Dinámicas -->
                        <div class="position-relative flex-shrink-0">
                            <div class="avatar-perfil-contenedor" id="avatarContenedor" title="Avatar de usuario">
                                <span id="avatarIniciales">UD</span>
                            </div>
                            <span class="online-dot" title="En línea">
                                <span class="visually-hidden">En línea</span>
                            </span>
                        </div>

                        <!-- Nombre y Badges -->
                        <div class="text-center text-md-start flex-grow-1 pt-2">
                            <div class="d-flex flex-wrap justify-content-center justify-content-md-start align-items-center gap-2 mb-1">
                                <span class="badge rounded-pill px-3 py-1 fw-extrabold text-uppercase"
                                      style="background-color: var(--purple-soft); color: var(--purple-main); font-size: 0.72rem;">
                                    USUARIO ACTIVO
                                </span>
                                @if ($usuarioPerfil->email_verified_at)
                                <span class="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 fw-bold" style="font-size: 0.75rem;">
                                    <i class="bi bi-patch-check-fill me-1" aria-hidden="true"></i>Correo verificado
                                </span>
                                @endif
                            </div>

                            <h1 class="h3 fw-extrabold mb-1" id="encabezadoNombre" style="color: var(--purple-dark);">
    {{ Auth::user()->name }} {{ Auth::user()->apellido }}
</h1>
<p class="text-muted mb-0 small fw-semibold" id="encabezadoSubtitulo">
    {{ $areaActual }} · Estudiante ShiftlyLV
</p>
                        </div>

                        <!-- Botón Restablecer Perfil (DELETE en localStorage) -->
                        <div class="mt-2 mt-md-0">
                            <button type="button" id="btnRestablecerPerfil" class="btn btn-3d-danger-outline" title="Restaurar valores por defecto">
                                <i class="bi bi-arrow-counterclockwise me-1"></i> Restablecer
                            </button>
                        </div>
                    </div>

                    <!-- Mini Resumen Gamificado -->
                    <div class="row g-3 mt-3 pt-3 border-top" style="border-color: var(--border-purple) !important;">
                        <div class="col-4">
                            <div class="stat-mini-card">
                                <div class="fw-extrabold fs-5" style="color: var(--orange-bright);">
                                    <i class="bi bi-fire" aria-hidden="true"></i> {{ $diasActivos }} {{ $diasActivos === 1 ? 'día' : 'días' }}
                                </div>
                                <div class="small text-muted fw-bold">Días con práctica</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="stat-mini-card">
                                <div class="fw-extrabold fs-5" style="color: var(--purple-main);">
                                    <i class="bi bi-lightning-charge-fill text-warning" aria-hidden="true"></i> {{ $xpTotal }} XP
                                </div>
                                <div class="small text-muted fw-bold">Experiencia</div>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="stat-mini-card">
                                <div class="fw-extrabold fs-5" id="statNivelBadge" style="color: var(--purple-dark);">
                                    {{ $nivelActual ?? '—' }}
                                </div>
                                <div class="small text-muted fw-bold">{{ $nivelActual ? 'Nivel estimado' : 'Sin diagnóstico' }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- TARJETA INFERIOR: FORMULARIO DE CONFIGURACIÓN -->
            <div class="profile-card-3d p-4 p-md-5">
                <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between mb-4 pb-3 border-bottom gap-2" style="border-color: var(--border-purple) !important;">
                    <h2 class="h5 fw-extrabold mb-0 d-flex align-items-center gap-2" style="color: var(--purple-dark);">
                        <span class="rounded-3 d-inline-flex align-items-center justify-content-center"
                              style="width: 36px; height: 36px; background-color: var(--purple-soft); color: var(--purple-main);">
                            <i class="bi bi-sliders"></i>
                        </span>
                        Información Personal
                    </h2>
                    <span class="small fw-bold" id="ultimaActualizacionTexto" style="color: var(--text-muted); font-size: 0.78rem;">
                        Edita los datos de tu cuenta
                    </span>
                </div>
@include('partials.alertas')
                <!-- Alerta Dinámica de Estado -->
                <div id="alertaPerfil" class="alert d-none rounded-4 py-2 px-3 small fw-bold" role="alert"></div>

                <form id="formularioPerfil" method="POST" action="{{ route('perfil.actualizar') }}" novalidate>
                    @csrf
                    <div class="row g-3">
                       <!-- Nombre -->
                        <div class="col-md-6 text-start">
                            <label for="nombre-perfil" class="form-label small fw-extrabold" style="color: var(--purple-dark);">
                                Nombre <span class="text-danger">*</span>
                            </label>
                            <div class="input-group-shiftly">
                                <i class="bi bi-person-fill icon-input"></i>
                                <input type="text" id="nombre-perfil" name="nombre" class="input-auth @error('nombre') is-invalid @enderror" value="{{ old('nombre', $usuarioPerfil->name) }}" autocomplete="given-name" placeholder="Tu nombre" required>
                            </div>
                            @error('nombre')
                                <div class="invalid-feedback d-block">{{ $message }}</div>
                            @enderror
                        </div>

                        <!-- Apellidos -->
                        <div class="col-md-6 text-start">
                            <label for="apellido-perfil" class="form-label small fw-extrabold" style="color: var(--purple-dark);">
                                Apellidos <span class="text-danger">*</span>
                            </label>
                            <div class="input-group-shiftly">
                                <i class="bi bi-person-vcard-fill icon-input"></i>
                                <input type="text" id="apellido-perfil" name="apellido" class="input-auth @error('apellido') is-invalid @enderror" value="{{ old('apellido', $usuarioPerfil->apellido) }}" placeholder="Tus apellidos" autocomplete="family-name" required>
                            </div>
                            @error('apellido')
                                <div class="invalid-feedback d-block">{{ $message }}</div>
                            @enderror
                        </div>

                        <!-- Correo Electrónico -->
                        <div class="col-md-12 text-start">
                            <label for="email-perfil" class="form-label small fw-extrabold" style="color: var(--purple-dark);">
                                Correo Electrónico
                            </label>
                            <div class="input-group-shiftly readonly-box">
                                <i class="bi bi-envelope-fill icon-input"></i>
                                <input type="email" id="email-perfil" class="input-auth" value="{{ $usuarioPerfil->email }}" readonly aria-describedby="ayudaEmailPerfil">
                            </div>
                            <div id="ayudaEmailPerfil" class="form-text small">Para cambiar tu correo escríbenos desde <a href="{{ route('contacto') }}">Contacto</a>.</div>
                        </div>

                        <!-- Área Profesional Principal -->
                        <div class="col-md-6 text-start">
                            <label for="area-perfil" class="form-label small fw-extrabold" style="color: var(--purple-dark);">
                                Área Profesional Principal <span class="text-danger">*</span>
                            </label>
                            <div class="input-group-shiftly">
                                <i class="bi bi-briefcase-fill icon-input"></i>
                                <select id="area-perfil" name="area_profesional" class="select-auth @error('area_profesional') is-invalid @enderror" required>
                                    <option value="Sistemas y Desarrollo" @selected(old('area_profesional', $areaActual) === 'Sistemas y Desarrollo')>Sistemas y Desarrollo</option>
                                    <option value="Medicina" @selected(old('area_profesional', $areaActual) === 'Medicina')>Medicina</option>
                                    <option value="Gastronomía" @selected(old('area_profesional', $areaActual) === 'Gastronomía')>Gastronomía</option>
                                    <option value="Derecho" @selected(old('area_profesional', $areaActual) === 'Derecho')>Derecho</option>
                                    <option value="Arquitectura" @selected(old('area_profesional', $areaActual) === 'Arquitectura')>Arquitectura</option>
                                </select>
                            </div>
                            @error('area_profesional')
                                <div class="invalid-feedback d-block">{{ $message }}</div>
                            @enderror
                        </div>

                        <!-- Nivel de Inglés Estimado -->
                        <div class="col-md-6 text-start">
                            <label for="nivel-perfil" class="form-label small fw-extrabold" style="color: var(--purple-dark);">
                                Nivel de Inglés Estimado
                            </label>
                            <div class="input-group-shiftly readonly-box">
                                <i class="bi bi-translate icon-input"></i>
                                <input type="text" id="nivel-perfil" name="nivel" class="input-auth" value="{{ $nivelActual ? $nivelActual.' (estimado)' : 'Haz el diagnóstico' }}" readonly title="Nivel estimado por el examen diagnóstico">
                                <span class="badge rounded-pill" style="background-color: var(--purple-soft); color: var(--purple-main); font-size: 0.7rem;">
                                    Diagnóstico
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Botones de Acción 3D -->
                    <div class="d-flex flex-column flex-sm-row justify-content-end gap-3 mt-4 pt-4 border-top" style="border-color: var(--border-purple) !important;">
                        <a href="{{ url('/dashboard') }}" class="btn btn-outline-secondary rounded-4 fw-bold d-flex align-items-center justify-content-center">
                            Cancelar / Volver
                        </a>
                        <button type="button" id="btnCancelarPerfil" class="btn btn-3d-secondary">
                            <i class="bi bi-x-circle"></i> Descartar
                        </button>
                        <button type="submit" id="btnGuardarPerfil" class="btn btn-3d-orange">
                            <i class="bi bi-check-lg"></i> Guardar Cambios
                        </button>
                    </div>
                </form>
            </div>

            <!-- MIS DATOS Y PRIVACIDAD (derechos ARCO) -->
            <section class="profile-card-3d p-4 p-md-5 mt-4" aria-labelledby="tituloPrivacidad">
                <h2 id="tituloPrivacidad" class="h5 fw-extrabold mb-2" style="color: var(--purple-dark);">
                    <i class="bi bi-shield-lock-fill me-1" aria-hidden="true"></i> Mis datos y privacidad
                </h2>
                <p class="small text-muted mb-4">
                    Ejerce tus derechos de acceso y cancelación. Consulta el
                    <a href="{{ route('legal.privacidad') }}">Aviso de privacidad</a>.
                    @if ($usuarioPerfil->terminos_aceptados_at)
                        Aceptaste el aviso (versión {{ $usuarioPerfil->version_politicas }}) el {{ $usuarioPerfil->terminos_aceptados_at->format('d/m/Y') }}.
                    @endif
                </p>

                <div class="d-flex flex-column flex-md-row gap-3 mb-3">
                    <a href="{{ route('perfil.exportar') }}" class="btn btn-3d-secondary">
                        <i class="bi bi-download" aria-hidden="true"></i> Descargar mis datos (JSON)
                    </a>
                    <button type="button" class="btn btn-3d-secondary" id="btnBorrarDatosLocales">
                        <i class="bi bi-eraser" aria-hidden="true"></i> Borrar datos de este navegador
                    </button>
                    <button type="button" class="btn btn-3d-secondary" data-abrir-preferencias-cookies>
                        <i class="bi bi-sliders" aria-hidden="true"></i> Configurar cookies
                    </button>
                </div>
                <div id="avisoDatosLocales" class="small fw-bold mb-3" role="status" aria-live="polite"></div>

                <div class="zona-privacidad p-3 p-md-4">
                    <h3 class="h6 fw-extrabold text-danger mb-1">Eliminar mi cuenta</h3>
                    <p class="small mb-3" style="color: #5B4B6B;">
                        Se borrarán de forma <strong>permanente e inmediata</strong> tu cuenta, tu progreso, tus diagnósticos y tus
                        lecciones personalizadas. Esta acción no se puede deshacer.
                    </p>
                    @error('confirmacion')
                        <div class="alert alert-danger rounded-4 py-2 px-3 small fw-bold" role="alert">{{ $message }}</div>
                    @enderror
                    <form method="POST" action="{{ route('perfil.eliminar') }}" class="d-flex flex-column flex-sm-row gap-2 align-items-sm-end" id="formEliminarCuenta">
                        @csrf
                        @method('DELETE')
                        <div class="flex-grow-1">
                            <label for="confirmacionEliminar" class="form-label small fw-bold">Escribe <strong>ELIMINAR</strong> para confirmar</label>
                            <input type="text" id="confirmacionEliminar" name="confirmacion" class="form-control rounded-4" autocomplete="off" required>
                        </div>
                        <button type="submit" class="btn btn-danger rounded-4 fw-bold px-4 py-2">
                            <i class="bi bi-trash3" aria-hidden="true"></i> Eliminar mi cuenta
                        </button>
                    </form>
                </div>
            </section>

        </div>
    </main>

    <!-- ==========================================
         FOOTER MORADO CORPORATIVO
         ========================================== -->
    <footer class="footer-shiftly py-4 mt-auto">
        <div class="container-xl d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
            <div class="d-flex align-items-center gap-2">
                <img src="{{ asset('img/logotipo interfaz.svg') }}" alt="Logo ShiftlyLV" width="26" height="26">
                <span class="fw-bold small">ShiftlyLV</span>
            </div>
            <p class="mb-0 text-white-50 small">&copy; 2026 ShiftlyLV. Todos los derechos reservados.</p>
        </div>
    </footer>

    <!-- Bootstrap JS Bundle -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

    <!-- Script Interactivo Propio -->
    <script src="{{ asset('js/perfil.js') }}?v=2"></script>
    <script>
        // Borra el progreso y las preferencias que ShiftlyLV guarda en este navegador
        document.getElementById("btnBorrarDatosLocales")?.addEventListener("click", () => {
            const claves = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (/^shiftly|^recuperaciones$|^selectedArea$/i.test(k) && k !== "shiftly_consentimiento_cookies") claves.push(k);
            }
            claves.forEach(k => localStorage.removeItem(k));
            document.getElementById("avisoDatosLocales").textContent =
                `Se borraron ${claves.length} elementos guardados en este navegador. Tu cuenta y tu progreso en el servidor siguen intactos.`;
        });
    </script>
    @include('partials.cumplimiento')
</body>

</html>