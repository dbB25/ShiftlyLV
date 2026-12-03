# -*- coding: utf-8 -*-
CSS_BASE = r"""/* ==========================================================
   SHIFTLY · RUTA DE __NOMBRE_MAYUS__
   Árbol de lecciones gamificado (__FORMA_DESC__)
   ========================================================== */

:root {
    /* Paleta principal de Shiftly (index.css) */
    --sh-degradado: linear-gradient(135deg, #180C2E 0%, #2B1242 50%, #3E1248 100%);
    --sh-morado-profundo: #180C2E;
    --sh-ciruela: #4A154B;

    --sh-naranja: #FF6A2B;
    --sh-naranja-sombra: #C9440E;
    --sh-naranja-hover: #FF7D45;

    --sh-glass-fondo: rgba(255, 255, 255, 0.08);
    --sh-glass-borde: rgba(255, 255, 255, 0.22);

    --sh-blanco: #FFFFFF;
    --sh-lila: #F6F1FA;
    --sh-borde: #E2D5F0;
    --sh-borde-sombra: #D3C1E8;
    --sh-bloqueado-icono: #9C88B5;

    --sh-texto-claro: #FFFFFF;
    --sh-subtitulo: #D4C7E3;
    --sh-texto: #1B1035;
    --sh-texto-suave: #6B5C83;

    --sh-verde: #22C55E;
    --sh-verde-sombra: #16A34A;
}

body {
    background-color: var(--sh-lila);
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    color: var(--sh-texto);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
}

/* ==========================================
   NAVBAR
   ========================================== */
.navbar-ruta {
    background: var(--sh-morado-profundo);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.navbar-ruta .navbar-brand {
    color: var(--sh-blanco);
}

.navbar-ruta .nav-link {
    color: rgba(255, 255, 255, 0.82);
    font-weight: 600;
    border-radius: 1rem;
    padding: 0.5rem 1rem !important;
    transition: background-color 0.2s ease, color 0.2s ease;
}

.navbar-ruta .nav-link:hover,
.navbar-ruta .nav-link.active {
    color: var(--sh-blanco);
    background-color: rgba(255, 255, 255, 0.1);
}

.navbar-ruta .nav-link.active {
    box-shadow: inset 0 -3px 0 var(--sh-naranja);
}

/* ==========================================
   HERO
   ========================================== */
.hero-ruta {
    background: var(--sh-degradado);
    color: var(--sh-texto-claro);
    padding: 2.5rem 0 5.5rem;
    position: relative;
    overflow: hidden;
}

.hero-ruta::after {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.12;
    pointer-events: none;
}

.hero-ruta > .container-xl {
    position: relative;
    z-index: 1;
}

.hero-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: var(--sh-glass-fondo);
    border: 1px solid var(--sh-glass-borde);
    color: var(--sh-blanco);
    border-radius: 50rem;
    padding: 0.4rem 0.9rem;
    font-size: 0.8rem;
    font-weight: 700;
}

.hero-chip.naranja {
    background: rgba(255, 106, 43, 0.16);
    border-color: rgba(255, 106, 43, 0.45);
    color: #FFC2A6;
}

.hero-icono {
    width: 64px;
    height: 64px;
    border-radius: 1.25rem;
    background: var(--sh-naranja);
    box-shadow: 0 6px 0 var(--sh-naranja-sombra);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.9rem;
    color: var(--sh-blanco);
    flex-shrink: 0;
}

.hero-titulo {
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.1;
}

.hero-titulo span {
    color: var(--sh-naranja);
}

.hero-sub {
    color: var(--sh-subtitulo);
    max-width: 560px;
}

.stat-glass {
    background: var(--sh-glass-fondo);
    border: 1px solid var(--sh-glass-borde);
    border-radius: 1.25rem;
    padding: 0.9rem 1rem;
    height: 100%;
}

.stat-glass .stat-valor {
    font-size: 1.45rem;
    font-weight: 800;
    line-height: 1.1;
}

.stat-glass .stat-etiqueta {
    color: var(--sh-subtitulo);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.progress-ruta {
    height: 16px;
    background-color: rgba(255, 255, 255, 0.14);
    border-radius: 1rem;
    overflow: hidden;
}

.progress-ruta .progress-bar {
    background-color: var(--sh-naranja);
    box-shadow: inset 0 -4px 0 var(--sh-naranja-sombra);
    border-radius: 1rem;
    transition: width 0.6s ease;
}

/* ==========================================
   BOTONES 3D
   ========================================== */
.btn-shiftly {
    background-color: var(--sh-naranja);
    color: var(--sh-blanco);
    border: none;
    border-radius: 1rem;
    font-weight: 800;
    padding: 0.7rem 1.3rem;
    box-shadow: 0 5px 0 var(--sh-naranja-sombra);
    transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.2s ease;
}

.btn-shiftly:hover,
.btn-shiftly:focus-visible {
    background-color: var(--sh-naranja-hover);
    color: var(--sh-blanco);
}

.btn-shiftly:active {
    background-color: var(--sh-naranja) !important;
    color: var(--sh-blanco) !important;
    transform: translateY(4px);
    box-shadow: 0 1px 0 var(--sh-naranja-sombra);
}

.btn-glass {
    background: var(--sh-glass-fondo);
    border: 1px solid var(--sh-glass-borde);
    color: var(--sh-blanco);
    border-radius: 1rem;
    font-weight: 700;
    padding: 0.7rem 1.3rem;
}

.btn-glass:hover,
.btn-glass:focus-visible {
    background: rgba(255, 255, 255, 0.16);
    color: var(--sh-blanco);
    border-color: rgba(255, 255, 255, 0.35);
}

.btn-claro {
    background-color: var(--sh-blanco);
    border: 2px solid var(--sh-borde);
    color: var(--sh-ciruela);
    border-radius: 1rem;
    font-weight: 700;
    box-shadow: 0 4px 0 var(--sh-borde-sombra);
    transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.btn-claro:hover {
    background-color: var(--sh-lila);
    color: var(--sh-ciruela);
    border-color: var(--sh-borde-sombra);
}

.btn-claro:active {
    transform: translateY(3px);
    box-shadow: 0 1px 0 var(--sh-borde-sombra);
}

.btn-verde {
    background-color: var(--sh-verde);
    color: var(--sh-blanco);
    border: none;
    border-radius: 1rem;
    font-weight: 800;
    box-shadow: 0 5px 0 var(--sh-verde-sombra);
}

.btn-verde:hover {
    background-color: #2FD36B;
    color: var(--sh-blanco);
}

.btn-verde:active {
    transform: translateY(4px);
    box-shadow: 0 1px 0 var(--sh-verde-sombra);
}

.btn-icono {
    width: 36px;
    height: 36px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.75rem;
}

/* ==========================================
   TARJETAS
   ========================================== */
.contenido-ruta {
    margin-top: -3.5rem;
    position: relative;
    z-index: 2;
}

.tarjeta-3d {
    background-color: var(--sh-blanco);
    border: 2px solid var(--sh-borde);
    border-radius: 1.5rem;
    box-shadow: 0 6px 0 var(--sh-borde-sombra);
}

.tarjeta-titulo {
    color: var(--sh-texto);
    font-weight: 800;
    font-size: 1.05rem;
}

.texto-suave {
    color: var(--sh-texto-suave);
}

.tarjeta-siguiente {
    background-color: var(--sh-lila);
    border: 2px dashed var(--sh-borde-sombra);
    border-radius: 1.25rem;
}

/* ==========================================
   ÁRBOL DE LECCIONES
   ========================================== */
.arbol-wrapper {
    border-radius: 1.25rem;
    border: 2px solid var(--sh-borde);
    padding: 2.25rem 0.75rem 1.5rem;
}

.arbol {
    position: relative;
    margin: 0 auto;
    max-width: 440px;
    min-height: 200px;
}

.fila {
    position: relative;
    height: 150px;
}

.conector {
    display: block;
    overflow: visible;
    margin: -6px 0 -4px;
}

.conector .linea {
    fill: none;
    stroke-width: 4;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.conector .linea.fina {
    stroke-width: 2.5;
}

.c-completado .linea { stroke: var(--sh-verde); }
.c-completado .relleno { fill: var(--sh-verde); }
.c-actual .linea { stroke: var(--sh-naranja); }
.c-actual .relleno { fill: var(--sh-naranja); }
.c-bloqueado .linea { stroke: var(--sh-borde-sombra); }
.c-bloqueado .relleno { fill: var(--sh-borde-sombra); }

.c-actual .linea.anim {
    stroke-dasharray: 10 8;
    animation: flujo-conector 1.2s linear infinite;
}

@keyframes flujo-conector {
    to { stroke-dashoffset: -36; }
}

/* Nodo 3D */
.nodo {
    --c-cuerpo: var(--sh-borde);
    --c-sombra: var(--sh-borde-sombra);
    --c-icono: var(--sh-blanco);
    position: absolute;
    top: 0;
    width: 110px;
    height: 86px;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
}

.nodo svg {
    width: 110px;
    height: 86px;
    display: block;
    overflow: visible;
}

.nodo:focus-visible {
    outline: 3px solid var(--sh-naranja);
    outline-offset: 6px;
    border-radius: 1rem;
}

.nodo .cuerpo,
.nodo .detalle,
.nodo .nodo-icono i {
    transition: transform 0.12s ease;
}

.nodo .cuerpo > *,
.nodo .sombra > * {
    fill: var(--c-cuerpo);
    stroke: var(--c-cuerpo);
    stroke-width: 4;
    stroke-linejoin: round;
    stroke-linecap: round;
}

.nodo .sombra > * {
    fill: var(--c-sombra);
    stroke: var(--c-sombra);
}

.nodo .detalle > * {
    fill: rgba(255, 255, 255, 0.3);
}

.nodo .detalle .trazo {
    fill: none;
    stroke: rgba(255, 255, 255, 0.45);
    stroke-width: 2.5;
    stroke-linecap: round;
}

.nodo .detalle .txt {
    fill: rgba(255, 255, 255, 0.85);
    font: 800 12px 'Plus Jakarta Sans', sans-serif;
    text-anchor: middle;
}

.nodo:hover .cuerpo,
.nodo:hover .detalle,
.nodo:hover .nodo-icono i {
    transform: translateY(-3px);
}

.nodo:active .cuerpo,
.nodo:active .detalle,
.nodo:active .nodo-icono i {
    transform: translateY(6px);
}

.nodo-icono {
    position: absolute;
    transform: translate(-50%, -50%);
    color: var(--c-icono);
    font-size: 1.55rem;
    line-height: 1;
    pointer-events: none;
}

.nodo-icono i {
    display: inline-block;
    filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.15));
}

/* Estados */
.nodo-completado {
    --c-cuerpo: var(--sh-verde);
    --c-sombra: var(--sh-verde-sombra);
}

.nodo-actual {
    --c-cuerpo: var(--sh-naranja);
    --c-sombra: var(--sh-naranja-sombra);
}

.nodo-actual svg {
    animation: brillo-actual 2s ease-in-out infinite;
}

@keyframes brillo-actual {
    0%, 100% { filter: drop-shadow(0 0 0 rgba(255, 106, 43, 0)); }
    50% { filter: drop-shadow(0 0 14px rgba(255, 106, 43, 0.6)); }
}

.nodo-bloqueado {
    --c-cuerpo: var(--sh-borde);
    --c-sombra: var(--sh-borde-sombra);
    --c-icono: var(--sh-bloqueado-icono);
    cursor: not-allowed;
}

.nodo-bloqueado .detalle {
    opacity: 0.55;
}

.nodo-bloqueado .nodo-icono i {
    filter: none;
}

.nodo-bloqueado:hover .cuerpo,
.nodo-bloqueado:hover .detalle,
.nodo-bloqueado:hover .nodo-icono i {
    transform: none;
}

.nodo-insignia {
    position: absolute;
    top: -8px;
    right: -6px;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background-color: var(--sh-blanco);
    border: 2px solid var(--sh-verde);
    color: var(--sh-verde-sombra);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
    box-shadow: 0 3px 0 var(--sh-verde-sombra);
}

/* Burbuja al costado del nodo para no tapar los conectores */
.burbuja-inicio {
    position: absolute;
    left: calc(100% + 4px);
    top: 26px;
    white-space: nowrap;
    background-color: var(--sh-blanco);
    color: var(--sh-naranja);
    border: 2px solid var(--sh-borde);
    border-radius: 0.75rem;
    padding: 0.15rem 0.6rem;
    font-size: 0.72rem;
    font-weight: 800;
    text-transform: uppercase;
    box-shadow: 0 3px 0 var(--sh-borde-sombra);
    animation: rebote 1.4s ease-in-out infinite;
    pointer-events: none;
}

.burbuja-inicio.izquierda {
    left: auto;
    right: calc(100% + 4px);
}

@keyframes rebote {
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(4px); }
}

.burbuja-inicio.izquierda {
    animation-name: rebote-izquierda;
}

@keyframes rebote-izquierda {
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(-4px); }
}

.nodo-recien svg {
    animation: aparecer 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes aparecer {
    0% { transform: scale(0.6); }
    100% { transform: scale(1); }
}

.nodo-etiqueta {
    position: absolute;
    top: 98px;
    width: 140px;
    text-align: center;
    font-weight: 700;
    font-size: 0.82rem;
    line-height: 1.2;
    color: var(--sh-texto);
    pointer-events: none;
}

.nodo-etiqueta small {
    display: block;
    margin-top: 0.15rem;
    font-weight: 600;
    font-size: 0.72rem;
    color: var(--sh-texto-suave);
}

.etiqueta-bloqueada {
    color: var(--sh-bloqueado-icono);
}

/* Examen obligatorio de etapa: nodo color ciruela con aro dorado */
.nodo-examen svg {
    filter: drop-shadow(0 0 0 #F5B301) drop-shadow(0 0 6px rgba(245, 179, 1, 0.55));
}

.nodo-examen.nodo-actual {
    --c-cuerpo: var(--sh-ciruela);
    --c-sombra: #2B1242;
    --c-icono: #FFD45C;
}

.nodo-examen.nodo-actual svg {
    animation: brillo-examen 2s ease-in-out infinite;
}

@keyframes brillo-examen {
    0%, 100% { filter: drop-shadow(0 0 4px rgba(245, 179, 1, 0.45)); }
    50% { filter: drop-shadow(0 0 16px rgba(245, 179, 1, 0.9)); }
}

.nodo-examen.nodo-bloqueado svg {
    filter: none;
}

.pill-examen {
    display: inline-block;
    background-color: #FFF4CC;
    color: #7A4B00;
    border-radius: 50rem;
    padding: 0 0.45rem;
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
}

.pill-personal {
    display: inline-block;
    background-color: #FFE7DC;
    color: var(--sh-naranja-sombra);
    border-radius: 50rem;
    padding: 0 0.45rem;
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
}

/* Meta final */
.meta-final {
    text-align: center;
    padding-top: 0.5rem;
}

.meta-final .bandera {
    width: 54px;
    height: 54px;
    border-radius: 1rem;
    margin: 0 auto 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    background-color: var(--sh-borde);
    color: var(--sh-bloqueado-icono);
    box-shadow: 0 5px 0 var(--sh-borde-sombra);
}

.meta-final.lograda .bandera {
    background-color: var(--sh-naranja);
    color: var(--sh-blanco);
    box-shadow: 0 5px 0 var(--sh-naranja-sombra);
}

/* ==========================================
   ETAPAS DEL CURSO (A1 → C1)
   ========================================== */
.etapas-ruta {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
    gap: 0.45rem;
}

@media (min-width: 768px) {
    /* Las 5 etapas en una sola fila (6 con «Mis lecciones») */
    .etapas-ruta { grid-auto-flow: column; grid-auto-columns: 1fr; grid-template-columns: none; }
}

.etapa-tab {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.1rem;
    text-align: left;
    background-color: var(--sh-blanco);
    border: 2px solid var(--sh-borde);
    border-radius: 1rem;
    box-shadow: 0 4px 0 var(--sh-borde-sombra);
    padding: 0.45rem 0.55rem;
    color: var(--sh-texto);
    font-size: 0.78rem;
    min-width: 0;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.etapa-tab:hover { transform: translateY(-2px); }
.etapa-tab:focus-visible { outline: 3px solid var(--sh-ciruela); outline-offset: 2px; }
.etapa-tab .etapa-nombre { font-weight: 800; display: flex; align-items: center; gap: 0.35rem; }
.etapa-tab .etapa-conteo { color: var(--sh-texto-suave); font-weight: 600; font-size: 0.75rem; }
.etapa-tab .etapa-barra { width: 100%; height: 5px; border-radius: 50rem; background: var(--sh-lila); overflow: hidden; margin-top: 0.25rem; }
.etapa-tab .etapa-barra span { display: block; height: 100%; background: var(--sh-verde); }

.etapa-tab.completa { border-color: var(--sh-verde); box-shadow: 0 4px 0 var(--sh-verde-sombra); }
.etapa-tab.en-curso { border-color: var(--sh-naranja); box-shadow: 0 4px 0 var(--sh-naranja-sombra); }
.etapa-tab.en-curso .etapa-barra span { background: var(--sh-naranja); }
.etapa-tab.bloqueada { opacity: 0.75; }
.etapa-tab[aria-selected="true"] { background-color: var(--sh-morado-profundo); color: var(--sh-blanco); }
.etapa-tab[aria-selected="true"] .etapa-conteo { color: var(--sh-subtitulo); }

/* Saltar etapas con un examen */
.salto-etapa {
    border: 2px dashed var(--sh-borde);
    border-radius: 1rem;
    padding: 0.75rem 0.9rem;
    background-color: var(--sh-blanco);
}

.salto-etapa .bi-lightning-charge-fill,
.enlace-salto {
    color: #C2410C;
}

.enlace-salto:hover {
    color: var(--sh-ciruela);
}

.cabecera-etapa {
    position: relative;
    z-index: 1;
    background-color: var(--sh-blanco);
    border: 2px solid var(--sh-borde);
    border-radius: 1rem;
    padding: 0.75rem 1rem;
}

.cabecera-etapa .nivel-etapa {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.6rem;
    height: 2.6rem;
    border-radius: 0.8rem;
    background-color: var(--sh-naranja);
    color: var(--sh-blanco);
    font-weight: 800;
    box-shadow: 0 4px 0 var(--sh-naranja-sombra);
}

.cabecera-etapa.completa .nivel-etapa { background-color: var(--sh-verde); box-shadow: 0 4px 0 var(--sh-verde-sombra); }
.cabecera-etapa.bloqueada .nivel-etapa { background-color: var(--sh-bloqueado-icono); box-shadow: 0 4px 0 var(--sh-borde-sombra); }

.siguiente-etapa {
    position: relative;
    z-index: 1;
    text-align: center;
    padding-top: 0.75rem;
}

/* ==========================================
   LEYENDA Y LISTAS
   ========================================== */
.leyenda-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 600;
    font-size: 0.9rem;
}

.leyenda-muestra {
    width: 34px;
    height: 26px;
    border-radius: 0.6rem;
    flex-shrink: 0;
}

.leyenda-muestra.completado { background-color: var(--sh-verde); box-shadow: 0 4px 0 var(--sh-verde-sombra); }
.leyenda-muestra.actual { background-color: var(--sh-naranja); box-shadow: 0 4px 0 var(--sh-naranja-sombra); }
.leyenda-muestra.bloqueado { background-color: var(--sh-borde); box-shadow: 0 4px 0 var(--sh-borde-sombra); }

.forma-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    background-color: var(--sh-lila);
    border: 1px solid var(--sh-borde);
    color: var(--sh-ciruela);
    border-radius: 50rem;
    padding: 0.25rem 0.7rem;
    font-size: 0.75rem;
    font-weight: 700;
}

.item-personal {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 1rem;
    background-color: var(--sh-lila);
    border: 1px solid var(--sh-borde);
}

.item-personal .titulo-item {
    font-weight: 700;
    font-size: 0.9rem;
    word-break: break-word;
}

.enlace-ruta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.6rem 0.9rem;
    border-radius: 1rem;
    border: 2px solid var(--sh-borde);
    color: var(--sh-ciruela);
    font-weight: 700;
    font-size: 0.9rem;
    text-decoration: none;
    transition: background-color 0.2s ease, transform 0.2s ease;
}

.enlace-ruta:hover {
    background-color: var(--sh-lila);
    color: var(--sh-ciruela);
    transform: translateX(4px);
}

.badge-estado {
    font-size: 0.7rem;
    font-weight: 800;
    border-radius: 50rem;
    padding: 0.3rem 0.65rem;
}

.badge-estado.completado { background-color: #DCFCE7; color: var(--sh-verde-sombra); }
.badge-estado.actual { background-color: #FFE7DC; color: var(--sh-naranja-sombra); }
.badge-estado.bloqueado { background-color: var(--sh-lila); color: var(--sh-bloqueado-icono); }

/* ==========================================
   MODALES
   ========================================== */
.modal-ruta .modal-content {
    border: 2px solid var(--sh-borde);
    border-radius: 1.5rem;
    box-shadow: 0 8px 0 var(--sh-borde-sombra);
    overflow: hidden;
}

.modal-ruta .modal-header {
    background: var(--sh-degradado);
    color: var(--sh-blanco);
    border-bottom: none;
}

.modal-ruta .modal-header .btn-close {
    filter: invert(1) grayscale(1) brightness(2);
}

.modal-ruta .modal-footer {
    border-top: 2px solid var(--sh-lila);
}

.modal-icono {
    width: 48px;
    height: 48px;
    border-radius: 1rem;
    background-color: var(--sh-naranja);
    box-shadow: 0 4px 0 var(--sh-naranja-sombra);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    flex-shrink: 0;
}

.vocab-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.6rem 0.85rem;
    border-radius: 0.9rem;
    background-color: var(--sh-lila);
    border: 1px solid var(--sh-borde);
}

.vocab-item .en {
    font-weight: 800;
    color: var(--sh-texto);
}

.vocab-item .es {
    font-size: 0.85rem;
    color: var(--sh-texto-suave);
}

.form-control-ruta,
.form-select-ruta {
    border: 2px solid var(--sh-borde);
    border-radius: 0.9rem;
    padding: 0.65rem 0.9rem;
}

.form-control-ruta:focus,
.form-select-ruta:focus {
    border-color: var(--sh-naranja);
    box-shadow: 0 0 0 0.2rem rgba(255, 106, 43, 0.15);
}

.form-label {
    font-weight: 700;
    font-size: 0.88rem;
}

/* Toast */
.toast-ruta {
    border: 2px solid var(--sh-borde);
    border-radius: 1rem;
    box-shadow: 0 5px 0 var(--sh-borde-sombra);
}

/* ==========================================
   FOOTER
   ========================================== */
.footer-ruta {
    background-color: var(--sh-morado-profundo);
    color: var(--sh-subtitulo);
}

/* ==========================================
   RESPONSIVO Y ACCESIBILIDAD
   ========================================== */
@media (max-width: 575.98px) {
    .hero-ruta {
        padding: 1.75rem 0 5rem;
    }

    .hero-icono {
        width: 52px;
        height: 52px;
        font-size: 1.5rem;
    }

    .arbol-wrapper {
        padding: 2rem 0.25rem 1.25rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .nodo-actual svg,
    .nodo-examen.nodo-actual svg,
    .burbuja-inicio,
    .nodo-recien svg,
    .c-actual .linea.anim {
        animation: none;
    }
}

/* ==========================================
   ESTILO EXCLUSIVO DE LA CARRERA
   ========================================== */
"""
