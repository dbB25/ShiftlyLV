<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShiftlyLV - Examen Diagnóstico de Nivel</title>

    <!-- Bootstrap 5 & Icons -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <!-- Google Fonts: Plus Jakarta Sans -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    <!-- Estilos Propios -->
    <link rel="stylesheet" href="{{ asset('css/diagnostico.css') }}?v=4">
</head>

<body class="d-flex flex-column min-vh-100">

    <!-- ==========================================
         NAVBAR NORMAL (Visible antes y después del examen)
         ========================================== -->
    <header id="normalNavbar">
        <nav class="navbar navbar-expand-lg navbar-dark navbar-shiftly py-3">
            <div class="container-xl">
                <a class="navbar-brand d-flex align-items-center gap-2 fw-extrabold fs-3 text-decoration-none text-white" href="{{ url('/') }}" style="color: #FFFFFF !important;">
                    <img src="{{ asset('img/logotipo interfaz.svg') }}" onerror="this.onerror=null; this.src='https://placehold.co/100x100/52154E/ffffff?text=S';" alt="Logo de ShiftlyLV" width="40" height="40">
                    <span style="color: #FFFFFF !important;">ShiftlyLV</span>
                </a>

                <div class="ms-auto d-flex align-items-center gap-3">
                    <a href="{{ url('/') }}" class="nav-link-app">Inicio</a>
                    <a href="{{ url('/perfil') }}" class="nav-link-app">Mi perfil</a>
                    <a href="{{ url('/contacto') }}" class="nav-link-app">Ayuda</a>
                </div>
            </div>
        </nav>
    </header>

    <!-- ==========================================
         BARRA DE MODO EXAMEN PROTEGIDO (Solo visible durante el test)
         ========================================== -->
    <div id="examLockHeader" class="exam-lock-bar py-3 sticky-top d-none">
        <div class="container-xl d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div class="d-flex align-items-center gap-2">
                <span class="badge rounded-pill px-3 py-2 fw-extrabold" style="background-color: var(--orange-bright); color: var(--white);">
                    <i class="bi bi-shield-lock-fill me-1"></i> MODO EXAMEN ACTIVO
                </span>
                <span class="small text-white-50 d-none d-md-inline">Navegación bloqueada hasta finalizar la prueba</span>
            </div>

            <div class="d-flex align-items-center gap-3">
                <span class="small fw-bold text-warning" id="warningCounterBadge">
                    <i class="bi bi-exclamation-triangle-fill me-1"></i> Salidas detectadas: <strong id="tabLeaveCount">0</strong>/3
                </span>
                <div class="px-3 py-1 rounded-pill fw-extrabold" style="background: rgba(255,255,255,0.15);">
                    <i class="bi bi-stopwatch-fill text-warning me-1"></i> <span id="examTimer">10:00</span>
                </div>
            </div>
        </div>
    </div>

    <!-- ==========================================
         CONTENIDO PRINCIPAL
         ========================================== -->
    <main class="container-xl py-4 py-md-5 flex-grow-1">
        <div class="mx-auto" style="max-width: 820px;">

            <!-- ==========================================
                 FASE 1: PANTALLA DE INSTRUCCIONES Y CONFIGURACIÓN
                 ========================================== -->
            <section id="pantalla-inicio" class="exam-card-3d text-center">
                <span class="badge rounded-pill px-3 py-2 fw-extrabold text-uppercase mb-3" style="background-color: var(--purple-soft); color: var(--purple-main);">
                    <i class="bi bi-mortarboard-fill me-1"></i> Evaluación orientativa MCER (A1 - C1)
                </span>

                <h1 class="display-6 fw-extrabold mb-3" style="color: var(--purple-dark);">
                    Descubre tu nivel estimado de inglés
                </h1>

                <p class="text-muted mx-auto mb-4" style="max-width: 620px;">
                    <strong>10 preguntas adaptativas</strong> de gramática, vocabulario de tu carrera y comprensión auditiva.
                    Empiezas en nivel B1: si aciertas dos seguidas la dificultad sube y si fallas, baja.
                    Al terminar obtienes tu <strong>ShiftlyLV Score (0–160)</strong> y desbloqueamos tu ruta desde la lección que te corresponde.
                </p>

                <!-- Selección de Carrera Objetivo -->
                <div class="text-start mb-4 p-4 rounded-4" style="background-color: var(--purple-light); border: 2px solid var(--border-purple);">
                    <p class="fw-extrabold small text-uppercase mb-3" id="tituloSelectorCarrera" style="color: var(--purple-main);">
                        1. Elige la carrera que quieres evaluar:
                    </p>
                    <div class="row g-2" id="careerSelector" role="group" aria-labelledby="tituloSelectorCarrera">
                        @foreach ([
                            'sistemas' => '💻 Sistemas y TI',
                            'medicina' => '🩺 Medicina',
                            'gastronomia' => '🍳 Gastronomía',
                            'derecho' => '⚖️ Derecho',
                            'arquitectura' => '🏛️ Arquitectura',
                            'general' => '🌎 General',
                        ] as $slug => $etiqueta)
                            <div class="col-6 col-md-4">
                                <button type="button" class="career-select-pill w-100 {{ $loop->first ? 'active' : '' }}"
                                        data-career="{{ $slug }}" aria-pressed="{{ $loop->first ? 'true' : 'false' }}">{{ $etiqueta }}</button>
                            </div>
                        @endforeach
                    </div>
                    <p class="small text-muted mt-3 mb-0">
                        <i class="bi bi-info-circle me-1"></i>Por defecto se elige la carrera de tu perfil. Tu avance nunca se reduce: si ya ibas más adelante en la ruta, se conserva.
                    </p>
                </div>

                <!-- Reglas del Modo Bloqueo -->
                <div class="text-start p-3 rounded-4 mb-4 d-flex align-items-start gap-3" style="background-color: var(--orange-light); border: 2px solid rgba(255,107,53,0.4);">
                    <i class="bi bi-shield-exclamation fs-3" style="color: var(--orange-bright);"></i>
                    <div class="small" style="color: var(--purple-dark);">
                        <strong>Reglas del Examen Protegido:</strong>
                        <ul class="mb-0 mt-1 ps-3">
                            <li>Tendrás <strong>10 minutos</strong> para completar las 10 preguntas.</li>
                            <li>No puedes volver a una pregunta anterior: la dificultad se ajusta con cada respuesta.</li>
                            <li>Activa el sonido: las preguntas 3, 6 y 9 son de comprensión auditiva.</li>
                            <li>Si cambias de ventana 3 veces, el examen se califica con las respuestas que lleves.</li>
                        </ul>
                    </div>
                </div>

                <button type="button" id="btnIniciarExamen" class="btn btn-3d-orange fs-5 px-5 py-3">
                    <i class="bi bi-play-circle-fill"></i> Iniciar Examen Ahora
                </button>
            </section>

            <!-- ==========================================
                 FASE 2: INTERFAZ DEL EXAMEN ACTIVO
                 ========================================== -->
            <section id="pantalla-examen" class="d-none">

                <!-- Progreso y dificultad actual -->
                <div class="exam-card-3d p-4 mb-4">
                    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <div class="d-flex align-items-center gap-2">
                            <span class="fw-extrabold small text-uppercase" style="color: var(--purple-main);">Dificultad</span>
                            <div class="escalera-dificultad" id="indicador-dificultad" aria-hidden="true">
                                <span data-nivel="A1">A1</span><span data-nivel="A2">A2</span><span data-nivel="B1">B1</span><span data-nivel="B2">B2</span><span data-nivel="C1">C1</span>
                            </div>
                            <span class="visually-hidden" id="nivel-pregunta-badge" aria-live="polite"></span>
                        </div>
                        <strong id="progreso-texto" class="small" style="color: var(--purple-dark);" aria-live="polite">
                            Pregunta 1 de 10
                        </strong>
                    </div>
                    <div class="progress-track">
                        <div class="progress-bar-fill" id="barra-progreso" style="width: 10%;"></div>
                    </div>
                </div>

                <!-- Pregunta -->
                <form id="diagnostico-form" novalidate>
                    <div class="exam-card-3d pregunta-card mb-4">
                        <div class="d-flex justify-content-between align-items-center gap-2 mb-3">
                            <span class="badge rounded-pill px-3 py-2 fw-bold text-wrap text-start" id="pregunta-categoria" style="background-color: var(--purple-soft); color: var(--purple-main);">
                                Gramática
                            </span>

                            <button type="button" id="btnEscucharPregunta" class="btn-audio-q" aria-label="Escuchar el enunciado en inglés">
                                <i class="bi bi-volume-up-fill" aria-hidden="true"></i>
                            </button>
                        </div>

                        <h2 class="h4 fw-extrabold mb-2" id="pregunta-texto" style="color: var(--purple-dark); line-height: 1.45;">
                            Choose the correct option:
                        </h2>

                        <p class="text-muted small mb-4" id="pregunta-contexto">Selecciona la opción correcta.</p>

                        <!-- Comprensión auditiva -->
                        <div id="bloque-escucha" class="bloque-escucha text-center mb-4 d-none">
                            <button type="button" id="btnReproducirEscucha" class="btn-escucha-grande" aria-label="Reproducir el audio de la pregunta">
                                <i class="bi bi-play-fill" aria-hidden="true"></i>
                            </button>
                            <div class="small fw-bold mt-2" style="color: var(--purple-main);">Toca para escuchar · puedes repetirlo</div>
                            <button type="button" id="btnNoPuedoEscuchar" class="btn btn-link btn-sm text-muted mt-1">
                                <i class="bi bi-ear me-1" aria-hidden="true"></i>No puedo escuchar el audio
                            </button>
                        </div>

                        <!-- Opciones -->
                        <div class="row g-3" id="opciones-respuesta" role="radiogroup" aria-labelledby="pregunta-texto">
                            @foreach (['A', 'B', 'C', 'D'] as $i => $letra)
                                <div class="col-md-6" id="col-opcion-{{ $i }}">
                                    <button type="button" class="opcion-respuesta btn w-100 text-start" data-option="{{ $i }}" role="radio" aria-checked="false">
                                        <span class="option-key-badge">{{ $letra }}</span>
                                        <span class="option-label">Opción {{ $letra }}</span>
                                    </button>
                                </div>
                            @endforeach
                        </div>

                        <div id="mensaje-error" class="alert alert-danger rounded-4 mt-3 mb-0 py-2 px-3 small fw-bold d-none" role="alert">
                            <i class="bi bi-exclamation-circle-fill me-1"></i> Selecciona una respuesta para continuar.
                        </div>
                    </div>

                    <div class="d-flex justify-content-between align-items-center gap-2">
                        <a href="{{ url('/dashboard') }}" class="btn btn-outline-secondary rounded-4 fw-bold d-flex align-items-center">
                            Salir del examen
                        </a>
                        <button type="submit" class="btn btn-3d-orange" id="siguiente">
                            Siguiente <i class="bi bi-arrow-right ms-1"></i>
                        </button>
                    </div>
                </form>
            </section>

            <!-- ==========================================
                 FASE 3: RESULTADOS COMPLETOS Y REVISIÓN
                 ========================================== -->
            <section id="pantalla-resultados" class="d-none" aria-labelledby="resultado-nivel-nombre" tabindex="-1">
                <div class="resultado-hero text-center mb-4">
                    <span class="badge rounded-pill px-3 py-2 fw-extrabold mb-3 resultado-chip">
                        <i class="bi bi-patch-check-fill me-1" aria-hidden="true"></i> Diagnóstico completado
                    </span>

                    <div class="nivel-medalla mx-auto my-3" id="resultado-nivel-codigo">B1</div>

                    <h2 class="display-6 fw-extrabold mb-1 text-white" id="resultado-nivel-nombre">Intermedio (B1)</h2>
                    <p class="mb-4 resultado-descripcion mx-auto" id="resultado-descripcion">Descripción del nivel obtenido.</p>

                    <!-- ShiftlyLV Score 0–160 -->
                    <div class="score-panel mx-auto text-start">
                        <div class="d-flex justify-content-between align-items-end mb-2">
                            <span class="fw-extrabold small text-uppercase score-etiqueta">ShiftlyLV Score</span>
                            <span class="score-numero"><strong id="resultado-score">0</strong><small> / 160</small></span>
                        </div>
                        <div class="score-barra" role="img" id="resultado-score-barra" aria-label="ShiftlyLV Score">
                            <div class="score-relleno" id="resultado-score-relleno" style="width: 0%;"></div>
                            <span class="score-marca" style="left: 18.75%;"></span>
                            <span class="score-marca" style="left: 37.5%;"></span>
                            <span class="score-marca" style="left: 62.5%;"></span>
                            <span class="score-marca" style="left: 81.25%;"></span>
                        </div>
                        <div class="score-rangos" aria-hidden="true">
                            <span style="width: 18.75%;">A1</span><span style="width: 18.75%;">A2</span><span style="width: 25%;">B1</span><span style="width: 18.75%;">B2</span><span style="width: 18.75%;">C1</span>
                        </div>
                    </div>
                </div>

                <!-- Resumen -->
                <div class="row g-3 mb-4">
                    <div class="col-4">
                        <div class="stat-3d"><div class="stat-valor" id="resultado-aciertos">0/10</div><div class="stat-texto">Aciertos</div></div>
                    </div>
                    <div class="col-4">
                        <div class="stat-3d"><div class="stat-valor" id="resultado-saltadas">0</div><div class="stat-texto">Lecciones saltadas</div></div>
                    </div>
                    <div class="col-4">
                        <div class="stat-3d"><div class="stat-valor" id="resultado-xp">+0</div><div class="stat-texto">XP por ubicación</div></div>
                    </div>
                </div>

                <!-- Ruta desbloqueada -->
                <div class="exam-card-3d mb-4">
                    <div class="fw-extrabold small text-uppercase mb-1" style="color: var(--purple-main);">
                        <i class="bi bi-signpost-split-fill me-1" aria-hidden="true"></i> Tu ruta de <span id="resultado-carrera">Sistemas y TI</span>
                    </div>
                    <p class="mb-3 fw-medium" id="resultado-recomendacion">Recomendación personalizada.</p>
                    <ol class="mini-ruta list-unstyled mb-4" id="resultado-mini-ruta" aria-label="Estado de las lecciones de tu ruta"></ol>

                    <div class="d-flex flex-wrap gap-3">
                        <a href="{{ url('/ruta-aprendizaje') }}" class="btn btn-3d-orange fs-6 px-4" id="btnIrRuta" data-url-base="{{ url('/') }}">
                            <i class="bi bi-map-fill me-1" aria-hidden="true"></i> <span id="textoIrRuta">Ir a mi Ruta</span>
                        </a>
                        <button type="button" class="btn btn-3d-ghost" data-bs-toggle="collapse" data-bs-target="#bloqueRevision" aria-expanded="false" aria-controls="bloqueRevision">
                            <i class="bi bi-list-check me-1" aria-hidden="true"></i> Ver mis respuestas
                        </button>
                        <button type="button" class="btn btn-3d-ghost" onclick="location.reload()">
                            <i class="bi bi-arrow-repeat me-1" aria-hidden="true"></i> Repetir test
                        </button>
                    </div>
                </div>

                <!-- Revisión pregunta por pregunta -->
                <div class="collapse" id="bloqueRevision">
                    <div class="exam-card-3d mb-4">
                        <h3 class="h5 fw-extrabold mb-3" style="color: var(--purple-dark);">
                            <i class="bi bi-list-check me-2" style="color: var(--orange-bright);" aria-hidden="true"></i> Revisión de tus respuestas
                        </h3>
                        <div id="lista-revision" class="d-flex flex-column gap-3"></div>
                    </div>
                </div>

                <p class="small text-muted text-center mb-0">
                    <i class="bi bi-info-circle me-1" aria-hidden="true"></i>
                    Nivel orientativo basado en el Marco Común Europeo de Referencia (MCER). No es una certificación oficial.
                </p>
            </section>

        </div>
    </main>

    <!-- ==========================================
         MODAL DE ADVERTENCIA ANTI-SALIDA
         ========================================== -->
    <div class="modal fade" id="modalSalidaExamen" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
                <div class="p-4 text-center text-white" style="background: linear-gradient(135deg, #B91C1C, #EF4444);">
                    <i class="bi bi-shield-fill-exclamation display-4"></i>
                    <h4 class="fw-extrabold mt-2 mb-0">¡No salgas del examen!</h4>
                </div>
                <div class="p-4 text-center">
                    <p class="fw-bold text-dark mb-2" id="textoAdvertenciaSalida">
                        Detectamos que intentaste salir de la pantalla o cambiar de pestaña.
                    </p>
                    <p class="small text-muted mb-4">
                        Por seguridad académica, debes permanecer en esta interfaz hasta finalizar tu diagnóstico. Al tercer intento el test se cerrará automáticamente.
                    </p>
                    <button type="button" class="btn btn-3d-orange w-100" data-bs-dismiss="modal" id="btnVolverAlExamen">
                        Regresar al Examen
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- ==========================================
         FOOTER
         ========================================== -->
    <footer id="normalFooter" class="footer-shiftly py-4 mt-auto">
        <div class="container-xl text-center">
            <p class="small text-white-50 mb-0">
                &copy; 2026 ShiftlyLV · En ShiftlyLV creemos que el inglés puede llevarte más lejos.
            </p>
        </div>
        @include('partials.enlaces-legales')
    </footer>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

    <!-- Progreso del alumno desde la base de datos (antes de los demás scripts) -->
    @include('partials.progreso-servidor')


    <!-- Script Principal del Diagnóstico -->
    <!-- Voz femenina para la pronunciación (OpenAI TTS o voz del navegador) -->
    <script src="{{ asset('js/voz-femenina.js') }}"></script>

    <!-- Catálogo de rutas: conecta el nivel obtenido con la lección inicial recomendada -->
    <script src="{{ asset('js/rutas-catalogo.js') }}?v=5"></script>
    <script src="{{ asset('js/shiftly-progreso.js') }}?v=6"></script>

    <!-- Diagnóstico adaptativo: banco de preguntas, motor (reglas y ShiftlyLV Score) e interfaz -->
    <script src="{{ asset('js/diagnostico-banco.js') }}?v=1"></script>
    <script src="{{ asset('js/diagnostico-motor.js') }}?v=2"></script>
    <script src="{{ asset('js/diagnostico.js') }}?v=6"></script>
    @include('partials.cumplimiento')
</body>

</html>