/* ==========================================================
   SHIFTLY · EJERCICIOS DE RESPALDO (window.ShiftlyRespaldo)
   Arma los 5 retos de una lección a partir de sus datos del catálogo
   (tools/generar-rutas → rutas-catalogo.js) cuando la lección no tiene
   ejercicios escritos a mano en ejercicios-<carrera>.js:
     frase 1 → opción múltiple (el término se reemplaza por ___)
     términos → emparejar
     frase 2 → completar
     frase 3 → ordenar palabras
     frase 1 → comprensión auditiva (voz femenina, opciones en español)
   Igual que en los bancos locales, la opción correcta es la 0:
   ejercicios-leccion.js las baraja antes de mostrarlas.
   ========================================================== */
(function (global) {
    "use strict";

    // Consejo gramatical de cada nivel (la etapa de la lección)
    const CONSEJOS = {
        A1: "Para presentarte usa «I am / I'm + rol» y para describir cosas «This is…». En inglés el adjetivo va antes del sustantivo: a new laptop.",
        A2: "Presente simple: con he / she / it el verbo lleva -s (the program reads). Para instrucciones usa el verbo sin sujeto: Click, Open, Save.",
        B1: "Pasado simple: verbos regulares + -ed (fixed, opened). «Must» expresa obligación y «should», recomendación; después de ambos va el verbo base.",
        B2: "Voz pasiva: be + participio (was caused, is used). Segundo condicional: If + pasado, would + verbo. Tercero: If + had + participio, would have + participio.",
        C1: "Matiza tus ideas con «arguably», «may well», «albeit» o «I'm afraid…». En registro formal, «Had the patch been applied…» sustituye a «If the patch had been applied…»."
    };

    const escaparRegex = (t) => String(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    // Posición de un término como palabra completa (sin distinguir mayúsculas)
    function buscar(frase, termino) {
        const re = new RegExp(`(^|[^A-Za-z0-9])(${escaparRegex(termino)})(?![A-Za-z0-9])`, "i");
        const m = re.exec(frase);
        return m ? { inicio: m.index + m[1].length, texto: m[2] } : null;
    }

    function terminosEn(frase, vocab) {
        return vocab.filter((v) => buscar(frase, v.en));
    }

    function partirEnHueco(frase, termino) {
        const m = buscar(frase, termino);
        return {
            antes: frase.slice(0, m.inicio).trim(),
            despues: frase.slice(m.inicio + m.texto.length).trim(),
            // La frase con el hueco en su lugar exacto (sin espacios de más)
            conHueco: `${frase.slice(0, m.inicio)}___${frase.slice(m.inicio + m.texto.length)}`
        };
    }

    // Palabras de otras frases que no están en la oración a ordenar
    function distractores(oracion, otras) {
        const usadas = new Set(oracion.map((p) => p.toLowerCase()));
        const candidatas = otras
            .flatMap((f) => f.split(/\s+/))
            .map((p) => p.replace(/[^A-Za-z'-]/g, ""))
            .filter((p) => p.length >= 3 && !usadas.has(p.toLowerCase()));
        return [...new Set(candidatas.map((p) => p.toLowerCase()))].slice(0, 2);
    }

    // ¿La lección tiene datos suficientes para armar los 5 retos?
    function esValida(leccion) {
        const { vocab, frases } = leccion || {};
        if (!Array.isArray(vocab) || vocab.length < 4 || !Array.isArray(frases) || frases.length < 3) return false;
        const palabras = frases[2].en.replace(/[.!?]$/, "").split(/\s+/);
        return terminosEn(frases[0].en, vocab).length === 1
            && terminosEn(frases[1].en, vocab).length >= 1
            && palabras.length >= 4 && palabras.length <= 12
            && new Set(frases.map((f) => f.es)).size === 3;
    }

    function crearEjercicios(leccion) {
        const { vocab, frases } = leccion;
        const [f1, f2, f3] = frases;
        const t1 = terminosEn(f1.en, vocab)[0];
        const t2 = terminosEn(f2.en, vocab)[0];
        const hueco1 = partirEnHueco(f1.en, t1.en);
        const hueco2 = partirEnHueco(f2.en, t2.en);
        const final = (f3.en.match(/[.!?]$/) || [""])[0];
        const palabras = f3.en.slice(0, f3.en.length - final.length).split(/\s+/);

        return [
            {
                tipo: "opcion",
                enunciado: "Elige el término que completa la frase",
                frase: hueco1.conHueco,
                opciones: [t1.en, ...vocab.filter((v) => v !== t1).map((v) => v.en)],
                correcta: 0,
                explicacion: `«${t1.en}» = ${t1.es}. ${f1.es}`
            },
            {
                tipo: "emparejar",
                enunciado: "Conecta cada término con su significado",
                pares: vocab.slice(0, 4).map((v) => ({ en: v.en, es: v.es })),
                explicacion: "Estos son los términos clave de la lección: aparecen en sus frases y en el audio."
            },
            {
                tipo: "completar",
                enunciado: "Completa la frase con el término correcto",
                antes: hueco2.antes,
                despues: hueco2.despues,
                respuestas: [t2.en],
                pista: `Significa «${t2.es}» y empieza con «${t2.en.slice(0, 2)}…».`,
                explicacion: `«${t2.en}» = ${t2.es}. ${f2.es}`
            },
            {
                tipo: "ordenar",
                enunciado: "Ordena las palabras para formar la frase",
                palabras,
                sufijo: final,
                distractores: distractores(palabras, [f1.en, f2.en]),
                explicacion: f3.es
            },
            {
                tipo: "escuchar",
                enunciado: "Escucha la frase y elige su traducción",
                audio: f1.en,
                opciones: [f1.es, f2.es, f3.es],
                correcta: 0,
                explicacion: `Escuchaste: «${f1.en}».`
            }
        ];
    }

    // Lección lista para ejercicios-leccion.js (null si faltan datos)
    function crearLeccion(leccion, etapa = {}) {
        if (!esValida(leccion)) return null;
        return {
            id: leccion.id,
            numero: leccion.numero,
            titulo: leccion.titulo,
            xp: leccion.xp,
            nivel: leccion.nivel,
            etapa: leccion.etapa,
            objetivo: etapa.practica || "",
            textoFuente: etapa.textoFuente || "",
            temas: `${leccion.titulo}. ${leccion.descripcion || ""} Términos: ${leccion.vocab.map((v) => v.en).join(", ")}.`.trim(),
            consejo: CONSEJOS[leccion.nivel] || "",
            terminos: leccion.vocab.map((v) => ({ en: v.en, es: v.es })),
            ejercicios: crearEjercicios(leccion),
            respaldo: true
        };
    }

    // ----------------------------------------------------------
    // Examen de etapa: preguntas mezcladas de las lecciones de la etapa
    // (escritas a mano o de respaldo). Se reparten entre lecciones para que
    // el examen cubra toda la etapa y alterna los tipos de reto.
    // Cada pregunta lleva su lección de origen (para el repaso).
    // ----------------------------------------------------------
    const TIPOS_EXAMEN = ["opcion", "escuchar", "completar", "ordenar", "opcion", "emparejar", "completar", "escuchar", "ordenar", "opcion"];

    function barajarCon(lista, aleatorio) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(aleatorio() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function crearExamen(lecciones, { cantidad = 10, aleatorio = Math.random } = {}) {
        const fuentes = barajarCon((lecciones || []).filter((l) => Array.isArray(l.ejercicios) && l.ejercicios.length), aleatorio);
        if (!fuentes.length) return [];
        const usados = new Set();
        const preguntas = [];
        let turno = 0;

        const tomar = (li, ei) => {
            usados.add(`${li}|${ei}`);
            const leccion = fuentes[li];
            preguntas.push({ ...leccion.ejercicios[ei], origen: { id: leccion.id, titulo: leccion.titulo, numero: leccion.numero } });
        };
        // Siguiente lección (por turnos) que todavía tenga un reto del tipo pedido
        const buscar = (tipo) => {
            for (let k = 0; k < fuentes.length; k++) {
                const li = (turno + k) % fuentes.length;
                const ei = fuentes[li].ejercicios.findIndex((e, i) => (!tipo || e.tipo === tipo) && !usados.has(`${li}|${i}`));
                if (ei >= 0) {
                    turno = li + 1;
                    return [li, ei];
                }
            }
            return null;
        };

        for (let n = 0; n < cantidad; n++) {
            const hallado = buscar(TIPOS_EXAMEN[n % TIPOS_EXAMEN.length]) || buscar(null);
            if (!hallado) break;
            tomar(...hallado);
        }
        return preguntas;
    }

    global.ShiftlyRespaldo = { CONSEJOS, esValida, crearEjercicios, crearLeccion, terminosEn, crearExamen };
})(typeof window !== "undefined" ? window : globalThis);
