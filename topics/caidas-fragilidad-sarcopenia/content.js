// topics/caidas-fragilidad-sarcopenia/content.js: Caídas, Fragilidad y Sarcopenia.
// Cubre el ítem "Caídas, fragilidad y sarcopenia" del bloque XIII (Geriatría, cluster
// "Valoración y síndromes geriátricos") del temario.
//
// DELIMITACIÓN: los tres síndromes que deciden si un adulto mayor sigue caminando solo. Cómo se
// detectan en la consulta, qué se valora en quien tiene riesgo alto y qué intervención tiene
// evidencia. La osteoporosis y el riesgo de fractura viven en `osteoporosis`; el síncope como
// tal, en su tema; la valoración geriátrica integral y la polifarmacia en general, en sus propios
// ítems del bloque XIII. Aquí se tocan solo en lo que cambia la conducta ante una caída.
//
// Estructura: tema-monografía, como `factores-riesgo-cardiovascular`. `modalLabels` reetiqueta
// los campos genéricos. Las fichas van en tres grupos de `compGroups`:
//   1. Caídas (8): detección, valoración multifactorial, caída inexplicada, fármacos, ejercicio,
//      temor a caer, hospital y residencias, Parkinson y deterioro cognitivo.
//   2. Fragilidad (2): detección y plan de manejo.
//   3. Sarcopenia (2): diagnóstico y tratamiento.
//
// Fuentes (6 dic 2026). Las verificó PubMed (autores, volumen, páginas y DOI):
// [1] World Falls Guidelines 2022 (Montero-Odasso, Age Ageing), en Bibliografia/X. Geriatría/
//     Valoración y síndromes geriátricos/. Las páginas que se citan son las del PDF (marcador eN
//     de la extracción); la página impresa de la revista es una menos. Sin cláusula anti-IA.
// [2] EWGSOP2 2019 (Cruz-Jentoft, Age Ageing), misma carpeta. Página del PDF: la de la revista es
//     15 más (p. 1 del PDF = p. 16). Sin cláusula anti-IA.
// [3] ICFSR 2019, fragilidad física (Dent, J Nutr Health Aging), acceso abierto CC BY 4.0 en PMC
//     (PMC6800406). No está en Bibliografia/. Se cita por número de recomendación (tabla 1).
// [4] ICFSR 2018, sarcopenia (Dent, J Nutr Health Aging), acceso abierto en PMC (PMC12280515).
//     No está en Bibliografia/. Se cita por número de recomendación (tabla 1).
// [5] Criterios de Beers de la AGS 2023 (J Am Geriatr Soc), en Bibliografia/X. Geriatría/
//     Valoración y síndromes geriátricos/. Solo para la lista de fármacos que aumentan el riesgo
//     de caída (tabla 3, p. 15-16 del PDF = p. 2066-2067; tabla 5, p. 19 = p. 2070).
//
// Lo que NO está, y por qué (declarado en la definición):
// - El umbral de presión ortostática (20/10 mmHg): la guía de caídas dice cómo medirla pero no
//   da la cifra, y remite a la guía de síncope de la ESC 2018, que no está en Bibliografia/.
// - El punto de corte del SARC-F y de la escala FRAIL: ni EWGSOP2 ni la ICFSR lo dan en el texto.
//   La calculadora de fragilidad usa el fenotipo de Fried, que sí trae sus cortes en [1] p. 11.
// - El tratamiento de la osteoporosis tras una caída: [1] lo deja fuera de su alcance y pide
//   vincular con quien valore el hueso (p. 6). Vive en `osteoporosis`.
//
// Sin em dash (ver [[feedback-no-em-dash]]). Tildes en todo el texto visible; claves sin tilde.

export const meta = {
  id: 'caidas-fragilidad-sarcopenia',
  titulo: 'Caídas, Fragilidad y Sarcopenia',
  subtitulo: 'Geriatría · Medicina Interna',
  accent: '#4f6b3a',
  accentDim: '#a9b99a'
};

// Mismo marcado que citeHTML() de engine/study-view.js, para citar dentro de los textos con HTML.
// Índices 1-based comprobados a mano contra `bibliografia`: el motor no valida estas citas.
function cite(...nums) {
  return '<sup class="cite">' + nums.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ')">' + n + '</a>').join(',') + '</sup>';
}

// Definición, comprobada en la fuente el 22 dic 2026: p. 5 y 8 (definición de caída y 30% anual en mayores de 65). Sin definicionCite a propósito: las citas ya van dentro del texto.
export const bibliografia = [
  // 1. Bibliografia/ (repo), 37 p. Definiciones (tabla 2, p. 8), búsqueda oportunista y 3KQ (p. 9),
  //    marcha y algoritmo (figura 1, p. 10), fragilidad (p. 11), dominios de la valoración (tabla 4,
  //    p. 12), recomendaciones (tabla 5, p. 13-14), fármacos y cognición (p. 15), cardiovascular
  //    (p. 16-17), depresión y riesgo bajo (p. 19), ejercicio y multidominio (p. 21), hipotensión
  //    ortostática (p. 22), dolor, visión, temor a caer y vitamina D (p. 23-24), hospital y
  //    residencias (p. 24-25), Parkinson (p. 26), fragilidad y caídas (p. 28).
  'Montero-Odasso M, van der Velde N, Martin FC, Petrovic M, Tan MP, Ryg J, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205. doi:10.1093/ageing/afac205',
  // 2. Bibliografia/ (repo), 16 p. Definición (p. 4-5), herramientas de medida (p. 6-7), algoritmo
  //    F-A-C-S, subcategorías y obesidad sarcopénica (p. 9-10), puntos de corte (tabla 3, p. 10).
  'Cruz-Jentoft AJ, Bahat G, Bauer J, Boirie Y, Bruyère O, Cederholm T, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing. 2019;48(1):16-31. doi:10.1093/ageing/afy169',
  // 3. PMC6800406 (acceso abierto, CC BY 4.0). Tabla 1, recomendaciones 1 a 15.
  'Dent E, Morley JE, Cruz-Jentoft AJ, Woodhouse L, Rodríguez-Mañas L, Fried LP, et al. Physical frailty: ICFSR international clinical practice guidelines for identification and management. J Nutr Health Aging. 2019;23(9):771-787. doi:10.1007/s12603-019-1273-z',
  // 4. PMC12280515 (acceso abierto). Tabla 1, recomendaciones 1A a 7A.
  'Dent E, Morley JE, Cruz-Jentoft AJ, Arai H, Kritchevsky SB, Guralnik J, et al. International clinical practice guidelines for sarcopenia (ICFSR): screening, diagnosis and management. J Nutr Health Aging. 2018;22(10):1148-1161. doi:10.1007/s12603-018-1139-9',
  // 5. Bibliografia/ (repo), 30 p. Tabla 3 (historia de caídas o fracturas, p. 15-16 del PDF) y
  //    tabla 5 (3 o más fármacos activos en el sistema nervioso central, p. 19).
  'By the 2023 American Geriatrics Society Beers Criteria® Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-2081. doi:10.1111/jgs.18372'
];

export const definicionText = `<p style="margin:0 0 14px;">Una <strong>caída</strong> es un evento inesperado en el que la persona termina en el suelo, el piso o un nivel más bajo. Le ocurre cada año al 30% de los mayores de 65, y en ellos las consecuencias son más graves: lesiones, horas en el suelo sin poder levantarse, miedo a moverse y pérdida de independencia.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Tres síndromes que se alimentan entre sí.</strong> La <strong>fragilidad</strong> es un estado de vulnerabilidad aumentada a la dependencia o la muerte ante un estresor, y duplica el riesgo de caídas recurrentes. La <strong>sarcopenia</strong> es un trastorno progresivo y generalizado del músculo esquelético que se asocia a caídas, fracturas, discapacidad física y mortalidad. Las dos se pueden detectar en la consulta con pruebas sencillas (fuerza de prensión, velocidad de la marcha, levantarse de una silla) y las dos responden al mismo tratamiento de base: ejercicio con un componente de fuerza.${cite(1, 2, 3, 4)}</p>
<p style="margin:0 0 14px;"><strong>La idea que ordena todo.</strong> Preguntar por caídas a todo adulto mayor, porque no lo cuentan; estratificar el riesgo en bajo, intermedio o alto; y reservar la valoración multifactorial completa para el riesgo alto, donde una intervención con varios componentes adaptada a la persona es lo que funciona.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Límite de este tema.</strong> La guía de caídas explica cómo medir la presión ortostática pero no da la cifra que define la hipotensión ortostática; para estudiar el síncope remite a la guía de la ESC de 2018, que no está entre las fuentes. Ni EWGSOP2 ni la ICFSR dan el punto de corte del cuestionario SARC-F ni de la escala FRAIL, así que aquí no se inventan. El tratamiento de la osteoporosis tras una caída está en el tema de Osteoporosis.${cite(1, 2, 3)}</p>
<p style="margin:0;">Las fichas van en tres grupos: ocho de caídas (de la detección a los entornos especiales), dos de fragilidad y dos de sarcopenia. Tres calculadoras: la estratificación del riesgo de caídas, el fenotipo de Fried y el algoritmo EWGSOP2.</p>`;

/* ---------------- Contenido ---------------- */
export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Detección en cualquier consulta',
      tituloB: 'Qué se valora en quien tiene riesgo alto',
      compensada: `Preguntar por caídas de forma rutinaria, porque muchos no lo cuentan: menos de un tercio de los hombres lo menciona si no se le pregunta. Todo adulto mayor en contacto con el sistema de salud, al menos una vez al año: ¿se cayó en el último año?, ¿se siente inestable al estar de pie o al caminar?, ¿le preocupa caerse? Una respuesta positiva lleva a valorar la gravedad de la caída y, si no fue grave, la marcha y el equilibrio.${cite(1)}`,
      descompensada: `La valoración multifactorial recorre marcha y equilibrio, fuerza, ayuda técnica, pies y calzado, temor a caer, mareo, visión, audición, actividades de la vida diaria, cognición y delirium, presión ortostática, incontinencia, corazón, enfermedades que contribuyen, depresión, fármacos, nutrición, vitamina D y entorno del hogar. Incluye además lo que la persona piensa de sus caídas, de sus causas y de cómo prevenirlas.${cite(1)}`
    },
    laboratorio: [
      { prueba: 'Hemoglobina, electrolitos y función tiroidea', utilidad: 'La anemia, los trastornos electrolíticos y la enfermedad tiroidea están entre las enfermedades que contribuyen a caer y se buscan en la valoración multifactorial. En la fragilidad, la anemia y el hipotiroidismo se buscan además como causas tratables de fatiga.' },
      { prueba: 'Vitamina B12, folato y tiamina', utilidad: 'La guía de caídas pide buscar déficit de vitaminas (B1, B12, ácido fólico) dentro de la valoración nutricional. En la fragilidad, el déficit de B12 es una de las causas de fatiga que el plan de manejo debe abordar.' },
      { prueba: '25-hidroxivitamina D', utilidad: 'En quien vive en la comunidad, según las guías locales. No hace falta medirla en residentes de una residencia ni en quien no sale de casa: tienen riesgo alto de déficit y reciben suplemento de forma estándar.' }
    ],
    no_invasivos: [
      { metodo: 'Velocidad de la marcha', interpretacion: 'Se mide en un recorrido de 4 metros. Es la prueba recomendada para predecir el riesgo de caídas en la estratificación (1A), y en la sarcopenia indica bajo desempeño físico, es decir, gravedad.', cutoff: 'Caídas: menor de 0.8 m/s en el texto, 0.8 o menos en la figura. Sarcopenia grave: 0.8 m/s o menos.' },
      { metodo: 'Timed Up and Go (TUG)', interpretacion: 'Levantarse de una silla, caminar 3 metros, volver y sentarse. Alternativa a la velocidad de la marcha (1B); la evidencia para estratificar el riesgo de caídas es menos consistente.', cutoff: 'Caídas: más de 15 s. Sarcopenia grave: 20 s o más.' },
      { metodo: 'Fuerza de prensión (dinamómetro)', interpretacion: 'Principal medida de fuerza muscular. Baja fuerza basta para hablar de sarcopenia probable e iniciar la búsqueda de causas y la intervención.', cutoff: 'Menos de 27 kg en el hombre y de 16 kg en la mujer.' },
      { metodo: 'Prueba de levantarse de la silla', interpretacion: 'Cinco veces sin usar los brazos. Mide la fuerza de las piernas (cuádriceps) y es la alternativa a la prensión en el algoritmo EWGSOP2.', cutoff: 'Más de 15 s para las 5 repeticiones.' },
      { metodo: 'Short Physical Performance Battery (SPPB)', interpretacion: 'Combina equilibrio de pie, velocidad de la marcha y levantarse de la silla. Sensible al cambio en los estudios de intervención.', cutoff: 'Sarcopenia grave: 8 puntos o menos.' },
      { metodo: 'Presión arterial acostado y de pie', interpretacion: 'Acostado al menos 5 minutos; de pie, lo antes posible (40 a 60 s) y luego cada minuto hasta los 3 minutos, o hasta los 5 si se sospecha hipotensión ortostática tardía.', cutoff: 'La guía de caídas no da la cifra que define la hipotensión ortostática.' },
      { metodo: 'Electrocardiograma de 12 derivaciones', interpretacion: 'Parte de la valoración cardiovascular inicial de todo el que cae, junto con la historia y la auscultación.', cutoff: 'Normal y sin sospecha de síncope: no hace falta estudiar más el corazón.' }
    ],
    imagen: [
      { modalidad: 'Absorciometría dual de rayos X (DXA)', hallazgos: 'Estima la masa muscular apendicular (ASM). Masa baja con menos de 20 kg en el hombre y de 15 kg en la mujer, o con ASM/talla² menor de 7.0 y de 5.5 kg/m². Los equipos de distintas marcas no dan resultados idénticos y la hidratación del paciente influye.' },
      { modalidad: 'Bioimpedancia (BIA)', hallazgos: 'No mide el músculo: lo estima a partir de la conductividad eléctrica con ecuaciones calibradas en una población concreta. Barata y portátil, pero la edad, el origen étnico y la hidratación del paciente alteran el resultado.' },
      { modalidad: 'Tomografía o resonancia', hallazgos: 'Son el estándar de referencia para medir la cantidad de músculo, pero no se usan en atención primaria por costo, falta de portabilidad y necesidad de personal entrenado, y sus puntos de corte no están bien definidos.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las reglas que ordenan la consulta: la estratificación del riesgo de caídas, las preguntas y pruebas de la marcha que la alimentan, la medición de la presión ortostática, tres herramientas de fragilidad, el algoritmo de la sarcopenia, los fármacos a revisar y la escala del temor a caer. Tres tienen calculadora.',
    escalas: [
      { nombre: 'Estratificación del riesgo de caídas (World Falls Guidelines 2022)', componentes: 'Caída en los últimos 12 meses o respuesta positiva a las 3 preguntas clave; gravedad de la caída; marcha y equilibrio.', formula: 'Riesgo ALTO: caída con lesión, 2 o más caídas en el año, fragilidad, quedarse en el suelo sin poder levantarse, o pérdida de conciencia o sospecha de síncope. Riesgo INTERMEDIO: sin nada de lo anterior pero con la marcha o el equilibrio alterados (velocidad de 0.8 m/s o menos según la figura, o TUG de más de 15 s). Riesgo BAJO: sin caídas ni preguntas positivas, o con una caída no grave y la marcha normal.', interpretacion: 'Bajo: educación y actividad física, reevaluar al año. Intermedio: ejercicio de equilibrio, marcha y fuerza dirigido, más educación, reevaluar al año. Alto: valoración multifactorial e intervención individualizada, con seguimiento a los 30 a 90 días.' },
      { nombre: 'Las tres preguntas clave (3KQ)', componentes: '¿Se cayó en el último año? ¿Se siente inestable al estar de pie o al caminar? ¿Le preocupa caerse?', formula: 'Cualquier respuesta positiva es un cribado positivo.', interpretacion: 'Más sensible que preguntar solo por caídas en el último año, que es muy específica pero deja muchos falsos negativos.' },
      { nombre: 'Velocidad de la marcha y Timed Up and Go', componentes: 'Velocidad en un recorrido de 4 m; tiempo para levantarse, caminar 3 m, volver y sentarse.', formula: 'Marcha alterada para caídas: velocidad de la marcha (1A) de 0.8 m/s o menos en la figura del algoritmo (el texto da el corte como menor de 0.8), o TUG de más de 15 s (alternativa, 1B, evidencia menos consistente).', interpretacion: 'Separan el riesgo intermedio del bajo en quien tuvo una caída no grave. La calculadora sigue la figura y avisa cuando la velocidad es exactamente 0.8.' },
      { nombre: 'Medición de la presión ortostática', componentes: 'Presión acostado y de pie.', formula: 'Acostado al menos 5 minutos; de pie a los 40 a 60 s y después cada minuto hasta los 3 minutos (hasta 5 si se sospecha hipotensión tardía), preguntando por síntomas.', interpretacion: 'Si se sospecha y no se detecta, medición latido a latido; si persiste la duda, mesa basculante. La guía de caídas no da la cifra que la define.' },
      { nombre: 'Fenotipo de fragilidad de Fried', componentes: 'Marcha lenta, baja actividad física, pérdida de peso no intencional, agotamiento y debilidad muscular.', formula: '3 o más criterios: frágil. 1 o 2: prefrágil. Ninguno: no frágil.', interpretacion: 'La fragilidad cuenta como criterio de riesgo alto de caídas. La pérdida de peso suele ser el último criterio en aparecer y, una vez presente, revertir la fragilidad es muy difícil.' },
      { nombre: 'Escala Clínica de Fragilidad (CFS)', componentes: 'Juicio clínico apoyado en pictogramas.', formula: 'De 1 (muy en forma) a 9 (enfermo terminal). La guía de caídas toma 4 o más como frágil.', interpretacion: 'Con más de 6, la persona tiene ya discapacidad para las actividades básicas, más que fragilidad.' },
      { nombre: 'Escala FRAIL', componentes: 'Fatiga, Resistencia, Ambulación (marcha lenta), enfermedades (Illness) y pérdida de peso (Loss) de 5% o más en el último año.', formula: 'Cinco componentes que pueden obtenerse de datos ya recogidos.', interpretacion: 'Recomendada por la ICFSR para el cribado, junto con la CFS y la escala de Edmonton (9 componentes, la más usada en el hospital). La fuente no da el punto de corte.' },
      { nombre: 'Algoritmo EWGSOP2 de sarcopenia (F-A-C-S)', componentes: 'Fuerza (prensión o silla), cantidad o calidad muscular (DXA, BIA, TC o RM) y desempeño físico (marcha, SPPB, TUG, 400 m).', formula: 'Fuerza baja: sarcopenia PROBABLE. Más masa o calidad baja: CONFIRMADA. Más desempeño bajo: GRAVE. Cortes: prensión menor de 27/16 kg, silla de más de 15 s, ASM menor de 20/15 kg o ASM/talla² menor de 7.0/5.5 kg/m², marcha de 0.8 m/s o menos, SPPB de 8 o menos, TUG de 20 s o más, 400 m sin completar o en 6 minutos o más.', interpretacion: 'La fuerza baja basta para buscar causas e iniciar la intervención: no hay que esperar a confirmar la masa.' },
      { nombre: 'Fármacos que aumentan el riesgo de caída (Beers 2023)', componentes: 'Historia de caídas o fracturas y lista de fármacos.', formula: 'Evitar: anticolinérgicos, antidepresivos (ISRS, IRSN y tricíclicos), antiepilépticos, antipsicóticos, benzodiacepinas, hipnóticos Z y opioides. Evitar también la combinación de 3 o más fármacos activos en el sistema nervioso central.', interpretacion: 'Si uno es imprescindible, reducir los demás fármacos activos en el sistema nervioso central. Las benzodiacepinas de acción corta no son más seguras que las de acción larga.' },
      { nombre: 'Temor a caer: FES-I y Short FES-I', componentes: 'Falls Efficacy Scale International y su versión corta.', formula: 'Instrumento estandarizado para medir la preocupación por caer.', interpretacion: 'FES-I o Short FES-I en la comunidad (1A); en el hospital o la residencia, sobre todo la Short FES-I (1B).' }
    ]
  },
  complicaciones: [
    /* ======================= Caídas ======================= */
    {
      nombre: 'Detección del riesgo de caídas', color: '#4f6b3a',
      definicion: 'Caída: evento inesperado en el que la persona termina en el suelo, el piso o un nivel más bajo. Caídas recurrentes: 2 o más en los últimos 12 meses. Caída grave: con lesión que requiere consultar a un médico, permanencia en el suelo sin poder levantarse durante al menos una hora, visita a urgencias o pérdida de conciencia.',
      fisiopatologia: 'Preguntar solo "¿se cayó en el último año?" es muy específico pero poco sensible, porque ignora los factores de riesgo frecuentes; añadir la inestabilidad y la preocupación por caer sube la sensibilidad. Una caída puede además ser la presentación de una enfermedad aguda: neumonía (sobre todo con delirium) o infarto sin dolor torácico.',
      epidemiologia: 'Cada año cae el 30% de los mayores de 65. La sensibilidad de la pregunta única sobre caídas sube del 43% entre los 65 y los 74 años al 67% en los mayores de 85.',
      clinica: 'El algoritmo tiene dos puertas de entrada. La búsqueda oportunista en cualquier consulta, y el adulto mayor que llega por una caída: a urgencias, al médico de primer contacto, a un servicio de fracturas, atendido en casa por paramédicos, o cuya caída se debió a una enfermedad aguda como una infección.',
      criterios_dx: 'Preguntar por caídas de forma rutinaria (1A), al menos una vez al año, con las 3 preguntas clave. Si hay caída o una respuesta positiva, valorar la gravedad: lesión, 2 o más caídas en el año, fragilidad, quedarse en el suelo sin poder levantarse, pérdida de conciencia o sospecha de síncope. Cualquiera de ellas es riesgo alto. Si no hay ninguna, evaluar la marcha y el equilibrio: velocidad de la marcha (1A) o, como alternativa, TUG (1B).',
      complementarios: 'Velocidad de la marcha en 4 m: menor de 0.8 m/s en el texto de la guía, 0.8 o menos en la figura del algoritmo. TUG de más de 15 s como alternativa, con evidencia menos consistente; predice caídas sobre todo en el adulto con menor funcionalidad.',
      tx_medico: 'Riesgo bajo: educación sobre prevención de caídas y actividad física, reevaluar cada año (bajo riesgo no es riesgo nulo). Riesgo intermedio: programa de ejercicio de equilibrio, marcha y fuerza, idealmente con fisioterapeuta, más educación; reevaluar al año. Riesgo alto: valoración multifactorial e intervención multidominio individualizada.',
      seguimiento_ambulatorio: 'Riesgo bajo e intermedio: reevaluar al año. Riesgo alto: seguimiento a los 30 a 90 días de iniciar la intervención.',
      pronostico: 'Esperar a que el paciente cuente sus caídas. Preguntar solo por caídas y olvidar la inestabilidad y el miedo a caer. Tratar como riesgo bajo al que llega con una caída con lesión o que pasó horas en el suelo. No buscar la neumonía o el infarto detrás de una caída nueva.',
      algoritmo: [
        'En cada contacto, al menos una vez al año: las 3 preguntas clave.',
        'Positiva: ¿lesión, 2 o más caídas, fragilidad, horas en el suelo, pérdida de conciencia o sospecha de síncope? Riesgo alto.',
        'Si no: velocidad de la marcha o TUG. Alterada: riesgo intermedio; normal: riesgo bajo.',
        'Alto: valoración multifactorial. Intermedio: ejercicio dirigido. Bajo: educación y actividad física.'
      ]
    },
    {
      nombre: 'Valoración multifactorial del adulto que cae', color: '#5c7a45',
      definicion: 'Evaluación estructurada de los factores que explican el riesgo de caer, en quien tiene riesgo alto, para diseñar con la persona una intervención con varios componentes adaptada a ella.',
      fisiopatologia: 'Las caídas casi nunca tienen una sola causa: se suman la marcha, la fuerza, los fármacos, la presión ortostática, la visión, la cognición y el entorno. Por eso la intervención que funciona en el riesgo alto es multidominio y no un solo componente.',
      epidemiologia: 'El adulto con riesgo alto según la estratificación. En el hospital, todo mayor de 65 años ingresado. En una residencia, todo residente, al ingresar y después al menos cada año o cuando cambie su situación.',
      factores_riesgo: [
        'Marcha y equilibrio, fuerza muscular y ayuda técnica (que sea adecuada y se use bien).',
        'Pies y calzado, incluido caminar descalzo.',
        'Temor a caer.',
        'Mareo y función vestibular, visión y audición.',
        'Actividades de la vida diaria.',
        'Cognición, delirium y depresión.',
        'Presión ortostática, enfermedad cardiovascular e incontinencia urinaria.',
        'Enfermedades que contribuyen: diabetes, artrosis, Parkinson, neuropatía, ictus, anemia, trastornos electrolíticos, tiroides, fragilidad, sarcopenia y osteoporosis.',
        'Fármacos que aumentan el riesgo de caída.',
        'Nutrición: desnutrición, obesidad, sarcopenia, déficit de vitaminas y consumo de alcohol.',
        'Peligros del hogar.'
      ],
      clinica: 'Una caída puede ser la presentación atípica de una enfermedad aguda, como una neumonía, sobre todo en el paciente agudo. Las pruebas se eligen según la persona (frágil o no), el lugar (comunidad, consulta, hospital, residencia) y los recursos disponibles.',
      criterios_dx: 'No es una puntuación: es recorrer los dominios con instrumentos validados. Marcha con velocidad en 4 m, SPPB o TUG; fuerza con la prueba de la silla o la prensión; temor a caer con la FES-I; depresión con la GDS; cognición con el reloj, MoCA o TMT-B; delirium con 4AT o CAM; incontinencia con el 3IQ; actividades con Katz o Barthel; nutrición con MNA o MUST; hogar con la Westmead.',
      laboratorio: 'Buscar anemia, trastornos electrolíticos y enfermedad tiroidea, y déficit de vitaminas B1, B12 y ácido fólico. La vitamina D se valora en la comunidad según las guías locales; en residentes o personas que no salen de casa no hace falta medirla, porque se suplementa de forma estándar.',
      complementarios: 'Presión acostado y de pie, y electrocardiograma de 12 derivaciones como parte de la valoración cardiovascular. Valoración de pies con derivación a podología si hace falta, y de la vista y el oído.',
      tx_medico: 'Intervención multidominio adaptada a lo encontrado: ejercicio de fuerza y equilibrio, revisión de fármacos, manejo de la hipotensión ortostática y de la enfermedad cardiovascular, tratamiento de las enfermedades agudas y crónicas, visión (cirugía de catarata en quien la necesita, refracción) y audición, pies y calzado, nutrición, continencia, temor a caer, educación y adaptación del hogar.',
      tx_farmacologico: 'Revisión estructurada de los fármacos con deprescripción de psicotrópicos, cardiovasculares y otros que aumentan el riesgo de caída (1B). Vitamina D solo en quien tiene riesgo de déficit, según las guías nacionales: no de forma universal.',
      tx_intervencionista: 'Cirugía de catarata del primer ojo y del segundo en quien la necesita. Vínculo explícito con quien valore el hueso, la osteoporosis y el riesgo de fractura, por la estrecha relación entre caídas y fracturas por fragilidad.',
      seguimiento_ambulatorio: 'A los 30 a 90 días de iniciar la intervención, para ajustar sus componentes.',
      pronostico: 'Hacer una lista de factores y no intervenir sobre ellos. Elegir un solo componente (solo ejercicio, solo vitamina D) en el paciente de riesgo alto. No preguntarle a la persona qué cree que causó la caída. Olvidar el hueso después de una caída.',
      algoritmo: [
        'Confirmar que el riesgo es alto.',
        'Recorrer los dominios con instrumentos validados, sin olvidar fármacos, presión ortostática y ECG.',
        'Acordar con la persona una intervención multidominio.',
        'Revisar a los 30 a 90 días.'
      ]
    },
    {
      nombre: 'Caída inexplicada y causa cardiovascular', color: '#8c3a34',
      definicion: 'Caída inexplicada: la que no tiene causa aparente tras la valoración multifactorial y no se explica por un peligro del entorno ni por una alteración de la marcha o del equilibrio. Es la puerta de entrada de las causas cardiovasculares.',
      fisiopatologia: 'Las caídas inexplicadas recurrentes son con mayor probabilidad de origen cardiovascular: hipotensión ortostática, síncope vasovagal, hipersensibilidad del seno carotídeo, bradiarritmias y taquiarritmias. La hipotensión ortostática se debe a deshidratación, fármacos, disfunción autonómica, sinucleinopatías e hipertensión.',
      clinica: 'Sospechar síncope ante caídas inexplicadas recurrentes, pérdida de conciencia o síntomas cardiovasculares. La hipotensión ortostática puede ser tardía y no verse en los primeros minutos.',
      criterios_dx: 'Valoración cardiovascular inicial en todo el que cae: historia de síntomas y antecedentes cardiovasculares, auscultación, presión acostado y de pie, y ECG de 12 derivaciones (1B). Si es normal, no se estudia más salvo que se sospeche síncope (1C). La caída inexplicada se estudia igual que un síncope, además de la valoración multifactorial (1A).',
      complementarios: 'Presión ortostática: acostado al menos 5 minutos, de pie a los 40 a 60 s y luego cada minuto hasta 3 minutos (5 si se sospecha forma tardía). Si se sospecha y no se detecta: medición latido a latido. Sospecha de síncope vasovagal o de hipotensión tardía con duda: mesa basculante. Sospecha de arritmia: monitorización cardiaca externa o implantable. El Holter de 24 a 48 horas no está indicado salvo que los episodios sean diarios.',
      dx_diferencial: 'Caída por un peligro del entorno, por alteración de la marcha o del equilibrio, o por una enfermedad aguda (neumonía con delirium, infarto sin dolor). La caída inexplicada lo es solo después de haber descartado lo anterior.',
      tx_medico: 'El manejo de la hipotensión ortostática forma parte de la intervención multidominio (1A): retirar o ajustar los fármacos responsables, hidratación y prendas de compresión.',
      tx_farmacologico: 'Fludrocortisona o midodrina se han usado dentro de programas multidominio, pero no hay estudios de una sola intervención para la hipotensión ortostática en la prevención de caídas. En el hipertenso, ajustar los antihipertensivos muy despacio y vigilar tras cada cambio.',
      tx_intervencionista: 'Las enfermedades cardiovasculares que se asocian a síncope (bradiarritmias, taquiarritmias) se tratan según las guías de síncope (1B), lo que incluye marcapasos o desfibrilador cuando están indicados.',
      pronostico: 'Llamar "mecánica" a una caída sin haber buscado su causa. Medir la presión de pie una sola vez y a los pocos segundos. Pedir un Holter de 24 horas para episodios mensuales. Retirar de golpe todos los antihipertensivos.',
      algoritmo: [
        'Todo el que cae: historia, auscultación, presión acostado y de pie, ECG.',
        'Normal y sin sospecha de síncope: no estudiar más el corazón.',
        'Caída inexplicada: estudiar como síncope.',
        'Hipotensión ortostática: retirar culpables, hidratar, compresión; antihipertensivos despacio.'
      ]
    },
    {
      nombre: 'Fármacos que aumentan el riesgo de caída', color: '#6b4a7a',
      definicion: 'Medicamentos que se sabe aumentan el riesgo de caer (FRIDs, por sus siglas en inglés). La revisión de fármacos con deprescripción es uno de los componentes de la intervención multidominio.',
      fisiopatologia: 'Los antidepresivos causan caídas por sedación, alteración del equilibrio y del tiempo de reacción, hipotensión ortostática, hiponatremia, retraso de la conducción cardiaca o arritmias y parkinsonismo inducido. Los opioides, por sedación, hipotensión ortostática e hiponatremia. La depresión no tratada también aumenta el riesgo.',
      factores_riesgo: [
        'Anticolinérgicos.',
        'Antidepresivos: ISRS, IRSN y tricíclicos (la evidencia es mixta y la más reciente señala a los IRSN).',
        'Antiepilépticos, incluidos los gabapentinoides.',
        'Antipsicóticos.',
        'Benzodiacepinas e hipnóticos Z.',
        'Opioides.',
        'Relajantes musculares, dentro de la combinación de 3 o más fármacos activos en el sistema nervioso central.',
        'Fármacos cardiovasculares que causan hipotensión ortostática.'
      ],
      clinica: 'Los criterios de Beers se aplican a mayores de 65 años en la comunidad, el hospital y las residencias, pero no en cuidados paliativos ni al final de la vida.',
      criterios_dx: 'Preguntar por caídas y por el riesgo de caer antes de prescribir un fármaco que lo aumente (1B). Para la revisión, usar una herramienta validada y estructurada (1C): STOPPFall, STOPP/START, STOPPFrail, criterios de Beers o FORTA.',
      tx_farmacologico: 'La revisión de fármacos y la deprescripción adecuada forman parte de la intervención multidominio (1B), y en los residentes de una residencia siempre (1C). Con historia de caídas o fracturas, evitar los grupos de la lista salvo que no haya alternativa más segura; las benzodiacepinas de acción corta no son más seguras. Antiepilépticos solo para convulsiones o trastornos del ánimo; opioides solo para el dolor agudo grave. Si uno es imprescindible, reducir los demás fármacos activos en el sistema nervioso central, y no combinar 3 o más.',
      tx_medico: 'Para el dolor, combinar opciones no farmacológicas (fisioterapia, terapia cognitivo-conductual) con las farmacológicas, buscando el menor riesgo de efectos adversos.',
      pronostico: 'Atribuir la caída a la edad sin revisar la lista de fármacos. Cambiar una benzodiacepina de vida larga por una corta pensando que es más segura. Sumar un hipnótico a un paciente que ya toma un opioide y un antidepresivo. Retirar el antidepresivo y dejar la depresión sin tratar.',
      algoritmo: [
        'Antes de prescribir: preguntar por caídas.',
        'Revisar la lista con una herramienta validada (STOPPFall, Beers).',
        'Deprescribir lo que sobra; si algo es imprescindible, reducir el resto de los activos en el sistema nervioso central.',
        'Nunca 3 o más fármacos activos en el sistema nervioso central juntos.'
      ]
    },
    {
      nombre: 'Ejercicio y otras intervenciones', color: '#3f6b52',
      definicion: 'El ejercicio es la intervención con más evidencia para prevenir caídas, y se recomienda a todo adulto mayor sea cual sea su riesgo. Los demás componentes (visión, pies, vitamina D, entorno) se añaden según lo encontrado en la valoración.',
      fisiopatologia: 'El ejercicio de equilibrio y funcional mejora la marcha, la fuerza y la respuesta a los desequilibrios. Los beneficios se pierden al dejarlo, por eso tiene que mantenerse en el tiempo.',
      epidemiologia: 'Todo adulto mayor, también quien vive en una residencia y quien tiene deterioro cognitivo leve o demencia leve a moderada, si quiere y puede.',
      tx_medico: 'Ejercicio de equilibrio y funcional 3 o más veces por semana, individualizado, con intensidad progresiva durante al menos 12 semanas y mantenido después para más efecto (1A). Añadir, cuando sea posible, Tai Chi y/o entrenamiento de fuerza progresivo individualizado (1B). En residencias, ejercicio individualizado y supervisado (1B).',
      tx_farmacologico: 'Vitamina D solo si hay riesgo de déficit, diaria y según las guías nacionales; no de forma universal. Dar 1000 UI diarias o más no redujo las caídas en quienes alcanzaron una 25-hidroxivitamina D de 30 ng/mL o más frente a quienes quedaron por debajo.',
      tx_intervencionista: 'Optimizar la visión: cirugía de catarata del primer ojo y del segundo en quien la necesita, y evitar los lentes multifocales al caminar fuera de casa en el adulto activo. Unos lentes con nueva graduación pueden aumentar el riesgo de caer a corto plazo, y conviene advertirlo.',
      seguimiento_ambulatorio: 'Mantener el ejercicio: el beneficio desaparece al suspenderlo. Reevaluar la marcha y el equilibrio en cada revisión del riesgo.',
      pronostico: 'Recomendar "caminar más" como única prescripción. Programas cortos, sin progresión y sin continuidad. Excluir del ejercicio al paciente con demencia leve. Dar vitamina D a todos como si fuera la intervención para caídas.',
      algoritmo: [
        'Ejercicio de equilibrio y funcional, 3 o más veces por semana.',
        'Progresivo, al menos 12 semanas, y mantenido.',
        'Añadir Tai Chi o fuerza progresiva cuando sea posible.',
        'Completar con visión, pies, hogar y vitamina D solo si hay riesgo de déficit.'
      ]
    },
    {
      nombre: 'Temor a caer', color: '#8a6a1f',
      definicion: 'La preocupación por caer (temor a caer, ansiedad, baja confianza en el equilibrio, baja autoeficacia). Preguntar por "preocupación" en vez de por "miedo" es menos intenso y emocional, y por eso más aceptable para muchas personas mayores.',
      fisiopatologia: 'La preocupación excesiva por caer altera la marcha y el equilibrio y aumenta así la tendencia a caer, sobre todo en el adulto mayor deprimido, en quien la depresión y el temor a caer suelen coexistir.',
      epidemiologia: 'Forma parte de las 3 preguntas clave del cribado y de la valoración multifactorial de todo adulto con riesgo alto.',
      criterios_dx: 'Incluir la preocupación por caer en la valoración multifactorial (1B), con un instrumento estandarizado: FES-I o Short FES-I en la comunidad (1A); en el hospital o la residencia, la FES-I o sobre todo la Short FES-I (1B).',
      tx_medico: 'Ejercicio, terapia cognitivo-conductual y/o terapia ocupacional, como parte de un enfoque multidisciplinario, para reducir el temor a caer en la comunidad (1B). Los programas supervisados de tipo holístico, como pilates o yoga, tuvieron los mayores efectos en las revisiones sistemáticas.',
      pronostico: 'No preguntarlo porque el paciente no se ha caído. Interpretar la restricción de actividad como prudencia. Tratar el temor sin buscar una depresión detrás.',
      algoritmo: [
        'Preguntar por la preocupación por caer.',
        'Medirla con la FES-I o la Short FES-I.',
        'Ofrecer ejercicio, terapia cognitivo-conductual o terapia ocupacional.',
        'Buscar depresión.'
      ]
    },
    {
      nombre: 'Caídas en el hospital y en residencias', color: '#2e6b7a',
      definicion: 'Dos entornos con reglas propias. En el hospital, el ingreso por una caída y la caída durante el ingreso. En la residencia, todos los residentes se consideran de riesgo alto.',
      fisiopatologia: 'Tras una caída en el hospital pesan la enfermedad intercurrente, sus complicaciones y el delirium. Promover la movilidad es importante para conservar la independencia, y eso crea una tensión con la prevención de caídas que hay que manejar, sobre todo en el paciente muy frágil.',
      epidemiologia: 'Hospital: todo adulto de más de 65 años ingresado. Residencia: todo residente.',
      criterios_dx: 'Hospital: valoración multifactorial en todo mayor de 65 ingresado, y NO usar escalas de riesgo puntuadas para sustituirla (2B). Residencia: no se hace cribado, porque todos son de riesgo alto (1A); valoración al ingreso (1C), repetida al menos cada año. Tras cualquier caída, en los dos entornos, una valoración posterior a la caída (E): mecanismo, lesiones y precipitantes como una enfermedad intercurrente o un delirium.',
      laboratorio: 'En los residentes no hace falta medir la vitamina D antes de suplementar: su riesgo de déficit es alto y la suplementación es estándar.',
      tx_medico: 'Hospital: educación adaptada sobre prevención de caídas a todo mayor de 65 (1A) y estrategias personalizadas según los factores encontrados (1C en agudos, 1B en subagudos); protocolos institucionales. Residencia: enfoque multifacético con formación del personal y una herramienta de apoyo a la decisión (1B), actividad física (1C) y ejercicio supervisado (1B).',
      tx_farmacologico: 'Residencia: optimizar la nutrición con alimentos ricos en calcio y proteínas, y suplementar vitamina D como parte de la intervención multidominio (1B). La estrategia siempre incluye la deprescripción racional de los fármacos que aumentan el riesgo de caída (1C).',
      dx_diferencial: 'No hay evidencia sólida para recomendar alarmas de cama o de silla, calcetines antideslizantes ni contenciones físicas con el único fin de prevenir caídas en el hospital. En la residencia se recomienda en contra de las contenciones físicas para prevenir caídas (1B).',
      seguimiento_ambulatorio: 'La valoración posterior a la caída en la residencia sirve además para evitar traslados innecesarios al hospital.',
      pronostico: 'Usar una escala de riesgo puntuada en lugar de la valoración. Sujetar al paciente para que no se caiga. Pedir alarmas o calcetines antideslizantes como medida principal. Trasladar al hospital a todo residente que cae sin valorarlo antes.',
      algoritmo: [
        'Hospital: valoración multifactorial a todo mayor de 65, sin escalas puntuadas.',
        'Residencia: todos son de riesgo alto; valoración al ingreso y cada año.',
        'Después de cada caída: mecanismo, lesiones y precipitantes.',
        'Nunca contenciones físicas para prevenir caídas.'
      ]
    },
    {
      nombre: 'Caídas en el Parkinson y el deterioro cognitivo', color: '#5c5c6b',
      definicion: 'Dos poblaciones con más caídas y con recomendaciones propias. La demencia y el deterioro cognitivo leve duplican el riesgo de caídas y de lesiones por caída (fractura de cadera, de brazo y traumatismo craneal). En el Parkinson y trastornos relacionados, las caídas son muy frecuentes.',
      fisiopatologia: 'En el deterioro cognitivo pesa sobre todo la función ejecutiva, que se asocia a caídas aun en grados leves. En el Parkinson, el congelamiento de la marcha es un factor de riesgo importante que tiene intervenciones específicas.',
      epidemiologia: 'Adultos mayores con deterioro cognitivo leve, demencia leve a moderada, o Parkinson.',
      criterios_dx: 'Incluir la evaluación cognitiva en la valoración multifactorial (1B). En el Parkinson, valorar el riesgo con una herramienta autorreferida de 3 factores: caída en el último año, congelamiento de la marcha en el último mes y marcha lenta (2B).',
      tx_medico: 'Deterioro cognitivo leve o demencia leve a moderada en la comunidad: ejercicio para prevenir caídas si quiere y puede (1B). Parkinson: ofrecer intervención multidominio (2B), y en el estadio inicial o intermedio sin deterioro cognitivo o con deterioro leve, ejercicio individualizado de equilibrio y fuerza (1A).',
      pronostico: 'Excluir del ejercicio al paciente con demencia. No preguntar por el congelamiento de la marcha en el Parkinson. Omitir la evaluación cognitiva en quien cae.',
      algoritmo: [
        'Evaluar la cognición en todo el que cae.',
        'Deterioro leve o demencia leve a moderada: ejercicio si quiere y puede.',
        'Parkinson: caída previa, congelamiento y marcha lenta.',
        'Parkinson temprano o intermedio: ejercicio de equilibrio y fuerza.'
      ]
    },
    /* ======================= Fragilidad ======================= */
    {
      nombre: 'Fragilidad física: detección', color: '#7a3b2e',
      definicion: 'Estado clínico en el que aumenta la vulnerabilidad de la persona a desarrollar dependencia y/o morir ante un estresor. Se considera un estado de pre-discapacidad, entendida la discapacidad como necesitar ayuda para las actividades básicas de la vida diaria.',
      fisiopatologia: 'Es dinámica: la persona puede pasar de un estado a otro. Una hospitalización puede llevar a un adulto de robusto a frágil, y la actividad física puede revertirla al menos en parte, sobre todo en sus etapas tempranas. Se distingue de la comorbilidad y de la discapacidad: se puede ser frágil sin ninguna de las dos.',
      epidemiologia: 'Alrededor del 15% de los mayores de 65 y más del 25% de los mayores de 85. Más frecuente con menor escolaridad y nivel socioeconómico bajo. La fragilidad duplica el riesgo de caídas recurrentes, y la prefragilidad lo aumenta un 30%.',
      criterios_dx: 'Fenotipo de Fried: debilidad (prensión baja), lentitud (marcha lenta), pérdida de peso no intencional, agotamiento autorreferido y baja actividad física; 3 o más es frágil, 1 o 2 prefrágil, ninguno no frágil. Escala Clínica de Fragilidad de 1 a 9, con 4 o más como frágil para la guía de caídas. La ICFSR recomienda también la escala FRAIL y la de Edmonton.',
      clinica: 'La pérdida de peso suele ser el último criterio en aparecer, y una vez presente es muy difícil revertir la fragilidad. Una valoración geriátrica integral es demasiado compleja para usarla como instrumento de cribado.',
      tx_medico: 'Cribado oportunista de todo mayor de 65 con un instrumento simple y validado, adecuado al lugar (recomendación fuerte). Valoración clínica de quien sale positivo para fragilidad o prefragilidad, para identificar sus signos y sus mecanismos (recomendación fuerte).',
      pronostico: 'Confundir fragilidad con edad avanzada o con multimorbilidad. Esperar a la discapacidad para actuar. Usar la valoración geriátrica integral como herramienta de cribado.',
      algoritmo: [
        'Todo mayor de 65: cribado oportunista con un instrumento validado.',
        'Fried: 3 o más criterios, frágil; 1 o 2, prefrágil.',
        'Positivo para fragilidad o prefragilidad: valoración clínica.',
        'La fragilidad es criterio de riesgo alto de caídas.'
      ]
    },
    {
      nombre: 'Fragilidad física: plan de manejo', color: '#8c5a2e',
      definicion: 'Plan integral que la ICFSR recomienda para toda persona con fragilidad: atacar sus causas tratables, prescribir actividad física con un componente de fuerza y sostener a la persona con apoyo social.',
      fisiopatologia: 'El ejercicio de fuerza tiene una fuerte relación dosis-respuesta en el adulto mayor frágil. Los programas multicomponente (fuerza, aeróbico y equilibrio) fueron eficaces para manejar la fragilidad.',
      epidemiologia: 'Toda persona con fragilidad, y quien tiene prefragilidad como componente preventivo. No está pensado para quien ya tiene una discapacidad establecida.',
      laboratorio: 'El plan aborda las causas tratables de fatiga: depresión, anemia, hipotensión, hipotiroidismo y déficit de vitamina B12. De ahí la hemoglobina, la función tiroidea y la B12, además de la búsqueda de las causas tratables de pérdida de peso.',
      tx_medico: 'Programa de actividad física multicomponente (recomendación fuerte), con un componente de fuerza progresivo (recomendación fuerte, certeza moderada): es la primera línea. Suplemento de proteínas o calorías cuando hay pérdida de peso o desnutrición (condicional), y puede darse junto con la actividad física (condicional). Consejo sobre salud oral. Apoyo social según las necesidades (recomendación fuerte). Entrenamiento en casa (condicional).',
      tx_farmacologico: 'Revisar la polifarmacia, sea racional o no. No hay tratamiento farmacológico recomendado para la fragilidad. Vitamina D solo si hay déficit. No se recomienda terapia hormonal para la fragilidad, aunque la persona pueda necesitarla por otra enfermedad.',
      tx_intervencionista: 'Derivar a geriatría a la persona con fragilidad avanzada o grave, cuando sea apropiado.',
      pronostico: 'Prescribir solo caminar, sin componente de fuerza. Dar suplemento proteico a todos, sin pérdida de peso ni desnutrición. Recetar un fármaco o una hormona "para la fragilidad". Olvidar la depresión, la anemia o el hipotiroidismo como causa del agotamiento.',
      algoritmo: [
        'Revisar fármacos y buscar causas de pérdida de peso y de fatiga.',
        'Actividad física multicomponente con fuerza progresiva.',
        'Proteínas o calorías si hay pérdida de peso o desnutrición.',
        'Apoyo social; fragilidad avanzada, a geriatría.'
      ]
    },
    /* ======================= Sarcopenia ======================= */
    {
      nombre: 'Sarcopenia: diagnóstico (EWGSOP2)', color: '#2c5f7c',
      definicion: 'Trastorno progresivo y generalizado del músculo esquelético que se asocia a mayor probabilidad de caídas, fracturas, discapacidad física y mortalidad. EWGSOP2 pone en el centro la fuerza baja; la masa o calidad baja la confirma y el desempeño bajo indica gravedad. Tiene código propio en la CIE-10-MC (M62.84).',
      fisiopatologia: 'Primaria cuando solo se explica por la edad; secundaria cuando hay otra causa: enfermedad sistémica, inactividad o desnutrición. Aguda si dura menos de 6 meses (suele seguir a una enfermedad o lesión aguda) y crónica si dura 6 meses o más (se asocia a enfermedades progresivas y a más mortalidad). La obesidad sarcopénica es masa magra reducida con exceso de adiposidad.',
      epidemiologia: 'Entre el 6 y el 22% de los mayores de 65. Cribado anual a partir de los 65 años, o tras un evento de salud mayor (condicional).',
      clinica: 'Se busca ante caídas, debilidad, lentitud de la marcha, dificultad para levantarse de una silla, o pérdida de peso o de masa muscular. El cuestionario SARC-F (fuerza, ayuda para caminar, levantarse de la silla, subir escaleras y caídas) tiene sensibilidad baja a moderada y especificidad muy alta.',
      criterios_dx: 'Búsqueda con SARC-F o sospecha clínica (la ICFSR acepta también la velocidad de la marcha). Fuerza baja (prensión menor de 27 kg en el hombre y de 16 en la mujer, o silla de más de 15 s): sarcopenia probable. Masa baja (ASM menor de 20 y 15 kg, o ASM/talla² menor de 7.0 y 5.5 kg/m²): confirmada. Desempeño bajo (marcha de 0.8 m/s o menos, SPPB de 8 o menos, TUG de 20 s o más, o no completar 400 m o tardar 6 minutos o más): grave.',
      complementarios: 'Masa muscular con DXA (la ICFSR la prefiere, condicional) o BIA; TC y RM son el estándar de referencia pero no se usan en atención primaria. Donde no hay otro método, la circunferencia de pantorrilla (menor de 31 cm) sirve como sustituto diagnóstico.',
      dx_diferencial: 'Ante fuerza baja, considerar otras causas de debilidad: depresión, ictus, trastornos del equilibrio y enfermedad vascular periférica. La sarcopenia se superpone con la fragilidad física (comparten fuerza de prensión, velocidad de la marcha y pérdida de peso), pero la fragilidad es multidimensional y más amplia.',
      tx_medico: 'En la práctica clínica, la fuerza baja ya basta para buscar las causas e iniciar la intervención, sin esperar a medir la masa. Quien sale positivo en el cribado se deriva para confirmar el diagnóstico (condicional).',
      pronostico: 'Diagnosticar por la masa muscular sin medir la fuerza. Esperar a la DXA para empezar a tratar. Descartarla en el paciente obeso. Usar puntos de corte europeos sin pensar en la población propia.',
      algoritmo: [
        'Buscar: SARC-F o sospecha clínica.',
        'Fuerza: prensión o silla. Baja: probable, y ya se interviene.',
        'Masa: DXA o BIA. Baja: confirmada.',
        'Desempeño: marcha, SPPB, TUG o 400 m. Bajo: grave.'
      ]
    },
    {
      nombre: 'Sarcopenia: tratamiento', color: '#3d6b8a',
      definicion: 'El tratamiento de la sarcopenia según la ICFSR: entrenamiento de fuerza como primera línea, proteínas como complemento, y ningún fármaco como primera línea.',
      fisiopatologia: 'El entrenamiento de fuerza mejora la fuerza, la masa muscular esquelética y la función física. Por eso la intervención nutricional se plantea siempre combinada con la de actividad física, no sola.',
      epidemiologia: 'Todo adulto mayor con sarcopenia probable o confirmada.',
      tx_medico: 'Prescribir entrenamiento de fuerza (recomendación fuerte, certeza moderada). Considerar suplemento de proteínas o una dieta rica en proteínas (condicional), hablar con el paciente de la importancia de una ingesta adecuada de calorías y proteínas (condicional), y combinar la intervención nutricional con la de actividad física (condicional).',
      tx_farmacologico: 'No hay evidencia suficiente para recomendar vitamina D sola ni hormonas anabólicas en la sarcopenia. Los fármacos no se recomiendan como primera línea: los que están en desarrollo (por ejemplo, anticuerpos contra la miostatina) aumentan la masa pero poco la fuerza.',
      seguimiento_ambulatorio: 'Reevaluar la fuerza y el desempeño físico, y repetir el cribado cada año o tras un evento de salud mayor.',
      pronostico: 'Prescribir solo proteína sin ejercicio. Dar vitamina D o testosterona como tratamiento de la sarcopenia. Prescribir actividad aeróbica sin componente de fuerza.',
      algoritmo: [
        'Entrenamiento de fuerza: primera línea.',
        'Proteínas o dieta rica en proteínas, junto con el ejercicio.',
        'Sin vitamina D sola, sin hormonas, sin fármacos como primera línea.',
        'Reevaluar fuerza y desempeño.'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El orden de la consulta del adulto mayor que cae o puede caer: detectar, estratificar, valorar a quien tiene riesgo alto e intervenir.',
    parametros: [
      'Paso 1: preguntar por caídas en cada contacto, al menos una vez al año, con las 3 preguntas clave.',
      'Paso 2: valorar la gravedad (lesión, 2 o más caídas, fragilidad, horas en el suelo, pérdida de conciencia o síncope) y, si no hay nada, la marcha.',
      'Paso 3: asignar el riesgo bajo, intermedio o alto.',
      'Paso 4: en el riesgo alto, valoración multifactorial con fármacos, presión ortostática, ECG, cognición, visión, pies y hogar.',
      'Paso 5: buscar fragilidad y sarcopenia, que comparten tratamiento de base: ejercicio con fuerza.'
    ],
    criterios_uci_general: 'Caída con lesión, 2 o más caídas en el año, fragilidad, quedarse en el suelo sin poder levantarse, pérdida de conciencia o sospecha de síncope. En el hospital, todo mayor de 65 ingresado; en la residencia, todo residente.',
    criterios_tips_general: 'Riesgo intermedio: fisioterapia para el ejercicio de equilibrio, marcha y fuerza. Caídas inexplicadas recurrentes: estudio de síncope, con monitorización cardiaca si se sospecha arritmia. Problemas de pies: podología. Catarata: cirugía. Fragilidad avanzada: geriatría. Caída con fractura o riesgo de fractura: quien valore el hueso.',
    criterios_trasplante_general: 'Contenciones físicas para prevenir caídas. Escalas de riesgo puntuadas en el hospital en lugar de la valoración. Vitamina D universal. Fármacos u hormonas para la fragilidad o la sarcopenia. Holter de 24 a 48 horas para episodios que no son diarios. Tres o más fármacos activos en el sistema nervioso central juntos.',
    prevencion: 'A todo adulto mayor, sea cual sea su riesgo: consejo sobre prevención de caídas y actividad física, con ejercicio de equilibrio y funcional que se mantenga en el tiempo.'
  }
};

/* ---------------- Citas ---------------- */
// Por campo y 1-based. [1] World Falls Guidelines 2022 (página del PDF); [2] EWGSOP2 2019 (página
// del PDF); [3] ICFSR fragilidad 2019 y [4] ICFSR sarcopenia 2018, por número de recomendación;
// [5] Beers 2023 (página del PDF). Junto a cada ficha, el pasaje que sostiene los campos de la
// regla mínima.
export const compCites = {
  // [1] p. 5 ("They occur in 30% of adults aged over 65 years annually"), p. 8 (tabla 2: "an
  // unexpected event in which an individual comes to rest on the ground, floor, or lower level";
  // "Two or more falls reported in the previous 12 months"; severe fall "require a consultation
  // with a physician; ... lying on the ground without capacity to get up for at least one hour;
  // prompt a visit to the emergency room (ER); associated with loss of consciousness"; "less than
  // a third mentioning them to their clinician if not directly asked"), p. 9 ("Clinicians should
  // routinely ask about falls ... GRADE: 1A"; "at least once yearly"; las 3 preguntas; "highly
  // specific ... but has a low sensitivity"; "increases from 43% ... to 67%"), p. 10 ("Gait or
  // balance disturbances should be assessed following a positive answer"; "Gait Speed for
  // predicting falls risk. GRADE: 1A"; TUG "cut-off value of >15 seconds, although evidence for
  // fall risk stratification is mixed"; figura 1: criterios de gravedad, riesgo bajo, intermedio y
  // alto, "Follow-up in 30-90 days"), p. 11 (neumonía con delirium, infarto sin dolor torácico),
  // p. 12 (tabla 4: "4-m walking length (<0.8 m/s)"), p. 19 ("low risk does not mean 'no risk at
  // all' ... reassessed annually"; intermedio "strength and balance exercise").
  'Detección del riesgo de caídas': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], complementarios: [1], tx_medico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 11 (dominios; "Choice of assessments ... frail vs. non-frail ... the setting ... the
  // resources available"), p. 12 (tabla 4: los instrumentos de cada dominio; "anaemia, electrolyte
  // disorders, thyroid disease"; "vitamin deficiencies (vitamin D see below; vitamin B1, B12, folic
  // acid)"; "Assess vitamin D status in community dwellers based on local guidelines. If at high
  // risk for deficiency (care home residents, home bound)" no hace falta medir), p. 14 (perspectiva
  // de la persona, 1B), p. 6 ("explicit linkage is needed with clinicians and services that can
  // assess bone health"), p. 13 ("medication review and appropriate deprescribing of FRIDs should
  // be part of multidomain falls prevention interventions. 1B"), p. 21 ("optimising vision
  // (cataract surgery for those who need it, refraction)"; lista de componentes multidominio),
  // p. 24 (vitamina D "reserved for those at risk", "does not support universal"), p. 25
  // (residencias: al ingreso "and be repeated at least once annually").
  'Valoración multifactorial del adulto que cae': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 8 (tabla 2, caída inexplicada), p. 16 ("history, ... auscultation, lying and standing
  // blood pressure and 12-lead electrocardiogram should be performed. 1B"; "In the absence of
  // abnormalities ... no further cardiovascular assessment is required, unless syncope is
  // suspected (i.e. recurrent unexplained falls). 1C"; "further cardiovascular assessment for
  // unexplained falls should be the same as that for syncope ... 1A"; causas: hipotensión
  // ortostática, vasovagal, seno carotídeo, bradi y taquiarritmias; causas de la hipotensión
  // ortostática), p. 17 (latido a latido, mesa basculante; "If arrhythmias are suspected ...
  // referred for external or internal cardiac monitoring"; "supine for at least 5 minutes ...
  // 40-60 seconds ... 1-minute intervals up to 3 minutes, or up to 5 minutes"; Holter de 24 a 48 h
  // no indicado salvo episodios diarios), p. 22 ("management of orthostatic hypotension should be
  // included as a component of multidomain intervention in fallers. 1A"; "culprit medications,
  // rehydration, compression garments and medications (e.g. fludrocortisone and midodrine), there
  // are no single intervention studies"; "antihypertensive medications titrated very slowly";
  // síncope por guías, 1B).
  'Caída inexplicada y causa cardiovascular': { definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], pronostico: [1] },
  // [1] p. 8 (tabla 2, definición de FRIDs), p. 15 ("assessing for fall history and the risk of falls
  // before prescribing potential fall risk increasing drugs (FRIDs) ... 1B"; "validated,
  // structured screening and assessment tool ... 1C"; "STOPP/START, STOPPFall, STOPPFrail, Beers
  // Criteria, FORTA"; "deprescribing ... part of multidomain ... 1B"; "in long-term care residents
  // ... should always include rational deprescribing ... 1C"), p. 19 ("Antidepressants are FRIDs
  // and contribute to (or cause) falling through causing sedation, impaired balance/reaction time,
  // orthostatic hypotension, hyponatremia, cardiac conduction delay/arrhythmia and/or drug-induced
  // Parkinsonism"; depresión no tratada), p. 23 ("opioids, increase fall risk ... sedation,
  // orthostatic hypotension and hyponatremia"; physiotherapy and cognitive behavioural therapy).
  // [5] p. 1 del PDF (resumen, ámbito: "except hospice and end-of-life care settings"), p. 15-16 (tabla 3,
  // "History of falls or fractures": anticolinérgicos, antidepresivos, antiepilépticos,
  // antipsicóticos, benzodiacepinas, hipnóticos Z, opioides; "Avoid unless safer alternatives are
  // not available"; "shorter-acting ones are not safer than long-acting ones"; "Antiepileptics:
  // avoid except for seizures and mood disorders. Opioids: avoid except for pain management in the
  // setting of severe acute pain"; "consider reducing the use of other CNS-active medications"),
  // p. 19 (tabla 5: "Any combination of ≥3 of these CNS-active drugs", relajantes incluidos).
  'Fármacos que aumentan el riesgo de caída': { definicion: [1], fisiopatologia: [1], factores_riesgo: [1, 5], clinica: [5], criterios_dx: [1], tx_farmacologico: [1, 5], tx_medico: [1], pronostico: [1, 5] },
  // [1] p. 21 ("balance, functional ... three times or more weekly which are individualised,
  // progressed in intensity for at least 12 weeks and continued longer for greater effect ...
  // 1A"; "Tai Chi and/or additional individualised progressive resistance strength training.
  // 1B"; "regardless of their assessed risk of falling or age"; residencias, supervisado, 1B;
  // "Benefits of exercise are lost on cessation"), p. 14 (deterioro cognitivo leve y demencia leve a moderada,
  // ejercicio, 1B), p. 24 (cataratas del primer ojo y de ambos; multifocales fuera de casa; "short-
  // term increased fall risk when dispensing new prescription glasses"; "daily vitamin D
  // supplementation should be recommended in accordance with national nutrition guidelines, but
  // current evidence does not support universal"; "≥1,000 IU daily did not reduce falls ... ≥30
  // ng/ml versus those with levels <30 ng/ml").
  'Ejercicio y otras intervenciones': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 19 ("excessive concern about falling contributes to increased fall risk in depressed
  // older adults. It negatively influences gait and balance"), p. 24 (términos: "concerns about
  // falling ... less intense and emotional"; "Include an assessment of concerns about falling ...
  // 1B"; "FES-I or Short FES-I in community-dwelling older adults. 1A"; "FES-I or especially the
  // Short FES-I ... acute care hospitals or long-term care facilities. 1B"; "exercise, cognitive
  // behavioural therapy and/or occupational therapy ... 1B"; "Pilates or yoga, had the largest
  // effect sizes").
  'Temor a caer': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [1] p. 13-14 (tabla 5, WG 5: "hospitalised older adults >65 years of age have a multifactorial
  // falls risk assessment"; "against using scored falls risk screening tools in hospitals ...
  // 2B"; educación "≥65 years of age ... 1A"; estrategias personalizadas 1C/1B; residencias "high
  // risk ... 1A", al ingreso 1C, post-caída E; "against the use of physical restraints as a measure
  // for falls prevention in care homes. 1B"; "food rich in calcium and proteins, as well as vitamin
  // D supplementation as part of a multidomain intervention ... 1B"), p. 12 (vitamina D en
  // residentes sin medir), p. 15 (deprescripción en residencias, 1C), p. 24 (post-caída en el
  // hospital: "mechanism of the fall, any resulting injuries, any precipitating factors (such as new
  // intercurrent illness, complications or delirium)"), p. 18 ("there is a tension that needs to
  // be managed between promoting mobility and preventing falls, especially in very frail older
  // adults"), p. 25 ("no robust research evidence to recommend the use of (i) bed/chair alarms, (ii)
  // grip socks/non-slip socks ... and (iii) the use of physical restraints"; protocolos; evitar el
  // traslado innecesario a agudos).
  'Caídas en el hospital y en residencias': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], dx_diferencial: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 15 ("Dementia and mild cognitive impairment double the risk of falls and falls-related
  // injuries including hip fractures, fractures of the arm and head injuries"; "Low cognitive
  // performance ..., particularly of executive function"; evaluación cognitiva, 1B), p. 14 (tabla
  // 5, WG 7: herramienta de 3 factores, 2B; multidominio, 2B; "early to mid-stage and with mild or
  // no cognitive impairment ... balance and resistance training exercise. 1A"; ejercicio en el
  // deterioro cognitivo, 1B), p. 26 ("'Freezing' is an important falls risk factor ... and can be
  // targeted with specific interventions").
  'Caídas en el Parkinson y el deterioro cognitivo': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [3] introducción ("a clinical state in which there is an increase in an individual's
  // vulnerability for developing an increased dependency and/or mortality when exposed to a
  // stressor"; "around 15% ... over 25%"; "pre-disability"; "hospitalisation can transition an
  // older adult from robust to frail"; "Weight loss is usually the last of these five physical
  // characteristics to manifest"; CFS "higher than 6 ... disability"; FRAIL y Edmonton), rec. 1
  // ("All adults aged 65 years and over should be offered opportunistic screening ... Strong"), rec.
  // 2 ("Clinical assessment of frailty should be performed for all older adults screening as
  // positive for frailty or pre-frailty"). [1] p. 11 ("The FP includes 5 criteria ... ≥3 ...
  // 'frail', 1 or 2 as prefrail, and 0 as not frail"; CFS "A score ≥4 is considered as frail"),
  // p. 28 ("frailty doubles the risk of recurrent falls while being pre-frail increases this risk
  // by 30%").
  'Fragilidad física: detección': { definicion: [3], fisiopatologia: [3], epidemiologia: [1, 3], criterios_dx: [1, 3], clinica: [3], tx_medico: [3], pronostico: [3] },
  // [3] tabla 1, rec. 3 ("A comprehensive care plan for frailty should systematically address
  // polypharmacy, the management of sarcopenia, treatable causes of weight loss, and the causes of
  // fatigue (depression, anaemia, hypotension, hypothyroidism, and vitamin B12 deficiency)"), rec.
  // 4 (geriatra, CBR), recs. 5 y 6 (multicomponente; "progressive, resistance-training component
  // Strong Moderate"), recs. 7 y 8 (proteína o calorías con pérdida de peso o desnutrición,
  // condicional; con actividad física, condicional), rec. 9 (salud oral), rec. 10 ("Pharmacological
  // treatment as presently available is not recommended"), rec. 11 (vitamina D "unless vitamin D
  // deficiency is present"), rec. 13 (hormonas), rec. 14 (apoyo social, fuerte), rec. 15 (en casa,
  // condicional); "not targeted towards those persons who already have well-established
  // disability"; dosis-respuesta del ejercicio de fuerza.
  'Fragilidad física: plan de manejo': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], tx_intervencionista: [3], pronostico: [3] },
  // [2] p. 4-5 (tabla 1: "Sarcopenia is a progressive and generalised skeletal muscle disorder that
  // is associated with increased likelihood of adverse outcomes including falls, fractures,
  // physical disability and mortality"; probable, confirmada, grave), p. 6 (SARC-F "low-to-moderate
  // sensitivity and very high specificity"; TC y RM "gold standards" no usados en primaria; DXA de
  // distintas marcas; hidratación; silla "without using his or her arms", cuádriceps), p. 5
  // (sospecha clínica: "falling, feeling weak, slow walking speed, difficulty rising from a chair or
  // weight loss/muscle wasting"), p. 7 (BIA; TUG "walk to a marker 3 m away"; pantorrilla "<31 cm"
  // como sustituto), p. 9 (primaria y secundaria; aguda "<6 months", crónica; obesidad sarcopénica),
  // p. 10 (figura 1 y tabla 3: "Grip strength <27 kg / <16 kg", silla ">15 s for five rises", ASM
  // "<20 kg / <15 kg", ASM/height² "<7.0 kg/m² / <5.5 kg/m²", "Gait speed ≤0.8 m/s", "SPPB ≤8 point
  // score", "TUG ≥20 s", "400 m walk test Non-completion or ≥6 min"; "In clinical practice, this is
  // enough to trigger assessment of causes and start intervention"; otras causas de debilidad:
  // depresión, ictus, equilibrio, vascular periférica; fragilidad "multidimensional"). [4] M62.84 y
  // "6 - 22 %"; recs. 1A (anual o tras un evento mayor), 1B (marcha o SARC-F), 1C (derivar al
  // positivo), 2B (DXA, condicional).
  'Sarcopenia: diagnóstico (EWGSOP2)': { definicion: [2, 4], fisiopatologia: [2], epidemiologia: [4], clinica: [2], criterios_dx: [2, 4], complementarios: [2, 4], dx_diferencial: [2], tx_medico: [2, 4], pronostico: [2] },
  // [4] tabla 1: rec. 3A ("prescription of resistance-based training ... Strong +++"; "improve
  // muscle strength, skeletal muscle mass and physical function"), 4A a 4C (proteína o dieta rica
  // en proteína, condicional; calorías y proteínas, condicional; "combined with a physical activity
  // intervention", condicional), 5A ("Insufficient evidence exists to determine whether a Vitamin D
  // supplementation regime by itself is effective"), 6A (hormonas anabólicas, insuficiente), 7A
  // ("Pharmacological interventions are not recommended as first-line therapy"); miostatina
  // ("a marked increase in muscle mass and a small increase in strength"); rec. 1A (cribado anual).
  'Sarcopenia: tratamiento': { definicion: [4], fisiopatologia: [4], epidemiologia: [2, 4], tx_medico: [4], tx_farmacologico: [4], seguimiento_ambulatorio: [4], pronostico: [4] }
};

export const estigmas = [];
export const biopsia = null;
export const escalaRefs = {
  'Estratificación del riesgo de caídas (World Falls Guidelines 2022)': [1],
  'Las tres preguntas clave (3KQ)': [1],
  'Velocidad de la marcha y Timed Up and Go': [1],
  'Medición de la presión ortostática': [1],
  'Fenotipo de fragilidad de Fried': [1, 3],
  'Escala Clínica de Fragilidad (CFS)': [1, 3],
  'Escala FRAIL': [3],
  'Algoritmo EWGSOP2 de sarcopenia (F-A-C-S)': [2],
  'Fármacos que aumentan el riesgo de caída (Beers 2023)': [5],
  'Temor a caer: FES-I y Short FES-I': [1]
};
export const escalaCalc = {
  'Estratificación del riesgo de caídas (World Falls Guidelines 2022)': 'caidas-wfg',
  'Fenotipo de fragilidad de Fried': 'fragilidad-fried',
  'Algoritmo EWGSOP2 de sarcopenia (F-A-C-S)': 'sarcopenia-ewgsop2'
};
export const diagCites = { laboratorio: [1, 3], no_invasivos: [1, 2], imagen: [2, 4] };
export const diagnosticoIntro = 'Lo que se pregunta en cualquier consulta, lo que se mide con pruebas sencillas de desempeño y lo que se pide al laboratorio o a la imagen cuando hace falta.';
export const clasificacionCite = [1, 2, 3, 5];
export const seguimientoCite = [1, 3];

export const compGroups = [
  { title: 'Caídas', items: [
    'Detección del riesgo de caídas',
    'Valoración multifactorial del adulto que cae',
    'Caída inexplicada y causa cardiovascular',
    'Fármacos que aumentan el riesgo de caída',
    'Ejercicio y otras intervenciones',
    'Temor a caer',
    'Caídas en el hospital y en residencias',
    'Caídas en el Parkinson y el deterioro cognitivo'
  ] },
  { title: 'Fragilidad', items: [
    'Fragilidad física: detección',
    'Fragilidad física: plan de manejo'
  ] },
  { title: 'Sarcopenia', items: [
    'Sarcopenia: diagnóstico (EWGSOP2)',
    'Sarcopenia: tratamiento'
  ] }
];
export const complicacionesIntro = 'Las 8 primeras fichas son las caídas, de la detección a los entornos especiales; las 2 siguientes, la fragilidad; las 2 últimas, la sarcopenia. Fragilidad y sarcopenia comparten pruebas (prensión, marcha) y tratamiento de base: ejercicio con un componente de fuerza.';
export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Detección y pruebas' },
  { id: 'clasificacion', label: 'Escalas y calculadoras' },
  { id: 'complicaciones', label: 'Caídas, fragilidad, sarcopenia' },
  { id: 'seguimiento', label: 'En la consulta' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'Qué es',
  fisiopatologia: 'Por qué ocurre o por qué importa',
  epidemiologia: 'A quién y cuándo',
  factores_riesgo: 'Qué buscar',
  clinica: 'Cómo se presenta',
  criterios_dx: 'Cómo se detecta o se define',
  laboratorio: 'Laboratorio',
  complementarios: 'Pruebas',
  dx_diferencial: 'Qué descartar o qué no hacer',
  tx_medico: 'Intervención',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos y derivación',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Errores frecuentes',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Los cinco pasos de la consulta',
  criterios_uci: 'Riesgo alto de caídas',
  criterios_tips: 'Cuándo derivar',
  criterios_trasplante: 'Qué no hacer',
  prevencion: 'Para todos'
};
export const arbol = {
  root: { title: 'CAÍDAS, FRAGILIDAD Y SARCOPENIA', color: '#4f6b3a', target: 'definicion' },
  branches: [
    { title: 'Detectar', sub: 'En cualquier consulta', color: '#5c7a45', target: 'diagnostico', leaves: [
      { title: '3 preguntas clave', sub: 'Al menos una vez al año', color: '#4f6b3a', target: 'diagnostico' },
      { title: 'Marcha y fuerza', sub: 'Velocidad, TUG, prensión, silla', color: '#2c5f7c', target: 'diagnostico' }
    ] },
    { title: 'Caídas', sub: 'Estratificar y valorar', color: '#4f6b3a', target: 'complicaciones', leaves: [
      { title: 'Bajo, intermedio o alto', sub: 'El algoritmo de 2022', color: '#4f6b3a', target: 'complicaciones' },
      { title: 'Valoración multifactorial', sub: 'Fármacos, presión, ECG, hogar', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Ejercicio', sub: '3 o más veces por semana', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Fragilidad', sub: 'Vulnerable ante un estresor', color: '#7a3b2e', target: 'complicaciones', leaves: [
      { title: 'Fried, CFS, FRAIL', sub: 'Cribado a todo mayor de 65', color: '#7a3b2e', target: 'complicaciones' },
      { title: 'Plan de manejo', sub: 'Fuerza, causas tratables, apoyo', color: '#8c5a2e', target: 'complicaciones' }
    ] },
    { title: 'Sarcopenia', sub: 'Fuerza, masa, desempeño', color: '#2c5f7c', target: 'complicaciones', leaves: [
      { title: 'EWGSOP2', sub: 'Probable, confirmada, grave', color: '#2c5f7c', target: 'complicaciones' },
      { title: 'Tratamiento', sub: 'Fuerza y proteína', color: '#3d6b8a', target: 'complicaciones' }
    ] },
    { title: 'Escalas', sub: 'Tres calculadoras', color: '#5c5c6b', target: 'clasificacion' }
  ]
};
