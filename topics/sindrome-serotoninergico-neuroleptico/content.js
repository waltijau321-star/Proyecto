// topics/sindrome-serotoninergico-neuroleptico/content.js - Síndrome serotoninérgico y síndrome neuroléptico maligno en adultos.
// La ficha breve de neuroléptico maligno, con su calculadora de gravedad, está en `esquizofrenia`. Aquí se distinguen los dos y se tratan en urgencias.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] Boyer y Shannon, NEJM 2005 (PDF del repo), [2] Chiew e Isbister 2025, [3] Berman 2011 (PDF del repo).
//   Pasajes leídos: [4] secciones y recomendaciones de neuroléptico maligno, [5] diagnóstico diferencial y manejo, [6] incidencia y manejo,
//   [7] resumen de resultados, [8] tabla 1 (incidencias),
//   [9] resumen.
// Avisos sobre las fuentes:
//   - Ciproheptadina: [1] la recomienda aunque admite que su eficacia no está demostrada. [2] no encontró prueba concluyente en humanos y
//     prioriza el soporte. Aquí es una opción en el cuadro moderado, después de benzodiacepina y soporte. Decisión de Walter, 27 dic 2026.
//   - Relajante e intubación: [1] y [5] los ponen por encima de 41,1 °C. [2] actúa desde más de 39 °C con agitación, conciencia alterada,
//     rigidez o falta de respuesta. Aquí se sigue [2], que es más reciente y más temprano, y se dice de dónde sale cada cifra.
//   - Hunter: [1] lo prefiere (sensibilidad de 84 % y especificidad de 97 %). [2] avisa que se hizo con sobredosis y da falsos positivos en
//     pacientes graves con dosis estables. La calculadora usa el criterio y añade el ajuste de [2] según la exposición.
//   - Ondansetrón y metoclopramida: [1] los pone en su tabla de serotoninérgicos. [2] dice que no elevan la serotonina del cerebro.
//   - Bromocriptina y dantroleno: las dosis son de [3]. [4] los reserva para casos moderados o graves y pide cautela por la mala evidencia.
//   - Anticolinérgicos en el neuroléptico maligno: [4] pide suspenderlos. La guía japonesa, citada en `esquizofrenia`, avisa que retirarlos
//     puede empeorar el cuadro. Por eso se decide con psiquiatría.
//   - Reinicio del antipsicótico: [4], al menos 2 semanas desde que se resolvió. [3], unas 2 semanas si era oral y 6 si era de depósito.

export const meta = {
  id: 'sindrome-serotoninergico-neuroleptico',
  titulo: 'Síndrome serotoninérgico y neuroléptico maligno',
  accent: '#7a3d5a'
};

export const definicionText = `<p style="margin:0 0 14px;">Son dos urgencias causadas por fármacos. Las dos dan <strong>fiebre, confusión, sudor, taquicardia y músculos anormales</strong>, pero el mecanismo es opuesto.</p>
<p style="margin:0 0 14px;">En el <strong>síndrome serotoninérgico</strong> sobra serotonina. Empieza en horas y el paciente está acelerado: tiembla, tiene reflejos muy vivos, clonus y diarrea.</p>
<p style="margin:0 0 14px;">En el <strong>síndrome neuroléptico maligno</strong> falta el efecto de la dopamina. Avanza en días y el paciente está frenado: rígido, lento y callado.</p>
<p style="margin:0;">En los dos, lo que salva es lo mismo: <strong>suspender el fármaco, enfriar, sedar y dar soporte</strong>. No hay que esperar a saber cuál es.</p>`;
export const definicionCite = [1, 2, 3];

export const bibliografia = [
  'Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med. 2005;352(11):1112-1120. doi:10.1056/NEJMra041867',
  'Chiew AL, Isbister GK. Management of serotonin syndrome (toxicity). Br J Clin Pharmacol. 2025;91(3):654-661. doi:10.1111/bcp.16152',
  'Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011;1(1):41-47. doi:10.1177/1941875210386491',
  'Rogers JP, Oldham MA, Fricchione G, Northoff G, Ellen Wilson J, Mann SC, et al. Evidence-based consensus guidelines for the management of catatonia: recommendations from the British Association for Psychopharmacology. J Psychopharmacol. 2023;37(4):327-369. doi:10.1177/02698811231158232',
  'Scotton WJ, Hill LJ, Williams AC, Barnes NM. Serotonin syndrome: pathophysiology, clinical features, management, and potential future directions. Int J Tryptophan Res. 2019;12:1178646919873925. doi:10.1177/1178646919873925',
  'Wali HA. Linezolid and serotonin syndrome. J Int Med Res. 2025;53(2):3000605251315355. doi:10.1177/03000605251315355',
  'Chen A, Bae M. Lorazepam in managing atypical neuroleptic malignant syndrome: a systematic review of case reports. West J Emerg Med. 2025;26(5):1446-1453. doi:10.5811/westjem.41514',
  'Prakash S, Shah CS, Prakash A. Serotonin syndrome controversies: a need for consensus. World J Crit Care Med. 2024;13(2):94707. doi:10.5492/wjccm.v13.i2.94707',
  'Rosenberg H, Pollock N, Schiemann A, Bulger T, Stowell K. Malignant hyperthermia: a review. Orphanet J Rare Dis. 2015;10:93. doi:10.1186/s13023-015-0310-1'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Serotoninérgico: acelerado',
      tituloB: 'Neuroléptico maligno: frenado',
      compensada: 'Empieza en horas, tras sumar o subir un serotoninérgico. Temblor, reflejos muy vivos y clonus, sobre todo en las piernas. Pupilas grandes, diarrea y ruidos intestinales aumentados.',
      descompensada: 'Avanza en 1 a 3 días, tras un antipsicótico o metoclopramida. Rigidez pareja en todo el cuerpo, «en tubo de plomo», con movimientos lentos y mutismo. Pupilas normales y reflejos lentos.'
    },
    laboratorio: [
      { prueba: 'CK, potasio y creatinina', utilidad: 'Buscan músculo roto y daño del riñón en los dos cuadros. Repetirlos mientras siga rígido o con fiebre.' },
      { prueba: 'Gasometría', utilidad: 'Busca acidosis metabólica y retención de CO2 si la rigidez del tórax no lo deja respirar.' },
      { prueba: 'Biometría, transaminasas y coagulación', utilidad: 'La leucocitosis es común en el neuroléptico maligno, pero no lo distingue de una infección. Las plaquetas y los tiempos buscan coagulación intravascular.' },
      { prueba: 'Cultivos y punción lumbar', utilidad: 'Si hay sospecha de infección. El líquido suele ser normal en el neuroléptico maligno.' },
      { prueba: 'Serotonina en sangre', utilidad: 'No sirve. Ningún estudio confirma el síndrome serotoninérgico.' }
    ],
    no_invasivos: [
      { metodo: 'Buscar clonus', interpretacion: 'Flexionar el pie de golpe y mantenerlo. Cuenta si aparecen sacudidas rítmicas. Mirar también si los ojos oscilan solos.', cutoff: 'El clonus es el signo que más orienta a serotonina' },
      { metodo: 'Criterios de Hunter (calculadora disponible)', interpretacion: 'Se aplican solo si recibió un serotoninérgico en las últimas 5 semanas.', cutoff: 'Basta una combinación positiva' },
      { metodo: 'Temperatura central', interpretacion: 'Medirla de forma continua. Si sube rápido, el cuadro es grave.', cutoff: 'Más de 39 °C con rigidez: preparar la vía aérea' }
    ],
    imagen: [
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Descarta otra causa si hay un signo focal, un golpe o convulsiones. En estos dos cuadros suele ser normal.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Primero se decide <strong>qué tan grave es</strong> y después cuál de los dos es. La gravedad la marcan la temperatura, la rigidez y la respiración. La CK alta ayuda a vigilar, pero no decide sola.',
    escalas: [
      { nombre: 'Criterios de Hunter (calculadora disponible)', componentes: 'Clonus · agitación · sudor · temblor · reflejos · tono · temperatura', formula: 'Exposición a un serotoninérgico más una de cinco combinaciones.', interpretacion: 'Sensibilidad de 84 % y especificidad de 97 % en sobredosis. En un paciente grave con dosis estables da falsos positivos.' },
      { nombre: '¿Serotonina o dopamina? (calculadora disponible)', componentes: 'Fármaco · inicio · tono · reflejos · intestino · pupilas', formula: 'Cuenta los datos a favor de cada lado.', interpretacion: 'Ordena la exploración. No es una escala validada.' },
      { nombre: 'Gravedad serotoninérgica (calculadora disponible)', componentes: 'Temperatura · rigidez · conciencia · respiración', formula: 'Leve, moderada o grave.', interpretacion: 'Grave: más de 39 °C con rigidez, conciencia alterada o sin respuesta al enfriar.' },
      { nombre: 'Dosis en el neuroléptico maligno (calculadora disponible)', componentes: 'Gravedad · peso · verapamilo o diltiazem', formula: 'Dantroleno: de 1 a 2,5 mg/kg y luego 1 mg/kg cada 6 horas. Máximo de 10 mg/kg al día.', interpretacion: 'Leve: menos de 38 °C y pulso menor de 100. Moderado: de 38 a 40 °C y de 100 a 120. Grave: más de 40 °C y más de 120.' },
      { nombre: '¿Ya se puede reiniciar el antipsicótico? (calculadora disponible)', componentes: 'Presentación · días desde que se resolvió', formula: 'Al menos 14 días si era oral y 42 si era de depósito.', interpretacion: 'Con otro fármaco, dosis baja y subida lenta.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Llega con fiebre y rigidez: los primeros minutos', color: '#8c2e3a',
      figura: 'primeros-minutos',
      definicion: 'Fiebre, confusión y rigidez en alguien que toma psicofármacos. Se trata antes de ponerle nombre.',
      clinica: 'Temperatura central, reflejos, clonus, tono, pupilas, piel y ruidos intestinales. Ver si el tórax rígido lo deja respirar.',
      criterios_dx: 'Es urgente con cualquiera de estos: más de 39 °C, temperatura que sube rápido, rigidez del tronco, conciencia baja o respiración difícil.',
      laboratorio: 'Glucosa capilar, CK, potasio, creatinina, gasometría, transaminasas, coagulación y electrocardiograma. Cultivos si puede haber infección.',
      dx_diferencial: 'Sepsis, meningitis, encefalitis, golpe de calor, abstinencia, tormenta tiroidea, cocaína y anfetaminas.',
      tx_medico: 'Suspender serotoninérgicos y bloqueadores de dopamina. Oxígeno, líquidos y monitor. Enfriar con agua rociada y ventilador, hielo o inmersión.',
      tx_farmacologico: 'Benzodiacepina por vena, ajustada hasta que ceda la agitación. No dar paracetamol para bajar la temperatura: el calor viene del músculo.',
      criterios_uci: 'Más de 39 °C con agitación, conciencia alterada o rigidez: intubar y relajar pronto. Boyer ponía el corte en 41,1 °C.',
      criterios_tips: 'No dar haloperidol para calmarlo. No sujetarlo: forcejear produce más calor y acidosis.',
      algoritmo: ['Temperatura central y vía aérea', 'Suspender los dos tipos de fármaco', 'Enfriar', 'Benzodiacepina por vena', 'Buscar infección', 'Después, decidir cuál es']
    },
    {
      nombre: '¿Cuál de los dos es?', color: '#7a3d5a',
      figura: 'comparacion',
      definicion: 'Se distinguen con tres datos: qué fármaco cambió, en cuánto tiempo empezó y cómo están los reflejos.',
      clinica: 'Preguntar por todo lo que tomó en 5 semanas: recetas, jarabes para la tos, suplementos, drogas y lo que le pusieron en el hospital.',
      criterios_dx: 'Horas, clonus y diarrea: serotonina. Días, rigidez pareja y mutismo: neuroléptico maligno.',
      laboratorio: 'CK alta y leucocitosis apoyan neuroléptico maligno. No lo confirman: el serotoninérgico grave también rompe músculo.',
      dx_diferencial: 'La rigidez intensa puede tapar el clonus y los reflejos. En ese caso, la historia del fármaco pesa más que la exploración.',
      tx_medico: 'Si no queda claro, dar solo lo que sirve a los dos: suspender, enfriar, benzodiacepina y soporte.',
      tx_farmacologico: 'Con duda, no dar clorpromazina, bromocriptina ni dantroleno como prueba. La clorpromazina empeora el neuroléptico maligno y la bromocriptina, el serotoninérgico.',
      criterios_tips: 'No usar la respuesta a la ciproheptadina para confirmar el diagnóstico. Eso no se ha demostrado.',
      algoritmo: ['¿Qué fármaco cambió?', '¿Horas o días?', '¿Hay clonus?', '¿Diarrea o intestino quieto?', 'Con duda: soporte']
    },
    {
      nombre: 'Síndrome serotoninérgico', color: '#a8562a',
      definicion: 'Efecto tóxico por exceso de serotonina en el cerebro. No es una alergia ni una rareza: es previsible por lo que se tomó.',
      fisiopatologia: 'Se produce más serotonina, se destruye menos o se recaptura menos. Al principio da temblor y ansiedad. Si sube mucho, activa los receptores 5-HT2A y aparece la hipertermia.',
      epidemiologia: 'Ocurre en cerca de 15 % de las sobredosis de un solo antidepresivo ISRS, sin llegar a ser grave. Con un IMAO más un ISRS, en casi la mitad.',
      factores_riesgo: ['Combinar un IMAO con otro serotoninérgico', 'Sobredosis', 'Iniciar o subir la dosis', 'Sumar un inhibidor de CYP2D6 o CYP3A4 a un ISRS', 'Fluoxetina en las últimas 5 semanas'],
      clinica: 'Tres grupos de signos: mente (agitación, delirium), cuerpo (sudor, taquicardia, pupilas grandes, diarrea) y músculo (temblor, reflejos vivos, clonus). No siempre están los tres.',
      criterios_dx: 'Es clínico. Hace falta un serotoninérgico más una de las combinaciones de Hunter. En 6 de cada 10 pacientes, los signos aparecen en las primeras 6 horas.',
      laboratorio: 'Ninguno lo confirma. CK, potasio, creatinina, gasometría y coagulación buscan daño en los casos graves.',
      dx_diferencial: 'Neuroléptico maligno, anticolinérgicos, hipertermia maligna, abstinencia, sepsis, meningitis y efecto adverso leve del antidepresivo.',
      tx_medico: 'Suspender todo serotoninérgico, dar líquidos y enfriar. La mayoría mejora en 24 horas. Tarda más si el fármaco dura mucho en el cuerpo.',
      tx_farmacologico: 'Benzodiacepina desde los casos leves. La ciproheptadina es opcional en los moderados y no sustituye al soporte.',
      criterios_uci: 'Temperatura que sube, rigidez del tronco, choque, convulsiones o respiración difícil.',
      criterios_tips: 'No atribuir todo temblor con diarrea a ansiedad. Tampoco subir el antidepresivo porque «está más inquieto».',
      pronostico: 'Es bueno si se reconoce temprano. Puede empeorar en horas aunque parezca leve al llegar.',
      algoritmo: ['¿Serotoninérgico en 5 semanas?', '¿Hunter positivo?', 'Suspender', 'Benzodiacepina', 'Medir la gravedad', 'Vigilar que no avance']
    },
    {
      nombre: 'Criterios de Hunter y sus trampas', color: '#8a6a2e',
      figura: 'hunter',
      definicion: 'Cinco combinaciones de signos. Con una sola y un serotoninérgico reciente, el diagnóstico es probable.',
      epidemiologia: 'En 309 pacientes de terapia intensiva, 24 cumplieron el criterio. Casi todos tenían otra explicación, como sepsis.',
      criterios_dx: 'Clonus espontáneo. Clonus provocado u ocular, con agitación o sudor. Temblor con reflejos vivos. Tono alto, más de 38 °C y clonus ocular o provocado.',
      dx_diferencial: 'Con una dosis estable de meses, temblor y reflejos vivos no bastan. Ahí se pide clonus espontáneo u ocular, o rigidez con fiebre y clonus.',
      tx_medico: 'Preguntar qué tan probable era antes de explorar. Alta: sobredosis o dos serotoninérgicos. Media: inicio o aumento. Baja: dosis estable.',
      criterios_tips: 'No descartarlo porque falte el clonus en un paciente muy rígido que tomó un IMAO. La rigidez con fiebre ya es un signo de gravedad.',
      pronostico: 'El ondansetrón bloquea la serotonina fuera del cerebro. Por sí solo no explica el cuadro, aunque aparezca en listas antiguas.',
      algoritmo: ['¿Qué tan probable era?', 'Buscar clonus en tobillo y ojos', '¿Cumple una combinación?', 'Descartar otra causa']
    },
    {
      nombre: 'Combinaciones que provocan síndrome serotoninérgico', color: '#6b5a2e',
      definicion: 'Las graves casi siempre juntan un IMAO con otro fármaco que eleva la serotonina.',
      factores_riesgo: ['IMAO con ISRS o venlafaxina', 'IMAO con meperidina o dextrometorfano', 'Moclobemida en sobredosis con un ISRS', 'MDMA (éxtasis) con un IMAO', 'Tramadol con venlafaxina y mirtazapina', 'Hierba de San Juan con un antidepresivo'],
      clinica: 'Preguntar por jarabe para la tos, tramadol, suplementos y drogas. Mucha gente no los menciona porque no los considera medicamentos.',
      criterios_dx: 'Sospecharlo si los signos empiezan pocas horas después de añadir, subir o combinar.',
      dx_diferencial: 'El fentanilo con un antidepresivo casi nunca lo causa: menos de 1 de cada 1000 en una serie de 4538 pacientes. No por eso hay que negar la analgesia.',
      tx_medico: 'Anotar en el expediente la combinación culpable y avisar a quien receta cada fármaco.',
      criterios_tips: 'No iniciar un IMAO sin revisar qué tomó antes. La fluoxetina deja un metabolito activo y puede interactuar hasta 5 semanas después.',
      prevencion: 'Usar una sola farmacia o llevar la lista completa. Antes de sumar un serotoninérgico, revisar si ya toma otro.',
      algoritmo: ['Lista completa de 5 semanas', '¿Hay un IMAO?', '¿Hay dos serotoninérgicos?', 'Retirar el que menos falta haga']
    },
    {
      nombre: 'Linezolid en quien toma antidepresivo', color: '#3d5a73',
      definicion: 'El linezolid es un antibiótico que también inhibe la monoaminooxidasa, de forma débil y reversible.',
      epidemiologia: 'El riesgo real es bajo. En 1134 pacientes mayores con linezolid, menos de 0,5 % tuvo el síndrome, y no fue más común en los 215 con antidepresivo.',
      clinica: 'Vigilar temblor, agitación, diarrea y clonus, sobre todo en los primeros días.',
      criterios_dx: 'Los mismos criterios de Hunter. En un paciente séptico, la fiebre y la taquicardia solas no cuentan.',
      laboratorio: 'No hay una prueba que lo prevea. Biometría durante el tratamiento: el linezolid también baja las células de la sangre.',
      tx_medico: 'Si hay otro antibiótico igual de bueno, usarlo. Si el linezolid hace falta, no retrasarlo: vigilar y explorar cada día.',
      tx_farmacologico: 'Si aparecen signos, suspender el linezolid y el antidepresivo. Dar benzodiacepina y cambiar de antibiótico.',
      criterios_tips: 'No suspender el antidepresivo de golpe solo por precaución sin pesar el riesgo de recaída y de abstinencia.',
      algoritmo: ['¿Hay otra opción?', 'Avisar al equipo', 'Buscar clonus cada día', 'Con signos: suspender los dos']
    },
    {
      nombre: 'Serotoninérgico leve o moderado', color: '#3f6b52',
      figura: 'escalera',
      definicion: 'Leve: temblor y reflejos vivos, sin fiebre. Moderado: más agitación, clonus, taquicardia y algo de fiebre.',
      clinica: 'Revisar cada hora temperatura, tono y conciencia. Lo que alarma es el cambio, no solo la cifra de llegada.',
      criterios_dx: 'Sin rigidez del tronco, con temperatura de 39 °C o menos y con respiración normal.',
      laboratorio: 'CK, potasio y creatinina si hay fiebre, rigidez o clonus sostenido.',
      tx_medico: 'Suspender o bajar el fármaco, dar líquidos y mantener un lugar tranquilo. El moderado se ingresa.',
      tx_farmacologico: 'Benzodiacepina para la agitación. Si sigue moderado: ciproheptadina, 12 mg por boca o sonda y luego 2 mg cada 2 horas si hay síntomas. Máximo de 32 mg en 24 horas.',
      criterios_uci: 'Más de 39 °C, rigidez nueva o confusión que avanza.',
      criterios_tips: 'No usar propranolol: baja la presión y esconde la taquicardia que sirve para vigilar.',
      pronostico: 'Suele ceder en 24 horas. Una fuente permite el alta tras 6 horas con signos vitales y mente normales, sin clonus ni reflejos vivos.',
      algoritmo: ['Suspender', 'Benzodiacepina', 'Reexplorar cada hora', 'Moderado: ingreso', 'Valorar ciproheptadina', 'Sube la temperatura: tratar como grave']
    },
    {
      nombre: 'Serotoninérgico grave', color: '#8c2e3a',
      definicion: 'Hipertermia que sube rápido con rigidez, sobre todo del tronco. Mata por el calor y por no poder respirar.',
      fisiopatologia: 'El músculo contraído produce el calor. Por eso baja al relajar el músculo, no con antipiréticos.',
      epidemiologia: 'Es raro. En 1010 casos de un registro de toxicología, 3 % pasó de 40 °C y 14 % tuvo rigidez.',
      clinica: 'Rigidez que oculta el clonus, delirium, sudor intenso, presión que sube y luego cae.',
      criterios_dx: 'Más de 39 °C con rigidez, conciencia alterada o sin respuesta a las primeras medidas.',
      laboratorio: 'CK, potasio, gasometría, creatinina, transaminasas y coagulación, repetidos cada pocas horas.',
      dx_diferencial: 'Neuroléptico maligno, hipertermia maligna, golpe de calor, sepsis y cocaína. El manejo inicial es el mismo.',
      tx_medico: 'Enfriar de forma activa, dar líquidos y corregir el potasio. Mantener la sedación y la relajación hasta que ceda: quitarlas antes puede devolver la fiebre.',
      tx_farmacologico: 'Benzodiacepina por vena. Relajante no despolarizante, como vecuronio, con intubación. Presión alta: esmolol o nitroprusiato. Presión baja por un IMAO: norepinefrina en dosis baja, no dopamina.',
      criterios_uci: 'Todos. Con más de 41,1 °C, relajar e intubar de inmediato.',
      criterios_tips: 'No usar succinilcolina: el potasio puede estar alto. Tampoco fentanilo para sedar, porque puede sumar serotonina.',
      pronostico: 'En una serie de 288 casos probables murieron 8. No se demostró que la ciproheptadina cambiara el resultado.',
      algoritmo: ['Vía aérea', 'Benzodiacepina', 'Enfriar', 'Relajar e intubar', 'Vasopresor directo', 'No retirar pronto la relajación']
    },
    {
      nombre: 'Ciproheptadina: qué esperar', color: '#4a5a8c',
      modalLabels: { criterios_dx: 'A quién' },
      definicion: 'Antihistamínico que también bloquea receptores de serotonina. Solo existe por vía oral.',
      epidemiologia: 'En un registro de 1010 casos la recibió 15 %. La benzodiacepina se usó en 67 %.',
      criterios_dx: 'Candidato: cuadro moderado, con diagnóstico claro, que sigue sintomático después de benzodiacepina y soporte.',
      tx_medico: 'Triturar las tabletas y darlas por sonda si no puede tragar. Vigilar sueño y presión baja.',
      tx_farmacologico: '12 mg, luego 2 mg cada 2 horas si continúan los síntomas. Después, 8 mg cada 6 horas. Máximo de 32 mg en 24 horas.',
      dx_diferencial: 'La mejoría puede deberse a que duerme al paciente o a que el cuadro cede solo en un día.',
      criterios_tips: 'No retrasar el enfriamiento ni la intubación por buscarla. No es un antídoto que salve la vida.',
      pronostico: 'De 288 casos probables, 68 la recibieron. No hubo relación con menos daño grave ni con menos hospitalización.',
      algoritmo: ['Soporte y benzodiacepina primero', '¿Sigue moderado?', '12 mg', 'Revalorar cada 2 horas']
    },
    {
      nombre: 'Síndrome neuroléptico maligno', color: '#5a3a6b',
      definicion: 'Reacción rara y grave por bloqueo o falta brusca de dopamina. Da rigidez, fiebre, confusión y signos vitales inestables.',
      fisiopatologia: 'Sin dopamina, el músculo se pone rígido y produce calor, y el cerebro regula mal la temperatura. El músculo se rompe y daña el riñón.',
      epidemiologia: 'Entre 2 y 3 de cada 10 000 pacientes en reportes recientes. Dos tercios aparecen en las primeras 1 a 2 semanas y casi todos en 30 días.',
      factores_riesgo: ['Inicio o aumento rápido', 'Haloperidol y otros potentes', 'Inyectable de depósito', 'Varios antipsicóticos a la vez', 'Litio asociado', 'Deshidratación, calor o agotamiento', 'Catatonia o un episodio previo'],
      clinica: 'Suele empezar con rigidez. En horas aparece fiebre y después cambia la conciencia. Sudor, taquicardia, presión que sube y baja, saliva y dificultad para tragar.',
      criterios_dx: 'Es de exclusión. Rigidez y fiebre con un bloqueador de dopamina, más dos datos: sudor, disfagia, temblor, incontinencia, confusión, mutismo, taquicardia, presión inestable, leucocitosis o CK alta.',
      laboratorio: 'CK, creatinina, potasio, gasometría, biometría y hierro. Lo esperado es CK alta, leucocitosis y hierro bajo. Ninguno es específico.',
      imagen: 'Tomografía si puede haber otra causa. El líquido cefalorraquídeo y la imagen suelen ser normales.',
      dx_diferencial: 'Síndrome serotoninérgico, catatonia maligna, meningitis, encefalitis, golpe de calor, abstinencia y estado epiléptico.',
      tx_medico: 'Suspender el bloqueador de dopamina: es lo que más mejora la supervivencia. Líquidos, enfriar, cuidar la deglución y prevenir trombosis.',
      tx_farmacologico: 'Se decide por gravedad: lorazepam primero, bromocriptina en el moderado y dantroleno en el grave.',
      criterios_uci: 'Casos moderados y graves, CK muy alta, falla renal, potasio alto o mala respiración.',
      criterios_tips: 'El error que mata es dar más antipsicótico porque está agitado. Los atípicos también lo causan, a veces con poca rigidez o poca fiebre.',
      pronostico: 'Muere menos de 10 %. Con soporte, la recuperación tarda en promedio de 7 a 10 días, y más con inyectables de depósito.',
      algoritmo: ['¿Bloqueador de dopamina?', 'Suspenderlo', 'Enfriar y líquidos', 'CK, potasio y riñón', 'Buscar infección', 'Medir la gravedad']
    },
    {
      nombre: 'Antieméticos y otros culpables escondidos', color: '#2e6b6b',
      definicion: 'No solo los antipsicóticos bloquean la dopamina. También lo hacen varios fármacos para el vómito y el movimiento.',
      factores_riesgo: ['Metoclopramida', 'Prometazina', 'Droperidol', 'Proclorperazina', 'Tetrabenazina'],
      clinica: 'Buscar en la hoja de enfermería lo que se dio «por razón necesaria» en los últimos días.',
      criterios_dx: 'Son los mismos datos: rigidez, fiebre y confusión. Lo que cambia es que nadie sospecha del antiemético.',
      laboratorio: 'CK, potasio y creatinina, igual que con un antipsicótico.',
      tx_medico: 'Suspenderlo y escribirlo como contraindicado en la hoja, para que otro turno no lo repita.',
      tx_farmacologico: 'Si hay vómito, elegir un antiemético que no bloquee la dopamina, como ondansetrón, después de revisar el QT.',
      criterios_tips: 'No dar metoclopramida a quien ya tuvo un neuroléptico maligno.',
      algoritmo: ['Revisar lo administrado', 'Suspender', 'Bloquear la reindicación', 'Manejo según gravedad']
    },
    {
      nombre: 'Suspensión brusca del antiparkinsoniano', color: '#6b4a2e',
      definicion: 'Quitar de golpe la levodopa o un agonista puede dar el mismo cuadro, sin haber recibido un antipsicótico.',
      clinica: 'Persona con Parkinson que ingresa por otra causa, queda en ayuno y a los días está rígida, con fiebre y confusa.',
      factores_riesgo: ['Ayuno o sonda sin plan para la levodopa', 'Cambio rápido entre agonistas', 'Suspensión de amantadina', 'Infección o deshidratación'],
      criterios_dx: 'Rigidez y fiebre después de suspender o bajar un dopaminérgico, sin otra causa que lo explique.',
      laboratorio: 'CK, potasio, creatinina y búsqueda de infección, que puede ser la causa del ingreso y del ayuno.',
      dx_diferencial: 'Sepsis o empeoramiento del Parkinson por la misma infección.',
      tx_medico: 'Reiniciar el fármaco cuanto antes, por sonda si no puede tragar, y dar el mismo soporte.',
      tx_farmacologico: 'Reponer el dopaminérgico que tomaba. No tratar la confusión con haloperidol ni el vómito con metoclopramida.',
      criterios_trasplante: 'Neurología desde el primer día, para ajustar la dosis y la vía.',
      prevencion: 'Escribir la levodopa con su horario desde el ingreso. El ayuno quirúrgico no es razón para suspenderla sin un plan.',
      algoritmo: ['¿Qué se dejó de dar?', 'Reiniciarlo hoy', 'Sonda si no traga', 'Soporte y CK']
    },
    {
      nombre: 'Neuroléptico maligno leve o moderado', color: '#8a5a2e',
      figura: 'gravedad-snm',
      definicion: 'Leve: rigidez ligera, menos de 38 °C y pulso menor de 100. Moderado: de 38 a 40 °C y pulso de 100 a 120.',
      criterios_dx: 'Si los datos no coinciden, manda el peor. Revalorar varias veces al día.',
      laboratorio: 'CK, potasio y creatinina cada día, y más seguido si suben.',
      tx_medico: 'Suspender el fármaco, dar líquidos y enfriar. El soporte solo puede bastar en estos casos.',
      tx_farmacologico: 'Probar lorazepam, de 1 a 2 mg por vena. En el moderado, considerar bromocriptina, 2,5 mg por boca o sonda 2 o 3 veces al día. Subir 2,5 mg cada 24 horas, hasta 45 mg al día. Seguir al menos 10 días, o de 2 a 3 semanas si era de depósito.',
      tx_intervencionista: 'Terapia electroconvulsiva si no mejora en 2 a 3 días.',
      criterios_uci: 'Moderado: cuidados intermedios o intensivos.',
      criterios_trasplante: 'Psiquiatría, también para decidir qué hacer con el anticolinérgico: la guía británica pide suspenderlo y la japonesa avisa que puede empeorar.',
      criterios_tips: 'No dar bromocriptina si aún puede ser un síndrome serotoninérgico.',
      pronostico: 'En casos atípicos, 5 de 6 mejoraron con lorazepam. Son reportes de casos y suelen publicarse los que salen bien.',
      algoritmo: ['Suspender', 'Líquidos y enfriar', 'Lorazepam', 'Moderado: ¿bromocriptina?', 'Sin mejoría en 2 a 3 días: electroconvulsiva']
    },
    {
      nombre: 'Neuroléptico maligno grave', color: '#7a1f2e',
      definicion: 'Rigidez intensa o coma, con más de 40 °C o pulso mayor de 120.',
      clinica: 'Vigilar respiración, orina oscura, ritmo cardiaco y sangrado.',
      criterios_dx: 'Basta uno de los tres datos en rango grave para tratarlo como grave.',
      laboratorio: 'CK, potasio, gasometría, creatinina y coagulación cada pocas horas.',
      tx_medico: 'Terapia intensiva, enfriamiento activo, líquidos y vigilancia de la orina.',
      tx_farmacologico: 'Probar lorazepam. Considerar dantroleno: de 1 a 2,5 mg/kg por vena, luego 1 mg/kg cada 6 horas, máximo de 10 mg/kg al día. Puede sumarse bromocriptina.',
      tx_intervencionista: 'Terapia electroconvulsiva temprana si hay riesgo alto o falla lo demás. Evitar succinilcolina si hay músculo roto.',
      criterios_uci: 'Todos los casos.',
      criterios_trasplante: 'Psiquiatría, terapia intensiva y nefrología si hay falla renal.',
      criterios_tips: 'Dantroleno no se junta con verapamilo ni diltiazem: potasio alto y colapso. Suspenderlo cuando ceda la rigidez, porque daña el hígado.',
      pronostico: 'En una revisión de 405 casos, dantroleno, bromocriptina y electroconvulsiva se asociaron a menos muertes solo en los graves.',
      algoritmo: ['Vía aérea y enfriar', '¿Verapamilo o diltiazem?', 'Lorazepam', 'Dantroleno por peso', 'Bromocriptina por sonda', 'Electroconvulsiva pronto']
    },
    {
      nombre: 'Otros cuadros que se parecen', color: '#4b6a7d',
      figura: 'otros-cuadros',
      definicion: 'Varias urgencias dan fiebre, confusión y músculos anormales. La piel, el intestino y los reflejos las separan.',
      clinica: 'Tocar la piel, oír el abdomen y buscar reflejos. Toma un minuto y orienta más que el laboratorio.',
      criterios_dx: 'Anticolinérgico: piel seca y roja, sin ruidos intestinales, reflejos normales. Hipertermia maligna: minutos después de un gas anestésico o succinilcolina. Golpe de calor: ambiente caliente, sin rigidez.',
      laboratorio: 'CK, gasometría, cultivos y función tiroidea según la sospecha.',
      dx_diferencial: 'Catatonia maligna: semanas de cambios de conducta antes de la rigidez. Puede ser imposible separarla del neuroléptico maligno.',
      tx_medico: 'Tratar la infección si no se puede descartar. No esperar a tener todos los resultados.',
      tx_farmacologico: 'Dantroleno sí es el tratamiento de la hipertermia maligna. La benzodiacepina ayuda en la catatonia.',
      criterios_tips: 'En la catatonia maligna también se suspenden los antipsicóticos.',
      algoritmo: ['¿Piel seca o sudada?', '¿Ruidos intestinales?', '¿Reflejos?', '¿Anestesia, calor o droga?', '¿Infección?']
    },
    {
      nombre: 'Rabdomiólisis y otras complicaciones', color: '#6a3f4b',
      definicion: 'El músculo rígido se rompe y libera potasio y mioglobina. Complica a los dos síndromes.',
      clinica: 'Orina oscura, dolor muscular, poca orina, arritmia, sangrado o desaturación.',
      criterios_dx: 'CK muy elevada con músculo rígido. La lesión renal se define por la creatinina y la orina.',
      laboratorio: 'CK, potasio, calcio, fósforo, creatinina, gasometría, plaquetas y tiempos de coagulación.',
      tx_medico: 'Líquidos por vena y tratar lo que mantiene la rigidez. Prevenir trombosis y broncoaspiración.',
      tx_farmacologico: 'Tratar el potasio alto sin esperar. El bicarbonato puede considerarse en algunos casos, con prueba débil.',
      tx_intervencionista: 'Hemodiálisis si hay falla renal con potasio o acidosis que no ceden.',
      criterios_uci: 'Potasio alto con cambios en el electrocardiograma, falla renal o sangrado.',
      criterios_tips: 'No usar succinilcolina para intubar.',
      algoritmo: ['CK y potasio', 'Electrocardiograma', 'Líquidos', 'Quitar la rigidez', '¿Diálisis?']
    },
    {
      nombre: 'Volver a dar el fármaco', color: '#3d6b6b',
      modalLabels: { criterios_dx: 'Cuándo se puede' },
      definicion: 'Muchos pacientes todavía necesitan un antipsicótico o un antidepresivo. Se puede, con espera y un plan.',
      epidemiologia: 'Cerca de 30 % repite el neuroléptico maligno al volver a un antipsicótico. La mayoría lo tolera si se hace con cuidado.',
      criterios_dx: 'Esperar al menos 2 semanas desde que se resolvió. Si era de depósito, al menos 6 semanas.',
      tx_medico: 'Comprobar que ya no hay fiebre, rigidez ni CK alta. Corregir deshidratación y agitación. Explicar a la familia qué signos obligan a volver.',
      tx_farmacologico: 'Antipsicótico atípico distinto, en dosis baja y con subida lenta. Antidepresivo: uno solo, en dosis baja, y solo si hace falta.',
      criterios_trasplante: 'Psiquiatría decide si se reinicia, cuál y cuándo.',
      criterios_tips: 'No usar un inyectable de depósito tras un neuroléptico maligno: si vuelve, no se puede retirar.',
      prevencion: 'Dejar escrito el fármaco culpable y la fecha en el expediente y en una tarjeta que lleve la persona. Reportarlo a farmacovigilancia.',
      algoritmo: ['¿Todavía lo necesita?', '¿Ya pasó el tiempo?', 'Otro fármaco, dosis baja', 'Subir lento', 'Revisar temperatura y rigidez']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Los dos cuadros pueden empeorar en horas. La exploración repetida vale más que un solo laboratorio.',
    parametros: [
      'Temperatura central, de forma continua si hay fiebre',
      'Rigidez, reflejos y clonus en cada revisión',
      'Conciencia y agitación',
      'Respiración, saturación y CO2 si hay rigidez del tronco',
      'CK, potasio y creatinina',
      'Orina por hora y su color',
      'Que nadie haya reindicado el fármaco culpable'
    ],
    criterios_uci_general: 'Más de 39 °C con rigidez o confusión, dificultad para respirar, potasio alto, falla renal, presión inestable o convulsiones.',
    criterios_tips_general: 'No dar haloperidol ni metoclopramida, no sujetar al paciente, no confiar en antipiréticos y no retirar pronto la sedación o la relajación.',
    criterios_trasplante_general: 'Toxicología o un centro de intoxicaciones desde el inicio. Psiquiatría en todos los casos. Terapia intensiva y nefrología según la gravedad.',
    prevencion: '<strong>Al ingreso</strong>, anotar todo lo que tomó en 5 semanas. <strong>Al alta</strong>, dejar claro qué fármaco no debe repetirse, con cuál no debe combinarse y qué signos obligan a volver.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [2]: "In those patients with a temperature >39°C with agitation, an altered level of consciousness, rigidity or not responding ... early paralysis
  // and intubation are essential". [1]: "There is no role for antipyretic agents"; "Physical restraints are ill-advised".
  'Llega con fiebre y rigidez: los primeros minutos': { criterios_dx: [2], laboratorio: [1, 3], dx_diferencial: [2, 3], tx_medico: [2], tx_farmacologico: [1, 2], criterios_uci: [1, 2], criterios_tips: [1] },
  // [1], tabla 2: <12 h contra 1 a 3 días, reflejos y ruidos. [1]: "a prudent course is to withhold antagonist therapy"; clorpromazina y bromocriptina.
  '¿Cuál de los dos es?': { definicion: [1], clinica: [1], criterios_dx: [1, 5], laboratorio: [1, 3], dx_diferencial: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1], criterios_tips: [2] },
  // [2]: 15 % con un solo inhibidor de la recaptura; "almost half" con IMAO. 30 % en 1 h y 60 % en 6 h.
  'Síndrome serotoninérgico': { definicion: [1], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], pronostico: [1, 5] },
  // [1], figura 4, sensibilidad y especificidad. [2], tabla 1 y estudio de 309 pacientes.
  'Criterios de Hunter y sus trampas': { definicion: [1], epidemiologia: [2], criterios_dx: [1, 2], dx_diferencial: [2], tx_medico: [2], criterios_tips: [2], pronostico: [2] },
  // [1], tabla 1. [2]: "Severe and life-threatening ST occurs almost exclusively in those ingesting a combination of MAOIs". [8], tabla 1: fentanilo con un
  // serotoninérgico, 4538 pacientes, 0,09 %.
  'Combinaciones que provocan síndrome serotoninérgico': { definicion: [2], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 2], dx_diferencial: [8], criterios_tips: [1] },
  // [6]: Bai, 1134 pacientes, 215 con antidepresivo, menos de 6 casos (<0,5 %).
  'Linezolid en quien toma antidepresivo': { definicion: [6], epidemiologia: [6], criterios_dx: [2, 6], laboratorio: [6], tx_farmacologico: [6] },
  // [1]: 12 mg, 2 mg cada 2 h. [6]: máximo de 32 mg en 24 h. [5]: alta tras 6 horas. [1]: propranolol no recomendado.
  'Serotoninérgico leve o moderado': { definicion: [1], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [1, 2, 5], tx_farmacologico: [1, 2, 6], criterios_tips: [1], pronostico: [1, 5] },
  // [1]: vecuronio, evitar succinilcolina, esmolol o nitroprusiato, aminas directas. [5]: evitar fentanilo. [2]: 29 y 140 de 1010; Nguyen, 8 muertes.
  'Serotoninérgico grave': { definicion: [2], fisiopatologia: [1], epidemiologia: [2], clinica: [1, 2], criterios_dx: [2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [1, 5], pronostico: [2] },
  // [2]: 153 (15 %) y 677 (67 %) de 1010; 68 de 288 y sin asociación.
  'Ciproheptadina: qué esperar': { definicion: [2], epidemiologia: [2], criterios_dx: [1, 2], tx_medico: [1, 5], tx_farmacologico: [1, 6], dx_diferencial: [2], criterios_tips: [2], pronostico: [2] },
  // [3], tabla 1 (criterios del DSM-IV). [4]: 0,02 a 0,03 %, menos de 10 %, 7 a 10 días.
  'Síndrome neuroléptico maligno': { definicion: [3, 4], fisiopatologia: [3], epidemiologia: [3, 4], factores_riesgo: [3, 4], clinica: [3], criterios_dx: [3], laboratorio: [3, 4], imagen: [3], dx_diferencial: [3, 4], tx_medico: [3, 4], tx_farmacologico: [4], criterios_tips: [4], pronostico: [3, 4] },
  // [3], tabla 2: metoclopramida, tetrabenazina, droperidol, prometazina; proclorperazina entre los típicos.
  'Antieméticos y otros culpables escondidos': { definicion: [3, 4], factores_riesgo: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [2, 3] },
  // [3]: "this medication is reinstituted as quickly as possible".
  'Suspensión brusca del antiparkinsoniano': { definicion: [3, 4], factores_riesgo: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3] },
  // [4], recomendaciones por gravedad y protocolo de lorazepam (tabla 9). [3]: dosis de bromocriptina. [7]: 5 de 6 atípicos.
  'Neuroléptico maligno leve o moderado': { definicion: [4], criterios_dx: [4], laboratorio: [3, 4], tx_medico: [4], tx_farmacologico: [3, 4], tx_intervencionista: [4], criterios_uci: [4], criterios_trasplante: [4], criterios_tips: [1], pronostico: [7] },
  // [3]: dosis de dantroleno. [4]: verapamilo y diltiazem; 405 casos.
  'Neuroléptico maligno grave': { definicion: [4], criterios_dx: [4], laboratorio: [3, 4], tx_medico: [3, 4], tx_farmacologico: [3, 4], tx_intervencionista: [4], criterios_uci: [4], criterios_tips: [3, 4], pronostico: [4] },
  // [1], tabla 2 y texto. [3], golpe de calor y catatonia letal. [4]: catatonia maligna sin antipsicóticos.
  // [9]: "Dantrolene sodium is a specific antagonist" en la hipertermia maligna.
  'Otros cuadros que se parecen': { definicion: [1, 3], clinica: [1], criterios_dx: [1, 3], laboratorio: [3], dx_diferencial: [3, 4], tx_medico: [3], tx_farmacologico: [4, 9], criterios_tips: [4] },
  // [3]: rabdomiólisis, coagulación intravascular, trombosis, aspiración, bicarbonato y hemodiálisis. [1]: succinilcolina.
  'Rabdomiólisis y otras complicaciones': { definicion: [3], criterios_dx: [3], laboratorio: [1, 3], tx_medico: [3, 4], tx_farmacologico: [3], tx_intervencionista: [3], criterios_tips: [1, 4] },
  // [4]: 30 % y 2 semanas desde la recuperación. [3]: 2 semanas oral y al menos 6 de depósito; usar otro neuroléptico.
  'Volver a dar el fármaco': { definicion: [3, 5], epidemiologia: [4], criterios_dx: [3, 4], tx_medico: [4], tx_farmacologico: [3, 4, 5] }
};

export const estigmasTitulo = 'Signos que orientan junto a la cama';
export const estigmas = [
  { s: 'Clonus del tobillo', p: 'Serotonina', desc: 'Sacudidas rítmicas al flexionar el pie de golpe. Es más claro en las piernas que en los brazos.' },
  { s: 'Clonus ocular', p: 'Serotonina', desc: 'Los ojos oscilan de lado a lado, sin que siga un objeto. Cuenta si hay agitación o sudor.' },
  { s: 'Rigidez en tubo de plomo', p: 'Falta de dopamina', desc: 'Resistencia pareja al mover cualquier articulación, en todo el cuerpo.' },
  { s: 'Rigidez del tronco con fiebre', p: 'Gravedad', desc: 'Puede impedir la respiración y ocultar el clonus. Preparar la vía aérea.' },
  { s: 'Mutismo y mirada fija', p: 'Falta de dopamina', desc: 'Está despierto, pero no habla ni se mueve. Pensar también en catatonia.' },
  { s: 'Abdomen ruidoso con diarrea', p: 'Serotonina', desc: 'En el cuadro anticolinérgico ocurre lo contrario: abdomen callado y retención de orina.' },
  { s: 'Piel seca, roja y caliente', p: 'Anticolinérgico', desc: 'En los dos síndromes de este tema, la piel suele estar sudada.' }
];

export const escalaRefs = {
  'Criterios de Hunter (calculadora disponible)': [1, 2],
  '¿Serotonina o dopamina? (calculadora disponible)': [1, 3],
  'Gravedad serotoninérgica (calculadora disponible)': [1, 2],
  'Dosis en el neuroléptico maligno (calculadora disponible)': [3, 4],
  '¿Ya se puede reiniciar el antipsicótico? (calculadora disponible)': [3, 4]
};
export const escalaCalc = {
  'Criterios de Hunter (calculadora disponible)': 'hunterSerotonina',
  '¿Serotonina o dopamina? (calculadora disponible)': 'serotoninaODopamina',
  'Gravedad serotoninérgica (calculadora disponible)': 'gravedadSerotonina',
  'Dosis en el neuroléptico maligno (calculadora disponible)': 'dosisSnm',
  '¿Ya se puede reiniciar el antipsicótico? (calculadora disponible)': 'reinicioAntipsicotico'
};

export const compGroups = [
  { title: 'Lo primero', items: ['Llega con fiebre y rigidez: los primeros minutos', '¿Cuál de los dos es?', 'Otros cuadros que se parecen'] },
  { title: 'Sobra serotonina', items: ['Síndrome serotoninérgico', 'Criterios de Hunter y sus trampas', 'Combinaciones que provocan síndrome serotoninérgico', 'Linezolid en quien toma antidepresivo', 'Serotoninérgico leve o moderado', 'Serotoninérgico grave', 'Ciproheptadina: qué esperar'] },
  { title: 'Falta dopamina', items: ['Síndrome neuroléptico maligno', 'Antieméticos y otros culpables escondidos', 'Suspensión brusca del antiparkinsoniano', 'Neuroléptico maligno leve o moderado', 'Neuroléptico maligno grave'] },
  { title: 'Complicaciones y después', items: ['Rabdomiólisis y otras complicaciones', 'Volver a dar el fármaco'] }
];

export const complicacionesIntro = 'Diecisiete fichas, desde los primeros minutos hasta volver a dar el fármaco. Son para adultos. La vigilancia de los antipsicóticos y sus otros efectos se explica en el tema de esquizofrenia.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Qué lo provoca o lo favorece',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Terapia intensiva',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'El diagnóstico es clínico y sale de tres preguntas: <strong>¿qué fármaco cambió?, ¿en cuánto tiempo empezó? y ¿cómo están los reflejos?</strong> El laboratorio mide el daño, no distingue los dos cuadros.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Distinguirlos' },
  { id: 'clasificacion', label: 'Escalas y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Fiebre, confusión y rigidez', color: '#7a3d5a', target: 'definicion' },
  branches: [
    { title: 'Tratar ya', sub: 'Sin saber cuál es', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Suspender', sub: 'Los dos tipos de fármaco', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Enfriar', sub: 'No sirven antipiréticos', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Benzodiacepina', sub: 'No haloperidol', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Sobra serotonina', sub: 'Horas, acelerado', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Clonus', sub: 'Criterios de Hunter', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Más de 39 °C y rígido', sub: 'Intubar y relajar', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Falta dopamina', sub: 'Días, frenado', color: '#5a3a6b', target: 'diagnostico', leaves: [
      { title: 'Rigidez pareja', sub: 'CK, potasio y riñón', color: '#6a3f4b', target: 'diagnostico' },
      { title: 'Según gravedad', sub: 'Lorazepam y algo más', color: '#7a1f2e', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 5], laboratorio: [1, 3], no_invasivos: [1, 2] };
export const clasificacionCite = [2, 4];
export const seguimientoCite = [1, 2, 4];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', NARANJA = '#a8562a', MORADO = '#5a3a6b';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (i, dato, a, b) => `
  ${i % 2 ? '' : `<rect x="6" y="${52 + i * 34}" width="468" height="34" fill="var(--panel)"/>`}
  <text x="14" y="${74 + i * 34}" font-size="13.5" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="112" y="${74 + i * 34}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="300" y="${74 + i * 34}" font-size="13.5" fill="var(--ink)">${b}</text>`;
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const cuadro = (y, t, color, a, b) => `
  <rect x="6" y="${y}" width="468" height="76" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="76" rx="2" fill="${color}"/>
  <text x="22" y="${y + 22}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 44}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="22" y="${y + 64}" font-size="13.5" fill="var(--ink)">${b}</text>`;

export const figuras = {
  'primeros-minutos': {
    titulo: 'Lo que sirve en los dos',
    fuente: 'Boyer 2005 y Chiew 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 304" role="img" aria-labelledby="pm-title pm-desc">
      <title id="pm-title">Primeros pasos ante fiebre y rigidez por fármacos</title>
      <desc id="pm-desc">Uno: suspender serotoninérgicos y bloqueadores de dopamina. Dos: enfriar de forma activa. Tres: benzodiacepina por vena. Cuatro: con más de 39 grados y rigidez, relajar e intubar. No dar haloperidol, no sujetar y no confiar en antipiréticos.</desc>
      ${caja(6, 58, '1. Suspender', 'Serotoninérgicos y bloqueadores de dopamina', AZUL)}
      ${caja(72, 58, '2. Enfriar', 'Agua rociada y ventilador, hielo o inmersión', AZUL)}
      ${caja(138, 58, '3. Benzodiacepina por vena', 'Hasta que ceda la agitación', VERDE)}
      ${caja(204, 58, '4. ¿Más de 39 °C y rígido?', 'Relajar e intubar pronto', ROJO)}
      <text x="8" y="288" font-size="13.5" fill="var(--ink)">No: haloperidol, sujeción ni antipiréticos para enfriar.</text>
    </svg>`
  },
  'comparacion': {
    titulo: 'Acelerado o frenado',
    fuente: 'Boyer 2005 y Berman 2011 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Comparación entre síndrome serotoninérgico y neuroléptico maligno</title>
      <desc id="cp-desc">Serotoninérgico: antidepresivo, IMAO o tramadol; empieza en menos de 12 horas; tono alto en las piernas; reflejos vivos y clonus; pupilas grandes; intestino activo; suele ceder en 24 horas. Neuroléptico maligno: antipsicótico o metoclopramida; empieza en 1 a 3 días; rigidez en todo el cuerpo; reflejos lentos; pupilas normales; intestino normal o quieto; tarda de 7 a 10 días.</desc>
      ${cabeza(108, 180, 'Serotoninérgico', NARANJA)}
      ${cabeza(296, 178, 'Neuroléptico maligno', MORADO)}
      ${fila(0, 'Fármaco', 'ISRS, IMAO, tramadol', 'Antipsicótico')}
      ${fila(1, 'Inicio', 'Menos de 12 horas', 'De 1 a 3 días')}
      ${fila(2, 'Tono', 'Alto en las piernas', 'Rígido, todo el cuerpo')}
      ${fila(3, 'Reflejos', 'Vivos, con clonus', 'Lentos')}
      ${fila(4, 'Pupilas', 'Grandes', 'Normales')}
      ${fila(5, 'Intestino', 'Muy activo, diarrea', 'Normal o quieto')}
      ${fila(6, 'Duración', 'Suele ser 24 horas', 'De 7 a 10 días')}
      <text x="8" y="318" font-size="13.5" fill="var(--ink)">La rigidez intensa puede ocultar el clonus.</text>
    </svg>`
  },
  'hunter': {
    titulo: 'Criterios de Hunter',
    fuente: 'Adaptado de Boyer 2005 y Chiew 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 370" role="img" aria-labelledby="ht-title ht-desc">
      <title id="ht-title">Cinco combinaciones de los criterios de Hunter</title>
      <desc id="ht-desc">Con un serotoninérgico en las últimas 5 semanas basta una: clonus espontáneo; clonus provocado con agitación o sudor; clonus ocular con agitación o sudor; temblor con reflejos vivos; o tono alto con más de 38 grados y clonus ocular o provocado.</desc>
      <text x="8" y="22" font-size="14.5" font-weight="700" fill="var(--ink)">Serotoninérgico en 5 semanas, más UNA de estas:</text>
      ${caja(36, 58, 'Clonus espontáneo', 'Solo, sin nada más', ROJO)}
      ${caja(100, 58, 'Clonus provocado', 'Más agitación o sudor', NARANJA)}
      ${caja(164, 58, 'Clonus ocular', 'Más agitación o sudor', NARANJA)}
      ${caja(228, 58, 'Temblor', 'Más reflejos vivos. Con dosis estable no basta', AMBAR)}
      ${caja(292, 58, 'Tono alto y más de 38 °C', 'Más clonus ocular o provocado', ROJO)}
    </svg>`
  },
  'escalera': {
    titulo: 'Serotoninérgico: tratar según la gravedad',
    fuente: 'Boyer 2005 y Chiew 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="ec-title ec-desc">
      <title id="ec-title">Tratamiento del síndrome serotoninérgico por gravedad</title>
      <desc id="ec-desc">Leve: temblor y reflejos vivos sin fiebre; suspender y benzodiacepina. Moderado: clonus, agitación y algo de fiebre; ingresar y valorar ciproheptadina. Grave: más de 39 grados con rigidez; enfriar, relajar e intubar.</desc>
      ${cuadro(6, 'Leve', VERDE, 'Temblor y reflejos vivos, sin fiebre', 'Suspender y benzodiacepina')}
      ${cuadro(90, 'Moderado', AMBAR, 'Clonus, agitación, taquicardia, algo de fiebre', 'Ingresar; valorar ciproheptadina')}
      ${cuadro(174, 'Grave', ROJO, 'Más de 39 °C con rigidez o confusión', 'Enfriar, relajar e intubar')}
    </svg>`
  },
  'gravedad-snm': {
    titulo: 'Neuroléptico maligno: tratar según la gravedad',
    fuente: 'Rogers 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 288" role="img" aria-labelledby="gs-title gs-desc">
      <title id="gs-title">Tratamiento del neuroléptico maligno por gravedad</title>
      <desc id="gs-desc">Leve: menos de 38 grados y pulso menor de 100; soporte y lorazepam. Moderado: de 38 a 40 grados y pulso de 100 a 120; añadir bromocriptina o amantadina. Grave: más de 40 grados y pulso mayor de 120; considerar dantroleno y electroconvulsiva. Manda el peor dato.</desc>
      ${cuadro(6, 'Leve', VERDE, 'Menos de 38 °C y pulso menor de 100', 'Soporte y lorazepam')}
      ${cuadro(90, 'Moderado', AMBAR, 'De 38 a 40 °C y pulso de 100 a 120', 'Considerar bromocriptina o amantadina')}
      ${cuadro(174, 'Grave', ROJO, 'Más de 40 °C y pulso mayor de 120', 'Considerar dantroleno y electroconvulsiva')}
      <text x="8" y="276" font-size="13.5" fill="var(--ink)">Si los datos no coinciden, manda el peor.</text>
    </svg>`
  },
  'otros-cuadros': {
    titulo: 'La pista que separa a los demás',
    fuente: 'Boyer 2005 y Berman 2011 (dibujo propio).',
    html: `<svg viewBox="0 0 480 346" role="img" aria-labelledby="oc-title oc-desc">
      <title id="oc-title">Otros cuadros con fiebre y confusión</title>
      <desc id="oc-desc">Anticolinérgico: piel seca y roja, abdomen callado, reflejos normales. Hipertermia maligna: tras gas anestésico o succinilcolina, rigidez extrema y reflejos bajos. Golpe de calor: ambiente caliente o ejercicio, piel seca y músculos flojos. Catatonia maligna: semanas de cambios de conducta antes de la rigidez.</desc>
      ${cuadro(6, 'Anticolinérgico', AMBAR, 'Piel seca y roja, abdomen callado', 'Reflejos y tono normales')}
      ${cuadro(90, 'Hipertermia maligna', ROJO, 'Tras gas anestésico o succinilcolina', 'Rigidez extrema y CO2 que sube')}
      ${cuadro(174, 'Golpe de calor', NARANJA, 'Calor ambiental o ejercicio intenso', 'Piel seca y músculos flojos')}
      ${cuadro(258, 'Catatonia maligna', MORADO, 'Semanas de cambios de conducta antes', 'Luego, rigidez y fiebre')}
    </svg>`
  }
};
