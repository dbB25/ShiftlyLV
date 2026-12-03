/* ==========================================================
   SHIFTLY · BANCO DE PREGUNTAS DEL DIAGNÓSTICO ADAPTATIVO
   - SHIFTLY_NIVELES_DIAGNOSTICO: descripción de cada nivel MCER.
   - SHIFTLY_BANCO_DIAGNOSTICO: gramática y vocabulario por carrera
     (la clave es el nombre de la carrera; "nivelTag" indica el nivel).
   - SHIFTLY_BANCO_ESCUCHA: comprensión auditiva por carrera (slug).
     Las 4 opciones son oraciones correctas y parecidas: solo se
     distinguen escuchando el audio (que es siempre opciones[correcta]).
   Lo usa diagnostico-motor.js; no contiene lógica.
   ========================================================== */
window.SHIFTLY_NIVELES_DIAGNOSTICO = [
    {
        nivel: 'A1',
        nombre: 'Principiante (A1)',
        descripcion: 'Estás dando tus primeros pasos. Comprendes expresiones cotidianas muy básicas y términos elementales de tu especialidad.',
        recomendacion: 'Comienza desde la Unidad 01 enfocándote en vocabulario esencial, verbos base y pronunciación.'
    },
    {
        nivel: 'A2',
        nombre: 'Básico (A2)',
        descripcion: 'Puedes comunicarte en tareas sencillas y comprender instrucciones frecuentes dentro de tu área profesional.',
        recomendacion: 'Refuerza los tiempos verbales simples (pasado y futuro) y practica el glosario inicial de tu carrera.'
    },
    {
        nivel: 'B1',
        nombre: 'Intermedio (B1)',
        descripcion: 'Comprendes las ideas principales de manuales claros y puedes desenvolverte en situaciones laborales habituales.',
        recomendacion: 'Avanza hacia las lecciones de comunicación operativa, reportes técnicos y comprensión auditiva.'
    },
    {
        nivel: 'B2',
        nombre: 'Intermedio Alto (B2)',
        descripcion: 'Tienes fluidez para interactuar con colegas internacionales y comprender documentación compleja de tu especialidad.',
        recomendacion: 'Enfócate en vocabulario especializado, presentaciones ejecutivas y entrevistas laborales en inglés.'
    },
    {
        nivel: 'C1',
        nombre: 'Avanzado (C1)',
        descripcion: 'Demuestras un dominio sólido, flexible y preciso del idioma para entornos académicos y profesionales exigentes.',
        recomendacion: 'Perfecciona expresiones idiomáticas corporativas, negociación y redacción técnica avanzada.'
    }
];

window.SHIFTLY_BANCO_DIAGNOSTICO = {
    'Sistemas y Software': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'TI · Verbo To Be & Roles',
            contexto: 'Selecciona la conjugación correcta para describir un puesto técnico.',
            texto: 'She ___ a backend developer at a software company.',
            audio: 'She is a backend developer at a software company.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con los pronombres "He", "She" e "It" siempre se utiliza "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'TI · Presente Simple',
            contexto: 'Elige la forma verbal correcta para un equipo de desarrollo.',
            texto: 'Developers ___ clean code and unit tests every day.',
            audio: 'Developers write clean code and unit tests every day.',
            opciones: ['writes', 'writing', 'write', 'to write'],
            correcta: 2,
            explicacion: 'En presente simple con sujetos plurales ("Developers") el verbo va en su forma base.'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'TI · Pasado Simple',
            contexto: 'Completa la oración sobre una corrección realizada ayer.',
            texto: 'Yesterday, our team ___ a critical bug in the login module.',
            audio: 'Yesterday, our team fixed a critical bug in the login module.',
            opciones: ['fix', 'fixing', 'fixed', 'fixes'],
            correcta: 2,
            explicacion: '"Fixed" es el pasado simple regular del verbo "fix" (reparar/corregir).'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'TI · Comparativos',
            contexto: 'Compara el rendimiento de dos servidores.',
            texto: 'This cloud server is much ___ than our old local machine.',
            audio: 'This cloud server is much faster than our old local machine.',
            opciones: ['fast', 'more fast', 'fastest', 'faster'],
            correcta: 3,
            explicacion: 'Para adjetivos cortos como "fast", el comparativo se forma agregando "-er" (faster).'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'TI · Presente Perfecto',
            contexto: 'Expresa una implementación continua en un proyecto.',
            texto: 'We ___ used Git for version control since the project started.',
            audio: 'We have used Git for version control since the project started.',
            opciones: ['has', 'have', 'are', 'had been'],
            correcta: 1,
            explicacion: 'Con "We" y el marcador "since" usamos "have" + participio pasado.'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Ciberseguridad · Modales',
            contexto: 'Selecciona el modal que expresa una política de seguridad obligatoria.',
            texto: 'All engineers ___ enable two-factor authentication on their accounts.',
            audio: 'All engineers must enable two-factor authentication on their accounts.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: '"Must" indica obligación estricta o norma de seguridad informática.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'TI · Segundo Condicional',
            contexto: 'Completa la hipótesis sobre optimización de base de datos.',
            texto: 'If we indexed that table, the queries ___ twice as fast.',
            audio: 'If we indexed that table, the queries would run twice as fast.',
            opciones: ['will run', 'run', 'would run', 'would have run'],
            correcta: 2,
            explicacion: 'El segundo condicional usa: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'DevOps · Vocabulario Técnico',
            contexto: 'Elige el significado correcto de la expresión en producción.',
            texto: 'What does “The system suffered unexpected downtime” mean?',
            audio: 'The system suffered unexpected downtime.',
            opciones: [
                'The system became faster than usual.',
                'The system was temporarily offline or unavailable.',
                'The database was permanently deleted.',
                'The users updated their passwords.'
            ],
            correcta: 1,
            explicacion: '"Downtime" se refiere al tiempo en que un servidor o servicio está fuera de línea.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Arquitectura · Voz Pasiva',
            contexto: 'Selecciona la estructura formal para un reporte de despliegue.',
            texto: 'By next month, the new microservices architecture ___ across all regions.',
            audio: 'By next month, the new microservices architecture will have been deployed across all regions.',
            opciones: [
                'will have deployed',
                'will have been deployed',
                'is deploying',
                'has been deploying'
            ],
            correcta: 1,
            explicacion: 'Se usa futuro perfecto pasivo ("will have been deployed") porque la arquitectura recibe la acción.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Ingeniería · Precisión Léxica',
            contexto: 'Elige el verbo técnico adecuado para resolver un cuello de botella.',
            texto: 'We need to ___ the latency bottleneck before releasing version 2.0.',
            audio: 'We need to address the latency bottleneck before releasing version 2.0.',
            opciones: ['address', 'ignore', 'postpone', 'hesitate'],
            correcta: 0,
            explicacion: '"Address a bottleneck/issue" significa abordar y solucionar un problema crítico.'
        }
    ],

    'Medicina y Salud': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Medicina · Verbo To Be',
            contexto: 'Selecciona la conjugación correcta para describir a un profesional de la salud.',
            texto: 'He ___ a cardiologist at the general hospital.',
            audio: 'He is a cardiologist at the general hospital.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con los pronombres singulares "He", "She" e "It" se usa "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Enfermería · Presente Simple',
            contexto: 'Elige el verbo correcto para una rutina clínica.',
            texto: 'Nurses ___ the patient’s blood pressure every morning.',
            audio: 'Nurses check the patient blood pressure every morning.',
            opciones: ['checks', 'checking', 'check', 'to check'],
            correcta: 2,
            explicacion: 'Con el sujeto plural "Nurses", el verbo mantiene su forma base ("check").'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Consulta · Pasado Simple',
            contexto: 'Completa la nota clínica sobre un paciente atendido ayer.',
            texto: 'Yesterday, the patient ___ of severe headache and fever.',
            audio: 'Yesterday, the patient complained of severe headache and fever.',
            opciones: ['complain', 'complaining', 'complained', 'complains'],
            correcta: 2,
            explicacion: '"Complained" es el pasado simple de "complain" (referir síntomas o dolor).'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Diagnóstico · Comparativos',
            contexto: 'Compara la evolución clínica de un paciente.',
            texto: 'The patient’s recovery is much ___ today than yesterday.',
            audio: 'The patient recovery is much better today than yesterday.',
            opciones: ['good', 'more good', 'best', 'better'],
            correcta: 3,
            explicacion: '"Better" es el comparativo irregular de "good".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Historial Clínico · Presente Perfecto',
            contexto: 'Indica un tratamiento iniciado en el pasado que continúa.',
            texto: 'The patient ___ taken antibiotics for five days.',
            audio: 'The patient has taken antibiotics for five days.',
            opciones: ['has', 'have', 'is', 'was'],
            correcta: 0,
            explicacion: 'Con sujeto singular ("The patient") en presente perfecto se usa "has" + participio.'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Bioseguridad · Modales',
            contexto: 'Selecciona el modal que indica un protocolo médico obligatorio.',
            texto: 'Surgeons ___ sterilize their hands before entering the operating room.',
            audio: 'Surgeons must sterilize their hands before entering the operating room.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: '"Must" expresa obligación estricta en protocolos médicos.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Urgencias · Segundo Condicional',
            contexto: 'Completa el razonamiento clínico hipotético.',
            texto: 'If the dosage were too high, the patient ___ adverse side effects.',
            audio: 'If the dosage were too high, the patient would experience adverse side effects.',
            opciones: ['will experience', 'experience', 'would experience', 'would have experienced'],
            correcta: 2,
            explicacion: 'El segundo condicional usa: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Terminología Clínica · Comprensión',
            contexto: 'Elige el significado correcto del término médico en urgencias.',
            texto: 'What does “The patient was admitted to the ICU” mean?',
            audio: 'The patient was admitted to the ICU.',
            opciones: [
                'The patient was discharged home.',
                'The patient was placed in the Intensive Care Unit.',
                'The patient refused medical treatment.',
                'The patient went to the pharmacy.'
            ],
            correcta: 1,
            explicacion: 'ICU significa "Intensive Care Unit" (Unidad de Cuidados Intensivos).'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Investigación Médica · Voz Pasiva',
            contexto: 'Selecciona la estructura formal para un ensayo clínico.',
            texto: 'By the end of the trial, the new vaccine ___ on over 5,000 volunteers.',
            audio: 'By the end of the trial, the new vaccine will have been tested on over 5,000 volunteers.',
            opciones: [
                'will have tested',
                'will have been tested',
                'is testing',
                'has been testing'
            ],
            correcta: 1,
            explicacion: 'Se utiliza futuro perfecto en voz pasiva ("will have been tested").'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Práctica Médica · Precisión Léxica',
            contexto: 'Elige el verbo clínico más preciso para aliviar síntomas.',
            texto: 'This medication is prescribed to ___ chronic inflammation in joints.',
            audio: 'This medication is prescribed to alleviate chronic inflammation in joints.',
            opciones: ['alleviate', 'aggravate', 'postpone', 'trigger'],
            correcta: 0,
            explicacion: '"Alleviate" significa aliviar o mitigar síntomas o dolor.'
        }
    ],

    'Derecho Corporativo': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Derecho · Verbo To Be',
            contexto: 'Selecciona la conjugación correcta para describir un cargo legal.',
            texto: 'She ___ a corporate lawyer specializing in contracts.',
            audio: 'She is a corporate lawyer specializing in contracts.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con "She", "He" e "It" se utiliza siempre "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Despacho · Presente Simple',
            contexto: 'Elige el verbo correcto para una actividad habitual en el bufete.',
            texto: 'Attorneys ___ legal agreements before their clients sign them.',
            audio: 'Attorneys review legal agreements before their clients sign them.',
            opciones: ['reviews', 'reviewing', 'review', 'to review'],
            correcta: 2,
            explicacion: 'Con el sujeto plural "Attorneys", el verbo va en su forma base ("review").'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Litigio · Pasado Simple',
            contexto: 'Completa la oración sobre una audiencia celebrada ayer.',
            texto: 'Yesterday, the judge ___ the final verdict in the courtroom.',
            audio: 'Yesterday, the judge announced the final verdict in the courtroom.',
            opciones: ['announce', 'announcing', 'announced', 'announces'],
            correcta: 2,
            explicacion: '"Announced" es el pasado simple regular del verbo "announce".'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Contratos · Comparativos',
            contexto: 'Compara dos cláusulas contractuales.',
            texto: 'The revised contract is much ___ than the initial draft.',
            audio: 'The revised contract is much clearer than the initial draft.',
            opciones: ['clear', 'more clear', 'clearest', 'clearer'],
            correcta: 3,
            explicacion: 'Para adjetivos cortos como "clear", el comparativo es "clearer".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Cumplimiento · Presente Perfecto',
            contexto: 'Indica una vigencia legal desde una fecha específica.',
            texto: 'Both companies ___ complied with the regulation since 2024.',
            audio: 'Both companies have complied with the regulation since 2024.',
            opciones: ['has', 'have', 'are', 'was'],
            correcta: 1,
            explicacion: 'Con sujeto plural ("Both companies") en presente perfecto se usa "have".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Normativa · Verbos Modales',
            contexto: 'Selecciona el modal que expresa obligación legal vinculante.',
            texto: 'All parties ___ keep confidential information strictly private.',
            audio: 'All parties must keep confidential information strictly private.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: 'En textos legales y contratos, "must" o "shall" expresan obligación vinculante.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Cláusulas · Segundo Condicional',
            contexto: 'Completa la consecuencia hipotética de un incumplimiento.',
            texto: 'If either party breached the agreement, the contract ___ terminated immediately.',
            audio: 'If either party breached the agreement, the contract would be terminated immediately.',
            opciones: ['will be', 'is', 'would be', 'would have been'],
            correcta: 2,
            explicacion: 'El segundo condicional sigue la estructura: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Vocabulario Jurídico · Comprensión',
            contexto: 'Elige el significado correcto del término legal.',
            texto: 'What does “The defendant signed a non-disclosure agreement (NDA)” mean?',
            audio: 'The defendant signed a non-disclosure agreement.',
            opciones: [
                'They agreed to share secrets publicly.',
                'They legally agreed not to reveal confidential information.',
                'They cancelled the lawsuit.',
                'They hired a new attorney.'
            ],
            correcta: 1,
            explicacion: 'Un NDA ("Non-Disclosure Agreement") es un contrato de confidencialidad.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Derecho Mercantil · Voz Pasiva',
            contexto: 'Selecciona la estructura formal para un cierre de fusión.',
            texto: 'By next Friday, the merger documents ___ by the board of directors.',
            audio: 'By next Friday, the merger documents will have been ratified by the board of directors.',
            opciones: [
                'will have ratified',
                'will have been ratified',
                'are ratifying',
                'have been ratifying'
            ],
            correcta: 1,
            explicacion: 'Se usa futuro perfecto pasivo ("will have been ratified") porque los documentos reciben la acción.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Litigio Internacional · Precisión Léxica',
            contexto: 'Elige el término jurídico adecuado para anular una cláusula.',
            texto: 'The supreme court decided to ___ the unconstitutional clause.',
            audio: 'The supreme court decided to nullify the unconstitutional clause.',
            opciones: ['nullify', 'enforce', 'postpone', 'draft'],
            correcta: 0,
            explicacion: '"Nullify" significa invalidar o anular legalmente una norma o cláusula.'
        }
    ],

    'Gastronomía': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Cocina · Verbo To Be',
            contexto: 'Selecciona la conjugación correcta para presentar a un miembro de la brigada.',
            texto: 'He ___ the executive chef at a five-star restaurant.',
            audio: 'He is the executive chef at a five-star restaurant.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con "He", "She" e "It" se utiliza "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Preparación · Presente Simple',
            contexto: 'Elige el verbo correcto para una rutina diaria en cocina.',
            texto: 'Chefs ___ fresh vegetables before the restaurant opens.',
            audio: 'Chefs chop fresh vegetables before the restaurant opens.',
            opciones: ['chops', 'chopping', 'chop', 'to chop'],
            correcta: 2,
            explicacion: 'Con el sujeto plural "Chefs" el verbo va en su forma base ("chop" = picar).'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Servicio · Pasado Simple',
            contexto: 'Completa la oración sobre un banquete servido ayer.',
            texto: 'Yesterday, our kitchen team ___ over two hundred guests.',
            audio: 'Yesterday, our kitchen team served over two hundred guests.',
            opciones: ['serve', 'serving', 'served', 'serves'],
            correcta: 2,
            explicacion: '"Served" es el pasado simple del verbo "serve".'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Sabores · Comparativos',
            contexto: 'Compara dos salsas de la carta.',
            texto: 'This reduction sauce is much ___ than the traditional gravy.',
            audio: 'This reduction sauce is much richer than the traditional gravy.',
            opciones: ['rich', 'more rich', 'richest', 'richer'],
            correcta: 3,
            explicacion: 'Para adjetivos cortos como "rich", el comparativo se forma con "-er" (richer).'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Repostería · Presente Perfecto',
            contexto: 'Indica una acción de horneado recién terminada.',
            texto: 'The pastry chef ___ just baked the sourdough bread.',
            audio: 'The pastry chef has just baked the sourdough bread.',
            opciones: ['has', 'have', 'is', 'was'],
            correcta: 0,
            explicacion: 'Con sujeto singular ("The pastry chef") se utiliza "has".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Higiene · Verbos Modales',
            contexto: 'Selecciona el modal que indica una norma sanitaria obligatoria.',
            texto: 'Kitchen staff ___ store raw meat below cooked food in the refrigerator.',
            audio: 'Kitchen staff must store raw meat below cooked food in the refrigerator.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: '"Must" expresa obligación sanitaria para evitar contaminación cruzada.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Técnicas · Segundo Condicional',
            contexto: 'Completa la hipótesis culinaria.',
            texto: 'If you seared the steak at a higher temperature, it ___ a better crust.',
            audio: 'If you seared the steak at a higher temperature, it would develop a better crust.',
            opciones: ['will develop', 'develops', 'would develop', 'would have developed'],
            correcta: 2,
            explicacion: 'Segundo condicional: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Vocabulario Culinario · Comprensión',
            contexto: 'Elige el significado correcto de la técnica en cocina.',
            texto: 'What does “Simmer the broth for twenty minutes” mean?',
            audio: 'Simmer the broth for twenty minutes.',
            opciones: [
                'Freeze the broth immediately.',
                'Cook the broth gently just below boiling point.',
                'Fry the vegetables in hot oil.',
                'Serve the soup cold.'
            ],
            correcta: 1,
            explicacion: '"Simmer" significa cocer a fuego lento justo por debajo del punto de ebullición.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Alta Cocina · Voz Pasiva',
            contexto: 'Selecciona la estructura formal para un menú degustación.',
            texto: 'By 8:00 PM, all seven courses ___ by our sommelier and chef.',
            audio: 'By 8 PM, all seven courses will have been paired by our sommelier and chef.',
            opciones: [
                'will have paired',
                'will have been paired',
                'are pairing',
                'have been pairing'
            ],
            correcta: 1,
            explicacion: 'Futuro perfecto en voz pasiva ("will have been paired" = habrán sido maridados).'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Gestión Gastronómica · Precisión Léxica',
            contexto: 'Elige el término preciso para resaltar sabores en un platillo.',
            texto: 'A touch of citrus acidity helps to ___ the richness of the dish.',
            audio: 'A touch of citrus acidity helps to balance the richness of the dish.',
            opciones: ['balance', 'spoil', 'overcook', 'dilute'],
            correcta: 0,
            explicacion: '"Balance" significa equilibrar los sabores de una preparación.'
        }
    ],

    'Arquitectura': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Arquitectura · Verbo To Be',
            contexto: 'Selecciona la conjugación correcta para describir a un profesionista.',
            texto: 'She ___ an urban architect working on sustainable housing.',
            audio: 'She is an urban architect working on sustainable housing.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con "She", "He" e "It" se utiliza "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Estudio · Presente Simple',
            contexto: 'Elige el verbo correcto para el trabajo diario en despacho.',
            texto: 'Architects ___ 3D models and floor plans using CAD software.',
            audio: 'Architects design 3D models and floor plans using CAD software.',
            opciones: ['designs', 'designing', 'design', 'to design'],
            correcta: 2,
            explicacion: 'Con el sujeto plural "Architects" el verbo mantiene su forma base ("design").'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Obra · Pasado Simple',
            contexto: 'Completa la oración sobre una inspección realizada ayer.',
            texto: 'Yesterday, the structural engineer ___ the concrete foundation.',
            audio: 'Yesterday, the structural engineer inspected the concrete foundation.',
            opciones: ['inspect', 'inspecting', 'inspected', 'inspects'],
            correcta: 2,
            explicacion: '"Inspected" es el pasado simple regular de "inspect".'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Materiales · Comparativos',
            contexto: 'Compara la resistencia de dos materiales estructurales.',
            texto: 'Reinforced steel is much ___ than standard timber.',
            audio: 'Reinforced steel is much stronger than standard timber.',
            opciones: ['strong', 'more strong', 'strongest', 'stronger'],
            correcta: 3,
            explicacion: 'Para adjetivos cortos como "strong", el comparativo es "stronger".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Construcción · Presente Perfecto',
            contexto: 'Indica el avance continuo de una edificación.',
            texto: 'The contractors ___ built three floors since last month.',
            audio: 'The contractors have built three floors since last month.',
            opciones: ['has', 'have', 'are', 'was'],
            correcta: 1,
            explicacion: 'Con sujeto plural ("The contractors") en presente perfecto se usa "have".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Seguridad en Obra · Modales',
            contexto: 'Selecciona el modal que expresa una norma obligatoria en construcción.',
            texto: 'Visitors ___ wear a hard hat and safety boots on the construction site.',
            audio: 'Visitors must wear a hard hat and safety boots on the construction site.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: '"Must" expresa obligación estricta de seguridad en obra.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Diseño Bioclimático · Segundo Condicional',
            contexto: 'Completa la hipótesis de eficiencia energética.',
            texto: 'If the building had larger south-facing windows, it ___ more natural light.',
            audio: 'If the building had larger south-facing windows, it would receive more natural light.',
            opciones: ['will receive', 'receives', 'would receive', 'would have received'],
            correcta: 2,
            explicacion: 'Segundo condicional: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Vocabulario Estructural · Comprensión',
            contexto: 'Elige el significado correcto del término arquitectónico.',
            texto: 'What does “Do not demolish that load-bearing wall” mean?',
            audio: 'Do not demolish that load-bearing wall.',
            opciones: [
                'The wall is only decorative.',
                'The wall supports the weight of the structure above it.',
                'The wall needs a fresh coat of paint.',
                'The wall is made of glass.'
            ],
            correcta: 1,
            explicacion: '"Load-bearing wall" es un muro de carga que soporta peso estructural.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Urbanismo · Voz Pasiva',
            contexto: 'Selecciona la estructura formal para un proyecto público.',
            texto: 'By 2027, the new cultural center ___ using zero-emission materials.',
            audio: 'By 2027, the new cultural center will have been constructed using zero-emission materials.',
            opciones: [
                'will have constructed',
                'will have been constructed',
                'is constructing',
                'has been constructing'
            ],
            correcta: 1,
            explicacion: 'Futuro perfecto en voz pasiva ("will have been constructed").'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Restauración · Precisión Léxica',
            contexto: 'Elige el verbo técnico adecuado para rehabilitar un edificio histórico.',
            texto: 'The project aims to ___ the historic facade while modernizing the interior.',
            audio: 'The project aims to preserve the historic facade while modernizing the interior.',
            opciones: ['preserve', 'demolish', 'neglect', 'obstruct'],
            correcta: 0,
            explicacion: '"Preserve" significa conservar y proteger el patrimonio arquitectónico.'
        }
    ],

    'General': [
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Gramática · Verbo To Be',
            contexto: 'Selecciona la conjugación correcta para la tercera persona del singular.',
            texto: 'She ___ a university student in Pachuca.',
            audio: 'She is a university student in Pachuca.',
            opciones: ['are', 'is', 'am', 'be'],
            correcta: 1,
            explicacion: 'Con los pronombres "He", "She" e "It" siempre se utiliza "is".'
        },
        {
            nivelTag: 'Nivel Evaluado: A1 · Principiante',
            categoria: 'Presente Simple · Rutinas',
            contexto: 'Elige la forma verbal correcta para un sujeto plural.',
            texto: 'They ___ English every afternoon.',
            audio: 'They study English every afternoon.',
            opciones: ['studies', 'studying', 'study', 'to study'],
            correcta: 2,
            explicacion: 'En presente simple con "They" el verbo mantiene su forma base.'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Pasado Simple · Verbos Irregulares',
            contexto: 'Completa la oración indicando una acción terminada ayer.',
            texto: 'Yesterday, we ___ to the science museum.',
            audio: 'Yesterday, we went to the science museum.',
            opciones: ['go', 'gone', 'went', 'going'],
            correcta: 2,
            explicacion: '"Went" es el pasado simple irregular del verbo "go".'
        },
        {
            nivelTag: 'Nivel Evaluado: A2 · Básico',
            categoria: 'Comparativos · Vida Diaria',
            contexto: 'Compara dos medios de transporte.',
            texto: 'Taking the train is much ___ than driving in heavy traffic.',
            audio: 'Taking the train is much faster than driving in heavy traffic.',
            opciones: ['fast', 'more fast', 'fastest', 'faster'],
            correcta: 3,
            explicacion: 'Para adjetivos cortos como "fast", el comparativo es "faster".'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Presente Perfecto · Experiencia',
            contexto: 'Expresa una acción que comenzó en el pasado y continúa vigente.',
            texto: 'I ___ lived in this city since 2020.',
            audio: 'I have lived in this city since 2020.',
            opciones: ['has', 'have', 'am', 'was'],
            correcta: 1,
            explicacion: 'Con "I" y "since" se utiliza "have" + participio pasado.'
        },
        {
            nivelTag: 'Nivel Evaluado: B1 · Intermedio',
            categoria: 'Modales · Obligación',
            contexto: 'Selecciona el verbo modal que indica norma obligatoria.',
            texto: 'Passengers ___ fasten their seatbelts during takeoff.',
            audio: 'Passengers must fasten their seatbelts during takeoff.',
            opciones: ['must', 'might', 'could to', 'would'],
            correcta: 0,
            explicacion: '"Must" expresa obligación estricta.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Segundo Condicional · Hipótesis',
            contexto: 'Completa la situación hipotética en el presente.',
            texto: 'If I had more free time, I ___ another language.',
            audio: 'If I had more free time, I would learn another language.',
            opciones: ['will learn', 'learn', 'would learn', 'would have learned'],
            correcta: 2,
            explicacion: 'El segundo condicional sigue la estructura: If + pasado simple, would + verbo base.'
        },
        {
            nivelTag: 'Nivel Evaluado: B2 · Intermedio Alto',
            categoria: 'Comprensión Lectora · Expresiones',
            contexto: 'Elige la frase con el significado más cercano.',
            texto: 'What does “The conference was postponed until next week” mean?',
            audio: 'The conference was postponed until next week.',
            opciones: [
                'The conference was cancelled forever.',
                'The conference was rescheduled to a later date.',
                'The conference started earlier.',
                'Nobody attended the conference.'
            ],
            correcta: 1,
            explicacion: '"Postponed" significa posponer o reprogramar un evento.'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Voz Pasiva Formal · Reportes',
            contexto: 'Selecciona la estructura formal adecuada.',
            texto: 'By next year, the new international airport ___ completely.',
            audio: 'By next year, the new international airport will have been expanded completely.',
            opciones: [
                'will have expanded',
                'will have been expanded',
                'is expanding',
                'has been expanding'
            ],
            correcta: 1,
            explicacion: 'Futuro perfecto en voz pasiva ("will have been expanded").'
        },
        {
            nivelTag: 'Nivel Evaluado: C1 · Avanzado',
            categoria: 'Precisión Léxica · Comunicación',
            contexto: 'Elige el verbo más preciso en un contexto profesional.',
            texto: 'We must ___ the root cause of the problem before making a decision.',
            audio: 'We must identify the root cause of the problem before making a decision.',
            opciones: ['identify', 'ignore', 'postpone', 'hesitate'],
            correcta: 0,
            explicacion: '"Identify the root cause" significa identificar la causa raíz.'
        }
    ]
};

// Comprensión auditiva: se reproduce opciones[correcta] y el alumno elige lo que oyó.
// Formato compacto: [nivel, categoría, opciones, índice correcto, explicación]
window.SHIFTLY_BANCO_ESCUCHA = {
    sistemas: [
        ["A1", "TI · Equipo", ["I work on the web team.", "I walk to the web team.", "I worked on the web team.", "I work on the wet team."], 0,
            "Se escucha «I work on» (trabajo en), en presente."],
        ["A2", "TI · Incidentes", ["The server started at nine last night.", "The server stopped at nine last night.", "The server stopped at five last night.", "The service stopped at nine last night."], 1,
            "«Stopped» (se detuvo) y «nine» (nueve) son las palabras clave."],
        ["B1", "TI · Control de versiones", ["Could you pull your changes before the code review?", "Could you push your changes after the code review?", "Could you push your changes before the code review?", "Could you push your charges before the code review?"], 2,
            "«Push your changes before the code review»: sube tus cambios antes de la revisión."],
        ["B2", "DevOps · Despliegues", ["We should roll out the update if the error rate keeps rising.", "We should roll back the update if the error rate stops rising.", "We should roll back the upload if the error rate keeps rising.", "We should roll back the update if the error rate keeps rising."], 3,
            "«Roll back» es revertir una versión; «keeps rising» indica que sigue subiendo."],
        ["C1", "TI · Post-mortem", ["Had we monitored the logs more closely, we would have caught the memory leak.", "Had we monitored the locks more closely, we would have caught the memory leak.", "Had we monitored the logs more closely, we would have caught the memory peak.", "If we monitor the logs more closely, we will catch the memory leak."], 0,
            "Condicional invertido «Had we monitored…»; «memory leak» es una fuga de memoria."]
    ],
    medicina: [
        ["A1", "Medicina · Hospital", ["The doctor is in room four.", "The nurse is in room four.", "The nurse is in room five.", "The nurse is in the waiting room."], 1,
            "«The nurse» (la enfermera) y «room four» (sala cuatro)."],
        ["A2", "Medicina · Síntomas", ["The patient has a fever this morning.", "The patient had a fever yesterday evening.", "The patient had a fever yesterday morning.", "The parent had a fever yesterday morning."], 2,
            "Pasado «had a fever» y «yesterday morning» (ayer por la mañana)."],
        ["B1", "Medicina · Dosis", ["Please take this medicine twice a day after meals.", "Please take this medicine three times a day after meals.", "Please take this medicine twice a day before meals.", "Please take this medicine twice a week after meals."], 0,
            "«Twice a day after meals»: dos veces al día después de comer."],
        ["B2", "Medicina · Seguimiento", ["Her blood pressure has risen since we changed the dosage.", "Her blood pressure has dropped since we changed the diagnosis.", "Her blood pressure had dropped before we changed the dosage.", "Her blood pressure has dropped since we changed the dosage."], 3,
            "«Has dropped» (ha bajado) desde que cambiamos la «dosage» (dosis)."],
        ["C1", "Medicina · Diagnóstico", ["The biopsy results were conclusive, so we won't need to run further tests.", "The biopsy results were inconclusive, so we'll need to run further tests.", "The biopsy results were inconclusive, so we'll need to run fewer tests.", "The biopsy results were inclusive, so we'll need to run further tests."], 1,
            "«Inconclusive» (no concluyentes), por eso se necesitan «further tests» (más pruebas)."]
    ],
    derecho: [
        ["A1", "Derecho · Agenda", ["The lawyer had a meeting today.", "The lawyers have a meeting today.", "The lawyer has a meeting today.", "The lawyer has a meeting Tuesday."], 2,
            "«The lawyer has a meeting today»: presente y «today» (hoy)."],
        ["A2", "Derecho · Contratos", ["We signed the contract last Friday.", "We signed the contract last Monday.", "We read the contract last Friday.", "We signed the contract this Friday."], 0,
            "«Signed» (firmamos) y «last Friday» (el viernes pasado)."],
        ["B1", "Derecho · Obligaciones", ["The client must pay the fee within thirteen days.", "The client must pay the fee within thirty days.", "The client must pay the fine within thirty days.", "The client may pay the fee within thirty days."], 1,
            "«Must» (obligación), «fee» (honorario) y «thirty» (treinta), no «thirteen»."],
        ["B2", "Derecho · Tribunales", ["The judge discussed the case due to insufficient evidence.", "The judge dismissed the case despite insufficient evidence.", "The judge dismissed the claim due to insufficient evidence.", "The judge dismissed the case due to insufficient evidence."], 3,
            "«Dismissed the case» (desestimó el caso) «due to» (debido a) falta de pruebas."],
        ["C1", "Derecho · Cláusulas", ["Notwithstanding the foregoing, either party may terminate this agreement with sixty days' notice.", "Notwithstanding the foregoing, neither party may terminate this agreement with sixty days' notice.", "Notwithstanding the foregoing, either party may terminate this agreement with sixteen days' notice.", "Notwithstanding the foregoing, either party may terminate this agreement without sixty days' notice."], 0,
            "«Either party» (cualquiera de las partes) y «with sixty days' notice» (con 60 días de aviso)."]
    ],
    gastronomia: [
        ["A1", "Cocina · Platillos", ["The soup is not hot.", "The soup is hot.", "The soup was hot.", "The rice is hot."], 1,
            "«The soup is hot»: la sopa está caliente, en presente y afirmativo."],
        ["A2", "Cocina · Mise en place", ["I cooked the onions and peppers this morning.", "I cut the onions and peppers this evening.", "I cut the onions and peppers this morning.", "I cut the lemons and peppers this morning."], 2,
            "«Cut» (corté), «onions» (cebollas) y «this morning» (esta mañana)."],
        ["B1", "Cocina · Conservación", ["Keep the fish in the fridge until the guests arrive.", "Keep the fish in the freezer until the guests arrive.", "Keep the dish in the fridge until the guests arrive.", "Keep the fish in the fridge until the guests leave."], 0,
            "«Fish» (pescado), «fridge» (refrigerador) y «arrive» (lleguen)."],
        ["B2", "Cocina · Salsas", ["If the sauce gets too thin, add a little stock.", "If the sauce gets too thick, add a little salt.", "If the sauce gets too thick, add a lot of stock.", "If the sauce gets too thick, add a little stock."], 3,
            "«Too thick» (muy espesa) se corrige con «a little stock» (un poco de caldo)."],
        ["C1", "Cocina · Emplatado", ["The dish could have been plated before the garnish wilted.", "The dish should have been plated before the garnish wilted.", "The dish should have been plated after the garnish wilted.", "The dish should have been plated before the garnish melted."], 1,
            "«Should have been plated»: debió emplatarse antes de que la guarnición se marchitara («wilted»)."]
    ],
    arquitectura: [
        ["A1", "Arquitectura · Vivienda", ["The house has three floors.", "The house has two doors.", "The house has two floors.", "The houses have two floors."], 2,
            "«The house has two floors»: la casa tiene dos pisos."],
        ["A2", "Arquitectura · Obra", ["We visited the site last week.", "We visited the site last month.", "We designed the site last week.", "We visited the city last week."], 0,
            "«Visited the site» (visitamos la obra) y «last week» (la semana pasada)."],
        ["B1", "Arquitectura · Cliente", ["The client wants bigger windows in the dining room.", "The client wants bigger windows in the living room.", "The client wants bigger walls in the living room.", "The client wanted bigger windows in the living room."], 1,
            "«Wants bigger windows» (quiere ventanas más grandes) en la «living room» (sala)."],
        ["B2", "Arquitectura · Estructuras", ["The beams must be replaced before we add another floor.", "The beams must be reinforced after we add another floor.", "The beams must be reinforced before we add another door.", "The beams must be reinforced before we add another floor."], 3,
            "«Reinforced» (reforzadas) «before» (antes) de agregar otro «floor» (piso)."],
        ["C1", "Arquitectura · Cálculo", ["Had the load calculations been accurate, the slab wouldn't have cracked.", "Had the road calculations been accurate, the slab wouldn't have cracked.", "Had the load calculations been accurate, the slab wouldn't have collapsed.", "If the load calculations are accurate, the slab won't crack."], 0,
            "«Load calculations» (cálculo de cargas) y «cracked» (se agrietó), con condicional invertido."]
    ],
    general: [
        ["A1", "General · Presentaciones", ["My name is Laura and I am a teacher.", "My name is Laura and I am a student.", "My name is Laura and I was a student.", "My name is Nora and I am a student."], 1,
            "«Laura», «I am» (presente) y «a student» (estudiante)."],
        ["A2", "General · Horarios", ["The meeting starts at ten thirteen.", "The meeting started at ten thirty.", "The meeting starts at ten thirty.", "The meeting ends at ten thirty."], 2,
            "«Starts» (empieza, presente) a las «ten thirty» (10:30), no «thirteen»."],
        ["B1", "General · Experiencia", ["I've been working here for almost three years.", "I've been working here for almost two years.", "I've been waiting here for almost three years.", "I'd been working here for almost three years."], 0,
            "Presente perfecto continuo «I've been working» y «three years»."],
        ["B2", "General · Plazos", ["Unless we receive the files today, we'll have to cancel the launch.", "Once we receive the files today, we'll be able to start the launch.", "Unless we review the files today, we'll have to postpone the launch.", "Unless we receive the files today, we'll have to postpone the launch."], 3,
            "«Unless» (a menos que) «receive» (recibamos) y «postpone» (posponer)."],
        ["C1", "General · Negocios", ["Little did we know that the merger would reshape the entire company.", "Little did we know that the merger would reshape the entire industry.", "We knew little about how the merger would reshape the entire industry.", "Little did we know that the measure would reshape the entire industry."], 1,
            "Inversión enfática «Little did we know» y «merger» (fusión) que transformaría la «industry»."]
    ]
};
