{{--
    Banner de consentimiento de cookies + estilos de accesibilidad comunes.
    Se incluye una sola vez al final del <body> de cada página.
    Las cookies "necesarias" (sesión y CSRF de Laravel) no requieren consentimiento.
    El contenido de terceros (Google Maps) queda bloqueado hasta que el usuario lo acepte.
--}}
<link rel="stylesheet" href="{{ asset('css/cumplimiento.css') }}?v=3">

<div id="bannerCookies" class="banner-cookies" role="region" aria-labelledby="bannerCookiesTitulo" hidden>
    <div class="banner-cookies__caja">
        <h2 id="bannerCookiesTitulo" class="h6 fw-extrabold mb-2">Tu privacidad en ShiftlyLV</h2>
        <p class="small mb-3">
            Usamos cookies <strong>necesarias</strong> para mantener tu sesión y proteger los formularios, y guardamos tu
            progreso en tu navegador. Con tu permiso también cargamos <strong>contenido de terceros</strong>
            (el mapa de Google Maps en Contacto), que puede instalar sus propias cookies.
            Puedes cambiar tu decisión cuando quieras desde «Configurar cookies» en el pie de página.
            <a href="{{ route('legal.cookies') }}">Más información</a>.
        </p>

        <div id="panelPreferenciasCookies" class="banner-cookies__preferencias mb-3" hidden>
            <div class="form-check mb-2">
                <input class="form-check-input" type="checkbox" id="cookiesNecesarias" checked disabled>
                <label class="form-check-label small" for="cookiesNecesarias">
                    <strong>Necesarias</strong> (siempre activas): sesión, seguridad CSRF y preferencias de la app.
                </label>
            </div>
            <div class="form-check">
                <input class="form-check-input" type="checkbox" id="cookiesTerceros">
                <label class="form-check-label small" for="cookiesTerceros">
                    <strong>Contenido de terceros</strong>: mapa de Google Maps (Google puede usar cookies propias).
                </label>
            </div>
        </div>

        <div class="d-flex flex-wrap gap-2">
            <button type="button" class="btn-cookies" data-cookies="rechazar">Rechazar no esenciales</button>
            <button type="button" class="btn-cookies" data-cookies="aceptar">Aceptar todas</button>
            <button type="button" class="btn-cookies btn-cookies--secundario" data-cookies="configurar" aria-expanded="false" aria-controls="panelPreferenciasCookies">Configurar</button>
            <button type="button" class="btn-cookies btn-cookies--secundario" data-cookies="guardar" hidden>Guardar selección</button>
        </div>
    </div>
</div>

<script>
(function () {
    "use strict";
    var CLAVE = "shiftly_consentimiento_cookies";
    var VERSION = @json(config('shiftly.version_politicas'));
    var oyentes = [];

    function leer() {
        try {
            var dato = JSON.parse(localStorage.getItem(CLAVE) || "null");
            return dato && dato.version === VERSION ? dato : null;
        } catch (e) { return null; }
    }

    function guardar(terceros) {
        var dato = { version: VERSION, necesarias: true, terceros: !!terceros, fecha: new Date().toISOString() };
        try { localStorage.setItem(CLAVE, JSON.stringify(dato)); } catch (e) { /* sin almacenamiento */ }
        aplicar(dato);
        oyentes.forEach(function (fn) { fn(dato); });
        return dato;
    }

    // Carga o bloquea los elementos marcados con data-consentimiento="terceros"
    function aplicar(dato) {
        var permitido = !!(dato && dato.terceros);
        document.querySelectorAll('[data-consentimiento="terceros"]').forEach(function (el) {
            var aviso = el.parentElement && el.parentElement.querySelector("[data-aviso-consentimiento]");
            if (permitido) {
                if (!el.getAttribute("src") && el.dataset.src) el.setAttribute("src", el.dataset.src);
                el.hidden = false;
                if (aviso) aviso.hidden = true;
            } else {
                el.removeAttribute("src");
                el.hidden = true;
                if (aviso) aviso.hidden = false;
            }
        });
    }

    var banner, panel, chkTerceros, btnGuardar, btnConfigurar;

    function mostrarBanner(conPreferencias) {
        var actual = leer();
        chkTerceros.checked = !!(actual && actual.terceros);
        banner.hidden = false;
        panel.hidden = !conPreferencias;
        btnGuardar.hidden = !conPreferencias;
        btnConfigurar.setAttribute("aria-expanded", String(!!conPreferencias));
        // Solo se mueve el foco cuando el usuario abrió el panel a propósito
        if (conPreferencias) chkTerceros.focus();
    }

    function ocultarBanner() { banner.hidden = true; }

    window.ShiftlyConsentimiento = {
        obtener: leer,
        permite: function (categoria) { var d = leer(); return categoria === "necesarias" || !!(d && d[categoria]); },
        alCambiar: function (fn) { oyentes.push(fn); },
        aceptarTerceros: function () { guardar(true); ocultarBanner(); },
        abrirPreferencias: function () { mostrarBanner(true); }
    };

    document.addEventListener("DOMContentLoaded", function () {
        banner = document.getElementById("bannerCookies");
        panel = document.getElementById("panelPreferenciasCookies");
        chkTerceros = document.getElementById("cookiesTerceros");
        btnGuardar = banner.querySelector('[data-cookies="guardar"]');
        btnConfigurar = banner.querySelector('[data-cookies="configurar"]');

        banner.addEventListener("click", function (e) {
            var accion = e.target.closest("[data-cookies]");
            if (!accion) return;
            switch (accion.dataset.cookies) {
                case "aceptar": guardar(true); ocultarBanner(); break;
                case "rechazar": guardar(false); ocultarBanner(); break;
                case "guardar": guardar(chkTerceros.checked); ocultarBanner(); break;
                case "configurar":
                    var abrir = panel.hidden;
                    panel.hidden = !abrir;
                    btnGuardar.hidden = !abrir;
                    accion.setAttribute("aria-expanded", String(abrir));
                    break;
            }
        });

        banner.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && leer()) ocultarBanner();
        });

        document.addEventListener("click", function (e) {
            if (e.target.closest("[data-abrir-preferencias-cookies]")) {
                e.preventDefault();
                mostrarBanner(true);
            }
            if (e.target.closest("[data-aceptar-terceros]")) {
                e.preventDefault();
                window.ShiftlyConsentimiento.aceptarTerceros();
            }
        });

        var actual = leer();
        aplicar(actual);
        if (!actual) mostrarBanner(false);
    });
})();
</script>
