// topics/transiciones-documentacion/content.js - Transiciones de cuidado y documentación clínica.
// Fuentes (los números son los de bibliografia[]). Se leyó el pasaje de cada cifra.
//   Marco mexicano: [1], NOM-004-SSA3-2012, leída completa en el sitio de la Secretaría de Salud; [2], reglamento, artículos 73 a 75 y 79, leídos en el sitio de la Cámara de Diputados.
//   Solo resumen, porque el texto completo no está abierto: [4], [11], [17], [21], [25] y [26].
//   [3] y [20] están en Bibliografia/ y se leyeron ahí.
// Decisiones y desacuerdos:
//   - Pase de guardia: se enseña I-PASS por tener certeza moderada; SBAR queda para la llamada, donde tiene mejor apoyo [5, 6].
//     Los dos ensayos aleatorizados de I-PASS no encontraron diferencia en desenlaces clínicos [5]: se dice en la ficha.
//   - Formato de la nota: la NOM-004 fija el contenido, no el orden. Poner el análisis primero viene de [23], para urgencias.
//   - HOSPITAL: puntos de la validación internacional [14], con estancia de 5 días o más. En Europa se ha usado 8.
//   - Una fuente sobre egreso voluntario (Chest 2024) se descartó porque reserva la minería de texto.
// Huecos: sin estudio mexicano sobre pase de guardia o reingresos. La NOM-004 figura como vigente en el registro de normas de la Secretaría de Economía (platiica.economia.gob.mx).

export const meta = {
  id: 'transiciones-documentacion',
  titulo: 'Transiciones de cuidado y nota médica',
  accent: '#4a5d3a'
};

export const definicionText = `<p style="margin:0 0 14px;">Una transición es el momento en que <strong>otro se hace cargo del paciente</strong>: el cambio de guardia, la salida de terapia intensiva, el traslado o el alta.</p>
<p style="margin:0 0 14px;">Ahí se pierde información. Lo que se pierde casi nunca es el diagnóstico. Es el cultivo pendiente, la tarea de la noche o el motivo por el que se quitó un fármaco.</p>
<p style="margin:0;">La nota médica es la otra mitad: <strong>es el pase para quien no estuvo</strong>. Se escribe para que alguien más pueda decidir.</p>
<p style="margin:14px 0 0;">Lo clínico sirve en cualquier hospital. <strong>Las reglas legales citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [5, 9, 20];

export const bibliografia = [
  'Secretaría de Salud. Norma Oficial Mexicana NOM-004-SSA3-2012, Del expediente clínico. Diario Oficial de la Federación. 15 de octubre de 2012.',
  'Reglamento de la Ley General de Salud en Materia de Prestación de Servicios de Atención Médica. Diario Oficial de la Federación. Última reforma: 17 de julio de 2018.',
  'Starmer AJ, Spector ND, Srivastava R, West DC, Rosenbluth G, Allen AD, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med. 2014;371(19):1803-1812. doi:10.1056/NEJMsa1405556',
  'Starmer AJ, Spector ND, O\'Toole JK, Bismilla Z, Calaman S, Campos ML, et al. Implementation of the I-PASS handoff program in diverse clinical environments: A multicenter prospective effectiveness implementation study. J Hosp Med. 2023;18(1):5-14. doi:10.1002/jhm.12979',
  'McCarthy S, Motala A, Lawson E, Shekelle PG. Use of structured handoff protocols for within-hospital unit transitions: a systematic review from Making Healthcare Safer IV. BMJ Qual Saf. 2025;34(10):680-690. doi:10.1136/bmjqs-2024-018385',
  'Müller M, Jürgens J, Redaèlli M, Klingberg K, Hautz WE, Stock S. Impact of the communication and patient hand-off tool SBAR on patient safety: a systematic review. BMJ Open. 2018;8(8):e022202. doi:10.1136/bmjopen-2018-022202',
  'Arnold E, Wile R, Cornell E, Tominez P, Rojas JC, Lyons PG, et al. Flexible Fidelity: Adaptation of the ICU-PAUSE Handoff Tool During Implementation Across 11 ICUs. Crit Care Explor. 2026;8(1):e1362. doi:10.1097/CCE.0000000000001362',
  'Mueller S, Murray M, Goralnick E, Kelly C, Fiskio JM, Yoon C, et al. Implementation of a standardised accept note to improve communication during inter-hospital transfer: a prospective cohort study. BMJ Open Qual. 2023;12(4):e002518. doi:10.1136/bmjoq-2023-002518',
  'Chatterton B, Chen J, Schwarz EB, Karlin J. Primary Care Physicians\' Perspectives on High-Quality Discharge Summaries. J Gen Intern Med. 2024;39(8):1438-1443. doi:10.1007/s11606-023-08541-5',
  'Whitehead NS, Williams L, Meleth S, Kennedy S, Epner P, Singh H, et al. Interventions to Improve Follow-Up of Laboratory Test Results Pending at Discharge: A Systematic Review. J Hosp Med. 2018;13(9):631-636. doi:10.12788/jhm.2944',
  'Darragh PJ, Bodley T, Orchanian-Cheff A, Shojania KG, Kwan JL, Cram P. A Systematic Review of Interventions to Follow-Up Test Results Pending at Discharge. J Gen Intern Med. 2018;33(5):750-758. doi:10.1007/s11606-017-4290-9',
  'Giles C, Novakovic M, Hopman W, Barreto EF, Beaubien-Souligny W, Birks P, et al. The Quality of Discharge Summaries After Acute Kidney Injury. Can J Kidney Health Dis. 2023;10:20543581231199018. doi:10.1177/20543581231199018',
  'Chuen VL, Chan ACH, Ma J, Alibhai SMH, Chau V. The frequency and quality of delirium documentation in discharge summaries. BMC Geriatr. 2021;21(1):307. doi:10.1186/s12877-021-02245-3',
  'Donzé JD, Williams MV, Robinson EJ, Zimlichman E, Aujesky D, Vasilevskis EE, et al. International Validity of the HOSPITAL Score to Predict 30-Day Potentially Avoidable Hospital Readmissions. JAMA Intern Med. 2016;176(4):496-502. doi:10.1001/jamainternmed.2015.8462',
  'Tyler N, Hodkinson A, Planner C, Angelakis I, Keyworth C, Hall A, et al. Transitional Care Interventions From Hospital to Community to Reduce Health Care Use and Improve Patient Outcomes: A Systematic Review and Network Meta-Analysis. JAMA Netw Open. 2023;6(11):e2344825. doi:10.1001/jamanetworkopen.2023.44825',
  'Chauhan U, McAlister FA. Comparison of Mortality and Hospital Readmissions Among Patients Receiving Virtual Ward Transitional Care vs Usual Postdischarge Care: A Systematic Review and Meta-analysis. JAMA Netw Open. 2022;5(6):e2219113. doi:10.1001/jamanetworkopen.2022.19113',
  'Albrecht JS, Gruber-Baldini AL, Hirshon JM, Brown CH, Goldberg R, Rosenberg JH, et al. Hospital discharge instructions: comprehension and compliance among older adults. J Gen Intern Med. 2014;29(11):1491-1498. doi:10.1007/s11606-014-2956-0',
  'Parikh P, Jaisinghani P, Kaloth S, Konakanchi A, Yanamala N, Kim S. Enhancing Patient Understanding of Hospitalization and Post-Discharge Needs: The Impact of Physician-Led Verbal Communication and Teach-Back Method. J Gen Intern Med. 2025;40(9):2103-2110. doi:10.1007/s11606-025-09510-w',
  'Albayati A, Douedi S, Alshami A, Hossain MA, Sen S, Buccellato V, et al. Why Do Patients Leave against Medical Advice? Reasons, Consequences, Prevention, and Interventions. Healthcare (Basel). 2021;9(2):111. doi:10.3390/healthcare9020111',
  'Kuhn T, Basch P, Barr M, Yackel T. Clinical documentation in the 21st century: executive summary of a policy position paper from the American College of Physicians. Ann Intern Med. 2015;162(4):301-303. doi:10.7326/M14-2128',
  'Tsou AY, Lehmann CU, Michel J, Solomon R, Possanza L, Gandhi T. Safe Practices for Copy and Paste in the EHR. Systematic Review, Recommendations, and Novel Model for Health IT Collaboration. Appl Clin Inform. 2017;8(1):12-34. doi:10.4338/ACI-2016-09-R-0150',
  'Tsimiklis J, Howson S, Kovoor J, Tan S, Stretton B, Gupta A, et al. Copying in medical documentation: developing an evidence-based approach. Intern Med J. 2025;55(1):84-88. doi:10.1111/imj.16590',
  'Genes N, Sills J, Heaton HA, Shy BD, Scofi J. Addressing Note Bloat: Solutions for Effective Clinical Documentation. J Am Coll Emerg Physicians Open. 2025;6(1):100031. doi:10.1016/j.acepjo.2024.100031',
  'Payne TH, Keller C, Arora P, Brusati A, Levin J, Salgaonkar M, et al. Writing Practices Associated With Electronic Progress Notes and the Preferences of Those Who Read Them: Descriptive Study. J Med Internet Res. 2021;23(10):e30165. doi:10.2196/30165',
  'Goddu AP, O\'Conor KJ, Lanzkron S, Saheed MO, Saha S, Peek ME, et al. Do Words Matter? Stigmatizing Language and the Transmission of Bias in the Medical Record. J Gen Intern Med. 2018;33(5):685-691. doi:10.1007/s11606-017-4289-2',
  'Healy M, Richard A, Kidia K. How to Reduce Stigma and Bias in Clinical Communication: a Narrative Review. J Gen Intern Med. 2022;37(10):2533-2540. doi:10.1007/s11606-022-07609-y'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo se pierde información',
      tituloB: 'Qué es lo que se pierde',
      compensada: 'Cambio de guardia. Salida de terapia intensiva. Traslado a otro hospital. Alta a casa. Egreso voluntario.',
      descompensada: 'Estudios sin resultado. Tareas sin dueño. El motivo de un cambio de fármaco. Un hallazgo incidental. Lo que se haría si el paciente empeora.'
    },
    laboratorio: [
      { prueba: 'Resultados pendientes', utilidad: 'Antes de cada transición, hacer la lista y escribir quién los revisará.' },
      { prueba: 'Últimos valores al alta', utilidad: 'Creatinina, hemoglobina y sodio. Quien recibe necesita con qué comparar.' },
      { prueba: 'Hallazgos incidentales', utilidad: 'Nódulo pulmonar, tiroideo o suprarrenal: ponerlos en un apartado propio.' }
    ],
    no_invasivos: [
      { metodo: 'Pase con I-PASS', interpretacion: 'Ordena el cambio de guardia en cinco pasos.', cutoff: 'Cerca de 2 a 3 minutos por paciente' },
      { metodo: 'Pedir que lo explique', interpretacion: 'La persona repite el plan con sus palabras. Muestra qué faltó explicar.', cutoff: 'En todas las altas' },
      { metodo: 'HOSPITAL', interpretacion: 'Estima el riesgo de reingreso evitable a 30 días.', cutoff: '7 puntos o más: alto' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Son listas para usar <strong>antes de entregar</strong>: el pase, la nota, el alta. Sirven para detectar huecos, no para calificar a nadie.',
    escalas: [
      { nombre: 'Antes de irte de la guardia (calculadora disponible)', componentes: 'Gravedad · resumen · tareas · contingencia · síntesis', formula: 'Una revisión por paciente.', interpretacion: 'Señala qué falta decir.' },
      { nombre: 'Revisar la nota de egreso (calculadora disponible)', componentes: 'Diez puntos de la norma mexicana y tres de quien recibe', formula: 'Marcar lo que ya está escrito.', interpretacion: 'Señala lo que el siguiente médico va a buscar.' },
      { nombre: '¿Quién puede reingresar? (calculadora disponible)', componentes: 'Hemoglobina · sodio · oncología · procedimiento · urgencia · ingresos · estancia', formula: 'HOSPITAL, de 0 a 13 puntos.', interpretacion: '0 a 4 bajo, 5 a 6 intermedio, 7 o más alto.' },
      { nombre: 'Revisar la nota de evolución (calculadora disponible)', componentes: 'Diez puntos', formula: 'Contenido mínimo de la NOM-004, de México.', interpretacion: 'Señala lo que falta.' },
      { nombre: 'Se quiere ir: qué debe quedar (calculadora disponible)', componentes: 'Ocho puntos', formula: 'Norma y reglamento de México.', interpretacion: 'Revisar antes de que se vaya.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'El pase de guardia', color: '#4a5d3a',
      figura: 'ipass',
      modalLabels: { criterios_dx: 'Los cinco pasos' },
      definicion: 'Entregas información y también la responsabilidad. I-PASS es el método con mejor evidencia.',
      criterios_dx: 'Gravedad. Resumen. Tareas, con hora y responsable. Qué hacer si algo sale mal. Y quien recibe repite lo que entendió.',
      epidemiologia: 'En 10 740 ingresos pediátricos bajaron 23 % los errores y 30 % los daños prevenibles. El pase no tomó más tiempo.',
      tx_medico: 'Empezar por el más grave. Hablado y por escrito. En un lugar donde se pueda preguntar.',
      criterios_tips: 'No leer toda la historia. No decir «sin pendientes» si no lo revisaste.',
      pronostico: 'En 32 hospitales, con medicina interna incluida, bajaron 47 % los daños ligados al pase. Casi todo son estudios de antes y después: los dos ensayos aleatorizados no mostraron diferencia en desenlaces.',
      algoritmo: ['El más grave primero', 'Resumen breve', 'Tareas con hora', 'Si pasa esto, haz esto', 'Que lo repita']
    },
    {
      nombre: 'Si pasa esto, haz esto', color: '#4a5d3a',
      figura: 'contingencia',
      modalLabels: { criterios_dx: 'Cómo se dice' },
      definicion: 'Es la parte del pase que más se omite, y la que más sirve de madrugada.',
      criterios_dx: 'Un problema probable, el dato que avisa y la acción. Ejemplo: «si la presión baja de 90, sube la norepinefrina y llámame».',
      epidemiologia: 'Antes del entrenamiento, solo 29 % de los pases hablados tenía un buen plan de contingencia. Después, 78 %.',
      tx_medico: 'Uno o dos problemas por paciente. Decir también qué no hacer y por qué: «no le pases líquidos, ayer se congestionó».',
      criterios_tips: '«Lo vigilas» no es un plan. Falta el dato, la hora y qué hacer.',
      algoritmo: ['¿Qué puede pasar?', '¿Cómo me doy cuenta?', '¿Qué hago?', '¿A quién llamo?']
    },
    {
      nombre: 'La llamada urgente', color: '#8c2e3a',
      figura: 'sbar',
      modalLabels: { criterios_dx: 'Cuatro frases' },
      definicion: 'SBAR ordena una llamada en menos de un minuto. Funciona mejor por teléfono.',
      criterios_dx: 'Situación: quién eres y qué pasa. Antecedentes: lo mínimo. Análisis: qué crees que es. Recomendación: qué necesitas y para cuándo.',
      tx_medico: 'Tener a la mano signos vitales, últimos estudios y fármacos. Al final, repetir la indicación recibida en voz alta.',
      pronostico: 'La evidencia de que reduce daños es de certeza baja. Aun así, ordena la llamada y no cuesta nada.',
      criterios_tips: 'No empezar por los antecedentes. Pedir algo concreto: «necesito que vengas a verlo ya».',
      algoritmo: ['Qué pasa', 'Contexto mínimo', 'Qué creo', 'Qué necesito', 'Repetir la indicación']
    },
    {
      nombre: 'De terapia intensiva al piso', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Qué debe llevar la nota' },
      definicion: 'Pasa de mucha vigilancia a poca, y cambia todo el equipo.',
      criterios_dx: 'Motivo del ingreso a terapia y resumen del curso. Qué sigue sin explicación. Estudios pendientes. Interconsultantes activos. Cambios en los fármacos de casa. Tareas. Voluntades y a quién llamar. Exploración al salir.',
      epidemiologia: 'Con una plantilla de 11 puntos, en cuatro hospitales el motivo de ingreso estuvo en todas las notas. La lista de tareas, solo en 48 %.',
      tx_medico: 'Revisar qué fármacos y dispositivos ya no hacen falta. El método para los fármacos está en «Reconciliación medicamentosa».',
      criterios_tips: 'Escribir la duda: «no sabemos por qué tuvo fiebre». Ocultarla hace que nadie la busque.',
      algoritmo: ['Por qué entró', 'Qué se hizo', 'Qué falta saber', 'Fármacos y dispositivos', 'Tareas', 'Llamada al piso']
    },
    {
      nombre: 'Traslado a otro hospital', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'La nota de traslado' },
      definicion: 'Primero se estabiliza. Después se acuerda quién recibe, y entonces se mueve.',
      criterios_dx: 'Hospital que envía y hospital que recibe. Resumen con motivo del envío, diagnóstico y tratamiento ya dado. Anexar copia.',
      tx_medico: 'Hablar de médico a médico antes de salir. Dar gravedad, infusiones en curso y lo que puede fallar en el camino. Llamar otra vez si cambia algo.',
      prevencion: 'En México, el reglamento obliga a tratar o estabilizar la urgencia. Si no hay recursos, el otro hospital del sector está obligado a recibir. El traslado corre a cargo de quien envía; si no tiene transporte adecuado, se usa el de quien recibe.',
      epidemiologia: 'En 1658 traslados, una nota de aceptación estándar se asoció con 27 % menos errores reportados.',
      criterios_tips: 'No mandar solo la hoja de laboratorio. El resumen dice qué se pensó, no solo qué se midió.',
      algoritmo: ['Estabilizar', 'Hablar con quien recibe', 'Nota con copia', 'Traslado vigilado', 'Confirmar la llegada']
    },
    {
      nombre: 'La nota de egreso', color: '#3d5a73',
      figura: 'egreso',
      modalLabels: { criterios_dx: 'Lo que exige la norma (México)', tx_medico: 'Lo que pide quien recibe' },
      definicion: 'La lee alguien que no te conoce, con poco tiempo y el paciente enfrente.',
      criterios_dx: 'Fechas de ingreso y egreso, motivo, diagnósticos finales, evolución y estado actual, manejo, problemas pendientes, plan, vigilancia, factores de riesgo y pronóstico. Si murió, las causas.',
      tx_medico: 'Una lista de tareas hasta arriba. Estudios pendientes. Hallazgos incidentales. Por qué cambió cada fármaco. Hasta cuándo va el antibiótico, el anticoagulante y el opioide.',
      criterios_tips: 'Sobra el día a día: «subió a 3 litros, bajó a 2». Sobra lo que solo servía en el hospital. Contar la historia en pocas líneas.',
      algoritmo: ['Tareas arriba', 'Diagnósticos finales', 'Historia breve', 'Fármacos: qué y por qué', 'Pendientes con dueño', 'Cita con fecha']
    },
    {
      nombre: 'Se fue con un cultivo pendiente', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Antes de firmar el alta', laboratorio: 'Qué escribir de cada estudio' },
      definicion: 'El resultado llega cuando ya nadie lo espera.',
      epidemiologia: 'De los estudios pendientes al alta, 30 a 40 % trae un resultado que podría cambiar el tratamiento.',
      criterios_dx: 'Revisar la lista de estudios enviados. Decidir si alguno debe retrasar el alta. Nombrar a la persona que verá cada resultado.',
      laboratorio: 'Nombre, fecha de envío, por qué se pidió, quién lo revisará y qué hacer si sale positivo.',
      tx_medico: 'Avisar también al paciente. Anotar un teléfono que sí conteste.',
      pronostico: 'Las plantillas con un campo para pendientes mejoran el registro. Los avisos automáticos ayudan a que el médico se entere. Falta demostrar que eviten daños.',
      criterios_tips: '«Pendiente cultivo» no basta. Sin nombre propio, no es de nadie.',
      algoritmo: ['Lista de enviados', '¿Puede esperar?', 'Nombre del responsable', 'Plan si es positivo', 'Teléfono']
    },
    {
      nombre: 'Lo que casi siempre falta', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Tras una lesión renal aguda', dx_diferencial: 'Tras un delirium' },
      definicion: 'Dos diagnósticos que cambian el futuro del paciente y se omiten en el alta.',
      criterios_dx: 'Causa. Creatinina basal, máxima y al alta. Qué fármacos evitar o reiniciar, y cuándo. Fecha del siguiente laboratorio y de la cita.',
      dx_diferencial: 'Escribir la palabra «delirium», su causa, qué se hizo, si ya cedió y cómo seguirlo.',
      epidemiologia: 'Tras lesión renal aguda, solo 18 % de las notas tenía la creatinina basal y 27 % qué hacer con los fármacos. En personas mayores con delirium, 64 % de las notas usó la palabra.',
      criterios_tips: '«Desorientado» no es un diagnóstico y nadie lo va a seguir.',
      algoritmo: ['Nombrar el diagnóstico', 'Causa', 'Cómo sale hoy', 'Qué evitar', 'Cuándo revisar']
    },
    {
      nombre: '¿Quién va a reingresar?', color: '#8a6a2e',
      figura: 'hospital',
      modalLabels: { criterios_dx: 'HOSPITAL en una línea' },
      definicion: 'Es difícil saberlo a simple vista. Una escala ayuda a decidir en quién poner más tiempo.',
      criterios_dx: 'Hemoglobina, oncología, sodio, procedimiento, ingreso urgente, ingresos previos y estancia. Con 7 puntos o más, 23 % tuvo un reingreso evitable a 30 días.',
      tx_medico: 'Cita con fecha, conciliar fármacos, explicar el plan y llamar después. Lo sencillo funciona: en 126 ensayos, los programas de baja complejidad fueron los que más redujeron reingresos a 30 días.',
      epidemiologia: 'El seguimiento a distancia, con un equipo que llama y visita, bajó muertes y reingresos en insuficiencia cardiaca. No se demostró lo mismo en otros diagnósticos.',
      criterios_tips: 'Un puntaje bajo no autoriza a saltarse la explicación. La escala no mide si vive solo ni si puede pagar el tratamiento.',
      algoritmo: ['Calcular al alta', '¿7 o más?', 'Cita con fecha', 'Fármacos', 'Llamada']
    },
    {
      nombre: 'Explicar el alta', color: '#3f6b52',
      modalLabels: { criterios_dx: 'Cuatro cosas que debe saber' },
      definicion: 'Entregar la hoja no es explicar. Que asienta tampoco es entender.',
      criterios_dx: 'Por qué se internó. Qué se le hizo. Qué fármacos cambiaron. Qué sigue y con quién.',
      epidemiologia: 'A los 5 días del alta, 27 % de las personas mayores no entendía sus fármacos y la mitad no entendía la dieta.',
      tx_medico: 'Pedir que lo cuente: «para saber si me expliqué bien, ¿cómo va a tomar esto en casa?». Corregir y volver a preguntar. Incluir a quien lo cuida.',
      pronostico: 'En 120 personas, explicarlo así y por escrito mejoró la comprensión de los cuatro puntos.',
      criterios_tips: 'No preguntar «¿tiene dudas?»: casi todos dicen que no. Evitar siglas y nombres técnicos.',
      algoritmo: ['Cuatro puntos', 'Palabras sencillas', 'Que lo cuente', 'Corregir', 'Datos de alarma por escrito']
    },
    {
      nombre: 'Se quiere ir', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'La hoja de egreso voluntario (México)' },
      definicion: 'Antes de sacar la hoja, preguntar por qué. A veces tiene solución: dinero, un hijo solo en casa, dolor mal tratado.',
      criterios_dx: 'Fecha y hora. Razones del egreso. Resumen clínico. Medidas para cuidar su salud. Firma del paciente o representante, del médico y de dos testigos. Se emite por duplicado.',
      tx_medico: 'Valorar si entiende y puede decidir. Explicar lo que puede pasar. Ofrecer el mejor plan posible: receta, cita y datos de alarma. Decirle que puede regresar.',
      epidemiologia: 'Ocurre en 1 a 2 % de los ingresos. En una cohorte, el riesgo de reingresar en 7 días fue más del doble.',
      criterios_tips: 'La hoja no es un castigo ni sustituye el tratamiento. Si no puede decidir, no es un egreso voluntario. Cómo valorarlo está en «Consentimiento informado y confidencialidad».',
      algoritmo: ['¿Por qué se va?', '¿Se puede resolver?', '¿Puede decidir?', 'Explicar', 'Plan alternativo', 'Hoja y testigos']
    },
    {
      nombre: 'Toda nota lleva esto', color: '#3d5a73',
      figura: 'norma',
      modalLabels: { criterios_dx: 'Mínimos de la NOM-004 (México)' },
      definicion: 'En México, la NOM-004 fija el contenido, en papel o en computadora.',
      criterios_dx: 'Nombre completo, edad y sexo del paciente. Fecha y hora. Nombre completo y firma de quien escribe. Lenguaje técnico, letra legible, sin abreviaturas, tachaduras ni enmendaduras.',
      tx_medico: 'En hospitalización, al menos una nota de evolución al día. En urgencias, cada vez que se atiende al paciente.',
      criterios_tips: 'Escribir la hora real de la atención. Si la nota se hace después, decirlo.',
      prevencion: 'El expediente se conserva al menos 5 años desde el último acto médico.',
      algoritmo: ['Quién es', 'Fecha y hora', 'Contenido', 'Sin abreviaturas', 'Nombre y firma']
    },
    {
      nombre: 'La nota de evolución', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Contenido mínimo', tx_medico: 'Cómo hacerla útil' },
      definicion: 'Responde tres preguntas: cómo está hoy, qué creemos que tiene y qué vamos a hacer.',
      criterios_dx: 'Evolución del cuadro. Signos vitales. Resultados relevantes. Diagnósticos. Pronóstico. Tratamiento, con dosis, vía y periodicidad.',
      tx_medico: 'Escribir el razonamiento: por qué ese diagnóstico, por qué ese cambio. Poner el análisis y el plan al inicio ayuda a encontrarlos; la norma mexicana no fija el orden.',
      epidemiologia: 'En 4938 notas de hospital, la longitud media fue de 886 palabras. Las firmadas tarde se leyeron menos.',
      criterios_tips: '«Mismo manejo» no dice nada. Tampoco pegar todos los laboratorios: elegir los que cambian la decisión.',
      algoritmo: ['Cómo está hoy', 'Qué cambió', 'Qué creo', 'Qué haré', 'Firmar temprano']
    },
    {
      nombre: 'Copiar y pegar', color: '#8c2e3a',
      figura: 'copiar',
      modalLabels: { criterios_dx: 'Qué revisar siempre' },
      definicion: 'Ahorra tiempo y arrastra errores. Una nota copiada entera es la más riesgosa.',
      criterios_dx: 'La lista de problemas, el día de antibiótico, los estudios «pendientes», los signos vitales y la exploración. Ahí se quedan los datos viejos.',
      epidemiologia: 'Entre 66 y 90 % de los médicos copia de forma habitual. En un hospital, 8 % de las notas tenía un dato falso arrastrado, siempre en la lista de problemas.',
      tx_medico: 'Copiar solo lo que sigue siendo cierto. Leerlo, editarlo y decir de dónde viene. Usar fechas: «ceftriaxona, inicio 3 de marzo» no caduca; «día 2» sí.',
      criterios_tips: 'No copiar la nota completa. No copiar la exploración que no hiciste. Verificar que sea el paciente correcto.',
      algoritmo: ['¿Sigue siendo cierto?', 'Editar', 'Fechas, no días', 'Decir la fuente', 'Releer antes de firmar']
    },
    {
      nombre: 'Palabras que hacen daño', color: '#5a3a6b',
      figura: 'palabras',
      modalLabels: { criterios_dx: 'Cómo cambiarlas' },
      definicion: 'La nota enseña a los demás cómo mirar al paciente.',
      criterios_dx: 'Primero la persona y después el diagnóstico. Sin etiquetas ni culpa. Sin comillas que insinúen que miente. Describir el hecho y su causa.',
      epidemiologia: 'En un experimento con 413 estudiantes y residentes, leer una nota con lenguaje negativo empeoró su actitud y llevó a tratar menos el dolor.',
      tx_medico: 'Escribir como si el paciente fuera a leerlo. Puede pedir un resumen de su expediente.',
      criterios_tips: 'No poner el origen, la ocupación o la religión en la primera línea si no cambia el diagnóstico.',
      algoritmo: ['¿Lo diría enfrente?', 'Quitar la etiqueta', 'Describir el hecho', 'Buscar la causa']
    },
    {
      nombre: 'Pedir y contestar una interconsulta', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Lo que exige la norma (México)', tx_medico: 'Cómo pedirla' },
      definicion: 'Una buena pregunta recibe una buena respuesta.',
      criterios_dx: 'La solicitud la escribe el médico tratante. La nota, el interconsultado: criterios diagnósticos, plan de estudios y sugerencias de diagnóstico y tratamiento.',
      tx_medico: 'Escribir una pregunta concreta, la urgencia y lo que ya se hizo. Si es urgente, llamar además de escribir.',
      criterios_tips: '«Valoración por cardiología» no es una pregunta. «¿Conviene anticoagular con plaquetas de 40 mil?» sí lo es.',
      algoritmo: ['Una pregunta', 'Urgencia', 'Resumen', 'Llamar si urge', 'Leer la respuesta y decidir']
    },
    {
      nombre: '¿De quién es el expediente?', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Lo que dice la norma (México)' },
      definicion: 'En México, el expediente es del hospital. La información es del paciente.',
      criterios_dx: 'El paciente tiene derechos sobre sus datos. El resumen clínico se pide por escrito. A terceros solo se entrega con solicitud escrita del paciente, su representante o un médico autorizado. También pueden solicitarlo las autoridades competentes.',
      tx_medico: 'Ante una petición, avisar al área jurídica o al archivo del hospital. No entregar copias por cuenta propia.',
      prevencion: 'Para publicar o enseñar con datos o fotografías que lo identifiquen, hace falta su autorización escrita.',
      criterios_tips: 'No mandar fotos del expediente a grupos de mensajes. Lo demás sobre el secreto médico está en «Consentimiento informado y confidencialidad».',
      algoritmo: ['¿Quién lo pide?', '¿Por escrito?', '¿Autorizado?', 'Canal del hospital', 'Dejar constancia']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Un minuto antes de cada transición evita una llamada en la madrugada.',
    parametros: [
      'Cada guardia: pase hablado y escrito, empezando por el más grave',
      'Cada día: nota de evolución, con fecha, hora y firma',
      'Cada semana: revisar la lista de problemas y borrar lo que ya no es cierto',
      'Desde el ingreso: empezar a planear el alta',
      'El día previo al alta: pendientes, fármacos y cita',
      'Al alta: explicar y pedir que lo cuente',
      'Después: una llamada a quien tiene más riesgo'
    ],
    criterios_uci_general: 'Un paciente inestable no se entrega solo por escrito. Se entrega en persona, junto a la cama si es posible.',
    criterios_tips_general: 'No dar por hecho que alguien más lo vio. Lo que no tiene nombre no tiene dueño.',
    criterios_trasplante_general: 'Al médico que recibe, si hay un resultado grave después del alta. Al paciente también, el mismo día.',
    prevencion: '<strong>En el servicio</strong>, acordar una hora y un lugar para el pase, con pocas interrupciones. <strong>En el formato de egreso</strong>, agregar un campo para estudios pendientes y responsable. <strong>Al enseñar</strong>, escuchar pases y dar retroalimentación.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [3]: errores 24.5 contra 18.8 por 100 ingresos; eventos prevenibles 4.7 contra 3.3. [4]: 32 hospitales, 47 %. [5]: "only two randomised trials, and neither found a statistically significant effect".
  'El pase de guardia': { definicion: [5], criterios_dx: [3], epidemiologia: [3], tx_medico: [3], pronostico: [4, 5] },
  // [3]: plan de contingencia "what to do if adverse contingencies occur". [4]: contingencia hablada de alta calidad 29 contra 78 %.
  'Si pasa esto, haz esto': { criterios_dx: [3], epidemiologia: [4] },
  // [6]: "especially when used to structure communication over the phone". [5]: certeza baja.
  'La llamada urgente': { definicion: [6], criterios_dx: [6], pronostico: [5, 6] },
  // [7]: once componentes; motivo 100 %, tareas 48 %.
  'De terapia intensiva al piso': { definicion: [5, 7], criterios_dx: [7], epidemiologia: [7], criterios_tips: [7] },
  // [1] numeral 6.4. [2] artículos 73 a 75. [8]: 11.5 contra 15.8, OR ajustada 0.73.
  'Traslado a otro hospital': { criterios_dx: [1], prevencion: [2], epidemiologia: [8] },
  // [1] numeral 8.9. [9] tabla 2.
  'La nota de egreso': { definicion: [9], criterios_dx: [1], tx_medico: [9], criterios_tips: [9] },
  // [11]: "Thirty to 40% ... potentially actionable results". [10]: "notification of person responsible for follow-up".
  'Se fue con un cultivo pendiente': { epidemiologia: [11], criterios_dx: [10], laboratorio: [9, 10], pronostico: [10, 11] },
  // [12]: nueve elementos; basal 18 %, fármacos 27 %. [13]: "delirium" en 63.6 %.
  'Lo que casi siempre falta': { criterios_dx: [12], dx_diferencial: [13], epidemiologia: [12, 13] },
  // [14] tabla 3: 22.8 %. [15]: baja complejidad, OR 0.78 a 30 días. [16]: insuficiencia cardiaca, RR 0.86 y 0.84.
  '¿Quién va a reingresar?': { criterios_dx: [14], tx_medico: [15], epidemiologia: [16], criterios_tips: [14] },
  // [17]: 27 % fármacos, 50 % dieta. [18]: los cuatro dominios.
  'Explicar el alta': { criterios_dx: [18], epidemiologia: [17], tx_medico: [18], pronostico: [18] },
  // [1] numeral 10.2; [2] artículo 79. [19]: 1 a 2 % de los ingresos; 2.36 veces a 7 días.
  'Se quiere ir': { definicion: [19], criterios_dx: [1, 2], epidemiologia: [19] },
  // [1] numerales 5.4, 5.9 a 5.12, 7.2 y 8.3.
  'Toda nota lleva esto': { definicion: [1], criterios_dx: [1], tx_medico: [1], prevencion: [1] },
  // [1] numeral 6.2. [23] tabla 3 (APSO). [24]: 4938 notas.
  'La nota de evolución': { criterios_dx: [1], tx_medico: [20, 23], epidemiologia: [24], criterios_tips: [23] },
  // [20]: copiar la nota entera "is inherently risky and should be avoided". [21]: 66 a 90 %. [22]: 8 de 97 notas, todas en la lista de problemas.
  'Copiar y pegar': { definicion: [20], criterios_dx: [20, 22], epidemiologia: [21, 22], tx_medico: [20, 21, 22], criterios_tips: [20, 21] },
  // [26]: siete estrategias. [25]: 413 participantes, 20.6 contra 25.6 en actitud.
  'Palabras que hacen daño': { criterios_dx: [26], epidemiologia: [25], tx_medico: [1, 26], criterios_tips: [26] },
  // [1] numerales 6.3 y 7.2.1.
  'Pedir y contestar una interconsulta': { criterios_dx: [1] },
  // [1] numerales 5.4 a 5.7.
  '¿De quién es el expediente?': { definicion: [1], criterios_dx: [1], prevencion: [1] }
};

export const estigmasTitulo = 'Señales de una mala entrega';
export const estigmas = [
  { s: '«Sin pendientes»', p: 'Nadie revisó', desc: 'Preguntar por cultivos, estudios de imagen e interconsultas.' },
  { s: '«Lo vigilas»', p: 'Sin plan de contingencia', desc: 'Pedir el dato, la hora y la acción.' },
  { s: '«Día 2 de antibiótico» por una semana', p: 'Nota copiada', desc: 'Buscar la fecha real de inicio.' },
  { s: 'Exploración idéntica cada día', p: 'Nota copiada', desc: 'Volver a explorar antes de decidir.' },
  { s: '«Acudir a su clínica»', p: 'Alta sin seguimiento', desc: 'Poner fecha, lugar y motivo.' },
  { s: '«Paciente difícil»', p: 'Etiqueta', desc: 'Averiguar qué pasó. Puede haber dolor, miedo o delirium.' }
];

export const escalaRefs = {
  'Antes de irte de la guardia (calculadora disponible)': [3],
  'Revisar la nota de egreso (calculadora disponible)': [1, 9, 10],
  '¿Quién puede reingresar? (calculadora disponible)': [14],
  'Revisar la nota de evolución (calculadora disponible)': [1],
  'Se quiere ir: qué debe quedar (calculadora disponible)': [1, 2]
};
export const escalaCalc = {
  'Antes de irte de la guardia (calculadora disponible)': 'revisarPase',
  'Revisar la nota de egreso (calculadora disponible)': 'revisarEgreso',
  '¿Quién puede reingresar? (calculadora disponible)': 'hospitalScore',
  'Revisar la nota de evolución (calculadora disponible)': 'revisarNota',
  'Se quiere ir: qué debe quedar (calculadora disponible)': 'egresoVoluntario'
};

export const compGroups = [
  { title: 'Entregar al paciente', items: ['El pase de guardia', 'Si pasa esto, haz esto', 'La llamada urgente', 'De terapia intensiva al piso', 'Traslado a otro hospital'] },
  { title: 'El alta', items: ['La nota de egreso', 'Se fue con un cultivo pendiente', 'Lo que casi siempre falta', '¿Quién va a reingresar?', 'Explicar el alta', 'Se quiere ir'] },
  { title: 'Escribir la nota', items: ['Toda nota lleva esto', 'La nota de evolución', 'Copiar y pegar', 'Palabras que hacen daño', 'Pedir y contestar una interconsulta', '¿De quién es el expediente?'] }
];

export const complicacionesIntro = 'Diecisiete fichas: cómo entregar a un paciente, cómo darlo de alta y cómo escribir una nota que sirva a quien la lee.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Qué se ha medido',
  fisiopatologia: 'Por qué pasa',
  clinica: 'Cómo se ve',
  criterios_dx: 'Qué incluir',
  laboratorio: 'Estudios',
  dx_diferencial: 'No confundir',
  tx_medico: 'Cómo hacerlo',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién avisar',
  pronostico: 'Qué tan bien funciona',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Rutina',
  prevencion: 'Lo que dice la norma (México)'
};

export const diagnosticoIntro = 'Antes de entregar a un paciente, buscar <strong>lo que todavía no termina</strong>.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué se pierde' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Rutina' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Alguien más se hará cargo', color: '#4a5d3a', target: 'diagnostico' },
  branches: [
    { title: 'Otro turno', sub: 'Pase de guardia', color: '#4a5d3a', target: 'complicaciones', leaves: [
      { title: 'I-PASS', sub: 'Cinco pasos', color: '#4a5d3a', target: 'clasificacion' }
    ] },
    { title: 'Otro servicio', sub: 'Terapia, piso o traslado', color: '#5a3a6b', target: 'complicaciones', leaves: [
      { title: 'Nota y llamada', sub: 'De médico a médico', color: '#5a3a6b', target: 'complicaciones' }
    ] },
    { title: 'Su casa', sub: 'Alta', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Nota de egreso', sub: 'Pendientes con dueño', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Explicar', sub: 'Que lo cuente', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Se quiere ir', sub: 'Egreso voluntario', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Preguntar por qué', sub: 'Antes de la hoja', color: '#8c2e3a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [5, 9], laboratorio: [9, 10, 12], no_invasivos: [3, 14, 18] };
export const clasificacionCite = [1, 3, 14];
export const seguimientoCite = [1, 3, 10, 15];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a6b', TEMA = '#4a5d3a';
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
const pasos = (id, titulo, filas) => `<svg viewBox="0 0 480 ${filas.length * 64 + 6}" role="img" aria-labelledby="${id}-t ${id}-d">
      <title id="${id}-t">${titulo}</title>
      <desc id="${id}-d">${filas.map(f => `${f[1]}: ${f[2]}`).join('. ')}.</desc>
      ${filas.map(([letra, t, s, color], i) => `
  <rect x="6" y="${6 + i * 64}" width="468" height="56" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${6 + i * 64}" width="46" height="56" rx="7" fill="${color}"/>
  <text x="29" y="${42 + i * 64}" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">${letra}</text>
  <text x="66" y="${29 + i * 64}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="66" y="${50 + i * 64}" font-size="13.5" fill="var(--ink)">${s}</text>`).join('')}
    </svg>`;

export const figuras = {
  ipass: {
    titulo: 'I-PASS: cinco pasos por paciente',
    fuente: 'Starmer 2014 (dibujo propio). Ejemplo ficticio.',
    html: pasos('ip', 'Los cinco pasos de I-PASS', [
      ['I', 'Gravedad', '«A vigilar»', ROJO],
      ['P', 'Resumen', '«Neumonía, tercer día, oxígeno a 3 litros»', TEMA],
      ['A', 'Tareas', '«Revisa la gasometría de las 22 horas»', TEMA],
      ['S', 'Qué hacer si…', '«Si satura menos de 88 %, valora terapia»', AMBAR],
      ['S', 'Síntesis de quien recibe', '«Entonces veo la gasometría y si baja…»', VERDE]
    ])
  },
  contingencia: {
    titulo: 'De frase vacía a plan',
    fuente: 'Dibujo propio. Ejemplos ficticios.',
    html: tabla('ct', 'Frases del pase y cómo mejorarlas', 'No ayuda', 'Sí ayuda', AMBAR, [
      ['«Lo vigilas»', '«Presión a las 2 y a las 4»', VERDE], ['«Está delicado»', '«Si baja de 90, llámame»', VERDE],
      ['«Sangró un poco»', '«Hemoglobina a las 12»', VERDE], ['«Cualquier cosa, avisas»', '«Terapia ya lo conoce»', VERDE]
    ])
  },
  sbar: {
    titulo: 'SBAR: una llamada de un minuto',
    fuente: 'Müller 2018 (dibujo propio). Ejemplo ficticio.',
    html: pasos('sb', 'Los cuatro pasos de SBAR', [
      ['S', 'Situación', '«Soy de medicina. La cama 12 está hipotensa»', ROJO],
      ['B', 'Antecedentes', '«Colangitis, drenada hoy en la mañana»', AZUL],
      ['A', 'Análisis', '«Creo que es choque séptico»', AMBAR],
      ['R', 'Recomendación', '«Necesito que la veas en 10 minutos»', VERDE]
    ])
  },
  egreso: {
    titulo: 'Qué va arriba en la nota de egreso',
    fuente: 'Chatterton 2024 y NOM-004 (dibujo propio).',
    html: pasos('eg', 'Orden sugerido de la nota de egreso', [
      ['1', 'Tareas para quien recibe', 'Laboratorio, referencia, cita: con fecha', ROJO],
      ['2', 'Pendientes y hallazgos', 'Qué falta, quién lo revisa y qué hacer', AMBAR],
      ['3', 'Diagnósticos finales', 'Y cómo está hoy', AZUL],
      ['4', 'Fármacos', 'Qué cambió, por qué y hasta cuándo', AZUL],
      ['5', 'Historia breve', 'Lo que explica las decisiones', TEMA]
    ])
  },
  hospital: {
    titulo: 'HOSPITAL: puntos al alta',
    fuente: 'Donzé 2016 (dibujo propio). Bajo 0 a 4, intermedio 5 a 6, alto 7 o más.',
    html: tabla('ho', 'Puntos de la escala HOSPITAL', 'Dato', 'Puntos', AMBAR, [
      ['Hemoglobina menor de 12', '1', AZUL], ['Egreso de oncología', '2', AMBAR], ['Sodio menor de 135', '1', AZUL], ['Algún procedimiento', '1', AZUL],
      ['Ingreso urgente', '1', AZUL], ['2 a 5 ingresos en un año', '2', AMBAR], ['Más de 5 ingresos', '5', ROJO], ['Estancia de 5 días o más', '2', AMBAR]
    ])
  },
  norma: {
    titulo: 'Qué nota toca y cuándo',
    fuente: 'NOM-004-SSA3-2012, México (dibujo propio).',
    html: tabla('no', 'Notas según el momento de la atención', 'Momento', 'Nota', AZUL, [
      ['Urgencias, al llegar', 'Inicial', AZUL], ['Urgencias, cada atención', 'Evolución', AZUL], ['Hospital, al ingresar', 'Ingreso e historia clínica', AZUL],
      ['Hospital, cada día', 'Evolución', AZUL], ['Cambio de hospital', 'Referencia o traslado', MORADO], ['Alta o muerte', 'Egreso', VERDE], ['Se va por decisión propia', 'Hoja de egreso voluntario', ROJO]
    ])
  },
  copiar: {
    titulo: 'Escribir para que no caduque',
    fuente: 'Tsimiklis 2025 (dibujo propio). Ejemplos ficticios.',
    html: tabla('cp', 'Frases que caducan y frases que no', 'Caduca mañana', 'Sigue siendo cierto', ROJO, [
      ['«Día 2 de ceftriaxona»', '«Inicio: 3 de marzo»', VERDE], ['«Mañana tomografía»', '«Tomografía: 4 de marzo»', VERDE],
      ['«Pendiente cultivo»', '«Enviado el 3, lo ve Ruiz»', VERDE], ['«Ayer tuvo fiebre»', '«Fiebre el 2 de marzo»', VERDE]
    ])
  },
  palabras: {
    titulo: 'Cambiar la palabra',
    fuente: 'Con base en Healy 2022 (dibujo propio). Ejemplos propios.',
    html: tabla('pa', 'Palabras que etiquetan y su alternativa', 'En lugar de', 'Escribir', MORADO, [
      ['«Diabético»', '«Persona con diabetes»', VERDE], ['«Alcohólico»', '«Consumo de alcohol: …»', VERDE], ['«Incumplido»', '«No pudo comprarlo»', VERDE],
      ['«Niega dolor»', '«No tiene dolor»', VERDE], ['«Refiere “mucho” dolor»', '«Dolor de 8 sobre 10»', VERDE], ['«Paciente difícil»', '«Está molesto porque…»', VERDE]
    ])
  }
};
