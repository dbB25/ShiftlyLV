/* ==========================================================
   SHIFTLY · RUTA DE INGLÉS GENERAL
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_general" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_general";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "general",
        "nombre": "Inglés General",
        "icono": "bi-globe-americas",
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
                    "id": "general-examen-1",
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
                    "id": "general-examen-2",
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
                    "id": "general-examen-3",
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
                    "id": "general-examen-4",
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
                    "id": "general-examen-5",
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
        "globo": {
            "nombre": "Globo terráqueo",
            "els": "<circle cx=\"60\" cy=\"44\" r=\"40\"/>",
            "det": "<ellipse class=\"trazo\" cx=\"60\" cy=\"44\" rx=\"17\" ry=\"40\"/><line class=\"trazo\" x1=\"22\" y1=\"30\" x2=\"98\" y2=\"30\"/><line class=\"trazo\" x1=\"22\" y1=\"58\" x2=\"98\" y2=\"58\"/>",
            "cx": 60,
            "cy": 44
        },
        "brujula": {
            "nombre": "Brújula",
            "els": "<circle cx=\"60\" cy=\"46\" r=\"38\"/><rect x=\"53\" y=\"0\" width=\"14\" height=\"10\" rx=\"4\"/>",
            "det": "<circle class=\"trazo\" cx=\"60\" cy=\"46\" r=\"29\"/>",
            "cx": 60,
            "cy": 46
        },
        "ticket": {
            "nombre": "Pasaporte / boleto",
            "els": "<path d=\"M8 14 H112 V34 A8 8 0 0 0 112 50 V70 H8 V50 A8 8 0 0 0 8 34 Z\"/>",
            "det": "<line class=\"trazo\" x1=\"86\" y1=\"20\" x2=\"86\" y2=\"64\" stroke-dasharray=\"4 5\"/>",
            "cx": 47,
            "cy": 42
        },
        "burbuja": {
            "nombre": "Burbuja de diálogo",
            "els": "<path d=\"M16 6 H104 A12 12 0 0 1 116 18 V54 A12 12 0 0 1 104 66 H50 L28 84 V66 H16 A12 12 0 0 1 4 54 V18 A12 12 0 0 1 16 6 Z\"/>",
            "det": "<rect x=\"18\" y=\"13\" width=\"40\" height=\"6\" rx=\"3\"/>",
            "cx": 60,
            "cy": 37
        },
        "estrella": {
            "nombre": "Estrella de dominio",
            "els": "<polygon points=\"60.0,4.0 70.6,31.4 99.9,33.0 77.1,51.6 84.7,80.0 60.0,64.0 35.3,80.0 42.9,51.6 20.1,33.0 49.4,31.4\"/>",
            "det": "<circle cx=\"60\" cy=\"48\" r=\"9\"/>",
            "cx": 60,
            "cy": 50
        }
    };

    const ICONOS = ["bi-chat-dots", "bi-telephone", "bi-calendar", "bi-person-badge", "bi-building", "bi-person", "bi-globe-americas", "bi-hand-thumbs-up", "bi-airplane", "bi-cup-hot", "bi-bag", "bi-calendar-week", "bi-cloud-sun", "bi-heart-pulse", "bi-laptop", "bi-bus-front", "bi-star", "bi-chat-left-text", "bi-compass", "bi-clock-history", "bi-signpost", "bi-headset", "bi-lightbulb", "bi-arrow-left-right", "bi-wrench", "bi-people", "bi-person-heart", "bi-chat-square-quote", "bi-piggy-bank", "bi-diagram-3", "bi-mortarboard", "bi-graph-up-arrow", "bi-journal-text", "bi-bar-chart", "bi-exclamation-circle", "bi-globe2", "bi-people-fill", "bi-chat-heart", "bi-briefcase", "bi-chat-square-text", "bi-compass-fill", "bi-pen", "bi-chat-left-dots", "bi-emoji-smile", "bi-rocket", "bi-shield-check", "bi-house-door", "bi-newspaper", "bi-mic", "bi-easel"];

    const LECCIONES_BASE = [
        {
            "id": "general-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Saludos profesionales",
            "icono": "bi-chat-dots",
            "descripcion": "Saluda, preséntate y despídete en un contexto profesional.",
            "vocab": [
                {
                    "en": "nice to meet you",
                    "es": "mucho gusto"
                },
                {
                    "en": "good morning",
                    "es": "buenos días"
                },
                {
                    "en": "colleague",
                    "es": "colega"
                },
                {
                    "en": "goodbye",
                    "es": "adiós"
                }
            ],
            "forma": "burbuja",
            "xp": 10
        },
        {
            "id": "general-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Números y datos de contacto",
            "icono": "bi-telephone",
            "descripcion": "Da tu número, correo y dirección.",
            "vocab": [
                {
                    "en": "phone number",
                    "es": "número de teléfono"
                },
                {
                    "en": "email",
                    "es": "correo electrónico"
                },
                {
                    "en": "address",
                    "es": "dirección"
                },
                {
                    "en": "spell",
                    "es": "deletrear"
                }
            ],
            "forma": "globo",
            "xp": 10
        },
        {
            "id": "general-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Días, meses y horas",
            "icono": "bi-calendar",
            "descripcion": "Di la fecha y la hora y habla de tu semana.",
            "vocab": [
                {
                    "en": "Monday",
                    "es": "lunes"
                },
                {
                    "en": "weekend",
                    "es": "fin de semana"
                },
                {
                    "en": "o'clock",
                    "es": "en punto"
                },
                {
                    "en": "today",
                    "es": "hoy"
                }
            ],
            "forma": "brujula",
            "xp": 10
        },
        {
            "id": "general-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Profesiones y lugares de trabajo",
            "icono": "bi-person-badge",
            "descripcion": "Habla de tu profesión y de dónde trabajas.",
            "vocab": [
                {
                    "en": "job",
                    "es": "trabajo"
                },
                {
                    "en": "company",
                    "es": "empresa"
                },
                {
                    "en": "manager",
                    "es": "gerente"
                },
                {
                    "en": "student",
                    "es": "estudiante"
                }
            ],
            "forma": "ticket",
            "xp": 10
        },
        {
            "id": "general-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "La oficina",
            "icono": "bi-building",
            "descripcion": "Nombra objetos y espacios de la oficina.",
            "vocab": [
                {
                    "en": "printer",
                    "es": "impresora"
                },
                {
                    "en": "meeting room",
                    "es": "sala de juntas"
                },
                {
                    "en": "chair",
                    "es": "silla"
                },
                {
                    "en": "reception",
                    "es": "recepción"
                }
            ],
            "forma": "estrella",
            "xp": 10
        },
        {
            "id": "general-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Describir personas",
            "icono": "bi-person",
            "descripcion": "Describe a compañeros por su carácter y apariencia.",
            "vocab": [
                {
                    "en": "friendly",
                    "es": "amable"
                },
                {
                    "en": "tall",
                    "es": "alto(a)"
                },
                {
                    "en": "busy",
                    "es": "ocupado(a)"
                },
                {
                    "en": "young",
                    "es": "joven"
                }
            ],
            "forma": "globo",
            "xp": 10
        },
        {
            "id": "general-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Inglés en el trabajo",
            "icono": "bi-globe-americas",
            "descripcion": "Describe tu rutina laboral y tus tareas diarias.",
            "vocab": [
                {
                    "en": "routine",
                    "es": "rutina"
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
                    "en": "report",
                    "es": "informe"
                }
            ],
            "forma": "burbuja",
            "xp": 15
        },
        {
            "id": "general-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Pedir y ofrecer ayuda",
            "icono": "bi-hand-thumbs-up",
            "descripcion": "Pide ayuda y ofrécela con cortesía.",
            "vocab": [
                {
                    "en": "help",
                    "es": "ayuda"
                },
                {
                    "en": "favor",
                    "es": "favor"
                },
                {
                    "en": "sure",
                    "es": "claro"
                },
                {
                    "en": "thanks",
                    "es": "gracias"
                }
            ],
            "forma": "globo",
            "xp": 15
        },
        {
            "id": "general-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Viajes de negocios",
            "icono": "bi-airplane",
            "descripcion": "Resuelve situaciones de viaje: aeropuerto, hotel y transporte.",
            "vocab": [
                {
                    "en": "boarding pass",
                    "es": "pase de abordar"
                },
                {
                    "en": "flight",
                    "es": "vuelo"
                },
                {
                    "en": "check in",
                    "es": "registrarse"
                },
                {
                    "en": "luggage",
                    "es": "equipaje"
                }
            ],
            "forma": "brujula",
            "xp": 15
        },
        {
            "id": "general-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "En el restaurante",
            "icono": "bi-cup-hot",
            "descripcion": "Pide comida y paga en un restaurante de negocios.",
            "vocab": [
                {
                    "en": "menu",
                    "es": "menú"
                },
                {
                    "en": "order",
                    "es": "pedir"
                },
                {
                    "en": "bill",
                    "es": "cuenta"
                },
                {
                    "en": "tip",
                    "es": "propina"
                }
            ],
            "forma": "ticket",
            "xp": 15
        },
        {
            "id": "general-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Compras y precios",
            "icono": "bi-bag",
            "descripcion": "Pregunta precios y compra artículos de oficina.",
            "vocab": [
                {
                    "en": "price",
                    "es": "precio"
                },
                {
                    "en": "discount",
                    "es": "descuento"
                },
                {
                    "en": "cash",
                    "es": "efectivo"
                },
                {
                    "en": "receipt",
                    "es": "recibo"
                }
            ],
            "forma": "estrella",
            "xp": 15
        },
        {
            "id": "general-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Planear la agenda",
            "icono": "bi-calendar-week",
            "descripcion": "Organiza reuniones y propone horarios.",
            "vocab": [
                {
                    "en": "schedule",
                    "es": "agenda"
                },
                {
                    "en": "available",
                    "es": "disponible"
                },
                {
                    "en": "meeting",
                    "es": "reunión"
                },
                {
                    "en": "calendar",
                    "es": "calendario"
                }
            ],
            "forma": "globo",
            "xp": 15
        },
        {
            "id": "general-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "El clima y la conversación casual",
            "icono": "bi-cloud-sun",
            "descripcion": "Haz conversación casual sobre el clima y el fin de semana.",
            "vocab": [
                {
                    "en": "weather",
                    "es": "clima"
                },
                {
                    "en": "sunny",
                    "es": "soleado"
                },
                {
                    "en": "rain",
                    "es": "lluvia"
                },
                {
                    "en": "cold",
                    "es": "frío"
                }
            ],
            "forma": "brujula",
            "xp": 15
        },
        {
            "id": "general-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Salud y bienestar en el trabajo",
            "icono": "bi-heart-pulse",
            "descripcion": "Avisa que estás enfermo y habla de bienestar.",
            "vocab": [
                {
                    "en": "sick",
                    "es": "enfermo(a)"
                },
                {
                    "en": "headache",
                    "es": "dolor de cabeza"
                },
                {
                    "en": "rest",
                    "es": "descansar"
                },
                {
                    "en": "doctor",
                    "es": "médico(a)"
                }
            ],
            "forma": "ticket",
            "xp": 15
        },
        {
            "id": "general-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Tecnología básica",
            "icono": "bi-laptop",
            "descripcion": "Usa vocabulario básico de computadoras e internet.",
            "vocab": [
                {
                    "en": "password",
                    "es": "contraseña"
                },
                {
                    "en": "download",
                    "es": "descargar"
                },
                {
                    "en": "Wi-Fi",
                    "es": "red inalámbrica"
                },
                {
                    "en": "website",
                    "es": "sitio web"
                }
            ],
            "forma": "estrella",
            "xp": 15
        },
        {
            "id": "general-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Transporte y traslados",
            "icono": "bi-bus-front",
            "descripcion": "Habla de cómo llegas al trabajo.",
            "vocab": [
                {
                    "en": "bus",
                    "es": "autobús"
                },
                {
                    "en": "subway",
                    "es": "metro"
                },
                {
                    "en": "traffic",
                    "es": "tráfico"
                },
                {
                    "en": "taxi",
                    "es": "taxi"
                }
            ],
            "forma": "globo",
            "xp": 15
        },
        {
            "id": "general-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Gustos y preferencias",
            "icono": "bi-star",
            "descripcion": "Expresa gustos, preferencias y opiniones sencillas.",
            "vocab": [
                {
                    "en": "prefer",
                    "es": "preferir"
                },
                {
                    "en": "enjoy",
                    "es": "disfrutar"
                },
                {
                    "en": "hate",
                    "es": "odiar"
                },
                {
                    "en": "favorite",
                    "es": "favorito(a)"
                }
            ],
            "forma": "brujula",
            "xp": 15
        },
        {
            "id": "general-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Mensajes cortos y chat",
            "icono": "bi-chat-left-text",
            "descripcion": "Escribe mensajes breves y claros a tu equipo.",
            "vocab": [
                {
                    "en": "message",
                    "es": "mensaje"
                },
                {
                    "en": "reply",
                    "es": "responder"
                },
                {
                    "en": "update",
                    "es": "actualización"
                },
                {
                    "en": "asap",
                    "es": "lo antes posible"
                }
            ],
            "forma": "ticket",
            "xp": 15
        },
        {
            "id": "general-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Dar indicaciones",
            "icono": "bi-compass",
            "descripcion": "Da y pide indicaciones dentro y fuera de la oficina.",
            "vocab": [
                {
                    "en": "turn left",
                    "es": "dar vuelta a la izquierda"
                },
                {
                    "en": "straight ahead",
                    "es": "todo derecho"
                },
                {
                    "en": "corner",
                    "es": "esquina"
                },
                {
                    "en": "across from",
                    "es": "enfrente de"
                }
            ],
            "forma": "burbuja",
            "xp": 20
        },
        {
            "id": "general-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Contar experiencias pasadas",
            "icono": "bi-clock-history",
            "descripcion": "Narra experiencias laborales en pasado.",
            "vocab": [
                {
                    "en": "experience",
                    "es": "experiencia"
                },
                {
                    "en": "last year",
                    "es": "el año pasado"
                },
                {
                    "en": "project",
                    "es": "proyecto"
                },
                {
                    "en": "career",
                    "es": "carrera"
                }
            ],
            "forma": "globo",
            "xp": 20
        },
        {
            "id": "general-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Hacer planes y predicciones",
            "icono": "bi-signpost",
            "descripcion": "Habla de planes futuros e intenciones.",
            "vocab": [
                {
                    "en": "plan",
                    "es": "plan"
                },
                {
                    "en": "goal",
                    "es": "meta"
                },
                {
                    "en": "going to",
                    "es": "ir a (futuro)"
                },
                {
                    "en": "next month",
                    "es": "el próximo mes"
                }
            ],
            "forma": "brujula",
            "xp": 20
        },
        {
            "id": "general-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Llamadas y videollamadas",
            "icono": "bi-headset",
            "descripcion": "Maneja llamadas y videollamadas con fluidez.",
            "vocab": [
                {
                    "en": "mute",
                    "es": "silenciar"
                },
                {
                    "en": "hold on",
                    "es": "espere un momento"
                },
                {
                    "en": "connection",
                    "es": "conexión"
                },
                {
                    "en": "share my screen",
                    "es": "compartir pantalla"
                }
            ],
            "forma": "ticket",
            "xp": 20
        },
        {
            "id": "general-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Dar consejos y recomendaciones",
            "icono": "bi-lightbulb",
            "descripcion": "Da consejos usando should, could y must.",
            "vocab": [
                {
                    "en": "advice",
                    "es": "consejo"
                },
                {
                    "en": "suggest",
                    "es": "sugerir"
                },
                {
                    "en": "recommend",
                    "es": "recomendar"
                },
                {
                    "en": "option",
                    "es": "opción"
                }
            ],
            "forma": "estrella",
            "xp": 20
        },
        {
            "id": "general-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Comparar opciones",
            "icono": "bi-arrow-left-right",
            "descripcion": "Compara productos, precios y propuestas.",
            "vocab": [
                {
                    "en": "cheaper",
                    "es": "más barato"
                },
                {
                    "en": "better",
                    "es": "mejor"
                },
                {
                    "en": "quality",
                    "es": "calidad"
                },
                {
                    "en": "the best",
                    "es": "el mejor"
                }
            ],
            "forma": "globo",
            "xp": 20
        },
        {
            "id": "general-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Resolver problemas",
            "icono": "bi-wrench",
            "descripcion": "Explica un problema y propone una solución.",
            "vocab": [
                {
                    "en": "issue",
                    "es": "problema"
                },
                {
                    "en": "solution",
                    "es": "solución"
                },
                {
                    "en": "fix",
                    "es": "arreglar"
                },
                {
                    "en": "cause",
                    "es": "causa"
                }
            ],
            "forma": "brujula",
            "xp": 20
        },
        {
            "id": "general-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Trabajo en equipo",
            "icono": "bi-people",
            "descripcion": "Coordina tareas y apoya a tu equipo.",
            "vocab": [
                {
                    "en": "teamwork",
                    "es": "trabajo en equipo"
                },
                {
                    "en": "share",
                    "es": "compartir"
                },
                {
                    "en": "support",
                    "es": "apoyar"
                },
                {
                    "en": "responsibility",
                    "es": "responsabilidad"
                }
            ],
            "forma": "ticket",
            "xp": 20
        },
        {
            "id": "general-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Atención al cliente",
            "icono": "bi-person-heart",
            "descripcion": "Atiende a clientes con amabilidad y claridad.",
            "vocab": [
                {
                    "en": "customer",
                    "es": "cliente"
                },
                {
                    "en": "request",
                    "es": "solicitud"
                },
                {
                    "en": "apologize",
                    "es": "disculparse"
                },
                {
                    "en": "polite",
                    "es": "amable"
                }
            ],
            "forma": "estrella",
            "xp": 20
        },
        {
            "id": "general-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Opiniones en reuniones",
            "icono": "bi-chat-square-quote",
            "descripcion": "Expresa opiniones, acuerdos y desacuerdos.",
            "vocab": [
                {
                    "en": "agree",
                    "es": "estar de acuerdo"
                },
                {
                    "en": "disagree",
                    "es": "no estar de acuerdo"
                },
                {
                    "en": "opinion",
                    "es": "opinión"
                },
                {
                    "en": "point",
                    "es": "punto"
                }
            ],
            "forma": "globo",
            "xp": 20
        },
        {
            "id": "general-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Finanzas personales y del trabajo",
            "icono": "bi-piggy-bank",
            "descripcion": "Habla de dinero, ahorro y gastos de trabajo.",
            "vocab": [
                {
                    "en": "savings",
                    "es": "ahorros"
                },
                {
                    "en": "expenses",
                    "es": "gastos"
                },
                {
                    "en": "salary",
                    "es": "sueldo"
                },
                {
                    "en": "bank account",
                    "es": "cuenta bancaria"
                }
            ],
            "forma": "brujula",
            "xp": 20
        },
        {
            "id": "general-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Redes profesionales",
            "icono": "bi-diagram-3",
            "descripcion": "Haz contactos y habla de tu perfil profesional.",
            "vocab": [
                {
                    "en": "networking",
                    "es": "hacer contactos"
                },
                {
                    "en": "profile",
                    "es": "perfil"
                },
                {
                    "en": "contact",
                    "es": "contacto"
                },
                {
                    "en": "event",
                    "es": "evento"
                }
            ],
            "forma": "ticket",
            "xp": 20
        },
        {
            "id": "general-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Capacitación y aprendizaje",
            "icono": "bi-mortarboard",
            "descripcion": "Habla de cursos, certificaciones y metas de aprendizaje.",
            "vocab": [
                {
                    "en": "course",
                    "es": "curso"
                },
                {
                    "en": "certificate",
                    "es": "certificado"
                },
                {
                    "en": "skill",
                    "es": "habilidad"
                },
                {
                    "en": "improve",
                    "es": "mejorar"
                }
            ],
            "forma": "estrella",
            "xp": 20
        },
        {
            "id": "general-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Negociar y persuadir",
            "icono": "bi-graph-up-arrow",
            "descripcion": "Negocia condiciones y presenta argumentos convincentes.",
            "vocab": [
                {
                    "en": "negotiate",
                    "es": "negociar"
                },
                {
                    "en": "offer",
                    "es": "oferta"
                },
                {
                    "en": "terms",
                    "es": "condiciones"
                },
                {
                    "en": "compromise",
                    "es": "acuerdo intermedio"
                }
            ],
            "forma": "burbuja",
            "xp": 25
        },
        {
            "id": "general-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Correos formales",
            "icono": "bi-journal-text",
            "descripcion": "Redacta correos formales claros y profesionales.",
            "vocab": [
                {
                    "en": "attachment",
                    "es": "archivo adjunto"
                },
                {
                    "en": "regards",
                    "es": "saludos"
                },
                {
                    "en": "follow up",
                    "es": "dar seguimiento"
                },
                {
                    "en": "dear",
                    "es": "estimado(a)"
                }
            ],
            "forma": "globo",
            "xp": 25
        },
        {
            "id": "general-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Reportar resultados",
            "icono": "bi-bar-chart",
            "descripcion": "Presenta resultados y cifras de forma objetiva.",
            "vocab": [
                {
                    "en": "increase",
                    "es": "aumento"
                },
                {
                    "en": "decrease",
                    "es": "disminución"
                },
                {
                    "en": "figures",
                    "es": "cifras"
                },
                {
                    "en": "quarter",
                    "es": "trimestre"
                }
            ],
            "forma": "brujula",
            "xp": 25
        },
        {
            "id": "general-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Manejar quejas y conflictos",
            "icono": "bi-exclamation-circle",
            "descripcion": "Maneja quejas y conflictos con diplomacia.",
            "vocab": [
                {
                    "en": "complaint",
                    "es": "queja"
                },
                {
                    "en": "misunderstanding",
                    "es": "malentendido"
                },
                {
                    "en": "calm",
                    "es": "tranquilo(a)"
                },
                {
                    "en": "resolve",
                    "es": "resolver"
                }
            ],
            "forma": "ticket",
            "xp": 25
        },
        {
            "id": "general-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Viajes y cultura de negocios",
            "icono": "bi-globe2",
            "descripcion": "Comprende diferencias culturales en los negocios.",
            "vocab": [
                {
                    "en": "etiquette",
                    "es": "etiqueta"
                },
                {
                    "en": "punctual",
                    "es": "puntual"
                },
                {
                    "en": "custom",
                    "es": "costumbre"
                },
                {
                    "en": "small talk",
                    "es": "plática casual"
                }
            ],
            "forma": "estrella",
            "xp": 25
        },
        {
            "id": "general-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Liderar reuniones",
            "icono": "bi-people-fill",
            "descripcion": "Dirige una reunión: agenda, turnos y acuerdos.",
            "vocab": [
                {
                    "en": "agenda",
                    "es": "orden del día"
                },
                {
                    "en": "minutes",
                    "es": "minuta"
                },
                {
                    "en": "action item",
                    "es": "tarea pendiente"
                },
                {
                    "en": "chair",
                    "es": "presidir"
                }
            ],
            "forma": "globo",
            "xp": 25
        },
        {
            "id": "general-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Retroalimentación profesional",
            "icono": "bi-chat-heart",
            "descripcion": "Da y recibe retroalimentación de forma constructiva.",
            "vocab": [
                {
                    "en": "feedback",
                    "es": "retroalimentación"
                },
                {
                    "en": "constructive",
                    "es": "constructivo(a)"
                },
                {
                    "en": "strength",
                    "es": "fortaleza"
                },
                {
                    "en": "weakness",
                    "es": "debilidad"
                }
            ],
            "forma": "brujula",
            "xp": 25
        },
        {
            "id": "general-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Entrevista de trabajo",
            "icono": "bi-briefcase",
            "descripcion": "Responde preguntas de entrevista con seguridad y matices.",
            "vocab": [
                {
                    "en": "background",
                    "es": "trayectoria"
                },
                {
                    "en": "achievement",
                    "es": "logro"
                },
                {
                    "en": "challenge",
                    "es": "reto"
                },
                {
                    "en": "motivation",
                    "es": "motivación"
                }
            ],
            "forma": "burbuja",
            "xp": 30
        },
        {
            "id": "general-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Debates y argumentación",
            "icono": "bi-chat-square-text",
            "descripcion": "Defiende una postura y rebate argumentos con matices.",
            "vocab": [
                {
                    "en": "argument",
                    "es": "argumento"
                },
                {
                    "en": "counterpoint",
                    "es": "contraargumento"
                },
                {
                    "en": "evidence",
                    "es": "evidencia"
                },
                {
                    "en": "assumption",
                    "es": "suposición"
                }
            ],
            "forma": "globo",
            "xp": 30
        },
        {
            "id": "general-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Liderazgo y gestión del cambio",
            "icono": "bi-compass-fill",
            "descripcion": "Comunica cambios organizacionales con claridad y empatía.",
            "vocab": [
                {
                    "en": "change management",
                    "es": "gestión del cambio"
                },
                {
                    "en": "vision",
                    "es": "visión"
                },
                {
                    "en": "resistance",
                    "es": "resistencia"
                },
                {
                    "en": "buy-in",
                    "es": "aceptación"
                }
            ],
            "forma": "brujula",
            "xp": 30
        },
        {
            "id": "general-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Escritura profesional avanzada",
            "icono": "bi-pen",
            "descripcion": "Redacta informes y propuestas con estilo preciso.",
            "vocab": [
                {
                    "en": "concise",
                    "es": "conciso"
                },
                {
                    "en": "executive summary",
                    "es": "resumen ejecutivo"
                },
                {
                    "en": "tone",
                    "es": "tono"
                },
                {
                    "en": "draft",
                    "es": "borrador"
                }
            ],
            "forma": "ticket",
            "xp": 30
        },
        {
            "id": "general-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Diplomacia y lenguaje indirecto",
            "icono": "bi-chat-left-dots",
            "descripcion": "Usa lenguaje indirecto y cortés en situaciones delicadas.",
            "vocab": [
                {
                    "en": "tactful",
                    "es": "diplomático(a)"
                },
                {
                    "en": "rephrase",
                    "es": "reformular"
                },
                {
                    "en": "sensitive",
                    "es": "delicado(a)"
                },
                {
                    "en": "hedge",
                    "es": "matizar"
                }
            ],
            "forma": "estrella",
            "xp": 30
        },
        {
            "id": "general-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Inteligencia emocional en el trabajo",
            "icono": "bi-emoji-smile",
            "descripcion": "Habla de autoconciencia, empatía y manejo del estrés.",
            "vocab": [
                {
                    "en": "empathy",
                    "es": "empatía"
                },
                {
                    "en": "self-awareness",
                    "es": "autoconciencia"
                },
                {
                    "en": "burnout",
                    "es": "agotamiento laboral"
                },
                {
                    "en": "resilient",
                    "es": "resiliente"
                }
            ],
            "forma": "globo",
            "xp": 30
        },
        {
            "id": "general-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Emprendimiento",
            "icono": "bi-rocket",
            "descripcion": "Presenta una idea de negocio a posibles inversionistas.",
            "vocab": [
                {
                    "en": "startup",
                    "es": "empresa emergente"
                },
                {
                    "en": "investor",
                    "es": "inversionista"
                },
                {
                    "en": "pitch",
                    "es": "presentación de venta"
                },
                {
                    "en": "scale",
                    "es": "escalar"
                }
            ],
            "forma": "brujula",
            "xp": 30
        },
        {
            "id": "general-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Ética y responsabilidad social",
            "icono": "bi-shield-check",
            "descripcion": "Debate dilemas éticos y responsabilidad corporativa.",
            "vocab": [
                {
                    "en": "ethics",
                    "es": "ética"
                },
                {
                    "en": "transparency",
                    "es": "transparencia"
                },
                {
                    "en": "accountability",
                    "es": "rendición de cuentas"
                },
                {
                    "en": "dilemma",
                    "es": "dilema"
                }
            ],
            "forma": "ticket",
            "xp": 30
        },
        {
            "id": "general-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Trabajo remoto e híbrido",
            "icono": "bi-house-door",
            "descripcion": "Discute ventajas y retos del trabajo a distancia.",
            "vocab": [
                {
                    "en": "remote work",
                    "es": "trabajo remoto"
                },
                {
                    "en": "hybrid",
                    "es": "híbrido"
                },
                {
                    "en": "productivity",
                    "es": "productividad"
                },
                {
                    "en": "isolation",
                    "es": "aislamiento"
                }
            ],
            "forma": "estrella",
            "xp": 30
        },
        {
            "id": "general-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Noticias y tendencias",
            "icono": "bi-newspaper",
            "descripcion": "Comenta noticias y tendencias económicas con matices.",
            "vocab": [
                {
                    "en": "trend",
                    "es": "tendencia"
                },
                {
                    "en": "forecast",
                    "es": "pronóstico"
                },
                {
                    "en": "headline",
                    "es": "titular"
                },
                {
                    "en": "outlook",
                    "es": "perspectiva"
                }
            ],
            "forma": "globo",
            "xp": 30
        },
        {
            "id": "general-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Conferencias y networking avanzado",
            "icono": "bi-mic",
            "descripcion": "Participa en conferencias y conversaciones de alto nivel.",
            "vocab": [
                {
                    "en": "keynote",
                    "es": "conferencia magistral"
                },
                {
                    "en": "panel",
                    "es": "panel"
                },
                {
                    "en": "Q&A session",
                    "es": "sesión de preguntas"
                },
                {
                    "en": "insight",
                    "es": "perspectiva valiosa"
                }
            ],
            "forma": "brujula",
            "xp": 30
        },
        {
            "id": "general-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Presentaciones en público",
            "icono": "bi-easel",
            "descripcion": "Meta final: presenta ante una audiencia con seguridad y estilo.",
            "vocab": [
                {
                    "en": "audience",
                    "es": "audiencia"
                },
                {
                    "en": "slide",
                    "es": "diapositiva"
                },
                {
                    "en": "takeaway",
                    "es": "idea clave"
                },
                {
                    "en": "engage",
                    "es": "involucrar"
                }
            ],
            "forma": "burbuja",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Ruta de vuelo punteada con un avión orientado hacia el siguiente destino
    function dibujarConector(x1, x2) {
        const mx = (x1 + x2) / 2;
        const angulo = Math.atan2(60, x2 - x1) * 180 / Math.PI;
        return `<path class="linea punteada" d="M${x1} 0 C${x1} 34, ${x2} 26, ${x2} 60"/>
                <text class="avion" x="${mx}" y="36" transform="rotate(${angulo.toFixed(1)} ${mx} 30)">✈</text>`;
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
