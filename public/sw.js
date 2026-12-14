/* ==========================================================
   SHIFTLY · SERVICE WORKER (PWA) — SOLO EN LÍNEA
   - ShiftlyLV se puede instalar como app, pero NO funciona sin internet:
     no guarda ninguna página ni archivo. Todo se pide siempre al
     servidor, así cada persona ve la versión más reciente y nadie
     puede abrir sin conexión las páginas privadas de otra sesión.
   - Sin conexión, las páginas muestran el aviso "Necesitas conexión".
   - Al activarse borra cualquier caché de versiones anteriores
     (shiftly-v1, shiftly-v2) que hubiera quedado en el dispositivo.
   ========================================================== */
const VERSION = "shiftly-v3-en-linea";

self.addEventListener("install", () => {
    // La versión nueva reemplaza a la anterior sin esperar a que se cierren las pestañas
    self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys()
            .then((claves) => Promise.all(claves.map((clave) => caches.delete(clave))))
            .then(() => self.clients.claim())
    );
});

const PAGINA_SIN_CONEXION =
    "<!doctype html><html lang='es'><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width, initial-scale=1'>" +
    "<title>Necesitas conexión · ShiftlyLV</title>" +
    "<body style='font-family:system-ui,sans-serif;text-align:center;padding:3rem 1.5rem;background:#F6F1FA;color:#1B1035'>" +
    "<h1 style='margin-bottom:.5rem'>Necesitas conexión a internet</h1>" +
    "<p>ShiftlyLV funciona solo en línea para que siempre tengas la versión más reciente y tus datos estén protegidos.</p>" +
    "<p>Revisa tu conexión y vuelve a intentarlo.</p>" +
    "<button onclick='location.reload()' style='margin-top:1rem;border:none;border-radius:1rem;padding:.7rem 1.4rem;" +
    "font-weight:800;font-size:1rem;color:#fff;background:#C2410C;cursor:pointer'>Reintentar</button>" +
    "</body></html>";

self.addEventListener("fetch", (evento) => {
    const { request } = evento;

    // Solo intervenimos en la navegación entre páginas del propio sitio;
    // el resto (CSS, JS, imágenes, APIs) va directo a la red como en cualquier web.
    if (request.mode !== "navigate" || new URL(request.url).origin !== self.location.origin) return;

    evento.respondWith(
        fetch(request).catch(() => new Response(PAGINA_SIN_CONEXION, {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        }))
    );
});
