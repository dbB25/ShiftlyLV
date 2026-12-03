# -*- coding: utf-8 -*-
"""
Valida un curso de 50 lecciones con las mismas reglas que
public/js/ejercicios-respaldo.js (esValida) antes de generar las rutas.

Uso:  python tools/generar-rutas/validar_curso.py
"""
import re
import sys


def buscar(frase, termino):
    return re.search(r"(^|[^A-Za-z0-9])(" + re.escape(termino) + r")(?![A-Za-z0-9])", frase, re.I)


def terminos_en(frase, vocab):
    return [v for v in vocab if buscar(frase, v["en"])]


def errores_de(leccion):
    vocab, frases = leccion["vocab"], leccion["frases"]
    errores = []
    if len(vocab) != 4:
        errores.append("debe tener 4 términos")
    if len({v["en"].lower() for v in vocab}) != len(vocab):
        errores.append("términos repetidos")
    if len(frases) != 3:
        return errores + ["debe tener 3 frases"]
    f1, f2, f3 = (f["en"] for f in frases)
    n1 = terminos_en(f1, vocab)
    if len(n1) != 1:
        errores.append(f"frase 1 debe tener exactamente 1 término (tiene {[v['en'] for v in n1]})")
    if not terminos_en(f2, vocab):
        errores.append("frase 2 no tiene ningún término")
    palabras = re.sub(r"[.!?]$", "", f3).split()
    if not 4 <= len(palabras) <= 12:
        errores.append(f"frase 3 tiene {len(palabras)} palabras (4 a 12)")
    if "  " in f3 or f3 != f3.strip():
        errores.append("frase 3 con espacios de más")
    if len({f["es"] for f in frases}) != 3:
        errores.append("traducciones repetidas")
    return errores


def validar(nombre, lecciones, etapas):
    problemas = 0
    if len(lecciones) != 50 or sum(etapas) != 50:
        print(f"{nombre}: {len(lecciones)} lecciones (deben ser 50)")
        problemas += 1
    titulos = [l["titulo"] for l in lecciones]
    if len(set(titulos)) != len(titulos):
        print(f"{nombre}: títulos repetidos")
        problemas += 1
    for i, leccion in enumerate(lecciones, 1):
        for e in errores_de(leccion):
            print(f"{nombre} {i:02d} «{leccion['titulo']}»: {e}")
            problemas += 1
    return problemas


if __name__ == "__main__":
    import os
    sys.path.insert(0, os.path.dirname(__file__))
    from cursos import CURSOS

    total = sum(validar(slug, c["lecciones"], c["etapas"]) for slug, c in CURSOS.items())
    print("OK: todos los cursos son válidos" if total == 0 else f"{total} problema(s)")
    sys.exit(1 if total else 0)
