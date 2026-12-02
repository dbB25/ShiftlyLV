/* ==========================================================
   SHIFTLY · RECUPERAR CONTRASEÑA
   Solo valida el formato del correo en el navegador; el envío
   lo hace Laravel (POST /recuperar-password), que manda por
   correo un enlace firmado de un solo uso que caduca en 60 min.
   Antes este script cancelaba el envío y simulaba un "CRUD" en
   localStorage con un código de 4 dígitos que nunca se verificaba
   en el servidor.
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formRecuperar");
    const correo = document.getElementById("email");
    const boton = document.getElementById("btnEnviarEnlace");
    const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Restos del flujo anterior: se borran del navegador
    try {
        localStorage.removeItem("recuperaciones");
        localStorage.removeItem("shiftly_cuentas_crud");
        sessionStorage.removeItem("recuperacionActualId");
        sessionStorage.removeItem("recuperacionCorreo");
    } catch (e) { /* sin acceso a storage */ }

    if (!formulario || !correo) return;

    const caja = correo.closest(".input-group-shiftly");

    correo.addEventListener("input", () => {
        const valor = correo.value.trim();
        if (caja) caja.style.borderColor = valor === "" ? "" : (REGEX_CORREO.test(valor) ? "#22C55E" : "#EF4444");
    });

    formulario.addEventListener("submit", (evento) => {
        if (!REGEX_CORREO.test(correo.value.trim())) {
            evento.preventDefault();
            if (caja) caja.style.borderColor = "#EF4444";
            correo.setAttribute("aria-invalid", "true");
            correo.focus();
            return;
        }

        if (boton) {
            boton.disabled = true;
            boton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span> Enviando...';
        }
    });
});
