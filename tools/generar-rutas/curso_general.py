# -*- coding: utf-8 -*-
"""
Curso completo de Inglés General (profesional): 50 lecciones en 5 etapas (A1 → C1).
Misma estructura que curso_sistemas.py (vocab de 4 términos y 3 frases).

Las lecciones 1, 7, 9, 19, 22, 33, 39 y 50 son las 8 del curso anterior y
conservan sus ejercicios escritos a mano (public/js/ejercicios-general.js).
"""
from curso_sistemas import S

ETAPAS_GENERAL = [6, 12, 13, 7, 12]

LECCIONES_GENERAL = [
    # ======================= ETAPA 1 · A1 (1–6) =======================
    # 1
    S("Saludos profesionales", "bi-chat-dots",
      "Saluda, preséntate y despídete en un contexto profesional.",
      [("nice to meet you", "mucho gusto"), ("good morning", "buenos días"), ("colleague", "colega"), ("goodbye", "adiós")],
      [("Hi, I am Sofia. Nice to meet you.", "Hola, soy Sofía. Mucho gusto."),
       ("Good morning, this is my colleague Tom.", "Buenos días, este es mi colega Tom."),
       ("I am from Monterrey.", "Soy de Monterrey.")]),
    # 2
    S("Números y datos de contacto", "bi-telephone",
      "Da tu número, correo y dirección.",
      [("phone number", "número de teléfono"), ("email", "correo electrónico"), ("address", "dirección"), ("spell", "deletrear")],
      [("My phone number is on the card.", "Mi número de teléfono está en la tarjeta."),
       ("Can you spell your email, please?", "¿Puede deletrear su correo, por favor?"),
       ("The office is on Juárez Street.", "La oficina está en la calle Juárez.")]),
    # 3
    S("Días, meses y horas", "bi-calendar",
      "Di la fecha y la hora y habla de tu semana.",
      [("Monday", "lunes"), ("weekend", "fin de semana"), ("o'clock", "en punto"), ("today", "hoy")],
      [("The meeting is on Monday.", "La reunión es el lunes."),
       ("It is three o'clock and today is Friday.", "Son las tres en punto y hoy es viernes."),
       ("I am free in the afternoon.", "Estoy libre en la tarde.")]),
    # 4
    S("Profesiones y lugares de trabajo", "bi-person-badge",
      "Habla de tu profesión y de dónde trabajas.",
      [("job", "trabajo"), ("company", "empresa"), ("manager", "gerente"), ("student", "estudiante")],
      [("This is my first job.", "Este es mi primer trabajo."),
       ("My manager works at a big company.", "Mi gerente trabaja en una empresa grande."),
       ("I am a university student.", "Soy estudiante universitario.")]),
    # 5
    S("La oficina", "bi-building",
      "Nombra objetos y espacios de la oficina.",
      [("printer", "impresora"), ("meeting room", "sala de juntas"), ("chair", "silla"), ("reception", "recepción")],
      [("The printer is near the door.", "La impresora está cerca de la puerta."),
       ("The meeting room is next to reception.", "La sala de juntas está junto a la recepción."),
       ("My desk is very small.", "Mi escritorio es muy pequeño.")]),
    # 6
    S("Describir personas", "bi-person",
      "Describe a compañeros por su carácter y apariencia.",
      [("friendly", "amable"), ("tall", "alto(a)"), ("busy", "ocupado(a)"), ("young", "joven")],
      [("My boss is very friendly.", "Mi jefa es muy amable."),
       ("Mark is tall and very busy.", "Mark es alto y está muy ocupado."),
       ("She has short black hair.", "Ella tiene el pelo negro y corto.")]),

    # ======================= ETAPA 2 · A2 (7–18) =======================
    # 7
    S("Inglés en el trabajo", "bi-globe-americas",
      "Describe tu rutina laboral y tus tareas diarias.",
      [("routine", "rutina"), ("task", "tarea"), ("deadline", "fecha límite"), ("report", "informe")],
      [("My routine starts at eight every day.", "Mi rutina empieza a las ocho todos los días."),
       ("She finishes the report before the deadline.", "Ella termina el informe antes de la fecha límite."),
       ("We have lunch together on Fridays.", "Comemos juntos los viernes.")]),
    # 8
    S("Pedir y ofrecer ayuda", "bi-hand-thumbs-up",
      "Pide ayuda y ofrécela con cortesía.",
      [("help", "ayuda"), ("favor", "favor"), ("sure", "claro"), ("thanks", "gracias")],
      [("Can you help me with this?", "¿Me puedes ayudar con esto?"),
       ("Sure, I can do you a favor.", "Claro, te puedo hacer un favor."),
       ("No problem, I am happy to do it.", "No hay problema, con gusto lo hago.")]),
    # 9
    S("Viajes de negocios", "bi-airplane",
      "Resuelve situaciones de viaje: aeropuerto, hotel y transporte.",
      [("boarding pass", "pase de abordar"), ("flight", "vuelo"), ("check in", "registrarse"), ("luggage", "equipaje")],
      [("Please show your boarding pass at the gate.", "Por favor, muestre su pase de abordar en la puerta."),
       ("My flight leaves at six, so I check in early.", "Mi vuelo sale a las seis, así que me registro temprano."),
       ("The hotel is near the airport.", "El hotel está cerca del aeropuerto.")]),
    # 10
    S("En el restaurante", "bi-cup-hot",
      "Pide comida y paga en un restaurante de negocios.",
      [("menu", "menú"), ("order", "pedir"), ("bill", "cuenta"), ("tip", "propina")],
      [("Can I see the menu, please?", "¿Puedo ver el menú, por favor?"),
       ("I would like to order now and pay the bill later.", "Me gustaría pedir ahora y pagar la cuenta después."),
       ("The food here is very good.", "La comida aquí es muy buena.")]),
    # 11
    S("Compras y precios", "bi-bag",
      "Pregunta precios y compra artículos de oficina.",
      [("price", "precio"), ("discount", "descuento"), ("cash", "efectivo"), ("receipt", "recibo")],
      [("What is the price of this chair?", "¿Cuál es el precio de esta silla?"),
       ("Do you give a discount if I pay in cash?", "¿Dan descuento si pago en efectivo?"),
       ("I need a box of pens.", "Necesito una caja de plumas.")]),
    # 12
    S("Planear la agenda", "bi-calendar-week",
      "Organiza reuniones y propone horarios.",
      [("schedule", "agenda"), ("available", "disponible"), ("meeting", "reunión"), ("calendar", "calendario")],
      [("My schedule is full on Tuesday.", "Mi agenda está llena el martes."),
       ("Are you available for a meeting at ten?", "¿Estás disponible para una reunión a las diez?"),
       ("Let's meet after lunch.", "Veámonos después de comer.")]),
    # 13
    S("El clima y la conversación casual", "bi-cloud-sun",
      "Haz conversación casual sobre el clima y el fin de semana.",
      [("weather", "clima"), ("sunny", "soleado"), ("rain", "lluvia"), ("cold", "frío")],
      [("The weather is nice today.", "El clima está agradable hoy."),
       ("It is sunny now, but rain comes later.", "Ahora está soleado, pero más tarde llueve."),
       ("How is your weekend going?", "¿Cómo va tu fin de semana?")]),
    # 14
    S("Salud y bienestar en el trabajo", "bi-heart-pulse",
      "Avisa que estás enfermo y habla de bienestar.",
      [("sick", "enfermo(a)"), ("headache", "dolor de cabeza"), ("rest", "descansar"), ("doctor", "médico(a)")],
      [("I am sick, so I stay home today.", "Estoy enfermo, así que me quedo en casa hoy."),
       ("I have a headache and I need to rest.", "Tengo dolor de cabeza y necesito descansar."),
       ("Please tell the team I am out.", "Por favor, avisa al equipo que no estoy.")]),
    # 15
    S("Tecnología básica", "bi-laptop",
      "Usa vocabulario básico de computadoras e internet.",
      [("password", "contraseña"), ("download", "descargar"), ("Wi-Fi", "red inalámbrica"), ("website", "sitio web")],
      [("I forget my password every month.", "Olvido mi contraseña cada mes."),
       ("Download the file from the website.", "Descarga el archivo del sitio web."),
       ("The internet is slow this morning.", "El internet está lento esta mañana.")]),
    # 16
    S("Transporte y traslados", "bi-bus-front",
      "Habla de cómo llegas al trabajo.",
      [("bus", "autobús"), ("subway", "metro"), ("traffic", "tráfico"), ("taxi", "taxi")],
      [("I take the bus every morning.", "Tomo el autobús cada mañana."),
       ("The subway is faster than a taxi in traffic.", "El metro es más rápido que un taxi con tráfico."),
       ("It takes thirty minutes to get there.", "Hacer el trayecto toma treinta minutos.")]),
    # 17
    S("Gustos y preferencias", "bi-star",
      "Expresa gustos, preferencias y opiniones sencillas.",
      [("prefer", "preferir"), ("enjoy", "disfrutar"), ("hate", "odiar"), ("favorite", "favorito(a)")],
      [("I prefer tea in the morning.", "Prefiero té en la mañana."),
       ("We enjoy team lunches, but I hate long meetings.", "Disfrutamos las comidas en equipo, pero odio las juntas largas."),
       ("Summer is my favorite season.", "El verano es mi estación favorita.")]),
    # 18
    S("Mensajes cortos y chat", "bi-chat-left-text",
      "Escribe mensajes breves y claros a tu equipo.",
      [("message", "mensaje"), ("reply", "responder"), ("update", "actualización"), ("asap", "lo antes posible")],
      [("Send me a message when you arrive.", "Mándame un mensaje cuando llegues."),
       ("Please reply with an update asap.", "Por favor, responde con una actualización lo antes posible."),
       ("I am on my way now.", "Ya voy en camino.")]),

    # ======================= ETAPA 3 · B1 (19–31) =======================
    # 19
    S("Dar indicaciones", "bi-compass",
      "Da y pide indicaciones dentro y fuera de la oficina.",
      [("turn left", "dar vuelta a la izquierda"), ("straight ahead", "todo derecho"), ("corner", "esquina"), ("across from", "enfrente de")],
      [("You should turn left at the second light.", "Deberías dar vuelta a la izquierda en el segundo semáforo."),
       ("Go straight ahead until the corner.", "Sigue todo derecho hasta la esquina."),
       ("I got lost on my first day.", "Me perdí en mi primer día.")]),
    # 20
    S("Contar experiencias pasadas", "bi-clock-history",
      "Narra experiencias laborales en pasado.",
      [("experience", "experiencia"), ("last year", "el año pasado"), ("project", "proyecto"), ("career", "carrera")],
      [("That experience was really useful.", "Esa experiencia fue muy útil."),
       ("Last year I worked on a big project.", "El año pasado trabajé en un proyecto grande."),
       ("I learned a lot from my first boss.", "Aprendí mucho de mi primer jefe.")]),
    # 21
    S("Hacer planes y predicciones", "bi-signpost",
      "Habla de planes futuros e intenciones.",
      [("plan", "plan"), ("goal", "meta"), ("going to", "ir a (futuro)"), ("next month", "el próximo mes")],
      [("My plan is to study English every day.", "Mi plan es estudiar inglés todos los días."),
       ("Next month I am going to start a new course.", "El próximo mes voy a empezar un curso nuevo."),
       ("I think the company will grow.", "Creo que la empresa crecerá.")]),
    # 22
    S("Llamadas y videollamadas", "bi-headset",
      "Maneja llamadas y videollamadas con fluidez.",
      [("mute", "silenciar"), ("hold on", "espere un momento"), ("connection", "conexión"), ("share my screen", "compartir pantalla")],
      [("Could you mute your microphone, please?", "¿Podrías silenciar tu micrófono, por favor?"),
       ("Hold on, my connection is very slow.", "Espera, mi conexión está muy lenta."),
       ("I couldn't hear the last part.", "No pude escuchar la última parte.")]),
    # 23
    S("Dar consejos y recomendaciones", "bi-lightbulb",
      "Da consejos usando should, could y must.",
      [("advice", "consejo"), ("suggest", "sugerir"), ("recommend", "recomendar"), ("option", "opción")],
      [("Can you give me some advice?", "¿Me puedes dar un consejo?"),
       ("I suggest you call the client, but I recommend a short email first.", "Te sugiero llamar al cliente, pero recomiendo un correo corto antes."),
       ("You should rest before the interview.", "Deberías descansar antes de la entrevista.")]),
    # 24
    S("Comparar opciones", "bi-arrow-left-right",
      "Compara productos, precios y propuestas.",
      [("cheaper", "más barato"), ("better", "mejor"), ("quality", "calidad"), ("the best", "el mejor")],
      [("This plan is cheaper than the other one.", "Este plan es más barato que el otro."),
       ("The quality is better, but it costs more.", "La calidad es mejor, pero cuesta más."),
       ("Which option did you choose?", "¿Qué opción elegiste?")]),
    # 25
    S("Resolver problemas", "bi-wrench",
      "Explica un problema y propone una solución.",
      [("issue", "problema"), ("solution", "solución"), ("fix", "arreglar"), ("cause", "causa")],
      [("We had an issue with the order.", "Tuvimos un problema con el pedido."),
       ("We found the cause, so we can fix it today.", "Encontramos la causa, así que podemos arreglarlo hoy."),
       ("The customer was happy with the result.", "El cliente quedó contento con el resultado.")]),
    # 26
    S("Trabajo en equipo", "bi-people",
      "Coordina tareas y apoya a tu equipo.",
      [("teamwork", "trabajo en equipo"), ("share", "compartir"), ("support", "apoyar"), ("responsibility", "responsabilidad")],
      [("Teamwork made the launch possible.", "El trabajo en equipo hizo posible el lanzamiento."),
       ("We should share ideas and support each other.", "Deberíamos compartir ideas y apoyarnos."),
       ("Everyone knew exactly what to do.", "Todos sabían exactamente qué hacer.")]),
    # 27
    S("Atención al cliente", "bi-person-heart",
      "Atiende a clientes con amabilidad y claridad.",
      [("customer", "cliente"), ("request", "solicitud"), ("apologize", "disculparse"), ("polite", "amable")],
      [("The customer called twice this morning.", "El cliente llamó dos veces esta mañana."),
       ("We must answer every request in a polite way.", "Debemos responder cada solicitud de manera amable."),
       ("I am sorry for the delay.", "Lamento el retraso.")]),
    # 28
    S("Opiniones en reuniones", "bi-chat-square-quote",
      "Expresa opiniones, acuerdos y desacuerdos.",
      [("agree", "estar de acuerdo"), ("disagree", "no estar de acuerdo"), ("opinion", "opinión"), ("point", "punto")],
      [("I agree with the new plan.", "Estoy de acuerdo con el nuevo plan."),
       ("In my opinion, that is a good point.", "En mi opinión, ese es un buen punto."),
       ("Could you explain that again?", "¿Podrías explicar eso otra vez?")]),
    # 29
    S("Finanzas personales y del trabajo", "bi-piggy-bank",
      "Habla de dinero, ahorro y gastos de trabajo.",
      [("savings", "ahorros"), ("expenses", "gastos"), ("salary", "sueldo"), ("bank account", "cuenta bancaria")],
      [("I put my savings in a separate place.", "Pongo mis ahorros en otro lugar."),
       ("My salary goes to my bank account, and I track my expenses.", "Mi sueldo llega a mi cuenta bancaria y registro mis gastos."),
       ("We spent too much on the trip.", "Gastamos demasiado en el viaje.")]),
    # 30
    S("Redes profesionales", "bi-diagram-3",
      "Haz contactos y habla de tu perfil profesional.",
      [("networking", "hacer contactos"), ("profile", "perfil"), ("contact", "contacto"), ("event", "evento")],
      [("Networking helped me find this job.", "Hacer contactos me ayudó a encontrar este trabajo."),
       ("You should update your profile and add every contact.", "Deberías actualizar tu perfil y agregar cada contacto."),
       ("I met her at a conference in May.", "La conocí en un congreso en mayo.")]),
    # 31
    S("Capacitación y aprendizaje", "bi-mortarboard",
      "Habla de cursos, certificaciones y metas de aprendizaje.",
      [("course", "curso"), ("certificate", "certificado"), ("skill", "habilidad"), ("improve", "mejorar")],
      [("I finished an online course last week.", "Terminé un curso en línea la semana pasada."),
       ("This certificate should improve my chances.", "Este certificado debería mejorar mis oportunidades."),
       ("Practice every day for ten minutes.", "Practica todos los días diez minutos.")]),

    # ======================= ETAPA 4 · B2 (32–38) =======================
    # 32
    S("Negociar y persuadir", "bi-graph-up-arrow",
      "Negocia condiciones y presenta argumentos convincentes.",
      [("negotiate", "negociar"), ("offer", "oferta"), ("terms", "condiciones"), ("compromise", "acuerdo intermedio")],
      [("We are willing to negotiate the price.", "Estamos dispuestos a negociar el precio."),
       ("If you accept the offer, the terms will be sent today.", "Si acepta la oferta, se le enviarán hoy las condiciones."),
       ("A compromise was reached after two hours.", "Se llegó a un acuerdo después de dos horas.")]),
    # 33
    S("Correos formales", "bi-journal-text",
      "Redacta correos formales claros y profesionales.",
      [("attachment", "archivo adjunto"), ("regards", "saludos"), ("follow up", "dar seguimiento"), ("dear", "estimado(a)")],
      [("The attachment was sent this morning.", "El archivo adjunto se envió esta mañana."),
       ("If you have questions, I will follow up on Monday.", "Si tiene preguntas, daré seguimiento el lunes."),
       ("Your request has been received.", "Su solicitud ha sido recibida.")]),
    # 34
    S("Reportar resultados", "bi-bar-chart",
      "Presenta resultados y cifras de forma objetiva.",
      [("increase", "aumento"), ("decrease", "disminución"), ("figures", "cifras"), ("quarter", "trimestre")],
      [("An increase in sales was reported this year.", "Se reportó un aumento en las ventas este año."),
       ("If the figures improve, the quarter will close well.", "Si las cifras mejoran, el trimestre cerrará bien."),
       ("The results were shared with the board.", "Los resultados se compartieron con el consejo.")]),
    # 35
    S("Manejar quejas y conflictos", "bi-exclamation-circle",
      "Maneja quejas y conflictos con diplomacia.",
      [("complaint", "queja"), ("misunderstanding", "malentendido"), ("calm", "tranquilo(a)"), ("resolve", "resolver")],
      [("The complaint was handled by our manager.", "Nuestra gerente atendió la queja."),
       ("If we stay calm, the misunderstanding will be resolved.", "Si mantenemos la calma, el malentendido se resolverá."),
       ("Nobody was blamed for the mistake.", "No se culpó a nadie por el error.")]),
    # 36
    S("Viajes y cultura de negocios", "bi-globe2",
      "Comprende diferencias culturales en los negocios.",
      [("etiquette", "etiqueta"), ("punctual", "puntual"), ("custom", "costumbre"), ("small talk", "plática casual")],
      [("Business etiquette is taken seriously in Japan.", "La etiqueta de negocios se toma en serio en Japón."),
       ("If you are not punctual, you may break a local custom.", "Si no eres puntual, puedes romper una costumbre local."),
       ("Gifts are often exchanged at the first meeting.", "A menudo se intercambian regalos en la primera reunión.")]),
    # 37
    S("Liderar reuniones", "bi-people-fill",
      "Dirige una reunión: agenda, turnos y acuerdos.",
      [("agenda", "orden del día"), ("minutes", "minuta"), ("action item", "tarea pendiente"), ("chair", "presidir")],
      [("The agenda was sent the day before.", "El orden del día se envió un día antes."),
       ("If the minutes are approved, each action item will be assigned.", "Si se aprueba la minuta, se asignará cada tarea pendiente."),
       ("The meeting was kept under one hour.", "La reunión se mantuvo en menos de una hora.")]),
    # 38
    S("Retroalimentación profesional", "bi-chat-heart",
      "Da y recibe retroalimentación de forma constructiva.",
      [("feedback", "retroalimentación"), ("constructive", "constructivo(a)"), ("strength", "fortaleza"), ("weakness", "debilidad")],
      [("Feedback is given every three months.", "La retroalimentación se da cada tres meses."),
       ("If the comments are constructive, my weakness can become a strength.", "Si los comentarios son constructivos, mi debilidad puede volverse una fortaleza."),
       ("Her work was praised by the director.", "El director elogió su trabajo.")]),

    # ======================= ETAPA 5 · C1 (39–50) =======================
    # 39
    S("Entrevista de trabajo", "bi-briefcase",
      "Responde preguntas de entrevista con seguridad y matices.",
      [("background", "trayectoria"), ("achievement", "logro"), ("challenge", "reto"), ("motivation", "motivación")],
      [("My background is, arguably, a good fit for this role.", "Mi trayectoria es, podría decirse, adecuada para este puesto."),
       ("My greatest achievement was leading a difficult challenge abroad.", "Mi mayor logro fue liderar un reto difícil en el extranjero."),
       ("Had I known earlier, I would have applied sooner.", "Si lo hubiera sabido antes, habría aplicado antes.")]),
    # 40
    S("Debates y argumentación", "bi-chat-square-text",
      "Defiende una postura y rebate argumentos con matices.",
      [("argument", "argumento"), ("counterpoint", "contraargumento"), ("evidence", "evidencia"), ("assumption", "suposición")],
      [("Your argument is compelling, albeit incomplete.", "Tu argumento es convincente, aunque incompleto."),
       ("The evidence may well challenge that assumption.", "Es muy posible que la evidencia cuestione esa suposición."),
       ("I see your point, but I beg to differ.", "Entiendo tu punto, pero me permito discrepar.")]),
    # 41
    S("Liderazgo y gestión del cambio", "bi-compass-fill",
      "Comunica cambios organizacionales con claridad y empatía.",
      [("change management", "gestión del cambio"), ("vision", "visión"), ("resistance", "resistencia"), ("buy-in", "aceptación")],
      [("Change management requires patience above all.", "La gestión del cambio requiere paciencia ante todo."),
       ("Without a clear vision, resistance may well grow.", "Sin una visión clara, es muy posible que la resistencia crezca."),
       ("I'm afraid we underestimated the human side.", "Me temo que subestimamos el lado humano.")]),
    # 42
    S("Escritura profesional avanzada", "bi-pen",
      "Redacta informes y propuestas con estilo preciso.",
      [("concise", "conciso"), ("executive summary", "resumen ejecutivo"), ("tone", "tono"), ("draft", "borrador")],
      [("A concise report is, arguably, harder to write.", "Un informe conciso es, podría decirse, más difícil de escribir."),
       ("The executive summary sets the tone for the reader.", "El resumen ejecutivo marca el tono para el lector."),
       ("Every sentence should earn its place.", "Cada oración debe ganarse su lugar.")]),
    # 43
    S("Diplomacia y lenguaje indirecto", "bi-chat-left-dots",
      "Usa lenguaje indirecto y cortés en situaciones delicadas.",
      [("tactful", "diplomático(a)"), ("rephrase", "reformular"), ("sensitive", "delicado(a)"), ("hedge", "matizar")],
      [("A tactful reply avoided a bigger conflict.", "Una respuesta diplomática evitó un conflicto mayor."),
       ("You might rephrase that, given how sensitive the topic is.", "Podrías reformular eso, dado lo delicado del tema."),
       ("It might be worth considering another approach.", "Quizá valga la pena considerar otro enfoque.")]),
    # 44
    S("Inteligencia emocional en el trabajo", "bi-emoji-smile",
      "Habla de autoconciencia, empatía y manejo del estrés.",
      [("empathy", "empatía"), ("self-awareness", "autoconciencia"), ("burnout", "agotamiento laboral"), ("resilient", "resiliente")],
      [("Empathy is, in many ways, a leadership skill.", "La empatía es, en muchos sentidos, una habilidad de liderazgo."),
       ("Self-awareness may well prevent burnout.", "Es muy posible que la autoconciencia prevenga el agotamiento laboral."),
       ("Strong teams recover quickly from setbacks.", "Los equipos sólidos se recuperan rápido de los tropiezos.")]),
    # 45
    S("Emprendimiento", "bi-rocket",
      "Presenta una idea de negocio a posibles inversionistas.",
      [("startup", "empresa emergente"), ("investor", "inversionista"), ("pitch", "presentación de venta"), ("scale", "escalar")],
      [("Our startup grew faster than anyone expected.", "Nuestra empresa emergente creció más rápido de lo esperado."),
       ("The pitch convinced every investor, albeit after many questions.", "La presentación convenció a cada inversionista, aunque tras muchas preguntas."),
       ("Had we waited, a competitor would have launched first.", "Si hubiéramos esperado, un competidor habría lanzado primero.")]),
    # 46
    S("Ética y responsabilidad social", "bi-shield-check",
      "Debate dilemas éticos y responsabilidad corporativa.",
      [("ethics", "ética"), ("transparency", "transparencia"), ("accountability", "rendición de cuentas"), ("dilemma", "dilema")],
      [("Ethics should guide every business decision.", "La ética debería guiar cada decisión de negocios."),
       ("Transparency and accountability build long-term trust.", "La transparencia y la rendición de cuentas generan confianza a largo plazo."),
       ("There is rarely an easy answer.", "Rara vez hay una respuesta fácil.")]),
    # 47
    S("Trabajo remoto e híbrido", "bi-house-door",
      "Discute ventajas y retos del trabajo a distancia.",
      [("remote work", "trabajo remoto"), ("hybrid", "híbrido"), ("productivity", "productividad"), ("isolation", "aislamiento")],
      [("Remote work has, arguably, redefined the office.", "El trabajo remoto ha redefinido, podría decirse, la oficina."),
       ("A hybrid model may well balance productivity and isolation.", "Es muy posible que un modelo híbrido equilibre productividad y aislamiento."),
       ("Clear rules make distance easier to manage.", "Las reglas claras facilitan manejar la distancia.")]),
    # 48
    S("Noticias y tendencias", "bi-newspaper",
      "Comenta noticias y tendencias económicas con matices.",
      [("trend", "tendencia"), ("forecast", "pronóstico"), ("headline", "titular"), ("outlook", "perspectiva")],
      [("This trend is likely to continue next year.", "Es probable que esta tendencia continúe el próximo año."),
       ("The headline was misleading, albeit catchy, and the outlook remains uncertain.", "El titular era engañoso, aunque llamativo, y la perspectiva sigue siendo incierta."),
       ("Experts rarely agree on the details.", "Los expertos rara vez coinciden en los detalles.")]),
    # 49
    S("Conferencias y networking avanzado", "bi-mic",
      "Participa en conferencias y conversaciones de alto nivel.",
      [("keynote", "conferencia magistral"), ("panel", "panel"), ("Q&A session", "sesión de preguntas"), ("insight", "perspectiva valiosa")],
      [("Her keynote opened the conference.", "Su conferencia magistral inauguró el congreso."),
       ("The panel offered real insight during the Q&A session.", "El panel ofreció perspectivas valiosas en la sesión de preguntas."),
       ("I would love to stay in touch.", "Me encantaría que siguiéramos en contacto.")]),
    # 50
    S("Presentaciones en público", "bi-easel",
      "Meta final: presenta ante una audiencia con seguridad y estilo.",
      [("audience", "audiencia"), ("slide", "diapositiva"), ("takeaway", "idea clave"), ("engage", "involucrar")],
      [("A good speaker always reads the audience.", "Un buen orador siempre lee a la audiencia."),
       ("Each slide should support a single takeaway.", "Cada diapositiva debería apoyar una sola idea clave."),
       ("Had I rehearsed more, I would have felt calmer.", "Si hubiera ensayado más, me habría sentido más tranquilo.")]),
]

assert len(LECCIONES_GENERAL) == sum(ETAPAS_GENERAL) == 50
