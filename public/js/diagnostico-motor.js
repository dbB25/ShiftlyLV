/* ==========================================================
   SHIFTLY · MOTOR DEL DIAGNÓSTICO ADAPTATIVO (window.ShiftlyDiagnostico)
   Test adaptativo de 10 preguntas (estilo CAT):
   - Empieza en B1.
   - 2 aciertos seguidos → sube un nivel (B1 → B2 → C1).
   - 1 error → baja un nivel (B1 → A2 → A1).
   - ShiftlyLV Score 0–160: cada acierto vale según su dificultad
     (A1 2 · A2 4 · B1 6 · B2 8 · C1 10) y se escala para que acertar
     las 10 preguntas sea 160.
   - Nivel por puntaje: 0–29 A1 · 30–59 A2 · 60–99 B1 · 100–129 B2 · 130–160 C1.
   - Lección de inicio: la primera de ese nivel en la ruta de la carrera
     (crearExamen({ lecciones })). Sin datos de la ruta se usa la de
     8 lecciones: A1 1 · A2 2 · B1 4 · B2 6 · C1 7. Las anteriores se
     marcan completadas en la ruta.
   No toca la página ni localStorage: lo usa diagnostico.js.
   Requiere diagnostico-banco.js.
   ========================================================== */
(function (global) {
    "use strict";

    const NIVELES = ["A1", "A2", "B1", "B2", "C1"];
    const NIVEL_INICIAL = "B1";
    const TOTAL_PREGUNTAS = 10;
    const ACIERTOS_PARA_SUBIR = 2;
    const PESO = { A1: 2, A2: 4, B1: 6, B2: 8, C1: 10 };
    const SCORE_MAXIMO = 160;
    const RANGOS = [
        { nivel: "C1", desde: 130 },
        { nivel: "B2", desde: 100 },
        { nivel: "B1", desde: 60 },
        { nivel: "A2", desde: 30 },
        { nivel: "A1", desde: 0 }
    ];
    const LECCION_INICIAL = { A1: 1, A2: 2, B1: 4, B2: 6, C1: 7 };
    // Preguntas 3, 6 y 9: comprensión auditiva (si hay disponible en ese nivel)
    const POSICIONES_ESCUCHA = [2, 5, 8];

    const CARRERAS = ["sistemas", "medicina", "gastronomia", "derecho", "arquitectura", "general"];
    const SLUG_DEL_BANCO = {
        "Sistemas y Software": "sistemas",
        "Medicina y Salud": "medicina",
        "Gastronomía": "gastronomia",
        "Derecho Corporativo": "derecho",
        "Arquitectura": "arquitectura",
        "General": "general"
    };

    // ----------------------------------------------------------
    // Reglas del test
    // ----------------------------------------------------------
    function siguienteEstado(estado, acierto) {
        const i = NIVELES.indexOf(estado.nivel);
        if (!acierto) return { nivel: NIVELES[Math.max(0, i - 1)], racha: 0 };
        if (estado.racha + 1 >= ACIERTOS_PARA_SUBIR) {
            return { nivel: NIVELES[Math.min(NIVELES.length - 1, i + 1)], racha: 0 };
        }
        return { nivel: estado.nivel, racha: estado.racha + 1 };
    }

    // Puntos de acertarlo todo: el recorrido B1, B1, B2, B2, C1… (= 160 de score)
    function puntosMaximos(total = TOTAL_PREGUNTAS) {
        let estado = { nivel: NIVEL_INICIAL, racha: 0 };
        let puntos = 0;
        for (let i = 0; i < total; i++) {
            puntos += PESO[estado.nivel];
            estado = siguienteEstado(estado, true);
        }
        return puntos;
    }

    // respuestas: [{ nivel, correcta }]; las que faltan cuentan como error
    function calcularScore(respuestas) {
        const ganados = (respuestas || []).reduce((t, r) => t + (r.correcta ? PESO[r.nivel] || 0 : 0), 0);
        return Math.max(0, Math.min(SCORE_MAXIMO, Math.round((ganados / puntosMaximos()) * SCORE_MAXIMO)));
    }

    function nivelPorScore(score) {
        return RANGOS.find((r) => Number(score) >= r.desde).nivel;
    }

    // lecciones: [{ nivel }] en orden de la ruta (rutas-catalogo.js)
    function leccionInicial(nivel, lecciones) {
        if (Array.isArray(lecciones) && lecciones.length) {
            const indice = lecciones.findIndex((l) => l.nivel === nivel);
            if (indice >= 0) return indice + 1;
        }
        return LECCION_INICIAL[nivel] || 1;
    }

    // ----------------------------------------------------------
    // Banco de preguntas en un formato único
    // ----------------------------------------------------------
    function normalizarBanco(banco = global.SHIFTLY_BANCO_DIAGNOSTICO, escucha = global.SHIFTLY_BANCO_ESCUCHA) {
        const preguntas = [];

        Object.entries(banco || {}).forEach(([nombre, lista]) => {
            const carrera = SLUG_DEL_BANCO[nombre];
            if (!carrera) return;
            lista.forEach((q, i) => {
                const nivel = (String(q.nivelTag).match(/A1|A2|B1|B2|C1/) || [])[0];
                if (!nivel) return;
                const vocabulario = /vocabulario|léxic/i.test(q.categoria);
                preguntas.push({
                    id: `${carrera}-${nivel}-${i}`,
                    carrera,
                    nivel,
                    tipo: vocabulario ? "vocabulario" : "gramatica",
                    categoria: q.categoria,
                    contexto: q.contexto,
                    texto: q.texto,
                    // El audio lee el enunciado tal como está escrito: nunca dice la respuesta
                    audio: String(q.texto).replace(/_{2,}/g, "…"),
                    opciones: q.opciones.slice(),
                    correcta: q.correcta,
                    explicacion: q.explicacion
                });
            });
        });

        Object.entries(escucha || {}).forEach(([carrera, lista]) => {
            lista.forEach(([nivel, categoria, opciones, correcta, explicacion], i) => {
                preguntas.push({
                    id: `${carrera}-${nivel}-escucha-${i}`,
                    carrera,
                    nivel,
                    tipo: "escucha",
                    categoria: `Comprensión auditiva · ${categoria}`,
                    contexto: "Escucha el audio y elige la oración exacta que oíste.",
                    texto: "¿Qué oración escuchaste?",
                    audio: opciones[correcta],
                    opciones: opciones.slice(),
                    correcta,
                    explicacion
                });
            });
        });

        return preguntas;
    }

    function barajar(lista, aleatorio) {
        const copia = lista.slice();
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(aleatorio() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    // ----------------------------------------------------------
    // Un examen en curso
    // ----------------------------------------------------------
    function crearExamen({ carrera, preguntas = normalizarBanco(), aleatorio = Math.random, lecciones = null } = {}) {
        const slug = CARRERAS.includes(carrera) ? carrera : "general";
        const usadas = new Set();
        const historial = [];
        let estado = { nivel: NIVEL_INICIAL, racha: 0 };
        let actual = null;
        let sinAudio = false;

        // Prioridad: la carrera elegida → Inglés General → las demás carreras
        function candidatas(nivel) {
            const libres = preguntas.filter((q) => q.nivel === nivel && !usadas.has(q.id));
            const otras = libres.filter((q) => q.carrera !== slug && q.carrera !== "general");
            return [
                ...barajar(libres.filter((q) => q.carrera === slug), aleatorio),
                ...barajar(libres.filter((q) => q.carrera === "general" && slug !== "general"), aleatorio),
                ...barajar(otras, aleatorio)
            ];
        }

        function elegir(nivel, { escucha }) {
            // Si se agotara un nivel, se usa el más cercano
            const orden = [...NIVELES].sort((a, b) =>
                Math.abs(NIVELES.indexOf(a) - NIVELES.indexOf(nivel)) - Math.abs(NIVELES.indexOf(b) - NIVELES.indexOf(nivel)));
            for (const n of orden) {
                const lista = candidatas(n).filter((q) => !(sinAudio && q.tipo === "escucha"));
                if (!lista.length) continue;
                if (escucha) {
                    const deEscucha = lista.find((q) => q.tipo === "escucha");
                    if (deEscucha) return deEscucha;
                }
                // Fuera de las posiciones de escucha se prefieren gramática y vocabulario
                return lista.find((q) => q.tipo !== "escucha") || lista[0];
            }
            return null;
        }

        function presentar(q) {
            // Las opciones se muestran en otro orden cada vez
            const orden = barajar(q.opciones.map((_, i) => i), aleatorio);
            actual = { pregunta: q, orden, nivelEvaluado: estado.nivel };
            usadas.add(q.id);
            return {
                numero: historial.length + 1,
                total: TOTAL_PREGUNTAS,
                nivel: q.nivel,
                tipo: q.tipo,
                categoria: q.categoria,
                contexto: q.contexto,
                texto: q.texto,
                audio: q.audio,
                opciones: orden.map((i) => q.opciones[i])
            };
        }

        function siguiente() {
            if (historial.length >= TOTAL_PREGUNTAS) return null;
            const escucha = POSICIONES_ESCUCHA.includes(historial.length);
            const q = elegir(estado.nivel, { escucha });
            return q ? presentar(q) : null;
        }

        // Para quien no puede escuchar: cambia la pregunta de audio por una escrita del mismo nivel
        function cambiarPorEscrita() {
            sinAudio = true;
            if (!actual || actual.pregunta.tipo !== "escucha") return null;
            const q = elegir(actual.pregunta.nivel, { escucha: false });
            return q ? presentar(q) : null;
        }

        function responder(indiceMostrado) {
            if (!actual) throw new Error("No hay una pregunta activa.");
            const q = actual.pregunta;
            const elegida = actual.orden[indiceMostrado];
            const correcta = elegida === q.correcta;
            historial.push({
                id: q.id,
                nivel: q.nivel,
                tipo: q.tipo,
                carrera: q.carrera,
                correcta,
                pregunta: q.tipo === "escucha" ? `🎧 ${q.audio}` : q.texto,
                respuestaElegida: elegida === undefined ? "Sin responder" : q.opciones[elegida],
                respuestaCorrecta: q.opciones[q.correcta],
                explicacion: q.explicacion
            });
            estado = siguienteEstado(estado, correcta);
            actual = null;
            return { correcta, nivelSiguiente: estado.nivel, terminado: historial.length >= TOTAL_PREGUNTAS };
        }

        function resultado() {
            const score = calcularScore(historial);
            const nivel = nivelPorScore(score);
            return {
                nivel,
                score,
                scoreMaximo: SCORE_MAXIMO,
                aciertos: historial.filter((r) => r.correcta).length,
                total: TOTAL_PREGUNTAS,
                respondidas: historial.length,
                carreraSlug: slug,
                leccionInicial: leccionInicial(nivel, lecciones),
                recorrido: historial.map((r) => r.nivel),
                revision: historial.map((r) => ({
                    pregunta: r.pregunta,
                    nivel: r.nivel,
                    tipo: r.tipo,
                    respuestaElegida: r.respuestaElegida,
                    respuestaCorrecta: r.respuestaCorrecta,
                    correcta: r.correcta,
                    explicacion: r.explicacion
                }))
            };
        }

        return {
            siguiente,
            responder,
            cambiarPorEscrita,
            resultado,
            get nivelActual() { return estado.nivel; },
            get respondidas() { return historial.length; }
        };
    }

    global.ShiftlyDiagnostico = {
        NIVELES,
        NIVEL_INICIAL,
        TOTAL_PREGUNTAS,
        PESO,
        SCORE_MAXIMO,
        RANGOS,
        LECCION_INICIAL,
        CARRERAS,
        siguienteEstado,
        puntosMaximos,
        calcularScore,
        nivelPorScore,
        leccionInicial,
        normalizarBanco,
        crearExamen
    };
})(typeof window !== "undefined" ? window : globalThis);
