/* ==========================================================
   SHIFTLY · RUTA DE GASTRONOMÍA
   Árbol de lecciones gamificado. El progreso y las lecciones
   personalizadas se guardan en la base de datos (shiftly-servidor.js);
   "shiftly_progreso_gastronomia" en localStorage es solo la copia de la página:
   { [usuario]: { completadas, personalizadas, actualizado } }
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==========================================================
    // 1. CONFIGURACIÓN DE LA CARRERA
    // ==========================================================
    const STORAGE_KEY = "shiftly_progreso_gastronomia";
    const SESSION_KEY = "shiftly_usuario_activo";
    const AREA = {
        "slug": "gastronomia",
        "nombre": "Gastronomía",
        "icono": "bi-cup-hot",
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
                    "id": "gastronomia-examen-1",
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
                    "id": "gastronomia-examen-2",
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
                    "id": "gastronomia-examen-3",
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
                    "id": "gastronomia-examen-4",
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
                    "id": "gastronomia-examen-5",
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
        "gorro": {
            "nombre": "Gorro de chef",
            "els": "<path d=\"M32 52 C10 52 8 22 30 22 C30 4 54 0 60 14 C66 0 90 4 90 22 C112 22 110 52 88 52 V78 H32 Z\"/>",
            "det": "<rect x=\"34\" y=\"62\" width=\"52\" height=\"6\" rx=\"3\"/>",
            "cx": 60,
            "cy": 33
        },
        "olla": {
            "nombre": "Olla",
            "els": "<path d=\"M14 30 H106 V62 C106 74 98 80 86 80 H34 C22 80 14 74 14 62 Z\"/><rect x=\"2\" y=\"36\" width=\"16\" height=\"10\" rx=\"5\"/><rect x=\"102\" y=\"36\" width=\"16\" height=\"10\" rx=\"5\"/><path d=\"M22 30 C22 12 98 12 98 30 Z\"/><rect x=\"54\" y=\"6\" width=\"12\" height=\"8\" rx=\"4\"/>",
            "det": "<rect x=\"24\" y=\"38\" width=\"72\" height=\"5\" rx=\"2.5\"/>",
            "cx": 60,
            "cy": 59
        },
        "sarten": {
            "nombre": "Sartén",
            "els": "<circle cx=\"46\" cy=\"44\" r=\"36\"/><rect x=\"78\" y=\"38\" width=\"40\" height=\"12\" rx=\"6\"/>",
            "det": "<circle class=\"trazo\" cx=\"46\" cy=\"44\" r=\"26\"/>",
            "cx": 46,
            "cy": 44
        },
        "cloche": {
            "nombre": "Campana de servicio (cloche)",
            "els": "<path d=\"M12 66 C12 24 108 24 108 66 Z\"/><rect x=\"4\" y=\"66\" width=\"112\" height=\"12\" rx=\"6\"/><circle cx=\"60\" cy=\"20\" r=\"8\"/>",
            "det": "<path class=\"trazo\" d=\"M28 56 C30 46 38 38 50 35\"/>",
            "cx": 60,
            "cy": 52
        },
        "plato": {
            "nombre": "Plato y cubiertos",
            "els": "<circle cx=\"60\" cy=\"44\" r=\"38\"/><rect x=\"4\" y=\"12\" width=\"8\" height=\"64\" rx=\"4\"/><rect x=\"108\" y=\"12\" width=\"8\" height=\"64\" rx=\"4\"/>",
            "det": "<circle class=\"trazo\" cx=\"60\" cy=\"44\" r=\"27\"/>",
            "cx": 60,
            "cy": 44
        }
    };

    const ICONOS = ["bi-people", "bi-tools", "bi-apple", "bi-house", "bi-speedometer", "bi-emoji-smile", "bi-basket", "bi-fire", "bi-cup-hot", "bi-journal-text", "bi-egg", "bi-water", "bi-basket3", "bi-cake2", "bi-cup", "bi-droplet", "bi-pencil-square", "bi-clock", "bi-egg-fried", "bi-scissors", "bi-flower1", "bi-basket2", "bi-star", "bi-exclamation-octagon", "bi-calculator", "bi-globe", "bi-truck", "bi-heart", "bi-cup-straw", "bi-wrench", "bi-calendar-check", "bi-chat-square-text", "bi-shield-check", "bi-clipboard-check", "bi-layout-text-window", "bi-balloon", "bi-snow", "bi-person-badge", "bi-palette", "bi-recycle", "bi-briefcase", "bi-star-half", "bi-lightbulb", "bi-people-fill", "bi-bank", "bi-clipboard-data", "bi-trophy", "bi-shop", "bi-bell-fill"];

    const LECCIONES_BASE = [
        {
            "id": "gastronomia-001",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "La brigada de cocina",
            "icono": "bi-people",
            "descripcion": "Preséntate y conoce los puestos de la brigada.",
            "vocab": [
                {
                    "en": "chef",
                    "es": "chef"
                },
                {
                    "en": "cook",
                    "es": "cocinero(a)"
                },
                {
                    "en": "dishwasher",
                    "es": "lavaplatos"
                },
                {
                    "en": "waiter",
                    "es": "mesero"
                }
            ],
            "forma": "gorro",
            "xp": 10
        },
        {
            "id": "gastronomia-002",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Utensilios de cocina",
            "icono": "bi-tools",
            "descripcion": "Nombra los utensilios básicos de la cocina.",
            "vocab": [
                {
                    "en": "knife",
                    "es": "cuchillo"
                },
                {
                    "en": "pan",
                    "es": "sartén"
                },
                {
                    "en": "spoon",
                    "es": "cuchara"
                },
                {
                    "en": "cutting board",
                    "es": "tabla de picar"
                }
            ],
            "forma": "olla",
            "xp": 10
        },
        {
            "id": "gastronomia-003",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Frutas y verduras",
            "icono": "bi-apple",
            "descripcion": "Nombra frutas y verduras frescas del mercado.",
            "vocab": [
                {
                    "en": "tomato",
                    "es": "jitomate"
                },
                {
                    "en": "onion",
                    "es": "cebolla"
                },
                {
                    "en": "lemon",
                    "es": "limón"
                },
                {
                    "en": "carrot",
                    "es": "zanahoria"
                }
            ],
            "forma": "sarten",
            "xp": 10
        },
        {
            "id": "gastronomia-004",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "La cocina y sus áreas",
            "icono": "bi-house",
            "descripcion": "Ubica las zonas y equipos de una cocina profesional.",
            "vocab": [
                {
                    "en": "fridge",
                    "es": "refrigerador"
                },
                {
                    "en": "oven",
                    "es": "horno"
                },
                {
                    "en": "sink",
                    "es": "fregadero"
                },
                {
                    "en": "pantry",
                    "es": "despensa"
                }
            ],
            "forma": "cloche",
            "xp": 10
        },
        {
            "id": "gastronomia-005",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Números, pesos y medidas",
            "icono": "bi-speedometer",
            "descripcion": "Usa números y medidas para las cantidades.",
            "vocab": [
                {
                    "en": "cup",
                    "es": "taza"
                },
                {
                    "en": "gram",
                    "es": "gramo"
                },
                {
                    "en": "liter",
                    "es": "litro"
                },
                {
                    "en": "teaspoon",
                    "es": "cucharadita"
                }
            ],
            "forma": "plato",
            "xp": 10
        },
        {
            "id": "gastronomia-006",
            "nivel": "A1",
            "etapa": 1,
            "titulo": "Sabores y texturas",
            "icono": "bi-emoji-smile",
            "descripcion": "Describe sabores y texturas básicos.",
            "vocab": [
                {
                    "en": "sweet",
                    "es": "dulce"
                },
                {
                    "en": "salty",
                    "es": "salado"
                },
                {
                    "en": "sour",
                    "es": "ácido"
                },
                {
                    "en": "crunchy",
                    "es": "crujiente"
                }
            ],
            "forma": "olla",
            "xp": 10
        },
        {
            "id": "gastronomia-007",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Mise en place",
            "icono": "bi-basket",
            "descripcion": "Organiza tu estación de trabajo antes del servicio.",
            "vocab": [
                {
                    "en": "chop",
                    "es": "picar"
                },
                {
                    "en": "prep list",
                    "es": "lista de preparación"
                },
                {
                    "en": "station",
                    "es": "estación"
                },
                {
                    "en": "peel",
                    "es": "pelar"
                }
            ],
            "forma": "gorro",
            "xp": 15
        },
        {
            "id": "gastronomia-008",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Verbos de cocina",
            "icono": "bi-fire",
            "descripcion": "Sigue y da instrucciones con verbos de cocina.",
            "vocab": [
                {
                    "en": "boil",
                    "es": "hervir"
                },
                {
                    "en": "mix",
                    "es": "mezclar"
                },
                {
                    "en": "fry",
                    "es": "freír"
                },
                {
                    "en": "bake",
                    "es": "hornear"
                }
            ],
            "forma": "olla",
            "xp": 15
        },
        {
            "id": "gastronomia-009",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Caldos y salsas",
            "icono": "bi-cup-hot",
            "descripcion": "Prepara caldos base y salsas madre.",
            "vocab": [
                {
                    "en": "stock",
                    "es": "caldo"
                },
                {
                    "en": "sauce",
                    "es": "salsa"
                },
                {
                    "en": "simmer",
                    "es": "cocer a fuego lento"
                },
                {
                    "en": "strain",
                    "es": "colar"
                }
            ],
            "forma": "sarten",
            "xp": 15
        },
        {
            "id": "gastronomia-010",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Seguir una receta",
            "icono": "bi-journal-text",
            "descripcion": "Lee una receta y sigue sus pasos en orden.",
            "vocab": [
                {
                    "en": "recipe",
                    "es": "receta"
                },
                {
                    "en": "ingredients",
                    "es": "ingredientes"
                },
                {
                    "en": "step",
                    "es": "paso"
                },
                {
                    "en": "serving",
                    "es": "porción"
                }
            ],
            "forma": "cloche",
            "xp": 15
        },
        {
            "id": "gastronomia-011",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Carnes y aves",
            "icono": "bi-egg",
            "descripcion": "Identifica cortes de carne y aves.",
            "vocab": [
                {
                    "en": "beef",
                    "es": "res"
                },
                {
                    "en": "chicken breast",
                    "es": "pechuga de pollo"
                },
                {
                    "en": "pork",
                    "es": "cerdo"
                },
                {
                    "en": "lamb",
                    "es": "cordero"
                }
            ],
            "forma": "plato",
            "xp": 15
        },
        {
            "id": "gastronomia-012",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Pescados y mariscos",
            "icono": "bi-water",
            "descripcion": "Reconoce pescados y mariscos frescos.",
            "vocab": [
                {
                    "en": "salmon",
                    "es": "salmón"
                },
                {
                    "en": "shrimp",
                    "es": "camarón"
                },
                {
                    "en": "fillet",
                    "es": "filete"
                },
                {
                    "en": "oyster",
                    "es": "ostión"
                }
            ],
            "forma": "olla",
            "xp": 15
        },
        {
            "id": "gastronomia-013",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Panadería básica",
            "icono": "bi-basket3",
            "descripcion": "Usa el vocabulario básico de la panadería.",
            "vocab": [
                {
                    "en": "dough",
                    "es": "masa"
                },
                {
                    "en": "flour",
                    "es": "harina"
                },
                {
                    "en": "yeast",
                    "es": "levadura"
                },
                {
                    "en": "knead",
                    "es": "amasar"
                }
            ],
            "forma": "sarten",
            "xp": 15
        },
        {
            "id": "gastronomia-014",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Postres y repostería",
            "icono": "bi-cake2",
            "descripcion": "Prepara y describe postres sencillos.",
            "vocab": [
                {
                    "en": "whisk",
                    "es": "batir"
                },
                {
                    "en": "cream",
                    "es": "crema"
                },
                {
                    "en": "chocolate",
                    "es": "chocolate"
                },
                {
                    "en": "icing",
                    "es": "betún"
                }
            ],
            "forma": "cloche",
            "xp": 15
        },
        {
            "id": "gastronomia-015",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Bebidas y café",
            "icono": "bi-cup",
            "descripcion": "Prepara y ofrece bebidas calientes y frías.",
            "vocab": [
                {
                    "en": "espresso",
                    "es": "espresso"
                },
                {
                    "en": "juice",
                    "es": "jugo"
                },
                {
                    "en": "tea",
                    "es": "té"
                },
                {
                    "en": "smoothie",
                    "es": "licuado"
                }
            ],
            "forma": "plato",
            "xp": 15
        },
        {
            "id": "gastronomia-016",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Limpieza de la cocina",
            "icono": "bi-droplet",
            "descripcion": "Sigue la rutina de limpieza y desinfección.",
            "vocab": [
                {
                    "en": "sanitize",
                    "es": "desinfectar"
                },
                {
                    "en": "apron",
                    "es": "mandil"
                },
                {
                    "en": "trash",
                    "es": "basura"
                },
                {
                    "en": "mop",
                    "es": "trapear"
                }
            ],
            "forma": "olla",
            "xp": 15
        },
        {
            "id": "gastronomia-017",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Tomar la orden",
            "icono": "bi-pencil-square",
            "descripcion": "Toma la orden en sala y la pasa a cocina.",
            "vocab": [
                {
                    "en": "order",
                    "es": "orden"
                },
                {
                    "en": "menu",
                    "es": "menú"
                },
                {
                    "en": "table",
                    "es": "mesa"
                },
                {
                    "en": "bill",
                    "es": "cuenta"
                }
            ],
            "forma": "sarten",
            "xp": 15
        },
        {
            "id": "gastronomia-018",
            "nivel": "A2",
            "etapa": 2,
            "titulo": "Horarios y turnos",
            "icono": "bi-clock",
            "descripcion": "Habla de turnos, horarios y descansos del equipo.",
            "vocab": [
                {
                    "en": "lunch service",
                    "es": "servicio de comida"
                },
                {
                    "en": "day off",
                    "es": "día de descanso"
                },
                {
                    "en": "break",
                    "es": "descanso"
                },
                {
                    "en": "closing time",
                    "es": "hora de cierre"
                }
            ],
            "forma": "cloche",
            "xp": 15
        },
        {
            "id": "gastronomia-019",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Técnicas de cocción",
            "icono": "bi-egg-fried",
            "descripcion": "Explica técnicas de cocción y cuándo usarlas.",
            "vocab": [
                {
                    "en": "roast",
                    "es": "rostizar"
                },
                {
                    "en": "steam",
                    "es": "cocer al vapor"
                },
                {
                    "en": "grill",
                    "es": "asar a la parrilla"
                },
                {
                    "en": "braise",
                    "es": "brasear"
                }
            ],
            "forma": "gorro",
            "xp": 20
        },
        {
            "id": "gastronomia-020",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cortes con cuchillo",
            "icono": "bi-scissors",
            "descripcion": "Describe los cortes clásicos de la cocina.",
            "vocab": [
                {
                    "en": "dice",
                    "es": "cortar en cubos"
                },
                {
                    "en": "slice",
                    "es": "rebanar"
                },
                {
                    "en": "julienne",
                    "es": "juliana"
                },
                {
                    "en": "mince",
                    "es": "picar finamente"
                }
            ],
            "forma": "olla",
            "xp": 20
        },
        {
            "id": "gastronomia-021",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Especias y hierbas",
            "icono": "bi-flower1",
            "descripcion": "Usa especias y hierbas para dar sabor.",
            "vocab": [
                {
                    "en": "cumin",
                    "es": "comino"
                },
                {
                    "en": "basil",
                    "es": "albahaca"
                },
                {
                    "en": "pepper",
                    "es": "pimienta"
                },
                {
                    "en": "oregano",
                    "es": "orégano"
                }
            ],
            "forma": "sarten",
            "xp": 20
        },
        {
            "id": "gastronomia-022",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Ingredientes y despensa",
            "icono": "bi-basket2",
            "descripcion": "Controla el inventario y la rotación de la despensa.",
            "vocab": [
                {
                    "en": "inventory",
                    "es": "inventario"
                },
                {
                    "en": "supplier",
                    "es": "proveedor"
                },
                {
                    "en": "expiry date",
                    "es": "fecha de caducidad"
                },
                {
                    "en": "stock rotation",
                    "es": "rotación de existencias"
                }
            ],
            "forma": "cloche",
            "xp": 20
        },
        {
            "id": "gastronomia-023",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cocina mexicana",
            "icono": "bi-star",
            "descripcion": "Explica platillos y técnicas de la cocina mexicana.",
            "vocab": [
                {
                    "en": "tortilla",
                    "es": "tortilla"
                },
                {
                    "en": "chili",
                    "es": "chile"
                },
                {
                    "en": "corn",
                    "es": "maíz"
                },
                {
                    "en": "mole",
                    "es": "mole"
                }
            ],
            "forma": "plato",
            "xp": 20
        },
        {
            "id": "gastronomia-024",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Alergias e intolerancias",
            "icono": "bi-exclamation-octagon",
            "descripcion": "Atiende alergias alimentarias con seguridad.",
            "vocab": [
                {
                    "en": "allergy",
                    "es": "alergia"
                },
                {
                    "en": "gluten",
                    "es": "gluten"
                },
                {
                    "en": "peanuts",
                    "es": "cacahuates"
                },
                {
                    "en": "dairy",
                    "es": "lácteos"
                }
            ],
            "forma": "olla",
            "xp": 20
        },
        {
            "id": "gastronomia-025",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Costos y porciones",
            "icono": "bi-calculator",
            "descripcion": "Calcula el costo de un platillo y controla las porciones.",
            "vocab": [
                {
                    "en": "food cost",
                    "es": "costo de alimentos"
                },
                {
                    "en": "portion",
                    "es": "porción"
                },
                {
                    "en": "profit",
                    "es": "ganancia"
                },
                {
                    "en": "waste",
                    "es": "merma"
                }
            ],
            "forma": "sarten",
            "xp": 20
        },
        {
            "id": "gastronomia-026",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cocina internacional",
            "icono": "bi-globe",
            "descripcion": "Describe platillos famosos de otros países.",
            "vocab": [
                {
                    "en": "pasta",
                    "es": "pasta"
                },
                {
                    "en": "sushi",
                    "es": "sushi"
                },
                {
                    "en": "curry",
                    "es": "curry"
                },
                {
                    "en": "paella",
                    "es": "paella"
                }
            ],
            "forma": "cloche",
            "xp": 20
        },
        {
            "id": "gastronomia-027",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Recibir mercancía",
            "icono": "bi-truck",
            "descripcion": "Revisa entregas y reporta faltantes al proveedor.",
            "vocab": [
                {
                    "en": "delivery",
                    "es": "entrega"
                },
                {
                    "en": "invoice",
                    "es": "factura"
                },
                {
                    "en": "damaged",
                    "es": "dañado"
                },
                {
                    "en": "shortage",
                    "es": "faltante"
                }
            ],
            "forma": "plato",
            "xp": 20
        },
        {
            "id": "gastronomia-028",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Cocina saludable",
            "icono": "bi-heart",
            "descripcion": "Adapta platillos a dietas saludables.",
            "vocab": [
                {
                    "en": "vegan",
                    "es": "vegano"
                },
                {
                    "en": "low-fat",
                    "es": "bajo en grasa"
                },
                {
                    "en": "whole grain",
                    "es": "grano entero"
                },
                {
                    "en": "protein",
                    "es": "proteína"
                }
            ],
            "forma": "olla",
            "xp": 20
        },
        {
            "id": "gastronomia-029",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Vinos y maridaje",
            "icono": "bi-cup-straw",
            "descripcion": "Recomienda vinos y bebidas para cada platillo.",
            "vocab": [
                {
                    "en": "pairing",
                    "es": "maridaje"
                },
                {
                    "en": "red wine",
                    "es": "vino tinto"
                },
                {
                    "en": "sommelier",
                    "es": "sumiller"
                },
                {
                    "en": "dry",
                    "es": "seco"
                }
            ],
            "forma": "sarten",
            "xp": 20
        },
        {
            "id": "gastronomia-030",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Equipos y mantenimiento",
            "icono": "bi-wrench",
            "descripcion": "Reporta fallas en los equipos de cocina.",
            "vocab": [
                {
                    "en": "freezer",
                    "es": "congelador"
                },
                {
                    "en": "blender",
                    "es": "licuadora"
                },
                {
                    "en": "repair",
                    "es": "reparación"
                },
                {
                    "en": "broken",
                    "es": "descompuesto"
                }
            ],
            "forma": "cloche",
            "xp": 20
        },
        {
            "id": "gastronomia-031",
            "nivel": "B1",
            "etapa": 3,
            "titulo": "Reservaciones y recepción",
            "icono": "bi-calendar-check",
            "descripcion": "Atiende reservaciones por teléfono y en la entrada.",
            "vocab": [
                {
                    "en": "reservation",
                    "es": "reservación"
                },
                {
                    "en": "host",
                    "es": "anfitrión"
                },
                {
                    "en": "guest",
                    "es": "invitado"
                },
                {
                    "en": "waiting list",
                    "es": "lista de espera"
                }
            ],
            "forma": "plato",
            "xp": 20
        },
        {
            "id": "gastronomia-032",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Quejas de clientes",
            "icono": "bi-chat-square-text",
            "descripcion": "Atiende quejas con cortesía y ofrece soluciones.",
            "vocab": [
                {
                    "en": "complaint",
                    "es": "queja"
                },
                {
                    "en": "refund",
                    "es": "reembolso"
                },
                {
                    "en": "apologize",
                    "es": "disculparse"
                },
                {
                    "en": "compensation",
                    "es": "compensación"
                }
            ],
            "forma": "gorro",
            "xp": 25
        },
        {
            "id": "gastronomia-033",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Seguridad alimentaria",
            "icono": "bi-shield-check",
            "descripcion": "Aplica las normas de higiene y temperatura de los alimentos.",
            "vocab": [
                {
                    "en": "cross-contamination",
                    "es": "contaminación cruzada"
                },
                {
                    "en": "food safety",
                    "es": "inocuidad alimentaria"
                },
                {
                    "en": "thermometer",
                    "es": "termómetro"
                },
                {
                    "en": "hairnet",
                    "es": "cofia"
                }
            ],
            "forma": "olla",
            "xp": 25
        },
        {
            "id": "gastronomia-034",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Sistema HACCP",
            "icono": "bi-clipboard-check",
            "descripcion": "Explica puntos críticos de control y registros.",
            "vocab": [
                {
                    "en": "critical control point",
                    "es": "punto crítico de control"
                },
                {
                    "en": "log",
                    "es": "bitácora"
                },
                {
                    "en": "corrective action",
                    "es": "acción correctiva"
                },
                {
                    "en": "hazard",
                    "es": "peligro"
                }
            ],
            "forma": "sarten",
            "xp": 25
        },
        {
            "id": "gastronomia-035",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Diseño de menú",
            "icono": "bi-layout-text-window",
            "descripcion": "Diseña un menú equilibrado y atractivo.",
            "vocab": [
                {
                    "en": "seasonal",
                    "es": "de temporada"
                },
                {
                    "en": "starter",
                    "es": "entrada"
                },
                {
                    "en": "main course",
                    "es": "plato fuerte"
                },
                {
                    "en": "tasting menu",
                    "es": "menú degustación"
                }
            ],
            "forma": "cloche",
            "xp": 25
        },
        {
            "id": "gastronomia-036",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Eventos y banquetes",
            "icono": "bi-balloon",
            "descripcion": "Coordina eventos, banquetes y servicios de catering.",
            "vocab": [
                {
                    "en": "catering",
                    "es": "servicio de banquetes"
                },
                {
                    "en": "buffet",
                    "es": "bufé"
                },
                {
                    "en": "headcount",
                    "es": "número de invitados"
                },
                {
                    "en": "venue",
                    "es": "sede"
                }
            ],
            "forma": "plato",
            "xp": 25
        },
        {
            "id": "gastronomia-037",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Conservación de alimentos",
            "icono": "bi-snow",
            "descripcion": "Explica métodos para conservar los alimentos.",
            "vocab": [
                {
                    "en": "vacuum-sealed",
                    "es": "empacado al vacío"
                },
                {
                    "en": "thaw",
                    "es": "descongelar"
                },
                {
                    "en": "shelf life",
                    "es": "vida útil"
                },
                {
                    "en": "pickle",
                    "es": "encurtir"
                }
            ],
            "forma": "olla",
            "xp": 25
        },
        {
            "id": "gastronomia-038",
            "nivel": "B2",
            "etapa": 4,
            "titulo": "Liderar la cocina",
            "icono": "bi-person-badge",
            "descripcion": "Asigna tareas y da retroalimentación a la brigada.",
            "vocab": [
                {
                    "en": "sous chef",
                    "es": "subchef"
                },
                {
                    "en": "feedback",
                    "es": "retroalimentación"
                },
                {
                    "en": "delegate",
                    "es": "delegar"
                },
                {
                    "en": "training",
                    "es": "capacitación"
                }
            ],
            "forma": "sarten",
            "xp": 25
        },
        {
            "id": "gastronomia-039",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Emplatado",
            "icono": "bi-egg",
            "descripcion": "Presenta un plato con técnica y criterio estético.",
            "vocab": [
                {
                    "en": "plating",
                    "es": "emplatado"
                },
                {
                    "en": "garnish",
                    "es": "guarnición"
                },
                {
                    "en": "drizzle",
                    "es": "rociar"
                },
                {
                    "en": "negative space",
                    "es": "espacio vacío"
                }
            ],
            "forma": "gorro",
            "xp": 30
        },
        {
            "id": "gastronomia-040",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Cocina de autor",
            "icono": "bi-palette",
            "descripcion": "Defiende tu propuesta culinaria y tu identidad como chef.",
            "vocab": [
                {
                    "en": "signature dish",
                    "es": "platillo insignia"
                },
                {
                    "en": "fusion",
                    "es": "fusión"
                },
                {
                    "en": "terroir",
                    "es": "terruño"
                },
                {
                    "en": "concept",
                    "es": "concepto"
                }
            ],
            "forma": "olla",
            "xp": 30
        },
        {
            "id": "gastronomia-041",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Gastronomía sostenible",
            "icono": "bi-recycle",
            "descripcion": "Debate prácticas sostenibles en la cocina profesional.",
            "vocab": [
                {
                    "en": "sustainable",
                    "es": "sostenible"
                },
                {
                    "en": "food waste",
                    "es": "desperdicio de alimentos"
                },
                {
                    "en": "locally sourced",
                    "es": "de origen local"
                },
                {
                    "en": "compost",
                    "es": "composta"
                }
            ],
            "forma": "sarten",
            "xp": 30
        },
        {
            "id": "gastronomia-042",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Gestión de restaurante",
            "icono": "bi-briefcase",
            "descripcion": "Analiza la rentabilidad y la operación de un restaurante.",
            "vocab": [
                {
                    "en": "revenue",
                    "es": "ingresos"
                },
                {
                    "en": "overhead",
                    "es": "gastos fijos"
                },
                {
                    "en": "margin",
                    "es": "margen"
                },
                {
                    "en": "forecast",
                    "es": "pronóstico"
                }
            ],
            "forma": "cloche",
            "xp": 30
        },
        {
            "id": "gastronomia-043",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Crítica gastronómica",
            "icono": "bi-star-half",
            "descripcion": "Responde a reseñas y críticas con profesionalismo.",
            "vocab": [
                {
                    "en": "review",
                    "es": "reseña"
                },
                {
                    "en": "critic",
                    "es": "crítico(a)"
                },
                {
                    "en": "rating",
                    "es": "calificación"
                },
                {
                    "en": "reputation",
                    "es": "reputación"
                }
            ],
            "forma": "plato",
            "xp": 30
        },
        {
            "id": "gastronomia-044",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Innovación y técnicas modernas",
            "icono": "bi-lightbulb",
            "descripcion": "Discute técnicas de vanguardia y su aplicación.",
            "vocab": [
                {
                    "en": "sous vide",
                    "es": "al vacío a baja temperatura"
                },
                {
                    "en": "foam",
                    "es": "espuma"
                },
                {
                    "en": "fermentation",
                    "es": "fermentación"
                },
                {
                    "en": "gel",
                    "es": "gel"
                }
            ],
            "forma": "olla",
            "xp": 30
        },
        {
            "id": "gastronomia-045",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Negociar con proveedores",
            "icono": "bi-people-fill",
            "descripcion": "Negocia precios, calidad y condiciones con proveedores.",
            "vocab": [
                {
                    "en": "negotiate",
                    "es": "negociar"
                },
                {
                    "en": "contract",
                    "es": "contrato"
                },
                {
                    "en": "bulk",
                    "es": "al mayoreo"
                },
                {
                    "en": "lead time",
                    "es": "tiempo de entrega"
                }
            ],
            "forma": "sarten",
            "xp": 30
        },
        {
            "id": "gastronomia-046",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Gastronomía y cultura",
            "icono": "bi-bank",
            "descripcion": "Analiza la cocina como patrimonio cultural.",
            "vocab": [
                {
                    "en": "heritage",
                    "es": "patrimonio"
                },
                {
                    "en": "tradition",
                    "es": "tradición"
                },
                {
                    "en": "authenticity",
                    "es": "autenticidad"
                },
                {
                    "en": "ritual",
                    "es": "ritual"
                }
            ],
            "forma": "cloche",
            "xp": 30
        },
        {
            "id": "gastronomia-047",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Consultoría gastronómica",
            "icono": "bi-clipboard-data",
            "descripcion": "Presenta recomendaciones para mejorar un negocio de alimentos.",
            "vocab": [
                {
                    "en": "benchmark",
                    "es": "punto de referencia"
                },
                {
                    "en": "streamline",
                    "es": "simplificar"
                },
                {
                    "en": "bottleneck",
                    "es": "cuello de botella"
                },
                {
                    "en": "workflow",
                    "es": "flujo de trabajo"
                }
            ],
            "forma": "plato",
            "xp": 30
        },
        {
            "id": "gastronomia-048",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Concursos culinarios",
            "icono": "bi-trophy",
            "descripcion": "Prepárate para concursos y presenta tu propuesta al jurado.",
            "vocab": [
                {
                    "en": "judge",
                    "es": "juez"
                },
                {
                    "en": "competition",
                    "es": "concurso"
                },
                {
                    "en": "presentation",
                    "es": "presentación"
                },
                {
                    "en": "criteria",
                    "es": "criterios"
                }
            ],
            "forma": "olla",
            "xp": 30
        },
        {
            "id": "gastronomia-049",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Abrir tu propio restaurante",
            "icono": "bi-shop",
            "descripcion": "Expón un plan de negocio para un restaurante nuevo.",
            "vocab": [
                {
                    "en": "business plan",
                    "es": "plan de negocio"
                },
                {
                    "en": "investor",
                    "es": "inversionista"
                },
                {
                    "en": "permit",
                    "es": "permiso"
                },
                {
                    "en": "launch",
                    "es": "lanzamiento"
                }
            ],
            "forma": "sarten",
            "xp": 30
        },
        {
            "id": "gastronomia-050",
            "nivel": "C1",
            "etapa": 5,
            "titulo": "Servicio al cliente",
            "icono": "bi-bell-fill",
            "descripcion": "Meta final: ofrece una experiencia de servicio impecable en inglés.",
            "vocab": [
                {
                    "en": "hospitality",
                    "es": "hospitalidad"
                },
                {
                    "en": "guest experience",
                    "es": "experiencia del cliente"
                },
                {
                    "en": "upsell",
                    "es": "venta sugerida"
                },
                {
                    "en": "loyalty",
                    "es": "lealtad"
                }
            ],
            "forma": "gorro",
            "xp": 50
        }
    ];

    // Patrón serpenteante (proporción del ancho del árbol)
    const PATRON_X = [0.5, 0.78, 0.5, 0.22];
    const ANCHO_NODO = 110;
    const ANCHO_ETIQUETA = 140;
    const ALTO_CONECTOR = 60;

    // Paso de receta: curva punteada con el número de paso en el centro
    function dibujarConector(x1, x2, i) {
        const mx = (x1 + x2) / 2;
        return `<path class="linea" stroke-dasharray="9 7" d="M${x1} 0 C${x1} 34, ${x2} 26, ${x2} 60"/>
                <circle class="paso" cx="${mx}" cy="30" r="11"/>
                <text class="paso-num" x="${mx}" y="34">${i + 1}</text>`;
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
