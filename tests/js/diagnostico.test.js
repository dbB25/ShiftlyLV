// Pruebas del diagnóstico adaptativo (motor + banco de preguntas).
// Ejecutar con:  npm run test:js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Carga los scripts del navegador en un "window" de prueba
function cargar(...archivos) {
    const contexto = { window: {} };
    contexto.window.window = contexto.window;
    vm.createContext(contexto);
    for (const archivo of archivos) {
        vm.runInContext(readFileSync(new URL(`../../public/js/${archivo}`, import.meta.url), "utf8"), contexto);
    }
    return contexto.window;
}

const w = cargar("rutas-catalogo.js", "diagnostico-banco.js", "diagnostico-motor.js");
const D = w.ShiftlyDiagnostico;
const plano = (v) => JSON.parse(JSON.stringify(v)); // objetos de otro contexto vm → objetos normales
const BANCO = D.normalizarBanco(w.SHIFTLY_BANCO_DIAGNOSTICO, w.SHIFTLY_BANCO_ESCUCHA);

// Generador pseudoaleatorio fijo: los exámenes se pueden repetir igual
function semilla(n) {
    let s = n;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

// Responde un examen completo: decide(acierta) recibe la pregunta mostrada
function rendir(carrera, decide, aleatorio = semilla(7)) {
    const examen = D.crearExamen({ carrera, preguntas: BANCO, aleatorio });
    const mostradas = [];
    let p;
    while ((p = examen.siguiente())) {
        mostradas.push(p);
        const original = BANCO.find((q) => q.nivel === p.nivel && q.opciones.includes(p.opciones[0]) && q.texto === p.texto
            && q.opciones.every((o) => p.opciones.includes(o)));
        const correcta = p.opciones.indexOf(original.opciones[original.correcta]);
        const acierta = decide(p, mostradas.length);
        examen.responder(acierta ? correcta : (correcta + 1) % 4);
    }
    return { resultado: examen.resultado(), mostradas };
}

test("empieza en B1, sube con 2 aciertos seguidos y baja con 1 error", () => {
    let e = { nivel: "B1", racha: 0 };
    e = D.siguienteEstado(e, true);
    assert.deepEqual(plano(e), { nivel: "B1", racha: 1 });
    e = D.siguienteEstado(e, true);
    assert.deepEqual(plano(e), { nivel: "B2", racha: 0 });
    e = D.siguienteEstado(e, false);
    assert.deepEqual(plano(e), { nivel: "B1", racha: 0 });
    assert.equal(D.siguienteEstado({ nivel: "A1", racha: 0 }, false).nivel, "A1");
    assert.equal(D.siguienteEstado({ nivel: "C1", racha: 1 }, true).nivel, "C1");
    assert.equal(D.NIVEL_INICIAL, "B1");
});

test("ShiftlyLV Score: 0 si falla todo y 160 si acierta todo", () => {
    assert.equal(rendir("sistemas", () => false).resultado.score, 0);
    const perfecto = rendir("sistemas", () => true).resultado;
    assert.equal(perfecto.score, 160);
    assert.equal(perfecto.nivel, "C1");
    assert.equal(perfecto.aciertos, 10);
    assert.deepEqual(plano(perfecto.recorrido), ["B1", "B1", "B2", "B2", "C1", "C1", "C1", "C1", "C1", "C1"]);
});

test("rangos de nivel y lección de inicio del prompt", () => {
    const casos = [[0, "A1"], [29, "A1"], [30, "A2"], [59, "A2"], [60, "B1"], [99, "B1"],
        [100, "B2"], [129, "B2"], [130, "C1"], [160, "C1"]];
    for (const [score, nivel] of casos) assert.equal(D.nivelPorScore(score), nivel, `score ${score}`);
    assert.deepEqual(plano(D.LECCION_INICIAL), { A1: 1, A2: 2, B1: 4, B2: 6, C1: 7 });
});

test("perfiles típicos obtienen el nivel esperado", () => {
    const dominaHasta = (tope) => (p) => D.NIVELES.indexOf(p.nivel) <= D.NIVELES.indexOf(tope);
    const perfiles = { A1: "A1", A2: "A2", B1: "B1", B2: "B2", C1: "C1" };
    for (const [tope, esperado] of Object.entries(perfiles)) {
        for (const carrera of D.CARRERAS) {
            const { resultado } = rendir(carrera, dominaHasta(tope));
            assert.equal(resultado.nivel, esperado, `${carrera}: domina hasta ${tope} → ${resultado.score} pts`);
        }
    }
});

test("nunca repite una pregunta y prefiere la carrera elegida", () => {
    for (const carrera of D.CARRERAS) {
        for (let s = 1; s <= 25; s++) {
            for (const decide of [() => false, () => true, (p, n) => n % 2 === 0]) {
                const { mostradas } = rendir(carrera, decide, semilla(s));
                assert.equal(mostradas.length, 10);
                const firmas = mostradas.map((p) => p.texto + p.opciones.slice().sort().join("|"));
                assert.equal(new Set(firmas).size, 10, `${carrera} repitió una pregunta`);
            }
        }
    }
    // La primera pregunta (B1, escrita) es de la carrera elegida
    const examen = D.crearExamen({ carrera: "medicina", preguntas: BANCO, aleatorio: semilla(3) });
    const primera = examen.siguiente();
    assert.ok(BANCO.some((q) => q.carrera === "medicina" && q.texto === primera.texto));
});

test("incluye comprensión auditiva en las preguntas 3, 6 y 9", () => {
    const { mostradas } = rendir("derecho", (p, n) => n % 3 !== 0);
    assert.deepEqual(mostradas.map((p, i) => (p.tipo === "escucha" ? i : null)).filter((i) => i !== null), [2, 5, 8]);
    assert.ok(mostradas.some((p) => p.tipo === "gramatica"));
});

test("las preguntas escritas nunca dicen la respuesta en el audio", () => {
    for (const q of BANCO.filter((x) => x.tipo !== "escucha" && x.texto.includes("___"))) {
        assert.ok(!q.audio.includes(q.opciones[q.correcta]) || q.texto.replace(/_{2,}/g, "").includes(q.opciones[q.correcta]),
            `El audio revela la respuesta: ${q.texto}`);
    }
});

test("quien no puede escuchar recibe una pregunta escrita del mismo nivel", () => {
    const examen = D.crearExamen({ carrera: "general", preguntas: BANCO, aleatorio: semilla(5) });
    examen.siguiente(); examen.responder(0);
    examen.siguiente(); examen.responder(0);
    const escucha = examen.siguiente();
    assert.equal(escucha.tipo, "escucha");
    const escrita = examen.cambiarPorEscrita();
    assert.notEqual(escrita.tipo, "escucha");
    assert.equal(escrita.nivel, escucha.nivel);
});

test("el banco tiene 3+ preguntas por nivel en cada carrera y todas son válidas", () => {
    for (const carrera of D.CARRERAS) {
        for (const nivel of D.NIVELES) {
            const n = BANCO.filter((q) => q.carrera === carrera && q.nivel === nivel).length;
            assert.ok(n >= 3, `${carrera} ${nivel}: solo ${n}`);
            assert.ok(BANCO.some((q) => q.carrera === carrera && q.nivel === nivel && q.tipo === "escucha"));
        }
    }
    for (const q of BANCO) {
        assert.equal(q.opciones.length, 4, q.id);
        assert.equal(new Set(q.opciones).size, 4, `${q.id} tiene opciones repetidas`);
        assert.ok(q.correcta >= 0 && q.correcta < 4, q.id);
        assert.ok(q.explicacion, q.id);
    }
});

test("la lección de inicio es la primera de su nivel en cada ruta (50 lecciones)", () => {
    const ruta = (slug) => w.SHIFTLY_CATALOGO.find((c) => c.slug === slug).lecciones;
    const inicio = (slug) => plano(D.NIVELES.map((n) => D.leccionInicial(n, ruta(slug))));
    assert.deepEqual(inicio("sistemas"), [1, 7, 19, 32, 39]);
    for (const slug of D.CARRERAS) assert.deepEqual(inicio(slug), [1, 7, 19, 32, 39], slug);
    // Sin datos de la ruta se usa la tabla de 8 lecciones
    assert.deepEqual(plano(D.NIVELES.map((n) => D.leccionInicial(n))), [1, 2, 4, 6, 7]);
    for (const carrera of w.SHIFTLY_CATALOGO) assert.equal(D.CARRERAS.includes(carrera.slug), true);

    // shiftly-progreso.js usa la misma regla con el catálogo
    const p = cargar("rutas-catalogo.js", "shiftly-progreso.js");
    assert.deepEqual(plano(D.NIVELES.map((n) => p.ShiftlyProgreso.leccionInicialPorNivel("sistemas", n))), [1, 7, 19, 32, 39]);
    assert.deepEqual(plano(D.NIVELES.map((n) => p.ShiftlyProgreso.leccionInicialPorNivel("derecho", n))), [1, 7, 19, 32, 39]);

    // El examen devuelve la lección de inicio de la ruta elegida
    const examen = D.crearExamen({ carrera: "sistemas", preguntas: BANCO, aleatorio: semilla(9), lecciones: ruta("sistemas") });
    while (examen.siguiente()) examen.responder(0);
    const r = examen.resultado();
    assert.equal(r.leccionInicial, D.leccionInicial(r.nivel, ruta("sistemas")));
});
