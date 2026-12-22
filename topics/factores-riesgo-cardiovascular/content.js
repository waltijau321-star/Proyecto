// topics/factores-riesgo-cardiovascular/content.js: Control de Factores de Riesgo Cardiovascular.
// Cubre el ítem "Control de factores de riesgo cardiovascular" del bloque XIV (Ambulatoria,
// cluster "Prevención y cribado") del temario.
//
// DELIMITACIÓN: este tema es la CONSULTA de prevención, no cada enfermedad. Qué se mide y cada
// cuánto, cómo se estima el riesgo, qué cambia la conducta y qué umbral dispara cada tratamiento.
// El detalle de cada enfermedad vive en su tema y aquí no se repite: `dislipidemias`,
// `hipertension-arterial`, `diabetes-mellitus`, `obesidad` y `sindrome-cardiovascular-renal-metabolico`
// (este último está escrito con el aviso presidencial de 2023, no con la guía de 2026).
//
// Estructura: tema-monografía, como `vacunacion-adulto`. `modalLabels` reetiqueta los campos
// genéricos. Las fichas van en tres grupos de `compGroups`:
//   1. Estimar el riesgo (4): PREVENT, potenciadores, calcio coronario, pre-insuficiencia cardiaca.
//   2. Cada factor (7): peso, glucosa, presión, cLDL, triglicéridos, riñón, hígado graso.
//   3. Hábitos y etapas de la vida (2): estilo de vida, tabaco y sueño; embarazo y posparto.
//
// Fuentes (6 dic 2026), las dos en Bibliografia/:
// [1] Guía AHA/ACC/ADA/ASN 2026 del síndrome cardiovascular-renal-metabólico (Ndumele), en
//     V. Endocrinología y Metabolismo/Metabolismo/. La página del PDF coincide con la numeración
//     electrónica (página 10 = e10). Sin cláusula anti-IA en el texto de la guía; la ÚNICA cláusula
//     ("All rights reserved, including those for text and data mining, AI training") está en la
//     figura 15, adaptada de JAMA (costo-efectividad de semaglutida), que este tema NO usa.
// [2] USPSTF 2022, estatinas en prevención primaria (Mangione, JAMA), en XI. Medicina Interna
//     Ambulatoria y Preventiva/Prevención y cribado/. Usa las ecuaciones de cohortes agrupadas
//     (PCE), no PREVENT: el tema lo dice donde importa.
//
// Lo que NO está, y por qué (declarado en la definición):
// - Las ecuaciones PREVENT no se reproducen: los coeficientes están en el suplemento del artículo
//   de Khan 2024 y no en el texto abierto de PMC (comprobado el 6 dic). Se remite a la calculadora
//   oficial de la AHA, que es lo que la guía hace.
// - El tratamiento para dejar de fumar: la guía de 2026 solo pide evitar todo producto con
//   nicotina, y no hay guía de cesación en Bibliografia/. La de la OMS 2024 está en NCBI Bookshelf,
//   que pidió un CAPTCHA (no se salta).
// - La aspirina en prevención primaria: ninguna de las dos fuentes la trata.
//
// Sin em dash (ver [[feedback-no-em-dash]]). Tildes en todo el texto visible; claves sin tilde.

export const meta = {
  id: 'factores-riesgo-cardiovascular',
  titulo: 'Control de Factores de Riesgo Cardiovascular',
  subtitulo: 'Medicina Preventiva · Medicina Interna',
  accent: '#7a3b2e',
  accentDim: '#c9a39a'
};

// Mismo marcado que citeHTML() de engine/study-view.js, para citar dentro de los textos con HTML.
// Índices 1-based comprobados a mano contra `bibliografia`: el motor no valida estas citas.
function cite(...nums) {
  return '<sup class="cite">' + nums.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ')">' + n + '</a>').join(',') + '</sup>';
}

// Definición, comprobada en la fuente el 22 dic 2026: p. 3 y 8 (PREVENT, potenciadores de riesgo y tratamiento según el estadio). Sin definicionCite a propósito: las citas ya van dentro del texto.
export const bibliografia = [
  // 1. Bibliografia/ (repo), 109 p. Definiciones (p. 7-8), estadios (tabla 4, p. 12), calendario de
  //    mediciones (p. 14-16), PREVENT (p. 18-19), tabla 8 (p. 19), potenciadores (tabla 9, p. 21),
  //    obesidad (p. 26-31), diabetes (p. 33-34), triglicéridos y presión (p. 38), riñón (p. 39),
  //    calcio coronario y pre-IC (p. 44-45), cLDL e hígado graso (p. 63-65), apnea y embarazo
  //    (p. 66-68), seguimiento (p. 69-70).
  'Ndumele CE, Rodriguez F, Dixon DL, Khan SS, Mukherjee D, Bajaj M, et al. 2026 AHA/ACC/ADA/ASN guideline for the prevention, detection, evaluation, and management of cardiovascular-kidney-metabolic syndrome: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153. doi:10.1161/CIR.0000000000001453',
  // 2. Bibliografia/ (repo), 8 p. Recomendación (p. 1-2) y consideraciones de práctica (p. 2-3).
  'US Preventive Services Task Force; Mangione CM, Barry MJ, Nicholson WK, Cabana M, Chelmow D, Coker TR, et al. Statin use for the primary prevention of cardiovascular disease in adults: US Preventive Services Task Force recommendation statement. JAMA. 2022;328(8):746-753. doi:10.1001/jama.2022.13044'
];

export const definicionText = `<p style="margin:0 0 14px;">El <strong>control de los factores de riesgo cardiovascular</strong> es lo que el internista hace en cada consulta de prevención: <strong>medir</strong> (peso, cintura y presión cada año; lípidos, glucosa y función renal con una frecuencia que depende del estadio), <strong>estimar</strong> el riesgo a 10 años con las ecuaciones PREVENT, <strong>afinar</strong> esa cifra con potenciadores, calcio coronario o biomarcadores cuando la decisión no está clara, y <strong>tratar</strong> cada factor con la intensidad que pide el riesgo.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>La idea que ordena todo.</strong> El beneficio absoluto de un tratamiento es proporcional al riesgo de partida, así que tratar según el riesgo global evita más eventos que tratar la cifra de un solo factor. Por eso la guía de 2026 integra obesidad, diabetes, enfermedad renal e hígado graso en un mismo marco, el síndrome cardiovascular-renal-metabólico (CKM), con estadios de 0 a 4.${cite(1)}</p>
<p style="margin:0 0 14px;"><strong>Límite de este tema.</strong> Sigue guías de Estados Unidos: la AHA/ACC/ADA/ASN de 2026 y la USPSTF de 2022, que todavía usa otra herramienta de riesgo (las ecuaciones de cohortes agrupadas). Las ecuaciones PREVENT no se reproducen aquí: se calculan con la herramienta oficial de la AHA, y el tema enseña qué hacer con el resultado. No cubre el tratamiento farmacológico para dejar de fumar ni la aspirina en prevención primaria, porque ninguna de las dos fuentes los trata.${cite(1, 2)}</p>
<p style="margin:0;">Las fichas van en tres grupos: estimar el riesgo, cada factor (peso, glucosa, presión, colesterol, triglicéridos, riñón e hígado) y los hábitos y etapas de la vida. El detalle de cada enfermedad está en su tema: Dislipidemias, Hipertensión arterial, Diabetes mellitus, Obesidad y Síndrome cardiovascular-renal-metabólico.</p>`;

/* ---------------- Contenido ---------------- */
export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que se mide en cada consulta',
      tituloB: 'Lo que se pide según el estadio',
      compensada: `Índice de masa corporal y perímetro de cintura al menos una vez al año en todo adulto con síndrome CKM o en riesgo. Presión arterial al menos una vez al año en todos los estadios. Sobrepeso con índice de 25 o más (23 o más en ascendencia asiática); cintura elevada de 88 cm o más en la mujer y 102 o más en el hombre (80 y 90 en ascendencia asiática). Hipertensión con 130/80 o más, promedio de 2 o más lecturas cuidadosas en 2 o más ocasiones.${cite(1)}`,
      descompensada: `Sin factores de riesgo (estadio 0): lípidos, glucemia y filtrado glomerular al menos cada 5 años. Con exceso o disfunción del tejido adiposo (estadio 1): cada 2 a 3 años. Desde el estadio 2 (factores metabólicos, enfermedad renal o ambos): lípidos, glucemia y presión cada año, y filtrado glomerular y cociente albúmina/creatinina en orina cada año.${cite(1)}`
    },
    laboratorio: [
      { prueba: 'Perfil de lípidos', utilidad: 'Entra en la estimación del riesgo. Con triglicéridos altos, el colesterol no-HDL o la apolipoproteína B miden mejor la carga de partículas aterogénicas que el cLDL.' },
      { prueba: 'Glucosa en ayunas y HbA1c', utilidad: 'Prediabetes con glucosa en ayunas de 100 a 125 mg/dL o HbA1c de 5.7 a 6.4%; diabetes tipo 2 con 126 mg/dL o más o con 6.5% o más. En la diabetes, la HbA1c refleja el control de los 2 a 3 meses previos.' },
      { prueba: 'Creatinina con filtrado glomerular estimado', utilidad: 'En todos los estadios. Menos de 60 mL/min/1.73 m² de forma persistente es enfermedad renal crónica, y el filtrado entra en la ecuación PREVENT.' },
      { prueba: 'Cociente albúmina/creatinina en orina', utilidad: 'Cada año desde el estadio 2. De 30 mg/g o más en 2 mediciones con 3 meses de diferencia es enfermedad renal crónica aunque el filtrado sea normal; la mayoría de quienes tienen enfermedad renal no lo saben.' },
      { prueba: 'Triglicéridos', utilidad: 'Altos con 150 mg/dL o más en ayunas o 175 o más sin ayuno. Con 500 o más sube además el riesgo de pancreatitis.' },
      { prueba: 'PCR ultrasensible', utilidad: 'No se pide a todos. Si se midió, 2.0 mg/L o más cuenta como potenciador de riesgo.' },
      { prueba: 'NT-proBNP o troponina ultrasensible', utilidad: 'Con PREVENT-HF a 10 años de 5% o más, para buscar pre-insuficiencia cardiaca: NT-proBNP de 125 pg/mL o más, o troponina por encima del corte de cada sexo.' },
      { prueba: 'AST, ALT y plaquetas (FIB-4)', utilidad: 'Cada 1 a 2 años con diabetes tipo 2 o 2 o más factores cardiometabólicos, para el riesgo de fibrosis por hígado graso. No en el paciente con enfermedad aguda.' }
    ],
    no_invasivos: [],
    imagen: [
      { modalidad: 'Calcio coronario (TC sin contraste)', hallazgos: 'Con PREVENT-ASCVD de 3 a menos de 10% cuando la decisión sobre la terapia preventiva es incierta. 100 o más unidades Agatston (o calcificación moderada o grave descrita de forma incidental) es aterosclerosis subclínica y define el estadio 3.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'Tras un biomarcador cardiaco elevado: la alteración estructural o funcional, o las presiones de llenado altas, definen la pre-insuficiencia cardiaca. Biomarcador y ecocardiograma anormales juntos señalan el mayor riesgo.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las reglas que ordenan la consulta: los estadios del síndrome CKM, qué hacer con cada resultado de PREVENT, qué medir y cada cuánto, la estatina según la USPSTF, los potenciadores, el riesgo renal, el FIB-4 y la respuesta a la pérdida de peso. Cuatro tienen calculadora.',
    escalas: [
      { nombre: 'Estadios del síndrome cardiovascular-renal-metabólico', componentes: 'Adiposidad, glucosa, presión, triglicéridos, síndrome metabólico, enfermedad renal, enfermedad cardiovascular subclínica y clínica.', formula: 'Estadio 0: sin factores. Estadio 1: sobrepeso u obesidad, cintura elevada o prediabetes, sin otros factores. Estadio 2: hipertensión, triglicéridos de 150 o más, síndrome metabólico, diabetes tipo 2 o enfermedad renal de riesgo moderado a alto. Estadio 3: calcio coronario de 100 o más, pre-insuficiencia cardiaca, enfermedad renal de riesgo muy alto o PREVENT-CVD de 20% o más. Estadio 4: enfermedad cardiovascular clínica (4a sin falla renal, 4b con ella).', interpretacion: 'El estadio fija la frecuencia de las mediciones y la intensidad de la prevención. PREVENT no se usa en el estadio 4.' },
      { nombre: 'Qué hacer con cada resultado de PREVENT', componentes: 'PREVENT-CVD, PREVENT-ASCVD y PREVENT-HF a 10 años; PREVENT-ASCVD a 30 años.', formula: 'PREVENT-CVD 20% o más: estadio 3. PREVENT-CVD 7.5% o más: fármaco en la hipertensión estadio 1 y, con diabetes tipo 2, iSGLT2 o GLP-1. PREVENT-ASCVD 5% o más: iniciar hipolipemiante; de 3 a menos de 5%, considerarlo tras potenciadores, riesgo a 30 años o calcio coronario; de 3 a menos de 10% con duda, calcio coronario. PREVENT-ASCVD a 30 años de 10% o más: considerar hipolipemiante. PREVENT-HF 5% o más: buscar pre-insuficiencia cardiaca.', interpretacion: 'Cada umbral sale de una guía distinta (la de 2026 del síndrome CKM, la de presión de 2025 y la de dislipidemia de 2026) y la tabla 8 de la guía CKM los reúne.' },
      { nombre: 'Qué medir y cada cuánto', componentes: 'Estadio del síndrome CKM, prediabetes, diabetes o factores cardiometabólicos, y obesidad.', formula: 'Todos: índice de masa corporal, cintura y presión cada año. Estadio 0: lípidos, glucemia y filtrado cada 5 años o antes. Estadio 1: cada 2 a 3 años. Estadio 2 o más: lípidos, glucemia, filtrado y cociente albúmina/creatinina cada año. FIB-4 cada 1 a 2 años con diabetes o 2 o más factores, cada 2 a 3 en la prediabetes. Con obesidad, síntomas de apnea del sueño cada año.', interpretacion: 'Son frecuencias mínimas ("al menos"): más seguido si algo cambia.' },
      { nombre: 'Estatina en prevención primaria según la USPSTF 2022', componentes: 'Edad, factores de riesgo (dislipidemia, diabetes, hipertensión o tabaquismo) y riesgo a 10 años con las ecuaciones de cohortes agrupadas.', formula: 'De 40 a 75 años con 1 o más factores y riesgo de 10% o más: prescribir (B). Con 7.5 a menos de 10%: ofrecer de forma selectiva (C). 76 años o más: evidencia insuficiente (I).', interpretacion: 'No aplica con cLDL de más de 190 mg/dL ni en la hipercolesterolemia familiar. Los umbrales se definieron con las ecuaciones de cohortes agrupadas, no con PREVENT.' },
      { nombre: 'Potenciadores de riesgo del síndrome CKM', componentes: 'Antecedentes personales, determinantes sociales, inflamación, antecedentes familiares y grupo demográfico.', formula: 'Enfermedad inflamatoria o autoinmune crónica, apnea del sueño, depresión o ansiedad, factores del sexo (menopausia antes de los 40, resultados adversos del embarazo, ovario poliquístico, disfunción eréctil), determinantes sociales adversos, PCR ultrasensible de 2.0 mg/L o más, antecedente familiar de diabetes o de falla renal, y ascendencia del sur de Asia, indígena americana o de las islas del Pacífico.', interpretacion: 'Es razonable usarlos para decidir si se intensifica la prevención (clase 2a).' },
      { nombre: 'Riesgo de la enfermedad renal crónica (KDIGO)', componentes: 'Categoría de filtrado (G1 a G5) y de albuminuria (A1 menos de 30 mg/g, A2 de 30 a menos de 300, A3 de 300 o más).', formula: 'Riesgo moderado a alto (estadio 2): G1-G2 con A2-A3, G3a con A1-A2, G3b con A1. Riesgo muy alto (estadio 3): G3a con A3, G3b con A2-A3, y G4-G5. Falla renal (estadio 4b si hay enfermedad cardiovascular): filtrado de menos de 15 o diálisis crónica.', interpretacion: 'La enfermedad renal de riesgo muy alto equivale a enfermedad cardiovascular subclínica.' },
      { nombre: 'FIB-4 en el hígado graso metabólico', componentes: 'FIB-4 = (edad × AST) / (plaquetas × raíz cuadrada de ALT).', formula: 'De 35 a 64 años: menos de 1.3, vigilancia habitual; de 1.3 a 2.67, elastografía (VCTE) o ELF; más de 2.67, hepatología. Desde los 65: el corte bajo sube a 2.0. Menores de 35: no aplica.', interpretacion: 'No se usa en el paciente con enfermedad aguda. La calculadora del FIB-4 está en el tema de Cirrosis.' },
      { nombre: 'Respuesta a la pérdida de peso', componentes: 'Peso inicial, peso actual, meses de tratamiento y si recibe un fármaco basado en GLP-1.', formula: 'Meta: perder al menos 5 a 10% del peso inicial. Con un fármaco basado en GLP-1, revisar a los 3 a 6 meses: menos de 5% es respuesta insuficiente.', interpretacion: 'La respuesta insuficiente se corrige subiendo la dosis, cambiando a otro fármaco con beneficio similar o derivando a un especialista en peso.' }
    ]
  },
  complicaciones: [
    /* ======================= Estimar el riesgo ======================= */
    {
      nombre: 'Estimación del riesgo con PREVENT', color: '#7a3b2e',
      definicion: 'Las ecuaciones PREVENT estiman el riesgo a 10 años de enfermedad cardiovascular total (PREVENT-CVD) y de sus dos componentes: la aterosclerótica (PREVENT-ASCVD) y la insuficiencia cardiaca (PREVENT-HF). Se calcula en todo adulto de 30 a 79 años sin enfermedad cardiovascular.',
      fisiopatologia: 'El beneficio absoluto de un tratamiento es proporcional al riesgo de partida: tratar según el riesgo evita más eventos por paciente tratado que tratar según la cifra de un factor. Además de los factores clásicos, la ecuación base incluye el índice de masa corporal y el filtrado glomerular estimado; los modelos ampliados añaden el cociente albúmina/creatinina, la HbA1c y un índice de privación social.',
      epidemiologia: 'A 10 años: de 30 a 79 años sin enfermedad coronaria, ictus ni insuficiencia cardiaca (clase 1). A 30 años: de 30 a 59 años, como complemento (clase 2a), porque muchos jóvenes tienen un riesgo a 10 años bajo y uno a 30 años alto. Se validó en más de 3 millones de adultos de EUA.',
      clinica: 'No se usa en el estadio 4, con la enfermedad cardiovascular ya presente. Como cualquier modelo, puede ser inexacta en grupos poco representados o con potenciadores de riesgo. La USPSTF 2022 usaba otra herramienta, las ecuaciones de cohortes agrupadas (PCE), que estiman infarto, muerte coronaria e ictus isquémico; PREVENT-CVD suma la insuficiencia cardiaca. Cada umbral se aplica con la herramienta con la que se definió.',
      criterios_dx: 'Se calcula con la calculadora oficial de la AHA (PREVENT Online Calculator). En el síndrome CKM la ecuación principal es PREVENT-CVD, porque en él sube el riesgo de los dos desenlaces. Un PREVENT-CVD a 10 años de 20% o más equivale a enfermedad subclínica y define el estadio 3.',
      laboratorio: 'La ecuación base pide, además de los factores clásicos, el filtrado glomerular estimado; los modelos ampliados usan el cociente albúmina/creatinina en orina y la HbA1c. El calendario de la guía ya los incluye: filtrado en todos los estadios, cociente desde el estadio 2.',
      tx_farmacologico: 'PREVENT-ASCVD de 5% o más: iniciar hipolipemiante; de 3 a menos de 5%, considerarlo tras valorar potenciadores, riesgo a 30 años o calcio coronario; a 30 años de 10% o más, considerarlo. PREVENT-CVD de 7.5% o más: fármaco en la hipertensión estadio 1 y, en la diabetes tipo 2, iSGLT2 o fármaco basado en GLP-1. PREVENT-HF de 5% o más: buscar pre-insuficiencia cardiaca con biomarcadores.',
      seguimiento_ambulatorio: 'Las mediciones periódicas del calendario (cada 5 años en el estadio 0, cada 2 a 3 en el 1, cada año desde el 2) son las que permiten volver a cuantificar el riesgo.',
      pronostico: 'Calcularlo en quien ya tuvo un infarto, un ictus o insuficiencia cardiaca. Quedarse con el riesgo a 10 años en un adulto joven con varios factores. Aplicar el umbral de 7.5% o 10% de la USPSTF a una cifra de PREVENT. Tratar la cifra de un factor aislado sin estimar el riesgo global.',
      algoritmo: [
        '¿Tiene 30 a 79 años y ninguna enfermedad cardiovascular? Calcular PREVENT a 10 años.',
        '¿Tiene 30 a 59 años? Añadir el riesgo a 30 años.',
        'Leer los tres componentes: CVD, ASCVD y HF, cada uno con su umbral.',
        'Si la decisión no está clara, afinar con potenciadores o calcio coronario.'
      ]
    },
    {
      nombre: 'Potenciadores de riesgo', color: '#8c5a2e',
      definicion: 'Son factores que no entran en la ecuación pero señalan a quien tiene más probabilidad de avanzar de estadio y de tener un evento o de perder función renal. Es razonable usarlos para decidir si se intensifica la prevención en adultos de 30 a 79 años sin enfermedad cardiovascular (clase 2a).',
      fisiopatologia: 'La progresión entre estadios es muy heterogénea. Muchos potenciadores coinciden con los de la guía de dislipidemia, pero no todos, porque aquí el desenlace es avanzar en el síndrome CKM y no solo la enfermedad aterosclerótica.',
      factores_riesgo: [
        'Enfermedad inflamatoria o autoinmune crónica: artritis reumatoide, lupus, VIH.',
        'Trastornos del sueño, como la apnea obstructiva.',
        'Mala salud psicológica: depresión, ansiedad.',
        'Factores del sexo: menopausia antes de los 40, resultados adversos del embarazo, síndrome de ovario poliquístico, disfunción eréctil.',
        'Nivel socioeconómico bajo y determinantes sociales adversos.',
        'PCR ultrasensible de 2.0 mg/L o más, si se midió.',
        'Antecedente familiar de diabetes o de falla renal.',
        'Ascendencia del sur de Asia, indígena americana o de las islas del Pacífico.'
      ],
      clinica: 'Los determinantes sociales se buscan con una herramienta validada en todo adulto con síndrome CKM o en riesgo (clase 1), y quien los tiene adversos se vincula con recursos comunitarios. Mitigar su impacto es prioridad del cuidado (clase 1).',
      criterios_dx: 'Están en la tabla 9 de la guía: antecedentes personales, determinantes sociales, inflamación, antecedentes familiares y grupo demográfico. Se integran con el estadio y con la cifra de PREVENT; no la sustituyen.',
      laboratorio: 'Solo uno es de laboratorio: la PCR ultrasensible de 2.0 mg/L o más. La guía la toma en cuenta si se midió; no pide medirla a todos.',
      tx_farmacologico: 'No tienen tratamiento propio: inclinan la decisión. Con PREVENT-ASCVD de 3 a 4.9%, el hipolipemiante puede considerarse como parte de una conversación de riesgo que incorpore los potenciadores.',
      pronostico: 'Ignorar el lupus, el VIH o una preeclampsia previa porque no entran en la ecuación. Pedir PCR ultrasensible a todos. Usar un potenciador como si fuera una indicación por sí solo.',
      algoritmo: [
        'Primero el estadio y la cifra de PREVENT.',
        'Buscar los potenciadores de la tabla 9 en la historia.',
        'Si el riesgo está en zona de duda, un potenciador inclina hacia intensificar.',
        'Buscar los determinantes sociales con una herramienta validada.'
      ]
    },
    {
      nombre: 'Calcio coronario', color: '#5c3a5a',
      definicion: 'La puntuación de calcio coronario (CAC, en unidades Agatston) mide la carga total de placa aterosclerótica. Sirve para reclasificar el riesgo cuando la decisión de tratar no está clara.',
      fisiopatologia: 'El riesgo crece de forma logarítmica con el CAC y no tiene meseta: con 1000 o más es mayor que con 400 a 999. En el ensayo CorCal, guiar la prevención con CAC reclasificó más y, al año, mejoró la adherencia a la estatina y bajó más el cLDL, con costos similares o menores.',
      epidemiologia: 'PREVENT-ASCVD de 5 a menos de 10% (riesgo intermedio), o de 3 a menos de 5% (limítrofe) en adultos seleccionados, cuando la decisión sobre la terapia preventiva sigue siendo incierta (clase 2a).',
      clinica: 'Un CAC de cero se asocia a bajo riesgo a corto y mediano plazo en la población general, pero puede servir menos en el síndrome CKM, sobre todo en el adulto joven con varios factores, cuyo riesgo a largo plazo es alto. En la enfermedad renal en diálisis o con trasplante, la interpretación se individualiza.',
      criterios_dx: 'CAC de 100 o más unidades Agatston, o calcificación moderada a grave descrita de forma incidental, es aterosclerosis coronaria subclínica y define el estadio 3. También cumplen criterio la aterosclerosis vista en coronariografía o angio-TC y el índice tobillo-brazo bajo sin claudicación.',
      tx_farmacologico: 'CAC clínicamente significativo (más de 100, o moderado a grave en la valoración cualitativa): iniciar o intensificar las terapias preventivas del síndrome CKM (clase 2a). Meta de cLDL menor de 70 mg/dL con CAC de 100 a 999 o moderado a grave; menor de 55 mg/dL con CAC de 1000 o más.',
      pronostico: 'Pedirlo a quien ya tiene indicación clara de tratar, o a quien tiene riesgo bajo sin ninguna duda que resolver. Tranquilizarse con un CAC de cero en un joven con muchos factores.',
      algoritmo: [
        '¿PREVENT-ASCVD de 3 a menos de 10% y la decisión es incierta? Considerar CAC.',
        'CAC de 100 o más: estadio 3, intensificar la prevención.',
        'Meta de cLDL según el CAC: menos de 70; con 1000 o más, menos de 55.',
        'CAC de cero en un joven con muchos factores: no detiene el control.'
      ]
    },
    {
      nombre: 'Pre-insuficiencia cardiaca', color: '#2c5f7c',
      definicion: 'Enfermedad miocárdica subclínica (alteración estructural o funcional, presiones de llenado elevadas o biomarcadores cardiacos elevados) sin síntomas ni signos de insuficiencia cardiaca. Equivale al estadio B de las guías de insuficiencia cardiaca y define el estadio 3 del síndrome CKM.',
      fisiopatologia: 'El biomarcador elevado y la alteración en el ecocardiograma predicen insuficiencia cardiaca cada uno por su lado, y juntos señalan el mayor riesgo. En el ensayo STOP-HF, en mayores de 40 años con al menos un factor de riesgo, medir BNP y hacer ecocardiograma y atención coordinada con BNP de 50 pg/mL o más se asoció a cerca de 45% menos probabilidad de disfunción ventricular o insuficiencia cardiaca.',
      epidemiologia: 'Se busca en el adulto con PREVENT-HF a 10 años de 5% o más (clase 2a), con biomarcadores cardiacos y, según el resultado, imagen. Buscarla solo por edad y factores rinde menos que guiarse por PREVENT-HF.',
      criterios_dx: 'Biomarcadores: NT-proBNP de 125 pg/mL o más; troponina T ultrasensible de 14 ng/L o más en la mujer y de 22 o más en el hombre; troponina I ultrasensible de 10 ng/L o más en la mujer y de 12 o más en el hombre. O parámetros ecocardiográficos de daño estructural o de presiones de llenado altas.',
      laboratorio: 'NT-proBNP (125 pg/mL o más), BNP (35 pg/mL o más) o troponina ultrasensible por encima del corte de cada sexo, en ausencia de otra causa que la explique.',
      complementarios: 'Ecocardiograma: volumen auricular izquierdo indexado de 29 mL/m² o más; masa ventricular indexada de más de 116 g/m² en el hombre y de más de 95 en la mujer; grosor parietal relativo de más de 0.42 o pared de 12 mm o más; fracción de eyección de menos de 50%; strain longitudinal global de menos de 16%; e\' septal de menos de 7 cm/s; velocidad de insuficiencia tricuspídea de más de 2.8 m/s; presión sistólica pulmonar estimada de más de 35 mm Hg; E/e\' promedio de 15 o más.',
      dx_diferencial: 'Que el biomarcador no se explique por otra causa: síndrome coronario agudo, enfermedad renal crónica, embolia pulmonar o miopericarditis. Los cortes de péptidos natriuréticos son menos específicos en el anciano, en la fibrilación auricular y en la enfermedad renal.',
      tx_medico: 'Intervención intensiva sobre el estilo de vida y control intensivo de los factores de riesgo (clase 1).',
      tx_farmacologico: 'Con diabetes tipo 2 o enfermedad renal crónica: iSGLT2 como primera línea para prevenir la insuficiencia cardiaca (clase 1). Con diabetes, enfermedad renal y cociente albúmina/creatinina de 100 mg/g o más, es razonable añadir un fármaco basado en GLP-1 con beneficio demostrado (2a). Con diabetes, enfermedad renal y cociente de 30 o más, es razonable añadir un antagonista mineralocorticoide no esteroideo (2a).',
      pronostico: 'Pedir NT-proBNP sin pensar en la enfermedad renal o la fibrilación auricular que lo elevan. Dejar sin iSGLT2 al diabético con pre-insuficiencia cardiaca. Esperar a los síntomas para actuar.',
      algoritmo: [
        '¿PREVENT-HF de 5% o más? Medir NT-proBNP o troponina ultrasensible.',
        'Biomarcador elevado sin otra causa: ecocardiograma.',
        'Pre-insuficiencia cardiaca: estadio 3, estilo de vida y control intensivos.',
        'Con diabetes o enfermedad renal: iSGLT2 de primera línea.'
      ]
    },
    /* ======================= Cada factor ======================= */
    {
      nombre: 'Exceso de peso y adiposidad', color: '#8a6a1f',
      definicion: 'El estadio 1 del síndrome CKM: sobrepeso u obesidad, obesidad abdominal o tejido adiposo disfuncional (incluye la prediabetes), sin otros factores metabólicos ni enfermedad renal. La meta es evitar que aparezcan los demás factores.',
      fisiopatologia: 'La aparición de factores metabólicos desde la juventud hasta la edad media se debe sobre todo al aumento de peso con la edad. De quienes tienen obesidad "metabólicamente sana", entre 30 y 45% desarrollan síndrome metabólico o diabetes en 4 a 5 años, y el exceso de peso aumenta el riesgo cardiovascular aun sin otros factores, sobre todo el de insuficiencia cardiaca.',
      epidemiologia: 'Medir índice de masa corporal y perímetro de cintura al menos una vez al año en todo adulto con síndrome CKM o en riesgo (clase 1). Con ambos elevados, la pérdida de peso es prioritaria.',
      clinica: 'Apnea del sueño: en el adulto con síndrome CKM y obesidad es razonable buscar sus síntomas cada año con una herramienta validada (2a). La cintura se prefiere sobre otras medidas de composición corporal por accesible.',
      criterios_dx: 'Sobrepeso con índice de masa corporal de 25 o más (23 o más en ascendencia asiática); obesidad con 30 o más. Obesidad abdominal con cintura de 88 cm o más en la mujer y 102 o más en el hombre (80 y 90 en ascendencia asiática).',
      tx_medico: 'Primera línea: estilo de vida para perder al menos 5 a 10% del peso (clase 1), con consejo al menos una vez al año y sin juicios (clase 1). Déficit de 500 a 750 kcal al día, 150 minutos o más por semana de actividad aeróbica moderada a vigorosa y 14 meses o más de terapia conductual con automonitoreo. Las dietas DASH, mediterránea, pescetariana y vegetariana tienen el mayor beneficio cardiometabólico; la cetogénica baja peso pero causa hipercolesterolemia grave.',
      tx_farmacologico: 'En el estadio 1 con índice de 27 o más sin otros factores: añadir un fármaco basado en GLP-1 con beneficio demostrado al programa estructurado puede ser beneficioso (2a); otros fármacos contra la obesidad pueden ser razonables (2b). Pérdida media corregida por placebo en los ensayos: tirzepatida 15 mg, 15%; semaglutida 2.4 mg, 12%; fentermina/topiramato, 8%; liraglutida 3 mg, 5%; naltrexona/bupropión, 4%; orlistat, 3%.',
      tx_intervencionista: 'Cirugía metabólica y bariátrica en los estadios 1 a 3 con obesidad sin respuesta suficiente al estilo de vida, con o sin fármacos (2a).',
      seguimiento_ambulatorio: 'Con un fármaco basado en GLP-1, revisar la respuesta en 3 a 6 meses: perder menos de 5% es respuesta insuficiente, y se corrige subiendo la dosis, cambiando a otro fármaco con beneficio similar o derivando a un especialista en peso (clase 1). Quien ya perdió peso entra a un programa de mantenimiento que insista en la actividad física (clase 1).',
      pronostico: 'Medir solo el índice de masa corporal y no la cintura. Esperar a que aparezca la diabetes para actuar. Dejar indefinidamente un fármaco con el que el paciente perdió menos de 5% a los 6 meses.',
      algoritmo: [
        'Índice de masa corporal y cintura cada año.',
        'Meta: perder al menos 5 a 10% del peso, con estilo de vida primero.',
        'Fármaco o cirugía según el estadio y la respuesta.',
        'Con GLP-1, revisar a los 3 a 6 meses: menos de 5% es respuesta insuficiente.'
      ]
    },
    {
      nombre: 'Prediabetes y diabetes tipo 2', color: '#3f6b52',
      definicion: 'La prediabetes es glucosa elevada que da riesgo de diabetes tipo 2; en el síndrome CKM cuenta como tejido adiposo disfuncional (estadio 1) aun con peso normal. La diabetes tipo 2 lleva al estadio 2.',
      fisiopatologia: 'Resistencia a la acción de la insulina y deterioro progresivo de su secreción. El riesgo de pasar de prediabetes a diabetes es muy alto, y la aparición temprana de los factores metabólicos se asocia a más enfermedad cardiovascular y mortalidad.',
      epidemiologia: 'Glucemia al menos cada 5 años en el estadio 0, cada 2 a 3 en el 1 y cada año desde el 2. La diabetes gestacional previa pide vigilancia más estrecha.',
      clinica: 'En la diabetes gestacional, curva de tolerancia a la glucosa a las 4 a 12 semanas del parto (ver la ficha de Embarazo y posparto). En el adulto de 40 años o más, la diabetes tipo 2 apoya por sí misma el uso de estatina.',
      criterios_dx: 'Prediabetes: glucosa en ayunas de 100 a 125 mg/dL, glucosa a las 2 horas de 140 a 199 mg/dL en la curva con 75 g, o HbA1c de 5.7 a 6.4%. Diabetes tipo 2: glucosa en ayunas de 126 mg/dL o más, o HbA1c de 6.5% o más.',
      laboratorio: 'HbA1c, que refleja el control de los 2 a 3 meses previos. Tras iniciar un hipoglucemiante cardioprotector (iSGLT2 o GLP-1), cada 3 a 6 meses, y más seguido si no está en meta (clase 1).',
      tx_medico: 'Estilo de vida con cambio conductual, dieta saludable y actividad física para lograr y mantener un peso saludable (clase 1). Intervención multifactorial intensiva sobre glucosa, presión, lípidos y albuminuria (clase 1). En la prediabetes, prioridad al estilo de vida sea cual sea el índice de masa corporal.',
      tx_farmacologico: 'Prediabetes con hiperglucemia persistente y progresiva pese al estilo de vida: puede considerarse metformina. Diabetes tipo 2 con PREVENT-CVD de 7.5% o más: el plan incluye un iSGLT2 o un fármaco basado en GLP-1 con beneficio demostrado (clase 1). Con la HbA1c 0.5 a 1% por encima de la meta individual, la metformina junto con ellos puede ser eficaz (2a). La combinación de iSGLT2 y GLP-1 puede considerarse con riesgo aumentado o varios factores (2b).',
      seguimiento_ambulatorio: 'HbA1c cada 3 a 6 meses tras iniciar un hipoglucemiante cardioprotector. La meta glucémica individual y el resto del tratamiento están en el tema de Diabetes mellitus.',
      pronostico: 'Esperar a la diabetes para intervenir en la prediabetes. Elegir el hipoglucemiante solo por la HbA1c sin calcular el riesgo cardiovascular. Olvidar la curva posparto tras una diabetes gestacional.',
      algoritmo: [
        'Clasificar: prediabetes (estadio 1) o diabetes tipo 2 (estadio 2).',
        'Prediabetes: estilo de vida; metformina si la glucosa sigue subiendo.',
        'Diabetes: calcular PREVENT-CVD; con 7.5% o más, iSGLT2 o GLP-1.',
        'HbA1c cada 3 a 6 meses tras el cambio.'
      ]
    },
    {
      nombre: 'Presión arterial', color: '#8c3a34',
      definicion: 'La hipertensión daña progresivamente el riñón y el sistema cardiovascular, y en el síndrome CKM la relación es de ida y vuelta: la hipertensión favorece la enfermedad renal y la enfermedad renal empeora la hipertensión.',
      epidemiologia: 'Medirla al menos una vez al año en todos los estadios, desde el 0 (clase 1).',
      criterios_dx: 'Hipertensión con sistólica de 130 mm Hg o más o diastólica de 80 o más, promedio de 2 o más lecturas cuidadosas obtenidas en 2 o más ocasiones. El tratamiento antihipertensivo también cuenta para el estadio 2.',
      laboratorio: 'Tras iniciar un IECA, un ARA II o un antagonista mineralocorticoide, es razonable volver a calcular el filtrado glomerular y medir el potasio a las 2 a 4 semanas (2a).',
      tx_medico: 'Reducir el sodio, bajar de peso, aumentar la actividad física y seguir una dieta cardiosaludable como la DASH o la mediterránea.',
      tx_farmacologico: 'Fármaco más estilo de vida con un promedio de 140/90 o más, o de 130/80 o más con enfermedad cardiovascular clínica, ictus previo, diabetes, enfermedad renal crónica o PREVENT-CVD de 7.5% o más. Meta: menos de 130/80. Primera línea: IECA o ARA II, diurético tipo tiazida y calcioantagonista dihidropiridínico de acción larga, de preferencia en combinación de una sola pastilla. Con enfermedad renal y albuminuria se prefiere el IECA o ARA II.',
      seguimiento_ambulatorio: 'Presión cada año como mínimo; filtrado y potasio a las 2 a 4 semanas de un fármaco que actúe sobre el sistema renina-angiotensina-aldosterona. Las recomendaciones específicas de presión están en el tema de Hipertensión arterial.',
      pronostico: 'Diagnosticar con una sola toma. Dejar sin fármaco la presión de 130 a 139 en un diabético o con PREVENT-CVD alto. No medir potasio tras empezar un IECA. Iniciar con monoterapia por costumbre cuando la combinación controla antes.',
      algoritmo: [
        'Confirmar con el promedio de 2 o más lecturas en 2 o más ocasiones.',
        '140/90 o más: fármaco y estilo de vida.',
        '130/80 a 139/89: fármaco si hay diabetes, enfermedad renal, enfermedad cardiovascular o PREVENT-CVD de 7.5% o más.',
        'Meta de menos de 130/80; filtrado y potasio a las 2 a 4 semanas del IECA o ARA II.'
      ]
    },
    {
      nombre: 'Colesterol LDL y estatinas', color: '#5a4f8c',
      definicion: 'Bajar el cLDL con estilo de vida y fármacos es central en la prevención primaria y secundaria, porque el síndrome CKM acelera la aterosclerosis.',
      epidemiologia: 'USPSTF 2022, con las ecuaciones de cohortes agrupadas: de 40 a 75 años con 1 o más factores (dislipidemia, diabetes, hipertensión o tabaquismo) y riesgo a 10 años de 10% o más, prescribir estatina (B); con 7.5 a menos de 10%, ofrecerla de forma selectiva según los valores del paciente (C); de 76 años o más, la evidencia es insuficiente para iniciarla (I).',
      clinica: 'La recomendación de la USPSTF no aplica con cLDL de más de 190 mg/dL ni en la hipercolesterolemia familiar: son poblaciones de riesgo muy alto que siguen otras guías (ver Dislipidemias).',
      criterios_dx: 'Guía CKM 2026, estadios 1 a 2: la diabetes tipo 2 o la enfermedad renal crónica a partir de los 40 años, o un PREVENT-ASCVD de 5 a 9.9%, apoyan la estatina; con PREVENT-ASCVD de 3 a 4.9%, puede considerarse en una conversación de riesgo que incorpore los potenciadores.',
      laboratorio: 'Con triglicéridos altos, el colesterol no-HDL o la apolipoproteína B miden mejor la carga de partículas aterogénicas que el cLDL.',
      tx_farmacologico: 'En prevención primaria, la mayoría de los ensayos usaron estatina de intensidad moderada, que parece razonable para la mayoría de las personas. Con CAC de 100 a 999, meta de cLDL menor de 70 mg/dL; con 1000 o más, menor de 55. Con enfermedad aterosclerótica (estadio 4), menos de 55 con estatina de alta intensidad, ezetimiba y, si hace falta, anticuerpos anti-PCSK9, inclisirán o ácido bempedoico.',
      seguimiento_ambulatorio: 'Lípidos cada año desde el estadio 2. Las recomendaciones específicas de cLDL están en el tema de Dislipidemias.',
      pronostico: 'Aplicar el umbral de 7.5% o 10% de la USPSTF a una cifra de PREVENT. Negar la estatina al diabético de 45 años porque su cLDL "está bien". Usar esta recomendación en quien tiene cLDL de más de 190.',
      algoritmo: [
        '¿cLDL de más de 190 o hipercolesterolemia familiar? Otra vía (Dislipidemias).',
        '¿Diabetes tipo 2 o enfermedad renal y 40 años o más? Estatina.',
        'Si no: PREVENT-ASCVD de 5% o más, iniciar; de 3 a 4.9%, decidir con potenciadores o CAC.',
        'Con CAC de 100 o más, meta de cLDL de menos de 70; con 1000 o más, menos de 55.'
      ]
    },
    {
      nombre: 'Triglicéridos altos', color: '#6b4f2a',
      definicion: 'Triglicéridos de 150 mg/dL o más en ayunas o de 175 o más sin ayuno. Son un criterio del estadio 2 y un potenciador del riesgo aterosclerótico cuando persisten.',
      fisiopatologia: 'Algunos estudios de aleatorización mendeliana sugieren una relación causal con la enfermedad aterosclerótica. Se asocian además a más enfermedad renal crónica y a un descenso más rápido del filtrado, quizá a través de la albuminuria.',
      criterios_dx: 'Hipertrigliceridemia: 150 mg/dL o más en ayunas, o 175 o más sin ayuno. Grave: 500 mg/dL o más, con más riesgo aterosclerótico y riesgo de pancreatitis.',
      laboratorio: 'Con triglicéridos altos, el colesterol no-HDL o la apolipoproteína B reflejan mejor que el cLDL la carga de partículas aterogénicas.',
      dx_diferencial: 'Causas secundarias reversibles que se buscan y se corrigen primero: estilo de vida, hipotiroidismo, hiperglucemia no controlada, albuminuria grave y fármacos.',
      tx_medico: 'Estilo de vida. En la hipertrigliceridemia grave: dieta muy baja en grasa, evitar carbohidratos refinados y alcohol, y referir a un nutriólogo.',
      tx_farmacologico: 'Estatina si el riesgo es limítrofe-intermedio o mayor. Si persisten altos con la dosis máxima tolerada de estatina, o hay otros factores de riesgo, puede considerarse icosapento de etilo para bajar el riesgo aterosclerótico. En la grave, además del tratamiento para el cLDL, un fibrato o ácidos omega-3 de prescripción para prevenir la pancreatitis.',
      pronostico: 'Empezar un fibrato sin buscar hipotiroidismo, diabetes descontrolada o un fármaco causante. Medir solo el cLDL en quien tiene triglicéridos altos.',
      algoritmo: [
        '150 o más en ayunas (175 sin ayuno): hipertrigliceridemia.',
        'Buscar y corregir causas secundarias.',
        'Estilo de vida y estatina según el riesgo; icosapento de etilo si persisten.',
        '500 o más: dieta muy baja en grasa y fibrato u omega-3 contra la pancreatitis.'
      ]
    },
    {
      nombre: 'Riñón: filtrado y albuminuria', color: '#2e6b7a',
      definicion: 'La enfermedad renal crónica es un filtrado glomerular de menos de 60 mL/min/1.73 m² o una albuminuria de 30 mg/g o más, persistentes en al menos 2 mediciones con 3 meses de diferencia. Su riesgo se clasifica cruzando el filtrado con la albuminuria (KDIGO).',
      fisiopatologia: 'La mayor parte de la enfermedad renal crónica se debe a la diabetes tipo 2 y a la hipertensión, y la mayoría de quienes la tienen no lo saben. La albuminuria es más frecuente con esos factores o con el filtrado bajo, y sube el riesgo cardiovascular además del renal.',
      epidemiologia: 'Filtrado en todos los estadios; desde el estadio 2, filtrado y cociente albúmina/creatinina en orina al menos una vez al año (clase 1).',
      criterios_dx: 'Riesgo moderado a alto (estadio 2): G1-G2 con A2-A3, G3a con A1-A2, G3b con A1. Riesgo muy alto (equivale a enfermedad subclínica, estadio 3): G3a con A3, G3b con A2-A3, y G4-G5. Falla renal: filtrado de menos de 15 o necesidad crónica de reemplazo renal. A1 es menos de 30 mg/g, A2 de 30 a menos de 300, A3 de 300 o más.',
      laboratorio: 'Creatinina con filtrado estimado y cociente albúmina/creatinina en orina. Tras iniciar tratamiento protector renal, es razonable volver a medir la albuminuria a los 3 a 6 meses (2a); tras un IECA, ARA II o antagonista mineralocorticoide, filtrado y potasio a las 2 a 4 semanas (2a).',
      tx_farmacologico: 'IECA o ARA II a la dosis máxima tolerada con enfermedad renal y diabetes tipo 2, o sin diabetes con cociente de 30 mg/g o más, y filtrado de 30 o más (clase 1). iSGLT2 con enfermedad renal y diabetes, o sin diabetes con cociente de 200 o más, y filtrado de 20 o más (clase 1); sin diabetes con cociente de 30 a 199, puede considerarse (2a). Con diabetes y cociente de 30 o más pese a IECA o ARA II e iSGLT2, y filtrado de 25 o más: antagonista mineralocorticoide no esteroideo (clase 1). Con diabetes y cociente de 100 o más pese a ambos: fármaco basado en GLP-1 con beneficio renal demostrado (clase 1).',
      seguimiento_ambulatorio: 'Filtrado y albuminuria cada año desde el estadio 2; albuminuria a los 3 a 6 meses de un cambio de tratamiento.',
      pronostico: 'Pedir solo creatinina y dar por sano un riñón con filtrado normal y albuminuria. Diagnosticar enfermedad renal con una sola medición. Olvidar el potasio tras el IECA.',
      algoritmo: [
        'Filtrado y cociente albúmina/creatinina; confirmar a los 3 meses.',
        'Cruzarlos en la tabla de riesgo KDIGO: el riesgo muy alto es estadio 3.',
        'IECA o ARA II a dosis máxima tolerada, luego iSGLT2.',
        'Si la albuminuria persiste con diabetes: antagonista mineralocorticoide no esteroideo o GLP-1.'
      ]
    },
    {
      nombre: 'Hígado graso metabólico (MASLD)', color: '#6b3a73',
      definicion: 'La enfermedad hepática esteatósica asociada a disfunción metabólica (MASLD, antes hígado graso no alcohólico) es la esteatosis con factores de riesgo metabólicos como obesidad o diabetes tipo 2. Su forma grave, la esteatohepatitis (MASH), es causa principal de cirrosis, cáncer de hígado y trasplante.',
      fisiopatologia: 'Depósito ectópico de grasa, inflamación y resistencia a la insulina, el mismo núcleo del síndrome CKM. El estadio de fibrosis es lo que mejor predice la evolución, y estos pacientes tienen además mucha enfermedad cardiovascular.',
      epidemiologia: 'FIB-4 cada 1 a 2 años en el adulto con síndrome CKM y diabetes o con 2 o más factores cardiometabólicos (clase 1); cada 2 a 3 años es razonable en el estadio 1 por prediabetes (2a).',
      criterios_dx: 'FIB-4 = (edad × AST) / (plaquetas × raíz de ALT). De 35 a 64 años: menos de 1.3, vigilancia habitual; de 1.3 a 2.67, elastografía (VCTE) o ELF; más de 2.67, hepatología. Desde los 65, el corte bajo es 2.0. Antes de los 35 no aplica, y no se usa en el paciente con enfermedad aguda.',
      laboratorio: 'AST, ALT y plaquetas para el FIB-4. El ELF es un panel de sangre que se envía a un laboratorio de referencia: menos de 7.7, riesgo bajo; de 7.7 a 9.8, intermedio; más de 9.8, alto.',
      complementarios: 'Elastografía de transición controlada por vibración (VCTE): menos de 8, riesgo bajo; de 8 a 12, intermedio, derivar; más de 12, alto. Exige 3 horas de ayuno y no se recomienda con índice de masa corporal de 40 o más.',
      tx_medico: 'Actividad física y dieta para bajar de peso (clase 1); perder 10% o más mejora y puede remitir la enfermedad.',
      tx_farmacologico: 'Con diabetes tipo 2, o con esteatohepatitis y fibrosis clínicamente significativa: fármaco basado en GLP-1 con beneficio demostrado (clase 1). El resmetirom está aprobado para la esteatohepatitis con fibrosis F2 a F3. Las estatinas son seguras y eficaces en el hígado graso y se usan según las guías.',
      tx_intervencionista: 'La cirugía metabólica y bariátrica remite la enfermedad, aun en etapas avanzadas.',
      criterios_tips: 'Fibrosis clínicamente significativa (F2 o más): derivar a gastroenterología o hepatología.',
      pronostico: 'Suspender la estatina por el hígado graso. Pedir FIB-4 a un menor de 35 o en un paciente con enfermedad aguda. Usar el corte de 1.3 en un mayor de 65.',
      algoritmo: [
        'Diabetes o 2 o más factores: FIB-4 cada 1 a 2 años.',
        'FIB-4 bajo (menos de 1.3, o de 2.0 desde los 65): vigilancia.',
        'Indeterminado: elastografía o ELF; alto: hepatología.',
        'Pérdida de peso de 10% o más; GLP-1 con diabetes o fibrosis significativa.'
      ]
    },
    /* ======================= Hábitos y etapas de la vida ======================= */
    {
      nombre: 'Estilo de vida, tabaco y sueño', color: '#3f6b6b',
      definicion: 'El manejo del estilo de vida valora los hábitos de cada persona y la apoya para cambiarlos: alimentación cardiosaludable, actividad física regular, evitar todo producto que libere nicotina, sueño saludable y peso saludable. Son los elementos de estilo de vida del Life\'s Essential 8 de la AHA, más el manejo del estrés.',
      fisiopatologia: 'El estilo de vida saludable y el control del peso son los grandes frenos para avanzar de estadio. En el estadio 0 el objetivo es la prevención primordial: que los factores de riesgo nunca aparezcan.',
      epidemiologia: 'En todos los estadios. En el estadio 0 el énfasis está en evitar el exceso de tejido adiposo, porque el aumento de peso con la edad es la principal vía hacia los demás factores.',
      clinica: 'Apnea del sueño: con síndrome CKM y obesidad, buscar sus síntomas cada año con una herramienta validada (2a); si se confirma, el tratamiento incluye el control del peso, además de la CPAP y otras terapias (clase 1). Determinantes sociales: buscarlos con una herramienta validada (clase 1). Este tema no cubre el tratamiento farmacológico para dejar de fumar, que ninguna de sus fuentes trata.',
      tx_medico: 'Alimentación: DASH, mediterránea, pescetariana o vegetariana; la reducción de sodio baja la presión. Actividad: 150 minutos o más por semana de actividad aeróbica moderada a vigorosa. Tabaco: evitar todo producto que libere nicotina. Sueño: hábitos saludables. Con sobrepeso, un déficit moderado de calorías.',
      pronostico: 'Reducir el consejo a "baje de peso" sin plan ni seguimiento. Olvidar preguntar por el sueño y la nicotina en cada consulta. Recomendar una dieta cetogénica para bajar de peso a quien tiene el colesterol alto.',
      algoritmo: [
        'Preguntar por alimentación, actividad, nicotina y sueño.',
        'Buscar apnea del sueño si hay obesidad.',
        'Buscar determinantes sociales con una herramienta validada.',
        'Pactar un cambio concreto y revisarlo en la siguiente consulta.'
      ]
    },
    {
      nombre: 'Embarazo y posparto', color: '#8c3a5a',
      definicion: 'Los resultados adversos del embarazo comparten factores con el síndrome CKM y anuncian más riesgo después: diabetes gestacional, trastornos hipertensivos del embarazo, feto pequeño para la edad gestacional, bajo peso al nacer, desprendimiento de placenta y parto pretérmino.',
      fisiopatologia: 'Las adaptaciones vasculares y metabólicas del embarazo, cuando se desregulan (resistencia a la insulina excesiva, depósito de grasa, hipercoagulabilidad, remodelado cardiaco), producen los resultados adversos. Después del embarazo aumentan el riesgo de hipertensión, diabetes, dislipidemia y enfermedad cardiovascular.',
      epidemiologia: 'Toda mujer con síndrome CKM que planea un embarazo, y toda mujer que tuvo un resultado adverso o una diabetes gestacional.',
      clinica: 'Antes del embarazo, con síndrome CKM: optimizar peso, función renal, glucemia y presión con estilo de vida y fármacos apropiados (clase 1). En los estadios 2 a 4, atención por un equipo interdisciplinario (clase 1).',
      criterios_dx: 'Los resultados adversos del embarazo son potenciadores de riesgo del síndrome CKM, igual que la menopausia antes de los 40 y el síndrome de ovario poliquístico.',
      laboratorio: 'Diabetes gestacional: curva de tolerancia a la glucosa a las 4 a 12 semanas del parto, para buscar prediabetes o diabetes (clase 1). Tras cualquier resultado adverso: presión, lípidos, glucemia, función renal, índice de masa corporal y cintura al menos una vez en el primer año posparto (clase 1).',
      tx_farmacologico: 'Diabetes que planea un embarazo: optimizar la glucosa con estilo de vida y fármacos, con meta de HbA1c menor de 6.5% (clase 1). Prediabetes posparto tras una diabetes gestacional: estilo de vida o metformina para reducir el riesgo de diabetes tipo 2 (clase 1).',
      seguimiento_ambulatorio: 'Pasar del control posparto a la atención primaria continua, para seguir los factores de riesgo (clase 1). Consejo sobre el riesgo aumentado de diabetes tras una diabetes gestacional (clase 1).',
      pronostico: 'No preguntar por los embarazos en la historia cardiovascular de una mujer. Dar de alta a la puérpera con diabetes gestacional sin curva posparto. Perder a la paciente entre el obstetra y el médico de primer contacto.',
      algoritmo: [
        'Preguntar por diabetes gestacional, preeclampsia y parto pretérmino.',
        'Diabetes gestacional: curva a las 4 a 12 semanas del parto.',
        'Resultado adverso: factores de riesgo en el primer año y paso a atención primaria.',
        'Planea embarazo con diabetes: HbA1c menor de 6.5%.'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El orden de la consulta de prevención, cuándo intensificar, cuándo derivar y qué recalcular tras un cambio de tratamiento.',
    parametros: [
      'Paso 1: medir índice de masa corporal, cintura y presión (cada año).',
      'Paso 2: pedir lípidos, glucemia, filtrado y, desde el estadio 2, albuminuria, con la frecuencia del estadio.',
      'Paso 3: asignar el estadio del síndrome CKM.',
      'Paso 4: calcular PREVENT de 30 a 79 años sin enfermedad cardiovascular, y afinar con potenciadores, calcio coronario o biomarcadores si hay duda.',
      'Paso 5: tratar cada factor con el umbral que marca el riesgo.'
    ],
    criterios_uci_general: 'Estadio 3: calcio coronario de 100 o más, pre-insuficiencia cardiaca, enfermedad renal de riesgo muy alto o PREVENT-CVD de 20% o más. En todos, iniciar o intensificar las terapias preventivas.',
    criterios_tips_general: 'Estadios 2 a 4 con 2 o más de diabetes, enfermedad renal y enfermedad cardiovascular: equipo interdisciplinario con una persona que coordine el cuidado (clase 1). FIB-4 indeterminado o alto: elastografía o hepatología. Respuesta insuficiente a un fármaco basado en GLP-1: especialista en peso.',
    criterios_trasplante_general: 'Filtrado y potasio a las 2 a 4 semanas de un IECA, ARA II o antagonista mineralocorticoide; albuminuria a los 3 a 6 meses de un tratamiento protector renal; HbA1c cada 3 a 6 meses tras un hipoglucemiante cardioprotector; peso a los 3 a 6 meses de un fármaco basado en GLP-1.',
    prevencion: 'En el estadio 0, prevención primordial: que los factores no aparezcan, con énfasis en evitar el aumento de peso con la edad. Lípidos, glucemia y filtrado al menos cada 5 años, presión y medidas corporales cada año.'
  }
};

/* ---------------- Citas ---------------- */
// Por campo y 1-based. [1] es la guía CKM 2026 (página del PDF = página electrónica); [2] la
// USPSTF 2022. Junto a cada ficha, el pasaje que sostiene los campos de la regla mínima.
export const compCites = {
  // [1] p. 18 (rec. 4.1.1: "In adults 30 to 79 y of age without CVD ... calculation of 10-y risk of
  // CVD (and its components of ASCVD and HF) with the PREVENT equations is recommended"; rec. 4.1.2,
  // 30 a 59 años, 2a; "the expected absolute risk reduction for any given therapy is directly
  // proportional to an individual's baseline predicted risk"; "PREVENT-CVD as the primary
  // equation"), p. 19 ("newly include predictors relevant to CKM syndrome (BMI and eGFR), with
  // add-on models incorporating UACR, HbA1c, and the social deprivation index"; "3 330 085 US
  // adults"; "the potential for inaccuracies remains"; tabla 8), p. 20 ("PREVENT is not indicated
  // for those in CKM stage 4"). [2] p. 2 ("The ACC/AHA Pooled Cohort Equations may be used";
  // "myocardial infarction and death from coronary heart disease; ischemic stroke and
  // stroke-related death").
  'Estimación del riesgo con PREVENT': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1, 2], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1, 2] },
  // [1] p. 19 (rec. 4.2, 2a: "it is reasonable to use risk enhancers for CKM syndrome progression
  // to guide decisions about intensification"), p. 21 (tabla 9; "Elevated high-sensitivity
  // C-reactive protein (≥2.0 mg/L if measured)"; "there are differences based on the goal of
  // recognizing individuals at increased risk of advancing along CKM stages"), p. 16 (rec. 3.2:
  // "routine screening with a tool ... validated for assessing SDOH is recommended"), p. 22
  // ("mitigating the clinical impact of adverse SDOH should be prioritized", 1 C-EO), p. 63-64
  // ("In those with borderline predicted ASCVD risk (PREVENT ASCVD, 3% to 4.9%), lipid-lowering
  // therapy can be considered as part of a risk discussion that incorporates ASCVD risk enhancers").
  'Potenciadores de riesgo': { definicion: [1], fisiopatologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 10 (rec. 3.1.2, 2a: "PREVENT-ASCVD 5% to <10% or select adults at borderline risk for
  // ASCVD (PREVENT-ASCVD 3% to <5%) for whom decisions about preventive therapies remains
  // uncertain ... CAC can be beneficial"), p. 12 (tabla 4: "CAC with Agatston score ≥100 (moderate
  // to severe incidental CAC, subclinical coronary atherosclerosis by coronary
  // catheterization/CT angiography, or low ankle-brachial index without claudication symptoms also
  // meet criteria)"), p. 13 (logarítmico, ≥1000 frente a 400-999; CorCal), p. 44 (rec. 5.6.1, 2a:
  // "clinically significant CAC (CAC score >100 or moderate to severe CAC on qualitative
  // assessment), initiation or intensification of preventive therapies"; "Although zero CAC is
  // associated with a low risk ... its utility may be limited in CKM syndrome patients"; diálisis o
  // trasplante "interpretation needs to be individualized"), p. 64 ("CAC scores of 100 to 999 ...
  // LDL-C goal of <70 mg/dL"; "CAC score of ≥1000 AU, ... <55 mg/dL").
  'Calcio coronario': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 7 (definición de pre-HF), p. 10 (rec. 3.1.3, 2a: "PREVENT-HF ≥5%, evaluation for pre-HF
  // using cardiac biomarkers"), p. 12 (tabla 4: "NT-proBNP ≥125 pg/mL, hs-cTnT ≥14 ng/L for women
  // and ≥22 ng/L for men, hs-cTnI ≥10 ng/L for women, and ≥12 ng/L for men ... with a combination
  // of the 2 indicating highest HF risk"), p. 13 (STOP-HF: "BNP ≥50 pg/mL, was associated with an
  // approximately 45% lower odds"; "lower yield than a strategy guided by ... PREVENT-HF"), p. 44
  // (recs. de pre-HF: SGLT2i "first-line therapy for the prevention of HF", clase 1; GLP-1 con UACR
  // ≥100, 2a; nsMRA con UACR ≥30, 2a), p. 45 (tabla 16 y sus notas: "in the absence of a competing
  // diagnosis ... acute coronary syndrome, CKD, pulmonary embolus, or myopericarditis"; "lower
  // specificity, especially in older patients or in patients with AF or CKD").
  'Pre-insuficiencia cardiaca': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 7 (obesidad: "BMI of ≥30"; abdominal "≥88 cm among women or ≥102 cm among men"), p. 12
  // (tabla 4: "BMI ≥25 kg/m2 (or ≥23 kg/m2 if Asian ancestry), waist circumference ≥88/102 cm ...
  // (or if Asian ancestry ≥80/90 cm)"), p. 14 (rec. 3.1.1.1: "measure BMI and waist circumference at
  // least annually"), p. 15 ("approximately 30% to 45% develop metabolic syndrome or diabetes"),
  // p. 25 ("primarily related to weight gain with aging"), p. 26 (rec. 5.4.1.1: "lifestyle
  // modification is recommended as the first-line strategy to facilitate weight loss of at least 5%
  // to 10%"; nonjudgmental), p. 28 (consejo anual; "calorie deficit of 500 to 750 kcal/day, ≥150
  // minutes per week ... ≥14 months of behavioral therapy"), p. 29 (DASH, mediterránea; "ketogenic
  // diets ... cause severe hypercholesterolemia"), p. 30 (rec. 5.4.3: GLP-1 "BMI ≥27 kg/m2", 2a; no
  // GLP-1, 2b), p. 31 (tabla 13; rec. 5.4.4: MBS, 2a), p. 66 (rec. OSA 2a), p. 69 (rec. 8.1:
  // "hyporesponsiveness ... within 3 to 6 mo ... (<5%)").
  'Exceso de peso y adiposidad': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 7 (definiciones de T2D y de prediabetes: "fasting plasma glucose of 100 to 125 mg/dL,
  // impaired glucose tolerance (2-hour glucose, 140-199 mg/dL) ... or ... HbA1c of 5.7% to 6.4%"),
  // p. 12 (tabla 4: "T2D (fasting blood glucose ≥126 mg/dL or HbA1c ≥6.5%)"), p. 14-16 (calendario;
  // "HbA1c as a measure of glycemic control over the preceding 2 to 3 months"; GDM "intensified
  // surveillance"), p. 26 ("Individuals with prediabetes, regardless of BMI, should be prioritized
  // for lifestyle modification"; "pharmacotherapy (eg, metformin) can be considered to prevent
  // progression to diabetes"), p. 33 (OGTT posparto), p. 34 (recs. de T2D 1 a 7: "10-y PREVENT-CVD
  // ≥7.5%), the treatment plan should include an SGLT2i or a GLP-1–based therapy", 1 A; metformina
  // "0.5% to 1% above", 2a; combinación, 2b), p. 63 ("the presence of T2D or CKD in adults ≥40
  // years ... support the use of statins"), p. 69 (rec. 8.2: "every 3 to 6 mo", 1 A).
  'Prediabetes y diabetes tipo 2': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 7 ("Hypertension: Defined as an elevated systolic BP ≥130 mm Hg or diastolic BP ≥80 mm Hg
  // based on an average of ≥2 careful readings obtained on ≥2 occasions"), p. 12 (tabla 4: "or use
  // of antihypertensive medications"), p. 14 (BP "at least annually"), p. 38 (5.5.3: "Current
  // guidelines support lifestyle modification plus antihypertensive pharmacotherapy for adults with
  // average BP ≥140/90 mm Hg, or with average BP ≥130/80 mm Hg and clinical CVD, prior stroke,
  // diabetes, CKD, or a 10-year PREVENT-CVD score ≥7.5%. The overarching therapeutic goal for BP
  // treatment is <130/80 mm Hg"; primera línea y "single-pill combination therapy ... preferred";
  // "RASi ... preferred in patients with CKD and albuminuria"), p. 70 (rec. 8.4: "recalculate eGFR
  // and measure potassium after 2 to 4 wk", 2a).
  'Presión arterial': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [2] p. 1 (recomendación B, C e I), p. 2 ("do not apply to adults with a low-density lipoprotein
  // cholesterol (LDL-C) level greater than 190 mg/dL (4.92 mmol/L) or known familial
  // hypercholesterolemia"; PCE), p. 3 ("use of moderate-intensity statin therapy seems reasonable
  // for the primary prevention of CVD in most persons"). [1] p. 63-64 (7.1: "In stage 1 to 2 CKM
  // syndrome, the presence of T2D or CKD in adults ≥40 years or of intermediate predicted ... ASCVD
  // risk (PREVENT ASCVD, 5% to 9.9%) support the use of statins"; borderline 3 a 4.9%; "non–HDL-C
  // or apolipoprotein B"), p. 64 (metas por CAC; "<55 mg/dL using high-intensity statins,
  // ezetimibe, and, if needed, ... PCSK9 monoclonal antibodies, inclisiran, or bempedoic acid").
  'Colesterol LDL y estatinas': { definicion: [1], epidemiologia: [2], clinica: [2], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [2, 1], seguimiento_ambulatorio: [1], pronostico: [2, 1] },
  // [1] p. 38 (5.5.2: "fasting triglyceride level of ≥150 mg/dL or a nonfasting triglyceride level
  // of ≥175 mg/dL"; Mendelian; CKD; causas secundarias "poor lifestyle, hypothyroidism,
  // uncontrolled hyperglycemia, severe albuminuria, and medications"; "lifestyle modification and
  // statin therapy in those with borderline-intermediate or higher predicted risk"; "icosapent
  // ethyl can be considered"; "Severe hypertriglyceridemia (≥500 mg/dL) ... very low-fat diet,
  // avoidance of refined carbohydrates and alcohol, referral to a dietitian, and addition of a
  // fibrate or prescription omega-3 fatty acids"), p. 63 (no-HDL o apoB).
  'Triglicéridos altos': { definicion: [1], fisiopatologia: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], pronostico: [1] },
  // [1] p. 7 (definición de CKD), p. 12 (nota § de la tabla 4: categorías KDIGO de riesgo
  // moderado-alto y muy alto, A1-A3), p. 14 (rec. 3.1.1.5, eGFR y UACR anuales desde el estadio 2),
  // p. 16 ("Most CKD is attributable to ... T2D and hypertension"; "Most individuals with CKD are
  // unaware"), p. 39 (recs. 5.5.4: RASi, 1 B-R; SGLT2i "UACR ≥200 mg/g ... eGFR ≥20", 1 A; "UACR
  // ≥30 to 199 mg/g", 2a; nsMRA "eGFR ≥25", 1 A; GLP-1 "UACR ≥100 mg/g", 1 B-R), p. 70 (recs. 8.3
  // y 8.4).
  'Riñón: filtrado y albuminuria': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  // [1] p. 64 (recs. 7.2: FIB-4 "every 1 to 2 y", 1 B-NR; prediabetes "every 2 to 3 y", 2a; estilo
  // de vida, 1; GLP-1 "with T2D or MASH with evidence of clinically significant liver fibrosis",
  // 1; "≥10% weight loss leading to improvement and remission"; resmetirom; "Statins are safe and
  // effective in patients with MASLD"; "Referral to gastroenterology or hepatology in the presence
  // of clinically significant fibrosis (≥stage 2)"), p. 65 (tablas 17 y 18: cortes de FIB-4 por
  // edad, "FIB-4 should not be used in acutely ill patients"; VCTE <8, 8-12, >12, "fast for ≥3
  // hours", "not recommended if BMI ≥40"; ELF <7.7, 7.7-9.8, >9.8).
  'Hígado graso metabólico (MASLD)': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1] },
  // [1] p. 8 ("Lifestyle Management: ... heart-healthy eating patterns, regular physical activity,
  // avoidance of all nicotine-delivery products, healthy sleep habits, and maintaining a healthy
  // weight. This includes the lifestyle elements of the American Heart Association's Life's
  // Essential 8, in addition to stress management"), p. 9 ("A healthy lifestyle and weight
  // management are major deterrents to advancing CKM syndrome stages"), p. 25 (estadio 0,
  // prevención primordial), p. 28-29 (actividad, dietas), p. 38 (sodio), p. 16 (rec. 3.2), p. 66
  // (recs. de OSA: tamizaje anual 2a; "weight management interventions where indicated, in
  // addition to CPAP", 1 B-R).
  'Estilo de vida, tabaco y sueño': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], tx_medico: [1], pronostico: [1] },
  // [1] p. 21 (tabla 9: "adverse pregnancy outcomes, polycystic ovarian syndrome"), p. 33 (recs. de
  // GDM: "oral glucose tolerance test 4 to 12 wk postpartum", 1 B-R; consejo, 1; "lifestyle
  // interventions or metformin use", 1 B-R), p. 68 (recs. 7.5: optimizar antes del embarazo, 1;
  // "target HbA1c <6.5%", 1 B-R; equipo interdisciplinario, 1; "screening for CKM risk factors (BP,
  // lipids, glycemia, CKD, BMI, and waist circumference), at least once within the first postpartum
  // year", 1; "transition from postpartum to longitudinal primary care", 1; "APOs, which include
  // GDM, hypertensive disorders of pregnancy, small-for-gestational age, low birth weight, placental
  // abruption, and a preterm birth").
  'Embarazo y posparto': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1] }
};

export const estigmas = [];
export const biopsia = null;
export const escalaRefs = {
  'Estadios del síndrome cardiovascular-renal-metabólico': [1],
  'Qué hacer con cada resultado de PREVENT': [1],
  'Qué medir y cada cuánto': [1],
  'Estatina en prevención primaria según la USPSTF 2022': [2],
  'Potenciadores de riesgo del síndrome CKM': [1],
  'Riesgo de la enfermedad renal crónica (KDIGO)': [1],
  'FIB-4 en el hígado graso metabólico': [1],
  'Respuesta a la pérdida de peso': [1]
};
export const escalaCalc = {
  'Qué hacer con cada resultado de PREVENT': 'frcv-prevent',
  'Qué medir y cada cuánto': 'frcv-calendario',
  'Estatina en prevención primaria según la USPSTF 2022': 'frcv-uspstf',
  'Respuesta a la pérdida de peso': 'frcv-peso'
};
export const diagCites = { laboratorio: [1], imagen: [1] };
export const diagnosticoIntro = 'Lo que se mide en cada consulta y lo que se pide al laboratorio depende del estadio del síndrome CKM. Las frecuencias son mínimas: más seguido si algo cambia.';
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1];

export const compGroups = [
  { title: 'Estimar el riesgo', items: [
    'Estimación del riesgo con PREVENT',
    'Potenciadores de riesgo',
    'Calcio coronario',
    'Pre-insuficiencia cardiaca'
  ] },
  { title: 'Cada factor', items: [
    'Exceso de peso y adiposidad',
    'Prediabetes y diabetes tipo 2',
    'Presión arterial',
    'Colesterol LDL y estatinas',
    'Triglicéridos altos',
    'Riñón: filtrado y albuminuria',
    'Hígado graso metabólico (MASLD)'
  ] },
  { title: 'Hábitos y etapas de la vida', items: [
    'Estilo de vida, tabaco y sueño',
    'Embarazo y posparto'
  ] }
];
export const complicacionesIntro = 'Las 4 primeras fichas son las herramientas para estimar el riesgo; las 7 siguientes, cada factor con su definición, su umbral y su tratamiento; las 2 últimas, los hábitos y el embarazo. El detalle de cada enfermedad está en su propio tema.';
export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué se mide' },
  { id: 'clasificacion', label: 'Reglas y calculadoras' },
  { id: 'complicaciones', label: 'Riesgo y factores' },
  { id: 'seguimiento', label: 'En cada consulta' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'Qué es y por qué importa',
  fisiopatologia: 'Por qué sube el riesgo',
  epidemiologia: 'A quién y cada cuánto',
  factores_riesgo: 'Cuáles son',
  clinica: 'Situaciones especiales',
  criterios_dx: 'Cómo se define',
  laboratorio: 'Laboratorio que cambia la decisión',
  complementarios: 'Otras pruebas',
  dx_diferencial: 'Qué descartar',
  tx_medico: 'Estilo de vida',
  tx_farmacologico: 'Fármacos y umbrales',
  tx_intervencionista: 'Cirugía',
  seguimiento_ambulatorio: 'Cada cuánto se revisa',
  pronostico: 'Errores frecuentes',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Los cinco pasos de la consulta',
  criterios_uci: 'Cuándo intensificar',
  criterios_tips: 'Cuándo derivar',
  criterios_trasplante: 'Qué recalcular tras un cambio',
  prevencion: 'Antes de que aparezcan'
};
export const arbol = {
  root: { title: 'RIESGO CARDIOVASCULAR', color: '#7a3b2e', target: 'definicion' },
  branches: [
    { title: 'Medir', sub: 'Cada año y según el estadio', color: '#2e6b7a', target: 'diagnostico', leaves: [
      { title: 'Peso, cintura y presión', sub: 'Cada año, todos', color: '#8a6a1f', target: 'diagnostico' },
      { title: 'Lípidos, glucosa, riñón', sub: 'Cada 5, 2 a 3 o 1 año', color: '#2e6b7a', target: 'diagnostico' }
    ] },
    { title: 'Estimar', sub: 'PREVENT y lo que la afina', color: '#7a3b2e', target: 'complicaciones', leaves: [
      { title: 'PREVENT', sub: 'CVD, ASCVD y HF a 10 años', color: '#7a3b2e', target: 'complicaciones' },
      { title: 'Potenciadores y CAC', sub: 'Cuando la decisión no está clara', color: '#5c3a5a', target: 'complicaciones' },
      { title: 'Biomarcadores', sub: 'PREVENT-HF de 5% o más', color: '#2c5f7c', target: 'complicaciones' }
    ] },
    { title: 'Tratar', sub: 'Cada factor con su umbral', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Peso y glucosa', sub: '5 a 10%; iSGLT2 o GLP-1', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Presión y colesterol', sub: 'Menos de 130/80; estatina', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Riñón e hígado', sub: 'Albuminuria y FIB-4', color: '#6b3a73', target: 'complicaciones' }
    ] },
    { title: 'Reglas', sub: 'Umbrales y calculadoras', color: '#5c5c6b', target: 'clasificacion' }
  ]
};
