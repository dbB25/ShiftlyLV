/* ==========================================================
   SHIFTLY · NUEVA CONTRASEÑA (desde el enlace del correo)
   Solo ayuda en el navegador (mostrar/ocultar, medidor y
   coincidencia). El cambio real lo hace Laravel al recibir el
   token firmado (POST /new-password). Antes este script
   cancelaba el envío y guardaba la contraseña en texto plano
   en localStorage sin cambiar nada en el servidor.
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formCambiarPassword");
    const passNueva = document.getElementById("passNueva");
    const passConfirmar = document.getElementById("passConfirmar");
    const mensaje = document.getElementById("mensajeCambio");
    const boton = document.getElementById("btnCrearPassword");
    const barra = document.getElementById("newPassStrengthBar");
    const textoFuerza = document.getElementById("newPassStrengthText");
    const textoCoincide = document.getElementById("matchStatusText");
    const MINIMO = 8;

    // Restos del flujo anterior (contraseñas en texto plano): se borran
    try {
        localStorage.removeItem("shiftly_cuentas_crud");
        localStorage.removeItem("recuperaciones");
        sessionStorage.removeItem("recuperacionCorreo");
        sessionStorage.removeItem("recuperacionActualId");
    } catch (e) { /* sin acceso a storage */ }

    document.querySelectorAll(".toggle-pass").forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = document.getElementById(btn.dataset.target);
            if (!input) return;
            const mostrar = input.type === "password";
            input.type = mostrar ? "text" : "password";
            btn.querySelector("i").className = mostrar ? "bi bi-eye-slash" : "bi bi-eye";
            btn.setAttribute("aria-pressed", String(mostrar));
        });
    });

    function mostrarMensaje(texto, tipo) {
        if (!mensaje) return;
        mensaje.textContent = texto;
        mensaje.className = `alert alert-${tipo} text-start mb-3 rounded-4 py-2 px-3 small fw-bold`;
    }

    function evaluarFuerza() {
        if (!passNueva || !barra || !textoFuerza) return;
        const v = passNueva.value;
        let puntos = 0;
        if (v.length >= MINIMO) puntos++;
        if (/[A-Z]/.test(v)) puntos++;
        if (/[0-9]/.test(v)) puntos++;
        if (/[^A-Za-z0-9]/.test(v)) puntos++;

        if (!v) {
            barra.style.width = "0%";
            textoFuerza.textContent = `Mínimo ${MINIMO} caracteres`;
            textoFuerza.style.color = "";
        } else if (v.length < MINIMO) {
            barra.style.width = "30%"; barra.style.backgroundColor = "#EF4444";
            textoFuerza.textContent = `Muy corta (mín. ${MINIMO})`; textoFuerza.style.color = "#B91C1C";
        } else if (puntos <= 2) {
            barra.style.width = "65%"; barra.style.backgroundColor = "#F59E0B";
            textoFuerza.textContent = "Seguridad media"; textoFuerza.style.color = "#92400E";
        } else {
            barra.style.width = "100%"; barra.style.backgroundColor = "#22C55E";
            textoFuerza.textContent = "¡Contraseña fuerte!"; textoFuerza.style.color = "#15803D";
        }
    }

    function evaluarCoincidencia() {
        if (!textoCoincide || !passConfirmar) return;
        if (!passConfirmar.value) { textoCoincide.textContent = ""; return; }
        const iguales = passConfirmar.value === passNueva.value;
        textoCoincide.textContent = iguales ? "Coinciden" : "No coinciden";
        textoCoincide.style.color = iguales ? "#15803D" : "#B91C1C";
    }

    passNueva?.addEventListener("input", () => { evaluarFuerza(); evaluarCoincidencia(); });
    passConfirmar?.addEventListener("input", evaluarCoincidencia);

    formulario?.addEventListener("submit", (evento) => {
        if (!passNueva.value || passNueva.value.length < MINIMO) {
            evento.preventDefault();
            mostrarMensaje(`La nueva contraseña debe tener al menos ${MINIMO} caracteres.`, "warning");
            passNueva.focus();
            return;
        }
        if (passNueva.value !== passConfirmar.value) {
            evento.preventDefault();
            mostrarMensaje("La nueva contraseña y la confirmación no coinciden.", "danger");
            passConfirmar.focus();
            return;
        }
        if (boton) {
            boton.disabled = true;
            boton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span> Guardando...';
        }
    });
});
