/* ==========================================================
   SHIFTLY · RUTA DE DERECHO
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_derecho" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_derecho";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "derecho",
        "nombre": "Derecho",
        "icono": "bi-bank",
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
                    "id": "derecho-examen-1",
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
                    "id": "derecho-examen-2",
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
                    "id": "derecho-examen-3",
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
                    "id": "derecho-examen-4",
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
                    "id": "derecho-examen-5",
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
        "balanza": {
            "nombre": "Balanza de la justicia",
            "els": "<rect x=\"8\" y=\"16\" width=\"104\" height=\"8\" rx=\"4\"/><rect x=\"55\" y=\"6\" width=\"10\" height=\"66\"/><path d=\"M34 84 L42 70 H78 L86 84 Z\"/><path d=\"M20 22 L5 46 M20 22 L35 46 M100 22 L85 46 M100 22 L115 46\"/><path d=\"M2 46 C2 62 38 62 38 46 Z\"/><path d=\"M82 46 C82 62 118 62 118 46 Z\"/><circle cx=\"60\" cy=\"42\" r=\"17\"/>",
            "det": "<rect x=\"16\" y=\"18\" width=\"30\" height=\"3\" rx=\"1.5\"/>",
            "cx": 60,
            "cy": 42
        },
        "mazo": {
            "nombre": "Mazo de juez",
            "els": "<rect x=\"8\" y=\"4\" width=\"78\" height=\"36\" rx=\"10\"/><rect x=\"39\" y=\"38\" width=\"16\" height=\"36\" rx=\"5\"/><rect x=\"64\" y=\"68\" width=\"52\" height=\"14\" rx=\"5\"/>",
            "det": "<line class=\"trazo\" x1=\"22\" y1=\"6\" x2=\"22\" y2=\"38\"/><line class=\"trazo\" x1=\"72\" y1=\"6\" x2=\"72\" y2=\"38\"/>",
            "cx": 47,
            "cy": 22
        },
        "pergamino": {
            "nombre": "Pergamino / contrato",
            "els": "<rect x=\"18\" y=\"10\" width=\"84\" height=\"64\" rx=\"4\"/><rect x=\"8\" y=\"4\" width=\"104\" height=\"14\" rx=\"7\"/><rect x=\"8\" y=\"68\" width=\"104\" height=\"14\" rx=\"7\"/>",
            "det": "<rect x=\"32\" y=\"56\" width=\"56\" height=\"4\" rx=\"2\"/>",
            "cx": 60,
            "cy": 40
        },
        "escudo": {
            "nombre": "Escudo legal",
            "els": "<path d=\"M60 4 L106 14 V42 C106 64 86 76 60 82 C34 76 14 64 14 42 V14 Z\"/>",
            "det": "<path d=\"M24 20 L60 12 L96 20 V26 L60 18 L24 26 Z\"/>",
            "cx": 60,
            "cy": 46
        },
        "columna": {
            "nombre": "Columna clásica",
            "els": "<rect x=\"16\" y=\"4\" width=\"88\" height=\"14\" rx=\"3\"/><rect x=\"30\" y=\"18\" width=\"60\" height=\"50\"/><rect x=\"12\" y=\"68\" width=\"96\" height=\"14\" rx=\"3\"/>",
            "det": "<line class=\"trazo\" x1=\"40\" y1=\"22\" x2=\"40\" y2=\"64\"/><line class=\"trazo\" x1=\"80\" y1=\"22\" x2=\"80\" y2=\"64\"/>",
            "cx": 60,
            "cy": 43
        }
    };

    const ICONOS = ["bi-bank", "bi-person-badge", "bi-briefcase", "bi-people", "bi-person-vcard", "bi-signpost", "bi-file-earmark-text", "bi-clock", "bi-journal-bookmark", "bi-exclamation-diamond", "bi-chat-dots", "bi-house-heart", "bi-person-workspace", "bi-key", "bi-ui-checks", "bi-receipt", "bi-telephone", "bi-car-front", "bi-hammer", "bi-shield-exclamation", "bi-file-earmark-ruled", "bi-journal-text", "bi-cart-check", "bi-globe-americas", "bi-person-check", "bi-envelope", "bi-buildings", "bi-lock", "bi-chat-left-quote", "bi-search", "bi-calendar2-week", "bi-arrow-up-right-circle", "bi-shield-check", "bi-x-octagon", "bi-clipboard-check", "bi-exclamation-triangle", "bi-globe2", "bi-mic", "bi-people-fill", "bi-globe", "bi-diagram-2", "bi-bullseye", "bi-bank2", "bi-heart", "bi-shield-lock", "bi-pen", "bi-tree", "bi-cpu", "bi-megaphone", "bi-award"];

    const LECCIONES_BASE = [
        {
            "id": "derecho-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "El sistema legal",
            "icono": "bi-bank",
            "descripcion": "Conoce las instituciones básicas del sistema legal.",
            "vocab": [
                {
                    "en": "law",
                    "es": "ley"
                },
                {
                    "en": "court",
                    "es": "tribunal"
                },
                {
                    "en": "judge",
                    "es": "juez(a)"
                },
                {
                    "en": "lawyer",
                    "es": "abogado(a)"
                }
            ],
            "forma": "columna",
            "xp": 10
        },
        {
            "id": "derecho-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Profesiones jurídicas",
            "icono": "bi-person-badge",
            "descripcion": "Preséntate y nombra las profesiones del ámbito legal.",
            "vocab": [
                {
                    "en": "attorney",
                    "es": "abogado(a) litigante"
                },
                {
                    "en": "notary",
                    "es": "notario(a)"
                },
                {
                    "en": "paralegal",
                    "es": "asistente jurídico"
                },
                {
                    "en": "clerk",
                    "es": "secretario(a) de juzgado"
                }
            ],
            "forma": "balanza",
            "xp": 10
        },
        {
            "id": "derecho-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "El despacho jurídico",
            "icono": "bi-briefcase",
            "descripcion": "Describe la oficina y los objetos de un despacho.",
            "vocab": [
                {
                    "en": "office",
                    "es": "oficina"
                },
                {
                    "en": "file",
                    "es": "expediente"
                },
                {
                    "en": "desk",
                    "es": "escritorio"
                },
                {
                    "en": "folder",
                    "es": "carpeta"
                }
            ],
            "forma": "mazo",
            "xp": 10
        },
        {
            "id": "derecho-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Personas en un caso",
            "icono": "bi-people",
            "descripcion": "Identifica a las personas que participan en un caso.",
            "vocab": [
                {
                    "en": "client",
                    "es": "cliente"
                },
                {
                    "en": "witness",
                    "es": "testigo"
                },
                {
                    "en": "victim",
                    "es": "víctima"
                },
                {
                    "en": "police officer",
                    "es": "policía"
                }
            ],
            "forma": "pergamino",
            "xp": 10
        },
        {
            "id": "derecho-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Datos personales y documentos",
            "icono": "bi-person-vcard",
            "descripcion": "Pide y registra datos personales y documentos de identidad.",
            "vocab": [
                {
                    "en": "name",
                    "es": "nombre"
                },
                {
                    "en": "passport",
                    "es": "pasaporte"
                },
                {
                    "en": "signature",
                    "es": "firma"
                },
                {
                    "en": "ID card",
                    "es": "credencial de identificación"
                }
            ],
            "forma": "escudo",
            "xp": 10
        },
        {
            "id": "derecho-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Reglas y normas básicas",
            "icono": "bi-signpost",
            "descripcion": "Habla de reglas sencillas: lo permitido y lo prohibido.",
            "vocab": [
                {
                    "en": "rule",
                    "es": "regla"
                },
                {
                    "en": "legal",
                    "es": "legal"
                },
                {
                    "en": "illegal",
                    "es": "ilegal"
                },
                {
                    "en": "fine",
                    "es": "multa"
                }
            ],
            "forma": "balanza",
            "xp": 10
        },
        {
            "id": "derecho-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Contratos básicos",
            "icono": "bi-file-earmark-text",
            "descripcion": "Reconoce las partes y cláusulas básicas de un contrato.",
            "vocab": [
                {
                    "en": "contract",
                    "es": "contrato"
                },
                {
                    "en": "clause",
                    "es": "cláusula"
                },
                {
                    "en": "party",
                    "es": "parte"
                },
                {
                    "en": "sign",
                    "es": "firmar"
                }
            ],
            "forma": "columna",
            "xp": 15
        },
        {
            "id": "derecho-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Horarios del tribunal",
            "icono": "bi-clock",
            "descripcion": "Pregunta por audiencias, horarios y fechas.",
            "vocab": [
                {
                    "en": "hearing",
                    "es": "audiencia"
                },
                {
                    "en": "schedule",
                    "es": "agenda"
                },
                {
                    "en": "deadline",
                    "es": "plazo"
                },
                {
                    "en": "courtroom",
                    "es": "sala de audiencias"
                }
            ],
            "forma": "balanza",
            "xp": 15
        },
        {
            "id": "derecho-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Derechos y obligaciones",
            "icono": "bi-journal-bookmark",
            "descripcion": "Explica derechos básicos y obligaciones de las personas.",
            "vocab": [
                {
                    "en": "right",
                    "es": "derecho"
                },
                {
                    "en": "duty",
                    "es": "obligación"
                },
                {
                    "en": "citizen",
                    "es": "ciudadano(a)"
                },
                {
                    "en": "freedom",
                    "es": "libertad"
                }
            ],
            "forma": "mazo",
            "xp": 15
        },
        {
            "id": "derecho-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Delitos comunes",
            "icono": "bi-exclamation-diamond",
            "descripcion": "Nombra delitos comunes y describe hechos sencillos.",
            "vocab": [
                {
                    "en": "theft",
                    "es": "robo"
                },
                {
                    "en": "crime",
                    "es": "delito"
                },
                {
                    "en": "fraud",
                    "es": "fraude"
                },
                {
                    "en": "damage",
                    "es": "daño"
                }
            ],
            "forma": "pergamino",
            "xp": 15
        },
        {
            "id": "derecho-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Atención al cliente en el despacho",
            "icono": "bi-chat-dots",
            "descripcion": "Recibe a un cliente y pregunta por su problema.",
            "vocab": [
                {
                    "en": "consultation",
                    "es": "consulta"
                },
                {
                    "en": "fee",
                    "es": "honorarios"
                },
                {
                    "en": "advice",
                    "es": "asesoría"
                },
                {
                    "en": "problem",
                    "es": "problema"
                }
            ],
            "forma": "escudo",
            "xp": 15
        },
        {
            "id": "derecho-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Familia y derecho civil",
            "icono": "bi-house-heart",
            "descripcion": "Usa vocabulario básico del derecho familiar.",
            "vocab": [
                {
                    "en": "marriage",
                    "es": "matrimonio"
                },
                {
                    "en": "divorce",
                    "es": "divorcio"
                },
                {
                    "en": "custody",
                    "es": "custodia"
                },
                {
                    "en": "child support",
                    "es": "pensión alimenticia"
                }
            ],
            "forma": "balanza",
            "xp": 15
        },
        {
            "id": "derecho-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Trabajo y derecho laboral",
            "icono": "bi-person-workspace",
            "descripcion": "Habla de empleo, salario y condiciones de trabajo.",
            "vocab": [
                {
                    "en": "employee",
                    "es": "empleado(a)"
                },
                {
                    "en": "salary",
                    "es": "salario"
                },
                {
                    "en": "employer",
                    "es": "empleador(a)"
                },
                {
                    "en": "overtime",
                    "es": "horas extra"
                }
            ],
            "forma": "mazo",
            "xp": 15
        },
        {
            "id": "derecho-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Propiedad y vivienda",
            "icono": "bi-key",
            "descripcion": "Usa vocabulario de renta y compraventa de vivienda.",
            "vocab": [
                {
                    "en": "tenant",
                    "es": "inquilino(a)"
                },
                {
                    "en": "landlord",
                    "es": "arrendador(a)"
                },
                {
                    "en": "lease",
                    "es": "contrato de arrendamiento"
                },
                {
                    "en": "rent",
                    "es": "renta"
                }
            ],
            "forma": "pergamino",
            "xp": 15
        },
        {
            "id": "derecho-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Trámites y formularios",
            "icono": "bi-ui-checks",
            "descripcion": "Sigue instrucciones para llenar formularios oficiales.",
            "vocab": [
                {
                    "en": "form",
                    "es": "formulario"
                },
                {
                    "en": "copy",
                    "es": "copia"
                },
                {
                    "en": "stamp",
                    "es": "sello"
                },
                {
                    "en": "receipt",
                    "es": "acuse de recibo"
                }
            ],
            "forma": "escudo",
            "xp": 15
        },
        {
            "id": "derecho-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Impuestos básicos",
            "icono": "bi-receipt",
            "descripcion": "Habla de impuestos y obligaciones fiscales sencillas.",
            "vocab": [
                {
                    "en": "tax",
                    "es": "impuesto"
                },
                {
                    "en": "tax return",
                    "es": "declaración de impuestos"
                },
                {
                    "en": "income",
                    "es": "ingreso"
                },
                {
                    "en": "accountant",
                    "es": "contador(a)"
                }
            ],
            "forma": "balanza",
            "xp": 15
        },
        {
            "id": "derecho-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Llamadas y citas con clientes",
            "icono": "bi-telephone",
            "descripcion": "Agenda citas y confirma datos por teléfono.",
            "vocab": [
                {
                    "en": "appointment",
                    "es": "cita"
                },
                {
                    "en": "available",
                    "es": "disponible"
                },
                {
                    "en": "message",
                    "es": "mensaje"
                },
                {
                    "en": "call back",
                    "es": "devolver la llamada"
                }
            ],
            "forma": "mazo",
            "xp": 15
        },
        {
            "id": "derecho-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Tránsito y accidentes",
            "icono": "bi-car-front",
            "descripcion": "Describe accidentes de tránsito y sus consecuencias.",
            "vocab": [
                {
                    "en": "accident",
                    "es": "accidente"
                },
                {
                    "en": "insurance",
                    "es": "seguro"
                },
                {
                    "en": "driver",
                    "es": "conductor(a)"
                },
                {
                    "en": "license",
                    "es": "licencia"
                }
            ],
            "forma": "pergamino",
            "xp": 15
        },
        {
            "id": "derecho-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "En la corte",
            "icono": "bi-hammer",
            "descripcion": "Describe lo que ocurre en una audiencia.",
            "vocab": [
                {
                    "en": "trial",
                    "es": "juicio"
                },
                {
                    "en": "defendant",
                    "es": "acusado(a)"
                },
                {
                    "en": "evidence",
                    "es": "prueba"
                },
                {
                    "en": "jury",
                    "es": "jurado"
                }
            ],
            "forma": "columna",
            "xp": 20
        },
        {
            "id": "derecho-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Procedimiento penal",
            "icono": "bi-shield-exclamation",
            "descripcion": "Explica las etapas básicas de un proceso penal.",
            "vocab": [
                {
                    "en": "arrest",
                    "es": "detención"
                },
                {
                    "en": "charge",
                    "es": "cargo"
                },
                {
                    "en": "bail",
                    "es": "fianza"
                },
                {
                    "en": "investigation",
                    "es": "investigación"
                }
            ],
            "forma": "balanza",
            "xp": 20
        },
        {
            "id": "derecho-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Demandas civiles",
            "icono": "bi-file-earmark-ruled",
            "descripcion": "Explica cómo se presenta una demanda civil.",
            "vocab": [
                {
                    "en": "lawsuit",
                    "es": "demanda"
                },
                {
                    "en": "plaintiff",
                    "es": "demandante"
                },
                {
                    "en": "damages",
                    "es": "daños y perjuicios"
                },
                {
                    "en": "file",
                    "es": "presentar"
                }
            ],
            "forma": "mazo",
            "xp": 20
        },
        {
            "id": "derecho-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Documentos legales",
            "icono": "bi-journal-text",
            "descripcion": "Identifica y redacta documentos legales comunes.",
            "vocab": [
                {
                    "en": "affidavit",
                    "es": "declaración jurada"
                },
                {
                    "en": "power of attorney",
                    "es": "poder notarial"
                },
                {
                    "en": "will",
                    "es": "testamento"
                },
                {
                    "en": "notarize",
                    "es": "notarizar"
                }
            ],
            "forma": "pergamino",
            "xp": 20
        },
        {
            "id": "derecho-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Derecho del consumidor",
            "icono": "bi-cart-check",
            "descripcion": "Defiende los derechos de los consumidores.",
            "vocab": [
                {
                    "en": "warranty",
                    "es": "garantía"
                },
                {
                    "en": "consumer",
                    "es": "consumidor(a)"
                },
                {
                    "en": "defective",
                    "es": "defectuoso"
                },
                {
                    "en": "claim",
                    "es": "reclamación"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "derecho-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Derecho migratorio",
            "icono": "bi-globe-americas",
            "descripcion": "Usa vocabulario básico de trámites migratorios.",
            "vocab": [
                {
                    "en": "visa",
                    "es": "visa"
                },
                {
                    "en": "residence permit",
                    "es": "permiso de residencia"
                },
                {
                    "en": "immigration",
                    "es": "migración"
                },
                {
                    "en": "border",
                    "es": "frontera"
                }
            ],
            "forma": "balanza",
            "xp": 20
        },
        {
            "id": "derecho-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Contratos laborales",
            "icono": "bi-person-check",
            "descripcion": "Revisa cláusulas de un contrato laboral.",
            "vocab": [
                {
                    "en": "probation",
                    "es": "periodo de prueba"
                },
                {
                    "en": "dismissal",
                    "es": "despido"
                },
                {
                    "en": "severance",
                    "es": "indemnización"
                },
                {
                    "en": "notice period",
                    "es": "preaviso"
                }
            ],
            "forma": "mazo",
            "xp": 20
        },
        {
            "id": "derecho-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Redactar un correo legal",
            "icono": "bi-envelope",
            "descripcion": "Escribe correos claros y formales a clientes y colegas.",
            "vocab": [
                {
                    "en": "attached",
                    "es": "adjunto"
                },
                {
                    "en": "regarding",
                    "es": "en relación con"
                },
                {
                    "en": "draft",
                    "es": "borrador"
                },
                {
                    "en": "confirm",
                    "es": "confirmar"
                }
            ],
            "forma": "pergamino",
            "xp": 20
        },
        {
            "id": "derecho-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Sociedades y empresas",
            "icono": "bi-buildings",
            "descripcion": "Distingue tipos de empresa y sus órganos.",
            "vocab": [
                {
                    "en": "shareholder",
                    "es": "accionista"
                },
                {
                    "en": "board",
                    "es": "consejo"
                },
                {
                    "en": "partnership",
                    "es": "sociedad"
                },
                {
                    "en": "bylaws",
                    "es": "estatutos"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "derecho-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Protección de datos",
            "icono": "bi-lock",
            "descripcion": "Explica obligaciones básicas de privacidad de datos.",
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
                    "en": "privacy notice",
                    "es": "aviso de privacidad"
                },
                {
                    "en": "breach",
                    "es": "vulneración"
                }
            ],
            "forma": "balanza",
            "xp": 20
        },
        {
            "id": "derecho-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Mediación y conciliación",
            "icono": "bi-chat-left-quote",
            "descripcion": "Explica la mediación como alternativa al juicio.",
            "vocab": [
                {
                    "en": "mediation",
                    "es": "mediación"
                },
                {
                    "en": "agreement",
                    "es": "convenio"
                },
                {
                    "en": "dispute",
                    "es": "controversia"
                },
                {
                    "en": "mediator",
                    "es": "mediador(a)"
                }
            ],
            "forma": "mazo",
            "xp": 20
        },
        {
            "id": "derecho-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Investigar jurisprudencia",
            "icono": "bi-search",
            "descripcion": "Busca leyes y precedentes para un caso.",
            "vocab": [
                {
                    "en": "precedent",
                    "es": "precedente"
                },
                {
                    "en": "statute",
                    "es": "ley escrita"
                },
                {
                    "en": "database",
                    "es": "base de datos"
                },
                {
                    "en": "citation",
                    "es": "cita legal"
                }
            ],
            "forma": "pergamino",
            "xp": 20
        },
        {
            "id": "derecho-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Plazos y notificaciones",
            "icono": "bi-calendar2-week",
            "descripcion": "Explica plazos procesales y cómo se notifica a las partes.",
            "vocab": [
                {
                    "en": "summons",
                    "es": "emplazamiento"
                },
                {
                    "en": "notice",
                    "es": "notificación"
                },
                {
                    "en": "extension",
                    "es": "prórroga"
                },
                {
                    "en": "serve",
                    "es": "notificar formalmente"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "derecho-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Apelaciones",
            "icono": "bi-arrow-up-right-circle",
            "descripcion": "Explica cómo se impugna una sentencia.",
            "vocab": [
                {
                    "en": "appeal",
                    "es": "apelación"
                },
                {
                    "en": "ruling",
                    "es": "resolución"
                },
                {
                    "en": "overturn",
                    "es": "revocar"
                },
                {
                    "en": "appellate court",
                    "es": "tribunal de apelación"
                }
            ],
            "forma": "columna",
            "xp": 25
        },
        {
            "id": "derecho-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Propiedad intelectual",
            "icono": "bi-shield-check",
            "descripcion": "Protege marcas, patentes y derechos de autor.",
            "vocab": [
                {
                    "en": "trademark",
                    "es": "marca registrada"
                },
                {
                    "en": "patent",
                    "es": "patente"
                },
                {
                    "en": "copyright",
                    "es": "derechos de autor"
                },
                {
                    "en": "infringement",
                    "es": "infracción"
                }
            ],
            "forma": "balanza",
            "xp": 25
        },
        {
            "id": "derecho-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Incumplimiento de contrato",
            "icono": "bi-x-octagon",
            "descripcion": "Analiza un incumplimiento y sus consecuencias.",
            "vocab": [
                {
                    "en": "breach of contract",
                    "es": "incumplimiento de contrato"
                },
                {
                    "en": "penalty",
                    "es": "pena convencional"
                },
                {
                    "en": "remedy",
                    "es": "medio de reparación"
                },
                {
                    "en": "terminate",
                    "es": "rescindir"
                }
            ],
            "forma": "mazo",
            "xp": 25
        },
        {
            "id": "derecho-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Cumplimiento normativo",
            "icono": "bi-clipboard-check",
            "descripcion": "Explica programas de cumplimiento en una empresa.",
            "vocab": [
                {
                    "en": "compliance",
                    "es": "cumplimiento normativo"
                },
                {
                    "en": "regulation",
                    "es": "regulación"
                },
                {
                    "en": "audit",
                    "es": "auditoría"
                },
                {
                    "en": "sanction",
                    "es": "sanción"
                }
            ],
            "forma": "pergamino",
            "xp": 25
        },
        {
            "id": "derecho-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Responsabilidad civil",
            "icono": "bi-exclamation-triangle",
            "descripcion": "Analiza la negligencia y la responsabilidad por daños.",
            "vocab": [
                {
                    "en": "negligence",
                    "es": "negligencia"
                },
                {
                    "en": "liability",
                    "es": "responsabilidad"
                },
                {
                    "en": "injury",
                    "es": "lesión"
                },
                {
                    "en": "compensation",
                    "es": "indemnización"
                }
            ],
            "forma": "escudo",
            "xp": 25
        },
        {
            "id": "derecho-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Derecho mercantil internacional",
            "icono": "bi-globe2",
            "descripcion": "Usa vocabulario del comercio internacional.",
            "vocab": [
                {
                    "en": "import",
                    "es": "importación"
                },
                {
                    "en": "customs",
                    "es": "aduana"
                },
                {
                    "en": "tariff",
                    "es": "arancel"
                },
                {
                    "en": "jurisdiction",
                    "es": "jurisdicción"
                }
            ],
            "forma": "balanza",
            "xp": 25
        },
        {
            "id": "derecho-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Interrogatorio de testigos",
            "icono": "bi-mic",
            "descripcion": "Formula preguntas en un interrogatorio y contrainterrogatorio.",
            "vocab": [
                {
                    "en": "testimony",
                    "es": "testimonio"
                },
                {
                    "en": "objection",
                    "es": "objeción"
                },
                {
                    "en": "cross-examination",
                    "es": "contrainterrogatorio"
                },
                {
                    "en": "sustained",
                    "es": "ha lugar"
                }
            ],
            "forma": "mazo",
            "xp": 25
        },
        {
            "id": "derecho-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Negociación y acuerdos",
            "icono": "bi-people-fill",
            "descripcion": "Negocia términos y cierra acuerdos con lenguaje preciso.",
            "vocab": [
                {
                    "en": "leverage",
                    "es": "posición de fuerza"
                },
                {
                    "en": "concession",
                    "es": "concesión"
                },
                {
                    "en": "settlement",
                    "es": "acuerdo extrajudicial"
                },
                {
                    "en": "counteroffer",
                    "es": "contraoferta"
                }
            ],
            "forma": "columna",
            "xp": 30
        },
        {
            "id": "derecho-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Arbitraje internacional",
            "icono": "bi-globe",
            "descripcion": "Discute el arbitraje como medio de resolver disputas.",
            "vocab": [
                {
                    "en": "arbitration",
                    "es": "arbitraje"
                },
                {
                    "en": "tribunal",
                    "es": "tribunal arbitral"
                },
                {
                    "en": "award",
                    "es": "laudo"
                },
                {
                    "en": "enforcement",
                    "es": "ejecución"
                }
            ],
            "forma": "balanza",
            "xp": 30
        },
        {
            "id": "derecho-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Fusiones y adquisiciones",
            "icono": "bi-diagram-2",
            "descripcion": "Analiza operaciones de fusión y adquisición.",
            "vocab": [
                {
                    "en": "merger",
                    "es": "fusión"
                },
                {
                    "en": "acquisition",
                    "es": "adquisición"
                },
                {
                    "en": "due diligence",
                    "es": "auditoría legal"
                },
                {
                    "en": "valuation",
                    "es": "valuación"
                }
            ],
            "forma": "mazo",
            "xp": 30
        },
        {
            "id": "derecho-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Litigio estratégico",
            "icono": "bi-bullseye",
            "descripcion": "Plantea la estrategia de un litigio complejo.",
            "vocab": [
                {
                    "en": "litigation",
                    "es": "litigio"
                },
                {
                    "en": "burden of proof",
                    "es": "carga de la prueba"
                },
                {
                    "en": "motion",
                    "es": "moción"
                },
                {
                    "en": "discovery",
                    "es": "exhibición de pruebas"
                }
            ],
            "forma": "pergamino",
            "xp": 30
        },
        {
            "id": "derecho-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Derecho constitucional",
            "icono": "bi-bank2",
            "descripcion": "Debate principios constitucionales y derechos fundamentales.",
            "vocab": [
                {
                    "en": "constitution",
                    "es": "constitución"
                },
                {
                    "en": "amendment",
                    "es": "enmienda"
                },
                {
                    "en": "due process",
                    "es": "debido proceso"
                },
                {
                    "en": "separation of powers",
                    "es": "división de poderes"
                }
            ],
            "forma": "escudo",
            "xp": 30
        },
        {
            "id": "derecho-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Derechos humanos",
            "icono": "bi-heart",
            "descripcion": "Discute la protección internacional de los derechos humanos.",
            "vocab": [
                {
                    "en": "human rights",
                    "es": "derechos humanos"
                },
                {
                    "en": "treaty",
                    "es": "tratado"
                },
                {
                    "en": "dignity",
                    "es": "dignidad"
                },
                {
                    "en": "violation",
                    "es": "violación"
                }
            ],
            "forma": "balanza",
            "xp": 30
        },
        {
            "id": "derecho-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Ética profesional del abogado",
            "icono": "bi-shield-lock",
            "descripcion": "Analiza conflictos de interés y deberes profesionales.",
            "vocab": [
                {
                    "en": "conflict of interest",
                    "es": "conflicto de intereses"
                },
                {
                    "en": "privilege",
                    "es": "secreto profesional"
                },
                {
                    "en": "integrity",
                    "es": "integridad"
                },
                {
                    "en": "disclose",
                    "es": "revelar"
                }
            ],
            "forma": "mazo",
            "xp": 30
        },
        {
            "id": "derecho-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Redacción jurídica avanzada",
            "icono": "bi-pen",
            "descripcion": "Redacta cláusulas precisas y sin ambigüedades.",
            "vocab": [
                {
                    "en": "hereby",
                    "es": "por medio del presente"
                },
                {
                    "en": "notwithstanding",
                    "es": "no obstante"
                },
                {
                    "en": "whereas",
                    "es": "considerando que"
                },
                {
                    "en": "indemnify",
                    "es": "indemnizar"
                }
            ],
            "forma": "pergamino",
            "xp": 30
        },
        {
            "id": "derecho-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Derecho ambiental",
            "icono": "bi-tree",
            "descripcion": "Debate regulación ambiental y responsabilidad corporativa.",
            "vocab": [
                {
                    "en": "environmental impact",
                    "es": "impacto ambiental"
                },
                {
                    "en": "emissions",
                    "es": "emisiones"
                },
                {
                    "en": "permit",
                    "es": "permiso"
                },
                {
                    "en": "remediation",
                    "es": "remediación"
                }
            ],
            "forma": "escudo",
            "xp": 30
        },
        {
            "id": "derecho-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Tecnología y derecho",
            "icono": "bi-cpu",
            "descripcion": "Discute retos legales de la tecnología y la inteligencia artificial.",
            "vocab": [
                {
                    "en": "liability",
                    "es": "responsabilidad"
                },
                {
                    "en": "algorithm",
                    "es": "algoritmo"
                },
                {
                    "en": "cybercrime",
                    "es": "delito informático"
                },
                {
                    "en": "smart contract",
                    "es": "contrato inteligente"
                }
            ],
            "forma": "balanza",
            "xp": 30
        },
        {
            "id": "derecho-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Alegatos finales",
            "icono": "bi-megaphone",
            "descripcion": "Presenta un alegato final convincente ante el tribunal.",
            "vocab": [
                {
                    "en": "closing argument",
                    "es": "alegato final"
                },
                {
                    "en": "reasonable doubt",
                    "es": "duda razonable"
                },
                {
                    "en": "persuade",
                    "es": "persuadir"
                },
                {
                    "en": "verdict",
                    "es": "veredicto"
                }
            ],
            "forma": "mazo",
            "xp": 30
        },
        {
            "id": "derecho-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Derecho corporativo",
            "icono": "bi-award",
            "descripcion": "Meta final: asesora a una empresa en gobierno corporativo en inglés.",
            "vocab": [
                {
                    "en": "corporate governance",
                    "es": "gobierno corporativo"
                },
                {
                    "en": "fiduciary duty",
                    "es": "deber fiduciario"
                },
                {
                    "en": "board of directors",
                    "es": "consejo de administración"
                },
                {
                    "en": "stakeholder",
                    "es": "parte interesada"
                }
            ],
            "forma": "columna",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Doble cordón jurídico con sello en forma de rombo en el centro
    function dibujarConector(x1, x2) {
        const mx = (x1 + x2) / 2;
        return `<path class="linea fina" d="M${x1 - 5} 0 C${x1 - 5} 34, ${x2 - 5} 26, ${x2 - 5} 60"/>
                <path class="linea fina" d="M${x1 + 5} 0 C${x1 + 5} 34, ${x2 + 5} 26, ${x2 + 5} 60"/>
                <polygon class="relleno sello" points="${mx},20 ${mx + 9},30 ${mx},40 ${mx - 9},30"/>`;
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
