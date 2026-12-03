# -*- coding: utf-8 -*-
"""
Curso completo de Arquitectura: 50 lecciones en 5 etapas (A1 → C1).
Misma estructura que curso_sistemas.py (vocab de 4 términos y 3 frases).

Las lecciones 1, 7, 9, 19, 22, 33, 39 y 50 son las 8 del curso anterior y
conservan sus ejercicios escritos a mano (public/js/ejercicios-arquitectura.js).
"""
from curso_sistemas import S

ETAPAS_ARQUITECTURA = [6, 12, 13, 7, 12]

LECCIONES_ARQUITECTURA = [
    # ======================= ETAPA 1 · A1 (1–6) =======================
    # 1
    S("Leer planos", "bi-map",
      "Reconoce los tipos de plano y sus elementos básicos.",
      [("floor plan", "planta arquitectónica"), ("section", "corte"), ("elevation", "fachada"), ("scale", "escala")],
      [("This is the floor plan of the house.", "Esta es la planta arquitectónica de la casa."),
       ("The section and the elevation are on page two.", "El corte y la fachada están en la página dos."),
       ("The drawing is very clear.", "El dibujo es muy claro.")]),
    # 2
    S("El equipo de proyecto", "bi-people",
      "Preséntate y nombra a los profesionales de un proyecto.",
      [("architect", "arquitecto(a)"), ("engineer", "ingeniero(a)"), ("builder", "constructor(a)"), ("client", "cliente")],
      [("I am an architect from Mexico.", "Soy arquitecta de México."),
       ("Carlos is the engineer and Ana is the builder.", "Carlos es el ingeniero y Ana es la constructora."),
       ("We are a small studio.", "Somos un despacho pequeño.")]),
    # 3
    S("Partes de una casa", "bi-house",
      "Nombra los espacios y elementos de una vivienda.",
      [("kitchen", "cocina"), ("bedroom", "recámara"), ("window", "ventana"), ("roof", "techo")],
      [("The kitchen is next to the garden.", "La cocina está junto al jardín."),
       ("My bedroom has a big window.", "Mi recámara tiene una ventana grande."),
       ("The house has two floors.", "La casa tiene dos pisos.")]),
    # 4
    S("Formas y colores", "bi-palette",
      "Describe formas geométricas y colores de un diseño.",
      [("square", "cuadrado"), ("circle", "círculo"), ("triangle", "triángulo"), ("line", "línea")],
      [("The window is a square.", "La ventana es un cuadrado."),
       ("Draw a circle inside the triangle.", "Dibuja un círculo dentro del triángulo."),
       ("The wall is white and gray.", "La pared es blanca y gris.")]),
    # 5
    S("Herramientas de dibujo", "bi-pencil",
      "Nombra las herramientas para dibujar y medir.",
      [("ruler", "regla"), ("pencil", "lápiz"), ("tape measure", "cinta métrica"), ("sketchbook", "cuaderno de bocetos")],
      [("I need a ruler for this drawing.", "Necesito una regla para este dibujo."),
       ("Where is my pencil and my tape measure?", "¿Dónde están mi lápiz y mi cinta métrica?"),
       ("This is my favorite tool.", "Esta es mi herramienta favorita.")]),
    # 6
    S("La ciudad y sus edificios", "bi-buildings",
      "Nombra edificios y espacios de la ciudad.",
      [("bridge", "puente"), ("tower", "torre"), ("park", "parque"), ("museum", "museo")],
      [("The bridge is very old.", "El puente es muy antiguo."),
       ("The museum is near the park.", "El museo está cerca del parque."),
       ("My city has many tall buildings.", "Mi ciudad tiene muchos edificios altos.")]),

    # ======================= ETAPA 2 · A2 (7–18) =======================
    # 7
    S("Medidas y escalas", "bi-rulers",
      "Expresa medidas, áreas y escalas de dibujo.",
      [("meter", "metro"), ("width", "ancho"), ("height", "altura"), ("square meters", "metros cuadrados")],
      [("The table is one meter wide.", "La mesa mide un metro de ancho."),
       ("The height of the wall is three meters, and the width is five.", "La altura del muro es de tres metros y el ancho de cinco."),
       ("The apartment has ninety square meters.", "El departamento tiene noventa metros cuadrados.")]),
    # 8
    S("Instrucciones en el estudio", "bi-easel",
      "Da y sigue instrucciones de dibujo en el estudio.",
      [("draw", "dibujar"), ("print", "imprimir"), ("layer", "capa"), ("model", "maqueta")],
      [("Draw the plan in pencil first.", "Dibuja el plano primero a lápiz."),
       ("Print the drawings and check each layer.", "Imprime los dibujos y revisa cada capa."),
       ("We build a model for every project.", "Hacemos una maqueta para cada proyecto.")]),
    # 9
    S("Materiales de construcción", "bi-bricks",
      "Nombra materiales y describe sus propiedades.",
      [("concrete", "concreto"), ("brick", "ladrillo"), ("steel", "acero"), ("wood", "madera")],
      [("Concrete is strong and cheap.", "El concreto es resistente y barato."),
       ("This wall uses brick and steel.", "Este muro usa ladrillo y acero."),
       ("The floor is made of oak.", "El piso es de roble.")]),
    # 10
    S("Puertas, ventanas y escaleras", "bi-door-open",
      "Describe los elementos de circulación y aberturas.",
      [("staircase", "escalera"), ("door", "puerta"), ("balcony", "balcón"), ("hallway", "pasillo")],
      [("The staircase connects the two floors.", "La escalera conecta los dos pisos."),
       ("Each bedroom has a door to the balcony.", "Cada recámara tiene una puerta al balcón."),
       ("The entrance faces the street.", "La entrada da hacia la calle.")]),
    # 11
    S("El software de diseño", "bi-laptop",
      "Usa vocabulario básico de programas de dibujo y modelado.",
      [("file", "archivo"), ("render", "render"), ("zoom", "acercar"), ("toolbar", "barra de herramientas")],
      [("Save the file every ten minutes.", "Guarda el archivo cada diez minutos."),
       ("Zoom in to see the render better.", "Acerca la vista para ver mejor el render."),
       ("The program opens very slowly.", "El programa abre muy lento.")]),
    # 12
    S("Muebles e interiores", "bi-lamp",
      "Describe muebles y la distribución de un interior.",
      [("sofa", "sofá"), ("shelf", "repisa"), ("lighting", "iluminación"), ("carpet", "alfombra")],
      [("The sofa faces the window.", "El sofá mira hacia la ventana."),
       ("We put a shelf above the desk and soft lighting.", "Ponemos una repisa sobre el escritorio y luz suave."),
       ("The living room feels warm and bright.", "La sala se siente cálida y luminosa.")]),
    # 13
    S("El clima y el sitio", "bi-sun",
      "Describe el terreno, la orientación y el clima.",
      [("site", "terreno"), ("sunlight", "luz solar"), ("wind", "viento"), ("north", "norte")],
      [("The site is flat and green.", "El terreno es plano y verde."),
       ("The house gets sunlight in the morning and wind at night.", "La casa recibe luz solar en la mañana y viento por la noche."),
       ("The garden faces the south.", "El jardín da hacia el sur.")]),
    # 14
    S("Instalaciones básicas", "bi-plug",
      "Nombra las instalaciones de agua, luz y gas.",
      [("plumbing", "plomería"), ("pipe", "tubería"), ("electricity", "electricidad"), ("outlet", "contacto eléctrico")],
      [("The plumbing is in the bathroom wall.", "La plomería está en el muro del baño."),
       ("Put an outlet near the bed, and check the electricity.", "Pon un contacto cerca de la cama y revisa la electricidad."),
       ("The water heater is on the roof.", "El calentador está en la azotea.")]),
    # 15
    S("Visitar la obra", "bi-cone",
      "Describe lo que ves en una visita a la obra.",
      [("crane", "grúa"), ("worker", "trabajador(a)"), ("helmet", "casco"), ("foundation", "cimentación")],
      [("The crane lifts heavy materials.", "La grúa levanta materiales pesados."),
       ("Every worker wears a helmet here.", "Cada trabajador usa casco aquí."),
       ("They start the walls next week.", "Empiezan los muros la próxima semana.")]),
    # 16
    S("Presupuesto sencillo", "bi-cash-coin",
      "Habla de costos y cantidades de material.",
      [("budget", "presupuesto"), ("cost", "costo"), ("quote", "cotización"), ("price", "precio")],
      [("Our budget is very small this year.", "Nuestro presupuesto es muy pequeño este año."),
       ("The quote shows the cost of each item.", "La cotización muestra el costo de cada concepto."),
       ("We need more bags of cement.", "Necesitamos más bultos de cemento.")]),
    # 17
    S("Estilos arquitectónicos", "bi-columns",
      "Reconoce estilos arquitectónicos y sus rasgos.",
      [("modern", "moderno"), ("colonial", "colonial"), ("column", "columna"), ("arch", "arco")],
      [("This building is very modern.", "Este edificio es muy moderno."),
       ("The colonial church has a big arch.", "La iglesia colonial tiene un gran arco."),
       ("Many old houses have thick walls.", "Muchas casas antiguas tienen muros gruesos.")]),
    # 18
    S("Reuniones con el cliente", "bi-chat-dots",
      "Pregunta por las necesidades del cliente.",
      [("needs", "necesidades"), ("meeting", "reunión"), ("idea", "idea"), ("space", "espacio")],
      [("We discuss the client needs every Friday.", "Hablamos de las necesidades del cliente cada viernes."),
       ("At the meeting she shares her idea.", "En la reunión ella comparte su idea."),
       ("What do you want in the house?", "¿Qué quiere en la casa?")]),

    # ======================= ETAPA 3 · B1 (19–31) =======================
    # 19
    S("Seguridad en obra", "bi-cone-striped",
      "Explica reglas de seguridad y equipo de protección.",
      [("safety", "seguridad"), ("harness", "arnés"), ("scaffolding", "andamio"), ("hazard", "riesgo")],
      [("Safety was our main concern last month.", "La seguridad fue nuestra principal preocupación el mes pasado."),
       ("You must wear a harness on the scaffolding.", "Debes usar arnés en el andamio."),
       ("The workers checked the area before lunch.", "Los trabajadores revisaron el área antes de comer.")]),
    # 20
    S("Explicar un proceso constructivo", "bi-list-ol",
      "Describe las etapas de construcción en orden.",
      [("excavation", "excavación"), ("framing", "estructura"), ("finishing", "acabados"), ("pour", "colar")],
      [("The excavation took two weeks.", "La excavación tomó dos semanas."),
       ("After the framing, we should start the finishing.", "Después de la estructura, deberíamos empezar los acabados."),
       ("First they poured the concrete slab.", "Primero colaron la losa de concreto.")]),
    # 21
    S("Normas y permisos", "bi-file-earmark-check",
      "Explica permisos de construcción y reglamentos.",
      [("permit", "licencia de construcción"), ("building code", "reglamento de construcción"), ("inspector", "inspector(a)"),
       ("zoning", "uso de suelo")],
      [("We got the permit in March.", "Obtuvimos la licencia en marzo."),
       ("The design must follow the building code and the zoning rules.", "El diseño debe seguir el reglamento y el uso de suelo."),
       ("The city approved our plans last week.", "La ciudad aprobó nuestros planos la semana pasada.")]),
    # 22
    S("Diseño y bocetos", "bi-vector-pen",
      "Presenta ideas con bocetos y conceptos de diseño.",
      [("sketch", "boceto"), ("concept", "concepto"), ("layout", "distribución"), ("draft", "anteproyecto")],
      [("I made a quick sketch during the meeting.", "Hice un boceto rápido durante la reunión."),
       ("You should explain the concept before the layout.", "Deberías explicar el concepto antes de la distribución."),
       ("The client liked the second option.", "Al cliente le gustó la segunda opción.")]),
    # 23
    S("Diseño sustentable", "bi-tree",
      "Explica estrategias sencillas de diseño sustentable.",
      [("solar panel", "panel solar"), ("insulation", "aislamiento"), ("ventilation", "ventilación"), ("green roof", "azotea verde")],
      [("We installed a solar panel on the roof.", "Instalamos un panel solar en la azotea."),
       ("Good insulation and natural ventilation should reduce energy use.", "Un buen aislamiento y ventilación natural deberían reducir el consumo."),
       ("The building used less water last year.", "El edificio usó menos agua el año pasado.")]),
    # 24
    S("Urbanismo", "bi-signpost-split",
      "Usa vocabulario de planeación urbana.",
      [("sidewalk", "banqueta"), ("public space", "espacio público"), ("neighborhood", "barrio"), ("traffic", "tráfico")],
      [("The new sidewalk is wider than before.", "La nueva banqueta es más ancha que antes."),
       ("Every neighborhood should have a public space.", "Cada barrio debería tener un espacio público."),
       ("The city planted trees on the main avenue.", "La ciudad plantó árboles en la avenida principal.")]),
    # 25
    S("Cronograma de obra", "bi-calendar3",
      "Habla de fechas, retrasos y avances de obra.",
      [("schedule", "cronograma"), ("delay", "retraso"), ("milestone", "hito"), ("progress", "avance")],
      [("The schedule changed after the rain.", "El cronograma cambió después de la lluvia."),
       ("We had a delay, but we reached the first milestone.", "Tuvimos un retraso, pero alcanzamos el primer hito."),
       ("The roof was finished on Friday.", "El techo se terminó el viernes.")]),
    # 26
    S("Interiores y acabados", "bi-brush",
      "Describe acabados, pisos y recubrimientos.",
      [("tile", "loseta"), ("paint", "pintura"), ("ceiling", "plafón"), ("countertop", "cubierta")],
      [("We chose a gray tile for the bathroom.", "Elegimos una loseta gris para el baño."),
       ("You should paint the ceiling before the walls.", "Deberías pintar el plafón antes que los muros."),
       ("The kitchen looked bigger after the changes.", "La cocina se veía más grande después de los cambios.")]),
    # 27
    S("Topografía y terreno", "bi-geo-alt",
      "Interpreta levantamientos y pendientes del terreno.",
      [("slope", "pendiente"), ("survey", "levantamiento"), ("boundary", "lindero"), ("level", "nivel")],
      [("The slope was too steep for a garden.", "La pendiente era demasiado pronunciada para un jardín."),
       ("The survey showed the exact boundary of the lot.", "El levantamiento mostró el lindero exacto del predio."),
       ("We moved the house two meters back.", "Movimos la casa dos metros hacia atrás.")]),
    # 28
    S("Restauración de edificios", "bi-building-gear",
      "Habla de conservar y restaurar edificios históricos.",
      [("restoration", "restauración"), ("facade", "fachada principal"), ("crack", "grieta"), ("heritage", "patrimonio")],
      [("The restoration lasted almost two years.", "La restauración duró casi dos años."),
       ("Each crack in the facade must be repaired by hand.", "Cada grieta de la fachada debe repararse a mano."),
       ("The old church looked new again.", "La vieja iglesia se veía nueva otra vez.")]),
    # 29
    S("Accesibilidad universal", "bi-universal-access",
      "Diseña espacios accesibles para todas las personas.",
      [("ramp", "rampa"), ("handrail", "pasamanos"), ("elevator", "elevador"), ("accessible", "accesible")],
      [("We added a ramp at the entrance.", "Agregamos una rampa en la entrada."),
       ("Every accessible route should have a handrail.", "Toda ruta accesible debería tener un pasamanos."),
       ("The doors were too narrow for wheelchairs.", "Las puertas eran demasiado angostas para sillas de ruedas.")]),
    # 30
    S("Iluminación y acústica", "bi-lightbulb",
      "Explica decisiones de luz natural, artificial y sonido.",
      [("daylight", "luz natural"), ("glare", "deslumbramiento"), ("echo", "eco"), ("soundproof", "insonorizado")],
      [("The library gets plenty of daylight.", "La biblioteca recibe mucha luz natural."),
       ("You should avoid glare on the screens and reduce the echo.", "Deberías evitar el deslumbramiento en las pantallas y reducir el eco."),
       ("The music room needed thicker walls.", "El salón de música necesitaba muros más gruesos.")]),
    # 31
    S("Coordinar con contratistas", "bi-person-gear",
      "Da instrucciones y resuelve dudas con contratistas.",
      [("contractor", "contratista"), ("subcontractor", "subcontratista"), ("site visit", "visita de obra"), ("change order", "orden de cambio")],
      [("The contractor called me this morning.", "El contratista me llamó esta mañana."),
       ("We must sign a change order before the next site visit.", "Debemos firmar una orden de cambio antes de la siguiente visita de obra."),
       ("They finished the walls ahead of time.", "Terminaron los muros antes de tiempo.")]),

    # ======================= ETAPA 4 · B2 (32–38) =======================
    # 32
    S("Reportar problemas en obra", "bi-exclamation-triangle",
      "Reporta defectos y propone soluciones técnicas.",
      [("defect", "defecto"), ("leak", "filtración"), ("settlement", "asentamiento"), ("repair", "reparación")],
      [("A defect was found in the second floor slab.", "Se encontró un defecto en la losa del segundo piso."),
       ("If the leak is not fixed, the repair will cost more.", "Si la filtración no se arregla, la reparación costará más."),
       ("The cracks were caused by poor drainage.", "Las grietas fueron causadas por un mal drenaje.")]),
    # 33
    S("Estructuras", "bi-bounding-box",
      "Explica cargas, vigas y sistemas estructurales.",
      [("beam", "viga"), ("load", "carga"), ("column grid", "retícula de columnas"), ("reinforcement", "refuerzo")],
      [("The beam was designed for a heavy roof.", "La viga se diseñó para un techo pesado."),
       ("If the load increases, more reinforcement will be needed.", "Si la carga aumenta, se necesitará más refuerzo."),
       ("The structure was checked by an engineer.", "La estructura fue revisada por un ingeniero.")]),
    # 34
    S("Diseño sísmico", "bi-activity",
      "Discute criterios de diseño ante sismos.",
      [("earthquake", "sismo"), ("seismic", "sísmico"), ("retrofit", "reforzamiento"), ("collapse", "colapso")],
      [("The school was rebuilt after the earthquake.", "La escuela se reconstruyó después del sismo."),
       ("If the building had been retrofitted, the collapse would have been avoided.", "Si el edificio se hubiera reforzado, se habría evitado el colapso."),
       ("Seismic rules are applied to every new project.", "Las normas sísmicas se aplican a cada proyecto nuevo.")]),
    # 35
    S("Licitaciones y concursos", "bi-trophy",
      "Prepara propuestas para concursos y licitaciones.",
      [("tender", "licitación"), ("proposal", "propuesta"), ("shortlist", "lista de finalistas"), ("deadline", "fecha límite")],
      [("The tender was published in January.", "La licitación se publicó en enero."),
       ("If our proposal is accepted, we will be added to the shortlist.", "Si nuestra propuesta se acepta, entraremos a la lista de finalistas."),
       ("The documents were submitted one day early.", "Los documentos se entregaron un día antes.")]),
    # 36
    S("Modelado BIM", "bi-boxes",
      "Coordina un modelo BIM entre disciplinas.",
      [("clash", "interferencia"), ("BIM", "modelado BIM"), ("coordination", "coordinación"), ("model", "modelo")],
      [("A clash was detected between the pipes and the beams.", "Se detectó una interferencia entre las tuberías y las vigas."),
       ("If BIM coordination improves, fewer errors will reach the site.", "Si la coordinación BIM mejora, menos errores llegarán a la obra."),
       ("The files were shared with all the engineers.", "Los archivos se compartieron con todos los ingenieros.")]),
    # 37
    S("Contratos de obra", "bi-file-earmark-text",
      "Revisa cláusulas de contratos de construcción.",
      [("retention", "retención"), ("warranty", "garantía"), ("liability", "responsabilidad"), ("payment", "pago")],
      [("A retention of five percent was agreed.", "Se acordó una retención del cinco por ciento."),
       ("If the warranty expires, liability will pass to the owner.", "Si la garantía vence, la responsabilidad pasará al propietario."),
       ("The final invoice was paid in June.", "La factura final se pagó en junio.")]),
    # 38
    S("Supervisión de calidad", "bi-check2-square",
      "Supervisa la calidad y documenta inspecciones.",
      [("inspection", "inspección"), ("punch list", "lista de pendientes"), ("tolerance", "tolerancia"), ("approval", "aprobación")],
      [("The inspection was carried out on Monday.", "La inspección se realizó el lunes."),
       ("If the punch list is completed, final approval will be granted.", "Si se completa la lista de pendientes, se dará la aprobación final."),
       ("Several doors were installed out of level.", "Varias puertas se instalaron fuera de nivel.")]),

    # ======================= ETAPA 5 · C1 (39–50) =======================
    # 39
    S("Gestión de obra", "bi-tools",
      "Coordina equipos, costos y riesgos de una obra.",
      [("project manager", "gerente de proyecto"), ("stakeholder", "parte interesada"), ("risk", "riesgo"), ("overrun", "sobrecosto")],
      [("Arguably, the project manager carries the greatest responsibility.", "Podría decirse que el gerente de proyecto carga con la mayor responsabilidad."),
       ("A cost overrun may well upset every stakeholder.", "Es muy posible que un sobrecosto moleste a todas las partes interesadas."),
       ("Had we planned better, the delays would have been avoided.", "Si hubiéramos planeado mejor, se habrían evitado los retrasos.")]),
    # 40
    S("Crítica arquitectónica", "bi-chat-quote",
      "Analiza y critica obras de arquitectura.",
      [("critique", "crítica"), ("massing", "volumetría"), ("proportion", "proporción"), ("context", "contexto")],
      [("Her critique of the museum was sharp, albeit fair.", "Su crítica del museo fue dura, aunque justa."),
       ("The massing ignores the historic context.", "La volumetría ignora el contexto histórico."),
       ("The proportions feel, in my view, slightly off.", "Las proporciones se sienten, en mi opinión, un poco desajustadas.")]),
    # 41
    S("Teoría de la arquitectura", "bi-book",
      "Discute corrientes y principios de la teoría arquitectónica.",
      [("modernism", "modernismo"), ("form follows function", "la forma sigue a la función"), ("ornament", "ornamento"), ("manifesto", "manifiesto")],
      [("Form follows function is, arguably, an oversimplification.", "La forma sigue a la función es, podría decirse, una simplificación excesiva."),
       ("Modernism rejected ornament almost entirely.", "El modernismo rechazó el ornamento casi por completo."),
       ("Every generation questions the one before it.", "Cada generación cuestiona a la anterior.")]),
    # 42
    S("Ciudades del futuro", "bi-building-up",
      "Debate el futuro de las ciudades y la vivienda.",
      [("density", "densidad"), ("urban sprawl", "expansión urbana"), ("mixed-use", "de uso mixto"), ("resilience", "resiliencia")],
      [("Higher density may well reduce commuting times.", "Es muy posible que una mayor densidad reduzca los tiempos de traslado."),
       ("Mixed-use districts can curb urban sprawl and build resilience.", "Los distritos de uso mixto pueden frenar la expansión urbana."),
       ("Cities must adapt to a changing climate.", "Las ciudades deben adaptarse a un clima cambiante.")]),
    # 43
    S("Certificaciones verdes", "bi-award",
      "Explica certificaciones y desempeño ambiental de edificios.",
      [("certification", "certificación"), ("carbon footprint", "huella de carbono"), ("embodied energy", "energía incorporada"),
       ("retrofit", "rehabilitación")],
      [("The certification process was demanding, albeit rewarding.", "El proceso de certificación fue exigente, aunque gratificante."),
       ("Reusing the structure cut the carbon footprint and the embodied energy.", "Reutilizar la estructura redujo la huella de carbono."),
       ("The greenest building is often the existing one.", "El edificio más verde suele ser el que ya existe.")]),
    # 44
    S("Vivienda social", "bi-houses",
      "Debate soluciones de vivienda asequible.",
      [("affordable housing", "vivienda asequible"), ("displacement", "desplazamiento"), ("community", "comunidad"), ("subsidy", "subsidio")],
      [("Affordable housing remains, arguably, our greatest challenge.", "La vivienda asequible sigue siendo, podría decirse, nuestro mayor reto."),
       ("Without a subsidy, displacement may well accelerate in the community.", "Sin un subsidio, es muy posible que el desplazamiento se acelere."),
       ("Residents were consulted at every stage.", "Se consultó a los residentes en cada etapa.")]),
    # 45
    S("Patrimonio y conservación", "bi-bank",
      "Argumenta sobre intervenciones en sitios patrimoniales.",
      [("preservation", "conservación"), ("adaptive reuse", "reúso adaptativo"), ("authenticity", "autenticidad"), ("intervention", "intervención")],
      [("Preservation should not freeze a building in time.", "La conservación no debería congelar un edificio en el tiempo."),
       ("Adaptive reuse respects authenticity while adding new life.", "El reúso adaptativo respeta la autenticidad y aporta nueva vida."),
       ("Had it been demolished, the city would have lost its memory.", "Si se hubiera demolido, la ciudad habría perdido su memoria.")]),
    # 46
    S("Fabricación digital", "bi-printer",
      "Discute diseño paramétrico y fabricación digital.",
      [("parametric", "paramétrico"), ("prefabrication", "prefabricación"), ("3D printing", "impresión 3D"), ("tolerances", "tolerancias")],
      [("Parametric design allowed us to test hundreds of options.", "El diseño paramétrico nos permitió probar cientos de opciones."),
       ("Prefabrication may well shorten the schedule, provided tolerances are tight.", "La prefabricación podría acortar el cronograma, siempre que las tolerancias sean estrictas."),
       ("The pavilion was assembled in two days.", "El pabellón se armó en dos días.")]),
    # 47
    S("Dirigir un despacho", "bi-briefcase",
      "Gestiona un despacho de arquitectura: equipo, honorarios y clientes.",
      [("fees", "honorarios"), ("workload", "carga de trabajo"), ("portfolio", "portafolio"), ("pitch", "presentación de venta")],
      [("Our fees reflect the complexity of each project.", "Nuestros honorarios reflejan la complejidad de cada proyecto."),
       ("A strong portfolio made the pitch far more convincing.", "Un portafolio sólido hizo mucho más convincente la presentación."),
       ("I'm afraid we cannot take on more work.", "Me temo que no podemos aceptar más trabajo.")]),
    # 48
    S("Participación ciudadana", "bi-people-fill",
      "Conduce procesos de diseño participativo.",
      [("consultation", "consulta pública"), ("feedback", "retroalimentación"), ("consensus", "consenso"), ("workshop", "taller")],
      [("The consultation drew more people than expected.", "La consulta pública atrajo a más personas de lo esperado."),
       ("Reaching consensus took several rounds of feedback.", "Llegar al consenso tomó varias rondas de retroalimentación."),
       ("Neighbors, in fact, shaped the final design.", "Los vecinos, de hecho, dieron forma al diseño final.")]),
    # 49
    S("Concursos internacionales", "bi-globe",
      "Prepara y defiende una propuesta en un concurso internacional.",
      [("jury", "jurado"), ("brief", "bases del concurso"), ("entry", "propuesta participante"), ("honorable mention", "mención honorífica")],
      [("The jury praised the clarity of our scheme.", "El jurado elogió la claridad de nuestro esquema."),
       ("Our entry addressed every point in the brief.", "Nuestra propuesta atendió cada punto de las bases."),
       ("Had we won, the project would have been built in Lisbon.", "Si hubiéramos ganado, el proyecto se habría construido en Lisboa.")]),
    # 50
    S("Presentación al cliente", "bi-building",
      "Meta final: presenta y defiende un proyecto ante el cliente en inglés.",
      [("presentation", "presentación"), ("walkthrough", "recorrido virtual"), ("design intent", "intención de diseño"),
       ("sign-off", "aprobación final")],
      [("Arguably, the presentation matters as much as the design.", "Podría decirse que la presentación importa tanto como el diseño."),
       ("The walkthrough made the design intent clear to everyone.", "El recorrido virtual hizo clara la intención de diseño para todos."),
       ("We would welcome your final approval today.", "Nos gustaría recibir hoy su aprobación final.")]),
]

assert len(LECCIONES_ARQUITECTURA) == sum(ETAPAS_ARQUITECTURA) == 50
