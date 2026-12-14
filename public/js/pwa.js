/* ==========================================================
   SHIFTLY · REGISTRO DE LA PWA
   Registra public/sw.js y muestra un botón "Instalar app"
   cuando el navegador permite instalar ShiftlyLV.
   Cargar con <script src="…/js/pwa.js" defer></script>.
   ========================================================== */
(function () {
    "use strict";

    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

    // sw.js vive en la raíz de /public (un nivel arriba de /js)
    const script = document.currentScript;
    const urlSw = new URL("../sw.js", script ? script.src : window.location.href);

    // Si había una versión anterior controlando la página, recargar una vez
    // cuando la nueva tome el control, para mostrar siempre lo más reciente.
    const habiaControlador = Boolean(navigator.serviceWorker.controller);
    let recargando = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!habiaControlador || recargando) return;
        recargando = true;
        window.location.reload();
    });

    window.addEventListener("load", () => {
        // updateViaCache "none": el navegador nunca usa una copia guardada de sw.js,
        // así cada visita con internet comprueba si hay una versión nueva.
        navigator.serviceWorker.register(urlSw.href, { updateViaCache: "none" })
            .then((registro) => registro.update())
            .catch((error) => {
                console.warn("No se pudo registrar el service worker de ShiftlyLV.", error);
            });
    });

    // ---------------- Botón "Instalar app" ----------------
    let eventoInstalacion = null;

    function crearBoton() {
        if (document.getElementById("btnInstalarShiftly")) return;
        const boton = document.createElement("button");
        boton.id = "btnInstalarShiftly";
        boton.type = "button";
        boton.innerHTML = '<i class="bi bi-download me-1"></i> Instalar app';
        boton.setAttribute("aria-label", "Instalar ShiftlyLV en este dispositivo");
        Object.assign(boton.style, {
            position: "fixed",
            left: "16px",
            bottom: "16px",
            zIndex: "1080",
            border: "none",
            borderRadius: "1rem",
            padding: "0.6rem 1rem",
            fontWeight: "800",
            fontFamily: "inherit",
            color: "#FFFFFF",
            background: "#FF6A2B",
            boxShadow: "0 4px 0 #C9440E"
        });
        boton.addEventListener("click", async () => {
            if (!eventoInstalacion) return;
            eventoInstalacion.prompt();
            await eventoInstalacion.userChoice;
            eventoInstalacion = null;
            boton.remove();
        });
        document.body.appendChild(boton);
    }

    window.addEventListener("beforeinstallprompt", (evento) => {
        evento.preventDefault();
        eventoInstalacion = evento;
        crearBoton();
    });

    window.addEventListener("appinstalled", () => {
        const boton = document.getElementById("btnInstalarShiftly");
        if (boton) boton.remove();
    });
})();
