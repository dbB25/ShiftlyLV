/* ==========================================================
   SHIFTLY · RUTA DE ARQUITECTURA
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_arquitectura" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_arquitectura";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "arquitectura",
        "nombre": "Arquitectura",
        "icono": "bi-building",
        "ejercicios": true,
        "etapas": [
            {
                "numero": 1,
                "nivel": "A1",
                "practica": "Presentarse, 15–20 palabras clave esenciales del área.",
                "textoFuente": "Simple English Wikipedia, MedlinePlus Easy-to-Read, glosarios iniciales",
                "desde": 1,
                "hasta": 6,
                "examen": {
                    "id": "arquitectura-examen-1",
                    "titulo": "Examen de etapa A1",
                    "xp": 20,
                    "preguntas": 10,
                    "aprobar": 70,
                    "aprobarSalto": 80
                }
            },
            {
                "numero": 2,
                "nivel": "A2",
                "practica": "Frases cortas, presente simple, instrucciones paso a paso.",
                "textoFuente": "Recetas simples, guías rápidas, glosarios básicos",
                "desde": 7,
                "hasta": 18,
                "examen": {
                    "id": "arquitectura-examen-2",
                    "titulo": "Examen de etapa A2",
                    "xp": 30,
                    "preguntas": 10,
                    "aprobar": 70,
                    "aprobarSalto": 80
                }
            },
            {
                "numero": 3,
                "nivel": "B1",
                "practica": "Explicar un proceso, tiempo pasado, verbos modales (must / should).",
                "textoFuente": "Secciones introductorias de OpenStax, MDN y manuales operativos",
                "desde": 19,
                "hasta": 31,
                "examen": {
                    "id": "arquitectura-examen-3",
                    "titulo": "Examen de etapa B1",
                    "xp": 40,
                    "preguntas": 10,
                    "aprobar": 70,
                    "aprobarSalto": 80
                }
            },
            {
                "numero": 4,
                "nivel": "B2",
                "practica": "Condicionales, voz pasiva, reportar problemas e incidencias.",
                "textoFuente": "Documentación técnica oficial, guías clínicas, especificaciones",
                "desde": 32,
                "hasta": 38,
                "examen": {
                    "id": "arquitectura-examen-4",
                    "titulo": "Examen de etapa B2",
                    "xp": 50,
                    "preguntas": 10,
                    "aprobar": 70,
                    "aprobarSalto": 80
                }
            },
            {
                "numero": 5,
                "nivel": "C1",
                "practica": "Matices profesionales, lenguaje formal, debatir y argumentar.",
                "textoFuente": "Textos completos de libros, leyes, normas internacionales y artículos especializados",
                "desde": 39,
                "hasta": 50,
                "examen": {
                    "id": "arquitectura-examen-5",
                    "titulo": "Examen final C1",
                    "xp": 100,
                    "preguntas": 10,
                    "aprobar": 70,
                    "aprobarSalto": 80
                }
            }
        ]
    };

    // Formas SVG propias de la carrera (viewBox 0 0 120 92).
    // els = silueta (se dibuja 2 veces: sombra 3D + cuerpo), det = detalles claros.
    const FORMAS = {
        "plano": {
            "nombre": "Plano enrollado",
            "els": "<rect x=\"16\" y=\"20\" width=\"88\" height=\"46\"/><ellipse cx=\"16\" cy=\"43\" rx=\"12\" ry=\"23\"/><ellipse cx=\"104\" cy=\"43\" rx=\"12\" ry=\"23\"/>",
            "det": "<ellipse class=\"trazo\" cx=\"104\" cy=\"43\" rx=\"5\" ry=\"12\"/><line class=\"trazo\" x1=\"34\" y1=\"24\" x2=\"34\" y2=\"62\"/><line class=\"trazo\" x1=\"86\" y1=\"24\" x2=\"86\" y2=\"62\"/>",
            "cx": 60,
            "cy": 43
        },
        "escuadra": {
            "nombre": "Escuadra",
            "els": "<polygon points=\"10,82 10,4 108,82\"/>",
            "det": "<line class=\"trazo\" x1=\"10\" y1=\"20\" x2=\"19\" y2=\"20\"/><line class=\"trazo\" x1=\"10\" y1=\"34\" x2=\"19\" y2=\"34\"/><line class=\"trazo\" x1=\"10\" y1=\"48\" x2=\"19\" y2=\"48\"/><line class=\"trazo\" x1=\"10\" y1=\"62\" x2=\"19\" y2=\"62\"/>",
            "cx": 40,
            "cy": 58
        },
        "bloque": {
            "nombre": "Bloque isométrico",
            "els": "<polygon points=\"60,4 110,28 110,60 60,84 10,60 10,28\"/>",
            "det": "<polygon points=\"60,4 110,28 60,52 10,28\"/><line class=\"trazo\" x1=\"60\" y1=\"54\" x2=\"60\" y2=\"82\"/>",
            "cx": 60,
            "cy": 29
        },
        "casco": {
            "nombre": "Casco de obra",
            "els": "<path d=\"M16 62 C16 18 104 18 104 62 Z\"/><rect x=\"4\" y=\"60\" width=\"112\" height=\"14\" rx=\"7\"/>",
            "det": "<path class=\"trazo\" d=\"M30 50 C33 38 42 30 53 27\"/>",
            "cx": 62,
            "cy": 45
        },
        "edificio": {
            "nombre": "Edificio",
            "els": "<rect x=\"28\" y=\"6\" width=\"64\" height=\"78\" rx=\"4\"/><rect x=\"8\" y=\"40\" width=\"24\" height=\"44\" rx=\"3\"/><rect x=\"88\" y=\"28\" width=\"24\" height=\"56\" rx=\"3\"/>",
            "det": "<rect x=\"38\" y=\"62\" width=\"10\" height=\"9\" rx=\"1.5\"/><rect x=\"55\" y=\"62\" width=\"10\" height=\"9\" rx=\"1.5\"/><rect x=\"72\" y=\"62\" width=\"10\" height=\"9\" rx=\"1.5\"/><rect x=\"38\" y=\"14\" width=\"10\" height=\"9\" rx=\"1.5\"/><rect x=\"72\" y=\"14\" width=\"10\" height=\"9\" rx=\"1.5\"/>",
            "cx": 60,
            "cy": 41
        }
    };

    const ICONOS = ["bi-map", "bi-people", "bi-house", "bi-palette", "bi-pencil", "bi-buildings", "bi-rulers", "bi-easel", "bi-bricks", "bi-door-open", "bi-laptop", "bi-lamp", "bi-sun", "bi-plug", "bi-cone", "bi-cash-coin", "bi-columns", "bi-chat-dots", "bi-cone-striped", "bi-list-ol", "bi-file-earmark-check", "bi-vector-pen", "bi-tree", "bi-signpost-split", "bi-calendar3", "bi-brush", "bi-geo-alt", "bi-building-gear", "bi-universal-access", "bi-lightbulb", "bi-person-gear", "bi-exclamation-triangle", "bi-bounding-box", "bi-activity", "bi-trophy", "bi-boxes", "bi-file-earmark-text", "bi-check2-square", "bi-tools", "bi-chat-quote", "bi-book", "bi-building-up", "bi-award", "bi-houses", "bi-bank", "bi-printer", "bi-briefcase", "bi-people-fill", "bi-globe", "bi-building"];

    const LECCIONES_BASE = [
        {
            "id": "arquitectura-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Leer planos",
            "icono": "bi-map",
            "descripcion": "Reconoce los tipos de plano y sus elementos básicos.",
            "vocab": [
                {
                    "en": "floor plan",
                    "es": "planta arquitectónica"
                },
                {
                    "en": "section",
                    "es": "corte"
                },
                {
                    "en": "elevation",
                    "es": "fachada"
                },
                {
                    "en": "scale",
                    "es": "escala"
                }
            ],
            "forma": "plano",
            "xp": 10
        },
        {
            "id": "arquitectura-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "El equipo de proyecto",
            "icono": "bi-people",
            "descripcion": "Preséntate y nombra a los profesionales de un proyecto.",
            "vocab": [
                {
                    "en": "architect",
                    "es": "arquitecto(a)"
                },
                {
                    "en": "engineer",
                    "es": "ingeniero(a)"
                },
                {
                    "en": "builder",
                    "es": "constructor(a)"
                },
                {
                    "en": "client",
                    "es": "cliente"
                }
            ],
            "forma": "escuadra",
            "xp": 10
        },
        {
            "id": "arquitectura-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Partes de una casa",
            "icono": "bi-house",
            "descripcion": "Nombra los espacios y elementos de una vivienda.",
            "vocab": [
                {
                    "en": "kitchen",
                    "es": "cocina"
                },
                {
                    "en": "bedroom",
                    "es": "recámara"
                },
                {
                    "en": "window",
                    "es": "ventana"
                },
                {
                    "en": "roof",
                    "es": "techo"
                }
            ],
            "forma": "bloque",
            "xp": 10
        },
        {
            "id": "arquitectura-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Formas y colores",
            "icono": "bi-palette",
            "descripcion": "Describe formas geométricas y colores de un diseño.",
            "vocab": [
                {
                    "en": "square",
                    "es": "cuadrado"
                },
                {
                    "en": "circle",
                    "es": "círculo"
                },
                {
                    "en": "triangle",
                    "es": "triángulo"
                },
                {
                    "en": "line",
                    "es": "línea"
                }
            ],
            "forma": "casco",
            "xp": 10
        },
        {
            "id": "arquitectura-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Herramientas de dibujo",
            "icono": "bi-pencil",
            "descripcion": "Nombra las herramientas para dibujar y medir.",
            "vocab": [
                {
                    "en": "ruler",
                    "es": "regla"
                },
                {
                    "en": "pencil",
                    "es": "lápiz"
                },
                {
                    "en": "tape measure",
                    "es": "cinta métrica"
                },
                {
                    "en": "sketchbook",
                    "es": "cuaderno de bocetos"
                }
            ],
            "forma": "edificio",
            "xp": 10
        },
        {
            "id": "arquitectura-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "La ciudad y sus edificios",
            "icono": "bi-buildings",
            "descripcion": "Nombra edificios y espacios de la ciudad.",
            "vocab": [
                {
                    "en": "bridge",
                    "es": "puente"
                },
                {
                    "en": "tower",
                    "es": "torre"
                },
                {
                    "en": "park",
                    "es": "parque"
                },
                {
                    "en": "museum",
                    "es": "museo"
                }
            ],
            "forma": "escuadra",
            "xp": 10
        },
        {
            "id": "arquitectura-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Medidas y escalas",
            "icono": "bi-rulers",
            "descripcion": "Expresa medidas, áreas y escalas de dibujo.",
            "vocab": [
                {
                    "en": "meter",
                    "es": "metro"
                },
                {
                    "en": "width",
                    "es": "ancho"
                },
                {
                    "en": "height",
                    "es": "altura"
                },
                {
                    "en": "square meters",
                    "es": "metros cuadrados"
                }
            ],
            "forma": "plano",
            "xp": 15
        },
        {
            "id": "arquitectura-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Instrucciones en el estudio",
            "icono": "bi-easel",
            "descripcion": "Da y sigue instrucciones de dibujo en el estudio.",
            "vocab": [
                {
                    "en": "draw",
                    "es": "dibujar"
                },
                {
                    "en": "print",
                    "es": "imprimir"
                },
                {
                    "en": "layer",
                    "es": "capa"
                },
                {
                    "en": "model",
                    "es": "maqueta"
                }
            ],
            "forma": "escuadra",
            "xp": 15
        },
        {
            "id": "arquitectura-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Materiales de construcción",
            "icono": "bi-bricks",
            "descripcion": "Nombra materiales y describe sus propiedades.",
            "vocab": [
                {
                    "en": "concrete",
                    "es": "concreto"
                },
                {
                    "en": "brick",
                    "es": "ladrillo"
                },
                {
                    "en": "steel",
                    "es": "acero"
                },
                {
                    "en": "wood",
                    "es": "madera"
                }
            ],
            "forma": "bloque",
            "xp": 15
        },
        {
            "id": "arquitectura-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Puertas, ventanas y escaleras",
            "icono": "bi-door-open",
            "descripcion": "Describe los elementos de circulación y aberturas.",
            "vocab": [
                {
                    "en": "staircase",
                    "es": "escalera"
                },
                {
                    "en": "door",
                    "es": "puerta"
                },
                {
                    "en": "balcony",
                    "es": "balcón"
                },
                {
                    "en": "hallway",
                    "es": "pasillo"
                }
            ],
            "forma": "casco",
            "xp": 15
        },
        {
            "id": "arquitectura-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "El software de diseño",
            "icono": "bi-laptop",
            "descripcion": "Usa vocabulario básico de programas de dibujo y modelado.",
            "vocab": [
                {
                    "en": "file",
                    "es": "archivo"
                },
                {
                    "en": "render",
                    "es": "render"
                },
                {
                    "en": "zoom",
                    "es": "acercar"
                },
                {
                    "en": "toolbar",
                    "es": "barra de herramientas"
                }
            ],
            "forma": "edificio",
            "xp": 15
        },
        {
            "id": "arquitectura-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Muebles e interiores",
            "icono": "bi-lamp",
            "descripcion": "Describe muebles y la distribución de un interior.",
            "vocab": [
                {
                    "en": "sofa",
                    "es": "sofá"
                },
                {
                    "en": "shelf",
                    "es": "repisa"
                },
                {
                    "en": "lighting",
                    "es": "iluminación"
                },
                {
                    "en": "carpet",
                    "es": "alfombra"
                }
            ],
            "forma": "escuadra",
            "xp": 15
        },
        {
            "id": "arquitectura-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "El clima y el sitio",
            "icono": "bi-sun",
            "descripcion": "Describe el terreno, la orientación y el clima.",
            "vocab": [
                {
                    "en": "site",
                    "es": "terreno"
                },
                {
                    "en": "sunlight",
                    "es": "luz solar"
                },
                {
                    "en": "wind",
                    "es": "viento"
                },
                {
                    "en": "north",
                    "es": "norte"
                }
            ],
            "forma": "bloque",
            "xp": 15
        },
        {
            "id": "arquitectura-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Instalaciones básicas",
            "icono": "bi-plug",
            "descripcion": "Nombra las instalaciones de agua, luz y gas.",
            "vocab": [
                {
                    "en": "plumbing",
                    "es": "plomería"
                },
                {
                    "en": "pipe",
                    "es": "tubería"
                },
                {
                    "en": "electricity",
                    "es": "electricidad"
                },
                {
                    "en": "outlet",
                    "es": "contacto eléctrico"
                }
            ],
            "forma": "casco",
            "xp": 15
        },
        {
            "id": "arquitectura-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Visitar la obra",
            "icono": "bi-cone",
            "descripcion": "Describe lo que ves en una visita a la obra.",
            "vocab": [
                {
                    "en": "crane",
                    "es": "grúa"
                },
                {
                    "en": "worker",
                    "es": "trabajador(a)"
                },
                {
                    "en": "helmet",
                    "es": "casco"
                },
                {
                    "en": "foundation",
                    "es": "cimentación"
                }
            ],
            "forma": "edificio",
            "xp": 15
        },
        {
            "id": "arquitectura-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Presupuesto sencillo",
            "icono": "bi-cash-coin",
            "descripcion": "Habla de costos y cantidades de material.",
            "vocab": [
                {
                    "en": "budget",
                    "es": "presupuesto"
                },
                {
                    "en": "cost",
                    "es": "costo"
                },
                {
                    "en": "quote",
                    "es": "cotización"
                },
                {
                    "en": "price",
                    "es": "precio"
                }
            ],
            "forma": "escuadra",
            "xp": 15
        },
        {
            "id": "arquitectura-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Estilos arquitectónicos",
            "icono": "bi-columns",
            "descripcion": "Reconoce estilos arquitectónicos y sus rasgos.",
            "vocab": [
                {
                    "en": "modern",
                    "es": "moderno"
                },
                {
                    "en": "colonial",
                    "es": "colonial"
                },
                {
                    "en": "column",
                    "es": "columna"
                },
                {
                    "en": "arch",
                    "es": "arco"
                }
            ],
            "forma": "bloque",
            "xp": 15
        },
        {
            "id": "arquitectura-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Reuniones con el cliente",
            "icono": "bi-chat-dots",
            "descripcion": "Pregunta por las necesidades del cliente.",
            "vocab": [
                {
                    "en": "needs",
                    "es": "necesidades"
                },
                {
                    "en": "meeting",
                    "es": "reunión"
                },
                {
                    "en": "idea",
                    "es": "idea"
                },
                {
                    "en": "space",
                    "es": "espacio"
                }
            ],
            "forma": "casco",
            "xp": 15
        },
        {
            "id": "arquitectura-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Seguridad en obra",
            "icono": "bi-cone-striped",
            "descripcion": "Explica reglas de seguridad y equipo de protección.",
            "vocab": [
                {
                    "en": "safety",
                    "es": "seguridad"
                },
                {
                    "en": "harness",
                    "es": "arnés"
                },
                {
                    "en": "scaffolding",
                    "es": "andamio"
                },
                {
                    "en": "hazard",
                    "es": "riesgo"
                }
            ],
            "forma": "plano",
            "xp": 20
        },
        {
            "id": "arquitectura-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Explicar un proceso constructivo",
            "icono": "bi-list-ol",
            "descripcion": "Describe las etapas de construcción en orden.",
            "vocab": [
                {
                    "en": "excavation",
                    "es": "excavación"
                },
                {
                    "en": "framing",
                    "es": "estructura"
                },
                {
                    "en": "finishing",
                    "es": "acabados"
                },
                {
                    "en": "pour",
                    "es": "colar"
                }
            ],
            "forma": "escuadra",
            "xp": 20
        },
        {
            "id": "arquitectura-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Normas y permisos",
            "icono": "bi-file-earmark-check",
            "descripcion": "Explica permisos de construcción y reglamentos.",
            "vocab": [
                {
                    "en": "permit",
                    "es": "licencia de construcción"
                },
                {
                    "en": "building code",
                    "es": "reglamento de construcción"
                },
                {
                    "en": "inspector",
                    "es": "inspector(a)"
                },
                {
                    "en": "zoning",
                    "es": "uso de suelo"
                }
            ],
            "forma": "bloque",
            "xp": 20
        },
        {
            "id": "arquitectura-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Diseño y bocetos",
            "icono": "bi-vector-pen",
            "descripcion": "Presenta ideas con bocetos y conceptos de diseño.",
            "vocab": [
                {
                    "en": "sketch",
                    "es": "boceto"
                },
                {
                    "en": "concept",
                    "es": "concepto"
                },
                {
                    "en": "layout",
                    "es": "distribución"
                },
                {
                    "en": "draft",
                    "es": "anteproyecto"
                }
            ],
            "forma": "casco",
            "xp": 20
        },
        {
            "id": "arquitectura-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Diseño sustentable",
            "icono": "bi-tree",
            "descripcion": "Explica estrategias sencillas de diseño sustentable.",
            "vocab": [
                {
                    "en": "solar panel",
                    "es": "panel solar"
                },
                {
                    "en": "insulation",
                    "es": "aislamiento"
                },
                {
                    "en": "ventilation",
                    "es": "ventilación"
                },
                {
                    "en": "green roof",
                    "es": "azotea verde"
                }
            ],
            "forma": "edificio",
            "xp": 20
        },
        {
            "id": "arquitectura-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Urbanismo",
            "icono": "bi-signpost-split",
            "descripcion": "Usa vocabulario de planeación urbana.",
            "vocab": [
                {
                    "en": "sidewalk",
                    "es": "banqueta"
                },
                {
                    "en": "public space",
                    "es": "espacio público"
                },
                {
                    "en": "neighborhood",
                    "es": "barrio"
                },
                {
                    "en": "traffic",
                    "es": "tráfico"
                }
            ],
            "forma": "escuadra",
            "xp": 20
        },
        {
            "id": "arquitectura-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cronograma de obra",
            "icono": "bi-calendar3",
            "descripcion": "Habla de fechas, retrasos y avances de obra.",
            "vocab": [
                {
                    "en": "schedule",
                    "es": "cronograma"
                },
                {
                    "en": "delay",
                    "es": "retraso"
                },
                {
                    "en": "milestone",
                    "es": "hito"
                },
                {
                    "en": "progress",
                    "es": "avance"
                }
            ],
            "forma": "bloque",
            "xp": 20
        },
        {
            "id": "arquitectura-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Interiores y acabados",
            "icono": "bi-brush",
            "descripcion": "Describe acabados, pisos y recubrimientos.",
            "vocab": [
                {
                    "en": "tile",
                    "es": "loseta"
                },
                {
                    "en": "paint",
                    "es": "pintura"
                },
                {
                    "en": "ceiling",
                    "es": "plafón"
                },
                {
                    "en": "countertop",
                    "es": "cubierta"
                }
            ],
            "forma": "casco",
            "xp": 20
        },
        {
            "id": "arquitectura-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Topografía y terreno",
            "icono": "bi-geo-alt",
            "descripcion": "Interpreta levantamientos y pendientes del terreno.",
            "vocab": [
                {
                    "en": "slope",
                    "es": "pendiente"
                },
                {
                    "en": "survey",
                    "es": "levantamiento"
                },
                {
                    "en": "boundary",
                    "es": "lindero"
                },
                {
                    "en": "level",
                    "es": "nivel"
                }
            ],
            "forma": "edificio",
            "xp": 20
        },
        {
            "id": "arquitectura-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Restauración de edificios",
            "icono": "bi-building-gear",
            "descripcion": "Habla de conservar y restaurar edificios históricos.",
            "vocab": [
                {
                    "en": "restoration",
                    "es": "restauración"
                },
                {
                    "en": "facade",
                    "es": "fachada principal"
                },
                {
                    "en": "crack",
                    "es": "grieta"
                },
                {
                    "en": "heritage",
                    "es": "patrimonio"
                }
            ],
            "forma": "escuadra",
            "xp": 20
        },
        {
            "id": "arquitectura-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Accesibilidad universal",
            "icono": "bi-universal-access",
            "descripcion": "Diseña espacios accesibles para todas las personas.",
            "vocab": [
                {
                    "en": "ramp",
                    "es": "rampa"
                },
                {
                    "en": "handrail",
                    "es": "pasamanos"
                },
                {
                    "en": "elevator",
                    "es": "elevador"
                },
                {
                    "en": "accessible",
                    "es": "accesible"
                }
            ],
            "forma": "bloque",
            "xp": 20
        },
        {
            "id": "arquitectura-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Iluminación y acústica",
            "icono": "bi-lightbulb",
            "descripcion": "Explica decisiones de luz natural, artificial y sonido.",
            "vocab": [
                {
                    "en": "daylight",
                    "es": "luz natural"
                },
                {
                    "en": "glare",
                    "es": "deslumbramiento"
                },
                {
                    "en": "echo",
                    "es": "eco"
                },
                {
                    "en": "soundproof",
                    "es": "insonorizado"
                }
            ],
            "forma": "casco",
            "xp": 20
        },
        {
            "id": "arquitectura-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Coordinar con contratistas",
            "icono": "bi-person-gear",
            "descripcion": "Da instrucciones y resuelve dudas con contratistas.",
            "vocab": [
                {
                    "en": "contractor",
                    "es": "contratista"
                },
                {
                    "en": "subcontractor",
                    "es": "subcontratista"
                },
                {
                    "en": "site visit",
                    "es": "visita de obra"
                },
                {
                    "en": "change order",
                    "es": "orden de cambio"
                }
            ],
            "forma": "edificio",
            "xp": 20
        },
        {
            "id": "arquitectura-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Reportar problemas en obra",
            "icono": "bi-exclamation-triangle",
            "descripcion": "Reporta defectos y propone soluciones técnicas.",
            "vocab": [
                {
                    "en": "defect",
                    "es": "defecto"
                },
                {
                    "en": "leak",
                    "es": "filtración"
                },
                {
                    "en": "settlement",
                    "es": "asentamiento"
                },
                {
                    "en": "repair",
                    "es": "reparación"
                }
            ],
            "forma": "plano",
            "xp": 25
        },
        {
            "id": "arquitectura-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Estructuras",
            "icono": "bi-bounding-box",
            "descripcion": "Explica cargas, vigas y sistemas estructurales.",
            "vocab": [
                {
                    "en": "beam",
                    "es": "viga"
                },
                {
                    "en": "load",
                    "es": "carga"
                },
                {
                    "en": "column grid",
                    "es": "retícula de columnas"
                },
                {
                    "en": "reinforcement",
                    "es": "refuerzo"
                }
            ],
            "forma": "escuadra",
            "xp": 25
        },
        {
            "id": "arquitectura-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Diseño sísmico",
            "icono": "bi-activity",
            "descripcion": "Discute criterios de diseño ante sismos.",
            "vocab": [
                {
                    "en": "earthquake",
                    "es": "sismo"
                },
                {
                    "en": "seismic",
                    "es": "sísmico"
                },
                {
                    "en": "retrofit",
                    "es": "reforzamiento"
                },
                {
                    "en": "collapse",
                    "es": "colapso"
                }
            ],
            "forma": "bloque",
            "xp": 25
        },
        {
            "id": "arquitectura-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Licitaciones y concursos",
            "icono": "bi-trophy",
            "descripcion": "Prepara propuestas para concursos y licitaciones.",
            "vocab": [
                {
                    "en": "tender",
                    "es": "licitación"
                },
                {
                    "en": "proposal",
                    "es": "propuesta"
                },
                {
                    "en": "shortlist",
                    "es": "lista de finalistas"
                },
                {
                    "en": "deadline",
                    "es": "fecha límite"
                }
            ],
            "forma": "casco",
            "xp": 25
        },
        {
            "id": "arquitectura-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Modelado BIM",
            "icono": "bi-boxes",
            "descripcion": "Coordina un modelo BIM entre disciplinas.",
            "vocab": [
                {
                    "en": "clash",
                    "es": "interferencia"
                },
                {
                    "en": "BIM",
                    "es": "modelado BIM"
                },
                {
                    "en": "coordination",
                    "es": "coordinación"
                },
                {
                    "en": "model",
                    "es": "modelo"
                }
            ],
            "forma": "edificio",
            "xp": 25
        },
        {
            "id": "arquitectura-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Contratos de obra",
            "icono": "bi-file-earmark-text",
            "descripcion": "Revisa cláusulas de contratos de construcción.",
            "vocab": [
                {
                    "en": "retention",
                    "es": "retención"
                },
                {
                    "en": "warranty",
                    "es": "garantía"
                },
                {
                    "en": "liability",
                    "es": "responsabilidad"
                },
                {
                    "en": "payment",
                    "es": "pago"
                }
            ],
            "forma": "escuadra",
            "xp": 25
        },
        {
            "id": "arquitectura-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Supervisión de calidad",
            "icono": "bi-check2-square",
            "descripcion": "Supervisa la calidad y documenta inspecciones.",
            "vocab": [
                {
                    "en": "inspection",
                    "es": "inspección"
                },
                {
                    "en": "punch list",
                    "es": "lista de pendientes"
                },
                {
                    "en": "tolerance",
                    "es": "tolerancia"
                },
                {
                    "en": "approval",
                    "es": "aprobación"
                }
            ],
            "forma": "bloque",
            "xp": 25
        },
        {
            "id": "arquitectura-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Gestión de obra",
            "icono": "bi-tools",
            "descripcion": "Coordina equipos, costos y riesgos de una obra.",
            "vocab": [
                {
                    "en": "project manager",
                    "es": "gerente de proyecto"
                },
                {
                    "en": "stakeholder",
                    "es": "parte interesada"
                },
                {
                    "en": "risk",
                    "es": "riesgo"
                },
                {
                    "en": "overrun",
                    "es": "sobrecosto"
                }
            ],
            "forma": "plano",
            "xp": 30
        },
        {
            "id": "arquitectura-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Crítica arquitectónica",
            "icono": "bi-chat-quote",
            "descripcion": "Analiza y critica obras de arquitectura.",
            "vocab": [
                {
                    "en": "critique",
                    "es": "crítica"
                },
                {
                    "en": "massing",
                    "es": "volumetría"
                },
                {
                    "en": "proportion",
                    "es": "proporción"
                },
                {
                    "en": "context",
                    "es": "contexto"
                }
            ],
            "forma": "escuadra",
            "xp": 30
        },
        {
            "id": "arquitectura-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Teoría de la arquitectura",
            "icono": "bi-book",
            "descripcion": "Discute corrientes y principios de la teoría arquitectónica.",
            "vocab": [
                {
                    "en": "modernism",
                    "es": "modernismo"
                },
                {
                    "en": "form follows function",
                    "es": "la forma sigue a la función"
                },
                {
                    "en": "ornament",
                    "es": "ornamento"
                },
                {
                    "en": "manifesto",
                    "es": "manifiesto"
                }
            ],
            "forma": "bloque",
            "xp": 30
        },
        {
            "id": "arquitectura-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Ciudades del futuro",
            "icono": "bi-building-up",
            "descripcion": "Debate el futuro de las ciudades y la vivienda.",
            "vocab": [
                {
                    "en": "density",
                    "es": "densidad"
                },
                {
                    "en": "urban sprawl",
                    "es": "expansión urbana"
                },
                {
                    "en": "mixed-use",
                    "es": "de uso mixto"
                },
                {
                    "en": "resilience",
                    "es": "resiliencia"
                }
            ],
            "forma": "casco",
            "xp": 30
        },
        {
            "id": "arquitectura-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Certificaciones verdes",
            "icono": "bi-award",
            "descripcion": "Explica certificaciones y desempeño ambiental de edificios.",
            "vocab": [
                {
                    "en": "certification",
                    "es": "certificación"
                },
                {
                    "en": "carbon footprint",
                    "es": "huella de carbono"
                },
                {
                    "en": "embodied energy",
                    "es": "energía incorporada"
                },
                {
                    "en": "retrofit",
                    "es": "rehabilitación"
                }
            ],
            "forma": "edificio",
            "xp": 30
        },
        {
            "id": "arquitectura-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Vivienda social",
            "icono": "bi-houses",
            "descripcion": "Debate soluciones de vivienda asequible.",
            "vocab": [
                {
                    "en": "affordable housing",
                    "es": "vivienda asequible"
                },
                {
                    "en": "displacement",
                    "es": "desplazamiento"
                },
                {
                    "en": "community",
                    "es": "comunidad"
                },
                {
                    "en": "subsidy",
                    "es": "subsidio"
                }
            ],
            "forma": "escuadra",
            "xp": 30
        },
        {
            "id": "arquitectura-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Patrimonio y conservación",
            "icono": "bi-bank",
            "descripcion": "Argumenta sobre intervenciones en sitios patrimoniales.",
            "vocab": [
                {
                    "en": "preservation",
                    "es": "conservación"
                },
                {
                    "en": "adaptive reuse",
                    "es": "reúso adaptativo"
                },
                {
                    "en": "authenticity",
                    "es": "autenticidad"
                },
                {
                    "en": "intervention",
                    "es": "intervención"
                }
            ],
            "forma": "bloque",
            "xp": 30
        },
        {
            "id": "arquitectura-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Fabricación digital",
            "icono": "bi-printer",
            "descripcion": "Discute diseño paramétrico y fabricación digital.",
            "vocab": [
                {
                    "en": "parametric",
                    "es": "paramétrico"
                },
                {
                    "en": "prefabrication",
                    "es": "prefabricación"
                },
                {
                    "en": "3D printing",
                    "es": "impresión 3D"
                },
                {
                    "en": "tolerances",
                    "es": "tolerancias"
                }
            ],
            "forma": "casco",
            "xp": 30
        },
        {
            "id": "arquitectura-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Dirigir un despacho",
            "icono": "bi-briefcase",
            "descripcion": "Gestiona un despacho de arquitectura: equipo, honorarios y clientes.",
            "vocab": [
                {
                    "en": "fees",
                    "es": "honorarios"
                },
                {
                    "en": "workload",
                    "es": "carga de trabajo"
                },
                {
                    "en": "portfolio",
                    "es": "portafolio"
                },
                {
                    "en": "pitch",
                    "es": "presentación de venta"
                }
            ],
            "forma": "edificio",
            "xp": 30
        },
        {
            "id": "arquitectura-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Participación ciudadana",
            "icono": "bi-people-fill",
            "descripcion": "Conduce procesos de diseño participativo.",
            "vocab": [
                {
                    "en": "consultation",
                    "es": "consulta pública"
                },
                {
                    "en": "feedback",
                    "es": "retroalimentación"
                },
                {
                    "en": "consensus",
                    "es": "consenso"
                },
                {
                    "en": "workshop",
                    "es": "taller"
                }
            ],
            "forma": "escuadra",
            "xp": 30
        },
        {
            "id": "arquitectura-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Concursos internacionales",
            "icono": "bi-globe",
            "descripcion": "Prepara y defiende una propuesta en un concurso internacional.",
            "vocab": [
                {
                    "en": "jury",
                    "es": "jurado"
                },
                {
                    "en": "brief",
                    "es": "bases del concurso"
                },
                {
                    "en": "entry",
                    "es": "propuesta participante"
                },
                {
                    "en": "honorable mention",
                    "es": "mención honorífica"
                }
            ],
            "forma": "bloque",
            "xp": 30
        },
        {
            "id": "arquitectura-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Presentación al cliente",
            "icono": "bi-building",
            "descripcion": "Meta final: presenta y defiende un proyecto ante el cliente en inglés.",
            "vocab": [
                {
                    "en": "presentation",
                    "es": "presentación"
                },
                {
                    "en": "walkthrough",
                    "es": "recorrido virtual"
                },
                {
                    "en": "design intent",
                    "es": "intención de diseño"
                },
                {
                    "en": "sign-off",
                    "es": "aprobación final"
                }
            ],
            "forma": "plano",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Línea de cota de plano: trazo discontinuo, topes en los extremos y medida en metros
    function dibujarConector(x1, x2, i) {
        const mx = (x1 + x2) / 2;
        const medida = (1.2 + i * 0.6).toFixed(1) + " m";
        return `<path class="linea anim" d="M${x1} 4 L${x2} 56"/>
                <path class="linea fina" d="M${x1 - 9} 4 H${x1 + 9} M${x2 - 9} 56 H${x2 + 9}"/>
                <rect class="cota-fondo" x="${mx - 22}" y="21" width="44" height="18" rx="5"/>
                <text class="cota" x="${mx}" y="34">${medida}</text>`;
    }

    // ==========================================================
    // 2. SELECTORES DEL DOM
    // ==========================================================
    const arbol = document.getElementById("arbolRuta");
    const metaFinal = document.getElementById("metaFinal");
    const metaFinalTitulo = document.getElementById("metaFinalTitulo");
    const metaFinalTexto = document.getElementById("metaFinalTexto");
    const etapasRuta = document.getElementById("etapasRuta");
    const panelEtapa = document.getElementById("panelEtapa");
    const cabeceraEtapa = document.getElementById("cabeceraEtapa");
    const siguienteEtapaEl = document.getElementById("siguienteEtapa");
    const statXP = document.getElementById("statXP");
    const statLecciones = document.getElementById("statLecciones");
    const statNivel = document.getElementById("statNivel");
    const barraProgreso = document.getElementById("barraProgresoRuta");
    const textoPorcentaje = document.getElementById("textoPorcentajeRuta");
    const nombreUsuario = document.getElementById("nombreUsuarioRuta");

    const siguienteTitulo = document.getElementById("siguienteTitulo");
    const siguienteDescripcion = document.getElementById("siguienteDescripcion");
    const btnSiguiente = document.getElementById("btnAbrirSiguiente");
    const enlacePracticarSiguiente = document.getElementById("enlacePracticarSiguiente");
    const enlaceRepasarErrores = document.getElementById("enlaceRepasarErrores");
    const contadorErrores = document.getElementById("contadorErrores");
    const enlaceEjerciciosDetalle = document.getElementById("enlaceEjerciciosDetalle");
    const URL_EJERCICIOS = document.body.dataset.urlEjercicios || "/ejercicios";

    const listaPersonal = document.getElementById("listaPersonalizadas");
    const contadorPersonal = document.getElementById("contadorPersonalizadas");

    // Modal: detalle de lección
    const modalLeccionEl = document.getElementById("modalLeccion");
    const modalLeccion = new bootstrap.Modal(modalLeccionEl);
    const detalleTitulo = document.getElementById("detalleTitulo");
    const detalleIcono = document.getElementById("detalleIcono");
    const detalleForma = document.getElementById("detalleForma");
    const detalleEstado = document.getElementById("detalleEstado");
    const detalleXP = document.getElementById("detalleXP");
    const detalleNivel = document.getElementById("detalleNivel");
    const detalleDescripcion = document.getElementById("detalleDescripcion");
    const detalleVocab = document.getElementById("detalleVocab");
    const detalleTituloVocab = document.getElementById("detalleTituloVocab");
    const detalleAviso = document.getElementById("detalleAviso");
    const btnEditarDetalle = document.getElementById("btnEditarDesdeDetalle");
    const btnEliminarDetalle = document.getElementById("btnEliminarDesdeDetalle");

    // Modal: crear / editar lección personalizada
    const modalFormEl = document.getElementById("modalFormLeccion");
    const modalForm = new bootstrap.Modal(modalFormEl);
    const formLeccion = document.getElementById("formLeccion");
    const formTituloModal = document.getElementById("tituloModalForm");
    const inputId = document.getElementById("leccionId");
    const inputTitulo = document.getElementById("leccionTitulo");
    const inputDescripcion = document.getElementById("leccionDescripcion");
    const inputVocab = document.getElementById("leccionVocab");
    const selectXP = document.getElementById("leccionXP");
    const selectForma = document.getElementById("leccionForma");
    const selectIcono = document.getElementById("leccionIcono");
    const vistaPreviaIcono = document.getElementById("vistaPreviaIcono");
    const btnGuardarLeccion = document.getElementById("btnGuardarLeccion");

    // Modal: confirmación (eliminar / reiniciar)
    const modalConfirmarEl = document.getElementById("modalConfirmar");
    const modalConfirmar = new bootstrap.Modal(modalConfirmarEl);
    const confirmarTitulo = document.getElementById("confirmarTitulo");
    const confirmarMensaje = document.getElementById("confirmarMensaje");
    const confirmarOpcion = document.getElementById("confirmarOpcion");
    const chkBorrarPersonalizadas = document.getElementById("chkBorrarPersonalizadas");
    const btnConfirmar = document.getElementById("btnConfirmarAccion");

    // Toast de retroalimentación
    const toastEl = document.getElementById("toastRuta");
    const toast = new bootstrap.Toast(toastEl, { delay: 3200 });
    const toastIcono = document.getElementById("toastIcono");
    const toastMensaje = document.getElementById("toastMensaje");

    // ==========================================================
    // 3. UTILIDADES
    // ==========================================================
    function escaparHTML(texto) {
        return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[c]));
    }

    function leerJSON(clave) {
        try {
            return JSON.parse(localStorage.getItem(clave) || "null");
        } catch (e) {
            return null;
        }
    }

    function mostrarToast(mensaje, tipo = "success") {
        const estilos = {
            success: { icono: "bi-check-circle-fill", color: "#16A34A" },
            xp: { icono: "bi-lightning-charge-fill", color: "#FF6A2B" },
            warning: { icono: "bi-lock-fill", color: "#C9440E" },
            info: { icono: "bi-info-circle-fill", color: "#4A154B" },
            danger: { icono: "bi-trash3-fill", color: "#DC3545" }
        };
        const estilo = estilos[tipo] || estilos.info;
        toastIcono.className = `bi ${estilo.icono} fs-5`;
        toastIcono.style.color = estilo.color;
        toastMensaje.textContent = mensaje;
        toast.show();
    }

    // Cierra un modal y, cuando termina de ocultarse, abre el siguiente
    function cambiarModal(modalActual, abrirSiguiente) {
        modalActual._element.addEventListener("hidden.bs.modal", abrirSiguiente, { once: true });
        modalActual.hide();
    }

    // Voz femenina global (voz-femenina.js): OpenAI "nova" o la mejor voz del navegador
    function hablar(texto) {
        if (!window.reproducirAudioIngles || !window.VozFemenina.soportado()) {
            mostrarToast("Tu navegador no admite la lectura en voz alta.", "info");
            return;
        }
        window.reproducirAudioIngles(texto);
    }

    // ==========================================================
    // 4. USUARIO ACTIVO Y PERSISTENCIA (base de datos + copia en localStorage)
    // ==========================================================
    function obtenerUsuario() {
        const sesion = leerJSON(SESSION_KEY);
        if (sesion && (sesion.email || sesion.id)) {
            return {
                id: String(sesion.email || sesion.id).trim().toLowerCase(),
                nombre: (sesion.nombre || "Estudiante").split(" ")[0]
            };
        }
        return { id: "invitado", nombre: "Invitado" };
    }

    const usuario = obtenerUsuario();

    function estadoInicial() {
        return { completadas: [], personalizadas: [], actualizado: null };
    }

    function leerTodos() {
        const datos = leerJSON(STORAGE_KEY);
        return datos && typeof datos === "object" && !Array.isArray(datos) ? datos : {};
    }

    // READ: progreso del usuario activo
    function leerProgreso() {
        const guardado = leerTodos()[usuario.id];
        if (!guardado) return estadoInicial();
        return {
            ...guardado, // conserva datos extra (p. ej. resultados de ejercicios)
            completadas: Array.isArray(guardado.completadas) ? guardado.completadas : [],
            personalizadas: Array.isArray(guardado.personalizadas) ? guardado.personalizadas : [],
            actualizado: guardado.actualizado || null
        };
    }

    function guardarProgreso() {
        const todos = leerTodos();
        progreso.actualizado = new Date().toISOString();
        todos[usuario.id] = progreso;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        // Guardar también en la base de datos (PUT /progreso/rutas/{carrera})
        if (window.ShiftlyServidor) window.ShiftlyServidor.sincronizarRuta(STORAGE_KEY);
    }

    let progreso = leerProgreso();
    let recienCompletada = null;

    // Etapas del curso (A1 → C1) y etapa que se está viendo en el árbol
    const ETAPAS = Array.isArray(AREA.etapas) ? AREA.etapas : [];
    const ULTIMA_ETAPA = ETAPAS.length ? ETAPAS[ETAPAS.length - 1].numero : null;
    const CLAVE_ETAPAS = `shiftly_etapas_${AREA.slug}`; // etapas ya anunciadas (solo en este navegador)
    let etapaVista = null; // número de etapa o "p" (lecciones personalizadas)

    // ==========================================================
    // 5. LÓGICA DEL ÁRBOL
    // ==========================================================
    // Curso base con el examen obligatorio al final de cada etapa (shiftly-progreso.js)
    function obtenerLecciones() {
        const base = window.ShiftlyProgreso && window.ShiftlyProgreso.ordenDelCurso
            ? window.ShiftlyProgreso.ordenDelCurso(LECCIONES_BASE, ETAPAS)
            : LECCIONES_BASE;
        return [
            ...base,
            ...progreso.personalizadas.map((l) => ({ ...l, personalizada: true }))
        ];
    }

    // Desbloqueo en secuencia: completadas → 1 actual → bloqueadas
    function calcularEstados() {
        let hayActual = false;
        return obtenerLecciones().map((leccion) => {
            let estado = "bloqueado";
            if (!hayActual && progreso.completadas.includes(leccion.id)) {
                estado = "completado";
            } else if (!hayActual) {
                estado = "actual";
                hayActual = true;
            }
            return { leccion, estado };
        });
    }

    // Los exámenes suman XP y avance, pero el contador muestra solo lecciones (31/50)
    function calcularResumen(items) {
        const completadas = items.filter((i) => i.estado === "completado");
        const xp = completadas.reduce((total, i) => total + Number(i.leccion.xp || 0), 0);
        const xpTotal = items.reduce((total, i) => total + Number(i.leccion.xp || 0), 0);
        const porcentaje = items.length ? Math.round((completadas.length / items.length) * 100) : 0;
        const lecciones = items.filter((i) => !i.leccion.examen);
        let nivel = "Principiante";
        if (porcentaje === 100) nivel = "Dominado";
        else if (porcentaje >= 60) nivel = "Avanzado";
        else if (porcentaje >= 25) nivel = "En progreso";
        return {
            completadas: lecciones.filter((i) => i.estado === "completado").length,
            total: lecciones.length,
            xp, xpTotal, porcentaje, nivel
        };
    }

    // Enlace a /ejercicios con la lección exacta: número (1, 2…) para las base, ID para las personalizadas
    function urlEjercicios(leccion) {
        if (!AREA.ejercicios || !leccion) return URL_EJERCICIOS;
        if (leccion.examen) {
            return `${URL_EJERCICIOS}?carrera=${encodeURIComponent(AREA.slug)}&leccion=examen-${leccion.etapa}`;
        }
        const indiceBase = LECCIONES_BASE.findIndex((l) => l.id === leccion.id);
        const parametro = indiceBase >= 0 ? String(indiceBase + 1) : leccion.id;
        return `${URL_EJERCICIOS}?carrera=${encodeURIComponent(AREA.slug)}&leccion=${encodeURIComponent(parametro)}`;
    }

    // Examen para saltar: el de la etapa anterior a la que se quiere llegar (aprobarSalto %)
    function urlSalto(etapa) {
        return `${URL_EJERCICIOS}?carrera=${encodeURIComponent(AREA.slug)}&leccion=examen-${etapa.numero}&salto=1`;
    }

    function textoEstado(estado) {
        return { completado: "Completada", actual: "En curso", bloqueado: "Bloqueada" }[estado];
    }

    function formaDe(leccion) {
        return FORMAS[leccion.forma] || FORMAS[Object.keys(FORMAS)[0]];
    }

    function dibujarNodo(item, x, ancho) {
        const { leccion, estado } = item;
        const forma = formaDe(leccion);
        const iconoPropio = leccion.examen ? "bi-patch-check-fill" : (ICONOS.includes(leccion.icono) ? leccion.icono : AREA.icono);
        const icono = estado === "bloqueado" ? "bi-lock-fill" : iconoPropio;
        const izquierdaEtiqueta = Math.min(Math.max(x - ANCHO_ETIQUETA / 2, 0), ancho - ANCHO_ETIQUETA);
        const clases = [
            "nodo",
            `nodo-${estado}`,
            leccion.personalizada ? "nodo-personal" : "",
            leccion.examen ? "nodo-examen" : "",
            recienCompletada === leccion.id ? "nodo-recien" : ""
        ].join(" ");

        return `
            <div class="fila">
                <button type="button" class="${clases}" style="left:${x - ANCHO_NODO / 2}px"
                        data-id="${escaparHTML(leccion.id)}"
                        aria-label="${escaparHTML(leccion.titulo)} (${textoEstado(estado)})">
                    ${estado === "actual" ? `<span class="burbuja-inicio ${x >= ancho / 2 ? "izquierda" : ""}">${leccion.examen ? "¡Examen!" : "¡Aquí!"}</span>` : ""}
                    <svg viewBox="0 0 120 92" aria-hidden="true">
                        <g class="sombra" transform="translate(0 8)">${forma.els}</g>
                        <g class="cuerpo">${forma.els}</g>
                        <g class="detalle">${forma.det}</g>
                    </svg>
                    <span class="nodo-icono" style="left:${(forma.cx / 120) * 100}%;top:${(forma.cy / 92) * 100}%">
                        <i class="bi ${icono}"></i>
                    </span>
                    ${estado === "completado" ? '<span class="nodo-insignia"><i class="bi bi-check-lg"></i></span>' : ""}
                </button>
                <div class="nodo-etiqueta ${estado === "bloqueado" ? "etiqueta-bloqueada" : ""}" style="left:${izquierdaEtiqueta}px">
                    ${escaparHTML(leccion.titulo)}
                    <small>${leccion.examen ? `<span class="pill-examen">Obligatorio</span> ${Number(leccion.preguntas)} preguntas · ` : ""}${leccion.nivel && !leccion.examen ? `${escaparHTML(leccion.nivel)} · ` : ""}+${Number(leccion.xp)} XP ${leccion.personalizada ? '<span class="pill-personal">Personal</span>' : ""}</small>
                </div>
            </div>`;
    }

    // ---------------- Etapas ----------------
    function etapaDe(leccion) {
        return leccion.personalizada ? "p" : leccion.etapa;
    }

    // Una etapa está completa cuando terminó sus lecciones y aprobó su examen
    function resumenEtapas(items) {
        return ETAPAS.map((etapa) => {
            const propios = items.filter((i) => !i.leccion.personalizada && i.leccion.etapa === etapa.numero);
            const lecciones = propios.filter((i) => !i.leccion.examen);
            const examen = propios.find((i) => i.leccion.examen) || null;
            const hechas = lecciones.filter((i) => i.estado === "completado").length;
            let estado = "bloqueada";
            if (propios.length && propios.every((i) => i.estado === "completado")) estado = "completa";
            else if (hechas > 0 || propios.some((i) => i.estado === "actual")) estado = "en-curso";
            const resultado = examen && progreso.ejercicios ? progreso.ejercicios[examen.leccion.id] : null;
            return {
                ...etapa, hechas, total: lecciones.length, estado,
                examenEstado: examen ? examen.estado : null,
                examenItem: examen ? examen.leccion : null,
                examenResultado: resultado || null
            };
        });
    }

    function textoExamen(e) {
        if (!e.examenItem) return "";
        if (e.examenEstado === "completado") return "examen aprobado";
        return e.examenEstado === "actual" ? "examen pendiente" : "examen bloqueado";
    }

    // Etapa de la lección en curso (o la última si ya terminó todo)
    function etapaEnCurso(items) {
        const actual = items.find((i) => i.estado === "actual");
        if (actual) return etapaDe(actual.leccion) ?? ULTIMA_ETAPA;
        return ULTIMA_ETAPA;
    }

    function etapasCompletas(etapas) {
        let n = 0;
        for (const etapa of etapas) {
            if (etapa.estado !== "completa") break;
            n++;
        }
        return n;
    }

    function renderEtapas(items, etapas) {
        if (!ETAPAS.length) {
            etapasRuta.classList.add("d-none");
            cabeceraEtapa.classList.add("d-none");
            return;
        }
        const iconos = { completa: "bi-check-circle-fill", "en-curso": "bi-play-circle-fill", bloqueada: "bi-lock-fill" };
        const textos = { completa: "completada", "en-curso": "en curso", bloqueada: "bloqueada" };
        const personales = items.filter((i) => i.leccion.personalizada);

        let html = etapas.map((e) => {
            const pct = e.total ? Math.round((e.hechas / e.total) * 100) : 0;
            return `
                <button type="button" class="etapa-tab ${e.estado}" role="tab" id="tab-etapa-${e.numero}"
                        aria-controls="panelEtapa" aria-selected="${etapaVista === e.numero}" tabindex="${etapaVista === e.numero ? 0 : -1}"
                        data-etapa="${e.numero}" aria-label="Etapa ${e.numero}, nivel ${e.nivel}: ${e.hechas} de ${e.total} lecciones${e.examenItem ? `, ${textoExamen(e)}` : ""}, ${textos[e.estado]}">
                    <span class="etapa-nombre"><i class="bi ${iconos[e.estado]}" aria-hidden="true"></i>Etapa ${e.numero} · ${escaparHTML(e.nivel)}</span>
                    <span class="etapa-conteo">${e.hechas}/${e.total} lecciones${e.examenItem ? ` · <i class="bi ${e.examenEstado === "completado" ? "bi-patch-check-fill text-success" : "bi-patch-question"}" aria-hidden="true"></i> examen` : ""}</span>
                    <span class="etapa-barra" aria-hidden="true"><span style="width:${pct}%"></span></span>
                </button>`;
        }).join("");

        if (personales.length) {
            const hechas = personales.filter((i) => i.estado === "completado").length;
            html += `
                <button type="button" class="etapa-tab ${hechas === personales.length ? "completa" : ""}" role="tab" id="tab-etapa-p"
                        aria-controls="panelEtapa" aria-selected="${etapaVista === "p"}" tabindex="${etapaVista === "p" ? 0 : -1}" data-etapa="p">
                    <span class="etapa-nombre"><i class="bi bi-stars" aria-hidden="true"></i>Mis lecciones</span>
                    <span class="etapa-conteo">${hechas}/${personales.length} lecciones</span>
                    <span class="etapa-barra" aria-hidden="true"><span style="width:${Math.round((hechas / personales.length) * 100)}%"></span></span>
                </button>`;
        }
        etapasRuta.innerHTML = html;
        panelEtapa.setAttribute("aria-labelledby", `tab-etapa-${etapaVista}`);
    }

    function renderCabeceraEtapa(etapas) {
        if (!ETAPAS.length) return;
        if (etapaVista === "p") {
            cabeceraEtapa.className = "cabecera-etapa mb-3";
            cabeceraEtapa.innerHTML = `
                <div class="d-flex gap-3 align-items-center">
                    <span class="nivel-etapa"><i class="bi bi-stars" aria-hidden="true"></i></span>
                    <div><p class="fw-bold mb-0">Mis lecciones personalizadas</p>
                    <p class="small texto-suave mb-0">Se desbloquean al terminar el curso base, una tras otra.</p></div>
                </div>`;
            return;
        }
        const e = etapas.find((x) => x.numero === etapaVista);
        if (!e) return;
        const pct = e.total ? Math.round((e.hechas / e.total) * 100) : 0;
        const estado = {
            completa: "¡Etapa completada!",
            "en-curso": "Etapa en curso",
            bloqueada: ETAPAS.some((x) => x.examen) ? "Se desbloquea al aprobar el examen de la etapa anterior" : "Se desbloquea al terminar la etapa anterior"
        }[e.estado];
        let examen = "";
        if (e.examenItem) {
            const r = e.examenResultado;
            const nota = r && r.total ? Math.round((Number(r.aciertosPrimerIntento) / Number(r.total)) * 100) : null;
            const detalle = {
                completado: `Aprobado${nota !== null ? ` con ${nota}%` : ""}.`,
                actual: `Pendiente: ${Number(e.examenItem.preguntas)} preguntas, apruebas con ${Number(e.examenItem.aprobar)}%.`
                    + (nota !== null ? ` Último intento: ${nota}%.` : ""),
                bloqueado: `Se presenta al terminar las lecciones ${e.desde} a ${e.hasta}.`
            }[e.examenEstado];
            examen = `<p class="small mb-1"><i class="bi bi-patch-check-fill me-1" style="color: var(--sh-naranja-texto, #C2410C);" aria-hidden="true"></i><strong>${escaparHTML(e.examenItem.titulo)} (obligatorio):</strong> ${escaparHTML(detalle)}</p>`;
        }
        // Etapa bloqueada: se puede saltar a ella aprobando el examen de la anterior
        const anterior = etapas.find((x) => x.numero === e.numero - 1);
        let salto = "";
        if (e.estado === "bloqueada" && AREA.ejercicios && anterior && anterior.examen) {
            salto = `
                <div class="salto-etapa mt-3">
                    <p class="small mb-2"><i class="bi bi-lightning-charge-fill me-1" aria-hidden="true"></i>
                        <strong>¿Ya dominas el nivel ${escaparHTML(anterior.nivel)}?</strong> Presenta el examen de la Etapa ${anterior.numero} y apruébalo con
                        ${Number(anterior.examen.aprobarSalto)}%: las lecciones que te saltes se marcan como completadas.</p>
                    <a class="btn btn-shiftly btn-sm" href="${escaparHTML(urlSalto(anterior))}">
                        <i class="bi bi-skip-forward-fill me-1" aria-hidden="true"></i> Saltar a la Etapa ${e.numero} con un examen
                    </a>
                </div>`;
        }
        cabeceraEtapa.className = `cabecera-etapa mb-3 ${e.estado}`;
        cabeceraEtapa.innerHTML = `
            <div class="d-flex gap-3 align-items-start">
                <span class="nivel-etapa" aria-hidden="true">${escaparHTML(e.nivel)}</span>
                <div class="flex-grow-1 min-w-0">
                    <p class="fw-bold mb-0">Etapa ${e.numero} · Nivel ${escaparHTML(e.nivel)}
                        <span class="small texto-suave fw-semibold">· Lecciones ${e.desde} a ${e.hasta}</span></p>
                    <p class="small mb-1"><strong>Qué practicas:</strong> ${escaparHTML(e.practica)}</p>
                    <p class="small texto-suave mb-2"><strong>Textos de referencia:</strong> ${escaparHTML(e.textoFuente)}</p>
                    ${examen}
                    <div class="progress" style="height: 7px;" role="progressbar" aria-label="Progreso de la etapa ${e.numero}"
                         aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}">
                        <div class="progress-bar" style="width: ${pct}%; background-color: ${e.estado === "completa" ? "var(--sh-verde)" : "var(--sh-naranja)"};"></div>
                    </div>
                    <p class="small fw-semibold mb-0 mt-1">${e.hechas} de ${e.total} lecciones · ${estado}</p>
                    ${salto}
                </div>
            </div>`;
    }

    function renderSiguienteEtapa(etapas) {
        const indice = etapas.findIndex((x) => x.numero === etapaVista);
        const siguiente = indice >= 0 ? etapas[indice + 1] : null;
        siguienteEtapaEl.classList.toggle("d-none", !siguiente);
        if (!siguiente) return;
        const actual = etapas[indice];
        const texto = actual.estado === "completa"
            ? "Ya está desbloqueada"
            : actual.examenItem
                ? `Se desbloquea al aprobar el ${actual.examenItem.titulo}`
                : `Se desbloquea al completar la Lección ${actual.hasta}`;
        siguienteEtapaEl.innerHTML = `
            <button type="button" class="btn btn-claro" data-ver-etapa="${siguiente.numero}">
                Siguiente: Etapa ${siguiente.numero} · ${escaparHTML(siguiente.nivel)} <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
            </button>
            <p class="small texto-suave mb-0 mt-1">${texto} · lecciones ${siguiente.desde} a ${siguiente.hasta}</p>
            ${actual.estado !== "completa" && actual.examen && AREA.ejercicios ? `
            <a class="small fw-bold d-inline-block mt-1 enlace-salto" href="${escaparHTML(urlSalto(actual))}">
                <i class="bi bi-skip-forward-fill me-1" aria-hidden="true"></i>¿Ya dominas el nivel ${escaparHTML(actual.nivel)}? Salta con un examen (${Number(actual.examen.aprobarSalto)}%)
            </a>` : ""}`;
    }

    function verEtapa(valor, enfocar = false) {
        etapaVista = valor === "p" ? "p" : Number(valor);
        render();
        if (enfocar) {
            const tab = document.getElementById(`tab-etapa-${etapaVista}`);
            if (tab) tab.focus();
        }
    }

    // Aviso al completar una etapa (en la ruta o desde /ejercicios)
    function anunciarEtapas(etapas, forzar = false) {
        if (!ETAPAS.length) return;
        const completas = etapasCompletas(etapas);
        let vistas = {};
        try { vistas = JSON.parse(localStorage.getItem(CLAVE_ETAPAS) || "{}") || {}; } catch (e) { vistas = {}; }
        const antes = vistas[usuario.id];
        vistas[usuario.id] = completas;
        try { localStorage.setItem(CLAVE_ETAPAS, JSON.stringify(vistas)); } catch (e) { /* almacenamiento bloqueado */ }
        if (!forzar && (antes === undefined || completas <= antes)) return;
        if (completas <= (antes || 0)) return;

        const ultima = etapas[completas - 1];
        const siguiente = etapas[completas];
        const primera = etapas[antes || 0];
        const logradas = completas - (antes || 0) > 1 ? `¡Etapas ${primera.nivel} a ${ultima.nivel} completadas!` : `¡Etapa ${ultima.nivel} completada!`;
        mostrarToast(siguiente
            ? `${logradas} Se desbloquearon las lecciones de la Etapa ${siguiente.numero} (${siguiente.nivel}).`
            : `${logradas} Conquistaste las ${LECCIONES_BASE.length} lecciones de ${AREA.nombre}.`, "xp");
        if (siguiente && etapaVista === ultima.numero) etapaVista = siguiente.numero;
    }

    function renderArbol(items) {
        const ancho = Math.max(Math.min(arbol.clientWidth || 320, 440), 280);
        let html = "";
        // Solo se dibujan las lecciones de la etapa elegida
        const visibles = ETAPAS.length ? items.filter((i) => etapaDe(i.leccion) === etapaVista) : items;

        visibles.forEach((item, i) => {
            const x = Math.round(PATRON_X[i % PATRON_X.length] * ancho);
            if (i > 0) {
                const xAnterior = Math.round(PATRON_X[(i - 1) % PATRON_X.length] * ancho);
                html += `<svg class="conector c-${item.estado}" width="${ancho}" height="${ALTO_CONECTOR}"
                              viewBox="0 0 ${ancho} ${ALTO_CONECTOR}" aria-hidden="true">
                            ${dibujarConector(xAnterior, x, i)}
                         </svg>`;
            }
            html += dibujarNodo(item, x, ancho);
        });

        arbol.innerHTML = html || '<p class="text-center small texto-suave my-4">No hay lecciones en esta etapa.</p>';
        recienCompletada = null;
    }

    function renderResumen(items, resumen) {
        statXP.textContent = `${resumen.xp} XP`;
        statLecciones.textContent = `${resumen.completadas}/${resumen.total}`;
        statNivel.textContent = resumen.nivel;
        if (ETAPAS.length) {
            const etapas = resumenEtapas(items);
            const baseCompleta = etapas.every((e) => e.estado === "completa");
            const enCurso = etapas.find((e) => e.estado !== "completa");
            statNivel.textContent = baseCompleta ? `${etapas[etapas.length - 1].nivel} · Dominado` : `${enCurso.nivel} · Etapa ${enCurso.numero}`;
            metaFinal.classList.toggle("d-none", etapaVista !== ULTIMA_ETAPA);
            metaFinal.classList.toggle("lograda", baseCompleta);
            metaFinalTitulo.textContent = baseCompleta ? `¡Meta lograda: dominaste ${AREA.nombre}!` : `Meta: dominar ${AREA.nombre}`;
            const totalBase = LECCIONES_BASE.length;
            const conExamenes = ETAPAS.some((e) => e.examen);
            metaFinalTexto.textContent = baseCompleta
                ? `Completaste las ${totalBase} lecciones${conExamenes ? " y los exámenes" : ""} de las ${etapas.length} etapas. Repite el diagnóstico para medir tu avance.`
                : `Completa las ${totalBase} lecciones${conExamenes ? " y aprueba el examen final" : ""} para conquistarla.`;
        }
        barraProgreso.style.width = `${resumen.porcentaje}%`;
        barraProgreso.setAttribute("aria-valuenow", resumen.porcentaje);
        textoPorcentaje.textContent = `${resumen.porcentaje}% · ${resumen.xp} de ${resumen.xpTotal} XP`;

        if (!ETAPAS.length) metaFinal.classList.toggle("lograda", resumen.porcentaje === 100);

        // Repaso de errores guardados por /ejercicios
        const errores = Array.isArray(progreso.errores) ? progreso.errores.length : 0;
        enlaceRepasarErrores.classList.toggle("d-none", !AREA.ejercicios || errores === 0);
        contadorErrores.textContent = errores;
        enlaceRepasarErrores.href = `${URL_EJERCICIOS}?carrera=${encodeURIComponent(AREA.slug)}&repaso=1`;

        const actual = items.find((i) => i.estado === "actual");
        if (actual) {
            siguienteTitulo.textContent = actual.leccion.titulo;
            siguienteDescripcion.textContent = actual.leccion.descripcion || "Lección personalizada de tu ruta.";
            btnSiguiente.dataset.id = actual.leccion.id;
            btnSiguiente.disabled = false;
            btnSiguiente.innerHTML = actual.leccion.examen
                ? '<i class="bi bi-patch-check-fill me-1"></i> Ver examen'
                : '<i class="bi bi-play-fill me-1"></i> Abrir lección';
            enlacePracticarSiguiente.href = urlEjercicios(actual.leccion);
        } else {
            enlacePracticarSiguiente.href = urlEjercicios(items.length ? items[items.length - 1].leccion : null);
            siguienteTitulo.textContent = "¡Ruta completada!";
            siguienteDescripcion.textContent = `Dominaste todas las lecciones de ${AREA.nombre}. Agrega una lección personalizada para seguir sumando XP.`;
            btnSiguiente.dataset.id = "";
            btnSiguiente.disabled = true;
            btnSiguiente.innerHTML = '<i class="bi bi-trophy-fill me-1"></i> Completada';
        }
    }

    function renderPersonalizadas(items) {
        const personales = items.filter((i) => i.leccion.personalizada);
        contadorPersonal.textContent = personales.length;

        if (!personales.length) {
            listaPersonal.innerHTML = `
                <div class="alert alert-light border rounded-4 small mb-0">
                    <i class="bi bi-lightbulb me-1"></i>
                    Aún no tienes lecciones personalizadas. Crea una meta propia y aparecerá al final del árbol.
                </div>`;
            return;
        }

        listaPersonal.innerHTML = personales.map(({ leccion, estado }) => `
            <div class="item-personal">
                <div class="min-w-0">
                    <div class="titulo-item">${escaparHTML(leccion.titulo)}</div>
                    <span class="badge-estado ${estado}">${textoEstado(estado)}</span>
                    <span class="small texto-suave ms-1">+${Number(leccion.xp)} XP</span>
                </div>
                <div class="d-flex gap-2 flex-shrink-0">
                    <button type="button" class="btn btn-claro btn-icono" data-accion="editar" data-id="${escaparHTML(leccion.id)}" title="Editar lección">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button type="button" class="btn btn-claro btn-icono text-danger" data-accion="eliminar" data-id="${escaparHTML(leccion.id)}" title="Eliminar lección">
                        <i class="bi bi-trash3"></i>
                    </button>
                </div>
            </div>`).join("");
    }

    function render() {
        const items = calcularEstados();
        const etapas = resumenEtapas(items);
        const hayPersonales = items.some((i) => i.leccion.personalizada);
        if (etapaVista === null || (etapaVista === "p" && !hayPersonales)) etapaVista = etapaEnCurso(items);
        if (ETAPAS.length && etapaVista === null) etapaVista = ETAPAS[0].numero;
        renderEtapas(items, etapas);
        renderCabeceraEtapa(etapas);
        renderSiguienteEtapa(etapas);
        renderArbol(items);
        renderResumen(items, calcularResumen(items));
        renderPersonalizadas(items);
    }

    function buscarItem(id) {
        return calcularEstados().find((i) => String(i.leccion.id) === String(id));
    }

    // ==========================================================
    // 6. UPDATE: detalle y completar lección
    // ==========================================================
    let idEnModal = null;

    function abrirLeccion(id) {
        const item = buscarItem(id);
        if (!item) return;

        // Las personalizadas bloqueadas sí se abren: así se pueden editar o eliminar
        if (item.estado === "bloqueado" && !item.leccion.personalizada) {
            const actual = calcularEstados().find((i) => i.estado === "actual");
            mostrarToast(`Lección bloqueada. Completa primero «${actual ? actual.leccion.titulo : "la lección anterior"}».`, "warning");
            return;
        }

        const { leccion, estado } = item;
        idEnModal = leccion.id;
        if (ETAPAS.length && etapaDe(leccion) !== etapaVista) verEtapa(etapaDe(leccion));

        detalleTitulo.textContent = leccion.titulo;
        detalleIcono.className = `bi ${leccion.examen ? "bi-patch-check-fill" : (ICONOS.includes(leccion.icono) ? leccion.icono : AREA.icono)}`;
        detalleForma.innerHTML = `<i class="bi bi-bounding-box-circles"></i> ${escaparHTML(formaDe(leccion).nombre)}`;
        detalleForma.classList.toggle("d-none", Boolean(leccion.examen));
        detalleEstado.className = `badge-estado ${estado}`;
        detalleEstado.textContent = textoEstado(estado);
        detalleXP.textContent = `+${Number(leccion.xp)} XP`;
        detalleNivel.classList.toggle("d-none", !leccion.nivel);
        detalleNivel.textContent = leccion.nivel ? `Nivel ${leccion.nivel} · MCER orientativo` : "";
        detalleDescripcion.textContent = leccion.descripcion || "Lección personalizada sin descripción.";
        detalleTituloVocab.innerHTML = leccion.examen
            ? '<i class="bi bi-journal-check me-1" style="color: var(--sh-naranja);"></i>Lecciones que evalúa'
            : '<i class="bi bi-translate me-1" style="color: var(--sh-naranja);"></i>Términos clave';
        // Única forma de avanzar: resolver la lección (o el examen) en /ejercicios
        enlaceEjerciciosDetalle.innerHTML = leccion.examen
            ? `<i class="bi bi-patch-check-fill me-1"></i> ${estado === "completado" ? "Repetir examen" : "Presentar examen"}`
            : estado === "completado"
                ? '<i class="bi bi-arrow-repeat me-1"></i> Repasar lección'
                : '<i class="bi bi-play-fill me-1"></i> Empezar lección';
        const bloqueada = estado === "bloqueado";
        detalleAviso.innerHTML = bloqueada
            ? '<i class="bi bi-lock-fill me-1"></i> Tus lecciones personalizadas se desbloquean al terminar el curso base, una tras otra. Mientras tanto puedes editarla o eliminarla.'
            : leccion.examen
                ? '<i class="bi bi-check-circle-fill me-1"></i> Ya aprobaste este examen. Puedes repetirlo para practicar.'
                : '<i class="bi bi-check-circle-fill me-1"></i> Ya completaste esta lección. Puedes repasarla en Ejercicios.';

        const vocab = Array.isArray(leccion.vocab) ? leccion.vocab : [];
        if (leccion.examen) {
            detalleVocab.innerHTML = LECCIONES_BASE.slice(leccion.desde - 1, leccion.hasta).map((l, i) => `
                <div class="vocab-item"><div>
                    <div class="en">${leccion.desde + i}. ${escaparHTML(l.titulo)}</div>
                </div></div>`).join("");
        } else detalleVocab.innerHTML = vocab.length
            ? vocab.map((v) => `
                <div class="vocab-item">
                    <div>
                        <div class="en">${escaparHTML(v.en)}</div>
                        <div class="es">${escaparHTML(v.es)}</div>
                    </div>
                    <button type="button" class="btn btn-claro btn-icono" data-hablar="${escaparHTML(v.en)}" title="Escuchar pronunciación">
                        <i class="bi bi-volume-up-fill"></i>
                    </button>
                </div>`).join("")
            : '<p class="small texto-suave mb-0">Esta lección no tiene términos clave registrados.</p>';

        enlaceEjerciciosDetalle.href = urlEjercicios(leccion);

        const completada = estado === "completado";
        detalleAviso.classList.toggle("d-none", !completada && !bloqueada);
        enlaceEjerciciosDetalle.classList.toggle("d-none", bloqueada);
        btnEditarDetalle.classList.toggle("d-none", !leccion.personalizada);
        btnEliminarDetalle.classList.toggle("d-none", !leccion.personalizada);

        modalLeccion.show();
    }

    // ==========================================================
    // 7. CREATE / UPDATE: lecciones personalizadas
    // ==========================================================
    function llenarSelects() {
        selectForma.innerHTML = Object.entries(FORMAS)
            .map(([clave, forma]) => `<option value="${clave}">${escaparHTML(forma.nombre)}</option>`)
            .join("");
        selectIcono.innerHTML = ICONOS
            .map((icono) => `<option value="${icono}">${icono.replace("bi-", "").replace(/-/g, " ")}</option>`)
            .join("");
    }

    function limpiarValidacion() {
        [inputTitulo, inputDescripcion, inputVocab].forEach((campo) => campo.classList.remove("is-invalid", "is-valid"));
    }

    function abrirFormulario(leccion = null) {
        formLeccion.reset();
        limpiarValidacion();
        inputId.value = leccion ? leccion.id : "";
        formTituloModal.textContent = leccion ? "Editar lección personalizada" : "Nueva lección personalizada";
        btnGuardarLeccion.innerHTML = leccion
            ? '<i class="bi bi-save me-1"></i> Guardar cambios'
            : '<i class="bi bi-plus-circle me-1"></i> Agregar al árbol';

        if (leccion) {
            inputTitulo.value = leccion.titulo;
            inputDescripcion.value = leccion.descripcion || "";
            inputVocab.value = (leccion.vocab || []).map((v) => `${v.en} = ${v.es}`).join("\n");
            selectXP.value = String(leccion.xp);
            selectForma.value = FORMAS[leccion.forma] ? leccion.forma : Object.keys(FORMAS)[0];
            selectIcono.value = ICONOS.includes(leccion.icono) ? leccion.icono : ICONOS[0];
        }
        actualizarVistaPreviaIcono();
        modalForm.show();
    }

    function actualizarVistaPreviaIcono() {
        vistaPreviaIcono.className = `bi ${selectIcono.value || AREA.icono}`;
    }

    function convertirVocab(texto) {
        const lineas = texto.split("\n").map((l) => l.trim()).filter(Boolean);
        const vocab = [];
        for (const linea of lineas) {
            const partes = linea.split("=");
            if (partes.length !== 2 || !partes[0].trim() || !partes[1].trim()) return null;
            vocab.push({ en: partes[0].trim().slice(0, 60), es: partes[1].trim().slice(0, 60) });
        }
        return vocab.slice(0, 8);
    }

    function validarCampo(campo, esValido) {
        campo.classList.toggle("is-invalid", !esValido);
        campo.classList.toggle("is-valid", esValido);
        return esValido;
    }

    let guardandoLeccion = false;

    async function guardarLeccion(evento) {
        evento.preventDefault();
        if (guardandoLeccion) return;

        const titulo = inputTitulo.value.trim();
        const descripcion = inputDescripcion.value.trim();
        const vocab = convertirVocab(inputVocab.value);

        const tituloValido = validarCampo(inputTitulo, titulo.length >= 3 && titulo.length <= 60);
        const descripcionValida = validarCampo(inputDescripcion, descripcion.length <= 240);
        const vocabValido = validarCampo(inputVocab, vocab !== null);
        if (!tituloValido || !descripcionValida || !vocabValido) return;

        const datos = {
            titulo,
            descripcion,
            vocab,
            xp: Number(selectXP.value) || 10,
            forma: FORMAS[selectForma.value] ? selectForma.value : Object.keys(FORMAS)[0],
            icono: ICONOS.includes(selectIcono.value) ? selectIcono.value : ICONOS[0]
        };

        const idEditar = inputId.value;
        const textoBoton = btnGuardarLeccion.innerHTML;
        guardandoLeccion = true;
        btnGuardarLeccion.disabled = true;
        btnGuardarLeccion.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span> Guardando...';

        try {
            if (!window.ShiftlyServidor) throw new Error("Inicia sesión para guardar tus lecciones.");

            if (idEditar) {
                // UPDATE: PUT /lecciones-personalizadas/{id}
                const guardada = await window.ShiftlyServidor.actualizarLeccion(idEditar, datos);
                progreso.personalizadas = progreso.personalizadas.map((l) => (l.id === idEditar ? guardada : l));
                mostrarToast("Lección personalizada actualizada.", "success");
            } else {
                // CREATE: POST /lecciones-personalizadas
                const creada = await window.ShiftlyServidor.crearLeccion(AREA.slug, datos);
                progreso.personalizadas.push(creada);
                if (ETAPAS.length) etapaVista = "p";
                mostrarToast(ETAPAS.length ? "Lección agregada en «Mis lecciones»." : "Lección agregada al final de tu árbol.", "success");
            }

            guardarProgreso();
            modalForm.hide();
            render();
        } catch (error) {
            mostrarToast(error.message || "No se pudo guardar la lección. Inténtalo de nuevo.", "warning");
        } finally {
            guardandoLeccion = false;
            btnGuardarLeccion.disabled = false;
            btnGuardarLeccion.innerHTML = textoBoton;
        }
    }

    function editarPersonalizada(id) {
        const leccion = progreso.personalizadas.find((l) => l.id === id);
        if (leccion) abrirFormulario(leccion);
    }

    // ==========================================================
    // 8. DELETE: eliminar lección / reiniciar ruta
    // ==========================================================
    let accionPendiente = null;

    function pedirConfirmacion({ titulo, mensaje, textoBoton, conOpcion = false, accion }) {
        confirmarTitulo.textContent = titulo;
        confirmarMensaje.textContent = mensaje;
        btnConfirmar.innerHTML = textoBoton;
        confirmarOpcion.classList.toggle("d-none", !conOpcion);
        chkBorrarPersonalizadas.checked = false;
        accionPendiente = accion;
        modalConfirmar.show();
    }

    function eliminarPersonalizada(id) {
        const leccion = progreso.personalizadas.find((l) => l.id === id);
        if (!leccion) return;

        pedirConfirmacion({
            titulo: "Eliminar lección",
            mensaje: `¿Seguro que deseas eliminar «${leccion.titulo}»? Se descontará su XP si ya estaba completada.`,
            textoBoton: '<i class="bi bi-trash3 me-1"></i> Eliminar',
            accion: async () => {
                try {
                    // DELETE: DELETE /lecciones-personalizadas/{id}
                    if (window.ShiftlyServidor) await window.ShiftlyServidor.eliminarLeccion(id);
                } catch (error) {
                    mostrarToast(error.message || "No se pudo eliminar la lección. Inténtalo de nuevo.", "warning");
                    return;
                }
                progreso.personalizadas = progreso.personalizadas.filter((l) => l.id !== id);
                progreso.completadas = progreso.completadas.filter((c) => c !== id);
                guardarProgreso();
                render();
                mostrarToast("Lección personalizada eliminada.", "danger");
            }
        });
    }

    function reiniciarRuta() {
        pedirConfirmacion({
            titulo: "Reiniciar progreso de ruta",
            mensaje: `Se borrarán tus lecciones completadas y el XP de ${AREA.nombre}. Esta acción no se puede deshacer.`,
            textoBoton: '<i class="bi bi-arrow-counterclockwise me-1"></i> Reiniciar',
            conOpcion: true,
            accion: async () => {
                const borrarPersonalizadas = chkBorrarPersonalizadas.checked;
                if (borrarPersonalizadas && window.ShiftlyServidor) {
                    try {
                        for (const leccion of progreso.personalizadas) {
                            await window.ShiftlyServidor.eliminarLeccion(leccion.id);
                        }
                    } catch (error) {
                        mostrarToast(error.message || "No se pudieron eliminar tus lecciones. Inténtalo de nuevo.", "warning");
                        return;
                    }
                }
                progreso = {
                    ...estadoInicial(),
                    personalizadas: borrarPersonalizadas ? [] : progreso.personalizadas
                };
                etapaVista = null;
                guardarProgreso();
                anunciarEtapas([]);
                render();
                mostrarToast("Ruta reiniciada. ¡A empezar de nuevo!", "info");
            }
        });
    }

    // ==========================================================
    // 9. EVENTOS
    // ==========================================================
    arbol.addEventListener("click", (evento) => {
        const nodo = evento.target.closest(".nodo");
        if (nodo) abrirLeccion(nodo.dataset.id);
    });

    etapasRuta.addEventListener("click", (evento) => {
        const tab = evento.target.closest("[data-etapa]");
        if (tab) verEtapa(tab.dataset.etapa, true);
    });

    // Flechas, Inicio y Fin para moverse entre etapas (patrón de pestañas accesible)
    etapasRuta.addEventListener("keydown", (evento) => {
        const tabs = [...etapasRuta.querySelectorAll("[data-etapa]")];
        const indice = tabs.indexOf(document.activeElement);
        if (indice < 0) return;
        const destino = { ArrowRight: indice + 1, ArrowLeft: indice - 1, Home: 0, End: tabs.length - 1 }[evento.key];
        if (destino === undefined) return;
        evento.preventDefault();
        const tab = tabs[(destino + tabs.length) % tabs.length];
        verEtapa(tab.dataset.etapa, true);
    });

    siguienteEtapaEl.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-ver-etapa]");
        if (boton) verEtapa(boton.dataset.verEtapa);
    });

    btnSiguiente.addEventListener("click", () => {
        if (btnSiguiente.dataset.id) abrirLeccion(btnSiguiente.dataset.id);
    });


    btnEditarDetalle.addEventListener("click", () => {
        const id = idEnModal;
        cambiarModal(modalLeccion, () => editarPersonalizada(id));
    });

    btnEliminarDetalle.addEventListener("click", () => {
        const id = idEnModal;
        cambiarModal(modalLeccion, () => eliminarPersonalizada(id));
    });

    detalleVocab.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-hablar]");
        if (boton) hablar(boton.dataset.hablar);
    });

    listaPersonal.addEventListener("click", (evento) => {
        const boton = evento.target.closest("[data-accion]");
        if (!boton) return;
        if (boton.dataset.accion === "editar") editarPersonalizada(boton.dataset.id);
        if (boton.dataset.accion === "eliminar") eliminarPersonalizada(boton.dataset.id);
    });

    document.querySelectorAll('[data-accion="agregar-leccion"]').forEach((boton) =>
        boton.addEventListener("click", () => abrirFormulario())
    );

    document.querySelectorAll('[data-accion="reiniciar-ruta"]').forEach((boton) =>
        boton.addEventListener("click", reiniciarRuta)
    );

    btnConfirmar.addEventListener("click", () => {
        const accion = accionPendiente;
        accionPendiente = null;
        modalConfirmar.hide();
        if (typeof accion === "function") accion();
    });

    formLeccion.addEventListener("submit", guardarLeccion);
    inputTitulo.addEventListener("input", () => inputTitulo.classList.remove("is-invalid"));
    inputVocab.addEventListener("input", () => inputVocab.classList.remove("is-invalid"));
    selectIcono.addEventListener("change", actualizarVistaPreviaIcono);

    // Redibuja el serpenteo al cambiar el tamaño de pantalla
    let temporizadorResize = null;
    window.addEventListener("resize", () => {
        clearTimeout(temporizadorResize);
        temporizadorResize = setTimeout(render, 150);
    });

    // Sincroniza si el progreso cambia en otra pestaña
    window.addEventListener("storage", (evento) => {
        if (evento.key === SESSION_KEY) {
            window.location.reload();
        } else if (evento.key === STORAGE_KEY) {
            progreso = leerProgreso();
            render();
        }
    });

    // ==========================================================
    // 10. INICIO
    // ==========================================================
    nombreUsuario.textContent = usuario.nombre;
    llenarSelects();
    render();
    // Etapas terminadas desde /ejercicios o con el diagnóstico desde la última visita
    anunciarEtapas(resumenEtapas(calcularEstados()));
    render();
});
