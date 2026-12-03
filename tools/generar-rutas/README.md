# Generador de rutas de carrera

Crea los árboles de lecciones gamificados de Shiftly a partir de un solo archivo de datos.

| Archivo | Qué contiene |
|---|---|
| `curso_<carrera>.py` | Curso de 50 lecciones de cada carrera (sistemas, medicina, gastronomia, derecho, arquitectura, general) en 5 etapas: título, ícono, descripción, 4 términos y 3 frases por lección (con ellas se arman los ejercicios de respaldo) |
| `cursos.py` | Registro `CURSOS`: carrera → sus etapas y lecciones |
| `validar_curso.py` | Revisa que todas las lecciones sirvan para los ejercicios de respaldo (mismas reglas que `esValida` en `ejercicios-respaldo.js`) |
| `areas.py` | Las 6 carreras: nombre, ícono, clave de `localStorage`, formas SVG de los nodos, conectores y fondos; las lecciones salen de `cursos.py` |
| `plantilla_css.py` | Estilos comunes de las rutas (paleta de `index.css`) |
| `plantilla_js.py` | Lógica común: árbol serpenteante, CRUD de lecciones, enlaces a `/ejercicios` |
| `generar.py` | Vista Blade y escritura de los archivos |

## Uso

Desde la raíz del proyecto:

```bash
python tools/generar-rutas/generar.py
```

Genera (y **sobrescribe**):

- `resources/views/html/dashboard/ruta-<carrera>.blade.php`
- `public/css/ruta-<carrera>.css`
- `public/js/ruta-<carrera>.js`
- `public/js/rutas-catalogo.js` (catálogo que usan el Dashboard, Recomendaciones y Resultados)

## Reglas

- No edites a mano esos archivos generados: haz el cambio aquí y vuelve a ejecutar el script.
- Después de editar un `curso_<carrera>.py` ejecuta `python tools/generar-rutas/validar_curso.py`
  (debe decir «OK: todos los cursos son válidos») y luego `npm run test:js`.
- Las lecciones 1, 7, 9, 19, 22, 33, 39 y 50 de cada carrera tienen ejercicios escritos a mano en
  `public/js/ejercicios-<carrera>.js`: si cambias su título o posición, actualiza también el banco
  (los IDs `<carrera>-001 … -050` deben coincidir).

## Etapas (A1 → C1)

Cada carrera declara cuántas lecciones tiene cada etapa con `"etapas"` en `areas.py`
(las 6 usan `[6, 12, 13, 7, 12]`: A1 1–6 · A2 7–18 · B1 19–31 · B2 32–38 · C1 39–50).
El generador asigna a cada lección su `nivel` y `etapa`, y el diagnóstico ubica al alumno
en la primera lección de su nivel.

Con `"examenes": True` cada etapa termina en un examen obligatorio (10 preguntas, 70 % para
aprobar) y en la ruta se puede saltar a una etapa bloqueada con su examen (80 %).

Los cursos anteriores de 8 lecciones (`<carrera>-01 … -08`) se trasladan con las migraciones
`2026_12_03_000001` (Sistemas) y `2026_12_03_000003` (las demás); esos IDs se rechazan con
`IDS_OBSOLETOS` (GuardarRutaRequest y shiftly-servidor.js).
