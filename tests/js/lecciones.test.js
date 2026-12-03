// Pruebas del curso por etapas: catálogo generado, ejercicios de respaldo y bancos.
// Ejecutar con:  npm run test:js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function cargar(...archivos) {
    const contexto = { window: {} };
    contexto.window.window = contexto.window;
    vm.createContext(contexto);
    for (const archivo of archivos) {
        vm.runInContext(readFileSync(new URL(`../../public/js/${archivo}`, import.meta.url), "utf8"), contexto);
    }
    return contexto.window;
}

const CARRERAS = ["sistemas", "medicina", "gastronomia", "derecho", "arquitectura", "general"];
const w = cargar("rutas-catalogo.js", "diagnostico-motor.js", ...CARRERAS.map((c) => `ejercicios-${c}.js`), "ejercicios-respaldo.js");
const CATALOGO = w.SHIFTLY_CATALOGO;
const D = w.ShiftlyDiagnostico;
const R = w.ShiftlyRespaldo;
const SISTEMAS = CATALOGO.find((c) => c.slug === "sistemas");
const LICENCIAS_ABIERTAS = /^(Dominio público|CC0|CC BY( |-SA )?\d|CC BY-SA \d)/;
const plano = (v) => JSON.parse(JSON.stringify(v));

test("Sistemas tiene 50 lecciones en 5 etapas: A1 1–6 · A2 7–18 · B1 19–31 · B2 32–38 · C1 39–50", () => {
    assert.equal(SISTEMAS.lecciones.length, 50);
    assert.deepEqual(plano(SISTEMAS.etapas.map((e) => [e.nivel, e.desde, e.hasta])),
        [["A1", 1, 6], ["A2", 7, 18], ["B1", 19, 31], ["B2", 32, 38], ["C1", 39, 50]]);
    SISTEMAS.lecciones.forEach((l, i) => {
        assert.equal(l.numero, i + 1);
        assert.equal(l.id, `sistemas-${String(i + 1).padStart(3, "0")}`);
    });
    assert.equal(new Set(SISTEMAS.lecciones.map((l) => l.titulo)).size, 50, "títulos repetidos");
    assert.equal(SISTEMAS.lecciones[49].xp, 50, "la lección 50 es la meta final");
});

test("en todas las rutas el nivel de cada lección coincide con su etapa y nunca baja", () => {
    for (const carrera of CATALOGO) {
        assert.equal(carrera.etapas.length, 5, carrera.slug);
        assert.equal(carrera.etapas[carrera.etapas.length - 1].hasta, carrera.lecciones.length, carrera.slug);
        for (const l of carrera.lecciones) {
            const etapa = carrera.etapas.find((e) => e.desde <= l.numero && l.numero <= e.hasta);
            assert.equal(l.etapa, etapa.numero, `${l.id}: etapa`);
            assert.equal(l.nivel, etapa.nivel, `${l.id}: nivel`);
            assert.ok(etapa.practica && etapa.textoFuente, `${carrera.slug}: etapa ${etapa.numero} sin objetivo o fuente`);
        }
        const indices = plano(carrera.lecciones.map((l) => D.NIVELES.indexOf(l.nivel)));
        assert.deepEqual(indices, [...indices].sort((a, b) => a - b), `${carrera.slug}: el nivel baja`);
    }
    // Las 6 rutas tienen el mismo curso de 50 lecciones: A1 1–6 · A2 7–18 · B1 19–31 · B2 32–38 · C1 39–50
    assert.deepEqual(plano(CATALOGO.map((c) => c.slug).sort()), [...CARRERAS].sort());
    for (const carrera of CATALOGO) {
        assert.equal(carrera.lecciones.length, 50, carrera.slug);
        assert.deepEqual(plano(carrera.etapas.map((e) => [e.desde, e.hasta])), [[1, 6], [7, 18], [19, 31], [32, 38], [39, 50]], carrera.slug);
        carrera.lecciones.forEach((l, i) => assert.equal(l.id, `${carrera.slug}-${String(i + 1).padStart(3, "0")}`));
        assert.equal(new Set(carrera.lecciones.map((l) => l.titulo)).size, 50, `${carrera.slug}: títulos repetidos`);
    }
});

const TODAS = CATALOGO.flatMap((c) => c.lecciones.map((l) => ({ ...l, carrera: c })));

test("las 300 lecciones (50 por ruta) tienen datos válidos para los ejercicios de respaldo", () => {
    assert.equal(TODAS.length, 300);
    for (const l of TODAS) {
        assert.ok(R.esValida(l), `${l.id} «${l.titulo}»: revisa vocab y frases en curso_${l.carrera.slug}.py`);
        assert.equal(new Set(l.vocab.map((v) => v.en.toLowerCase())).size, 4, `${l.id}: términos repetidos`);
    }
});

test("los ejercicios de respaldo son correctos y se pueden resolver", () => {
    for (const l of TODAS) {
        const [opcion, emparejar, completar, ordenar, escuchar] = R.crearEjercicios(l);
        const [f1, f2, f3] = l.frases;

        assert.equal(opcion.tipo, "opcion");
        assert.equal(opcion.frase.split("___").length, 2, `${l.id}: un solo hueco`);
        assert.equal(new Set(opcion.opciones.map((o) => o.toLowerCase())).size, 4, `${l.id}: opciones repetidas`);
        assert.equal(opcion.frase.replace("___", opcion.opciones[0]).toLowerCase(), f1.en.toLowerCase(), `${l.id}: opción`);

        assert.equal(emparejar.pares.length, 4);

        const reconstruida = [completar.antes, completar.respuestas[0], completar.despues].filter(Boolean).join(" ")
            .replace(/\s+([.,!?])/g, "$1");
        assert.equal(reconstruida.toLowerCase(), f2.en.toLowerCase(), `${l.id}: completar`);

        assert.equal(`${ordenar.palabras.join(" ")}${ordenar.sufijo}`, f3.en, `${l.id}: ordenar`);
        assert.ok(ordenar.palabras.length >= 4 && ordenar.palabras.length <= 12, `${l.id}: largo de ordenar`);
        for (const d of ordenar.distractores) {
            assert.ok(!ordenar.palabras.map((p) => p.toLowerCase()).includes(d), `${l.id}: distractor «${d}» está en la frase`);
        }

        assert.equal(escuchar.audio, f1.en);
        assert.equal(escuchar.correcta, 0);
        assert.equal(new Set(escuchar.opciones).size, 3, `${l.id}: traducciones repetidas`);
    }
});

test("cada lección de respaldo lleva nivel, objetivo y tipo de texto fuente para la IA", () => {
    for (const l of TODAS) {
        const etapa = l.carrera.etapas.find((e) => e.numero === l.etapa);
        const leccion = R.crearLeccion(l, etapa);
        assert.equal(leccion.nivel, l.nivel);
        assert.equal(leccion.objetivo, etapa.practica);
        assert.equal(leccion.textoFuente, etapa.textoFuente);
        assert.ok(leccion.consejo, `${l.id}: sin consejo`);
        assert.equal(leccion.ejercicios.length, 5);
    }
});

test("las 8 lecciones escritas a mano quedaron en su tema dentro del curso de 50", () => {
    const banco = w.SHIFTLY_BANCOS.sistemas;
    const esperadas = { 1: "Hello, World", 7: "Entrada y salida", 9: "Variables y funciones", 19: "Condicionales",
        22: "Control de versiones", 33: "Debugging", 39: "Bases de datos", 50: "Deploy a producción" };
    assert.equal(banco.lecciones.length, 8);
    for (const escrita of banco.lecciones) {
        const catalogo = SISTEMAS.lecciones.find((l) => l.id === escrita.id);
        assert.ok(catalogo, `${escrita.id} no existe en el catálogo`);
        assert.equal(escrita.numero, catalogo.numero, escrita.id);
        assert.ok(catalogo.titulo.startsWith(esperadas[catalogo.numero]), `${escrita.id}: «${catalogo.titulo}»`);
        assert.equal(escrita.ejercicios.length, 5, escrita.id);
    }
    assert.equal(SISTEMAS.lecciones.find((l) => l.id === "sistemas-033").nivel, "B2");

    // En las demás rutas también: mismas posiciones y el mismo tema que su título escrito a mano
    for (const carrera of CATALOGO.filter((c) => c.slug !== "sistemas")) {
        const escritas = w.SHIFTLY_BANCOS[carrera.slug].lecciones;
        assert.deepEqual(plano(escritas.map((e) => e.numero)), [1, 7, 9, 19, 22, 33, 39, 50], carrera.slug);
        for (const escrita of escritas) {
            const catalogo = carrera.lecciones.find((l) => l.id === escrita.id);
            assert.ok(catalogo, `${escrita.id} no existe en el catálogo`);
            assert.equal(escrita.numero, catalogo.numero, escrita.id);
            assert.ok(catalogo.titulo.startsWith(escrita.titulo), `${escrita.id}: «${catalogo.titulo}» ≠ «${escrita.titulo}»`);
            assert.equal(escrita.ejercicios.length, 5, escrita.id);
        }
    }
});

test("las fuentes de las lecciones tienen licencia abierta, autor y enlace https", () => {
    const fuentes = CATALOGO.flatMap((c) => c.lecciones.flatMap((l) => l.fuentes || []));
    assert.ok(fuentes.length > 0, "la lección de Debugging debe tener fuentes");
    for (const f of fuentes) {
        assert.match(f.licencia, LICENCIAS_ABIERTAS, `${f.titulo}: licencia ${f.licencia}`);
        assert.doesNotMatch(f.licencia, /\b(NC|ND)\b/, `${f.titulo}: no se permiten NC/ND`);
        assert.ok(f.autor && f.titulo, f.url);
        assert.match(f.url, /^https:\/\//);
        assert.match(f.licencia_url, /^https:\/\//);
    }
});

// ---------------- Exámenes obligatorios de etapa ----------------
function conAlmacen(...archivos) {
    const datos = {};
    const contexto = {
        window: {},
        localStorage: {
            getItem: (k) => (k in datos ? datos[k] : null),
            setItem: (k, v) => { datos[k] = String(v); },
            removeItem: (k) => { delete datos[k]; }
        }
    };
    contexto.window.window = contexto.window;
    contexto.window.localStorage = contexto.localStorage;
    vm.createContext(contexto);
    for (const archivo of archivos) {
        vm.runInContext(readFileSync(new URL(`../../public/js/${archivo}`, import.meta.url), "utf8"), contexto);
    }
    return contexto.window;
}

test("cada ruta tiene un examen obligatorio al final de cada etapa", () => {
    assert.deepEqual(plano(SISTEMAS.etapas.map((e) => [e.examen.id, e.examen.xp, e.examen.preguntas, e.examen.aprobar])), [
        ["sistemas-examen-1", 20, 10, 70], ["sistemas-examen-2", 30, 10, 70], ["sistemas-examen-3", 40, 10, 70],
        ["sistemas-examen-4", 50, 10, 70], ["sistemas-examen-5", 100, 10, 70]]);
    assert.equal(SISTEMAS.etapas[4].examen.titulo, "Examen final C1");
    for (const carrera of CATALOGO) {
        assert.deepEqual(plano(carrera.etapas.map((e) => [e.examen.id, e.examen.xp, e.examen.aprobarSalto])),
            [1, 2, 3, 4, 5].map((n, i) => [`${carrera.slug}-examen-${n}`, [20, 30, 40, 50, 100][i], 80]), carrera.slug);
    }
});

test("el orden del curso pone cada examen después de la última lección de su etapa", () => {
    const P = conAlmacen("rutas-catalogo.js", "shiftly-progreso.js").ShiftlyProgreso;
    const orden = P.ordenDelCurso(SISTEMAS.lecciones, SISTEMAS.etapas);
    assert.equal(orden.length, 55);
    const posiciones = orden.map((l, i) => (l.examen ? [l.id, orden[i - 1].numero] : null)).filter(Boolean);
    assert.deepEqual(plano(posiciones), [["sistemas-examen-1", 6], ["sistemas-examen-2", 18], ["sistemas-examen-3", 31],
        ["sistemas-examen-4", 38], ["sistemas-examen-5", 50]]);
    assert.equal(P.parametroDe(orden[6]), "examen-1");
    // El árbol de la ruta pasa lecciones sin "numero": cuenta la posición
    const sinNumero = SISTEMAS.lecciones.map(({ numero, ...resto }) => resto);
    assert.equal(P.ordenDelCurso(sinNumero, SISTEMAS.etapas)[6].id, "sistemas-examen-1");
    const medicina = CATALOGO.find((c) => c.slug === "medicina");
    assert.equal(P.ordenDelCurso(medicina.lecciones, medicina.etapas).length, 55);
    assert.equal(P.ordenDelCurso(medicina.lecciones, medicina.etapas)[19].id, "medicina-examen-2");
});

test("sin aprobar el examen la siguiente etapa sigue bloqueada; el diagnóstico aprueba las etapas saltadas", () => {
    const w2 = conAlmacen("rutas-catalogo.js", "shiftly-progreso.js");
    const P = w2.ShiftlyProgreso;
    const guardar = (completadas) => w2.localStorage.setItem(SISTEMAS.clave, JSON.stringify({ invitado: { completadas } }));
    const ids = (desde, hasta) => SISTEMAS.lecciones.slice(desde - 1, hasta).map((l) => l.id);

    // Lecciones 1–6 y la 7 completadas, pero sin el examen A1 → la 7 no cuenta
    guardar(ids(1, 7));
    let r = P.resumenCarrera("sistemas");
    assert.equal(r.completadas, 6);
    assert.equal(r.siguiente.id, "sistemas-examen-1");
    assert.equal(r.parametroSiguiente, "examen-1");
    assert.equal(r.total, 50, "los exámenes no cuentan como lecciones");

    guardar([...ids(1, 7), "sistemas-examen-1"]);
    r = P.resumenCarrera("sistemas");
    assert.equal(r.completadas, 7);
    assert.equal(r.xp, 6 * 10 + 20 + 15);
    assert.equal(r.examenes.find((e) => e.id === "sistemas-examen-1").aprobado, true);

    // Diagnóstico B2 → empieza en la 32 con los exámenes A1, A2 y B1 aprobados
    guardar([]);
    assert.equal(P.aplicarUbicacion("sistemas", 32), 31, "cuenta solo lecciones");
    r = P.resumenCarrera("sistemas");
    assert.equal(r.completadas, 31);
    assert.equal(r.siguiente.numero, 32);
    assert.deepEqual(plano(r.examenes.map((e) => e.aprobado)), [true, true, true, false, false]);
    const insignias = P.insignias().filter((i) => i.nivel);
    assert.deepEqual(plano(insignias.map((i) => [i.nivel, i.obtenida])),
        [["A1", true], ["A2", true], ["B1", true], ["B2", false], ["C1", false]]);
});

test("el examen tiene 10 preguntas mezcladas de las lecciones de su etapa (en todas las rutas)", () => {
  for (const carrera of CATALOGO) {
    const banco = w.SHIFTLY_BANCOS[carrera.slug];
    for (const etapa of carrera.etapas) {
        const lecciones = carrera.lecciones.filter((l) => l.etapa === etapa.numero).map((l) => {
            const escrita = banco.lecciones.find((b) => b.id === l.id);
            return escrita ? { ...escrita, titulo: l.titulo } : R.crearLeccion(l, etapa);
        });
        let semilla = etapa.numero;
        const aleatorio = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
        const examen = R.crearExamen(lecciones, { cantidad: etapa.examen.preguntas, aleatorio });

        assert.equal(examen.length, 10, `${carrera.slug} etapa ${etapa.numero}`);
        const ids = new Set(lecciones.map((l) => l.id));
        assert.ok(examen.every((p) => ids.has(p.origen.id)), "pregunta fuera de la etapa");
        assert.ok(new Set(examen.map((p) => p.tipo)).size >= 4, `etapa ${etapa.numero}: pocos tipos de reto`);
        assert.ok(new Set(examen.map((p) => p.origen.id)).size >= Math.min(5, lecciones.length), `etapa ${etapa.numero}: cubre pocas lecciones`);
        const firmas = examen.map((p) => `${p.origen.id}|${p.tipo}|${p.frase || (p.respuestas && `${p.antes} _ ${p.despues}`) || p.audio || (p.palabras || []).join(" ") || p.pares.map((x) => x.en).join()}`);
        assert.equal(new Set(firmas).size, 10, "preguntas repetidas");
    }
  }
});
