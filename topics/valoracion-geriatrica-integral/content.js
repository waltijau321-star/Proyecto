// topics/valoracion-geriatrica-integral/content.js: Valoración Geriátrica Integral.
// Cubre el ítem "Valoración geriátrica integral" del bloque XIII (Geriatría, cluster "Valoración y
// síndromes geriátricos") del temario.
//
// DELIMITACIÓN: qué es la valoración geriátrica integral (VGI), a quién se le hace, qué recorre como
// mínimo, qué umbrales dan por alterada cada dimensión y qué cambia en cada escenario del hospital.
// Las caídas, la fragilidad y la sarcopenia viven en `caidas-fragilidad-sarcopenia`; el delirium en
// `delirium-coma-encefalopatias`; la demencia en `deterioro-cognitivo-demencias`; la polifarmacia y
// la deprescripción, y la depresión del adulto mayor, en sus propios ítems del bloque XIII. Aquí se
// tocan solo como dimensiones de la valoración.
//
// Estructura: tema-monografía, como `caidas-fragilidad-sarcopenia`. `modalLabels` reetiqueta los
// campos genéricos. Las fichas van en cuatro grupos de `compGroups`:
//   1. Qué es y a quién (2): definición, equipo y duración; indicación y cribado previo.
//   2. Las seis dimensiones esenciales (6): autocuidado, movilidad, cognición con delirium, afecto,
//      nutrición, situación social.
//   3. Dimensiones opcionales (1): sentidos, comorbilidad y fármacos.
//   4. Por escenario (5): urgencias, oncología, fractura de cadera, cirugía general y visceral,
//      unidad de geriatría aguda.
//
// Fuentes (6 dic 2026). Las verificó PubMed (autores, volumen, páginas y DOI):
// [1] Guía S3 alemana de VGI en el hospital (Kumlehn, Dtsch Arztebl Int 2025), en Bibliografia/X.
//     Geriatría/Valoración y síndromes geriátricos/. Se cita por página impresa: la p. 1 del PDF es
//     la 156 (marcador eN de la extracción: página impresa = 155 + N). El material suplementario
//     (eTablas y eFiguras) no tiene número impreso y se cita por su nombre. Sin cláusula anti-IA.
// [2] Guía ASCO 2023 de valoración geriátrica en el mayor con cáncer (Dale, J Clin Oncol), manuscrito
//     de autor en PMC (PMC12803700). No está en Bibliografia/. Se cita por tabla y recomendación; la
//     tabla 3 es la Valoración Geriátrica Práctica (PGA) con sus umbrales de alteración.
// [3] Estudio ONCODAGE (Soubeyran, PLoS One 2014), CC BY, en PMC (PMC4263738). No está en
//     Bibliografia/. Validación del G8 frente a la valoración completa; su tabla 2 da los umbrales de
//     alteración de ABVD, AIVD, GDS-15, MMSE, MNA, CIRS-G y TUG, y su apéndice S1 trae el G8 con la
//     puntuación de cada respuesta (descargado de la revista y leído completo).
// [4] Escala Clínica de Fragilidad 2.0 (Rockwood y Theou, Can Geriatr J 2020), CC BY-NC-ND, en PMC
//     (PMC7458601). No está en Bibliografia/. Niveles 1 a 9 descritos en el texto; aquí se
//     parafrasean, no se reproduce la tarjeta.
//
// ERRATA DE LA FUENTE [1]: el texto de la p. 159 dice que el G8 lleva a la VGI "with a G8 score of
// 14 or more points"; la tabla 2 (p. 160) y la figura 2 (p. 158) de la misma guía dicen "≤ 14", que
// es lo que dan también [2] (tabla 3: "Score: 0-14 recommend completing a full geriatric
// assessment") y [3] ("The cut-off value for an 'impaired' ... score was ≤14"). Se sigue "14 o
// menos" y se avisa en la escala del G8.
//
// Lo que NO está, y por qué (declarado en la definición):
// - La guía S3 no fija instrumentos: su versión larga remite a la guía S1 alemana de valoración de
//   nivel 2, que no está en Bibliografia/. Su tabla 3 da ejemplos sin puntuación. Por eso no hay
//   ítems ni cortes del Barthel, del MNA corto, de la GDS-15 ni del ISAR más allá de lo que dicen
//   [1], [2] y [3]. Los umbrales que sí se dan vienen de [2] y [3], las dos en mayores con cáncer.
// - La VGI ambulatoria: la guía S3 es de hospital y deja su eficacia fuera de consulta como pregunta
//   de investigación (p. 162).
//
// Sin em dash (ver [[feedback-no-em-dash]]). Tildes en todo el texto visible; claves sin tilde.

export const meta = {
  id: 'valoracion-geriatrica-integral',
  titulo: 'Valoración Geriátrica Integral',
  subtitulo: 'Geriatría · Medicina Interna',
  accent: '#5a4e7c',
  accentDim: '#b6aecb'
};

// Mismo marcado que citeHTML() de engine/study-view.js, para citar dentro de los textos con HTML.
// Índices 1-based comprobados a mano contra `bibliografia`: el motor no valida estas citas.
function cite(...nums) {
  return '<sup class="cite">' + nums.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ')">' + n + '</a>').join(',') + '</sup>';
}

// Definición, comprobada en la fuente el 22 dic 2026: p. 1, 2 y 4 (definición, Marjory Warren, estándar en agudos). Sin definicionCite a propósito: las citas ya van dentro del texto.
export const bibliografia = [
  // 1. Bibliografia/ (repo), 15 p. (7 de artículo y 8 de suplemento). Introducción (p. 156),
  //    recomendaciones generales y cribado (p. 157), dimensiones, duración, urgencias y figura 2
  //    (p. 158), oncología, ortogeriatría y tabla 1 (p. 159), cirugía y tabla 2 (p. 160), geriatría
  //    aguda y tabla 3 (p. 161), discusión (p. 162); eTabla 3, eFigura 2 y eFigura 3 en el suplemento.
  'Kumlehn B, Brefka S, Kocar T, Verri FM, Wirth R, Denkinger M. Clinical practice guideline: comprehensive geriatric assessment in the hospital. Dtsch Arztebl Int. 2025;122(6):156-162. doi:10.3238/arztebl.m2024.0262',
  // 2. PMC12803700 (manuscrito de autor). Tabla 1 (recomendaciones 1.1 a 4), tabla 3 (PGA) y
  //    revisión de la recomendación 1.1 (ensayos GAP70+, GAIN y GERICO).
  'Dale W, Klepin HD, Williams GR, Alibhai SMH, Bergerot C, Brintzenhofeszoc K, et al. Practical assessment and management of vulnerabilities in older patients receiving systemic cancer therapy: ASCO guideline update. J Clin Oncol. 2023;41(26):4293-4312. doi:10.1200/JCO.23.00933',
  // 3. PMC4263738 (CC BY). Métodos (el G8), tabla 2 (umbrales de la valoración completa), resultados
  //    (tiempo, sensibilidad, especificidad, supervivencia) y apéndice S1 (el G8 con sus puntos).
  'Soubeyran P, Bellera C, Goyard J, Heitz D, Curé H, Rousselot H, et al. Screening for vulnerability in older cancer patients: the ONCODAGE prospective multicenter cohort study. PLoS One. 2014;9(12):e115060. doi:10.1371/journal.pone.0115060',
  // 4. PMC7458601 (CC BY-NC-ND). Cómo se puntúa (estado basal de 2 semanas), en quién no se usa, y
  //    los niveles 1 a 9 de la versión 2.0.
  'Rockwood K, Theou O. Using the Clinical Frailty Scale in allocating scarce health care resources. Can Geriatr J. 2020;23(3):210-215. doi:10.5770/cgj.23.463'
];

export const definicionText = `<p style="margin:0 0 14px;">La <strong>valoración geriátrica integral (VGI)</strong> es un proceso multidimensional e interprofesional que identifica los déficits y los recursos médicos, psicosociales y funcionales del paciente geriátrico. Complementa la historia clínica y la exploración, y sirve para planificar el tratamiento y los cuidados, para el seguimiento y para el pronóstico. Nació en los años cuarenta, cuando Marjory Warren organizó la atención de los mayores en torno a su función y sus recursos, y hoy se considera el estándar para mejorar los resultados del mayor ingresado en un hospital de agudos.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Lo mínimo.</strong> Seis dimensiones: autocuidado, movilidad, cognición con delirium, afecto, nutrición y situación social. Al menos 15 minutos. Un equipo interprofesional que se comunica con regularidad, con el paciente y, cuando se puede, sus cuidadores. Y un plan que se ejecuta y se sigue: los estudios que muestran beneficio incluyen siempre equipo, plan, tratamiento y seguimiento, no solo la evaluación.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Dónde funciona mejor.</strong> La evidencia más fuerte está en las unidades de geriatría aguda, en oncología y en ortogeriatría; es más débil en urgencias y en cirugía general. En oncología, ASCO pide valorar todos los dominios en todo mayor de 65 con cáncer y guiar el manejo con lo que se encuentre.${cite(1, 2)}</p>
<p style="margin:0 0 14px;"><strong>Límite de este tema.</strong> La guía S3 alemana, que es la columna de este tema, no fija instrumentos: da ejemplos sin puntuación y remite a una guía de nivel 2 que no está entre las fuentes. Los umbrales que aquí se dan para cada dimensión vienen de la Valoración Geriátrica Práctica de ASCO y del estudio ONCODAGE, los dos en mayores con cáncer; no se dan los ítems del Barthel, del MNA corto ni del ISAR. La guía S3 es de hospital y deja la eficacia de la VGI en consulta externa como pregunta abierta. Caídas, delirium y demencia tienen sus propios temas.${cite(1, 2, 3)}</p>
<p style="margin:0;">Las fichas van en cuatro grupos: qué es y a quién, las seis dimensiones esenciales, las opcionales, y los cinco escenarios del hospital. Tres calculadoras: la indicación de la VGI según el escenario, el G8 y la Valoración Geriátrica Práctica de ASCO.</p>`;

/* ---------------- Contenido ---------------- */
export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Qué es y a quién se le hace',
      tituloB: 'Qué recorre como mínimo',
      compensada: `A diferencia de un cribado, la VGI mide y cuantifica déficits, necesidades y recursos en los dominios funcional y psicosocial, más allá de cada enfermedad. Se indica por la definición de paciente geriátrico (edad, multimorbilidad geriátrica, autonomía limitada) o por un instrumento de cribado multidimensional validado, que se elige según el escenario: ISAR en urgencias, G8 en oncología. En la unidad de geriatría aguda no hace falta cribado.${cite(1)}`,
      descompensada: `Seis dimensiones esenciales: autocuidado, movilidad, cognición con delirium, afecto, nutrición y situación social. Opcionales según el caso: función sensorial, disfagia, comunicación, incontinencia, dolor, sueño, adicciones, espiritualidad, multimorbilidad y polifarmacia. Al menos 15 minutos, con un equipo interprofesional y los cuidadores cuando se pueda.${cite(1)}`
    },
    laboratorio: [
      { prueba: 'Hemoglobina y aclaramiento de creatinina', utilidad: 'No forman parte de la VGI en sí. Entran en la herramienta CARG, que estima el riesgo de toxicidad de la quimioterapia en el mayor con cáncer junto con datos del tumor, del tratamiento y de la valoración geriátrica.' }
    ],
    no_invasivos: [
      { metodo: 'Cribado previo: ISAR, Escala Clínica de Fragilidad, G8', interpretacion: 'Seleccionan a quién hacerle la VGI. ISAR en urgencias, G8 en oncología; la Escala Clínica de Fragilidad juzga el estado basal de las 2 semanas previas.', cutoff: 'ISAR 2 o más (3 o más en algunas regiones). CFS de 4 a 7. G8 de 14 o menos.' },
      { metodo: 'Autocuidado: Barthel y actividades instrumentales', interpretacion: 'Actividades básicas (levantarse, vestirse, bañarse) e instrumentales (caminar fuera, transporte, comidas, casa, medicinas, dinero).', cutoff: 'ONCODAGE: básicas 5 o menos sobre 6, instrumentales 7 o menos sobre 8. ASCO: cualquiera con ayuda.' },
      { metodo: 'Movilidad: TUG, SPPB, marcha en 4 m, caídas', interpretacion: 'La guía S3 suma la pregunta de caídas en los últimos 12 meses; ASCO pregunta por caídas en 6 meses y por caminar una cuadra o subir un tramo de escaleras.', cutoff: 'ASCO: 1 caída o más; 4 m en 4 s o más (1.0 m/s o menos). ONCODAGE: TUG de más de 20 s.' },
      { metodo: 'Cognición: MoCA, MMSE, Mini-Cog', interpretacion: 'Con poco tiempo, el Six-Item Screener o el MoCA de 5 minutos. El Mini-Cog da 1 punto por palabra recordada y 2 por un reloj normal.', cutoff: 'Mini-Cog de 0 a 2 sobre 5 (ASCO). MMSE de 23 o menos sobre 30 (ONCODAGE).' },
      { metodo: 'Delirium: 4AT, CAM, Nu-DESC, DOSS', interpretacion: 'El delirium forma parte de la dimensión cognitiva. Con poco tiempo, la versión corta del CAM.', cutoff: 'La guía S3 los da como ejemplos sin cortes; están en el tema de delirium.' },
      { metodo: 'Afecto: GDS-5 o GDS-15, PHQ, Whooley', interpretacion: 'PHQ-2 o PHQ-4 y las dos preguntas de Whooley cuando hay poco tiempo. ASCO añade la ansiedad con el PROMIS de 4 ítems.', cutoff: 'GDS-5 de 2 o más (ASCO). GDS-15 de 6 o más (ONCODAGE). PROMIS de ansiedad de 11 o más.' },
      { metodo: 'Nutrición: NRS 2002, MNA corto o largo', interpretacion: 'Riesgo nutricional y estado nutricional. La pregunta de pérdida de peso del G8 y del MNA sirve sola en la PGA de ASCO.', cutoff: 'MNA completo de 23.5 o menos sobre 30 (ONCODAGE). Pérdida de más de 3 kg en 3 meses (ASCO).' },
      { metodo: 'Situación social: historia social, MOS de 8 ítems', interpretacion: 'Apoyo en casa, contacto de emergencia, viabilidad del cuidado en el domicilio. El MOS tiene 4 ítems de apoyo instrumental y 4 de apoyo emocional.', cutoff: 'MOS: cualquier ítem respondido con nunca, poco o a veces (ASCO).' }
    ],
    imagen: [
      { modalidad: 'Imagen cerebral', hallazgos: 'No es parte de la VGI de rutina. Se pide, junto con la evaluación neuropsicológica, cuando la cognición sale alterada y hace falta establecer el diagnóstico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las herramientas que ordenan la VGI: quién la necesita, cómo se cribra en cada escenario, qué dimensiones recorre y cuándo cada una está alterada. Tres tienen calculadora.',
    escalas: [
      { nombre: 'Indicación de la VGI por escenario (guía S3 2024)', componentes: 'Escenario del hospital, edad, definición de paciente geriátrico y resultado del cribado.', formula: 'Geriatría aguda: siempre, sin cribado. Paciente geriátrico por definición: indicada. Urgencias, fractura de cadera (70 o más) y cirugía general: cribado positivo (ISAR 2 o más, CFS de 4 a 7 u otro validado con su corte). Oncología: 70 o más, paciente geriátrico, o 65 a 69 con G8 de 14 o menos.', interpretacion: 'En urgencias se planifica para después; en la fractura de cadera va con comanejo ortogeriátrico; en oncología, antes del tratamiento sistémico; en cirugía, la operabilidad se decide por el riesgo individual y no por la edad.' },
      { nombre: 'Cuestionario G8', componentes: 'Ingesta en 3 meses (0 a 2), pérdida de peso en 3 meses (0 a 3), movilidad (0 a 2), problemas neuropsicológicos (0 a 2), índice de masa corporal (0 a 3), más de 3 fármacos al día (0 o 1), salud comparada con otros de su edad (0 a 2) y edad (0 a 2).', formula: 'Suma de 0 a 17: cuanto más baja, más riesgo. Alterado: 14 o menos. El texto de la guía S3 dice "14 o más", pero su propia tabla y su figura, el estudio de validación y ASCO dan 14 o menos.', interpretacion: 'Alterado: VGI completa antes del tratamiento oncológico sistémico. Unos 5 minutos. Sensibilidad del 76.5% y especificidad del 64.4% frente a la valoración completa en mayores de 70 con cáncer.' },
      { nombre: 'Valoración Geriátrica Práctica (PGA, ASCO 2023)', componentes: 'Caídas, función física, AIVD y ABVD, pérdida de peso, apoyo social, ansiedad y GDS-5, comorbilidad, audición, visión y Mini-Cog.', formula: 'Cada dominio con su umbral: 1 caída o más en 6 meses; cualquier limitación para caminar una cuadra o subir un tramo de escaleras; 4 m en 4 s o más; cualquier AIVD o ABVD con ayuda; pérdida de más de 3 kg en 3 meses; cualquier ítem de apoyo con nunca, poco o a veces; PROMIS de 11 o más; GDS-5 de 2 o más; 3 comorbilidades o más, o una que interfiera mucho; audición o visión regular o peor; Mini-Cog de 0 a 2.', interpretacion: 'La versión más corta de la valoración que ASCO considera basada en la evidencia. Cada dominio alterado trae su intervención.' },
      { nombre: 'Escala Clínica de Fragilidad 2.0 (CFS)', componentes: 'Juicio clínico sobre cómo se movía, funcionaba, pensaba y percibía su salud la persona en las 2 semanas previas.', formula: '1 muy en forma; 2 en forma; 3 manejándose bien (síntomas controlados); 4 fragilidad muy leve (no depende, pero los síntomas o el cansancio limitan lo exigente); 5 fragilidad leve (depende para AIVD); 6 fragilidad moderada (se extiende al baño); 7 fragilidad grave (depende para el cuidado personal); 8 fragilidad muy grave (encamada, cerca del final); 9 enfermedad terminal.', interpretacion: 'Para la indicación de la VGI, la guía S3 cuenta como positivo de 4 a 7. Se puntúa el estado basal, salvo el 9. No está validada en jóvenes ni en la discapacidad estable de un solo sistema.' },
      { nombre: 'ISAR y otros cribados de urgencias', componentes: 'Identification of Seniors at Risk y, según el país, Geri-Check, GeriNOT, GSK/AFGiB o el cribado de Lachs.', formula: 'Positivo: ISAR 2 o más (3 o más en algunas regiones, para ganar especificidad), Geri-Check A 1 o más o B 2 o más, GeriNOT 4 o más, GSK/AFGiB 2 o más.', interpretacion: 'El cribado de urgencias debe cubrir cognición, autocuidado, movilidad y riesgo de caídas, la polifarmacia y los valores del paciente.' },
      { nombre: 'Las dimensiones de la VGI', componentes: 'Esenciales y opcionales, según la guía S3.', formula: 'Esenciales: autocuidado, movilidad, cognición con delirium, afecto, nutrición, situación social. Opcionales: función sensorial, disfagia, comunicación, incontinencia, dolor, sueño, adicciones, espiritualidad, multimorbilidad y polifarmacia.', interpretacion: 'Las seis esenciales vienen de la evidencia revisada, del catálogo alemán de procedimientos, de la guía holandesa y de las recomendaciones ICOPE de la OMS.' },
      { nombre: 'Umbrales de la valoración completa (ONCODAGE)', componentes: 'Siete instrumentos clásicos aplicados a 1435 pacientes con cáncer de 70 años o más.', formula: 'Alterado: ABVD 5 o menos sobre 6; AIVD 7 o menos sobre 8; GDS-15 6 o más; MMSE 23 o menos sobre 30; MNA 23.5 o menos sobre 30; CIRS-G con una comorbilidad aparte del cáncer; TUG de más de 20 s.', interpretacion: 'El 80.2% tuvo al menos un instrumento alterado. Lo más alterado, las AIVD (47.8%); lo menos, las ABVD (15.3%).' },
      { nombre: 'Mini-Cog', componentes: 'Recuerdo de 3 palabras y dibujo del reloj.', formula: '1 punto por cada palabra recordada y 2 por un reloj normal (0 si es anormal): de 0 a 5.', interpretacion: 'De 0 a 2: alta probabilidad de deterioro cognitivo. Instrucciones por escrito, información del cuidador, capacidad de decidir y derivación al especialista.' },
      { nombre: 'GDS-5', componentes: 'Cinco preguntas de la escala de depresión geriátrica.', formula: '1 punto por responder "no" a la pregunta 1 y 1 por cada "sí" en las preguntas 2 a 5: de 0 a 5.', interpretacion: '2 o más: alterada. Explorar la historia de ánimo, el riesgo de suicidio y derivar a salud mental.' },
      { nombre: 'Grados de recomendación de la guía S3', componentes: 'Sistema GRADE con el marco de la evidencia a la decisión.', formula: 'A: recomendación fuerte (↑↑). B: recomendación débil (↑). 0: recomendación abierta (↔).', interpretacion: 'Las 20 recomendaciones y declaraciones encontraron ventaja de la VGI frente a la atención habitual. Fuerte (A): cribar para indicar la VGI y hacerla en geriatría aguda.' }
    ]
  },
  complicaciones: [
    /* ======================= Qué es y a quién ======================= */
    {
      nombre: 'Qué es la valoración geriátrica integral', color: '#5a4e7c',
      definicion: 'Proceso multidimensional e interprofesional que identifica y tiene en cuenta los déficits y los recursos médicos, psicosociales y funcionales del paciente geriátrico. Complementa la historia clínica y la exploración, y sirve para planificar el tratamiento y los cuidados, para el seguimiento y para el pronóstico.',
      fisiopatologia: 'A diferencia de un cribado cualitativo, la VGI mide y cuantifica déficits, necesidades y recursos en los dominios funcional y psicosocial, más allá de cada enfermedad y de cada órgano. Esa mirada de conjunto permite individualizar el plan y el pronóstico. Los estudios con beneficio incluyen siempre equipo interprofesional, plan de tratamiento, tratamiento y seguimiento: evaluar sin intervenir no es VGI.',
      epidemiologia: 'Paciente geriátrico, por lo general de 65 años o más, con multimorbilidad y autonomía limitada. No todos se benefician igual: en ortogeriatría, el beneficio se ve sobre todo en quien tiene una vulnerabilidad moderadamente aumentada y mejor funcionalidad previa.',
      factores_riesgo: [
        'Autocuidado: actividades básicas e instrumentales de la vida diaria.',
        'Movilidad, con el riesgo de caídas.',
        'Cognición, incluido el delirium.',
        'Afecto.',
        'Nutrición.',
        'Situación social.',
        'Según el caso: función sensorial, disfagia, comunicación, incontinencia, dolor, sueño, adicciones, espiritualidad, multimorbilidad y polifarmacia.'
      ],
      criterios_dx: 'Recorre como mínimo las seis dimensiones esenciales, durante al menos 15 minutos para llegar a conclusiones con valor terapéutico (recomendación débil, B). Equipo interprofesional con comunicación regular entre enfermería, terapeutas, trabajo social y médicos con formación geriátrica, que incluye al paciente y, cuando se puede, a sus cuidadores (B). La guía no fija qué instrumento usar en cada dimensión.',
      tx_medico: 'De la VGI sale un plan de tratamiento y de cuidados que se ejecuta y se sigue. Involucrar a los cuidadores (familia, personas de confianza) en la valoración y en el tratamiento puede mejorar la calidad de vida del paciente y la de ellos, en parte porque baja su carga.',
      tx_intervencionista: 'Núcleo del equipo: especialista con experiencia en geriatría, fisioterapia y terapia ocupacional, enfermería y trabajo social. Según el caso: logopedia, psicología, capellanía, el especialista del escenario y una enfermera de valoración.',
      pronostico: 'Confundirla con un cribado: el cribado selecciona y la VGI mide y trata. Evaluar sin dejar un plan ni darle seguimiento. Hacerla en menos de 15 minutos o con un solo profesional. Dejar fuera al cuidador.',
      algoritmo: [
        'Confirmar la indicación: paciente geriátrico o cribado positivo.',
        'Recorrer las seis dimensiones mínimas, al menos 15 minutos.',
        'Plan interprofesional con el paciente y sus cuidadores.',
        'Ejecutar el plan y seguirlo.'
      ]
    },
    {
      nombre: 'A quién: paciente geriátrico y cribado previo', color: '#6b5d94',
      definicion: 'La indicación de la VGI se basa en la definición de paciente geriátrico (edad, multimorbilidad geriátrica y autonomía) o en un instrumento de cribado multidimensional validado. Es una de las dos recomendaciones fuertes (A) de la guía.',
      fisiopatologia: 'El cribado identifica al paciente con necesidades complejas cuyo tratamiento puede mejorar con una VGI. Ningún instrumento tiene a la vez sensibilidad y especificidad altas; el G8 está entre los más sensibles. En el estudio ONCODAGE, un G8 alterado se asoció de forma independiente a menor supervivencia al año (HR 2.72).',
      epidemiologia: 'Antes de un tratamiento oncológico sistémico, de una cirugía programada y, en la fractura de cadera, ya en urgencias. En la unidad de geriatría aguda no hace falta cribado previo.',
      criterios_dx: 'Positivo según el escenario: ISAR de 2 o más (3 o más en algunas regiones, para ganar especificidad); Escala Clínica de Fragilidad de 4 a 7; Geri-Check A de 1 o más o B de 2 o más; GeriNOT de 4 o más; GSK/AFGiB de 2 o más; G8 de 14 o menos en oncología. El positivo lleva a la VGI mínima, con plan de tratamiento y equipo interprofesional.',
      complementarios: 'G8: 8 ítems, unos 5 minutos, de 0 a 17 puntos (menos es peor). En 1435 pacientes con cáncer de 70 años o más, con el corte de 14 o menos tuvo una sensibilidad del 76.5% y una especificidad del 64.4% frente a la valoración completa. Escala Clínica de Fragilidad: juicio clínico del estado basal de las 2 semanas previas, de 1 (muy en forma) a 9 (enfermedad terminal).',
      dx_diferencial: 'La Escala Clínica de Fragilidad no está validada en adultos jóvenes ni en quien tiene una discapacidad estable de un solo sistema, donde la discapacidad no tiene el mismo valor pronóstico. Y se puntúa el estado basal, no el agudo: solo el nivel 9 (enfermedad terminal) se basa en el estado actual.',
      pronostico: 'Puntuar la fragilidad con el estado del paciente enfermo en urgencias: quien estaba en forma hace dos semanas puede parecer frágil mientras está enfermo, y más cuanto más espera. Leer el G8 al revés: alterado es 14 o menos. Exigir un cribado en la unidad de geriatría.',
      algoritmo: [
        '¿Paciente geriátrico por definición? VGI.',
        'Si no: cribado según el escenario (ISAR, CFS, G8).',
        'Positivo: VGI mínima con plan y equipo.',
        'Geriatría aguda: VGI sin cribado.'
      ]
    },
    /* ======================= Las seis dimensiones esenciales ======================= */
    {
      nombre: 'Autocuidado: actividades de la vida diaria', color: '#3f6b52',
      definicion: 'Capacidad de valerse por sí mismo. Actividades básicas (ABVD): levantarse de la cama, vestirse, bañarse. Actividades instrumentales (AIVD): caminar fuera de casa, transportarse, preparar comidas, hacer las tareas de la casa, manejar las medicinas y el dinero.',
      fisiopatologia: 'El autocuidado ordena la fragilidad: en la Escala Clínica de Fragilidad, la dependencia en las AIVD define el nivel 5, la que se extiende a actividades intermedias como el baño define el 6, y la dependencia progresiva en el cuidado personal, el 7.',
      epidemiologia: 'En el estudio ONCODAGE (1435 pacientes con cáncer, mediana de 78 años), las AIVD fueron el dominio alterado con más frecuencia (47.8%) y las ABVD el que menos (15.3%).',
      criterios_dx: 'La guía S3 da como ejemplos el índice de Barthel para las ABVD y varios instrumentos de AIVD. Umbrales del estudio ONCODAGE: ABVD de 5 o menos sobre 6 y AIVD de 7 o menos sobre 8. En la PGA de ASCO, alterado si alguna AIVD o ABVD requiere algo de ayuda o no puede hacerla.',
      tx_medico: 'Enfermería: cuidados que activan al paciente y consejo sobre incontinencia. Fisioterapia: ayudas técnicas y entrenamiento de fuerza. Terapia ocupacional: valoración y tratamiento de la seguridad del hogar. Trabajo social: servicios de cuidado y de enfermería a domicilio.',
      tx_intervencionista: 'En el mayor con cáncer y AIVD o ABVD alteradas, ASCO propone considerar, sobre todo con intención no curativa, un solo fármaco en vez de un doblete, reducir la dosis un 20% y escalar según tolerancia, o cambiar el esquema; controles de toxicidad más frecuentes; y fisioterapia y terapia ocupacional.',
      pronostico: 'Contar como dependiente a quien nunca hizo esa tarea: interesa el cambio, y quien nunca manejó el banco no puntúa como dependiente por no hacerlo. No preguntar por el baño, que separa la fragilidad moderada de la leve.',
      algoritmo: [
        'Preguntar por ABVD (cama, vestido, baño) y AIVD (transporte, comidas, casa, medicinas, dinero).',
        'Comparar con lo que hacía antes: interesa el cambio.',
        'Alterado: enfermería, fisioterapia, terapia ocupacional y trabajo social.',
        'Con cáncer: ajustar el esquema y vigilar la toxicidad más de cerca.'
      ]
    },
    {
      nombre: 'Movilidad y caídas', color: '#4f6b3a',
      definicion: 'Capacidad de moverse con seguridad: marcha, equilibrio, fuerza y antecedente de caídas. En urgencias se explora junto con el riesgo de caer.',
      fisiopatologia: 'Movilidad, función y cognición integran mucha información. Hay muchas formas de tener problemas de movilidad (un esguince, una neuropatía diabética, deshidratación, insuficiencia cardiaca, daño renal, neumonía), así que son signos sensibles pero poco específicos. Es la combinación de función y movilidad alteradas, con varias enfermedades, lo que hace probable la fragilidad.',
      epidemiologia: 'En unidades de geriatría aguda, la VGI redujo el riesgo de caídas (RR 0.51; 5.7% frente a 7.7%). En mayores de 70 con cáncer incurable, la intervención guiada por la valoración (ensayo GAP70+) bajó las caídas a 3 meses del 21% al 12%.',
      criterios_dx: 'Ejemplos de la guía S3: Timed Up and Go, SPPB, índice de movilidad de de Morton, índice de movilidad de la Charité, marcha en 4 m y la pregunta de caídas en los últimos 12 meses. Umbrales de ASCO: 1 caída o más en 6 meses, cualquier limitación para caminar una cuadra o subir un tramo de escaleras, o 4 s o más para recorrer 4 m (1.0 m/s o menos). En ONCODAGE, TUG de más de 20 s.',
      tx_medico: 'Fisioterapia: análisis de la marcha, ayudas técnicas, entrenamiento de fuerza y de equilibrio. Si ya cayó: buscar la causa (desregulación ortostática, fármacos que aumentan el riesgo de caída) e informar de las medidas de prevención (quitar obstáculos, calzado adecuado, calcetines antideslizantes).',
      tx_farmacologico: 'Ante caídas, revisar los fármacos que aumentan el riesgo de caer y el tratamiento de la osteoporosis. ASCO pide medir la presión ortostática y ajustar los antihipertensivos si la presión es baja o normal baja.',
      tx_intervencionista: 'Terapia ocupacional para la seguridad del hogar. La estratificación y la valoración completa del que cae están en el tema de caídas, fragilidad y sarcopenia.',
      pronostico: 'Dar la movilidad por normal porque el paciente camina en la consulta, sin medirla. Atender la caída y olvidar la osteoporosis. Ajustar los antihipertensivos sin medir la presión de pie.',
      algoritmo: [
        'Preguntar por caídas y por caminar una cuadra o subir escaleras.',
        'Medir la marcha: 4 m o TUG.',
        'Alterada: fisioterapia de marcha, fuerza y equilibrio.',
        'Si cayó: causa, presión ortostática, fármacos y hueso.'
      ]
    },
    {
      nombre: 'Cognición y delirium', color: '#2c5f7c',
      definicion: 'La dimensión cognitiva incluye siempre el delirium: se busca el deterioro cognitivo y la confusión aguda, porque los dos cambian el plan y la manera de decidirlo.',
      fisiopatologia: 'La cognición condiciona la capacidad de decidir, cómo se da la información y quién participa en las decisiones. En la Escala Clínica de Fragilidad, la demencia moderada es la de quien depende para las AIVD pero aún hace las actividades básicas si se le indica.',
      epidemiologia: 'En geriatría aguda, la VGI redujo el delirium (RR 0.73; 19.5% frente a 22.7%). En cirugía general y visceral y en la fractura de cadera, el tratamiento adaptado a la VGI también reduce el delirium.',
      criterios_dx: 'Cognición: MoCA o MMSE; con poco tiempo, el Six-Item Screener o el MoCA de 5 minutos. Delirium: 4AT, Nu-DESC, DOSS, CAM y su versión corta. Umbrales: Mini-Cog de 0 a 2 sobre 5 (1 punto por palabra recordada y 2 por un reloj normal) indica alta probabilidad de deterioro (ASCO); en ONCODAGE, MMSE de 23 o menos sobre 30.',
      tx_medico: 'Pedir la historia a familiares o personas de confianza. Valorar la capacidad de decidir e involucrar a los cuidadores o apoderados. Adaptar el lenguaje al hablar de tratamiento y pronóstico, y dar las instrucciones explícitas y por escrito. Terapia ocupacional: estimulación cognitiva. Delirium: medidas no farmacológicas (enfermería de referencia, orientación, audífonos, lentes y dentadura, ajustar la planificación quirúrgica) y presencia constante de familiares.',
      tx_farmacologico: 'Si el estudio confirma el diagnóstico, iniciar tratamiento farmacológico cuando corresponda. La prevención y el tratamiento del delirium que propone la guía son no farmacológicos.',
      tx_intervencionista: 'Estudio adicional (evaluación neuropsicológica, imagen cerebral) para establecer el diagnóstico; derivar a un especialista cognitivo, neurólogo o geriatra. Delirium y demencia tienen sus propios temas.',
      pronostico: 'Explorar la cognición y olvidar el delirium. Hablar de pronóstico y tratamiento sin valorar la capacidad de decidir ni contar con el apoderado. Dar las instrucciones solo de palabra.',
      algoritmo: [
        'Cribar cognición (MoCA, MMSE, Mini-Cog) y delirium (4AT, CAM).',
        'Historia de familiares y capacidad de decidir.',
        'Delirium: medidas no farmacológicas.',
        'Deterioro: estudio, especialista e instrucciones por escrito.'
      ]
    },
    {
      nombre: 'Afecto', color: '#7a3b5a',
      definicion: 'Estado de ánimo: depresión y, en la valoración de ASCO, también ansiedad. Es una de las seis dimensiones mínimas.',
      epidemiologia: 'En ONCODAGE, el 32.1% de los mayores con cáncer tuvo una GDS-15 alterada, y el apoyo psicológico fue la cuarta intervención más propuesta tras la valoración (18.3%).',
      criterios_dx: 'Escala de depresión geriátrica (GDS-5 o GDS-15), PHQ-2, PHQ-4 o PHQ-9, y las dos preguntas de Whooley cuando hay poco tiempo. Umbrales: GDS-5 de 2 o más (1 punto por responder "no" a la pregunta 1 y 1 por cada "sí" en las preguntas 2 a 5); GDS-15 de 6 o más en ONCODAGE. ASCO añade la ansiedad con el PROMIS de 4 ítems: puntuación bruta de 11 o más.',
      tx_medico: 'Valoración o tratamiento conjunto con psicología o psiquiatría, evaluación del riesgo de suicidio y acompañamiento espiritual. ASCO suma explorar la historia de problemas del ánimo, vincular con recursos de la comunidad y valorar el maltrato al adulto mayor cuando proceda.',
      tx_farmacologico: 'Iniciar farmacoterapia o psicoterapia si hace falta. ASCO propone iniciar el tratamiento farmacológico de acuerdo con el médico de atención primaria.',
      tx_intervencionista: 'Psicooncología (trabajo social, psicología clínica); psiquiatría si los síntomas son graves o el tratamiento actual no basta; capellanía; cuidados paliativos si hay otros síntomas físicos o del cáncer.',
      pronostico: 'Quedarse en el cribado positivo sin preguntar por el riesgo de suicidio. Buscar solo depresión y olvidar la ansiedad. No pensar en el maltrato.',
      algoritmo: [
        'Cribar con GDS-5, GDS-15, PHQ o las preguntas de Whooley.',
        'Positivo: riesgo de suicidio y historia de ánimo.',
        'Psicología o psiquiatría; farmacoterapia o psicoterapia si hace falta.',
        'Recursos de la comunidad y acompañamiento espiritual.'
      ]
    },
    {
      nombre: 'Nutrición', color: '#8c5a2e',
      definicion: 'Estado nutricional e ingesta: pérdida de peso, apetito y lo que impide comer.',
      epidemiologia: 'En ONCODAGE, el MNA fue el segundo instrumento más alterado (43.7%), y el apoyo nutricional fue la intervención que más se propuso tras la valoración (37%).',
      criterios_dx: 'Nutritional Risk Screening 2002 y Mini Nutritional Assessment, corto o largo. Umbrales: MNA completo de 23.5 o menos sobre 30 en ONCODAGE; en la PGA de ASCO, alterada si la pregunta de pérdida de peso del G8 y del MNA puntúa 0 (más de 3 kg en 3 meses).',
      tx_medico: 'Suplementos o intervenciones dietéticas, como postres ricos en proteína. Buscar la causa de la menor ingesta y tratarla. Dietista, dentista, terapia del lenguaje si hay problemas para tragar, y fisioterapia o terapia ocupacional si un problema motor impide comer; comida a domicilio. ASCO: liberalizar las dietas restringidas en calorías, comidas pequeñas y frecuentes, y refrigerios ricos en proteína y en calorías.',
      tx_farmacologico: 'Revisar los fármacos que quitan el apetito o que dan náusea. En el mayor con cáncer, ASCO pide cautela con los esquemas muy emetógenos, con antiemesis intensiva, y propone considerar fármacos para la falta de apetito.',
      pronostico: 'Dar un suplemento sin buscar por qué come menos. Mantener una dieta restringida en calorías en quien está perdiendo peso. No revisar la dentadura ni la deglución.',
      algoritmo: [
        'Cribar con NRS 2002 o MNA; preguntar por la pérdida de peso.',
        'Buscar la causa: dientes, deglución, motricidad, fármacos.',
        'Suplementos, proteína y liberalizar dietas restrictivas.',
        'Dietista, dentista, logopedia y comida a domicilio.'
      ]
    },
    {
      nombre: 'Situación social', color: '#5c5c6b',
      definicion: 'Con quién vive, quién lo apoya, a quién se llama en una emergencia y si seguir en casa es viable a juicio del propio paciente.',
      epidemiologia: 'En ONCODAGE, la ayuda a domicilio fue la segunda intervención más propuesta tras la valoración (35.2%). En el ensayo GAIN, la intervención guiada por la valoración duplicó la redacción de voluntades anticipadas (28.4% frente a 13.3%).',
      criterios_dx: 'Historia social estructurada, según la especificación del catálogo alemán de procedimientos (OPS 8-550). ASCO usa el cuestionario de apoyo social MOS de 8 ítems, 4 de apoyo instrumental y 4 emocional: alterado si cualquiera se responde con nunca, poco o a veces.',
      tx_medico: 'Trabajo social: ¿hay apoyo en casa?, ¿una persona de contacto para emergencias?, ¿el paciente ve viable seguir en casa? Si hace falta, organizar enfermería a domicilio, ayuda vecinal o doméstica, botón de llamada de emergencia, salvaescaleras y ayudas para la vida diaria.',
      tx_intervencionista: 'Voluntades anticipadas y poder notarial duradero. ASCO pide además confirmar que el apoderado de salud consta en el expediente y conversar sobre quién puede ayudar en una emergencia.',
      pronostico: 'Planear el alta sin preguntar quién estará en casa. No dejar documentado al apoderado. Dar por hecho que el paciente quiere volver a casa sin preguntárselo.',
      algoritmo: [
        'Historia social: con quién vive, quién ayuda, contacto de emergencia.',
        'Apoyo instrumental y emocional (MOS).',
        'Organizar los servicios a domicilio que falten.',
        'Voluntades anticipadas y apoderado documentado.'
      ]
    },
    /* ======================= Dimensiones opcionales ======================= */
    {
      nombre: 'Dimensiones opcionales: sentidos, comorbilidad y fármacos', color: '#3d6b8a',
      definicion: 'Además de las seis mínimas, y según el escenario y la pregunta clínica: función sensorial, disfagia, comunicación (comprensión y habla), incontinencia, dolor, sueño, adicciones, espiritualidad, multimorbilidad y polifarmacia.',
      fisiopatologia: 'Cuantas más dimensiones, más diferenciada la valoración, a costa de más tiempo. ASCO incluye entre sus dominios prioritarios la comorbilidad y la polifarmacia, porque se asocian a los resultados del mayor con cáncer.',
      criterios_dx: 'ASCO: audición y visión con una pregunta cada una (regular, mala, sordera o ceguera es alterado); comorbilidad con el instrumento OARS (13 enfermedades, sí o no, con su interferencia), alterada con 3 o más o con una que interfiera mucho. En ONCODAGE, la CIRS-G se tomó como alterada con una sola comorbilidad aparte del cáncer. El G8 pregunta si toma más de 3 fármacos al día.',
      tx_medico: 'Audición: que use sus audífonos, amplificador de voz en la consulta y derivación al especialista. Visión: que use sus lentes, descartar glaucoma (sobre todo con corticoides) y derivar. Comorbilidad: comunicación directa, por escrito o por teléfono, con el médico de atención primaria sobre el plan.',
      tx_farmacologico: 'ASCO, en el mayor con cáncer: ajustar las dosis en la enfermedad hepática o renal crónica para evitar la acumulación; en el diabético, evitar los fármacos neurotóxicos si hay una opción equivalente; en la cardiopatía, reducir el volumen y enlentecer la infusión. En el ensayo GAP70+, la intervención guiada por la valoración retiró más fármacos que la atención habitual.',
      tx_intervencionista: 'Revisión estructurada de la medicación, que la guía S3 pide ya en urgencias. La polifarmacia y la deprescripción tienen su propio tema.',
      pronostico: 'Explicar el plan a quien no oye bien sin sus audífonos. Revisar la comorbilidad sin avisar al médico de cabecera. Mantener dosis plenas en la enfermedad renal o hepática.',
      algoritmo: [
        'Elegir las dimensiones opcionales según el escenario.',
        'Audición y visión: una pregunta cada una.',
        'Comorbilidad: cuántas, cuánto interfieren, cuáles.',
        'Fármacos: revisión estructurada y ajuste de dosis.'
      ]
    },
    /* ======================= Por escenario ======================= */
    {
      nombre: 'En urgencias', color: '#8c3a34',
      definicion: 'Cribado multidimensional en urgencias para identificar al mayor con necesidades diagnósticas y terapéuticas específicas, y que lleve a la VGI en la atención posterior, ambulatoria o en el ingreso (recomendación débil, B).',
      fisiopatologia: 'La falta de planificación, la ausencia frecuente de los cuidadores y la naturaleza aguda de la enfermedad dificultan una valoración estructurada en urgencias. Por eso allí se criba y se interviene en lo posible, y la VGI se planifica para después.',
      epidemiologia: 'En Alemania, alrededor del 30% de quienes acuden a urgencias tiene más de 70 años, y la mortalidad a 3 meses tras la visita ronda el 10%.',
      criterios_dx: 'El instrumento debe cubrir la cognición (demencia, delirium), el autocuidado y la movilidad (riesgo de caídas), revisar la polifarmacia y preguntar al paciente por sus valores y preferencias (B). Positivo: ISAR de 2 o más (3 o más en algunas regiones, para más especificidad), Escala Clínica de Fragilidad de 4 a 7, u otro validado con su propio corte.',
      tx_medico: 'Con los déficits y recursos hallados, intervenir ya en urgencias cuando se pueda (recomendación abierta, 0) y dejar al menos planificada la VGI. La función previa y preguntas como si prefiere vivir lo más posible o vivir con independencia pueden mover el plan desde el tratamiento máximo hasta un enfoque paliativo.',
      pronostico: 'Intentar la VGI completa en plena urgencia. Puntuar la fragilidad con el estado agudo y no con el basal. Decidir la intensidad del tratamiento sin preguntar qué prefiere el paciente.',
      algoritmo: [
        'Cribado: cognición, autocuidado, movilidad, fármacos y preferencias.',
        'ISAR 2 o más o CFS de 4 a 7: positivo.',
        'Intervenir en urgencias en lo posible.',
        'Planificar la VGI en el ingreso o en consulta.'
      ]
    },
    {
      nombre: 'Antes del tratamiento oncológico', color: '#6b4a7a',
      definicion: 'Cribado con G8 y VGI antes de iniciar un tratamiento sistémico contra el cáncer (quimioterapia, terapia dirigida o inmunoterapia) en el adulto mayor.',
      fisiopatologia: 'Los mayores están infrarrepresentados en los ensayos, lo que complica elegir el esquema y la intensidad de dosis; el sobretratamiento y el infratratamiento aumentan las complicaciones, la morbilidad y la mortalidad. Tras la VGI, la toxicidad bajó en términos absolutos un 13% sin retrasar el inicio. En ensayos: GAP70+, toxicidad de grado 3 a 5 del 71% al 51%; GAIN, del 60.6% al 50.5%.',
      epidemiologia: 'Alrededor de la mitad de los pacientes con cáncer tiene 65 años o más. En el ensayo GERICO, en mayores de 70 con G8 de 14 o menos y cáncer colorrectal, más pacientes completaron la quimioterapia con la intervención guiada por la valoración (45% frente a 28%).',
      criterios_dx: 'G8 en el mayor con cáncer (recomendación débil, B). VGI antes del tratamiento sistémico en: 65 años o más con G8 de 14 o menos, todo paciente geriátrico y todo paciente de 70 o más (B). ASCO: valoración con todos los dominios en todo mayor de 65 con cáncer, y manejo guiado por la valoración en quien tiene déficits (recomendación fuerte).',
      laboratorio: 'La herramienta CARG de toxicidad suma 11 ítems (datos sociodemográficos, del tumor y del tratamiento, hemoglobina, aclaramiento de creatinina y variables de la valoración geriátrica): de 0 a 5, riesgo bajo; de 6 a 9, intermedio; de 10 a 23, alto. Con riesgo intermedio o alto, completar la valoración.',
      tx_medico: 'Usar la valoración para decidir el tratamiento oncológico y para atender cada déficit con intervenciones, consejo o derivación, y comunicar el resultado al paciente y a los cuidadores. Estimar si la esperanza de vida es de 4 años o más con índices validados, como los de Lee o Schonberg.',
      tx_farmacologico: 'Con déficits funcionales o riesgo CARG intermedio o alto, sobre todo con intención no curativa: considerar un solo fármaco en vez de un doblete, reducir la dosis un 20% y escalar según tolerancia, o modificar el esquema; controles de toxicidad semanales o cada 2 semanas.',
      pronostico: 'Saltarse la VGI en el paciente de 70 o más porque su G8 es normal. Leer el G8 al revés: alterado es 14 o menos. Temer que la VGI retrase el tratamiento. Elegir la dosis por la edad y no por la valoración.',
      algoritmo: [
        '70 o más o paciente geriátrico: VGI antes del tratamiento.',
        '65 a 69: G8; 14 o menos, VGI.',
        'CARG para estimar la toxicidad.',
        'Ajustar el esquema y atender cada déficit.'
      ]
    },
    {
      nombre: 'Fractura de cadera y ortogeriatría', color: '#7a3b2e',
      definicion: 'Cribado geriátrico en urgencias de todo mayor de 70 con fractura de cadera, VGI si es positivo y comanejo ortogeriátrico perioperatorio.',
      fisiopatologia: 'El motivo más frecuente de ingreso en ortogeriatría es la fractura de cadera por una caída en un mayor con osteoporosis. La VGI puede reducir la institucionalización, conservar la funcionalidad y bajar las complicaciones, delirium incluido (evidencia baja), lo que podría explicar el efecto sobre la mortalidad.',
      epidemiologia: 'En Alemania, unas 130 fracturas de cadera por 100 000 habitantes al año, más en mujeres; complicaciones posoperatorias en un tercio (33.6%). Con comanejo ortogeriátrico, la mortalidad a 30 días ajustada bajó un 22% (reducción absoluta del 2.48%, NNT de 40).',
      criterios_dx: 'Mayor de 70 con fractura de cadera: comprobar la indicación geriátrica con un instrumento de cribado ya en urgencias (B). Cribado positivo: VGI (B) y comanejo ortogeriátrico perioperatorio interdisciplinario (B). Otras fracturas y problemas ortopédicos con cribado positivo pueden seguir la misma conducta (recomendación abierta, 0).',
      tx_medico: 'Tratamiento adaptado a la VGI con comanejo ortogeriátrico, con el objetivo de reducir la institucionalización, conservar la funcionalidad y bajar las complicaciones, delirium incluido. Como la fractura vino de una caída, buscar su causa y revisar el tratamiento de la osteoporosis.',
      pronostico: 'Esperar al posoperatorio para cribar. Ver la fractura y no la caída que la causó. Operar sin el geriatra y llamarlo solo cuando aparece el delirium.',
      algoritmo: [
        'Fractura de cadera en un mayor de 70: cribado en urgencias.',
        'Positivo: VGI.',
        'Comanejo ortogeriátrico perioperatorio.',
        'Causa de la caída y tratamiento de la osteoporosis.'
      ]
    },
    {
      nombre: 'Cirugía general y visceral', color: '#2e6b6b',
      definicion: 'Valoración del mayor que va a una cirugía general o visceral con un algoritmo de cribado y VGI, para decidir la indicación y la operabilidad.',
      fisiopatologia: 'El tratamiento adaptado a la VGI puede reducir el delirium posoperatorio y acortar la estancia hospitalaria (declaración, evidencia muy baja).',
      epidemiologia: 'En Alemania, en 2019, la cirugía intestinal en mayores de 60 fue el procedimiento más frecuente (285 200), seguida de la de vía biliar (216 100) y del reemplazo total de cadera (204 900).',
      criterios_dx: 'La indicación quirúrgica y la operabilidad del paciente geriátrico no se deciden por la edad cronológica, sino por el riesgo individual de complicaciones perioperatorias, estimado con un algoritmo de cribado y VGI (recomendación débil, B).',
      tx_medico: 'Medidas no farmacológicas para prevenir el delirium, entre ellas ajustar la planificación quirúrgica, orientar al paciente y asegurar audífonos, lentes y dentadura.',
      pronostico: 'Negar o indicar una cirugía por la edad. Operar sin haber estimado el riesgo individual. Dejar al paciente sin audífonos, lentes ni dentadura en el perioperatorio.',
      algoritmo: [
        'Cribado antes de decidir la cirugía.',
        'Positivo: VGI para estimar el riesgo individual.',
        'Indicación y operabilidad por riesgo, no por edad.',
        'Prevención no farmacológica del delirium.'
      ]
    },
    {
      nombre: 'Unidad de geriatría aguda', color: '#4a5e8c',
      definicion: 'Unidades especializadas para evitar el declive funcional y sus complicaciones en el mayor ingresado por un evento agudo. Ahí la VGI se hace con todas las dimensiones relevantes para el tratamiento, sin cribado previo.',
      fisiopatologia: 'Además de lo que mide con solidez, la VGI puede mejorar las actividades de la vida diaria y, levemente, la calidad de vida (diferencia de medias estandarizada de 0.12, evidencia muy baja).',
      epidemiologia: 'Frente a la atención habitual: más pacientes siguen viviendo en casa (RR 1.06; 59.4% frente a 56.1%) y menos se institucionalizan (RR 0.80; 14.9% frente a 18.6%), con evidencia moderada; menos caídas (RR 0.51) y menos delirium (RR 0.73), con evidencia baja.',
      criterios_dx: 'VGI en todo paciente de la unidad de geriatría aguda, con todas las dimensiones relevantes para el tratamiento (recomendación fuerte, A, evidencia moderada). No hace falta cribado.',
      tx_medico: 'Plan interprofesional: especialista con experiencia en geriatría, fisioterapia y terapia ocupacional, enfermería y trabajo social, y, según lo que se encuentre, logopedia, psicología y capellanía.',
      pronostico: 'Exigir un cribado positivo a quien ya está en la unidad de geriatría. Prometer grandes cambios en la calidad de vida, donde la evidencia es muy baja. Limitarse a las seis dimensiones mínimas cuando el caso pide más.',
      algoritmo: [
        'Todo paciente de la unidad: VGI sin cribado.',
        'Todas las dimensiones relevantes, no solo las mínimas.',
        'Plan interprofesional con el paciente y su familia.',
        'Objetivo: volver a casa y no institucionalizarse.'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El orden de la VGI en el hospital, del cribado al plan que se sigue.',
    parametros: [
      'Paso 1: decidir si está indicada: paciente geriátrico por definición o cribado positivo según el escenario; en geriatría aguda, sin cribado.',
      'Paso 2: preguntar por la función previa y por los valores y preferencias del paciente.',
      'Paso 3: recorrer las seis dimensiones mínimas durante al menos 15 minutos, más las opcionales que pida el caso.',
      'Paso 4: acordar un plan interprofesional con el paciente y sus cuidadores.',
      'Paso 5: ejecutar el plan y darle seguimiento: evaluar sin intervenir no es VGI.'
    ],
    criterios_uci_general: 'Paciente geriátrico por definición. En urgencias, ISAR de 2 o más o Escala Clínica de Fragilidad de 4 a 7. Mayor de 70 con fractura de cadera y cribado positivo. Antes de un tratamiento oncológico sistémico: 70 años o más, paciente geriátrico, o 65 a 69 con G8 de 14 o menos. Todo paciente de la unidad de geriatría aguda.',
    criterios_tips_general: 'Fisioterapia (marcha, fuerza, equilibrio, ayudas técnicas), terapia ocupacional (hogar, estimulación cognitiva), dietista, dentista y logopedia (deglución), psicología o psiquiatría, especialista cognitivo, trabajo social y capellanía.',
    criterios_trasplante_general: 'Decidir una cirugía o una quimioterapia por la edad. Usar la Escala Clínica de Fragilidad en jóvenes o con una discapacidad estable de un solo sistema, o puntuarla con el estado agudo. Evaluar sin dejar plan ni seguimiento. Leer el G8 al revés.',
    prevencion: 'Preguntar a todo mayor qué prefiere y qué función tenía antes, y dejar documentado a su apoderado de salud.'
  }
};

/* ---------------- Citas ---------------- */
// Por campo y 1-based. [1] guía S3 de VGI (página impresa); [2] ASCO 2023 (tabla y recomendación);
// [3] ONCODAGE (sección); [4] CFS 2.0. Junto a cada ficha, el pasaje que sostiene los campos.
export const compCites = {
  // [1] p. 159, tabla 1, n.º 1 ("CGA is a multidimensional and interprofessional process aiming to
  // identify and consider medical, psychosocial, and functional deficits and resources in geriatric
  // patients. A CGA complements medical history and examination and is used for treatment and care
  // planning, monitoring, and prognostication"); n.º 3 ("We suggest following an interprofessional
  // team approach ... nursing professionals, therapists, social services, and physicians with
  // geriatric qualifications, including patients and, where possible, their caregivers", ↑ débil);
  // n.º 4 (cuidadores y calidad de vida); n.º 5 (las seis dimensiones y las opcionales); n.º 6
  // ("We suggest a CGA duration of at least 15 minutes to provide therapeutically relevant
  // statements", ↑ débil). p. 157 ("In contrast to qualitative screening approaches, CGA assesses and
  // quantifies deficits ... goes beyond individual diseases and organ dysfunctions"; "Mainly in
  // orthogeriatrics, a benefit of CGA is noted particularly in persons with moderately increased
  // vulnerability and higher premorbid functional ability"; "partly attributable to a reduced burden
  // on the caregivers"). p. 156 ("geriatric patients usually aged 65 years or older with
  // multimorbidity and limited self-help ability"). p. 162 ("studies demonstrating beneficial
  // effects always include aspects of an interprofessional team, treatment planning, treatment
  // itself, and aftercare"; "In the long version of this guideline, no specific assessment
  // instruments are mentioned"). eFigura 3 (equipo esencial y opcional).
  'Qué es la valoración geriátrica integral': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], tx_medico: [1], tx_intervencionista: [1], pronostico: [1] },
  // [1] p. 159, tabla 1, n.º 2 ("The indication for a CGA should be based on the definition of
  // geriatric patients (age, geriatric-specific multimorbidity, self-help ability) or validated,
  // multidimensional screening instruments", ↑↑ fuerte); p. 157 (grado A; "older persons prior to
  // systemic cancer treatment, elective surgical procedures or ... hip fractures, also in emergency
  // departments"; "patients in geriatric wards do not require any screening prior to CGA"); p. 158,
  // figura 2 ("Positive (ISAR ≥ 2, Geri-Check A ≥ 1 or B ≥ 2, GeriNOT ≥ 4, GSK/AFGiB ≥ 2, CFS 4-7,
  // others according to the respective cut-off)"; "≥ 3P regionally possible for higher
  // specificity"; "G8 ≤ 14"); eTabla 3 ("no tool with both high sensitivity and specificity
  // available; G8 / TRST highest sensitivity"). [3] métodos (8 ítems, 0 a 17, "lower scores
  // indicating a higher risk", corte ≤14), resultados ("It took an average of 4.4 minutes";
  // "G8 sensitivity was 76.5% and specificity 64.4%"; "abnormal G8 score (HR 2.72, p<0.0001)").
  // [4] "judgement-based measure of the baseline state"; "over the last two weeks"; "has largely not
  // been validated in younger people"; "stable single-system disabilities"; "many older patients in
  // the Emergency Department who were fit two weeks ago ... may appear to be frail while ill; a
  // prospect that becomes more likely the longer they wait there"; nivel 9 "the current state trumps
  // the baseline state".
  'A quién: paciente geriátrico y cribado previo': { definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1], criterios_dx: [1], complementarios: [3, 4], dx_diferencial: [4], pronostico: [1, 3, 4] },
  // [2] tabla 3 (OARS IADL "6-items IADL items (walking, transportation, meals, housework, medicines,
  // money)", "Any IADL items with 'some help' or 'unable'"; OARS ADL "3-items ADL items (in/out of
  // bed, dressing, bath/shower)"; modificaciones del tratamiento: "consider single agent rather than
  // doublet therapy; 2) modify dosage (e.g., 20% dose reduction with escalation as tolerated); 3)
  // modify treatment schedule"; "more frequent toxicity checks"; fisioterapia y terapia
  // ocupacional). [1] p. 161, tabla 3 (Barthel, IADL; "Nursing staff: activating care, incontinence
  // counselling"; "Physiotherapy: provision of aids, strength training"; "Occupational therapy:
  // assessment of home safety"; "Social services: social care services, nursing services"). [3]
  // tabla 2 ("ADL ≤ 5/6, IADL ≤ 7/8"; IADL 47.8%, ADL 15.3%). [4] niveles 5, 6 y 7; "someone who
  // never did the banking would not now be scored as dependent in that"; baño.
  'Autocuidado: actividades de la vida diaria': { definicion: [2], fisiopatologia: [4], epidemiologia: [3], criterios_dx: [1, 2, 3], tx_medico: [1], tx_intervencionista: [2], pronostico: [4] },
  // [1] p. 161, tabla 3 (TUG, SPPB, DEMMI, CHARMI, "4-m walking test", "Fall during the last 12
  // months?"; fisioterapia "gait assessment, provision of aids, strength training, balance training";
  // "Identifying the causes of falls (e.g., orthostatic dysregulation, FRIDs)"; "minimize tripping
  // hazards, adapt footwear, anti-slip socks"; "Review osteoporosis treatment!"); p. 161 (geriatría
  // aguda: "risk of falls (RR 0.51 ... 5.7% in the CGA group versus 7.7%"). [2] tabla 3 ("≥1 falls"
  // en 6 meses; "Walking one block and climbing one flight of stairs", "Any limitation"; "Time ≥ 4
  // secs (or gait speed ≤1.0 meters/sec"; "check orthostatic blood pressure and adjust blood pressure
  // medications if blood pressure is low or low normal"; terapia ocupacional "home safety
  // evaluation"); revisión de la rec. 1.1 (GAP70+: "fewer falls (12%) than ... usual (21%)"). [3]
  // tabla 2 ("TGUG > 20 seconds"). [4] "there are many ways to have mobility problems, for example: a
  // sprained ankle, diabetic nerve damage, dehydration, heart failure, kidney damage or pneumonia";
  // "sensitive signs of health, but are not very specific"; "the combination of impaired function
  // and impaired mobility".
  'Movilidad y caídas': { definicion: [1], fisiopatologia: [4], epidemiologia: [1, 2], criterios_dx: [1, 2, 3], tx_medico: [1, 2], tx_farmacologico: [1, 2], tx_intervencionista: [2], pronostico: [1, 2] },
  // [1] p. 159, tabla 1, n.º 5 ("cognitive function including delirium"); p. 161, tabla 3 (MoCA,
  // MMSE, SIS y MoCA-5 min para poco tiempo; 4AT, Nu-DESC, DOSS, CAM, CAM-short; "Third-party medical
  // history"; "Assessment of decision-making ability; if possible, involvement of caregivers/ holders
  // of a power of attorney"; "Adapted language"; "Additional workup (e.g., neuropsychological
  // testing, cerebral imaging) to establish the diagnosis; if necessary, initiation of
  // pharmacotherapy"; "Occupational therapy: cognitive stimulation"; "Non-pharmacological measures
  // to prevent/treat delirium (e.g., primary nursing, providing orientation measures, hearing aids,
  // glasses, and dentures, adjusting surgical planning)"; "Rooming-in/consistent involvement of
  // relatives"); p. 161 (delirium "RR 0.73 ... 19.5% ... versus 22.7%"); p. 159 y 160 (delirium en
  // ortogeriatría y en cirugía). [2] tabla 3 (Mini-cog: "1 point for each word recall, 2 points for
  // clock draw if normal ... Score: 0-2 high likelihood of cognitive impairment"; "explicit and
  // written instruction"; "Assess decision-making capacity and elicit health care proxy"; "referral
  // to cognitive specialist (e.g., neurologist or geriatrician)"). [3] tabla 2 ("MMSE ≤ 23/30").
  // [4] nivel 6 ("Moderate dementia is the case when people who are dependent in their performance of
  // instrumental ADLs can still do their basic or personal ADLs with prompting").
  'Cognición y delirium': { definicion: [1], fisiopatologia: [1, 4], epidemiologia: [1], criterios_dx: [1, 2, 3], tx_medico: [1, 2], tx_farmacologico: [1], tx_intervencionista: [1, 2], pronostico: [1, 2] },
  // [1] p. 161, tabla 3 (GDS-5/-15, PHQ-2/4/-9, "Two Whooley Questions"; "Co-assessment/co-treatment
  // by psychologist/psychiatrist"; "Assessment of risk of suicide"; "Pastoral care"; "Initiation of
  // pharmacotherapy/psychotherapy, if necessary"). [2] tabla 3 (PROMIS Anxiety 4-item, "Raw score:
  // ≥11"; GDS 5: "Sum of 1 point for 'no' answer to item 1 and 1 point for 'yes' answers to items
  // 2-5", "Score: ≥2"; "Discuss history of mood issues"; "psycho-oncology (social work, clinical
  // psychology)"; "psychiatry if severe symptoms or if already on medications which are inadequate";
  // "Chaplaincy"; "palliative care if other physical and/or cancer symptoms present"; "Consider
  // initiating pharmacologic therapy if appropriate in conjunction with PCP"; "community resources";
  // "Assess suicide risk and/or elder abuse if appropriate"). [3] tabla 2 ("GDS15 ≥ 6/15"; 32.1%);
  // resultados ("psychological support (258 patients, 18.3%)").
  'Afecto': { definicion: [1, 2], epidemiologia: [3], criterios_dx: [1, 2, 3], tx_medico: [1, 2], tx_farmacologico: [1, 2], tx_intervencionista: [2], pronostico: [1, 2] },
  // [1] p. 161, tabla 3 (NRS 2002, MNA-SF/LF; "Use of dietary supplements or dietary interventions
  // (e.g., high-protein puddings"; "Determine etiology of reduced dietary intake and treat"; dietista,
  // dentista, "speech therapy (in case of swallowing difficulties)", fisioterapia o terapia
  // ocupacional "in case of motor impairments affecting food intake"; "Meals on Wheels"; "Medication
  // review (appetite-reducing or emetogenic drugs?)"). [2] tabla 3 (pérdida de peso "0= weight loss
  // greater than 3 kg", "Score of 0"; "liberalize calorie-restricted diets; small frequent meals,
  // and/or high protein/high calorie snacks"; "Use caution with highly emetogenic regimens and
  // utilize aggressive anti-emetic therapy"; "Consider medications for loss of appetite"; dentista
  // "if poor dentition"). [3] tabla 2 ("MNA ≤ 23.5/30"; 43.7%); resultados ("nutritional support
  // (524 patients, 37.0%)").
  'Nutrición': { definicion: [1, 2], epidemiologia: [3], criterios_dx: [1, 2, 3], tx_medico: [1, 2], tx_farmacologico: [1, 2], pronostico: [1, 2] },
  // [1] p. 161, tabla 3 ("Structured social history according to OPS 8-550 specifications"; "Social
  // services: Social support at home? Emergency contact person? Further care at home questionable in
  // the opinion of patients?"; "nursing service, neighborhood assistance, home help, emergency call
  // button, stair lift, analog/digital aids for daily living"; "Creation of a living will, enduring
  // power of attorney"). [2] tabla 3 (MOS 8 ítems, "Instrumental items 1-4, Emotional items 5-8",
  // "Any instrumental item with none, a little, or some of the time"; "Discuss who the patient can
  // contact in case of an emergency"; "Confirm documented health care proxy is in the medical
  // record"); revisión de la rec. 1.1 (GAIN: "advance directive completion of 28.4% compared to 13.3%
  // with SOC"). [3] resultados ("home assistance (499 patients, 35.2%)").
  'Situación social': { definicion: [1], epidemiologia: [2, 3], criterios_dx: [1, 2], tx_medico: [1], tx_intervencionista: [1, 2], pronostico: [1, 2] },
  // [1] p. 159, tabla 1, n.º 5 (las dimensiones opcionales); eTabla 3 ("the more dimensions, the more
  // differentiated the assessment; harm not to be expected, only increased time expenditure"); p. 160,
  // tabla 2, urgencias n.º 2 ("polypharmacy review"). [2] rec. 2.1 ("comorbid conditions,
  // polypharmacy"); tabla 3 (audición y visión "Single item", "fair/poor/deaf", "fair/poor/blind";
  // "Ensure wearing hearing aids", "Pocket talker available for office visits"; "Ensure wearing
  // glasses", "Test for glaucoma (esp with steroid use)"; OARS comorbidity "No/yes summed (0-13)",
  // "≥3 conditions Or any condition with a great deal of interference"; "Initiate direct
  // communication (written, electronic, or phone) with patient's PCP"; diabetes "avoid neurotoxic
  // agents if another option is equivalent"; cardiopatía "minimizing volume of agents and/or
  // administer at slower infusion rate"; hígado o riñón "adjust medication dose as appropriate to
  // avoid accumulation"); revisión de la rec. 1.1 (GAP70+: "more medications discontinued"). [3]
  // tabla 2 ("CIRS-G presence of at least one comorbidity (excluding the cancer being treated)");
  // apéndice S1 ("Takes more than 3 medications per day").
  'Dimensiones opcionales: sentidos, comorbilidad y fármacos': { definicion: [1], fisiopatologia: [1, 2], criterios_dx: [2, 3], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [1], pronostico: [2] },
  // [1] p. 160, tabla 2, urgencias n.º 1 ("We suggest conducting a multidimensional screening in the
  // emergency department ... leading to the implementation of a CGA during further care
  // (ambulatory/inpatient)", ↑), n.º 2 ("including the dimensions cognition (dementia, delirium),
  // self-help ability and mobility (fall risk), polypharmacy review, and asking patients for their
  // values and preferences", ↑), n.º 3 ("interventions may be performed in the emergency department,
  // whenever possible. A subsequent CGA can be at least planned", ↔); p. 158 ("about 30%"; "about
  // 10% on average"; "the lack of planning, the frequent absence of caregivers and the acute nature
  // of illnesses"; figura 2, ISAR y CFS); p. 159 ("whether preference is given to living the longest
  // possible life or to living an independent life can have a significant impact on treatment
  // planning from maximum care through to a palliative approach"). [4] estado basal frente al agudo
  // en urgencias.
  'En urgencias': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1, 4] },
  // [1] p. 159 ("About half of cancer patients are 65 years or older"; "underrepresented in clinical
  // trials"; "over- or under-treatment which can lead to increased complication, morbidity and
  // mortality rates"; "absolute reduction in treatment toxicity by 13%"; "does not seem to cause a
  // delay"); p. 160, tabla 2, oncología n.º 1 (G8, ↑), n.º 2 ("In patients ≥ 65 years with a G8-score
  // ≤ 14 points, geriatric patients, and all patients ≥ 70 years, we suggest conducting a CGA prior to
  // initiating systemic cancer therapy", ↑), n.º 3 (sin retraso). [2] tabla 1, rec. 1.1 y enmienda
  // 1.1a (quimioterapia, terapia dirigida o inmunoterapia; fuerte), rec. 3 ("estimate life expectancy
  // (LE) greater than or equal to 4 years"; "Schonberg or Lee Index"), rec. 4 (información a
  // pacientes y cuidadores); resumen ("for all patients over 65 years old with cancer"); revisión de
  // la rec. 1.1 (GAP70+ "51% ... 71%"; GAIN "50.5% ... 60.6%"; GERICO "G8 questionnaire ≤ 14 ...
  // ≥ 70 years ... 45% v 28%"); tabla 3 (CARG: "11-items (sociodemographics, tumor/treatment
  // variables, laboratory test results [hemoglobin, creatinine clearance], and geriatric assessment
  // variables)", "0-5 Low Risk, 6-9 Intermediate Risk, 10-23 High Risk"; "For Intermediate and High
  // Risk patients, consider administering the full PGA"; modificaciones del esquema; "more frequent
  // toxicity checks (weekly or every other week)"). [3] corte ≤14.
  'Antes del tratamiento oncológico': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1, 2], criterios_dx: [1, 2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], pronostico: [1, 2, 3] },
  // [1] p. 159 ("The most common reason for admission to an orthogeriatric ward is fall-related hip
  // fracture in an older person with osteoporosis"; "approximately 130 per 100 000"; "women being
  // more frequently affected"; "about one third (33.6%)"; "decrease in the adjusted 30-day mortality
  // by 22% (absolute risk reduction of 2.48%; number needed to treat: 40)"; "institutionalization
  // rate, functional ability and complication rate (including delirium) (evidence level low in each
  // case), which could explain the above-mentioned effect on mortality"); p. 160, tabla 2,
  // ortogeriatría n.º 1 a 4 ("For patients ≥ 70 years old with a hip fracture ... screening tool
  // already in the emergency department", ↑; CGA, ↑; "perioperative interdisciplinary orthogeriatric
  // co-management", ↑; otras fracturas, ↔); p. 161, tabla 3 (caídas: "Review osteoporosis
  // treatment!").
  'Fractura de cadera y ortogeriatría': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [1] p. 160 ("bowel surgery in patients aged 60 or older ranked first with 285 200 procedures.
  // Next was bile duct surgery with 216 100 ... Total hip replacement surgery just reached third place
  // with 204 900"; tabla 2, cirugía n.º 1, declaración de evidencia muy baja: "can reduce the risk of
  // postoperative delirium and shorten the hospital stay"; n.º 2, ↑: "not by chronological age, but
  // by the individual risk of perioperative complications, which can be estimated through a
  // screening CGA algorithm"); p. 161, tabla 3 (delirium: "providing orientation measures, hearing
  // aids, glasses, and dentures, adjusting surgical planning").
  'Cirugía general y visceral': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [1] p. 161 ("specialized geriatric units designed to prevent functional decline and associated
  // complications in older adults admitted to hospital for an acute event"; "living at home (RR 1.06
  // ... 59.4% ... versus 56.1%)"; "institutionalization (RR 0.80 ... 14.9% ... versus 18.6%)"; "a
  // possible improvement in activities of daily living (level of evidence moderate)"; caídas RR 0.51 y
  // delirium RR 0.73 "level of evidence low"); p. 162 ("standardized mean difference 0.12; level of
  // evidence very low"); p. 160, tabla 2, geriatría aguda n.º 1 ("should be carried out in the acute
  // geriatric setting, including all relevant therapeutic dimensions", ↑↑, evidencia moderada); p.
  // 157 ("patients in geriatric wards do not require any screening"); eFigura 3 (equipo).
  'Unidad de geriatría aguda': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] }
};

export const estigmas = [];
export const biopsia = null;
export const escalaRefs = {
  'Indicación de la VGI por escenario (guía S3 2024)': [1],
  'Cuestionario G8': [1, 2, 3],
  'Valoración Geriátrica Práctica (PGA, ASCO 2023)': [2],
  'Escala Clínica de Fragilidad 2.0 (CFS)': [1, 4],
  'ISAR y otros cribados de urgencias': [1],
  'Las dimensiones de la VGI': [1],
  'Umbrales de la valoración completa (ONCODAGE)': [3],
  'Mini-Cog': [2],
  'GDS-5': [2],
  'Grados de recomendación de la guía S3': [1]
};
export const escalaCalc = {
  'Indicación de la VGI por escenario (guía S3 2024)': 'vgi-indicacion',
  'Cuestionario G8': 'g8',
  'Valoración Geriátrica Práctica (PGA, ASCO 2023)': 'pga-asco'
};
export const diagCites = { laboratorio: [2], no_invasivos: [1, 2, 3, 4], imagen: [1] };
export const diagnosticoIntro = 'Qué es la VGI y a quién se le hace, qué recorre como mínimo, y los instrumentos de cada dimensión con los umbrales que las fuentes dan por alterados.';
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [1, 2, 4];

export const compGroups = [
  { title: 'Qué es y a quién', items: [
    'Qué es la valoración geriátrica integral',
    'A quién: paciente geriátrico y cribado previo'
  ] },
  { title: 'Las seis dimensiones esenciales', items: [
    'Autocuidado: actividades de la vida diaria',
    'Movilidad y caídas',
    'Cognición y delirium',
    'Afecto',
    'Nutrición',
    'Situación social'
  ] },
  { title: 'Dimensiones opcionales', items: [
    'Dimensiones opcionales: sentidos, comorbilidad y fármacos'
  ] },
  { title: 'Por escenario', items: [
    'En urgencias',
    'Antes del tratamiento oncológico',
    'Fractura de cadera y ortogeriatría',
    'Cirugía general y visceral',
    'Unidad de geriatría aguda'
  ] }
];
export const complicacionesIntro = 'Las 2 primeras fichas dicen qué es la VGI y a quién; las 6 siguientes, las dimensiones esenciales con sus umbrales e intervenciones; 1, las opcionales; y las 5 últimas, lo que cambia en cada escenario del hospital.';
export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Cribado e instrumentos' },
  { id: 'clasificacion', label: 'Escalas y calculadoras' },
  { id: 'complicaciones', label: 'Dimensiones y escenarios' },
  { id: 'seguimiento', label: 'En la práctica' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'Qué es',
  fisiopatologia: 'Por qué importa',
  epidemiologia: 'A quién y con qué resultado',
  factores_riesgo: 'Qué recorre',
  clinica: 'Cómo se presenta',
  criterios_dx: 'Cómo se mide o se indica',
  laboratorio: 'Laboratorio',
  complementarios: 'Instrumentos',
  dx_diferencial: 'Qué no hacer con el instrumento',
  tx_medico: 'Intervención',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Derivación y ajustes',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Errores frecuentes',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Los cinco pasos de la VGI',
  criterios_uci: 'Cuándo está indicada',
  criterios_tips: 'A quién derivar',
  criterios_trasplante: 'Qué no hacer',
  prevencion: 'Para todos'
};
export const arbol = {
  root: { title: 'VALORACIÓN GERIÁTRICA INTEGRAL', color: '#5a4e7c', target: 'definicion' },
  branches: [
    { title: 'A quién', sub: 'Definición o cribado', color: '#6b5d94', target: 'diagnostico', leaves: [
      { title: 'Paciente geriátrico', sub: 'Edad, multimorbilidad, autonomía', color: '#5a4e7c', target: 'complicaciones' },
      { title: 'ISAR, CFS, G8', sub: 'Según el escenario', color: '#6b5d94', target: 'clasificacion' }
    ] },
    { title: 'Seis dimensiones', sub: 'Al menos 15 minutos', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Autocuidado y movilidad', sub: 'ABVD, AIVD, marcha, caídas', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Cognición y afecto', sub: 'Delirium incluido', color: '#2c5f7c', target: 'complicaciones' },
      { title: 'Nutrición y social', sub: 'Peso, apoyo, apoderado', color: '#8c5a2e', target: 'complicaciones' }
    ] },
    { title: 'Escenarios', sub: 'Qué cambia en cada uno', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Urgencias', sub: 'Cribar y planificar', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Oncología', sub: 'Antes del tratamiento', color: '#6b4a7a', target: 'complicaciones' },
      { title: 'Cadera, cirugía, geriatría', sub: 'Comanejo y riesgo individual', color: '#7a3b2e', target: 'complicaciones' }
    ] },
    { title: 'Escalas', sub: 'Tres calculadoras', color: '#5c5c6b', target: 'clasificacion' }
  ]
};
