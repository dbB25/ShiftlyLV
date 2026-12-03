/* ==========================================================
   SHIFTLY · RUTA DE SISTEMAS Y TI
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_sistemas" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_sistemas";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "sistemas",
        "nombre": "Sistemas y TI",
        "icono": "bi-cpu",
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
                    "id": "sistemas-examen-1",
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
                    "id": "sistemas-examen-2",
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
                    "id": "sistemas-examen-3",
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
                    "id": "sistemas-examen-4",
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
                    "id": "sistemas-examen-5",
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
        "inicio": {
            "nombre": "Óvalo de inicio / fin",
            "els": "<rect x=\"4\" y=\"12\" width=\"112\" height=\"60\" rx=\"30\"/>",
            "det": "<rect x=\"22\" y=\"19\" width=\"76\" height=\"7\" rx=\"3.5\"/>",
            "cx": 60,
            "cy": 43
        },
        "proceso": {
            "nombre": "Rectángulo de proceso",
            "els": "<rect x=\"8\" y=\"12\" width=\"104\" height=\"62\" rx=\"8\"/>",
            "det": "<line class=\"trazo\" x1=\"22\" y1=\"14\" x2=\"22\" y2=\"72\"/><line class=\"trazo\" x1=\"98\" y1=\"14\" x2=\"98\" y2=\"72\"/>",
            "cx": 60,
            "cy": 44
        },
        "decision": {
            "nombre": "Rombo de decisión (if / else)",
            "els": "<polygon points=\"60,2 118,42 60,82 2,42\"/>",
            "det": "<text class=\"txt\" x=\"20\" y=\"46\">T</text><text class=\"txt\" x=\"100\" y=\"46\">F</text>",
            "cx": 60,
            "cy": 42
        },
        "io": {
            "nombre": "Paralelogramo de entrada / salida",
            "els": "<polygon points=\"28,12 118,12 92,74 2,74\"/>",
            "det": "<polygon points=\"31,18 109,18 106,25 28,25\"/>",
            "cx": 60,
            "cy": 45
        }
    };

    const ICONOS = ["bi-terminal", "bi-cpu", "bi-code-slash", "bi-diagram-3", "bi-git", "bi-bug", "bi-database", "bi-cloud-upload", "bi-pc-display", "bi-window", "bi-globe", "bi-folder", "bi-key", "bi-download", "bi-123", "bi-calendar-check", "bi-headset", "bi-filetype-html", "bi-palette", "bi-terminal-fill", "bi-envelope", "bi-cloud-check", "bi-exclamation-triangle", "bi-arrow-repeat", "bi-braces", "bi-signpost-split", "bi-clock-history", "bi-cursor", "bi-ui-checks", "bi-hdd-network", "bi-plug", "bi-check2-square", "bi-shield-lock", "bi-journal-text", "bi-book", "bi-fire", "bi-speedometer2", "bi-chat-left-text", "bi-list-check", "bi-universal-access", "bi-table", "bi-boxes", "bi-cloud", "bi-gear-wide-connected", "bi-shield-exclamation", "bi-incognito", "bi-robot", "bi-briefcase", "bi-easel", "bi-person-badge", "bi-rocket-takeoff"];

    const LECCIONES_BASE = [
        {
            "id": "sistemas-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Hello, World: tu equipo de TI",
            "icono": "bi-terminal",
            "descripcion": "Preséntate en un equipo de desarrollo y conoce los roles más comunes.",
            "vocab": [
                {
                    "en": "developer",
                    "es": "desarrollador(a)"
                },
                {
                    "en": "team lead",
                    "es": "líder de equipo"
                },
                {
                    "en": "tester",
                    "es": "probador(a) de software"
                },
                {
                    "en": "designer",
                    "es": "diseñador(a)"
                }
            ],
            "forma": "inicio",
            "xp": 10
        },
        {
            "id": "sistemas-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "La computadora y sus partes",
            "icono": "bi-pc-display",
            "descripcion": "Nombra las partes de una computadora y describe tu equipo de trabajo.",
            "vocab": [
                {
                    "en": "screen",
                    "es": "pantalla"
                },
                {
                    "en": "keyboard",
                    "es": "teclado"
                },
                {
                    "en": "mouse",
                    "es": "ratón"
                },
                {
                    "en": "laptop",
                    "es": "computadora portátil"
                }
            ],
            "forma": "proceso",
            "xp": 10
        },
        {
            "id": "sistemas-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Software y aplicaciones",
            "icono": "bi-window",
            "descripcion": "Distingue programas, aplicaciones y sistemas operativos.",
            "vocab": [
                {
                    "en": "app",
                    "es": "aplicación"
                },
                {
                    "en": "browser",
                    "es": "navegador"
                },
                {
                    "en": "operating system",
                    "es": "sistema operativo"
                },
                {
                    "en": "update",
                    "es": "actualización"
                }
            ],
            "forma": "io",
            "xp": 10
        },
        {
            "id": "sistemas-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Internet y redes básicas",
            "icono": "bi-globe",
            "descripcion": "Habla de conexión, sitios web y redes con frases simples.",
            "vocab": [
                {
                    "en": "website",
                    "es": "sitio web"
                },
                {
                    "en": "network",
                    "es": "red"
                },
                {
                    "en": "Wi-Fi",
                    "es": "wifi"
                },
                {
                    "en": "link",
                    "es": "enlace"
                }
            ],
            "forma": "decision",
            "xp": 10
        },
        {
            "id": "sistemas-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Archivos y carpetas",
            "icono": "bi-folder",
            "descripcion": "Organiza tu escritorio: crear, guardar y abrir archivos.",
            "vocab": [
                {
                    "en": "file",
                    "es": "archivo"
                },
                {
                    "en": "folder",
                    "es": "carpeta"
                },
                {
                    "en": "save",
                    "es": "guardar"
                },
                {
                    "en": "delete",
                    "es": "eliminar"
                }
            ],
            "forma": "proceso",
            "xp": 10
        },
        {
            "id": "sistemas-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Cuentas y contraseñas",
            "icono": "bi-key",
            "descripcion": "Inicia sesión, crea un usuario y protege tu contraseña.",
            "vocab": [
                {
                    "en": "password",
                    "es": "contraseña"
                },
                {
                    "en": "username",
                    "es": "nombre de usuario"
                },
                {
                    "en": "log in",
                    "es": "iniciar sesión"
                },
                {
                    "en": "account",
                    "es": "cuenta"
                }
            ],
            "forma": "io",
            "xp": 10
        },
        {
            "id": "sistemas-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Entrada y salida de datos",
            "icono": "bi-cloud-upload",
            "descripcion": "Describe en inglés qué datos recibe un programa y qué devuelve.",
            "vocab": [
                {
                    "en": "input",
                    "es": "entrada"
                },
                {
                    "en": "output",
                    "es": "salida"
                },
                {
                    "en": "user prompt",
                    "es": "solicitud al usuario"
                },
                {
                    "en": "result",
                    "es": "resultado"
                }
            ],
            "forma": "inicio",
            "xp": 15
        },
        {
            "id": "sistemas-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Instalar un programa paso a paso",
            "icono": "bi-download",
            "descripcion": "Sigue y da instrucciones de instalación en orden.",
            "vocab": [
                {
                    "en": "download",
                    "es": "descargar"
                },
                {
                    "en": "install",
                    "es": "instalar"
                },
                {
                    "en": "restart",
                    "es": "reiniciar"
                },
                {
                    "en": "settings",
                    "es": "configuración"
                }
            ],
            "forma": "proceso",
            "xp": 15
        },
        {
            "id": "sistemas-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Variables y funciones",
            "icono": "bi-code-slash",
            "descripcion": "Explica tu código: nombra variables, funciones y valores de retorno.",
            "vocab": [
                {
                    "en": "variable",
                    "es": "variable"
                },
                {
                    "en": "function",
                    "es": "función"
                },
                {
                    "en": "return value",
                    "es": "valor de retorno"
                },
                {
                    "en": "parameter",
                    "es": "parámetro"
                }
            ],
            "forma": "io",
            "xp": 15
        },
        {
            "id": "sistemas-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Tipos de datos",
            "icono": "bi-123",
            "descripcion": "Diferencia textos, números, listas y valores verdadero / falso.",
            "vocab": [
                {
                    "en": "string",
                    "es": "cadena de texto"
                },
                {
                    "en": "integer",
                    "es": "número entero"
                },
                {
                    "en": "boolean",
                    "es": "booleano"
                },
                {
                    "en": "list",
                    "es": "lista"
                }
            ],
            "forma": "decision",
            "xp": 15
        },
        {
            "id": "sistemas-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Tu rutina como desarrollador",
            "icono": "bi-calendar-check",
            "descripcion": "Describe tu día de trabajo con el presente simple.",
            "vocab": [
                {
                    "en": "daily meeting",
                    "es": "reunión diaria"
                },
                {
                    "en": "task",
                    "es": "tarea"
                },
                {
                    "en": "deadline",
                    "es": "fecha límite"
                },
                {
                    "en": "break",
                    "es": "descanso"
                }
            ],
            "forma": "proceso",
            "xp": 15
        },
        {
            "id": "sistemas-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Soporte técnico básico",
            "icono": "bi-headset",
            "descripcion": "Pide y da ayuda técnica con frases cortas y claras.",
            "vocab": [
                {
                    "en": "help desk",
                    "es": "mesa de ayuda"
                },
                {
                    "en": "ticket",
                    "es": "ticket"
                },
                {
                    "en": "issue",
                    "es": "problema"
                },
                {
                    "en": "screenshot",
                    "es": "captura de pantalla"
                }
            ],
            "forma": "io",
            "xp": 15
        },
        {
            "id": "sistemas-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "HTML: la estructura de una página",
            "icono": "bi-filetype-html",
            "descripcion": "Nombra las etiquetas básicas de una página web.",
            "vocab": [
                {
                    "en": "tag",
                    "es": "etiqueta"
                },
                {
                    "en": "heading",
                    "es": "encabezado"
                },
                {
                    "en": "paragraph",
                    "es": "párrafo"
                },
                {
                    "en": "image",
                    "es": "imagen"
                }
            ],
            "forma": "decision",
            "xp": 15
        },
        {
            "id": "sistemas-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "CSS: colores y estilos",
            "icono": "bi-palette",
            "descripcion": "Describe el aspecto de una página: colores, tamaños y tipos de letra.",
            "vocab": [
                {
                    "en": "style",
                    "es": "estilo"
                },
                {
                    "en": "color",
                    "es": "color"
                },
                {
                    "en": "font",
                    "es": "tipo de letra"
                },
                {
                    "en": "margin",
                    "es": "margen"
                }
            ],
            "forma": "proceso",
            "xp": 15
        },
        {
            "id": "sistemas-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "La terminal: comandos básicos",
            "icono": "bi-terminal-fill",
            "descripcion": "Ejecuta comandos simples y explica qué hacen.",
            "vocab": [
                {
                    "en": "command",
                    "es": "comando"
                },
                {
                    "en": "terminal",
                    "es": "terminal"
                },
                {
                    "en": "run",
                    "es": "ejecutar"
                },
                {
                    "en": "directory",
                    "es": "directorio"
                }
            ],
            "forma": "io",
            "xp": 15
        },
        {
            "id": "sistemas-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Correos de trabajo cortos",
            "icono": "bi-envelope",
            "descripcion": "Escribe correos breves: asunto, adjuntos y respuestas.",
            "vocab": [
                {
                    "en": "subject",
                    "es": "asunto"
                },
                {
                    "en": "attachment",
                    "es": "archivo adjunto"
                },
                {
                    "en": "reply",
                    "es": "responder"
                },
                {
                    "en": "meeting",
                    "es": "reunión"
                }
            ],
            "forma": "decision",
            "xp": 15
        },
        {
            "id": "sistemas-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Copias de seguridad",
            "icono": "bi-cloud-check",
            "descripcion": "Explica cómo guardar y recuperar información importante.",
            "vocab": [
                {
                    "en": "backup",
                    "es": "copia de seguridad"
                },
                {
                    "en": "restore",
                    "es": "restaurar"
                },
                {
                    "en": "cloud",
                    "es": "nube"
                },
                {
                    "en": "storage",
                    "es": "almacenamiento"
                }
            ],
            "forma": "proceso",
            "xp": 15
        },
        {
            "id": "sistemas-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Mensajes de error simples",
            "icono": "bi-exclamation-triangle",
            "descripcion": "Lee avisos y errores comunes y explica qué significan.",
            "vocab": [
                {
                    "en": "error message",
                    "es": "mensaje de error"
                },
                {
                    "en": "warning",
                    "es": "advertencia"
                },
                {
                    "en": "not found",
                    "es": "no encontrado"
                },
                {
                    "en": "try again",
                    "es": "intentar de nuevo"
                }
            ],
            "forma": "io",
            "xp": 15
        },
        {
            "id": "sistemas-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Condicionales if / else",
            "icono": "bi-diagram-3",
            "descripcion": "Habla de decisiones lógicas y ramas de ejecución.",
            "vocab": [
                {
                    "en": "condition",
                    "es": "condición"
                },
                {
                    "en": "branch",
                    "es": "rama"
                },
                {
                    "en": "true",
                    "es": "verdadero"
                },
                {
                    "en": "false",
                    "es": "falso"
                }
            ],
            "forma": "inicio",
            "xp": 20
        },
        {
            "id": "sistemas-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Ciclos y repeticiones",
            "icono": "bi-arrow-repeat",
            "descripcion": "Explica cómo un programa repite pasos con for y while.",
            "vocab": [
                {
                    "en": "loop",
                    "es": "ciclo"
                },
                {
                    "en": "iteration",
                    "es": "iteración"
                },
                {
                    "en": "counter",
                    "es": "contador"
                },
                {
                    "en": "infinite loop",
                    "es": "ciclo infinito"
                }
            ],
            "forma": "proceso",
            "xp": 20
        },
        {
            "id": "sistemas-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Arreglos y objetos",
            "icono": "bi-braces",
            "descripcion": "Describe estructuras de datos: listas, claves y valores.",
            "vocab": [
                {
                    "en": "array",
                    "es": "arreglo"
                },
                {
                    "en": "object",
                    "es": "objeto"
                },
                {
                    "en": "key",
                    "es": "clave"
                },
                {
                    "en": "value",
                    "es": "valor"
                }
            ],
            "forma": "io",
            "xp": 20
        },
        {
            "id": "sistemas-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Control de versiones con Git",
            "icono": "bi-git",
            "descripcion": "Comunica cambios con tu equipo usando el vocabulario de Git.",
            "vocab": [
                {
                    "en": "commit",
                    "es": "confirmar cambios"
                },
                {
                    "en": "repository",
                    "es": "repositorio"
                },
                {
                    "en": "push",
                    "es": "subir cambios"
                },
                {
                    "en": "pull",
                    "es": "traer cambios"
                }
            ],
            "forma": "decision",
            "xp": 20
        },
        {
            "id": "sistemas-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Ramas y pull requests",
            "icono": "bi-signpost-split",
            "descripcion": "Explica el flujo de ramas, revisiones e integración.",
            "vocab": [
                {
                    "en": "pull request",
                    "es": "solicitud de integración"
                },
                {
                    "en": "reviewer",
                    "es": "revisor(a)"
                },
                {
                    "en": "approve",
                    "es": "aprobar"
                },
                {
                    "en": "merge",
                    "es": "fusionar"
                }
            ],
            "forma": "proceso",
            "xp": 20
        },
        {
            "id": "sistemas-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "La daily en pasado",
            "icono": "bi-clock-history",
            "descripcion": "Cuenta qué hiciste ayer usando el pasado simple.",
            "vocab": [
                {
                    "en": "yesterday",
                    "es": "ayer"
                },
                {
                    "en": "blocker",
                    "es": "impedimento"
                },
                {
                    "en": "progress",
                    "es": "avance"
                },
                {
                    "en": "sprint",
                    "es": "sprint"
                }
            ],
            "forma": "io",
            "xp": 20
        },
        {
            "id": "sistemas-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "JavaScript en el navegador: el DOM",
            "icono": "bi-cursor",
            "descripcion": "Explica cómo una página reacciona a lo que hace el usuario.",
            "vocab": [
                {
                    "en": "element",
                    "es": "elemento"
                },
                {
                    "en": "event",
                    "es": "evento"
                },
                {
                    "en": "click",
                    "es": "clic"
                },
                {
                    "en": "DOM",
                    "es": "DOM"
                }
            ],
            "forma": "decision",
            "xp": 20
        },
        {
            "id": "sistemas-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Formularios y validación",
            "icono": "bi-ui-checks",
            "descripcion": "Describe campos, reglas y mensajes de un formulario.",
            "vocab": [
                {
                    "en": "field",
                    "es": "campo"
                },
                {
                    "en": "required",
                    "es": "obligatorio"
                },
                {
                    "en": "submit",
                    "es": "enviar"
                },
                {
                    "en": "validation",
                    "es": "validación"
                }
            ],
            "forma": "proceso",
            "xp": 20
        },
        {
            "id": "sistemas-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cómo funciona la web: cliente y servidor",
            "icono": "bi-hdd-network",
            "descripcion": "Explica el viaje de una petición del navegador al servidor.",
            "vocab": [
                {
                    "en": "client",
                    "es": "cliente"
                },
                {
                    "en": "server",
                    "es": "servidor"
                },
                {
                    "en": "request",
                    "es": "petición"
                },
                {
                    "en": "response",
                    "es": "respuesta"
                }
            ],
            "forma": "io",
            "xp": 20
        },
        {
            "id": "sistemas-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "APIs y JSON",
            "icono": "bi-plug",
            "descripcion": "Describe cómo dos sistemas intercambian datos.",
            "vocab": [
                {
                    "en": "API",
                    "es": "API"
                },
                {
                    "en": "endpoint",
                    "es": "endpoint"
                },
                {
                    "en": "JSON",
                    "es": "JSON"
                },
                {
                    "en": "token",
                    "es": "token"
                }
            ],
            "forma": "decision",
            "xp": 20
        },
        {
            "id": "sistemas-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Pruebas de software",
            "icono": "bi-check2-square",
            "descripcion": "Explica por qué y cómo se prueba el código.",
            "vocab": [
                {
                    "en": "unit test",
                    "es": "prueba unitaria"
                },
                {
                    "en": "bug",
                    "es": "error (bug)"
                },
                {
                    "en": "pass",
                    "es": "pasar (una prueba)"
                },
                {
                    "en": "coverage",
                    "es": "cobertura"
                }
            ],
            "forma": "proceso",
            "xp": 20
        },
        {
            "id": "sistemas-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Seguridad básica",
            "icono": "bi-shield-lock",
            "descripcion": "Da recomendaciones de seguridad con must y should.",
            "vocab": [
                {
                    "en": "strong password",
                    "es": "contraseña segura"
                },
                {
                    "en": "phishing",
                    "es": "phishing (suplantación)"
                },
                {
                    "en": "two-factor authentication",
                    "es": "autenticación de dos factores"
                },
                {
                    "en": "encrypt",
                    "es": "cifrar"
                }
            ],
            "forma": "io",
            "xp": 20
        },
        {
            "id": "sistemas-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Documentar tu código",
            "icono": "bi-journal-text",
            "descripcion": "Escribe comentarios y un README que otras personas entiendan.",
            "vocab": [
                {
                    "en": "comment",
                    "es": "comentario"
                },
                {
                    "en": "README",
                    "es": "README"
                },
                {
                    "en": "documentation",
                    "es": "documentación"
                },
                {
                    "en": "example",
                    "es": "ejemplo"
                }
            ],
            "forma": "decision",
            "xp": 20
        },
        {
            "id": "sistemas-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Leer documentación técnica",
            "icono": "bi-book",
            "descripcion": "Interpreta parámetros, ejemplos y avisos de una documentación oficial.",
            "vocab": [
                {
                    "en": "parameter",
                    "es": "parámetro"
                },
                {
                    "en": "deprecated",
                    "es": "obsoleto"
                },
                {
                    "en": "default value",
                    "es": "valor predeterminado"
                },
                {
                    "en": "reference",
                    "es": "referencia"
                }
            ],
            "forma": "inicio",
            "xp": 25
        },
        {
            "id": "sistemas-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Debugging y reporte de errores",
            "icono": "bi-bug",
            "descripcion": "Reporta un bug con claridad, distingue tipos de error y códigos HTTP, y propone una solución temporal.",
            "vocab": [
                {
                    "en": "bug report",
                    "es": "reporte de error"
                },
                {
                    "en": "stack trace",
                    "es": "traza de pila"
                },
                {
                    "en": "workaround",
                    "es": "solución temporal"
                },
                {
                    "en": "root cause",
                    "es": "causa raíz"
                }
            ],
            "forma": "proceso",
            "xp": 25
        },
        {
            "id": "sistemas-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Incidentes en producción",
            "icono": "bi-fire",
            "descripcion": "Reporta una caída del servicio y explica qué se hizo para resolverla.",
            "vocab": [
                {
                    "en": "outage",
                    "es": "caída del servicio"
                },
                {
                    "en": "incident",
                    "es": "incidente"
                },
                {
                    "en": "postmortem",
                    "es": "análisis posterior"
                },
                {
                    "en": "on call",
                    "es": "de guardia"
                }
            ],
            "forma": "io",
            "xp": 25
        },
        {
            "id": "sistemas-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Rendimiento y optimización",
            "icono": "bi-speedometer2",
            "descripcion": "Explica por qué algo es lento y qué pasaría si se optimizara.",
            "vocab": [
                {
                    "en": "latency",
                    "es": "latencia"
                },
                {
                    "en": "bottleneck",
                    "es": "cuello de botella"
                },
                {
                    "en": "cache",
                    "es": "caché"
                },
                {
                    "en": "load time",
                    "es": "tiempo de carga"
                }
            ],
            "forma": "decision",
            "xp": 25
        },
        {
            "id": "sistemas-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Code review profesional",
            "icono": "bi-chat-left-text",
            "descripcion": "Da y recibe retroalimentación técnica con tacto.",
            "vocab": [
                {
                    "en": "feedback",
                    "es": "retroalimentación"
                },
                {
                    "en": "suggestion",
                    "es": "sugerencia"
                },
                {
                    "en": "refactor",
                    "es": "refactorizar"
                },
                {
                    "en": "readability",
                    "es": "legibilidad"
                }
            ],
            "forma": "proceso",
            "xp": 25
        },
        {
            "id": "sistemas-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Requerimientos y especificaciones",
            "icono": "bi-list-check",
            "descripcion": "Entiende y redacta historias de usuario y criterios de aceptación.",
            "vocab": [
                {
                    "en": "requirement",
                    "es": "requerimiento"
                },
                {
                    "en": "user story",
                    "es": "historia de usuario"
                },
                {
                    "en": "acceptance criteria",
                    "es": "criterios de aceptación"
                },
                {
                    "en": "scope",
                    "es": "alcance"
                }
            ],
            "forma": "io",
            "xp": 25
        },
        {
            "id": "sistemas-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Accesibilidad web",
            "icono": "bi-universal-access",
            "descripcion": "Reporta problemas de accesibilidad y propone correcciones.",
            "vocab": [
                {
                    "en": "screen reader",
                    "es": "lector de pantalla"
                },
                {
                    "en": "contrast",
                    "es": "contraste"
                },
                {
                    "en": "alt text",
                    "es": "texto alternativo"
                },
                {
                    "en": "keyboard navigation",
                    "es": "navegación con teclado"
                }
            ],
            "forma": "decision",
            "xp": 25
        },
        {
            "id": "sistemas-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Bases de datos y consultas",
            "icono": "bi-database",
            "descripcion": "Describe tablas, llaves y consultas en una reunión técnica.",
            "vocab": [
                {
                    "en": "query",
                    "es": "consulta"
                },
                {
                    "en": "primary key",
                    "es": "llave primaria"
                },
                {
                    "en": "foreign key",
                    "es": "llave foránea"
                },
                {
                    "en": "index",
                    "es": "índice"
                }
            ],
            "forma": "inicio",
            "xp": 30
        },
        {
            "id": "sistemas-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Diseño y normalización de datos",
            "icono": "bi-table",
            "descripcion": "Argumenta decisiones de modelado de datos.",
            "vocab": [
                {
                    "en": "normalization",
                    "es": "normalización"
                },
                {
                    "en": "redundancy",
                    "es": "redundancia"
                },
                {
                    "en": "schema",
                    "es": "esquema"
                },
                {
                    "en": "trade-off",
                    "es": "compromiso (trade-off)"
                }
            ],
            "forma": "proceso",
            "xp": 30
        },
        {
            "id": "sistemas-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Arquitectura de software",
            "icono": "bi-boxes",
            "descripcion": "Compara monolitos y microservicios con argumentos sólidos.",
            "vocab": [
                {
                    "en": "monolith",
                    "es": "monolito"
                },
                {
                    "en": "microservices",
                    "es": "microservicios"
                },
                {
                    "en": "scalability",
                    "es": "escalabilidad"
                },
                {
                    "en": "coupling",
                    "es": "acoplamiento"
                }
            ],
            "forma": "io",
            "xp": 30
        },
        {
            "id": "sistemas-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Nube e infraestructura",
            "icono": "bi-cloud",
            "descripcion": "Discute costos, riesgos y beneficios de la nube.",
            "vocab": [
                {
                    "en": "cloud provider",
                    "es": "proveedor de nube"
                },
                {
                    "en": "container",
                    "es": "contenedor"
                },
                {
                    "en": "vendor lock-in",
                    "es": "dependencia del proveedor"
                },
                {
                    "en": "infrastructure",
                    "es": "infraestructura"
                }
            ],
            "forma": "decision",
            "xp": 30
        },
        {
            "id": "sistemas-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "DevOps e integración continua",
            "icono": "bi-gear-wide-connected",
            "descripcion": "Propón mejoras al flujo de integración y despliegue.",
            "vocab": [
                {
                    "en": "pipeline",
                    "es": "pipeline"
                },
                {
                    "en": "continuous integration",
                    "es": "integración continua"
                },
                {
                    "en": "build",
                    "es": "compilación"
                },
                {
                    "en": "rollback",
                    "es": "reversión"
                }
            ],
            "forma": "proceso",
            "xp": 30
        },
        {
            "id": "sistemas-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Ciberseguridad y gestión de riesgos",
            "icono": "bi-shield-exclamation",
            "descripcion": "Evalúa amenazas y justifica medidas de mitigación.",
            "vocab": [
                {
                    "en": "threat",
                    "es": "amenaza"
                },
                {
                    "en": "vulnerability",
                    "es": "vulnerabilidad"
                },
                {
                    "en": "mitigation",
                    "es": "mitigación"
                },
                {
                    "en": "breach",
                    "es": "brecha de seguridad"
                }
            ],
            "forma": "io",
            "xp": 30
        },
        {
            "id": "sistemas-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Privacidad y protección de datos",
            "icono": "bi-incognito",
            "descripcion": "Discute el tratamiento de datos personales con lenguaje formal.",
            "vocab": [
                {
                    "en": "personal data",
                    "es": "datos personales"
                },
                {
                    "en": "consent",
                    "es": "consentimiento"
                },
                {
                    "en": "anonymization",
                    "es": "anonimización"
                },
                {
                    "en": "data controller",
                    "es": "responsable del tratamiento"
                }
            ],
            "forma": "decision",
            "xp": 30
        },
        {
            "id": "sistemas-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Inteligencia artificial y ética",
            "icono": "bi-robot",
            "descripcion": "Debate sesgos, transparencia y uso responsable de la IA.",
            "vocab": [
                {
                    "en": "bias",
                    "es": "sesgo"
                },
                {
                    "en": "training data",
                    "es": "datos de entrenamiento"
                },
                {
                    "en": "transparency",
                    "es": "transparencia"
                },
                {
                    "en": "accountability",
                    "es": "rendición de cuentas"
                }
            ],
            "forma": "proceso",
            "xp": 30
        },
        {
            "id": "sistemas-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Negociar plazos y alcance",
            "icono": "bi-briefcase",
            "descripcion": "Negocia con clientes de forma diplomática y argumentada.",
            "vocab": [
                {
                    "en": "stakeholder",
                    "es": "parte interesada"
                },
                {
                    "en": "estimate",
                    "es": "estimación"
                },
                {
                    "en": "priority",
                    "es": "prioridad"
                },
                {
                    "en": "compromise",
                    "es": "punto medio"
                }
            ],
            "forma": "io",
            "xp": 30
        },
        {
            "id": "sistemas-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Presentar una propuesta técnica",
            "icono": "bi-easel",
            "descripcion": "Expón y defiende una propuesta ante directivos.",
            "vocab": [
                {
                    "en": "proposal",
                    "es": "propuesta"
                },
                {
                    "en": "return on investment",
                    "es": "retorno de inversión"
                },
                {
                    "en": "risk",
                    "es": "riesgo"
                },
                {
                    "en": "recommendation",
                    "es": "recomendación"
                }
            ],
            "forma": "decision",
            "xp": 30
        },
        {
            "id": "sistemas-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Entrevista técnica en inglés",
            "icono": "bi-person-badge",
            "descripcion": "Responde preguntas de entrevista con ejemplos y matices.",
            "vocab": [
                {
                    "en": "strength",
                    "es": "fortaleza"
                },
                {
                    "en": "challenge",
                    "es": "reto"
                },
                {
                    "en": "achievement",
                    "es": "logro"
                },
                {
                    "en": "teamwork",
                    "es": "trabajo en equipo"
                }
            ],
            "forma": "proceso",
            "xp": 30
        },
        {
            "id": "sistemas-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Deploy a producción",
            "icono": "bi-rocket-takeoff",
            "descripcion": "Meta final: coordina un despliegue y comunica incidentes con lenguaje profesional.",
            "vocab": [
                {
                    "en": "deploy",
                    "es": "desplegar"
                },
                {
                    "en": "rollback",
                    "es": "revertir"
                },
                {
                    "en": "downtime",
                    "es": "tiempo fuera de servicio"
                },
                {
                    "en": "release notes",
                    "es": "notas de la versión"
                }
            ],
            "forma": "inicio",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Flecha de diagrama de flujo: baja, gira en ángulo recto y entra al siguiente bloque
    function dibujarConector(x1, x2) {
        return `<path class="linea anim" d="M${x1} 0 V28 H${x2} V50"/>
                <polygon class="relleno" points="${x2 - 7},48 ${x2 + 7},48 ${x2},59"/>
                <circle class="relleno" cx="${x1}" cy="28" r="4"/>`;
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
