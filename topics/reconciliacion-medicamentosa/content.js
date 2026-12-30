// topics/reconciliacion-medicamentosa/content.js - Reconciliación medicamentosa en adultos: ingreso, traslado y alta.
// Fuentes (los números son los de bibliografia[]). Se leyó el pasaje de cada cifra.
//   Solo resumen, porque el texto completo no está abierto: [1], [4], [8], [9], [11], [15], [19], [22], [23], [24], [27], [28], [30], [35], [36] y [37].
//   [38] se leyó al construir «Insuficiencia suprarrenal».
// Desacuerdos entre las fuentes:
//   - ¿Sirve? [2] encontró menos reingresos; [1], [3] y [12] no lo confirman. Lo que sí baja de forma constante son los errores [3, 7].
//   - IECA o ARA-II y lesión renal aguda: pausarlo en los primeros 2 días se asoció con menos muertes a 30 días [30]; tomarlo en los 6 meses
//     tras el alta, con menos muertes a 2 años [28]. No se contradicen: es pausar y después decidir. [29] tuvo resultados distintos en Inglaterra y Suecia.
//   - Benzodiacepina: la guía de 2025 [34] baja de 5 a 10 % cada 2 a 4 semanas, igual que «Polifarmacia y deprescripción» desde el 29/12/2026. 25 % cada 2 semanas es su tope.
// Sin fuente abierta, y por eso fuera: plazo de 24 horas para reconciliar, omisión de insulina basal o de antiepilépticos, y dosis para pasar levodopa a parche o sonda.

export const meta = {
  id: 'reconciliacion-medicamentosa',
  titulo: 'Reconciliación medicamentosa',
  accent: '#2f5d62'
};

export const definicionText = `<p style="margin:0 0 14px;">Reconciliar es <strong>comparar lo que la persona toma de verdad con lo que le indicamos</strong>, y resolver cada diferencia.</p>
<p style="margin:0 0 14px;">Se hace en tres momentos: <strong>al ingreso, en cada traslado y al alta</strong>. Ahí es donde un fármaco se olvida, se duplica o se queda sin motivo.</p>
<p style="margin:0;">Cada diferencia termina en una de tres palabras: <strong>seguir, cambiar o suspender</strong>. Y el motivo queda escrito.</p>`;
export const definicionCite = [13, 17];

export const bibliografia = [
  'Redmond P, Grimes TC, McDonnell R, Boland F, Hughes C, Fahey T. Impact of medication reconciliation for improving transitions of care. Cochrane Database Syst Rev. 2018;8:CD010791. doi:10.1002/14651858.CD010791.pub2',
  'Mekonnen AB, McLachlan AJ, Brien JE. Effectiveness of pharmacist-led medication reconciliation programmes on clinical outcomes at hospital transitions: a systematic review and meta-analysis. BMJ Open. 2016;6(2):e010003. doi:10.1136/bmjopen-2015-010003',
  'Jošt M, Kerec Kos M, Kos M, Knez L. Effectiveness of pharmacist-led medication reconciliation on medication errors at hospital discharge and healthcare utilization in the next 30 days: a pragmatic clinical trial. Front Pharmacol. 2024;15:1377781. doi:10.3389/fphar.2024.1377781',
  'Almanasreh E, Moles R, Chen TF. The medication reconciliation process and classification of discrepancies: a systematic review. Br J Clin Pharmacol. 2016;82(3):645-658. doi:10.1111/bcp.13017',
  'Ho JMW, Tung JM, Watt A, Antoniou T, Yantha D, Hoffman C, et al. Best possible medication history interview guide: a rapid scoping review. BMJ Open Qual. 2026;15(1):e004015. doi:10.1136/bmjoq-2025-004015',
  'Hoornaert C, Pochet S, Lorent S. Development and Delphi validation of a Best Possible Medication History form. Eur J Hosp Pharm. 2023;30(2):77-85. doi:10.1136/ejhpharm-2021-003095',
  'Mueller SK, Sponsler KC, Kripalani S, Schnipper JL. Hospital-Based Medication Reconciliation Practices: A Systematic Review. Arch Intern Med. 2012;172(14):1057-1069. doi:10.1001/archinternmed.2012.2246',
  'Bell CM, Rahimi-Darabad P, Orner AI. Discontinuity of Chronic Medications in Patients Discharged from the Intensive Care Unit. J Gen Intern Med. 2006;21(9):937-941. doi:10.1111/j.1525-1497.2006.00499.x',
  'Anderson TS, Jing B, Auerbach A, Wray CM, Lee S, Boscardin WJ, et al. Clinical Outcomes After Intensifying Antihypertensive Medication Regimens Among Older Adults at Hospital Discharge. JAMA Intern Med. 2019;179(11):1528-1536. doi:10.1001/jamainternmed.2019.3007',
  'Anderson TS, Wray CM, Jing B, Fung K, Ngo S, Xu E, et al. Intensification of older adults\' outpatient blood pressure treatment at hospital discharge: national retrospective cohort study. BMJ. 2018;362:k3503. doi:10.1136/bmj.k3503',
  'Vasilevskis EE, Shah AS, Hollingsworth EK, Shotwell MS, Kripalani S, Mixon AS, et al. Deprescribing Medications Among Older Adults From End of Hospitalization Through Postacute Care. JAMA Intern Med. 2023;183(3):223-231. doi:10.1001/jamainternmed.2022.6545',
  'Pevnick JM, Kennelty K, Nguyen AT, Amer K, Berdahl CT, Cook-Wiens G, et al. Pharmacist-Led Discharge Care to Reduce Postdischarge Health Care Utilization. JAMA Netw Open. 2026;9(3):e260719. doi:10.1001/jamanetworkopen.2026.0719',
  'Lester PE, Sahansra S, Shen M, Becker M, Islam S. Medication Reconciliation: An Educational Module. MedEdPORTAL. 2019;15:10852. doi:10.15766/mep_2374-8265.10852',
  'Stall NM, Fischer HD, Wu CF, Bierman AS, Brener S, Bronskill S, et al. Unintentional Discontinuation of Chronic Medications for Seniors in Nursing Homes. Medicine (Baltimore). 2015;94(25):e899. doi:10.1097/MD.0000000000000899',
  'Nachar C, Lamy O, Sadeghipour F, Garnier A, Voirol P. Medication reconciliation in a Swiss hospital: methods, benefits and pitfalls. Eur J Hosp Pharm. 2019;26(3):129-134. doi:10.1136/ejhpharm-2017-001358',
  'Uhlenhopp DJ, Aguilar O, Dai D, Ghosh A, Shaw M, Mitra C. Hospital-Wide Medication Reconciliation Program: Error Identification, Cost-Effectiveness, and Detecting High-Risk Individuals on Admission. Integr Pharm Res Pract. 2020;9:195-203. doi:10.2147/IPRP.S269857',
  'Elliott RA, Angley M, Criddle DT, Emadi F, Liu S, Penm J. Achieving safe medication management during transitions of care from hospital: time for a stewardship approach. Aust Prescr. 2024;47(4):106-108. doi:10.18773/austprescr.2024.034',
  'Chinnappan J, Al-Handola R, Joseph NM, Ogbon E, McDonald PJ. Prevalence and factors associated with inappropriate continuation of stress ulcer prophylaxis at discharge. BMJ Open Qual. 2024;13(2):e002678. doi:10.1136/bmjoq-2023-002678',
  'Richard G, Redmond A, Penugonda M, Bradley D. Parkinson\'s Disease Medication Prescribing and Administration During Unplanned Hospital Admissions. Mov Disord Clin Pract. 2022;9(3):334-339. doi:10.1002/mdc3.13408',
  'Fisher J, Scott C. Reducing delays in time-critical medications for Parkinson\'s disease: a multifaceted, multiprofessional quality improvement project. BMJ Open Qual. 2026;15(1):e003715. doi:10.1136/bmjoq-2025-003715',
  'Dietrich FM, Hersberger KE, Arnet I. Benefits of medication charts provided at transitions of care: a narrative systematic review. BMJ Open. 2020;10(10):e037668. doi:10.1136/bmjopen-2020-037668',
  'Henssler J, Heinz A, Brandt L, Bschor T. Antidepressant Withdrawal and Rebound Phenomena. Dtsch Arztebl Int. 2019;116(20):355-361. doi:10.3238/arztebl.2019.0355',
  'Geyskes GG, Boer P, Dorhout Mees EJ. Clonidine withdrawal. Mechanism and frequency of rebound hypertension. Br J Clin Pharmacol. 1979;7(1):55-62. doi:10.1111/j.1365-2125.1979.tb00897.x',
  'Hunyor SN, Hansson L, Harrison TS, Hoobler SW. Effects of Clonidine Withdrawal: Possible Mechanisms and Suggestions for Management. Br Med J. 1973;2(5860):209-211. doi:10.1136/bmj.2.5860.209',
  'Sanders BJ, Ali Z. Oral Baclofen Withdrawal Resulting in Hyperactive Delirium: A Case Report. Cureus. 2021;13(5):e14979. doi:10.7759/cureus.14979',
  'Azar J, Jaber Y, Ayyad M, Abu Alia W, et al. Parkinsonism-Hyperpyrexia Syndrome: A Case Series and Literature Review. Cureus. 2022;14(9):e29646. doi:10.7759/cureus.29646',
  'Paul V, Righter K, Kim E, Nadherny W. Severe hyperthermia due to oral baclofen withdrawal. BMJ Case Rep. 2020;13(9):e234710. doi:10.1136/bcr-2020-234710',
  'Brar S, Ye F, James MT, Hemmelgarn B, Klarenbach S, Pannu N. Association of Angiotensin-Converting Enzyme Inhibitor or Angiotensin Receptor Blocker Use With Outcomes After Acute Kidney Injury. JAMA Intern Med. 2018;178(12):1681-1690. doi:10.1001/jamainternmed.2018.4749',
  'Bidulka P, Fu EL, Leyrat C, Kalogirou F, McAllister KSL, Kingdon EJ, et al. Stopping renin-angiotensin system blockers after acute kidney injury and risk of adverse outcomes: parallel population-based cohort studies in English and Swedish routine care. BMC Med. 2020;18:195. doi:10.1186/s12916-020-01659-x',
  'Nie S, Li Y, Sun Y, Chen S, Shao X, Pang M, et al. Discontinuation of Renin-Angiotensin System Inhibitors during Acute Kidney Injury Episode and All-Cause Mortality. J Am Soc Nephrol. 2025;36(12):2410-2420. doi:10.1681/ASN.0000000775',
  'Alaeiilkhchi N, Thompson W, McCarthy LM, McDonald W, Eskandari R, Yang YM, et al. Beta-Blocker Discontinuation in Acute Heart Failure: A Systematic Review and Meta-Analysis. JACC Adv. 2026;5(7):102929. doi:10.1016/j.jacadv.2026.102929',
  'Karamchandani K, Schoaps RS, Bonavia A, Prasad A, Quintili A, Lehman EB, et al. Continuation of atypical antipsychotic medications in critically ill patients discharged from the hospital: a single-center retrospective analysis. Ther Adv Drug Saf. 2019;10:2042098618809933. doi:10.1177/2042098618809933',
  'Marshall J, Herzig SJ, Howell MD, Le SH, Mathew C, Kats JS, et al. Antipsychotic utilization in the intensive care unit and in transitions of care. J Crit Care. 2016;33:119-124. doi:10.1016/j.jcrc.2015.12.017',
  'Brunner E, Chen CYA, Klein T, Maust D, Mazer-Amirshahi M, Mecca M, et al. Joint Clinical Practice Guideline on Benzodiazepine Tapering: Considerations When Risks Outweigh Benefits. J Gen Intern Med. 2025;40(12):2814-2859. doi:10.1007/s11606-025-09499-2',
  'Popp RA, Lusk KA, Glaess SS, Burkett D, Attridge RL. Effect of Therapeutic Interchange on Medication Changes Between Admission and Discharge. Hosp Pharm. 2020;55(6):382-390. doi:10.1177/0018578719848733',
  'Ziaeian B, Araujo KLB, Van Ness PH, Horwitz LI. Medication Reconciliation Accuracy and Patient Understanding of Intended Medication Changes on Hospital Discharge. J Gen Intern Med. 2012;27(11):1513-1520. doi:10.1007/s11606-012-2168-4',
  'Weir DL, Motulsky A, Abrahamowicz M, Lee TC, Morgan S, Buckeridge DL, et al. Failure to follow medication changes made at hospital discharge is associated with adverse events in 30 days. Health Serv Res. 2020;55(4):512-523. doi:10.1111/1475-6773.13292',
  'Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-1683. doi:10.1210/clinem/dgae250'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Las preguntas que no fallan',
      tituloB: 'Cuándo sospechar que algo se omitió',
      compensada: '¿Qué toma, cuánto y para qué? ¿Cuándo fue la última dosis? ¿Qué cambió en la última semana? ¿Qué compra sin receta? ¿Usa gotas, parches, inhaladores o inyecciones? ¿Qué días se le olvida?',
      descompensada: 'Síntoma nuevo en los primeros días de hospital, sin explicación: presión muy alta, rigidez con fiebre, confusión o hipotensión que no cede. Revisar qué tomaba en casa y dejó de recibir.'
    },
    laboratorio: [
      { prueba: 'Creatinina y potasio', utilidad: 'Antes de decidir si un IECA, un ARA-II o un diurético sigue o se pausa.' },
      { prueba: 'Biometría e INR', utilidad: 'Antes de seguir con un anticoagulante o un antiagregante.' },
      { prueba: 'Creatina cinasa', utilidad: 'Rigidez con fiebre en quien dejó la levodopa.' }
    ],
    no_invasivos: [
      { metodo: 'Bolsa de medicinas', interpretacion: 'Pedir que traigan cajas y frascos. Muestra dosis, marca y lo que compra sin receta.', cutoff: 'Cuenta como segunda fuente' },
      { metodo: 'Farmacia, recetas y expediente', interpretacion: 'Dicen lo que se recetó o surtió. No dicen lo que de verdad toma.', cutoff: 'Cruzar siempre con la entrevista' },
      { metodo: 'Familiar o cuidador', interpretacion: 'Reemplaza la entrevista si la persona está confusa, y ayuda si alguien más le da las medicinas.', cutoff: 'Buscarlo desde el ingreso' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La unidad de trabajo es <strong>la diferencia</strong>: algo que la persona toma en casa y no coincide con lo indicado. Estas herramientas ayudan a decidir cada fármaco, clasificar la diferencia y dejar la nota lista para copiar.',
    escalas: [
      { nombre: '¿Sigue, se pausa o se cambia de vía? (calculadora disponible)', componentes: 'Fármaco de casa · situación de hoy', formula: 'Once grupos de fármacos con riesgo al omitirlos.', interpretacion: 'Dice qué hacer y qué fecha dejar escrita.' },
      { nombre: 'Lista del ingreso (calculadora disponible)', componentes: 'Ocho pasos', formula: 'Entrevista más otra fuente.', interpretacion: 'Marca lo que falta y arma la nota.' },
      { nombre: 'Lista del alta (calculadora disponible)', componentes: 'Ocho pasos', formula: 'Comparar, explicar y dar seguimiento.', interpretacion: 'Marca lo que falta y arma la nota.' },
      { nombre: '¿Es un error o una decisión? (calculadora disponible)', componentes: 'Motivo · registro', formula: 'Clasificación de Jošt 2024.', interpretacion: 'Un cambio correcto que nadie escribió también cuenta como error.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'La lista real: cómo obtenerla', color: '#2f5d62',
      figura: 'pasos',
      modalLabels: { criterios_dx: 'Cuándo está completa' },
      definicion: 'Es la mejor historia posible de medicación. No es copiar la receta anterior.',
      epidemiologia: 'En 817 ingresos, al 82 % de las listas les faltaba algún fármaco, 59 % tenía uno de más y 50 %, una dosis o un horario equivocado.',
      criterios_dx: 'Dos fuentes como mínimo, y una es la entrevista con la persona o su cuidador. Cada fármaco lleva nombre, dosis, vía, horario y motivo.',
      tx_medico: 'Empezar con una pregunta abierta y seguir con la lista de recordatorios. Confirmar la última dosis de cada uno. Después, cruzar con la bolsa, la farmacia o el expediente.',
      criterios_tips: 'No leer la lista vieja para que la persona diga «sí» a todo. No confundir lo recetado con lo que toma.',
      pronostico: 'Tarda. A técnicos entrenados les tomó cerca de 28 minutos por paciente.',
      algoritmo: ['Entrevista abierta', 'Recordatorios', 'Segunda fuente', 'Última dosis', 'Resolver lo que no coincide', 'Escribir la lista']
    },
    {
      nombre: 'Lo que casi nadie cuenta', color: '#2f5d62',
      figura: 'recordatorios',
      modalLabels: { clinica: 'Preguntar por cada uno', dx_diferencial: 'Y también por', tx_medico: 'Cómo preguntar el apego' },
      definicion: 'La gente piensa en «pastillas con receta». Lo demás hay que nombrarlo.',
      clinica: 'Aspirina diaria, analgésicos, pastillas para dormir, alergia o gripe, antiácidos y laxantes. Gotas, cremas, parches, inhaladores y supositorios. Anticonceptivos. Inyecciones, como insulina, la del hueso o la de la rodilla.',
      dx_diferencial: 'Muestras médicas, fármacos de otra persona, tratamientos de un ensayo clínico y antibióticos recientes. Hierbas y suplementos. Alcohol, tabaco y otras sustancias.',
      tx_medico: 'Para el apego, preguntar sin juzgar: «Con tantas medicinas es difícil recordarlas todas. En la última semana, ¿cuántos días se le pasó alguna?».',
      criterios_tips: 'Muchos callan el costo, las hierbas o que dejaron un fármaco. Preguntar también si puede tragar, leer la etiqueta y pagar.',
      algoritmo: ['¿Qué compra sin receta?', '¿Gotas, parches, inhalador?', '¿Inyecciones?', '¿Hierbas?', '¿Antibiótico reciente?', '¿Cuántas dosis olvida?']
    },
    {
      nombre: 'Ingreso: comparar y decidir', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Tres salidas por fármaco' },
      definicion: 'La lista de casa se pone junto a las indicaciones. Cada fármaco recibe una decisión.',
      epidemiologia: 'En 120 personas con insuficiencia cardiaca, 94 % tenía al menos una diferencia al ingresar, cuatro en promedio. Casi todas eran omisiones.',
      criterios_dx: 'Seguir, cambiar o suspender. Si cambia, escribir por qué. Si se pausa, escribir cuándo se vuelve a revisar.',
      tx_medico: 'Primero los que no admiten pausa. Después, los de alto riesgo: anticoagulantes, insulina, opioides y sulfonilureas. El resto puede esperar unas horas.',
      criterios_tips: 'Escribir «continuar medicamentos de casa» no es una indicación: nadie sabe cuáles ni cuánto.',
      algoritmo: ['Lista real', 'Compararla con lo indicado', '¿Alguno no admite pausa?', 'Seguir, cambiar o suspender', 'Escribir el motivo']
    },
    {
      nombre: 'Salir de terapia intensiva', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Dos preguntas en el traslado' },
      definicion: 'El traslado mezcla dos listas: la de casa, que quedó en pausa, y la de terapia, que ya no hace falta.',
      epidemiologia: 'De 834 personas con tratamiento crónico que pasaron por terapia intensiva, una de cada tres se fue a casa sin alguno de sus fármacos.',
      criterios_dx: '1. ¿Qué tomaba en casa y sigue pausado? 2. ¿Qué se empezó aquí y ya no tiene motivo?',
      clinica: 'Se pierden estatinas, aspirina, anticoagulantes, levotiroxina, inhaladores y alopurinol. Se quedan el omeprazol y la quetiapina.',
      tx_medico: 'Volver a la lista de casa, no a la hoja de terapia. Decidir cada fármaco otra vez y avisarlo al equipo que recibe.',
      algoritmo: ['Traer la lista de casa', '¿Qué falta?', '¿Qué sobra?', 'Reiniciar o dar motivo', 'Entregar por escrito']
    },
    {
      nombre: 'Alta: la lista que se lleva', color: '#3f6b52',
      figura: 'alta',
      modalLabels: { criterios_dx: 'Cuatro columnas' },
      definicion: 'Una sola lista, comparada con la de casa, que la persona pueda leer y explicar.',
      epidemiologia: 'De 377 altas, 81 % tenía un error o al menos un cambio que la persona no entendió. No entendían el 82 % de lo suspendido ni el 62 % de lo nuevo.',
      criterios_dx: 'Sigue igual, cambió de dosis, es nuevo y se suspendió. Cada cambio, con su motivo.',
      tx_medico: 'Pedir que la persona repita qué cambió. Darle la lista impresa y mandar copia a quien la va a atender. Si hay riesgo alto, revisión en los primeros 7 días.',
      criterios_tips: 'No entregar solo lo nuevo. La persona sumará la receta nueva a las cajas que tiene en casa.',
      pronostico: 'Quien no siguió ninguno de los cambios tuvo 35 % más riesgo de volver a urgencias, reingresar o morir en 30 días.',
      algoritmo: ['Comparar con la de casa', 'Cuatro columnas', 'Motivo de cada cambio', 'Que lo repita', 'Lista impresa', 'Cita o llamada']
    },
    {
      nombre: '¿Error o decisión?', color: '#8a6a2e',
      figura: 'diferencias',
      modalLabels: { criterios_dx: 'Tres tipos de diferencia', clinica: 'Formas que toma' },
      definicion: 'Una diferencia no siempre es un error. Depende de si hay un motivo y de si quedó escrito.',
      criterios_dx: 'Con motivo y escrita: decisión correcta. Con motivo y sin escribir: error de registro. Sin motivo: error no intencionado.',
      clinica: 'Omisión, fármaco de más, dosis u horario distinto, duplicado y sustitución que nadie revirtió.',
      epidemiologia: 'Casi todos tienen diferencias al alta (98 %). Con reconciliación, los que tuvieron un error importante bajaron de 62 a 9 %.',
      tx_medico: 'Sin motivo: corregir la indicación hoy. Con motivo y sin escribir: agregarlo a la nota y al resumen de alta.',
      criterios_tips: 'No hay una clasificación única: los estudios usan de 2 a 50 categorías. Lo útil es saber si hay que corregir.',
      algoritmo: ['Hay una diferencia', '¿Tiene motivo médico?', '¿Está escrito?', 'Corregir o documentar']
    },
    {
      nombre: 'Los que no se quitan de golpe', color: '#8c2e3a',
      figura: 'golpe',
      modalLabels: { criterios_dx: 'Memorizar estos siete', clinica: 'Cómo se ve la omisión' },
      definicion: 'Para la mayoría, un día sin tomarlos no pasa nada. Con estos, sí.',
      criterios_dx: 'Levodopa, corticoides, clonidina, baclofeno, benzodiacepinas, betabloqueadores y algunos antidepresivos.',
      clinica: 'Presión muy alta y taquicardia: clonidina. Fiebre y rigidez: levodopa. Fiebre, sacudidas y delirium: baclofeno. Mareo e insomnio: antidepresivo. Hipotensión que no cede: corticoide.',
      laboratorio: 'Creatina cinasa si hay rigidez y fiebre. Sodio, potasio y glucosa si se sospecha falta de corticoide.',
      dx_diferencial: 'Se confunden con sepsis, delirium o abstinencia de alcohol. La pista es la lista de casa.',
      tx_farmacologico: 'Volver a dar el fármaco omitido, por otra vía si no traga. Con sospecha de crisis suprarrenal, hidrocortisona 100 mg IV sin esperar resultados.',
      criterios_uci: 'Temperatura muy alta, rigidez, convulsiones o choque.',
      algoritmo: ['Síntoma nuevo sin causa', '¿Qué tomaba en casa?', '¿Está en la lista de siete?', 'Reiniciarlo', 'Buscar otra vía']
    },
    {
      nombre: 'Levodopa: a su hora', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'La meta' },
      definicion: 'En Parkinson, el horario forma parte de la dosis. Se indica a las horas que usa en casa, no a las del hospital.',
      epidemiologia: 'En 102 ingresos, solo la mitad tenía bien indicado su tratamiento. El 52 % de las dosis llegó más de 30 minutos tarde. En un caso publicado, la omisión se descubrió 15 días después.',
      criterios_dx: 'Cada dosis dentro de los 30 minutos de su hora. Ninguna omitida.',
      clinica: 'Sin ella: rigidez, inmovilidad y problemas para tragar. Si se quita de golpe: fiebre, confusión y presión inestable.',
      laboratorio: 'Con rigidez y fiebre, creatina cinasa y creatinina. Suben también los leucocitos, y parece una infección.',
      tx_medico: 'Valorar la deglución el primer día. Avisar a neurología.',
      tx_farmacologico: 'Si no puede tragar, pasar a una vía no oral ese mismo día, con neurología o farmacia. Ante rigidez y fiebre por omisión, reanudar la levodopa y dar líquidos.',
      criterios_uci: 'Fiebre alta, rigidez y confusión: puede matar.',
      criterios_tips: 'Ayuno no significa quitar la levodopa. El cuadro completo está en «Síndrome serotoninérgico y neuroléptico maligno».',
      algoritmo: ['Horas exactas de casa', '¿Puede tragar?', 'Si no, otra vía hoy', 'Dosis en 30 minutos', 'Avisar a neurología']
    },
    {
      nombre: 'Clonidina y betabloqueador', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Qué decidir' },
      definicion: 'Suspenderlos de golpe causa un rebote: pulso rápido, presión alta o isquemia.',
      epidemiologia: 'De 14 personas que dejaron la clonidina de golpe, casi todas tuvieron rebote y tres necesitaron tratamiento, entre 12 y 60 horas después de la última dosis.',
      criterios_dx: 'Clonidina: no interrumpirla. Betabloqueador: seguir si no hay choque ni bradicardia grave.',
      tx_farmacologico: 'El rebote de clonidina cedió con un bloqueador alfa y uno beta juntos. En insuficiencia cardiaca aguda, si el betabloqueador se pausa, reiniciarlo antes del alta o dejar fecha.',
      criterios_tips: 'En insuficiencia cardiaca aguda, suspender el betabloqueador se asoció con el doble de muertes a 3 meses. La certeza es baja: los más graves son a quienes más se les quita.',
      algoritmo: ['¿Lo tomaba en casa?', '¿Hay choque o bradicardia?', 'Si no, seguir', 'Si se pausa, poner fecha', 'Vigilar 3 días']
    },
    {
      nombre: 'Corticoides de uso prolongado', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'A quién no se le suspende' },
      definicion: 'Tras semanas de corticoide, la suprarrenal deja de responder. Omitirlo durante una enfermedad aguda puede causar una crisis.',
      criterios_dx: 'Más de 3 a 4 semanas de uso, a más de 4 a 6 mg al día de prednisona o su equivalente. Preguntar también por inhalados, cremas e inyecciones en articulaciones.',
      laboratorio: 'Sodio, potasio y glucosa. El cortisol no debe retrasar el tratamiento.',
      tx_farmacologico: 'Seguirlo y cubrir el estrés. Si no traga o vomita, pasar a la vena. Con hipotensión sospechosa, hidrocortisona 100 mg IV o IM.',
      criterios_tips: 'Las dosis por tipo de cirugía y el retiro paso a paso están en «Insuficiencia suprarrenal y crisis addisoniana».',
      algoritmo: ['¿Más de 3 a 4 semanas?', 'No suspender', '¿Puede tragar?', 'Cubrir el estrés', 'Plan de retiro escrito']
    },
    {
      nombre: 'Baclofeno, benzodiacepinas y antidepresivos', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Quién corre más riesgo' },
      definicion: 'El cerebro se adaptó a ellos. Quitarlos de golpe provoca abstinencia.',
      criterios_dx: 'Benzodiacepina 4 días o más por semana durante más de un mes. Venlafaxina, paroxetina, tricíclicos e IMAO. Baclofeno de uso diario. Fluoxetina no suele dar problema.',
      clinica: 'Baclofeno: fiebre, sacudidas y delirium. Hubo un caso con 42,5 °C tras bajarle la dosis. Antidepresivo: mareo, cefalea e insomnio, casi siempre leves.',
      laboratorio: 'Sin prueba específica. Creatina cinasa si hay fiebre o rigidez, y creatinina con baclofeno, porque se acumula si falla el riñón.',
      tx_farmacologico: 'Seguirlos durante el ingreso. Si hay que retirarlos: benzodiacepina, bajar de 5 a 10 % cada 2 a 4 semanas, sin pasar de 25 % cada 2 semanas; antidepresivo, en más de 4 semanas; baclofeno, poco a poco.',
      criterios_tips: 'El ingreso no es el momento de «limpiar» la benzodiacepina de años. La excepción es la sedación o la respiración lenta.',
      algoritmo: ['¿Cuánto tiempo lo toma?', '¿Está sedado?', 'Si no, seguir', 'Si se retira, por pasos', 'Plan al alta']
    },
    {
      nombre: 'IECA o ARA-II tras lesión renal aguda', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Dos momentos distintos' },
      definicion: 'Se pausa en la fase aguda. El error es no volver a decidir después.',
      epidemiologia: 'En Inglaterra, 55 % seguía sin él un mes después del alta. En Suecia, 69 %.',
      criterios_dx: 'Fase aguda: pausarlo. En 27 003 casos, hacerlo en los primeros 2 días se asoció con menos muertes a 30 días (4,4 contra 5,9 %). Riñón ya estable: decidir si vuelve.',
      tx_farmacologico: 'Quienes lo tomaban en los 6 meses tras el alta tuvieron 15 % menos muertes a 2 años, pero 28 % más ingresos por el riñón. Si hay buena indicación, reiniciar con control de creatinina y potasio.',
      criterios_tips: 'Son estudios de observación, y no dicen el día exacto para reiniciar. Eso se decide con el riñón, la presión y el motivo.',
      algoritmo: ['Lesión renal: pausar', 'Escribir el motivo', 'Creatinina estable', '¿Buena indicación?', 'Reiniciar con control', 'Dueño y fecha']
    },
    {
      nombre: 'Lo que se quedó pegado', color: '#8a6a2e',
      figura: 'pegado',
      modalLabels: { criterios_dx: 'La pregunta clave' },
      definicion: 'Fármacos que se empiezan por estar en el hospital y nadie quita al salir.',
      epidemiologia: 'El protector gástrico siguió sin motivo en 45 % de quienes se fueron con él. De los antipsicóticos nuevos en terapia intensiva, 21 % se fue a casa con uno en un estudio, y 55 % en otro.',
      criterios_dx: '¿Tiene un motivo que siga vivo en casa? Si la respuesta era «porque estaba grave», se suspende.',
      clinica: 'Omeprazol o famotidina. Quetiapina u olanzapina por delirium o para dormir. Pastillas para dormir.',
      tx_farmacologico: 'Suspender el protector si no hay reflujo, esofagitis, úlcera, <em>H. pylori</em>, AINE crónico ni doble antiagregante. Suspender el antipsicótico cuando cede el delirium, o anotar fecha de fin.',
      criterios_tips: 'La quetiapina fue la que más se quedó: triplicó la probabilidad de irse a casa con ella.',
      algoritmo: ['¿Lo tomaba antes?', '¿Por qué se empezó?', '¿Sigue el motivo?', 'Suspender', 'O fecha de fin']
    },
    {
      nombre: 'Cambio de marca y duplicados', color: '#8a6a2e',
      modalLabels: { clinica: 'Dónde buscarlos' },
      definicion: 'El hospital cambia un fármaco por otro de la misma familia que sí tiene. Si no se revierte, en casa puede tomar los dos.',
      epidemiologia: 'En 497 pacientes, se sustituyó uno de cada cinco fármacos de casa. Eso subió 70 % la probabilidad de salir con cambios.',
      clinica: 'Dos estatinas, dos IECA o ARA-II, dos protectores gástricos, dos anticoagulantes. También el mismo fármaco con nombre comercial y genérico.',
      tx_medico: 'Anotar «sustituye a...» el día que se cambia. Al alta, volver al de casa o decir con claridad cuál caja se tira.',
      criterios_tips: 'Revisar por familia y no por nombre. Escribir el genérico siempre.',
      algoritmo: ['Agrupar por familia', '¿Hay dos iguales?', 'Elegir uno', 'Volver al de casa', 'Decir cuál se tira']
    },
    {
      nombre: 'Presión alta en el hospital: no correr', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Antes de subir la dosis' },
      definicion: 'El dolor, el estrés y las dosis omitidas suben la presión. No siempre hace falta más tratamiento en casa.',
      epidemiologia: 'De 14 915 personas mayores ingresadas por otra causa, 14 % salió con más antihipertensivos. Más de la mitad de ellas estaba bien controlada antes.',
      criterios_dx: '¿Cómo estaba su presión en casa? ¿Recibió sus fármacos? ¿Tiene dolor, estrés o ansiedad?',
      tx_medico: 'Si estaba bien controlada, volver a su tratamiento y revisar en consulta.',
      tx_farmacologico: 'No intensificar al alta por cifras del hospital, si no hay daño agudo. Primero, dar lo que se había omitido.',
      pronostico: 'Con más antihipertensivos al alta hubo 23 % más reingresos y 41 % más efectos graves en 30 días. Al año, la presión era igual y no hubo menos eventos cardiovasculares.',
      criterios_tips: 'El estudio fue casi solo en hombres mayores. No aplica a una emergencia hipertensiva.',
      algoritmo: ['¿Daño agudo?', 'Si no, ¿qué la sube?', '¿Se omitió algo?', '¿Y en casa?', 'Cita, no más pastillas']
    },
    {
      nombre: 'A quién primero, y qué se gana', color: '#2f5d62',
      modalLabels: { criterios_dx: 'Quién va primero', pronostico: 'Lo que dicen los estudios' },
      definicion: 'No alcanza el tiempo para todos con el mismo detalle. Hay que empezar por quien más riesgo tiene.',
      criterios_dx: 'Diez fármacos o más, o tres de alto riesgo: anticoagulantes, antiagregantes e hipoglucemiantes, incluida la insulina. También la edad avanzada.',
      epidemiologia: 'Más de la mitad de los ingresados (55 %) toma algún fármaco de alto riesgo.',
      tx_medico: 'Pedir apoyo a farmacia en esos casos. En adultos mayores, aprovechar para retirar lo que sobra: un ensayo logró 14 % menos fármacos sin perderlo a los 90 días.',
      pronostico: 'Bajan los errores, de forma constante. Los reingresos, no siempre: un ensayo de 2026 con 6478 hospitalizaciones no encontró diferencia (26,4 contra 25,6 %).',
      criterios_tips: 'No prometer que evita reingresos. Se hace porque un error de medicación es un daño evitable.',
      algoritmo: ['Contar fármacos', '¿Tres de alto riesgo?', 'Farmacia hoy', 'Quitar lo que sobra', 'Seguimiento']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La lista se revisa en cada cambio de servicio, no solo el primer día.',
    parametros: [
      'Dosis omitidas en la hoja de enfermería, con su motivo',
      'Fármacos en pausa: quién decide y qué día',
      'Hora real de cada dosis de levodopa',
      'Presión y pulso los primeros 3 días sin clonidina o betabloqueador',
      'Creatinina y potasio antes de reiniciar un IECA o ARA-II',
      'Fecha de fin de todo lo que se empezó en el hospital'
    ],
    criterios_uci_general: 'Rigidez con fiebre, convulsiones, presión muy alta con daño agudo o hipotensión que no cede en quien usa corticoide.',
    criterios_tips_general: 'No firmar el alta con fármacos «en pausa». Cada uno sale como sigue, cambia o se suspende.',
    criterios_trasplante_general: 'Farmacia clínica con diez fármacos o más. Neurología si una persona con Parkinson no puede tragar.',
    prevencion: '<strong>Una sola lista</strong>, impresa y con el motivo de cada fármaco. <strong>En casa</strong>, separar lo suspendido y no guardarlo «por si acaso». <strong>En la consulta</strong>, llevar la bolsa completa. Lo que ya no hace falta se revisa en «Polifarmacia y deprescripción», y lo que choca, en «Interacciones farmacológicas relevantes».'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [16]: "Omission, commission, and dosing/frequency errors occurred in 82%, 59%, and 50%"; 28.5 min. [5]: "at least two sources of information including a patient interview".
  'La lista real: cómo obtenerla': { definicion: [5, 13], epidemiologia: [16], criterios_dx: [5, 13], tx_medico: [5, 6], pronostico: [16] },
  // [5] tabla 1: preguntas y recordatorios.
  'Lo que casi nadie cuenta': { clinica: [5, 6], dx_diferencial: [5], tx_medico: [5], criterios_tips: [5] },
  // [15]: 94 % con alguna diferencia, 4.1 por paciente, "mainly omissions". [13]: "continued, changed, or discontinued". [16]: fármacos de alto riesgo.
  'Ingreso: comparar y decidir': { epidemiologia: [15], criterios_dx: [13], tx_medico: [16] },
  // [8]: 251/834 con al menos una omisión; seis grupos de fármacos.
  'Salir de terapia intensiva': { epidemiologia: [8], criterios_dx: [8, 18, 33], clinica: [8, 18, 33] },
  // [36]: 307/377 (81.4 %); sin comprensión de 81.6 % de los suspendidos y 62.0 % de los nuevos. [37]: HR 1.35. [17]: revisión en 7 días.
  'Alta: la lista que se lleva': { epidemiologia: [36], criterios_dx: [17], tx_medico: [17, 21], pronostico: [37] },
  // [3]: 97.8 % con diferencias; errores importantes 61.9 contra 9.3 %. [4]: de 2 a 50 términos.
  '¿Error o decisión?': { criterios_dx: [3], epidemiologia: [3], tx_medico: [3], criterios_tips: [4], clinica: [3, 16, 35] },
  'Los que no se quitan de golpe': { criterios_dx: [20, 22, 23, 25, 31, 34, 38], clinica: [22, 23, 25, 26, 27, 38], laboratorio: [26, 38], dx_diferencial: [25, 26, 27], tx_farmacologico: [26, 27, 38], criterios_uci: [26, 27] },
  // [19]: correctos 50 %; 51.7 % de las dosis con más de 30 min de retraso y 29.7 % con más de 1 h. [20]: "conversion ... to a non-oral form is essential".
  'Levodopa: a su hora': { definicion: [19, 20], epidemiologia: [19, 26], criterios_dx: [20], clinica: [20, 26], laboratorio: [26], tx_medico: [20], tx_farmacologico: [20, 26], criterios_uci: [20, 26] },
  // [23]: 14 pacientes, 3 con tratamiento 12 a 60 h después. [24]: fentolamina y propranolol. [31]: HR 2.30 (1.23 a 4.29), certeza baja o muy baja.
  'Clonidina y betabloqueador': { definicion: [23, 31], epidemiologia: [23], criterios_dx: [23, 31], tx_farmacologico: [24, 31], criterios_tips: [31] },
  'Corticoides de uso prolongado': { definicion: [38], criterios_dx: [38], laboratorio: [38], tx_farmacologico: [38] },
  // [34] tabla de dependencia: 1 a 3 meses, 4 días o más por semana. "5 to 10% every 2-4 weeks ... not exceed 25% every 2 weeks". [22]: "more than four weeks".
  'Baclofeno, benzodiacepinas y antidepresivos': { definicion: [22, 25, 34], criterios_dx: [22, 25, 34], clinica: [22, 25, 27], laboratorio: [25, 26], tx_farmacologico: [22, 27, 34] },
  // [30]: 4.36 contra 5.91 %. [28]: HR 0.85 muerte, 1.28 ingreso renal. [29]: suspendido en 55 y 69 %.
  'IECA o ARA-II tras lesión renal aguda': { definicion: [29, 30], epidemiologia: [29], criterios_dx: [30], tx_farmacologico: [28, 29], criterios_tips: [28, 29] },
  // [18]: 744 de 1666 sin indicación. [33]: 21 %; quetiapina OR 3.2. [32]: 55 %.
  'Lo que se quedó pegado': { epidemiologia: [18, 32, 33], criterios_dx: [18, 33], tx_farmacologico: [18, 33], clinica: [18, 32, 33], criterios_tips: [33] },
  // [35]: 21.2 % sustituidos; OR 1.7.
  'Cambio de marca y duplicados': { definicion: [35], epidemiologia: [35] },
  // [10]: 2074 de 14 915; 1082 bien controlados. [9]: HR 1.23 y 1.41; al año sin diferencia.
  'Presión alta en el hospital: no correr': { epidemiologia: [10], criterios_dx: [10], tx_medico: [9, 10], tx_farmacologico: [9, 10], pronostico: [9], criterios_tips: [9] },
  // [12]: criterios de inclusión y resultado. [16]: 55 %. [11]: 14 % menos fármacos.
  'A quién primero, y qué se gana': { criterios_dx: [12, 16], epidemiologia: [16], tx_medico: [7, 11], pronostico: [1, 3, 7, 12], criterios_tips: [1, 12] }
};

export const estigmasTitulo = 'Pistas de que faltó o sobró un fármaco';
export const estigmas = [
  { s: 'Presión muy alta al segundo día', p: 'Clonidina que nadie indicó', desc: 'El rebote llega entre 12 y 60 horas después de la última dosis.' },
  { s: 'Rigidez y fiebre en Parkinson', p: 'Levodopa omitida', desc: 'Parece sepsis. Pedir creatina cinasa y reanudarla.' },
  { s: 'Hipotensión que no cede con líquidos', p: 'Prednisona de meses, suspendida', desc: 'Hidrocortisona 100 mg IV sin esperar el cortisol.' },
  { s: 'Sacudidas, fiebre y confusión', p: 'Baclofeno que se acabó', desc: 'Preguntar a la familia cuánto tomaba de verdad.' },
  { s: 'Mareo e insomnio a los pocos días', p: 'Venlafaxina o paroxetina suspendida', desc: 'Suele ser leve. Reanudar y bajar despacio.' },
  { s: 'Dos cajas de la misma familia', p: 'Sustitución del hospital', desc: 'Elegir una y decir cuál se tira.' }
];

export const escalaRefs = {
  '¿Sigue, se pausa o se cambia de vía? (calculadora disponible)': [8, 14, 16, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 34, 38],
  'Lista del ingreso (calculadora disponible)': [5, 13],
  'Lista del alta (calculadora disponible)': [17, 18, 35, 36],
  '¿Es un error o una decisión? (calculadora disponible)': [3]
};
export const escalaCalc = {
  '¿Sigue, se pausa o se cambia de vía? (calculadora disponible)': 'farmacoCasa',
  'Lista del ingreso (calculadora disponible)': 'listaIngreso',
  'Lista del alta (calculadora disponible)': 'listaAlta',
  '¿Es un error o una decisión? (calculadora disponible)': 'tipoDiferencia'
};

export const compGroups = [
  { title: 'La lista', items: ['La lista real: cómo obtenerla', 'Lo que casi nadie cuenta', '¿Error o decisión?', 'A quién primero, y qué se gana'] },
  { title: 'Los tres momentos', items: ['Ingreso: comparar y decidir', 'Salir de terapia intensiva', 'Alta: la lista que se lleva'] },
  { title: 'Lo que daña al omitirse', items: ['Los que no se quitan de golpe', 'Levodopa: a su hora', 'Clonidina y betabloqueador', 'Corticoides de uso prolongado', 'Baclofeno, benzodiacepinas y antidepresivos', 'IECA o ARA-II tras lesión renal aguda'] },
  { title: 'Lo que sobra', items: ['Lo que se quedó pegado', 'Cambio de marca y duplicados', 'Presión alta en el hospital: no correr'] }
];

export const complicacionesIntro = 'Dieciséis fichas: cómo hacer la lista, qué revisar en cada momento y qué fármacos dañan si se olvidan o se quedan.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  fisiopatologia: 'Por qué pasa',
  clinica: 'Qué buscar',
  criterios_dx: 'Qué decidir',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármaco y dosis',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'La receta dice qué se indicó. <strong>Solo la persona sabe qué toma.</strong> Se necesitan las dos versiones.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Preguntar' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Un fármaco de casa', color: '#2f5d62', target: 'definicion' },
  branches: [
    { title: '¿Lo toma de verdad?', sub: 'Entrevista y otra fuente', color: '#2f5d62', target: 'diagnostico', leaves: [] },
    { title: '¿Admite una pausa?', sub: 'Levodopa, corticoide, clonidina', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'No', sub: 'Darlo hoy, por otra vía si hace falta', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Sí', sub: 'Decidir con calma', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿Conviene hoy?', sub: 'Riñón, presión, sangrado', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Sí', sub: 'Seguir igual', color: '#3f6b52', target: 'complicaciones' },
      { title: 'No', sub: 'Pausar con fecha', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Al alta', sub: 'Sigue, cambia o se suspende', color: '#3d5a73', target: 'seguimiento', leaves: [] }
  ]
};

export const diagCites = { clinica: [5], laboratorio: [26, 30], no_invasivos: [5] };
export const clasificacionCite = [3, 13];
export const seguimientoCite = [17, 20, 23];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a6b', PETROLEO = '#2f5d62';
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const fila = (i, a, b, color) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 36}" width="468" height="36" fill="var(--panel)"/>`}
  <text x="16" y="${73 + i * 36}" font-size="14" fill="var(--ink)">${a}</text>
  <rect x="232" y="${62 + i * 36}" width="5" height="13" rx="2" fill="${color}"/>
  <text x="246" y="${73 + i * 36}" font-size="14" font-weight="700" fill="var(--ink)">${b}</text>`;
const tabla = (id, titulo, h1, h2, color, filas) => `<svg viewBox="0 0 480 ${56 + filas.length * 36}" role="img" aria-labelledby="${id}-t ${id}-d">
      <title id="${id}-t">${titulo}</title>
      <desc id="${id}-d">${filas.map(f => `${f[0]}: ${f[1]}`).join('. ')}.</desc>
      ${cabeza(6, 216, h1, color)}${cabeza(226, 248, h2, color)}
      ${filas.map((f, i) => fila(i, f[0], f[1], f[2])).join('')}
    </svg>`;
const paso = (y, color, t, s) => `
  <rect x="6" y="${y}" width="468" height="58" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="58" rx="2" fill="${color}"/>
  <text x="22" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 45}" font-size="13.5" fill="var(--ink)">${s}</text>`;

export const figuras = {
  pasos: {
    titulo: 'De la entrevista a la decisión',
    fuente: 'Ho 2026 y Lester 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="ps-t ps-d">
      <title id="ps-t">Cuatro pasos para reconciliar</title>
      <desc id="ps-d">Entrevistar a la persona o su cuidador, cruzar con otra fuente, comparar con las indicaciones y decidir cada fármaco.</desc>
      ${paso(6, PETROLEO, '1. Entrevistar', 'A la persona o a quien le da las medicinas')}
      ${paso(72, AZUL, '2. Cruzar', 'Bolsa de medicinas, farmacia, receta o expediente')}
      ${paso(138, AMBAR, '3. Comparar', 'Lista de casa junto a las indicaciones de hoy')}
      ${paso(204, VERDE, '4. Decidir y escribir', 'Seguir, cambiar o suspender, con el motivo')}
    </svg>`
  },
  recordatorios: {
    titulo: 'Lo que hay que nombrar',
    fuente: 'Ho 2026 (dibujo propio).',
    html: tabla('rc', 'Recordatorios para la entrevista', 'Pregunta por', 'Porque se olvida', PETROLEO, [
      ['Venta libre', 'Aspirina, AINE, antiácidos', ROJO], ['Por la piel o los ojos', 'Parches, cremas, gotas', AZUL], ['Inhalados', 'Inhalador, aerosol nasal', AZUL],
      ['Inyectados', 'Insulina, hueso, rodilla', MORADO], ['Naturales', 'Hierbas y suplementos', VERDE], ['Recientes', 'Antibióticos, muestras', AMBAR]
    ])
  },
  alta: {
    titulo: 'La lista del alta en cuatro partes',
    fuente: 'Elliott 2024 y Ziaeian 2012 (dibujo propio).',
    html: tabla('al', 'Las cuatro partes de la lista del alta', 'En la lista', 'Qué se escribe', VERDE, [
      ['Sigue igual', 'Dosis y horario', VERDE], ['Cambió', 'Dosis nueva y por qué', AMBAR], ['Es nuevo', 'Para qué y hasta cuándo', AZUL], ['Se suspendió', 'Por qué, y no tomarlo', ROJO]
    ])
  },
  diferencias: {
    titulo: 'Qué hacer con cada diferencia',
    fuente: 'Jošt 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 206" role="img" aria-labelledby="df-t df-d">
      <title id="df-t">Tres tipos de diferencia</title>
      <desc id="df-d">Con motivo y escrita, está bien. Con motivo y sin escribir, documentar. Sin motivo, corregir hoy.</desc>
      ${paso(6, VERDE, 'Con motivo y escrita', 'Decisión correcta: nada que corregir')}
      ${paso(72, AMBAR, 'Con motivo, sin escribir', 'Error de registro: anotar el porqué')}
      ${paso(138, ROJO, 'Sin motivo', 'Error no intencionado: corregir la indicación hoy')}
    </svg>`
  },
  golpe: {
    titulo: 'Los siete que no se quitan de golpe',
    fuente: 'Fuentes 20, 22, 23, 25, 31, 34 y 38 (dibujo propio).',
    html: tabla('gp', 'Siete fármacos y lo que causa omitirlos', 'Si se omite', 'Qué aparece', ROJO, [
      ['Levodopa', 'Rigidez y fiebre', ROJO], ['Corticoide', 'Hipotensión', ROJO], ['Clonidina', 'Presión muy alta', ROJO], ['Baclofeno', 'Fiebre y delirium', ROJO],
      ['Benzodiacepina', 'Abstinencia', MORADO], ['Betabloqueador', 'Taquicardia, isquemia', MORADO], ['Venlafaxina, paroxetina', 'Mareo, insomnio', AMBAR]
    ])
  },
  pegado: {
    titulo: 'Del hospital a la casa',
    fuente: 'Chinnappan 2024 y Marshall 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 176" role="img" aria-labelledby="pg-t pg-d">
      <title id="pg-t">Fármacos del hospital que siguen al alta</title>
      <desc id="pg-d">El protector gástrico siguió sin motivo en 45 de cada 100 personas que salieron con él. El antipsicótico nuevo de terapia siguió en 21 de cada 100.</desc>
      <text x="14" y="28" font-size="14" font-weight="700" fill="var(--ink)">Protector gástrico, sin motivo</text>
      <rect x="14" y="38" width="380" height="26" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="14" y="38" width="171" height="26" rx="5" fill="${AMBAR}"/>
      <text x="466" y="56" font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)">45 %</text>
      <text x="14" y="104" font-size="14" font-weight="700" fill="var(--ink)">Antipsicótico empezado en terapia</text>
      <rect x="14" y="114" width="380" height="26" rx="5" fill="var(--panel)" stroke="var(--line)"/><rect x="14" y="114" width="80" height="26" rx="5" fill="${MORADO}"/>
      <text x="466" y="132" font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)">21 %</text>
      <text x="240" y="166" font-size="13" text-anchor="middle" fill="var(--ink)">Parte de las personas que lo siguió tomando al alta</text>
    </svg>`
  }
};
