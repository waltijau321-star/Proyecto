// topics/soporte-sintomas-cancer/content.js - Cuidados de soporte y control de síntomas en la persona con cáncer.
// Los últimos días de vida y la sedación paliativa son entradas propias de Cuidados Paliativos y no se tratan aquí.
// El vómito por quimioterapia está en `toxicidad-quimio-radioterapia`; la compresión medular, en `urgencias-oncologicas`;
// el delirium en general, en `delirium-coma-encefalopatias`; la desnutrición (GLIM), en `desnutricion-estado-nutricional`.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] [2] [3] [6] [8] [9] [10] [13] [15] [16] [18] [19] [20] [21].
//   SOLO EL RESUMEN: [4] ASCO opioides, [5] conversión MASCC/ASCO, [7] ASCO disnea, [11] MASCC octreótida, [12] MASCC náusea, [14] olanzapina, [17] ASCO ansiedad y depresión, [22] ponsegromab.
// Avisos sobre las fuentes:
//   - Las razones de conversión difieren. [1] usa morfina:oxicodona 2:1; [2], 1,5:1. Aquí se toma en cada sentido la que da la dosis MENOR.
//   - [2] excluye el dolor por cáncer: solo se usan de ella los factores de equivalencia y la recomendación de naloxona.
//   - [1] acepta opioide débil o morfina en dosis baja para el dolor moderado. La calculadora parte de morfina en dosis baja.
//   - [9]: en el mayor ensayo de delirium en paliativos, el placebo fue mejor que haloperidol y risperidona.
//   - [14] y [11], [12]: la olanzapina y la octreótida tienen ensayos pequeños detrás.
//   - No se leyó una dosis de octreótida para la obstrucción ni de naloxona: se dejan sin cifra.

export const meta = {
  id: 'soporte-sintomas-cancer',
  titulo: 'Cuidados de soporte y control de síntomas en cáncer',
  accent: '#3d6b6b'
};

export const definicionText = `<p style="margin:0 0 14px;">Los cuidados de soporte alivian los síntomas del cáncer y de su tratamiento. <strong>Empiezan con el diagnóstico</strong>, no cuando se acaban las opciones, y van junto al tratamiento del tumor.</p>
<p style="margin:0 0 14px;">El método es el mismo para todos los síntomas: <strong>preguntar con un número del 0 al 10</strong>, buscar una causa que se pueda corregir, tratar y volver a preguntar.</p>
<p style="margin:0;">El dolor es el más temido. Lo sienten 55 de cada 100 personas con cáncer, y a cerca de un tercio no se le controla bien, muchas veces por miedo a los opioides.</p>`;
export const definicionCite = [1, 20, 21];

export const bibliografia = [
  'Jara C, Del Barco S, Gravalos C, Hoyos S, Hernandez B, Munoz M, et al. SEOM clinical guideline for treatment of cancer pain (2017). Clin Transl Oncol. 2018;20(1):97-107. doi:10.1007/s12094-017-1791-2',
  'Dowell D, Ragan KR, Jones CM, Baldwin GT, Chou R. CDC clinical practice guideline for prescribing opioids for pain - United States, 2022. MMWR Recomm Rep. 2022;71(3):1-95. doi:10.15585/mmwr.rr7103a1',
  'Treillet E, Laurent S, Hadjiat Y. Practical management of opioid rotation and equianalgesia. J Pain Res. 2018;11:2587-2601. doi:10.2147/JPR.S170269',
  'Paice JA, Bohlke K, Barton D, Craig DS, El-Jawahri A, Hershman DL, et al. Use of opioids for adults with pain from cancer or cancer treatment: ASCO guideline. J Clin Oncol. 2023;41(4):914-930. doi:10.1200/JCO.22.02198',
  'Davis MP, Davies A, McPherson ML, Reddy AS, Paice JA, Roeland EJ, et al. Opioid conversion in adults with cancer: MASCC-ASCO-AAHPM-HPNA-NICSO guideline. Support Care Cancer. 2025;33(3):243. doi:10.1007/s00520-025-09286-z',
  'Alvaro D, Caraceni AT, Coluzzi F, Gianni W, Lugoboni F, Marinangeli F, et al. What to do and what not to do in the management of opioid-induced constipation: a Choosing Wisely report. Pain Ther. 2020;9(2):657-667. doi:10.1007/s40122-020-00195-z',
  'Hui D, Bohlke K, Bao T, Campbell TC, Coyne PJ, Currow DC, et al. Management of dyspnea in advanced cancer: ASCO guideline. J Clin Oncol. 2021;39(12):1389-1411. doi:10.1200/JCO.20.03465',
  'Hui D, Bruera E. Use of short-acting opioids in the management of breathlessness: an evidence-based review. Curr Opin Support Palliat Care. 2020;14(3):167-176. doi:10.1097/SPC.0000000000000509',
  'Bush SH, Tierney S, Lawlor PG. Clinical assessment and management of delirium in the palliative care setting. Drugs. 2017;77(15):1623-1643. doi:10.1007/s40265-017-0804-3',
  'Madariaga A, Lau J, Ghoshal A, Dzierzanowski T, Larkin P, Sobocki J, et al. MASCC multidisciplinary evidence-based recommendations for the management of malignant bowel obstruction in advanced cancer. Support Care Cancer. 2022;30(6):4711-4728. doi:10.1007/s00520-022-06889-8',
  'Davis M, Hui D, Davies A, Ripamonti C, Capela A, DeFeo G, et al. Medical management of malignant bowel obstruction in patients with advanced cancer: 2021 MASCC guideline update. Support Care Cancer. 2021;29(12):8089-8096. doi:10.1007/s00520-021-06438-9',
  'Walsh D, Davis M, Ripamonti C, Bruera E, Davies A, Molassiotis A. 2016 updated MASCC/ESMO consensus recommendations: management of nausea and vomiting in advanced cancer. Support Care Cancer. 2017;25(1):333-340. doi:10.1007/s00520-016-3371-3',
  'Arends J, Strasser F, Gonella S, Solheim TS, Madeddu C, Ravasco P, et al. Cancer cachexia in adult patients: ESMO clinical practice guidelines. ESMO Open. 2021;6(3):100092. doi:10.1016/j.esmoop.2021.100092',
  'Sandhya L, Devi Sreenivasan N, Goenka L, Dubashi B, Kayal S, Solaiappan M, et al. Randomized double-blind placebo-controlled study of olanzapine for chemotherapy-related anorexia in patients with locally advanced or metastatic gastric, hepatopancreaticobiliary, and lung cancer. J Clin Oncol. 2023;41(14):2617-2627. doi:10.1200/JCO.22.01997',
  'Bower JE, Lacchetti C, Alici Y, Barton DL, Bruner D, Canin BE, et al. Management of fatigue in adult survivors of cancer: ASCO-Society for Integrative Oncology guideline update. J Clin Oncol. 2024;42(20):2456-2487. doi:10.1200/JCO.24.00541',
  'Grassi L, Zachariae R, Caruso R, Palagini L, Campos-Rodenas R, Riba MB, et al. Insomnia in adult patients with cancer: ESMO clinical practice guideline. ESMO Open. 2023;8(6):102047. doi:10.1016/j.esmoop.2023.102047',
  'Andersen BL, Lacchetti C, Ashing K, Berek JS, Berman BS, Bolte S, et al. Management of anxiety and depression in adult survivors of cancer: ASCO guideline update. J Clin Oncol. 2023;41(18):3426-3453. doi:10.1200/JCO.23.00293',
  'Gravalos C, Rodriguez C, Sabino A, Segui MA, Virizuela JA, Carmona A, et al. SEOM clinical guideline for bone metastases from solid tumours (2016). Clin Transl Oncol. 2016;18(12):1243-1253. doi:10.1007/s12094-016-1590-1',
  'Matsusaki K, Aridome K, Emoto S, Kajiyama H, Takagaki N, Takahashi T, et al. Clinical practice guideline for the treatment of malignant ascites: section summary in clinical practice guideline for peritoneal dissemination (2021). Int J Clin Oncol. 2022;27(1):1-6. doi:10.1007/s10147-021-02077-6',
  'Hui D, Bruera E. The Edmonton Symptom Assessment System 25 years later: past, present, and future developments. J Pain Symptom Manage. 2017;53(3):630-643. doi:10.1016/j.jpainsymman.2016.10.370',
  'Sanders JJ, Temin S, Ghoshal A, Alesi ER, Ali ZV, Chauhan C, et al. Palliative care for patients with cancer: ASCO guideline update. J Clin Oncol. 2024;42(19):2336-2357. doi:10.1200/JCO.24.00542',
  'Groarke JD, Crawford J, Collins SM, Lubaczewski S, Roeland EJ, Naito T, et al. Ponsegromab for the treatment of cancer cachexia. N Engl J Med. 2024;391(24):2291-2303. doi:10.1056/NEJMoa2409515'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Preguntar en cada visita',
      tituloB: 'Un síntoma que puede ser urgencia',
      compensada: 'Nueve síntomas del 0 al 10: dolor, cansancio, somnolencia, náusea, falta de apetito, falta de aire, tristeza, ansiedad y bienestar. Además, evacuaciones, sueño y qué es lo que más le preocupa.',
      descompensada: 'Dolor de espalda nuevo con debilidad: compresión medular. Dolor de hueso que impide apoyar: fractura. Vómito con vientre distendido: obstrucción. Falta de aire súbita: embolia o derrame. Confusión: infección, calcio alto u opioide.'
    },
    laboratorio: [
      { prueba: 'Creatinina', utilidad: 'Antes de elegir opioide. La morfina se acumula cuando el riñón falla.' },
      { prueba: 'Calcio, sodio y glucosa', utilidad: 'En náusea, estreñimiento, cansancio o confusión. El calcio alto explica los cuatro.' },
      { prueba: 'Hemoglobina y hormona estimulante de tiroides', utilidad: 'En cansancio. Con inmunoterapia, añadir cortisol de la mañana.' },
      { prueba: 'Proteína C reactiva y albúmina', utilidad: 'En pérdida de peso: la inflamación separa a la caquexia del ayuno.' }
    ],
    no_invasivos: [
      { metodo: 'Escala de síntomas de Edmonton (calculadora disponible)', interpretacion: 'Mide nueve síntomas ahora mismo. Un cambio de 1 punto ya es importante para la persona.', cutoff: '1 a 3 leve, 4 a 6 moderado, 7 a 10 grave' },
      { metodo: 'Dolor del 0 al 10', interpretacion: 'Preguntar por el dolor de fondo y por las crisis. Son dos problemas distintos.', cutoff: 'Más de 6: opioide potente' },
      { metodo: 'Pérdida de peso (calculadora disponible)', interpretacion: 'Con inflamación, es caquexia.', cutoff: 'Más de 5 % en 6 meses' }
    ],
    imagen: [
      { modalidad: 'Resonancia de columna', hallazgos: 'Dolor de espalda nuevo en una persona con cáncer. Con debilidad, el mismo día.' },
      { modalidad: 'Radiografía del hueso que duele', hallazgos: 'Lesión que ocupa buena parte del hueso: riesgo de fractura. Ortopedia antes de radiar.' },
      { modalidad: 'Tomografía de abdomen', hallazgos: 'En la obstrucción: uno o varios niveles. Eso decide entre endoprótesis, cirugía o tratamiento médico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El dolor se clasifica por <strong>intensidad</strong> (leve, moderado, intenso), por <strong>tiempo</strong> (de fondo o irruptivo) y por <strong>mecanismo</strong> (tejido o nervio). Cada eje cambia el tratamiento: la intensidad elige el escalón, el tiempo decide si hace falta rescate y el mecanismo decide si se añade otro fármaco.',
    escalas: [
      { nombre: 'Escala de síntomas de Edmonton (calculadora disponible)', componentes: 'Dolor · cansancio · somnolencia · náusea · apetito · aire · tristeza · ansiedad · bienestar', formula: 'Cada uno de 0 a 10.', interpretacion: '0 ninguno, 1 a 3 leve, 4 a 6 moderado, 7 a 10 grave.' },
      { nombre: 'Escalera del dolor', componentes: 'Intensidad de 0 a 10', formula: 'Leve: paracetamol o antiinflamatorio. Moderado: opioide débil o morfina en dosis baja. Intenso (más de 6): opioide potente.', interpretacion: 'Con dolor intenso se empieza directo por el opioide potente.' },
      { nombre: 'Equivalencia de opioides (calculadora disponible)', componentes: 'Dosis de 24 horas · vía', formula: '30 mg de morfina oral equivalen a 15 mg subcutánea, 10 mg intravenosa, 15 a 20 mg de oxicodona oral, 6 mg de hidromorfona oral, 150 mg de tramadol o un parche de fentanilo de 12 µg/h.', interpretacion: 'Son aproximadas. La dosis nueva se baja de 25 a 50 %.' },
      { nombre: 'Caquexia por cáncer (calculadora disponible)', componentes: 'Peso · índice de masa corporal · músculo · inflamación', formula: 'Pérdida de más de 5 % en 6 meses, índice menor de 20 o músculo bajo, MÁS inflamación.', interpretacion: 'Sin inflamación y con poca comida: desnutrición por ayuno.' },
      { nombre: 'Obstrucción intestinal maligna (calculadora disponible)', componentes: 'Parcial o completa · un nivel o varios', formula: 'Un nivel en colon: endoprótesis. Varios niveles: tratamiento médico.', interpretacion: 'Completa: no dar metoclopramida ni laxantes.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Dolor: medir y clasificar', color: '#8c3a3a',
      figura: 'escalera',
      definicion: 'El dolor es lo que la persona dice que siente. Puede venir del tumor, del tratamiento o de otra enfermedad.',
      epidemiologia: 'Lo tienen 39 % de las personas curadas y de 66 a 80 % con enfermedad avanzada. La metástasis ósea es la causa más común.',
      clinica: 'Dónde, cómo es, cuánto del 0 al 10, qué lo empeora, qué le impide hacer. ¿Quema o da toques? Puede ser de nervio. ¿Hay crisis sobre un dolor controlado? Es irruptivo.',
      criterios_dx: 'Leve: 1 a 3. Moderado: de 4 a 6. Intenso: más de 6. Anotar el dolor de fondo y las crisis por separado.',
      dx_diferencial: 'Compresión medular, fractura, obstrucción, infección, herpes zóster y trombosis. Un dolor nuevo se estudia; no solo se cubre con más opioide.',
      tx_medico: 'Tratar la causa si se puede: radioterapia, cirugía o quimioterapia. Explicar el plan a la familia y resolver el miedo a la adicción y a la morfina.',
      tx_farmacologico: 'Leve: paracetamol o un antiinflamatorio; nunca dos antiinflamatorios juntos. Moderado: opioide débil, o morfina en dosis baja. Intenso: opioide potente desde el inicio.',
      criterios_tips: 'El opioide débil tiene techo y suele dejar de bastar en alrededor de un mes. No subirlo más allá del máximo.',
      pronostico: 'De 10 a 20 % no se controla con fármacos: referir a una clínica de dolor para bloqueos u otros procedimientos.',
      algoritmo: ['Medir del 0 al 10', '¿De fondo, irruptivo o de nervio?', 'Descartar una urgencia', 'Tratar la causa', 'Elegir el escalón', 'Volver a medir en 24 a 72 horas']
    },
    {
      nombre: 'Opioide: iniciar y ajustar', color: '#6b3a6b',
      definicion: 'La morfina oral es el opioide de referencia: es barata, versátil y se puede dar por muchas vías.',
      criterios_dx: 'Se ofrece en dolor moderado a intenso por cáncer o por su tratamiento. Con antecedente de consumo de sustancias también se trata, junto con un especialista.',
      laboratorio: 'Creatinina y función hepática antes de elegir. Con falla renal, la buprenorfina es la más segura; el fentanilo es otra opción.',
      tx_farmacologico: 'Morfina oral de liberación rápida: unos 20 a 40 mg al día, es decir, 5 mg cada 4 horas. En personas mayores o frágiles, 2,5 mg. Rescate: 10 a 15 % de la dosis de 24 horas.',
      tx_medico: 'Revisar a las 24 horas. Sumar lo que tomó, fijo más rescates, y repartirlo en la nueva dosis. Cuando esté estable, pasar a liberación prolongada con el mismo total.',
      dx_diferencial: 'Si el dolor no cede al subir la dosis: dolor de nervio, dolor que el opioide empeora, mala absorción o sufrimiento emocional.',
      criterios_uci: 'Dolor de 7 o más que no cede: hospital, para ajustar por vena o bajo la piel en horas.',
      criterios_tips: 'No iniciar con parche en dolor inestable: tarda en actuar y en quitarse. No juntar con benzodiacepina ni alcohol. La metadona, solo en manos con experiencia.',
      pronostico: 'La náusea y el sueño ceden en pocos días; el estreñimiento no. No hay dosis máxima de morfina, pero cada aumento obliga a buscar por qué hace falta.',
      prevencion: 'Laxante desde el primer día. Guardar los opioides bajo llave. Ofrecer naloxona para casa si hay riesgo alto.',
      algoritmo: ['Creatinina y otros sedantes', 'Morfina oral de acción rápida, dosis baja', 'Rescate y laxante el mismo día', 'Revisar a las 24 horas', 'Sumar fijo más rescates', 'Estable: liberación prolongada']
    },
    {
      nombre: 'Dolor irruptivo', color: '#a0522d',
      definicion: 'Crisis de dolor intenso sobre un dolor de fondo que ya está controlado.',
      epidemiologia: 'Lo tiene cerca de 4 de cada 10 personas con dolor por cáncer. Llega al máximo en 3 a 5 minutos, dura de 15 a 30 y se repite 3 a 4 veces al día.',
      clinica: 'Con el movimiento, la tos, la curación, o sin aviso. En la mitad de los casos se encuentra el disparador.',
      criterios_dx: 'Tres condiciones: dolor de fondo presente, dolor de fondo controlado, y crisis breves. Si el fondo no está controlado, falta dosis fija. Si duele antes de la siguiente toma, es fin de dosis.',
      tx_farmacologico: 'Morfina oral de acción rápida, 10 a 15 % de la dosis diaria. Tarda en actuar: sirve mejor 30 minutos antes de un movimiento previsto. Fentanilo por mucosa: actúa en 10 a 15 minutos; se inicia con 100 a 200 µg y se ajusta aparte.',
      tx_medico: 'Tratar el disparador: laxante, inmovilizar la fractura, radioterapia, analgésico antes de la curación.',
      criterios_tips: 'El fentanilo por mucosa es solo para quien ya toma opioide fijo. Su dosis no se calcula a partir de la dosis de fondo.',
      pronostico: 'Si necesita más de 3 o 4 rescates al día, revisar la dosis fija.',
      algoritmo: ['¿El dolor de fondo está controlado?', 'Buscar el disparador', 'Rescate de 10 a 15 %', 'Previsible: tomarlo 30 minutos antes', 'Más de 4 al día: subir la dosis fija']
    },
    {
      nombre: 'Dolor neuropático', color: '#3d5a73',
      definicion: 'Dolor por daño de un nervio: lo comprime el tumor, o lo dañó la cirugía, la radioterapia o la quimioterapia.',
      epidemiologia: 'De 5 a 40 % de los dolores por cáncer. La mayoría de las personas tiene dolor mixto.',
      clinica: 'Quema, da toques o adormece. Le duele el roce de la ropa. Sigue el territorio de un nervio.',
      criterios_dx: 'Descripción típica más un cambio en la sensibilidad en la misma zona. Buscar qué lo comprime: plexo, raíz o médula.',
      tx_farmacologico: 'Moderado a intenso: opioide, y sumar un adyuvante si no basta. Gabapentina, 300 mg por la noche y subir hasta 300 a 1200 mg tres veces al día. Duloxetina 60 mg al día, sobre todo si fue por quimioterapia. Amitriptilina desde 10 mg por la noche. Un solo cambio a la vez.',
      laboratorio: 'Creatinina: gabapentina y pregabalina se bajan si el riñón falla.',
      tx_medico: 'Parche de lidocaína si la zona es pequeña. Dexametasona si hay compresión por el tumor. Radioterapia sobre la lesión.',
      dx_diferencial: 'Compresión medular, herpes zóster y diabetes.',
      criterios_tips: 'Opioide con gabapentinoide suma sedación y riesgo de dejar de respirar: iniciar bajo y avisar a la familia. Evitar amitriptilina en cardiopatía, glaucoma o retención de orina.',
      pronostico: 'Suele necesitar dosis de opioide más altas que otros dolores. La ketamina no mostró un beneficio claro.',
      algoritmo: ['¿Quema o da toques?', 'Examinar la sensibilidad', 'Descartar compresión', 'Opioide más un adyuvante', 'Subir despacio', 'Sin alivio: clínica de dolor']
    },
    {
      nombre: 'Dolor por metástasis óseas', color: '#7a5a2e',
      definicion: 'La metástasis debilita el hueso y duele, sobre todo al mover o cargar.',
      clinica: 'Dolor fijo, profundo, peor de noche. Si duele al apoyar, pensar en fractura cercana.',
      criterios_dx: 'Imagen con lesión en el sitio del dolor. Si es la única lesión y no hay metástasis conocidas, biopsia antes de operar.',
      laboratorio: 'Calcio y creatinina. Antes de zoledronato o denosumab, además, revisión dental y calcio normal.',
      tx_intervencionista: 'Radioterapia: una sola dosis de 8 Gy alivia igual que varias sesiones, si no se había radiado antes. Fractura o hueso a punto de romperse: fijación por ortopedia.',
      tx_farmacologico: 'Opioide según la intensidad, con paracetamol o un antiinflamatorio si el riñón y el estómago lo permiten. Ácido zoledrónico 4 mg intravenoso o denosumab 120 mg bajo la piel cada 4 semanas, con calcio y vitamina D: previenen fracturas.',
      dx_diferencial: 'Fractura, compresión medular e infección del hueso.',
      criterios_tips: 'Los fármacos para el hueso pueden dañar la mandíbula: nada de extracciones dentales después de iniciarlos sin avisar. El dolor puede subir unos días después de la radioterapia.',
      criterios_uci: 'Debilidad en las piernas, retención de orina o fractura: hospital el mismo día.',
      algoritmo: ['Imagen del hueso', '¿Médula o fractura en riesgo?', 'Analgesia ya', 'Radioterapia, una dosis de 8 Gy', 'Dentista, calcio y vitamina D', 'Zoledronato o denosumab']
    },
    {
      nombre: 'Cambiar de opioide', color: '#5a4a7a',
      definicion: 'Pasar de un opioide potente a otro porque no alivia o porque sus efectos no se toleran.',
      criterios_dx: 'Motivos: dolor sin control a pesar de subir la dosis, sueño o confusión, movimientos involuntarios, falla renal o no poder tragar.',
      laboratorio: 'Creatinina y función hepática: deciden cuál es el siguiente.',
      tx_farmacologico: 'Tres pasos. Sumar la dosis de 24 horas. Convertir a morfina oral y de ahí al nuevo. Bajar de 25 a 50 % por seguridad. Rescate del nuevo: 10 a 15 %. A metadona, la reducción es de 75 a 90 % y la hace un especialista.',
      tx_medico: 'Bajar más si es una persona mayor, frágil o si cambia por toxicidad. Bajar menos si cambia por dolor. Revisar a las 24 horas.',
      criterios_tips: 'No usar la tabla al pie de la letra. Las razones varían entre guías y entre personas. Dos médicos deben revisar el cálculo.',
      pronostico: 'Al pasar a parche de fentanilo, seguir con el opioide anterior durante las primeras 12 horas y tener rescate. El calor y la fiebre aumentan lo que absorbe el parche.',
      dx_diferencial: 'Antes de cambiar: ¿lo toma?, ¿lo absorbe?, ¿es dolor de nervio?, ¿hay una causa nueva?',
      algoritmo: ['Sumar todo lo de 24 horas', 'Pasar a morfina oral', 'Convertir al nuevo opioide', 'Bajar de 25 a 50 %', 'Rescate de 10 a 15 %', 'Revisar a las 24 horas']
    },
    {
      nombre: 'Exceso de opioide', color: '#8c2e3a',
      definicion: 'Dos cuadros. <strong>Depresión respiratoria:</strong> no despierta y respira poco. <strong>Neurotoxicidad:</strong> confusión, sacudidas y dolor que empeora con más dosis.',
      clinica: 'El sueño llega antes que la falla para respirar. Pupilas pequeñas. En la neurotoxicidad: alucinaciones, sacudidas musculares o dolor al simple roce.',
      criterios_dx: 'Depresión respiratoria: difícil de despertar, con respiración lenta. Neurotoxicidad: confusión o sacudidas con dosis alta, aumento rápido o deshidratación.',
      laboratorio: 'Creatinina, sodio, calcio y glucosa. Saturación y, si hay duda, gasometría.',
      tx_farmacologico: 'Depresión respiratoria: naloxona en dosis pequeñas y repetidas hasta que respire bien, no hasta que despierte por completo. Su efecto dura poco: puede hacer falta repetirla o dejarla en infusión.',
      tx_medico: 'Neurotoxicidad con dolor controlado: bajar la dosis. Con dolor: cambiar de opioide y bajar la equivalente. En ambos: hidratar y quitar otros sedantes.',
      dx_diferencial: 'Hipercapnia, infección, calcio alto, metástasis cerebral y convulsiones. El parche sigue liberando horas después de retirarlo.',
      criterios_uci: 'Respiración lenta, saturación baja o necesidad de repetir naloxona.',
      criterios_tips: 'No dar naloxona a quien solo tiene sueño y respira bien: provoca dolor intenso y abstinencia.',
      algoritmo: ['¿Despierta? ¿Cuánto respira?', 'Abrir la vía aérea y dar oxígeno', 'Naloxona, dosis pequeñas', 'Quitar parche y sedantes', 'Creatinina y calcio', 'Vigilar varias horas']
    },
    {
      nombre: 'Estreñimiento por opioides', color: '#6b4a2e',
      definicion: 'El opioide frena el intestino. No se crea tolerancia: dura mientras dure el opioide.',
      criterios_dx: 'Al iniciar o subir el opioide, evacúa menos, con esfuerzo, duro o con sensación de no terminar. Preguntarlo en cada visita.',
      clinica: 'Dolor, náusea, falta de apetito o confusión. El «goteo» de heces líquidas puede ser un tapón de heces.',
      dx_diferencial: 'Obstrucción, calcio alto, deshidratación, ondansetrón, anticolinérgicos y compresión medular.',
      tx_medico: 'Tacto rectal si lleva 3 días sin evacuar. Líquidos, moverse y privacidad para ir al baño.',
      tx_farmacologico: 'Prevenir desde el primer día: polietilenglicol, o un estimulante como senósidos o bisacodilo. Si no basta, juntarlos. Si persiste: antagonista periférico, como naloxegol, naldemedina o metilnaltrexona.',
      criterios_tips: 'No usar antagonistas periféricos si hay obstrucción o tumor en el abdomen con riesgo de ella. No usar enemas con neutrófilos o plaquetas muy bajos.',
      pronostico: 'Los antagonistas periféricos actúan en el intestino. Sirven para tratar, no para prevenir.',
      algoritmo: ['Laxante junto con la primera dosis', 'Preguntar en cada visita', 'Sin evacuar 3 días: explorar', 'Descartar obstrucción', 'Osmótico más estimulante', 'Antagonista periférico']
    },
    {
      nombre: 'Náusea en cáncer avanzado', color: '#6b6b2e',
      definicion: 'Náusea que no viene de la quimioterapia. Casi siempre tiene más de una causa.',
      clinica: 'Vómito abundante que alivia: estómago lleno u obstrucción. Náusea constante: fármacos, calcio o riñón. En la mañana, con dolor de cabeza: hipertensión intracraneal. Al moverse: oído interno.',
      tx_farmacologico: 'Primera opción: metoclopramida, ajustada a la respuesta. Alternativas: haloperidol u olanzapina. Con presión intracraneal alta: dexametasona. Con obstrucción completa, metoclopramida no.',
      tx_medico: 'Comidas pequeñas y frías, sin olores fuertes. Revisar la lista de fármacos. Tratar el estreñimiento. Medir calcio, sodio, glucosa, creatinina y pruebas de hígado.',
      dx_diferencial: 'Causas que hay que buscar siempre: estreñimiento, opioide nuevo, obstrucción, calcio alto, uremia, metástasis cerebral y ansiedad. El vómito por quimioterapia o radioterapia tiene su propio esquema.',
      criterios_tips: 'No juntar metoclopramida con haloperidol u olanzapina: más rigidez y movimientos involuntarios. Mirar el QT.',
      pronostico: 'La evidencia es pobre: la elección se basa más en la causa probable que en ensayos.',
      algoritmo: ['Buscar la causa', '¿Obstrucción completa?', 'No: metoclopramida', 'Sin respuesta: haloperidol u olanzapina', 'Dar por horario, no solo si hay náusea']
    },
    {
      nombre: 'Obstrucción intestinal maligna', color: '#7a3d2e',
      figura: 'obstruccion',
      definicion: 'El tumor cierra el intestino, por fuera o por dentro, en uno o en varios sitios.',
      epidemiologia: 'Ocurre en 10 a 28 % de los cánceres digestivos y hasta en 51 % de los de ovario avanzados.',
      clinica: 'Empieza poco a poco: cólico, distensión, náusea y vómito. Puede haber diarrea por rebosamiento.',
      criterios_dx: 'Datos de obstrucción más allá del ángulo de Treitz, en una persona con cáncer abdominal incurable o con enfermedad en el peritoneo. La tomografía dice si es parcial o completa, y cuántos niveles hay.',
      dx_diferencial: 'Adherencias, tapón de heces, íleo por opioides y hernia. Son curables: buscarlas.',
      tx_farmacologico: 'Octreótida: el mejor apoyo para reducir el vómito. Si no hay, butilhioscina. Antiemético: haloperidol en la completa; metoclopramida solo en la parcial sin cólico. Opioide para el dolor. Corticoide por pocos días: puede ayudar.',
      tx_medico: 'Ayuno al inicio, y volver a la comida poco a poco cuando ceda. Líquidos con medida: en exceso causan edema. Cuidado de la boca seca.',
      tx_intervencionista: 'Colon con un solo nivel y sin perforación: endoprótesis. Varios niveles: cirugía solo en personas muy seleccionadas. Vómito que no cede: gastrostomía para descargar el estómago. La sonda nasogástrica es temporal.',
      criterios_uci: 'Fiebre, vientre rígido o choque: perforación o isquemia. Cirugía urgente, según los objetivos de la persona.',
      criterios_tips: 'No dar metoclopramida ni laxantes en la obstrucción completa: pueden perforar.',
      pronostico: 'Suele repetirse. Hablar pronto de qué tratamientos quiere la persona. La nutrición intravenosa solo ayuda a unos pocos.',
      algoritmo: ['Tomografía: ¿completa?, ¿cuántos niveles?', 'Ayuno, líquidos y analgesia', 'Octreótida y haloperidol', 'Un nivel: endoprótesis o cirugía', 'Varios: tratamiento médico', 'Vómito que persiste: gastrostomía']
    },
    {
      nombre: 'Falta de aire', color: '#3d5a8c',
      definicion: 'Sensación de que falta el aire. No siempre va junto con oxígeno bajo.',
      clinica: 'Medir del 0 al 10, en reposo y al caminar. Preguntar por miedo: la ansiedad y la falta de aire se alimentan entre sí.',
      criterios_dx: 'Lo dice la persona, no el oxímetro. Buscar primero lo que se puede tratar: derrame, embolia, anemia, neumonía, broncoespasmo, insuficiencia cardiaca u obstrucción por el tumor.',
      imagen: 'Radiografía o ultrasonido de tórax. Tomografía si se sospecha embolia o progresión.',
      tx_medico: 'Ventilador de mano dirigido a la mejilla, ventana abierta, sentarse inclinado hacia adelante y pausas. Oxígeno solo si la saturación está baja.',
      tx_farmacologico: 'Si no basta: opioide. Morfina oral 2,5 a 5 mg cada 4 horas, o 1 a 2,5 mg bajo la piel, si no tomaba opioides. Si ya los toma, un rescate equivalente a 25 % de la dosis diaria fue eficaz en un ensayo. Corticoide si hay linfangitis, obstrucción de la vía aérea o inflamación.',
      tx_intervencionista: 'Drenar el derrame. Radioterapia o broncoscopia si el tumor cierra un bronquio.',
      criterios_tips: 'La benzodiacepina no es la primera opción: se deja para la ansiedad que persiste a pesar del opioide.',
      pronostico: 'Con dosis bajas y ajustadas no se ha encontrado daño respiratorio importante en los estudios.',
      algoritmo: ['Medir del 0 al 10', 'Buscar una causa tratable', 'Ventilador y postura', 'Oxígeno solo con saturación baja', 'Opioide en dosis baja', 'Paliativos si persiste']
    },
    {
      nombre: 'Caquexia y falta de apetito', color: '#8c5a2e',
      definicion: 'Pérdida de músculo por la inflamación que causa el cáncer. Comer más, por sí solo, no la revierte.',
      epidemiologia: 'Afecta a cerca de la mitad de las personas con cáncer avanzado.',
      clinica: 'Pérdida de peso, saciedad temprana, cansancio y debilidad. Puede esconderse detrás de la obesidad o del edema.',
      criterios_dx: 'Pérdida de más de 5 % del peso en 6 meses, índice de masa corporal menor de 20 o músculo bajo, con inflamación por la enfermedad.',
      laboratorio: 'Proteína C reactiva y albúmina: alta la primera y baja la segunda, el pronóstico empeora.',
      dx_diferencial: 'Lo que impide comer: boca seca o con úlceras, candidosis, náusea, estreñimiento, dolor, depresión y falta de dinero.',
      tx_medico: 'Consejo de nutrición primero. Meta: 25 a 30 kcal/kg y al menos 1,2 g/kg de proteína al día. Ejercicio de fuerza. Suplementos si no alcanza.',
      tx_farmacologico: 'Olanzapina 2,5 mg por la noche: en un ensayo con quimioterapia, 60 % subió más de 5 % de peso, contra 9 % con placebo. Corticoide para el apetito por 2 a 3 semanas como máximo. El megestrol sube peso, pero no músculo, y causa trombosis.',
      criterios_tips: 'No presionar a la persona para que coma: causa sufrimiento y no cambia el pronóstico. En las últimas semanas, la meta es el alivio.',
      pronostico: 'El ponsegromab, un anticuerpo contra GDF-15, subió hasta 2,8 kg en un ensayo de 12 semanas. Aún está en estudio.',
      algoritmo: ['Peso, talla y fecha de ambos', '¿Hay inflamación?', 'Tratar lo que impide comer', 'Nutrición y ejercicio', 'Olanzapina en dosis baja', 'Metas según el pronóstico']
    },
    {
      nombre: 'Cansancio por cáncer', color: '#5a6b3d',
      definicion: 'Cansancio que no guarda relación con la actividad y no se quita con dormir.',
      clinica: 'Preguntar del 0 al 10 y qué dejó de hacer. Distinguir el cansancio del sueño, de la tristeza y de la debilidad.',
      criterios_dx: 'Es de descarte: buscar anemia, dolor, insomnio, depresión, desnutrición, hipotiroidismo y fármacos sedantes.',
      laboratorio: 'Biometría, química, hormona estimulante de tiroides. Con inmunoterapia: también tiroxina libre, cortisol de la mañana y hormona adrenocorticotropa.',
      tx_medico: '<strong>Ejercicio:</strong> es lo que mejor funciona, durante y después del tratamiento. De fuerza, aeróbico o ambos, a la medida de la persona. Terapia cognitivo-conductual, atención plena, taichí o qigong.',
      tx_farmacologico: 'Casi ninguno sirve. En cáncer avanzado o al final de la vida, un corticoide por poco tiempo. No dar de rutina metilfenidato, modafinilo ni antidepresivos para el cansancio.',
      dx_diferencial: 'Insuficiencia suprarrenal, insuficiencia cardiaca por antraciclinas y depresión.',
      criterios_tips: 'No recomendar reposo como tratamiento. No dar L-carnitina.',
      pronostico: 'Puede durar años después de terminar el tratamiento.',
      algoritmo: ['Medir del 0 al 10', 'Buscar causas tratables', 'Ejercicio adaptado', 'Terapia psicológica o atención plena', 'Avanzado: corticoide breve']
    },
    {
      nombre: 'Insomnio, ansiedad y tristeza', color: '#4a5a8c',
      definicion: 'Son frecuentes, se tratan, y nadie los menciona si no se preguntan.',
      clinica: 'Tarda en dormir, despierta o se levanta temprano. Preocupación que no para. Pérdida de interés. Preguntar directamente por ideas de muerte.',
      criterios_dx: 'Insomnio: 3 noches o más por semana durante 3 meses, con efecto en el día. Depresión: valen más la tristeza, la culpa y la pérdida de interés que el peso o el cansancio, que pueden ser del cáncer.',
      dx_diferencial: 'Corticoide por la tarde, dolor, sofocos, delirium con poca actividad e hipotiroidismo.',
      tx_medico: 'Insomnio: terapia cognitivo-conductual, presencial o digital. Ansiedad y depresión: escalones según la gravedad, y primero la terapia psicológica. Corticoide por la mañana.',
      tx_farmacologico: 'Insomnio: hipnótico solo por poco tiempo, si la terapia no está disponible o no basta; melatonina si hay pocas opciones. Depresión o ansiedad: fármaco si no hay terapia, si la prefiere, si antes le sirvió o si no mejora.',
      criterios_uci: 'Ideas de suicidio con plan: no dejar sola a la persona y valoración por psiquiatría el mismo día.',
      criterios_tips: 'No sumar un hipnótico a un opioide sin necesidad. La paroxetina y la fluoxetina pueden restar efecto al tamoxifeno.',
      pronostico: 'Qué antidepresivo y a qué dosis: está en el tema de depresión y ansiedad.',
      algoritmo: ['Preguntar en cada visita', '¿Ideas de muerte?', 'Descartar delirium y fármacos', 'Terapia psicológica', 'Fármaco si no basta']
    },
    {
      nombre: 'Confusión en cáncer avanzado', color: '#6b3d5a',
      definicion: 'Delirium: cambio agudo de la atención, que va y viene. En el cáncer avanzado suele tener unas tres causas a la vez.',
      clinica: 'La forma con poca actividad es la más frecuente, y se confunde con depresión o cansancio.',
      criterios_dx: 'Inicio agudo, falla de atención y curso que varía en el día. La familia lo nota primero: «no es el mismo».',
      laboratorio: 'Calcio, sodio, glucosa, creatinina, biometría y búsqueda de infección.',
      dx_diferencial: 'Demencia, depresión, metástasis cerebral y crisis epilépticas sin sacudidas.',
      tx_medico: 'Corregir la causa, si concuerda con los objetivos de la persona. Bajar o cambiar el opioide. Lentes, audífonos, luz de día, familia cerca y agua.',
      tx_farmacologico: 'Antipsicótico solo con angustia intensa o peligro, en dosis baja y pocos días. En un ensayo de 247 personas en cuidados paliativos, haloperidol y risperidona dieron más síntomas que el placebo.',
      criterios_tips: 'No dar benzodiacepina sola: puede empeorarlo. No sujetar.',
      pronostico: 'A menudo se revierte, incluso en la enfermedad avanzada. La agitación de los últimos días se trata en Cuidados Paliativos.',
      algoritmo: ['¿Cambió en horas o días?', 'Fármacos: opioide, benzodiacepina, corticoide', 'Calcio, sodio, infección, orina retenida', 'Medidas del entorno', 'Antipsicótico solo si hay peligro o angustia']
    },
    {
      nombre: 'Ascitis maligna', color: '#2e6b6b',
      definicion: 'Líquido en el abdomen por tumor en el peritoneo o en el hígado.',
      clinica: 'Vientre tenso, saciedad temprana, falta de aire y náusea. Punción con citología, proteínas, albúmina, células y cultivo la primera vez. Un gradiente de albúmina de 1,1 g/dL o más orienta a hipertensión portal.',
      dx_diferencial: 'Cirrosis, insuficiencia cardiaca, peritonitis bacteriana y tuberculosis.',
      tx_intervencionista: 'Punción para aliviar: rápida y se hace en cualquier hospital. Drenar de 1 a 3 L es seguro. Si se repite seguido, catéter permanente.',
      tx_medico: 'Tratar el tumor si hay opción. El diurético ayuda más si hay hipertensión portal, como en las metástasis del hígado.',
      criterios_tips: 'No sacar grandes cantidades sin vigilar: puede caer la presión o fallar el riñón. Cada punción se lleva proteínas.',
      pronostico: 'El alivio es rápido, pero el líquido vuelve. Suele indicar enfermedad avanzada: buen momento para hablar de objetivos.',
      algoritmo: ['Ultrasonido', 'Punción con estudio la primera vez', 'Aliviar: 1 a 3 L', 'Vigilar presión y orina', 'Se repite: catéter permanente']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Un síntoma que no se escribe no se trata. Los números del 0 al 10 van en la nota junto a los signos vitales.',
    parametros: [
      'Nueve síntomas del 0 al 10, cada día en el hospital y en cada consulta',
      'Rescates de opioide usados en 24 horas',
      'Sueño y frecuencia respiratoria al iniciar o subir un opioide',
      'Última evacuación',
      'Peso cada semana, sin edema',
      'Creatinina cuando cambia el estado general'
    ],
    criterios_uci_general: 'Depresión respiratoria, perforación, compresión medular o ideas de suicidio con plan. Preguntar antes cuáles son los objetivos de la persona.',
    criterios_tips_general: 'Referir a cuidados paliativos pronto en todo cáncer avanzado, junto con el tratamiento del tumor. No es dejar de tratar.',
    criterios_trasplante_general: 'Clínica de dolor: dolor que no cede con dos opioides bien dados, o efectos que no se toleran. La familia también puede necesitar apoyo.',
    prevencion: '<strong>Laxante</strong> con todo opioide. <strong>Rescate</strong> escrito en la receta. <strong>Dentista</strong> antes de los fármacos para el hueso. <strong>Ejercicio</strong> desde el diagnóstico. <strong>Voluntades</strong> escritas antes de la primera crisis.'
  }
};

export const compCites = {
  'Dolor: medir y clasificar': { epidemiologia: [1], criterios_dx: [1, 20], tx_medico: [1], tx_farmacologico: [1, 4], criterios_tips: [1], pronostico: [1] },
  'Opioide: iniciar y ajustar': { definicion: [1], criterios_dx: [4], laboratorio: [1], tx_farmacologico: [1, 2], tx_medico: [1, 4], criterios_tips: [1, 2], prevencion: [2, 6] },
  'Dolor irruptivo': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1] },
  'Dolor neuropático': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], laboratorio: [1], tx_medico: [1], criterios_tips: [1, 2], pronostico: [1] },
  'Dolor por metástasis óseas': { definicion: [18], criterios_dx: [18], laboratorio: [18], tx_intervencionista: [18], tx_farmacologico: [1, 18], criterios_tips: [18] },
  'Cambiar de opioide': { definicion: [1], criterios_dx: [1, 3], laboratorio: [1], tx_farmacologico: [1, 3], criterios_tips: [3, 5] },
  'Exceso de opioide': { definicion: [1, 9], clinica: [9], criterios_dx: [1, 9], laboratorio: [9], tx_farmacologico: [1, 2], tx_medico: [9] },
  'Estreñimiento por opioides': { definicion: [6], criterios_dx: [6], tx_farmacologico: [6], criterios_tips: [6], pronostico: [6] },
  'Náusea en cáncer avanzado': { tx_farmacologico: [10, 12, 13], pronostico: [12] },
  'Obstrucción intestinal maligna': { definicion: [10], epidemiologia: [10], clinica: [10], criterios_dx: [10], tx_farmacologico: [10, 11], tx_medico: [10], tx_intervencionista: [10], criterios_tips: [10], pronostico: [10] },
  'Falta de aire': { criterios_dx: [7], tx_medico: [7], tx_farmacologico: [7, 8], criterios_tips: [7], pronostico: [8] },
  'Caquexia y falta de apetito': { definicion: [13], epidemiologia: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], dx_diferencial: [13], tx_medico: [13], tx_farmacologico: [13, 14], criterios_tips: [13], pronostico: [22] },
  'Cansancio por cáncer': { criterios_dx: [15], laboratorio: [15], tx_medico: [15], tx_farmacologico: [15], criterios_tips: [15] },
  'Insomnio, ansiedad y tristeza': { criterios_dx: [16], tx_medico: [16, 17], tx_farmacologico: [16, 17] },
  'Confusión en cáncer avanzado': { definicion: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], pronostico: [9] },
  'Ascitis maligna': { tx_intervencionista: [19], criterios_tips: [19], pronostico: [19] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«La morfina es para cuando ya no hay nada que hacer»', p: 'Miedo frecuente', desc: 'Explicar que se usa por el dolor, no por el pronóstico. Muchas personas la toman meses o años.' },
  { s: '«Estoy bien, solo me duele al moverme»', p: 'Dolor irruptivo', desc: 'Rescate media hora antes. Descartar fractura.' },
  { s: '«Me quema y me da toques»', p: 'Dolor de nervio', desc: 'Añadir un adyuvante. Examinar fuerza y sensibilidad.' },
  { s: '«Entre más le damos, más le duele»', p: 'Neurotoxicidad por opioide', desc: 'Buscar sacudidas y confusión. Cambiar de opioide y bajar la dosis.' },
  { s: '«Va al baño, pero solo agua»', p: 'Tapón de heces u obstrucción', desc: 'Tacto rectal e imagen antes de dar un antidiarreico.' },
  { s: '«No quiere comer y se nos va a morir de hambre»', p: 'Caquexia', desc: 'La causa es la enfermedad. Quitar la culpa a la familia y ofrecer comidas pequeñas.' }
];

export const escalaRefs = {
  'Escala de síntomas de Edmonton (calculadora disponible)': [20],
  'Escalera del dolor': [1],
  'Equivalencia de opioides (calculadora disponible)': [1, 2, 3],
  'Caquexia por cáncer (calculadora disponible)': [13],
  'Obstrucción intestinal maligna (calculadora disponible)': [10]
};
export const escalaCalc = {
  'Escala de síntomas de Edmonton (calculadora disponible)': 'edmonton',
  'Equivalencia de opioides (calculadora disponible)': 'cambioOpioide',
  'Caquexia por cáncer (calculadora disponible)': 'caquexiaCancer',
  'Obstrucción intestinal maligna (calculadora disponible)': 'obstruccionMaligna'
};

export const compGroups = [
  { title: 'Dolor', items: ['Dolor: medir y clasificar', 'Dolor irruptivo', 'Dolor neuropático', 'Dolor por metástasis óseas'] },
  { title: 'Usar bien los opioides', items: ['Opioide: iniciar y ajustar', 'Cambiar de opioide', 'Exceso de opioide', 'Estreñimiento por opioides'] },
  { title: 'Abdomen y nutrición', items: ['Náusea en cáncer avanzado', 'Obstrucción intestinal maligna', 'Ascitis maligna', 'Caquexia y falta de apetito'] },
  { title: 'Aire, energía y mente', items: ['Falta de aire', 'Cansancio por cáncer', 'Insomnio, ansiedad y tristeza', 'Confusión en cáncer avanzado'] }
];

export const complicacionesIntro = 'Dieciséis fichas por síntoma. El vómito por quimioterapia está en el tema de complicaciones del tratamiento, y la compresión medular, en urgencias oncológicas. Los últimos días de vida pertenecen a Cuidados Paliativos.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce o a quién se aplica',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Primero se pregunta y se mide. Después se busca una causa que se pueda corregir. Los estudios se piden solo si el resultado va a cambiar lo que se hace.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Valoración' },
  { id: 'clasificacion', label: 'Escalas y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y equipo' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Persona con cáncer y un síntoma', color: '#3d6b6b', target: 'definicion' },
  branches: [
    { title: 'Dolor', sub: 'Medir del 0 al 10', color: '#8c3a3a', target: 'complicaciones', leaves: [
      { title: 'De fondo', sub: 'Dosis fija por horario', color: '#6b3a6b', target: 'clasificacion' },
      { title: 'Irruptivo', sub: 'Rescate de 10 a 15 %', color: '#a0522d', target: 'complicaciones' },
      { title: 'De nervio', sub: 'Añadir un adyuvante', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Abdomen', sub: '¿Hay obstrucción?', color: '#7a3d2e', target: 'complicaciones', leaves: [
      { title: 'Estreñimiento', sub: 'Laxante desde el día 1', color: '#6b4a2e', target: 'complicaciones' },
      { title: 'Náusea', sub: 'Buscar la causa', color: '#6b6b2e', target: 'complicaciones' },
      { title: 'Caquexia', sub: 'Peso e inflamación', color: '#8c5a2e', target: 'clasificacion' }
    ] },
    { title: 'Aire, energía y mente', sub: 'Causa tratable primero', color: '#3d5a8c', target: 'complicaciones', leaves: [
      { title: 'Falta de aire', sub: 'Ventilador y opioide', color: '#3d5a8c', target: 'complicaciones' },
      { title: 'Cansancio', sub: 'Ejercicio', color: '#5a6b3d', target: 'complicaciones' },
      { title: 'Confusión', sub: 'Fármacos, calcio, infección', color: '#6b3d5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [20], laboratorio: [1, 9, 13, 15], no_invasivos: [1, 13, 20], imagen: [10, 18] };
export const clasificacionCite = [1, 20];
export const seguimientoCite = [1, 20, 21];
export const figurasDefinicion = [];
export const figurasClasificacion = ['equivalencias'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (y, f, dosis, largo, color) => `
  <text x="8" y="${y + 17}" font-size="14.5" fill="var(--ink)">${f}</text>
  <rect x="190" y="${y + 3}" width="${largo}" height="20" rx="4" fill="${color}"/>
  <text x="${198 + largo}" y="${y + 18}" font-size="14.5" font-weight="700" fill="var(--ink)">${dosis}</text>`;

export const figuras = {
  'escalera': {
    titulo: 'El escalón lo decide la intensidad de hoy',
    fuente: 'SEOM 2017, dolor por cáncer (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="es-title es-desc">
      <title id="es-title">Escalones del tratamiento del dolor por cáncer</title>
      <desc id="es-desc">Dolor leve, de 1 a 3: paracetamol o antiinflamatorio. Dolor moderado, de 4 a 6: opioide débil o morfina en dosis baja. Dolor intenso, más de 6: opioide potente desde el inicio. En todos: tratar la causa y añadir adyuvante si es dolor de nervio.</desc>
      ${caja(6, 56, 'Intenso: más de 6', 'Opioide potente desde el inicio, con laxante', ROJO, 126, 348)}
      ${caja(70, 56, 'Moderado: de 4 a 6', 'Morfina en dosis baja, u opioide débil por poco tiempo', AMBAR, 66, 408)}
      ${caja(134, 56, 'Leve: de 1 a 3', 'Paracetamol o un antiinflamatorio, nunca dos', VERDE)}
      <text x="8" y="214" font-size="13.5" fill="var(--ink)">En todos: tratar la causa y, si quema o da toques, añadir</text>
      <text x="8" y="231" font-size="13.5" fill="var(--ink)">un adyuvante. No hay que subir escalón por escalón.</text>
    </svg>`
  },
  'equivalencias': {
    titulo: 'Dosis de 24 horas que equivalen a 30 mg de morfina oral',
    fuente: 'SEOM 2017 y CDC 2022 (dibujo propio). Aproximadas: al cambiar de opioide se baja de 25 a 50 %.',
    html: `<svg viewBox="0 0 480 196" role="img" aria-labelledby="eq-title eq-desc">
      <title id="eq-title">Equivalencias de 30 miligramos de morfina oral</title>
      <desc id="eq-desc">Tramadol oral 150 miligramos. Morfina oral 30. Oxicodona oral de 15 a 20. Morfina subcutánea 15. Morfina intravenosa 10. Hidromorfona oral 6. El parche de fentanilo de 12 microgramos por hora equivale a la misma dosis.</desc>
      ${fila(2, 'Tramadol oral', '150 mg', 200, AZUL)}
      ${fila(30, 'Morfina oral', '30 mg', 40, ROJO)}
      ${fila(58, 'Oxicodona oral', '15 a 20 mg', 24, AZUL)}
      ${fila(86, 'Morfina subcutánea', '15 mg', 20, AZUL)}
      ${fila(114, 'Morfina intravenosa', '10 mg', 13, AZUL)}
      ${fila(142, 'Hidromorfona oral', '6 mg', 8, AZUL)}
      <text x="8" y="187" font-size="14.5" fill="var(--ink)">Fentanilo en parche: 12 µg por hora</text>
    </svg>`
  },
  'obstruccion': {
    titulo: 'Obstrucción maligna: dos preguntas',
    fuente: 'MASCC 2021 y 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 274" role="img" aria-labelledby="ob-title ob-desc">
      <title id="ob-title">Decisiones en la obstrucción intestinal maligna</title>
      <desc id="ob-desc">Primera pregunta: parcial o completa. Parcial sin cólico: metoclopramida. Completa: haloperidol, sin metoclopramida ni laxantes. En ambas, octreótida. Segunda pregunta: cuántos niveles. Uno en el colon: endoprótesis. Varios: tratamiento médico, y gastrostomía si el vómito persiste.</desc>
      <text x="8" y="18" font-size="15" font-weight="700" fill="var(--ink)">1. ¿Es parcial o completa?</text>
      ${caja(28, 56, 'Parcial', 'Metoclopramida, si no hay cólico', VERDE, 6, 230)}
      ${caja(28, 56, 'Completa', 'Haloperidol, sin laxantes', ROJO, 244, 230)}
      ${caja(92, 50, 'En ambas: octreótida', 'Ayuno al inicio, líquidos y analgesia', AZUL)}
      <text x="8" y="172" font-size="15" font-weight="700" fill="var(--ink)">2. ¿Cuántos niveles?</text>
      ${caja(182, 56, 'Uno, en el colon', 'Endoprótesis', VERDE, 6, 230)}
      ${caja(182, 56, 'Varios', 'Tratamiento médico', AMBAR, 244, 230)}
      <text x="8" y="262" font-size="13.5" fill="var(--ink)">Vómito que persiste: gastrostomía para descargar.</text>
    </svg>`
  }
};
