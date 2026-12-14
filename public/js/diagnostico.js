/* ==========================================================
   SHIFTLY · DIAGNÓSTICO ADAPTATIVO (interfaz de /diagnostico)
   1. Elige la carrera (por defecto la del perfil).
   2. Examen de 10 preguntas en modo protegido; la dificultad la decide
      diagnostico-motor.js (B1 al inicio, sube con 2 aciertos, baja con 1 error).
   3. Resultado: nivel MCER orientativo + ShiftlyLV Score 0–160.
      - Se guarda en "shiftlyDiagnosticoResultado" y en la base de datos.
      - "shiftly_usuario_activo" recibe nivel, score y carreraEvaluada.
      - La ruta de la carrera marca como completadas las lecciones previas
        a la de inicio (ShiftlyProgreso.aplicarUbicacion → base de datos).
   Requiere: diagnostico-banco.js, diagnostico-motor.js, rutas-catalogo.js,
   shiftly-progreso.js y voz-femenina.js.
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const D = window.ShiftlyDiagnostico;
    const P = window.ShiftlyProgreso;
    const $ = (id) => document.getElementById(id);
    if (!D || !$("btnIniciarExamen")) return;

    const SESSION_KEY = "shiftly_usuario_activo";
    const RESULTADO_KEY = "shiftlyDiagnosticoResultado";
    const DURACION_SEG = 600;
    const MAX_SALIDAS = 3;
    const INFO_NIVEL = window.SHIFTLY_NIVELES_DIAGNOSTICO || [];

    const escaparHTML = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

    // Pantallas y controles
    const pantallaInicio = $("pantalla-inicio");
    const pantallaExamen = $("pantalla-examen");
    const pantallaResultados = $("pantalla-resultados");
    const formulario = $("diagnostico-form");
    const botonesOpcion = [...document.querySelectorAll(".opcion-respuesta")];
    const pills = [...document.querySelectorAll(".career-select-pill")];
    const escalera = $("indicador-dificultad");
    const modalSalida = window.bootstrap ? new bootstrap.Modal($("modalSalidaExamen")) : null;

    // Estado
    let carrera = "general";
    let examen = null;
    let pregunta = null;
    let seleccion = null;
    let nivelAnterior = null;
    let examenActivo = false;
    let finalizado = false;
    let salidas = 0;
    let tiempoRestante = DURACION_SEG;
    let temporizador = null;

    // ==========================================================
    // 1. Carrera a evaluar
    // ==========================================================
    function elegirCarrera(slug) {
        carrera = D.CARRERAS.includes(slug) ? slug : "general";
        pills.forEach((pill) => {
            const activa = pill.dataset.career === carrera;
            pill.classList.toggle("active", activa);
            pill.setAttribute("aria-pressed", String(activa));
        });
    }

    pills.forEach((pill) => pill.addEventListener("click", () => elegirCarrera(pill.dataset.career)));
    elegirCarrera(P ? P.carreraDelUsuario() : null);

    // ==========================================================
    // 2. Modo examen protegido
    // ==========================================================
    function alSalirDeLaPagina(e) {
        if (!examenActivo) return;
        e.preventDefault();
        e.returnValue = "Tienes un examen diagnóstico en curso. ¿Seguro que deseas salir?";
        return e.returnValue;
    }

    function registrarSalida() {
        if (!examenActivo) return;
        salidas++;
        $("tabLeaveCount").textContent = salidas;
        if (salidas >= MAX_SALIDAS) {
            if (modalSalida) modalSalida.hide();
            finalizar("salidas");
            return;
        }
        $("textoAdvertenciaSalida").innerHTML =
            `Detectamos que saliste de la interfaz (<strong>Advertencia ${salidas} de ${MAX_SALIDAS}</strong>).`;
        if (modalSalida) modalSalida.show();
    }

    function actualizarReloj() {
        const min = String(Math.floor(tiempoRestante / 60)).padStart(2, "0");
        const seg = String(tiempoRestante % 60).padStart(2, "0");
        $("examTimer").textContent = `${min}:${seg}`;
    }

    function activarModoBloqueo() {
        examenActivo = true;
        document.body.classList.add("exam-locked");
        $("normalNavbar").classList.add("d-none");
        $("normalFooter").classList.add("d-none");
        $("examLockHeader").classList.remove("d-none");

        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {});
        }
        history.pushState(null, "", location.href);
        window.addEventListener("beforeunload", alSalirDeLaPagina);

        tiempoRestante = DURACION_SEG;
        actualizarReloj();
        temporizador = setInterval(() => {
            tiempoRestante--;
            actualizarReloj();
            if (tiempoRestante <= 0) finalizar("tiempo");
        }, 1000);
    }

    function desactivarModoBloqueo() {
        examenActivo = false;
        clearInterval(temporizador);
        document.body.classList.remove("exam-locked");
        window.removeEventListener("beforeunload", alSalirDeLaPagina);
        $("examLockHeader").classList.add("d-none");
        $("normalNavbar").classList.remove("d-none");
        $("normalFooter").classList.remove("d-none");
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
        }
    }

    window.addEventListener("popstate", () => {
        if (!examenActivo) return;
        history.pushState(null, "", location.href);
        registrarSalida();
    });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) registrarSalida();
    });
    document.addEventListener("contextmenu", (e) => {
        if (examenActivo) e.preventDefault();
    });

    // ==========================================================
    // 3. Preguntas
    // ==========================================================
    function reproducir(texto, boton) {
        if (!window.reproducirAudioIngles) {
            $("btnNoPuedoEscuchar").classList.add("fw-bold", "text-danger");
            return;
        }
        if (boton) boton.classList.add("sonando");
        Promise.resolve(window.reproducirAudioIngles(texto))
            .catch(() => $("btnNoPuedoEscuchar").classList.add("fw-bold", "text-danger"))
            .finally(() => setTimeout(() => boton && boton.classList.remove("sonando"), 600));
    }

    function pintarEscalera(nivel) {
        const i = D.NIVELES.indexOf(nivel);
        escalera.classList.remove("subio", "bajo");
        if (nivelAnterior && nivelAnterior !== nivel) {
            void escalera.offsetWidth; // reinicia la animación
            escalera.classList.add(i > D.NIVELES.indexOf(nivelAnterior) ? "subio" : "bajo");
        }
        escalera.querySelectorAll("span").forEach((span) => {
            const j = D.NIVELES.indexOf(span.dataset.nivel);
            span.classList.toggle("actual", j === i);
            span.classList.toggle("alcanzado", j < i);
        });
        const info = INFO_NIVEL.find((n) => n.nivel === nivel);
        $("nivel-pregunta-badge").textContent = `Dificultad de esta pregunta: ${info ? info.nombre : nivel}`;
        nivelAnterior = nivel;
    }

    function marcarSeleccion() {
        botonesOpcion.forEach((btn, i) => {
            btn.classList.toggle("seleccionada", seleccion === i);
            btn.setAttribute("aria-checked", String(seleccion === i));
        });
    }

    function mostrar(p) {
        pregunta = p;
        seleccion = null;

        $("progreso-texto").textContent = `Pregunta ${p.numero} de ${p.total}`;
        $("barra-progreso").style.width = `${Math.round(((p.numero - 1) / p.total) * 100)}%`;
        pintarEscalera(p.nivel);

        $("pregunta-categoria").textContent = p.categoria;
        $("pregunta-texto").textContent = p.texto;
        $("pregunta-contexto").textContent = p.contexto;

        const esEscucha = p.tipo === "escucha";
        $("bloque-escucha").classList.toggle("d-none", !esEscucha);
        $("btnEscucharPregunta").classList.toggle("d-none", esEscucha);
        $("btnNoPuedoEscuchar").classList.remove("fw-bold", "text-danger");

        botonesOpcion.forEach((btn, i) => {
            btn.querySelector(".option-label").textContent = p.opciones[i];
        });
        marcarSeleccion();
        $("mensaje-error").classList.add("d-none");

        const btnSiguiente = $("siguiente");
        btnSiguiente.disabled = false;
        btnSiguiente.innerHTML = p.numero === p.total
            ? 'Finalizar examen <i class="bi bi-check-circle-fill ms-1"></i>'
            : 'Siguiente <i class="bi bi-arrow-right ms-1"></i>';

        // La pregunta de escucha suena sola al aparecer (ya hubo un clic del alumno)
        if (esEscucha) reproducir(p.audio, $("btnReproducirEscucha"));
    }

    botonesOpcion.forEach((btn) => btn.addEventListener("click", () => {
        seleccion = Number(btn.dataset.option);
        marcarSeleccion();
        $("mensaje-error").classList.add("d-none");
    }));

    // Atajos: 1–4 o A–D eligen una opción
    document.addEventListener("keydown", (e) => {
        if (!examenActivo || !pregunta || e.ctrlKey || e.metaKey || e.altKey) return;
        const indice = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
        if (indice >= 0 && e.key.length === 1) {
            seleccion = indice;
            marcarSeleccion();
            botonesOpcion[indice].focus();
        }
    });

    $("btnEscucharPregunta").addEventListener("click", () => pregunta && reproducir(pregunta.audio, $("btnEscucharPregunta")));
    $("btnReproducirEscucha").addEventListener("click", () => pregunta && reproducir(pregunta.audio, $("btnReproducirEscucha")));
    $("btnNoPuedoEscuchar").addEventListener("click", () => {
        const escrita = examen && examen.cambiarPorEscrita();
        if (escrita) mostrar(escrita);
    });

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!examen || !pregunta || finalizado) return;
        if (seleccion === null) {
            $("mensaje-error").classList.remove("d-none");
            return;
        }
        const { terminado } = examen.responder(seleccion);
        pregunta = null;
        if (terminado) {
            finalizar("completo");
            return;
        }
        mostrar(examen.siguiente());
        $("pregunta-texto").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    $("btnIniciarExamen").addEventListener("click", () => {
        // La lección de inicio depende de las etapas de la ruta elegida
        const rutaElegida = P ? P.carreraPorSlug(carrera) : null;
        examen = D.crearExamen({ carrera, lecciones: rutaElegida ? rutaElegida.lecciones : null });
        finalizado = false;
        salidas = 0;
        $("tabLeaveCount").textContent = "0";
        pantallaInicio.classList.add("d-none");
        pantallaExamen.classList.remove("d-none");
        activarModoBloqueo();
        mostrar(examen.siguiente());
        window.scrollTo({ top: 0 });
    });

    // ==========================================================
    // 4. Resultado, ubicación en la ruta y guardado
    // ==========================================================
    function leerJSON(clave) {
        try { return JSON.parse(localStorage.getItem(clave) || "null"); } catch (e) { return null; }
    }

    function escribirJSON(clave, valor) {
        try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* almacenamiento bloqueado */ }
    }

    function finalizar(motivo) {
        if (finalizado || !examen) return;
        finalizado = true;
        desactivarModoBloqueo();

        const r = examen.resultado();
        const info = INFO_NIVEL.find((n) => n.nivel === r.nivel) || { nombre: r.nivel, descripcion: "", recomendacion: "" };
        const ruta = P ? P.carreraPorSlug(r.carreraSlug) : null;

        // Mismos campos que antes (dashboard, recomendaciones y /resultado) + los del test adaptativo
        const resultado = {
            nivel: r.nivel,
            nombre: info.nombre,
            descripcion: info.descripcion,
            recomendacion: info.recomendacion,
            carrera: ruta ? ruta.nombre : r.carreraSlug,
            carreraSlug: r.carreraSlug,
            score: r.score,
            scoreMaximo: r.scoreMaximo,
            aciertos: r.aciertos,
            total: r.total,
            respondidas: r.respondidas,
            leccionInicial: r.leccionInicial,
            recorrido: r.recorrido,
            motivoFin: motivo,
            revision: r.revision,
            fecha: new Date().toISOString()
        };

        escribirJSON(RESULTADO_KEY, resultado);
        if (window.ShiftlyServidor) window.ShiftlyServidor.guardarDiagnostico(resultado);

        // Sesión del navegador: nivel y score del último diagnóstico
        const sesion = leerJSON(SESSION_KEY);
        if (sesion) escribirJSON(SESSION_KEY, { ...sesion, nivel: r.nivel, score: r.score, carreraEvaluada: r.carreraSlug });

        // Ubicación: completa las lecciones anteriores a la de inicio (nunca quita avance)
        let nuevas = 0;
        let xpGanado = 0;
        if (P && ruta) {
            const antes = P.resumenCarrera(r.carreraSlug);
            nuevas = P.aplicarUbicacion(r.carreraSlug, r.leccionInicial);
            xpGanado = Math.max(0, P.resumenCarrera(r.carreraSlug).xp - antes.xp);
        }

        pintarResultado(resultado, ruta, nuevas, xpGanado);
    }

    function textoRuta(resultado, ruta, resumen, nuevas) {
        const inicio = ruta.lecciones[resultado.leccionInicial - 1];
        const siguiente = resumen && resumen.siguiente;
        if (resultado.leccionInicial === 1) {
            return `Empiezas desde la Lección 1: «${inicio.titulo}». ${resumen && resumen.completadas ? "Tu avance anterior se conserva." : "Cada lección te suma XP."}`;
        }
        if (nuevas > 0) {
            const etapas = (ruta.etapas || []).filter((e) => e.hasta < resultado.leccionInicial).map((e) => e.nivel);
            const textoEtapas = etapas.length ? ` (etapa${etapas.length === 1 ? "" : "s"} ${etapas.join(", ")})` : "";
            return `Marcamos como completadas las lecciones 1 a ${resultado.leccionInicial - 1}${textoEtapas} y desbloqueamos la Lección ${resultado.leccionInicial}: «${inicio.titulo}».`;
        }
        return siguiente
            ? `Tu ruta ya iba más adelante, en la Lección ${siguiente.numero}: «${siguiente.titulo}». Conservamos tu avance.`
            : "¡Ya completaste toda esta ruta! Conservamos tu avance.";
    }

    function pintarMiniRuta(resumen, ruta) {
        const base = resumen.lecciones.filter((l) => !l.personalizada);
        // Rutas largas (curso de 50 lecciones): un nodo por etapa A1 → C1
        if (base.length > 10 && ruta && Array.isArray(ruta.etapas) && ruta.etapas.length) {
            $("resultado-mini-ruta").innerHTML = ruta.etapas.map((e) => {
                const hechas = Math.max(0, Math.min(e.hasta, resumen.completadas) - e.desde + 1);
                const total = e.hasta - e.desde + 1;
                const estado = hechas === total ? "completado" : (resumen.completadas + 1 >= e.desde ? "actual" : "bloqueado");
                const etiqueta = { completado: "completada", actual: "en curso", bloqueado: "bloqueada" }[estado];
                const contenido = estado === "completado" ? '<i class="bi bi-check-lg" aria-hidden="true"></i>' : escaparHTML(e.nivel);
                return `<li class="${estado}"><span class="mini-nodo" title="Etapa ${e.numero} · ${escaparHTML(e.nivel)}: ${hechas}/${total}"
                            aria-label="Etapa ${e.numero}, nivel ${escaparHTML(e.nivel)}: ${hechas} de ${total} lecciones (${etiqueta})">${contenido}</span></li>`;
            }).join("");
            return;
        }
        $("resultado-mini-ruta").innerHTML = base.map((l, i) => {
            const estado = i < resumen.completadas ? "completado" : (i === resumen.completadas ? "actual" : "bloqueado");
            const etiqueta = { completado: "completada", actual: "siguiente", bloqueado: "bloqueada" }[estado];
            const contenido = estado === "completado"
                ? '<i class="bi bi-check-lg" aria-hidden="true"></i>'
                : (estado === "actual" ? l.numero : '<i class="bi bi-lock-fill" aria-hidden="true"></i>');
            return `<li class="${estado}"><span class="mini-nodo" title="Lección ${l.numero}: ${escaparHTML(l.titulo)}"
                        aria-label="Lección ${l.numero}: ${escaparHTML(l.titulo)} (${etiqueta})">${contenido}</span></li>`;
        }).join("");
    }

    function animarScore(score) {
        const destino = $("resultado-score");
        const reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        $("resultado-score-relleno").style.width = `${(score / D.SCORE_MAXIMO) * 100}%`;
        $("resultado-score-barra").setAttribute("aria-label", `ShiftlyLV Score: ${score} de ${D.SCORE_MAXIMO}`);
        if (reducido) {
            destino.textContent = score;
            return;
        }
        const inicio = performance.now();
        const paso = (ahora) => {
            const t = Math.min(1, (ahora - inicio) / 1100);
            destino.textContent = Math.round(score * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
    }

    function pintarResultado(resultado, ruta, nuevas, xpGanado) {
        pantallaExamen.classList.add("d-none");
        pantallaResultados.classList.remove("d-none");

        $("resultado-nivel-codigo").textContent = resultado.nivel;
        $("resultado-nivel-nombre").textContent = resultado.nombre;
        $("resultado-descripcion").textContent = resultado.descripcion;
        document.querySelectorAll(".score-rangos span").forEach((span) => {
            span.classList.toggle("activo", span.textContent === resultado.nivel);
        });
        animarScore(resultado.score);

        $("resultado-aciertos").textContent = `${resultado.aciertos}/${resultado.total}`;
        $("resultado-saltadas").textContent = resultado.leccionInicial - 1;
        $("resultado-xp").textContent = `+${xpGanado}`;

        if (ruta) {
            const resumen = P.resumenCarrera(resultado.carreraSlug);
            const base = ($("btnIrRuta").dataset.urlBase || "").replace(/\/$/, "");
            $("resultado-carrera").textContent = ruta.nombre;
            $("resultado-recomendacion").textContent = `${textoRuta(resultado, ruta, resumen, nuevas)} ${resultado.recomendacion}`;
            $("btnIrRuta").href = `${base}/ruta-${encodeURIComponent(resultado.carreraSlug)}`;
            $("textoIrRuta").textContent = `Ir a mi Ruta de ${ruta.nombre}`;
            pintarMiniRuta(resumen, ruta);
        }

        const avisos = {
            tiempo: "Se acabó el tiempo: las preguntas sin responder cuentan como incorrectas.",
            salidas: "El examen terminó porque saliste de la pantalla 3 veces: las preguntas sin responder cuentan como incorrectas."
        };
        if (avisos[resultado.motivoFin]) {
            $("resultado-recomendacion").insertAdjacentHTML("beforebegin",
                `<div class="alert alert-warning rounded-4 small fw-semibold py-2">${avisos[resultado.motivoFin]}</div>`);
        }

        $("lista-revision").innerHTML = resultado.revision.map((item, i) => `
            <div class="p-3 rounded-4" style="background-color: ${item.correcta ? "#F0FDF4" : "#FEF2F2"}; border: 2px solid ${item.correcta ? "#86EFAC" : "#FECACA"};">
                <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
                    <strong class="small" style="color: var(--purple-dark);">${i + 1}. ${escaparHTML(item.pregunta)}</strong>
                    <span class="d-flex gap-1 flex-shrink-0">
                        <span class="badge rounded-pill text-bg-light border">${escaparHTML(item.nivel)}</span>
                        <span class="badge rounded-pill ${item.correcta ? "bg-success" : "bg-danger"}">${item.correcta ? "Correcta" : "Incorrecta"}</span>
                    </span>
                </div>
                <div class="small mb-1">
                    <strong>Tu respuesta:</strong> ${escaparHTML(item.respuestaElegida)}
                    ${item.correcta ? "" : ` · <strong class="text-success">Correcta:</strong> ${escaparHTML(item.respuestaCorrecta)}`}
                </div>
                <div class="small text-muted"><i class="bi bi-info-circle-fill me-1"></i>${escaparHTML(item.explicacion)}</div>
            </div>`).join("");

        window.scrollTo({ top: 0 });
        pantallaResultados.focus({ preventScroll: true });
    }
});
