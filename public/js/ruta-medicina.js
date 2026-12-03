/* ==========================================================
   SHIFTLY · RUTA DE MEDICINA
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_medicina" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_medicina";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "medicina",
        "nombre": "Medicina",
        "icono": "bi-heart-pulse",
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
                    "id": "medicina-examen-1",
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
                    "id": "medicina-examen-2",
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
                    "id": "medicina-examen-3",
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
                    "id": "medicina-examen-4",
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
                    "id": "medicina-examen-5",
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
        "cruz": {
            "nombre": "Cruz médica",
            "els": "<path d=\"M44 4 H76 V26 H104 V58 H76 V80 H44 V58 H16 V26 H44 Z\"/>",
            "det": "<rect x=\"50\" y=\"10\" width=\"20\" height=\"7\" rx=\"3.5\"/>",
            "cx": 60,
            "cy": 42
        },
        "corazon": {
            "nombre": "Corazón",
            "els": "<path d=\"M60 80 C24 58 6 40 12 22 C18 6 42 2 60 22 C78 2 102 6 108 22 C114 40 96 58 60 80 Z\"/>",
            "det": "<polyline class=\"trazo\" points=\"34,58 48,58 53,50 58,66 63,58 86,58\"/>",
            "cx": 60,
            "cy": 36
        },
        "capsula": {
            "nombre": "Cápsula",
            "els": "<rect x=\"4\" y=\"22\" width=\"112\" height=\"44\" rx=\"22\"/>",
            "det": "<path d=\"M60 22 H94 A22 22 0 0 1 94 66 H60 Z\"/><rect x=\"16\" y=\"29\" width=\"34\" height=\"6\" rx=\"3\"/>",
            "cx": 60,
            "cy": 44
        },
        "escudo": {
            "nombre": "Escudo clínico",
            "els": "<path d=\"M60 4 L106 16 V40 C106 62 86 74 60 82 C34 74 14 62 14 40 V16 Z\"/>",
            "det": "<path d=\"M60 11 L98 21 V28 L60 19 L22 28 V21 Z\"/>",
            "cx": 60,
            "cy": 45
        },
        "portapapeles": {
            "nombre": "Portapapeles",
            "els": "<rect x=\"20\" y=\"10\" width=\"80\" height=\"72\" rx=\"8\"/><rect x=\"42\" y=\"2\" width=\"36\" height=\"16\" rx=\"5\"/>",
            "det": "<rect x=\"34\" y=\"62\" width=\"52\" height=\"5\" rx=\"2.5\"/><rect x=\"34\" y=\"71\" width=\"36\" height=\"5\" rx=\"2.5\"/>",
            "cx": 60,
            "cy": 39
        }
    };

    const ICONOS = ["bi-hospital", "bi-people", "bi-person", "bi-building", "bi-calendar-event", "bi-emoji-frown", "bi-heart-pulse", "bi-thermometer-half", "bi-clipboard2-pulse", "bi-hand-index", "bi-capsule", "bi-clock", "bi-droplet", "bi-apple", "bi-activity", "bi-balloon-heart", "bi-bandaid", "bi-telephone", "bi-capsule-pill", "bi-diagram-3", "bi-heart", "bi-shield-plus", "bi-droplet-half", "bi-clipboard-check", "bi-virus", "bi-emoji-neutral", "bi-gender-female", "bi-camera", "bi-megaphone", "bi-hospital-fill", "bi-journal-medical", "bi-chat-heart", "bi-lungs", "bi-exclamation-triangle", "bi-scissors", "bi-bandaid-fill", "bi-incognito", "bi-arrow-left-right", "bi-prescription2", "bi-graph-up", "bi-person-video3", "bi-journal-check", "bi-globe", "bi-sliders", "bi-people-fill", "bi-clipboard-data", "bi-patch-question", "bi-laptop", "bi-mic"];

    const LECCIONES_BASE = [
        {
            "id": "medicina-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Recepción del paciente",
            "icono": "bi-hospital",
            "descripcion": "Recibe a un paciente, registra sus datos y clasifica la urgencia.",
            "vocab": [
                {
                    "en": "admission",
                    "es": "ingreso"
                },
                {
                    "en": "medical chart",
                    "es": "expediente"
                },
                {
                    "en": "triage",
                    "es": "clasificación de urgencia"
                },
                {
                    "en": "patient",
                    "es": "paciente"
                }
            ],
            "forma": "cruz",
            "xp": 10
        },
        {
            "id": "medicina-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "El equipo de salud",
            "icono": "bi-people",
            "descripcion": "Preséntate y nombra a los profesionales del hospital.",
            "vocab": [
                {
                    "en": "doctor",
                    "es": "médico(a)"
                },
                {
                    "en": "nurse",
                    "es": "enfermero(a)"
                },
                {
                    "en": "surgeon",
                    "es": "cirujano(a)"
                },
                {
                    "en": "paramedic",
                    "es": "paramédico(a)"
                }
            ],
            "forma": "corazon",
            "xp": 10
        },
        {
            "id": "medicina-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Partes del cuerpo",
            "icono": "bi-person",
            "descripcion": "Nombra las partes principales del cuerpo humano.",
            "vocab": [
                {
                    "en": "head",
                    "es": "cabeza"
                },
                {
                    "en": "arm",
                    "es": "brazo"
                },
                {
                    "en": "leg",
                    "es": "pierna"
                },
                {
                    "en": "chest",
                    "es": "pecho"
                }
            ],
            "forma": "capsula",
            "xp": 10
        },
        {
            "id": "medicina-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "El hospital y sus áreas",
            "icono": "bi-building",
            "descripcion": "Ubica las áreas del hospital y guía al paciente.",
            "vocab": [
                {
                    "en": "pharmacy",
                    "es": "farmacia"
                },
                {
                    "en": "ward",
                    "es": "pabellón"
                },
                {
                    "en": "waiting room",
                    "es": "sala de espera"
                },
                {
                    "en": "operating room",
                    "es": "quirófano"
                }
            ],
            "forma": "escudo",
            "xp": 10
        },
        {
            "id": "medicina-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Citas y datos personales",
            "icono": "bi-calendar-event",
            "descripcion": "Agenda una cita y pide datos básicos del paciente.",
            "vocab": [
                {
                    "en": "appointment",
                    "es": "cita"
                },
                {
                    "en": "date of birth",
                    "es": "fecha de nacimiento"
                },
                {
                    "en": "clinic",
                    "es": "clínica"
                },
                {
                    "en": "address",
                    "es": "domicilio"
                }
            ],
            "forma": "portapapeles",
            "xp": 10
        },
        {
            "id": "medicina-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "¿Cómo se siente?",
            "icono": "bi-emoji-frown",
            "descripcion": "Expresa malestares sencillos: dolor, fiebre y cansancio.",
            "vocab": [
                {
                    "en": "fever",
                    "es": "fiebre"
                },
                {
                    "en": "cough",
                    "es": "tos"
                },
                {
                    "en": "tired",
                    "es": "cansado(a)"
                },
                {
                    "en": "pain",
                    "es": "dolor"
                }
            ],
            "forma": "corazon",
            "xp": 10
        },
        {
            "id": "medicina-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Signos vitales",
            "icono": "bi-heart-pulse",
            "descripcion": "Toma y comunica los signos vitales con precisión.",
            "vocab": [
                {
                    "en": "blood pressure",
                    "es": "presión arterial"
                },
                {
                    "en": "heart rate",
                    "es": "frecuencia cardiaca"
                },
                {
                    "en": "body temperature",
                    "es": "temperatura corporal"
                },
                {
                    "en": "pulse",
                    "es": "pulso"
                }
            ],
            "forma": "cruz",
            "xp": 15
        },
        {
            "id": "medicina-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Síntomas comunes",
            "icono": "bi-thermometer-half",
            "descripcion": "Pregunta y describe síntomas frecuentes.",
            "vocab": [
                {
                    "en": "nausea",
                    "es": "náuseas"
                },
                {
                    "en": "headache",
                    "es": "dolor de cabeza"
                },
                {
                    "en": "dizziness",
                    "es": "mareo"
                },
                {
                    "en": "sore throat",
                    "es": "dolor de garganta"
                }
            ],
            "forma": "corazon",
            "xp": 15
        },
        {
            "id": "medicina-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Historia clínica",
            "icono": "bi-clipboard2-pulse",
            "descripcion": "Pregunta por antecedentes, alergias y síntomas actuales.",
            "vocab": [
                {
                    "en": "allergy",
                    "es": "alergia"
                },
                {
                    "en": "medical history",
                    "es": "antecedentes médicos"
                },
                {
                    "en": "symptoms",
                    "es": "síntomas"
                },
                {
                    "en": "surgery",
                    "es": "cirugía"
                }
            ],
            "forma": "capsula",
            "xp": 15
        },
        {
            "id": "medicina-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Examen físico: instrucciones",
            "icono": "bi-hand-index",
            "descripcion": "Da instrucciones claras durante la exploración física.",
            "vocab": [
                {
                    "en": "lie down",
                    "es": "acostarse"
                },
                {
                    "en": "breathe",
                    "es": "respirar"
                },
                {
                    "en": "swallow",
                    "es": "tragar"
                },
                {
                    "en": "relax",
                    "es": "relajarse"
                }
            ],
            "forma": "escudo",
            "xp": 15
        },
        {
            "id": "medicina-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Formas de los medicamentos",
            "icono": "bi-capsule",
            "descripcion": "Explica cómo se toma cada forma de medicamento.",
            "vocab": [
                {
                    "en": "tablet",
                    "es": "tableta"
                },
                {
                    "en": "ointment",
                    "es": "pomada"
                },
                {
                    "en": "syrup",
                    "es": "jarabe"
                },
                {
                    "en": "injection",
                    "es": "inyección"
                }
            ],
            "forma": "portapapeles",
            "xp": 15
        },
        {
            "id": "medicina-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "La rutina del turno",
            "icono": "bi-clock",
            "descripcion": "Describe el turno, las rondas y la entrega de guardia.",
            "vocab": [
                {
                    "en": "shift",
                    "es": "turno"
                },
                {
                    "en": "rounds",
                    "es": "pase de visita"
                },
                {
                    "en": "handover",
                    "es": "entrega de guardia"
                },
                {
                    "en": "on call",
                    "es": "de guardia"
                }
            ],
            "forma": "corazon",
            "xp": 15
        },
        {
            "id": "medicina-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Análisis de laboratorio",
            "icono": "bi-droplet",
            "descripcion": "Indica estudios de laboratorio y su preparación.",
            "vocab": [
                {
                    "en": "blood test",
                    "es": "análisis de sangre"
                },
                {
                    "en": "results",
                    "es": "resultados"
                },
                {
                    "en": "urine sample",
                    "es": "muestra de orina"
                },
                {
                    "en": "fasting",
                    "es": "en ayunas"
                }
            ],
            "forma": "capsula",
            "xp": 15
        },
        {
            "id": "medicina-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Hábitos saludables",
            "icono": "bi-apple",
            "descripcion": "Habla de dieta, ejercicio y hábitos de riesgo.",
            "vocab": [
                {
                    "en": "exercise",
                    "es": "ejercicio"
                },
                {
                    "en": "diet",
                    "es": "dieta"
                },
                {
                    "en": "smoking",
                    "es": "fumar"
                },
                {
                    "en": "alcohol",
                    "es": "alcohol"
                }
            ],
            "forma": "escudo",
            "xp": 15
        },
        {
            "id": "medicina-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Describir el dolor",
            "icono": "bi-activity",
            "descripcion": "Usa la escala del dolor y adjetivos para describirlo.",
            "vocab": [
                {
                    "en": "sharp",
                    "es": "punzante"
                },
                {
                    "en": "dull",
                    "es": "sordo"
                },
                {
                    "en": "mild",
                    "es": "leve"
                },
                {
                    "en": "severe",
                    "es": "intenso"
                }
            ],
            "forma": "portapapeles",
            "xp": 15
        },
        {
            "id": "medicina-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Pediatría básica",
            "icono": "bi-balloon-heart",
            "descripcion": "Atiende a niños y habla con sus padres.",
            "vocab": [
                {
                    "en": "vaccine",
                    "es": "vacuna"
                },
                {
                    "en": "baby",
                    "es": "bebé"
                },
                {
                    "en": "rash",
                    "es": "sarpullido"
                },
                {
                    "en": "growth",
                    "es": "crecimiento"
                }
            ],
            "forma": "corazon",
            "xp": 15
        },
        {
            "id": "medicina-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Primeros auxilios",
            "icono": "bi-bandaid",
            "descripcion": "Da instrucciones de primeros auxilios ante heridas y quemaduras.",
            "vocab": [
                {
                    "en": "wound",
                    "es": "herida"
                },
                {
                    "en": "bandage",
                    "es": "venda"
                },
                {
                    "en": "burn",
                    "es": "quemadura"
                },
                {
                    "en": "first aid kit",
                    "es": "botiquín"
                }
            ],
            "forma": "capsula",
            "xp": 15
        },
        {
            "id": "medicina-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Seguimiento por teléfono",
            "icono": "bi-telephone",
            "descripcion": "Reprograma citas y envía al paciente con un especialista.",
            "vocab": [
                {
                    "en": "reminder",
                    "es": "recordatorio"
                },
                {
                    "en": "reschedule",
                    "es": "reprogramar"
                },
                {
                    "en": "referral",
                    "es": "pase al especialista"
                },
                {
                    "en": "specialist",
                    "es": "especialista"
                }
            ],
            "forma": "escudo",
            "xp": 15
        },
        {
            "id": "medicina-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Medicamentos y dosis",
            "icono": "bi-capsule-pill",
            "descripcion": "Explica una receta, la dosis y los posibles efectos secundarios.",
            "vocab": [
                {
                    "en": "dosage",
                    "es": "dosis"
                },
                {
                    "en": "prescription",
                    "es": "receta"
                },
                {
                    "en": "side effect",
                    "es": "efecto secundario"
                },
                {
                    "en": "refill",
                    "es": "resurtido"
                }
            ],
            "forma": "cruz",
            "xp": 20
        },
        {
            "id": "medicina-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Anatomía: órganos y sistemas",
            "icono": "bi-diagram-3",
            "descripcion": "Explica cómo funcionan los órganos y sistemas del cuerpo.",
            "vocab": [
                {
                    "en": "muscle",
                    "es": "músculo"
                },
                {
                    "en": "organ",
                    "es": "órgano"
                },
                {
                    "en": "bone",
                    "es": "hueso"
                },
                {
                    "en": "nerve",
                    "es": "nervio"
                }
            ],
            "forma": "corazon",
            "xp": 20
        },
        {
            "id": "medicina-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cardiología básica",
            "icono": "bi-heart",
            "descripcion": "Habla de factores de riesgo y síntomas del corazón.",
            "vocab": [
                {
                    "en": "heart attack",
                    "es": "infarto"
                },
                {
                    "en": "cholesterol",
                    "es": "colesterol"
                },
                {
                    "en": "blood vessel",
                    "es": "vaso sanguíneo"
                },
                {
                    "en": "chest pain",
                    "es": "dolor torácico"
                }
            ],
            "forma": "capsula",
            "xp": 20
        },
        {
            "id": "medicina-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Bioseguridad e higiene",
            "icono": "bi-shield-plus",
            "descripcion": "Da instrucciones de protección y control de infecciones.",
            "vocab": [
                {
                    "en": "gloves",
                    "es": "guantes"
                },
                {
                    "en": "hand hygiene",
                    "es": "higiene de manos"
                },
                {
                    "en": "sterile",
                    "es": "estéril"
                },
                {
                    "en": "mask",
                    "es": "cubrebocas"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "medicina-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Diabetes y control de glucosa",
            "icono": "bi-droplet-half",
            "descripcion": "Explica el control de la glucosa y el uso de insulina.",
            "vocab": [
                {
                    "en": "blood sugar",
                    "es": "glucosa en sangre"
                },
                {
                    "en": "insulin",
                    "es": "insulina"
                },
                {
                    "en": "diabetes",
                    "es": "diabetes"
                },
                {
                    "en": "check-up",
                    "es": "revisión"
                }
            ],
            "forma": "portapapeles",
            "xp": 20
        },
        {
            "id": "medicina-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Explicar un procedimiento",
            "icono": "bi-clipboard-check",
            "descripcion": "Explica un procedimiento, la anestesia y la recuperación.",
            "vocab": [
                {
                    "en": "procedure",
                    "es": "procedimiento"
                },
                {
                    "en": "consent form",
                    "es": "formato de consentimiento"
                },
                {
                    "en": "anesthesia",
                    "es": "anestesia"
                },
                {
                    "en": "recovery",
                    "es": "recuperación"
                }
            ],
            "forma": "corazon",
            "xp": 20
        },
        {
            "id": "medicina-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Infecciones y antibióticos",
            "icono": "bi-virus",
            "descripcion": "Distingue virus y bacterias y explica el uso de antibióticos.",
            "vocab": [
                {
                    "en": "infection",
                    "es": "infección"
                },
                {
                    "en": "virus",
                    "es": "virus"
                },
                {
                    "en": "antibiotic",
                    "es": "antibiótico"
                },
                {
                    "en": "bacteria",
                    "es": "bacterias"
                }
            ],
            "forma": "capsula",
            "xp": 20
        },
        {
            "id": "medicina-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Salud mental",
            "icono": "bi-emoji-neutral",
            "descripcion": "Habla con empatía sobre estrés, ansiedad y terapia.",
            "vocab": [
                {
                    "en": "stress",
                    "es": "estrés"
                },
                {
                    "en": "anxiety",
                    "es": "ansiedad"
                },
                {
                    "en": "therapy",
                    "es": "terapia"
                },
                {
                    "en": "depression",
                    "es": "depresión"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "medicina-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Embarazo y control prenatal",
            "icono": "bi-gender-female",
            "descripcion": "Acompaña el control prenatal y explica los estudios.",
            "vocab": [
                {
                    "en": "ultrasound",
                    "es": "ultrasonido"
                },
                {
                    "en": "due date",
                    "es": "fecha probable de parto"
                },
                {
                    "en": "pregnancy",
                    "es": "embarazo"
                },
                {
                    "en": "midwife",
                    "es": "partera"
                }
            ],
            "forma": "portapapeles",
            "xp": 20
        },
        {
            "id": "medicina-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Radiología e imagen",
            "icono": "bi-camera",
            "descripcion": "Prepara al paciente para estudios de imagen.",
            "vocab": [
                {
                    "en": "radiologist",
                    "es": "radiólogo(a)"
                },
                {
                    "en": "MRI",
                    "es": "resonancia magnética"
                },
                {
                    "en": "scan",
                    "es": "estudio de imagen"
                },
                {
                    "en": "X-ray",
                    "es": "radiografía"
                }
            ],
            "forma": "corazon",
            "xp": 20
        },
        {
            "id": "medicina-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Prevención y educación al paciente",
            "icono": "bi-megaphone",
            "descripcion": "Explica factores de riesgo y la importancia de la detección temprana.",
            "vocab": [
                {
                    "en": "risk factor",
                    "es": "factor de riesgo"
                },
                {
                    "en": "screening",
                    "es": "detección oportuna"
                },
                {
                    "en": "lifestyle",
                    "es": "estilo de vida"
                },
                {
                    "en": "prevention",
                    "es": "prevención"
                }
            ],
            "forma": "capsula",
            "xp": 20
        },
        {
            "id": "medicina-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Enfermería en hospitalización",
            "icono": "bi-hospital-fill",
            "descripcion": "Coordina cuidados de enfermería y el alta del paciente.",
            "vocab": [
                {
                    "en": "IV drip",
                    "es": "suero intravenoso"
                },
                {
                    "en": "bed rest",
                    "es": "reposo en cama"
                },
                {
                    "en": "discharge",
                    "es": "alta"
                },
                {
                    "en": "bedpan",
                    "es": "cómodo"
                }
            ],
            "forma": "escudo",
            "xp": 20
        },
        {
            "id": "medicina-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Reportar un caso en sesión clínica",
            "icono": "bi-journal-medical",
            "descripcion": "Resume el motivo de consulta y los hallazgos de un caso.",
            "vocab": [
                {
                    "en": "admitted",
                    "es": "ingresado"
                },
                {
                    "en": "chief complaint",
                    "es": "motivo de consulta"
                },
                {
                    "en": "findings",
                    "es": "hallazgos"
                },
                {
                    "en": "outcome",
                    "es": "evolución"
                }
            ],
            "forma": "portapapeles",
            "xp": 20
        },
        {
            "id": "medicina-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Comunicar malas noticias",
            "icono": "bi-chat-heart",
            "descripcion": "Comunica un pronóstico difícil con empatía y claridad.",
            "vocab": [
                {
                    "en": "prognosis",
                    "es": "pronóstico"
                },
                {
                    "en": "palliative care",
                    "es": "cuidados paliativos"
                },
                {
                    "en": "support",
                    "es": "apoyo"
                },
                {
                    "en": "terminal",
                    "es": "terminal"
                }
            ],
            "forma": "cruz",
            "xp": 25
        },
        {
            "id": "medicina-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Sistema respiratorio",
            "icono": "bi-lungs",
            "descripcion": "Evalúa la respiración y comunica la saturación de oxígeno.",
            "vocab": [
                {
                    "en": "oxygen saturation",
                    "es": "saturación de oxígeno"
                },
                {
                    "en": "shortness of breath",
                    "es": "falta de aire"
                },
                {
                    "en": "wheezing",
                    "es": "sibilancias"
                },
                {
                    "en": "inhaler",
                    "es": "inhalador"
                }
            ],
            "forma": "corazon",
            "xp": 25
        },
        {
            "id": "medicina-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Incidentes y errores de medicación",
            "icono": "bi-exclamation-triangle",
            "descripcion": "Reporta un evento adverso con lenguaje objetivo.",
            "vocab": [
                {
                    "en": "incident report",
                    "es": "reporte de incidente"
                },
                {
                    "en": "adverse event",
                    "es": "evento adverso"
                },
                {
                    "en": "near miss",
                    "es": "cuasi accidente"
                },
                {
                    "en": "protocol",
                    "es": "protocolo"
                }
            ],
            "forma": "capsula",
            "xp": 25
        },
        {
            "id": "medicina-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Cirugía y quirófano",
            "icono": "bi-scissors",
            "descripcion": "Describe los pasos de una cirugía y los cuidados posteriores.",
            "vocab": [
                {
                    "en": "incision",
                    "es": "incisión"
                },
                {
                    "en": "stitches",
                    "es": "puntos de sutura"
                },
                {
                    "en": "scalpel",
                    "es": "bisturí"
                },
                {
                    "en": "surgical team",
                    "es": "equipo quirúrgico"
                }
            ],
            "forma": "escudo",
            "xp": 25
        },
        {
            "id": "medicina-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Urgencias traumatológicas",
            "icono": "bi-bandaid-fill",
            "descripcion": "Atiende fracturas y esguinces y explica la inmovilización.",
            "vocab": [
                {
                    "en": "fracture",
                    "es": "fractura"
                },
                {
                    "en": "sprain",
                    "es": "esguince"
                },
                {
                    "en": "cast",
                    "es": "yeso"
                },
                {
                    "en": "splint",
                    "es": "férula"
                }
            ],
            "forma": "portapapeles",
            "xp": 25
        },
        {
            "id": "medicina-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Ética y confidencialidad",
            "icono": "bi-incognito",
            "descripcion": "Protege la privacidad del paciente y obtén su consentimiento.",
            "vocab": [
                {
                    "en": "privacy",
                    "es": "privacidad"
                },
                {
                    "en": "informed consent",
                    "es": "consentimiento informado"
                },
                {
                    "en": "confidentiality",
                    "es": "confidencialidad"
                },
                {
                    "en": "disclosure",
                    "es": "divulgación"
                }
            ],
            "forma": "corazon",
            "xp": 25
        },
        {
            "id": "medicina-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Entrega de pacientes (SBAR)",
            "icono": "bi-arrow-left-right",
            "descripcion": "Entrega un paciente con el formato situación, antecedentes, evaluación y recomendación.",
            "vocab": [
                {
                    "en": "handoff",
                    "es": "entrega del paciente"
                },
                {
                    "en": "recommendation",
                    "es": "recomendación"
                },
                {
                    "en": "background",
                    "es": "antecedentes"
                },
                {
                    "en": "assessment",
                    "es": "evaluación"
                }
            ],
            "forma": "capsula",
            "xp": 25
        },
        {
            "id": "medicina-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Diagnóstico y tratamiento",
            "icono": "bi-prescription2",
            "descripcion": "Comunica un diagnóstico y acuerda un plan de tratamiento.",
            "vocab": [
                {
                    "en": "diagnosis",
                    "es": "diagnóstico"
                },
                {
                    "en": "follow-up",
                    "es": "seguimiento"
                },
                {
                    "en": "treatment plan",
                    "es": "plan de tratamiento"
                },
                {
                    "en": "differential",
                    "es": "diagnóstico diferencial"
                }
            ],
            "forma": "cruz",
            "xp": 30
        },
        {
            "id": "medicina-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Investigación clínica",
            "icono": "bi-graph-up",
            "descripcion": "Discute ensayos clínicos y la solidez de la evidencia.",
            "vocab": [
                {
                    "en": "clinical trial",
                    "es": "ensayo clínico"
                },
                {
                    "en": "placebo",
                    "es": "placebo"
                },
                {
                    "en": "evidence",
                    "es": "evidencia"
                },
                {
                    "en": "sample size",
                    "es": "tamaño de muestra"
                }
            ],
            "forma": "corazon",
            "xp": 30
        },
        {
            "id": "medicina-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Presentar un caso clínico",
            "icono": "bi-person-video3",
            "descripcion": "Presenta un caso ante colegas con un razonamiento clínico claro.",
            "vocab": [
                {
                    "en": "workup",
                    "es": "abordaje diagnóstico"
                },
                {
                    "en": "rule out",
                    "es": "descartar"
                },
                {
                    "en": "impression",
                    "es": "impresión diagnóstica"
                },
                {
                    "en": "case presentation",
                    "es": "presentación de caso"
                }
            ],
            "forma": "capsula",
            "xp": 30
        },
        {
            "id": "medicina-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Medicina basada en evidencia",
            "icono": "bi-journal-check",
            "descripcion": "Evalúa guías clínicas, sesgos y resultados de estudios.",
            "vocab": [
                {
                    "en": "guideline",
                    "es": "guía clínica"
                },
                {
                    "en": "bias",
                    "es": "sesgo"
                },
                {
                    "en": "meta-analysis",
                    "es": "metaanálisis"
                },
                {
                    "en": "endpoint",
                    "es": "variable de resultado"
                }
            ],
            "forma": "escudo",
            "xp": 30
        },
        {
            "id": "medicina-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Salud pública y epidemiología",
            "icono": "bi-globe",
            "descripcion": "Analiza brotes, incidencia y campañas de vacunación.",
            "vocab": [
                {
                    "en": "outbreak",
                    "es": "brote"
                },
                {
                    "en": "vaccination",
                    "es": "vacunación"
                },
                {
                    "en": "herd immunity",
                    "es": "inmunidad de grupo"
                },
                {
                    "en": "incidence",
                    "es": "incidencia"
                }
            ],
            "forma": "portapapeles",
            "xp": 30
        },
        {
            "id": "medicina-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Ética clínica avanzada",
            "icono": "bi-sliders",
            "descripcion": "Debate autonomía, capacidad de decisión y voluntades anticipadas.",
            "vocab": [
                {
                    "en": "autonomy",
                    "es": "autonomía"
                },
                {
                    "en": "advance directive",
                    "es": "voluntad anticipada"
                },
                {
                    "en": "capacity",
                    "es": "capacidad de decisión"
                },
                {
                    "en": "beneficence",
                    "es": "beneficencia"
                }
            ],
            "forma": "corazon",
            "xp": 30
        },
        {
            "id": "medicina-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Interconsulta y segunda opinión",
            "icono": "bi-people-fill",
            "descripcion": "Solicita una interconsulta con lenguaje formal y preciso.",
            "vocab": [
                {
                    "en": "second opinion",
                    "es": "segunda opinión"
                },
                {
                    "en": "referral letter",
                    "es": "carta de referencia"
                },
                {
                    "en": "multidisciplinary",
                    "es": "multidisciplinario"
                },
                {
                    "en": "consultation",
                    "es": "interconsulta"
                }
            ],
            "forma": "capsula",
            "xp": 30
        },
        {
            "id": "medicina-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Calidad y seguridad hospitalaria",
            "icono": "bi-clipboard-data",
            "descripcion": "Analiza auditorías e indicadores de seguridad del paciente.",
            "vocab": [
                {
                    "en": "audit",
                    "es": "auditoría"
                },
                {
                    "en": "patient safety",
                    "es": "seguridad del paciente"
                },
                {
                    "en": "compliance",
                    "es": "cumplimiento"
                },
                {
                    "en": "indicator",
                    "es": "indicador"
                }
            ],
            "forma": "escudo",
            "xp": 30
        },
        {
            "id": "medicina-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Comunicar riesgos y beneficios",
            "icono": "bi-patch-question",
            "descripcion": "Ayuda al paciente a tomar decisiones informadas.",
            "vocab": [
                {
                    "en": "trade-off",
                    "es": "balance de costo y beneficio"
                },
                {
                    "en": "benefit",
                    "es": "beneficio"
                },
                {
                    "en": "risk",
                    "es": "riesgo"
                },
                {
                    "en": "informed decision",
                    "es": "decisión informada"
                }
            ],
            "forma": "portapapeles",
            "xp": 30
        },
        {
            "id": "medicina-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Telemedicina",
            "icono": "bi-laptop",
            "descripcion": "Discute consultas a distancia y monitoreo remoto.",
            "vocab": [
                {
                    "en": "telehealth",
                    "es": "telesalud"
                },
                {
                    "en": "remote monitoring",
                    "es": "monitoreo remoto"
                },
                {
                    "en": "wearable",
                    "es": "dispositivo portátil"
                },
                {
                    "en": "video consultation",
                    "es": "videoconsulta"
                }
            ],
            "forma": "corazon",
            "xp": 30
        },
        {
            "id": "medicina-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Congresos y publicaciones médicas",
            "icono": "bi-mic",
            "descripcion": "Presenta y discute investigación en congresos médicos.",
            "vocab": [
                {
                    "en": "abstract",
                    "es": "resumen"
                },
                {
                    "en": "peer review",
                    "es": "revisión por pares"
                },
                {
                    "en": "keynote",
                    "es": "conferencia magistral"
                },
                {
                    "en": "poster",
                    "es": "cartel"
                }
            ],
            "forma": "capsula",
            "xp": 30
        },
        {
            "id": "medicina-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Urgencias y código azul",
            "icono": "bi-hospital",
            "descripcion": "Meta final: coordina una emergencia con el equipo médico en inglés.",
            "vocab": [
                {
                    "en": "CPR",
                    "es": "reanimación cardiopulmonar"
                },
                {
                    "en": "stable condition",
                    "es": "condición estable"
                },
                {
                    "en": "emergency room",
                    "es": "sala de urgencias"
                },
                {
                    "en": "code blue",
                    "es": "código azul"
                }
            ],
            "forma": "cruz",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Línea de pulso (ECG): tramo plano, latido en el centro y llegada al siguiente nodo
    function dibujarConector(x1, x2) {
        const s = x2 >= x1 ? 1 : -1;
        const inicio = (x1 + x2) / 2 - 14 * s;
        return `<path class="linea anim" d="M${x1} 0 V30 H${inicio} l${6 * s} -4 l${4 * s} 4 l${4 * s} -22 l${5 * s} 40 l${4 * s} -24 l${5 * s} 6 H${x2} V60"/>`;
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
