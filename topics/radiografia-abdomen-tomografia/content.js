// topics/radiografia-abdomen-tomografia/content.js - radiografía de abdomen y tomografía de abdomen y tórax: qué pedir, cómo leerla y qué no dejar pasar.
//
// Alcance: adultos. Cubre dos entradas del temario: «Radiografía de abdomen» y «Tomografía computada básica (tórax y abdomen)».
// Fuera, porque tienen su tema: abordaje del abdomen agudo (abdomen-agudo), prevención del daño renal por contraste (nefrotoxicidad-farmacos),
//   tratamiento de la litiasis, la diverticulitis, la pancreatitis, la embolia, el síndrome aórtico, el nódulo y la enfermedad intersticial.
//
// Fuentes: [1] revisión de la placa de abdomen 2012; [2] doce consejos para leer la tomografía 2021, columna del recorrido; [3] signos de aire libre;
//   [4] editorial 2018 (dosis); [5, 9] obstrucción por adherencias; [6] placa de pie; [7] estrategias de imagen, 1021 pacientes;
//   [8] obstrucción de colon; [10, 11] metaanálisis de tomografía; [12] vólvulo; [13] Ogilvie; [14] megacolon tóxico; [15, 16] isquemia mesentérica;
//   [17] neumatosis; [18] consenso de cólico renal; [19, 20] contraste y riñón; [21] alergia; [22, 23] densidades; [24] causas vasculares;
//   [25] apendicitis sin contraste; [26] pancreatitis; [27] enfermedad intersticial; [28] nódulos; [29] embolia; [30] aorta; [31] radiación.
//
// Avisos de lectura:
//   - Isquemia intestinal en la obstrucción: [10] da sensibilidad de 82 % y [11], más reciente y con otros estudios, de 47 %. Se publican las dos y se
//     toma la conducta segura: una tomografía sin signos no descarta estrangulación.
//   - Placa en obstrucción de delgado: [9] no la recomienda como estudio principal; [12] sí la pide para empezar en el vólvulo de sigmoides.
//   - Consenso de cólico [18]: los escenarios son de 35, 55 y 75 años. Los cortes de 45 y 65 de la calculadora son el punto medio, y se dice en pantalla.
//   - Densidades: [22] y [23] miden líquido, no órganos. No se publica tabla de órganos.
//   - La diferencia entre las líneas del delgado y las del colon es anatomía general; no lleva cita.
export const meta = {
  id: 'radiografia-abdomen-tomografia',
  titulo: 'Radiografía de abdomen y tomografía básica',
  accent: '#5a4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La placa de abdomen contesta pocas preguntas: <strong>¿hay aire libre?, ¿hay asas dilatadas?, ¿se ve un objeto?</strong> Casi 8 de cada 10 salen sin hallazgos. Normal no significa que el abdomen esté bien.</p>
<p style="margin:0 0 14px;">La tomografía contesta casi todas, pero cuesta radiación y muchas veces contraste. <strong>Rinde más cuando le haces una pregunta concreta</strong> y la escribes en la solicitud.</p>
<p style="margin:0;">Las dos se leen igual: mismo orden, hasta el final, y comparando con el estudio previo.</p>`;
export const definicionCite = [1, 2, 7];

export const bibliografia = [
  'Gans SL, Stoker J, Boermeester MA. Plain abdominal radiography in acute abdominal pain; past, present, and future. Int J Gen Med. 2012;5:525-533. doi:10.2147/IJGM.S17410',
  'Sivathasan S, Nagrodzki J, McGowan D. Twelve tips for interpreting abdominal CT scans. Med Teach. 2021;43(8):956-959. doi:10.1080/0142159X.2020.1839033',
  'Sureka B, Bansal K, Arora A. Pneumoperitoneum: What to look for in a radiograph? J Family Med Prim Care. 2015;4(3):477-478. doi:10.4103/2249-4863.161369',
  'Chawla A, Peh WCG. Abdominal radiographs in the emergency department: current status and controversies. J Med Radiat Sci. 2018;65(4):250-251. doi:10.1002/jmrs.307',
  'Ghimire P, Maharjan S. Adhesive Small Bowel Obstruction: A Review. JNMA J Nepal Med Assoc. 2023;61(260):390-396. doi:10.31729/jnma.8134',
  'Geng WZM, Fuller M, Osborne B, Thoirs K. The value of the erect abdominal radiograph for the diagnosis of mechanical bowel obstruction and paralytic ileus in adults presenting with acute abdominal pain. J Med Radiat Sci. 2018;65(4):259-266. doi:10.1002/jmrs.299',
  'Laméris W, van Randen A, van Es HW, van Heesewijk JP, van Ramshorst B, Bouma WH, et al. Imaging strategies for detection of urgent conditions in patients with acute abdominal pain: diagnostic accuracy study. BMJ. 2009;338:b2431. doi:10.1136/bmj.b2431',
  'Ramanathan S, Ojili V, Vassa R, Nagar A. Large Bowel Obstruction in the Emergency Department: Imaging Spectrum of Common and Uncommon Causes. J Clin Imaging Sci. 2017;7:15. doi:10.4103/jcis.JCIS_6_17',
  'Ten Broek RPG, Krielen P, Di Saverio S, Coccolini F, Biffl WL, Ansaloni L, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group. World J Emerg Surg. 2018;13:24. doi:10.1186/s13017-018-0185-2',
  'Li Z, Zhang L, Liu X, Yuan F, Song B. Diagnostic utility of CT for small bowel obstruction: Systematic review and meta-analysis. PLoS One. 2019;14(12):e0226740. doi:10.1371/journal.pone.0226740',
  'Ahmad SJS, Drvaric I, Ahmed AR, Jakob D, Kyriazidis IP, Pouwels S, et al. From obstruction to ischaemia: a systematic review and meta-analysis on the diagnostic accuracy of CT scans in identifying small and large bowel obstruction, underlying causes and predicting critical complications in adults. BMJ Open. 2025;15(11):e103887. doi:10.1136/bmjopen-2025-103887',
  'Tian BWCA, Vigutto G, Tan E, van Goor H, Bendinelli C, Abu-Zidan F, et al. WSES consensus guidelines on sigmoid volvulus management. World J Emerg Surg. 2023;18(1):34. doi:10.1186/s13017-023-00502-x',
  'Wells CI, O\'Grady G, Bissett IP. Acute colonic pseudo-obstruction: A systematic review of aetiology and mechanisms. World J Gastroenterol. 2017;23(30):5634-5644. doi:10.3748/wjg.v23.i30.5634',
  'Desai J, Elnaggar M, Hanfy AA, Doshi R. Toxic Megacolon: Background, Pathophysiology, Management Challenges and Solutions. Clin Exp Gastroenterol. 2020;13:203-210. doi:10.2147/CEG.S200760',
  'Bala M, Catena F, Kashuk J, De Simone B, Gomes CA, Weber D, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17(1):54. doi:10.1186/s13017-022-00443-x',
  'Reintam Blaser A, Koitmäe M, Laisaar KT, Forbes A, Kase K, Kiisk E, et al. Radiological diagnosis of acute mesenteric ischemia in adult patients: a systematic review and meta-analysis. Sci Rep. 2025;15(1):9875. doi:10.1038/s41598-025-94846-w',
  'Perrone G, Giuffrida M, Donato V, Petracca GL, Rossi G, Franzini G, et al. The Challenge of Pneumatosis Intestinalis: A Contemporary Systematic Review. J Pers Med. 2024;14(2):167. doi:10.3390/jpm14020167',
  'Moore CL, Carpenter CR, Heilbrun ME, Klauer K, Krambeck A, Moreno C, et al. Imaging in Suspected Renal Colic: Systematic Review of the Literature and Multispecialty Consensus. Ann Emerg Med. 2019;74(3):391-399. doi:10.1016/j.annemergmed.2019.04.021',
  'Davenport MS, Perazella MA, Yee J, Dillman JR, Fine D, McDonald RJ, et al. Use of Intravenous Iodinated Contrast Media in Patients With Kidney Disease: Consensus Statements from the American College of Radiology and the National Kidney Foundation. Kidney Med. 2020;2(1):85-93. doi:10.1016/j.xkme.2020.01.001',
  'van der Molen AJ, Reimer P, Dekkers IA, Bongartz G, Bellin MF, Bertolotto M, et al. Post-contrast acute kidney injury. Part 2: risk stratification, role of hydration and other prophylactic measures, patients taking metformin and chronic dialysis patients. Eur Radiol. 2018;28(7):2856-2869. doi:10.1007/s00330-017-5247-4',
  'Jeimy S, Kassam Z, Copaescu AM. Hypersensitivity reactions to iodinated contrast media. CMAJ. 2026;198(23):E899-E900. doi:10.1503/cmaj.260319',
  'Mizumura N, Okumura S, Toyoda S, Imagawa A, Ogawa M, Kawasaki M. Non-traumatic bladder rupture showing less than 10 Hounsfield units of ascites. Acute Med Surg. 2017;4(2):184-189. doi:10.1002/ams2.248',
  'Tonolini M, Foti PV, Costanzo V, Mammino L, Palmucci S, Cianci A, et al. Cross-sectional imaging of acute gynaecologic disorders: CT and MRI findings with differential diagnosis-part I: corpus luteum and haemorrhagic ovarian cysts, genital causes of haemoperitoneum and adnexal torsion. Insights Imaging. 2019;10(1):119. doi:10.1186/s13244-019-0808-5',
  'Awais M, Rehman A, Baloch NU. Multiplanar Computed Tomography of Vascular Etiologies of Acute Abdomen: A Pictorial Review. Cureus. 2018;10(3):e2393. doi:10.7759/cureus.2393',
  'Oh SK. Diagnostic Accuracy of Non-Contrast CT for Acute Appendicitis in the Emergency Department: A Systematic Review and Meta-Analysis. Medicina (Kaunas). 2025;61(12):2163. doi:10.3390/medicina61122163',
  'Sureka B, Bansal K, Patidar Y, Arora A. Imaging lexicon for acute pancreatitis: 2012 Atlanta Classification revisited. Gastroenterol Rep (Oxf). 2016;4(1):16-23. doi:10.1093/gastro/gov036',
  'Du Pasquier C, Hajri R, Lazor R, Daccord C, Gidoin S, Brauner M, et al. Pitfalls in diagnosis of infiltrative lung disease by CT. BJR Open. 2019;1(1):20190036. doi:10.1259/bjro.20190036',
  'Schmid-Bindert G, Vogel-Claussen J, Gütz S, Fink J, Hoffmann H, Eichhorn ME, et al. Incidental Pulmonary Nodules - What Do We Know in 2022. Respiration. 2022;101(11):1024-1034. doi:10.1159/000526818',
  'Triggiani S, Pellegrino G, Mortellaro S, Bubba A, Lanza C, Carriero S, et al. Comprehensive review of pulmonary embolism imaging: past, present and future innovations in computed tomography (CT) and other diagnostic techniques. Jpn J Radiol. 2025;43(10):1575-1589. doi:10.1007/s11604-025-01811-8',
  'Vardhanabhuti V, Nicol E, Morgan-Hughes G, Roobottom CA, Roditi G, Hamilton MC, et al. Recommendations for accurate CT diagnosis of suspected acute aortic syndrome (AAS). Br J Radiol. 2016;89(1061):20150705. doi:10.1259/bjr.20150705',
  'Jones JG, Mills CN, Mogensen MA, Lee CI. Radiation dose from medical imaging: a primer for emergency physicians. West J Emerg Med. 2012;13(2):202-210. doi:10.5811/westjem.2011.11.6804'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Se puede esperar',
      tituloB: 'Imagen ya, y cirujano enterado',
      compensada: 'Dolor controlado, abdomen blando, signos vitales estables. Ultrasonido primero si puede contestar la pregunta.',
      descompensada: 'Abdomen rígido, dolor desproporcionado, presión baja o lactato alto. La tomografía con contraste no espera a la creatinina. Si no se puede estabilizar, no viaja a la sala de tomografía.'
    },
    laboratorio: [
      { prueba: 'Creatinina', utilidad: 'Antes del contraste si hay enfermedad renal conocida. En una urgencia que pone en riesgo la vida, no se espera.' },
      { prueba: 'Lactato', utilidad: 'Alto con asas anormales: pensar en intestino sin riego. Normal no lo descarta.' }
    ],
    no_invasivos: [
      { metodo: 'Solo ultrasonido', interpretacion: 'Se le escapan 30 de cada 100 urgencias abdominales.', cutoff: 'Sin radiación' },
      { metodo: 'Solo tomografía', interpretacion: 'Se le escapan 11 de cada 100.', cutoff: 'Tomografía en todos' },
      { metodo: 'Ultrasonido y, si sale negativo, tomografía', interpretacion: 'Se le escapan 6 de cada 100.', cutoff: 'La mitad se ahorra la tomografía' }
    ],
    imagen: [
      { modalidad: 'Placa de abdomen acostado', hallazgos: 'Dilatación, vólvulo, objetos. La de pie casi no agrega nada y duplica la radiación.' },
      { modalidad: 'Placa de tórax de pie', hallazgos: 'Buena para buscar aire libre: lo ve en 85 de cada 100.' },
      { modalidad: 'Tomografía simple', hallazgos: 'Cálculos y sangre fresca. También sirve para apendicitis si no se puede dar contraste.' },
      { modalidad: 'Tomografía con contraste', hallazgos: 'Obstrucción, inflamación, abscesos y tumores.' },
      { modalidad: 'Angiotomografía', hallazgos: 'Embolia, disección, isquemia intestinal y sangrado activo. Hay que pedirla con ese nombre.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Aire fuera del intestino:</strong> perforación hasta demostrar lo contrario. <strong>Asas dilatadas:</strong> ¿delgado o colon?, ¿hay un punto donde cambia el calibre? <strong>Pared que no capta contraste:</strong> isquemia. <strong>Grasa borrosa alrededor de algo:</strong> ahí está la inflamación. <strong>Líquido denso:</strong> sangre.',
    escalas: [
      { nombre: 'Colon dilatado (calculadora disponible)', componentes: 'Segmento · centímetros · días · datos de toxicidad', formula: 'Ciego más de 9 cm, resto más de 6. Riesgo de perforación con ciego de 12 cm.', interpretacion: 'Normal, dilatado o urgente.' },
      { nombre: 'Obstrucción de intestino delgado: ¿cirugía ya? (calculadora disponible)', componentes: 'Peritonitis · asa cerrada · isquemia · contraste en colon a las 24 h', formula: 'Guía de Bolonia de adherencias.', interpretacion: 'Operar, vigilar o ya resuelta.' },
      { nombre: 'Cólico renal: ¿hace falta tomografía? (calculadora disponible)', componentes: 'Edad · cálculos previos · dolor · embarazo', formula: 'Consenso de urgencias, urología y radiología, 2019.', interpretacion: 'Sin tomografía, ultrasonido o tomografía de baja dosis.' },
      { nombre: 'Antes de dar contraste (calculadora disponible)', componentes: 'Filtrado · urgencia · metformina · reacción previa', formula: 'Consenso ACR y NKF 2020; alergia, 2026.', interpretacion: 'Darlo, prepararlo o cambiar de estudio.' },
      { nombre: '¿Agua o sangre? (calculadora disponible)', componentes: 'Densidad en unidades Hounsfield', formula: 'Agua 0. Sangre libre más de 30. Coágulo más de 60.', interpretacion: 'Qué líquido es y qué no se puede asegurar.' },
      { nombre: 'Micronódulos: ¿qué patrón es? (calculadora disponible)', componentes: 'Cisuras y pleura · reparto · ramas', formula: 'Tres repartos y un signo.', interpretacion: 'Sarcoidosis, miliar o vía aérea.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Qué estudio pido primero?', color: '#5a4a7a', figura: 'estudio',
      definicion: 'El mejor estudio es el que contesta tu pregunta. Escríbela en la solicitud.',
      epidemiologia: 'En 1021 pacientes con dolor abdominal, ultrasonido y luego tomografía si salía negativo dejó pasar 6 % de las urgencias. Solo ultrasonido, 30 %.',
      criterios_dx: '<strong>Ultrasonido primero:</strong> vía biliar, embarazo y cólico renal en jóvenes. <strong>Tomografía con contraste:</strong> si el ultrasonido no aclara, o si el paciente está grave. <strong>Placa:</strong> aire libre, obstrucción si no hay tomografía, objeto tragado.',
      tx_medico: 'Dar analgesia antes de mandar al paciente. Avisar al cirujano sin esperar el informe si hay peritonitis.',
      criterios_tips: 'No pedir una placa «para empezar» si de todos modos vas a pedir la tomografía.',
      algoritmo: ['¿Qué busco?', '¿Lo contesta el ultrasonido?', '¿Contraste sí o no?', '¿Qué fase?', 'Escribir la pregunta']
    },
    {
      nombre: 'Contraste, riñón y metformina', color: '#2f6f73',
      definicion: 'El contraste intravenoso daña el riñón mucho menos de lo que se creía. Retrasar un diagnóstico grave daña más.',
      criterios_dx: '<strong>Preparar al paciente:</strong> si tiene lesión renal aguda o filtrado menor de 30. <strong>Entre 30 y 44:</strong> solo si suma otros riesgos. <strong>45 o más:</strong> no hace falta.',
      tx_medico: 'Solución salina: empezar 1 hora antes y seguir de 3 a 12 horas. Cuidado en insuficiencia cardiaca. No agregar una diálisis solo por el contraste.',
      tx_farmacologico: '<strong>Metformina:</strong> se suspende si hay lesión renal aguda o filtrado menor de 30. Medir el filtrado a las 48 horas y reiniciarla solo si es de 30 o más y no empeoró.',
      criterios_tips: 'No negar el contraste en isquemia, disección o embolia por una creatinina alta.',
      algoritmo: ['¿Urge?', 'Filtrado', '¿Lesión aguda?', 'Salina si toca', 'Metformina', 'Creatinina a las 48 h']
    },
    {
      nombre: 'Alergia al contraste', color: '#8a3d4a',
      definicion: 'La mayoría de las reacciones son leves. Las graves ocurren en 1 a 4 de cada 10 000.',
      criterios_dx: 'Preguntar tres cosas: <strong>qué le pasó, cuánto tardó y qué contraste fue.</strong> «Alérgico al yodo» no dice nada.',
      dx_diferencial: 'Alergia al marisco o a la yodopovidona: no aumenta el riesgo. No hay reacción cruzada.',
      tx_medico: '<strong>Reacción previa leve o moderada:</strong> usar otro contraste. <strong>Anafilaxia o reacción grave en la piel:</strong> evitarlo y elegir otro estudio.',
      tx_farmacologico: 'El corticoide previo da resultados poco constantes y puede retrasar el estudio. Cambiar de contraste va primero.',
      criterios_tips: 'No escribir solo «alérgico al contraste» en el expediente: anotar la reacción y el nombre del producto.',
      algoritmo: ['Qué pasó', 'Cuándo', 'Qué producto', 'Leve: cambiarlo', 'Grave: evitarlo', 'Dejarlo escrito']
    },
    {
      nombre: 'Radiación: ponerla en su lugar', color: '#8a6a2e',
      definicion: 'La radiación importa, pero no debe frenar un estudio que hace falta.',
      epidemiologia: 'Placa de tórax: 0.02 mSv. Placa de abdomen: 0.7. Tomografía de abdomen: de 10 a 20. Lo que recibimos del ambiente en un año: cerca de 3.',
      criterios_dx: 'Con 10 mSv se calcula 1 cáncer más por cada 1000 personas a lo largo de la vida. El riesgo cambia con la edad y se suma con cada estudio.',
      tx_medico: 'Buscar estudios previos antes de repetir. Pedir baja dosis para cálculos y nódulos. Preferir ultrasonido si contesta igual.',
      criterios_tips: 'No pedir placa de abdomen de pie y acostado de rutina: es el doble de dosis sin mejorar el diagnóstico.',
      algoritmo: ['¿Cambia la conducta?', '¿Ya hay uno previo?', '¿Sirve el ultrasonido?', '¿Baja dosis?', 'Una sola fase si alcanza']
    },
    {
      nombre: 'Leer la placa en cinco pasos', color: '#3d5a73', figura: 'cinco',
      definicion: 'Se busca en orden: <strong>aire fuera, aire dentro, calibre, piedras y objetos, huesos.</strong>',
      epidemiologia: 'Entre 77 y 78 % de las placas de abdomen salen sin hallazgos.',
      criterios_dx: '<strong>Dilatado:</strong> delgado más de 3 cm, colon más de 6 y ciego más de 9.',
      complementarios: '<strong>Delgado:</strong> asas al centro, con líneas que cruzan de lado a lado. <strong>Colon:</strong> en el marco, con líneas que no llegan a cruzar.',
      dx_diferencial: 'Cálculos en el uréter: la placa ve de 44 a 77 de cada 100. No los descarta.',
      criterios_tips: 'No tranquilizarse con una placa normal en un paciente que se ve grave.',
      algoritmo: ['Nombre, fecha y posición', 'Aire fuera', 'Aire dentro', 'Calibre', 'Piedras y objetos', 'Huesos']
    },
    {
      nombre: 'Aire libre', color: '#8c2e3a',
      definicion: 'Aire fuera del intestino. Con dolor y abdomen rígido es una perforación hasta demostrar lo contrario.',
      epidemiologia: 'Lo detectan: placa acostado sobre el lado izquierdo, 96 %. Tórax de pie, 85 %. Abdomen de pie, 60 %. Abdomen acostado, 56 %.',
      criterios_dx: '<strong>De pie:</strong> media luna negra bajo el diafragma. <strong>Acostado:</strong> se ven las dos caras de la pared del intestino (signo de Rigler), el hígado más negro o el ligamento falciforme dibujado.',
      imagen: 'En la tomografía, cambiar a <strong>ventana de pulmón</strong>: el aire resalta. Ver todas las imágenes, porque puede ser una burbuja.',
      dx_diferencial: 'Cirugía laparoscópica reciente: 23 % conserva aire visible, hasta por 3 semanas. También confunde el colon metido entre el hígado y el diafragma (Chilaiditi).',
      tx_medico: 'Ayuno, líquidos, antibiótico y cirujano. Si está estable, tomografía para ubicar la perforación.',
      criterios_tips: 'No descartar perforación con una placa sin aire. No poner de pie a un paciente en choque.',
      algoritmo: ['Tórax de pie', 'Si no puede, de lado izquierdo', '¿Cirugía reciente?', 'Cirujano', 'Tomografía si está estable']
    },
    {
      nombre: 'Obstrucción de intestino delgado', color: '#a0622d',
      definicion: 'Asas dilatadas hasta un punto y vacías después. Ese cambio de calibre es el <strong>punto de transición</strong>.',
      epidemiologia: 'La tomografía la detecta en 91 de cada 100. Para la isquemia, los estudios van de 47 a 82 %.',
      criterios_dx: '<strong>Placa:</strong> asas de más de 3 cm, varios niveles y poco gas en el colon. <strong>Tomografía, alarma:</strong> asa cerrada, datos de isquemia y líquido libre.',
      dx_diferencial: 'Íleo: todo dilatado, delgado y colon, sin punto de transición. Pensar en opioides, potasio bajo o cirugía reciente.',
      tx_medico: 'Ayuno, sonda, líquidos y electrolitos. Contraste hidrosoluble por la sonda y placa a las 24 horas: <strong>si llegó al colon, se está resolviendo.</strong>',
      tx_intervencionista: 'Cirugía sin demora con peritonitis, asa cerrada o isquemia. Sin eso, se puede esperar hasta 72 horas.',
      criterios_tips: 'No descartar estrangulación porque la tomografía «no vio isquemia». La exploración también falla: la detecta en la mitad.',
      algoritmo: ['¿Peritonitis?', 'Tomografía', 'Transición y alarma', 'Sonda y contraste', 'Placa a las 24 h', 'Decidir antes de 72 h']
    },
    {
      nombre: 'Obstrucción de colon', color: '#6b4a2f', figura: 'colon',
      definicion: 'El colon se dilata hasta el sitio tapado. En el adulto, <strong>cáncer hasta demostrar lo contrario</strong>.',
      epidemiologia: 'Cáncer, cerca de 60 %. Vólvulo, de 10 a 15 %. Diverticulitis, 10 %. La placa la detecta en 84 % y la tomografía en 96 %.',
      criterios_dx: 'Ciego de más de 9 cm o resto del colon de más de 6 cm. En la tomografía: punto de transición y su causa.',
      criterios_uci: 'Ciego de 12 cm o más: riesgo de perforación. Avisar al cirujano hoy, no mañana.',
      dx_diferencial: 'Colon dilatado sin punto de obstrucción: síndrome de Ogilvie o megacolon tóxico.',
      criterios_tips: 'No dar laxantes ni preparación oral a un colon obstruido.',
      algoritmo: ['Medir el ciego', 'Buscar la transición', '¿Masa, giro o inflamación?', 'Cirugía', 'Buscar metástasis en el mismo estudio']
    },
    {
      nombre: 'Vólvulo', color: '#7a4363',
      definicion: 'Un asa de colon gira sobre sí misma, se cierra y puede quedarse sin sangre.',
      criterios_dx: '<strong>Sigmoides:</strong> asa enorme en forma de grano de café y fosa iliaca izquierda vacía. <strong>Ciego:</strong> ciego dilatado que suele irse arriba y a la izquierda. <strong>Tomografía:</strong> mesenterio en remolino.',
      clinica: 'Mayor de edad, con otras enfermedades y distensión de horas a días. La falta de peritonitis no descarta isquemia, ni un lactato normal.',
      tx_intervencionista: '<strong>Sigmoides sin isquemia ni perforación:</strong> destorcer con endoscopia y operar en el mismo internamiento, porque recurre en 43 a 75 %. <strong>Con isquemia o perforación, o si es de ciego:</strong> cirugía.',
      criterios_tips: 'No dar de alta después de destorcerlo sin plan quirúrgico.',
      algoritmo: ['Placa', '¿Grano de café?', 'Tomografía', '¿Isquemia?', 'Endoscopia o cirugía', 'Operar antes del alta']
    },
    {
      nombre: 'Colon dilatado sin obstrucción (Ogilvie)', color: '#4a5a6a',
      definicion: 'El colon se llena de aire y deja de moverse sin nada que lo tape. Casi siempre en pacientes ya hospitalizados.',
      epidemiologia: 'Entre 10 y 20 % llega a isquemia o perforación.',
      criterios_dx: 'Colon dilatado en la tomografía, <strong>sin lesión que obstruya</strong>. Hay que descartar la obstrucción antes de darle este nombre.',
      factores_riesgo: ['Cirugía o trauma reciente', 'Infección grave', 'Opioides y anticolinérgicos', 'Alteraciones de electrolitos', 'Falla renal'],
      tx_medico: 'Suspender opioides y anticolinérgicos, corregir electrolitos y movilizar. Medir el ciego con placas seriadas.',
      tx_intervencionista: 'Ciego de más de 12 cm, o más de 2 a 3 días dilatado: tratamiento activo, con neostigmina vigilada o descompresión.',
      criterios_tips: 'No usar neostigmina sin haber descartado una obstrucción.',
      algoritmo: ['Tomografía', 'Sin obstrucción', 'Quitar fármacos', 'Electrolitos', 'Ciego a diario', 'Tratar si llega a 12 cm']
    },
    {
      nombre: 'Megacolon tóxico', color: '#8c2e3a',
      definicion: 'Colitis grave con colon dilatado y un paciente séptico. Dos causas a buscar siempre: colitis ulcerosa y <em>C. difficile</em>.',
      epidemiologia: 'Mortalidad en el hospital: 7.9 %.',
      criterios_dx: 'Colon de más de 6 cm, sobre todo el transverso, <strong>más 3 de 4:</strong> fiebre de más de 38.6 °C, pulso de más de 120, leucocitos altos o anemia; <strong>más 1:</strong> presión baja, deshidratación, confusión o electrolitos alterados.',
      imagen: 'La placa muestra un colon liso, que perdió sus pliegues. Se repite para ver si crece.',
      tx_medico: 'Terapia intensiva, líquidos, tratar la causa y suspender antidiarreicos, opioides y anticolinérgicos. Cirujano desde el primer día.',
      criterios_tips: 'No hacer colonoscopia completa: puede perforar.',
      algoritmo: ['Más de 6 cm', 'Contar los criterios', 'Buscar C. difficile', 'Quitar antidiarreicos', 'Cirujano', 'Placas seriadas']
    },
    {
      nombre: 'Leer la tomografía de abdomen: diez paradas', color: '#5a4a7a', figura: 'paradas',
      definicion: 'Una regla para no saltarse nada: <strong>4 A, 3 B, 2 C y 1 D</strong>.',
      criterios_dx: '<strong>A:</strong> aire, aorta, ascitis, apéndice. <strong>B:</strong> intestino (<em>bowel</em>), vejiga y riñones (<em>bladder</em>), vía biliar. <strong>C:</strong> cáncer; cutis y partes blandas. <strong>D:</strong> lo que puso el doctor: sondas, grapas, prótesis y drenajes.',
      tx_medico: 'Antes de empezar: nombre, fecha, fase y contraste. Después, recorrer cada órgano corte por corte; no basta una sola imagen.',
      dx_diferencial: 'Con contraste en el uréter es más difícil ver un cálculo: los dos son blancos.',
      criterios_tips: 'No parar en el primer hallazgo. No sustituye el informe del radiólogo.',
      algoritmo: ['Nombre, fecha y fase', 'Cuatro A', 'Tres B', 'Dos C', 'Una D', 'Comparar con la previa']
    },
    {
      nombre: 'Fases y densidades', color: '#3f6b52', figura: 'densidad',
      definicion: 'La <strong>fase</strong> dice cuándo se tomó la imagen. La <strong>densidad</strong> dice qué tan blanco es algo, en unidades Hounsfield (UH).',
      criterios_dx: '<strong>Simple:</strong> calcio, coágulos y sangre en la pared de un vaso. <strong>Arterial:</strong> arterias y sangrado activo. <strong>Venosa:</strong> venas, órganos y pared del intestino.',
      complementarios: 'Aire: −1000 UH. Agua: 0. Ascitis simple u orina: menos de 10. Sangre libre: más de 30. Coágulo: más de 60.',
      dx_diferencial: 'Una densidad baja no descarta gravedad: hubo perforaciones e isquemias con líquido de menos de 10 UH.',
      criterios_tips: 'No medir una sola vez ni en la orilla: poner el círculo en el centro del líquido.',
      algoritmo: ['¿Tiene contraste?', '¿La aorta brilla?', '¿Brillan las venas?', 'Medir el líquido', 'Unir con el paciente']
    },
    {
      nombre: 'Isquemia mesentérica', color: '#6b2f3a',
      definicion: 'Dolor intenso con abdomen blando. El intestino se queda sin sangre y <strong>cada 6 horas de retraso duplica la mortalidad</strong>.',
      epidemiologia: 'La angiotomografía la detecta en 92 de cada 100. Otros protocolos de tomografía, en 76.',
      criterios_dx: '<strong>Vasos:</strong> arteria o vena mesentérica con un defecto de llenado. <strong>Intestino:</strong> pared que capta poco o nada. <strong>Tardío:</strong> gas en la pared o en la vena porta.',
      factores_riesgo: ['Fibrilación auricular', 'Aterosclerosis', 'Trombofilia', 'Choque y vasopresores'],
      dx_diferencial: 'Vasos permeables no la descartan: en la forma no oclusiva, del paciente en choque, las arterias están abiertas.',
      tx_medico: 'Pedir angiotomografía con fase arterial y venosa, <strong>sin contraste oral</strong>, aunque haya falla renal. Heparina, antibiótico y cirugía vascular.',
      criterios_tips: 'No esperar el lactato, la creatinina ni una placa: una placa normal no la descarta.',
      algoritmo: ['Dolor que no cuadra', 'Angiotomografía ya', 'Vasos', 'Pared', 'Gas', 'Cirugía y revascularizar']
    },
    {
      nombre: 'Gas en la pared del intestino', color: '#5a5a5a',
      definicion: 'Se llama neumatosis. Puede ser intestino muerto o un hallazgo sin importancia. <strong>Lo decide el paciente, no la imagen.</strong>',
      criterios_dx: '<strong>Grave:</strong> inestable, lactato mayor de 2, pared engrosada, grasa borrosa o líquido libre. <strong>Benigno:</strong> pocos o ningún síntoma y nada más en la tomografía.',
      epidemiologia: 'En isquemia mesentérica aparece poco (27 %), pero cuando aparece orienta mucho (especificidad de 98 %).',
      dx_diferencial: 'Gas en la vena porta: asusta, pero por sí solo no se asoció con más muertes.',
      tx_medico: 'Estable y sin datos graves: vigilar y repetir la exploración. Con cualquier dato grave: cirujano.',
      criterios_tips: 'No operar solo por la imagen. No ignorarla si el lactato sube.',
      algoritmo: ['¿Cómo está el paciente?', 'Lactato', '¿Capta la pared?', '¿Líquido libre?', 'Vigilar u operar']
    },
    {
      nombre: 'Apéndice y grasa borrosa', color: '#a0622d',
      definicion: 'La grasa normal es gris y limpia. Si se ve <strong>deshilachada</strong>, la inflamación está ahí.',
      criterios_dx: 'Para encontrar el apéndice: seguir el colon desde el recto hasta el ciego. <strong>Inflamado:</strong> grasa borrosa, líquido alrededor, aire fuera o absceso.',
      complementarios: 'Sin contraste también sirve: detecta 93 de cada 100, con especificidad de 97 %.',
      dx_diferencial: 'Burbujas o nivel de aire dentro de una colección: infección activa, probable absceso.',
      tx_medico: 'Embarazada: ultrasonido y, si no aclara, resonancia.',
      criterios_tips: 'No escribir «apéndice normal» si no lo encontraste. Escribir «no se identifica».',
      algoritmo: ['Recto', 'Subir por el colon', 'Ciego', 'Apéndice', 'Grasa', 'Aire y líquido']
    },
    {
      nombre: 'Sangre y aorta rota', color: '#8c2e3a',
      definicion: 'La sangre fresca es más densa que el agua, y lo más denso suele estar <strong>junto al sitio que sangra</strong>.',
      criterios_dx: '<strong>Sangre libre:</strong> más de 30 UH. <strong>Coágulo centinela:</strong> más de 60 UH; señala el origen. <strong>Sangrado activo:</strong> contraste fuera del vaso, que aumenta en la fase tardía.',
      imagen: '<strong>Aneurisma roto:</strong> aorta dilatada con sangre alrededor, en el retroperitoneo. A veces solo se ve un borde irregular.',
      factores_riesgo: ['Aneurisma de más de 5.5 cm', 'Embarazo ectópico', 'Tumor hepático', 'Anticoagulación'],
      tx_medico: 'Dolor en la espalda, presión baja y aneurisma conocido: llamar a cirugía vascular sin esperar la imagen.',
      criterios_tips: 'No mandar a tomografía a un paciente que no responde a la reanimación.',
      algoritmo: ['Aorta', 'Líquido', 'Medir UH', '¿Coágulo?', '¿Sale contraste?', 'Llamar']
    },
    {
      nombre: 'Cólico renal', color: '#4a7a8a',
      definicion: 'No todo cólico necesita tomografía. Depende de la edad, de si ya tuvo cálculos y de si el dolor cede.',
      epidemiologia: 'Otra causa grave aparece en menos de 5 % de los casos.',
      criterios_dx: '<strong>Cerca de 35 años, típico y con dolor controlado:</strong> sin tomografía. <strong>Cerca de 55, sin cálculos previos:</strong> tomografía de baja dosis. <strong>Cerca de 75:</strong> tomografía siempre. <strong>Embarazo o niñez:</strong> ultrasonido.',
      dx_diferencial: 'Adulto mayor con «primer cólico»: pensar en aneurisma de aorta.',
      tx_medico: 'Se pide simple y de baja dosis. Fiebre con obstrucción es una urgencia de urología.',
      criterios_tips: 'No repetir la tomografía por dolor si ya se sabe el tamaño y el sitio del cálculo.',
      algoritmo: ['Edad', '¿Cálculos previos?', '¿Cedió el dolor?', '¿Fiebre o embarazo?', 'Ultrasonido o baja dosis']
    },
    {
      nombre: 'Pancreatitis: no tomarla antes de tiempo', color: '#6a5a3a',
      definicion: 'Si el dolor y la lipasa ya hicieron el diagnóstico, la tomografía del primer día agrega poco y puede engañar.',
      criterios_dx: 'La necrosis se ve como páncreas que no capta contraste. Es más clara a las <strong>72 horas</strong>, o entre el día 5 y el 7.',
      imagen: 'Gas dentro de una colección: sugiere infección. También puede venir de una comunicación con el intestino.',
      tx_medico: 'Tomografía temprana solo si hay duda del diagnóstico o si se sospecha otra causa.',
      criterios_tips: 'No decir «sin necrosis» con una tomografía de las primeras horas.',
      algoritmo: ['¿Diagnóstico seguro?', 'No pedirla el día 1', '¿Empeora?', 'Con contraste desde las 72 h', 'Buscar necrosis y gas']
    },
    {
      nombre: 'Embolia pulmonar en la angiotomografía', color: '#2f5d8a',
      definicion: 'La arteria se ve blanca por el contraste. El coágulo es un <strong>hueco gris</strong> dentro de ella.',
      criterios_dx: '<strong>Aguda:</strong> hueco central o que forma ángulo agudo con la pared; a veces el vaso se ve más ancho. <strong>Crónica:</strong> ángulo obtuso, o vaso tapado y más delgado que sus vecinos.',
      criterios_uci: 'Ventrículo derecho más ancho que el izquierdo (relación mayor de 0.9), tabique desviado o contraste que regresa a las venas del hígado: sobrecarga.',
      dx_diferencial: 'El movimiento al respirar, el flujo del contraste y los ganglios junto al vaso pueden simular un coágulo.',
      complementarios: 'Opacidad en cuña junto a la pleura: puede ser infarto.',
      criterios_tips: 'No pedirla sin calcular antes la probabilidad. No aceptar como «negativa» una con mal contraste.',
      algoritmo: ['¿La arteria brilla?', 'Tronco', 'Lobares', 'Segmentarias', 'Ventrículo derecho', 'Resto del tórax']
    },
    {
      nombre: 'Aorta en la tomografía', color: '#6b2f3a',
      definicion: 'La angiotomografía ve casi todas las disecciones: sensibilidad y especificidad de 98 a 100 %.',
      criterios_dx: '<strong>Disección:</strong> una línea que divide la aorta en dos luces. <strong>Hematoma en la pared:</strong> media luna blanca en la fase <strong>simple</strong>.',
      dx_diferencial: 'En la raíz, el latido dibuja una falsa línea. Se evita sincronizando el estudio con el electrocardiograma.',
      tx_medico: 'Pedir fase simple y angiotomografía, sincronizadas si el equipo lo permite. Controlar dolor, pulso y presión mientras tanto.',
      criterios_tips: 'No pedir «tomografía de tórax con contraste» si buscas disección: decir angiotomografía de aorta.',
      algoritmo: ['Fase simple', 'Media luna', 'Línea en la luz', '¿Raíz o solo descendente?', 'Ramas', 'Cirujano']
    },
    {
      nombre: 'Vidrio deslustrado, mosaico y panal', color: '#4b5a8a',
      definicion: 'Tres imágenes que se confunden. La pista está en los <strong>vasos</strong> y en la <strong>posición</strong>.',
      criterios_dx: '<strong>Vasos iguales en lo gris y en lo negro:</strong> lo enfermo es lo gris (vidrio deslustrado). <strong>Vasos delgados en lo negro:</strong> lo enfermo es lo negro (poco riego o aire atrapado).',
      dx_diferencial: '<strong>Panal:</strong> varias capas de quistes con pared gruesa y otros datos de fibrosis. <strong>Enfisema junto a la pleura:</strong> una sola capa.',
      complementarios: 'Gris solo atrás y abajo: puede ser el peso del pulmón o poca inspiración. Se repite boca abajo; si desaparece, no era enfermedad.',
      criterios_tips: 'No decir «panal» en un paciente con enfisema y neumonía: esperar a que se resuelva y repetir.',
      algoritmo: ['¿Buena inspiración?', '¿Dónde está?', 'Comparar vasos', '¿Una capa o varias?', 'Boca abajo si hay duda']
    },
    {
      nombre: 'Micronódulos: mira las cisuras', color: '#3f6b52', figura: 'micro',
      definicion: 'Puntos de pocos milímetros. Lo que orienta el diagnóstico es <strong>dónde están</strong>.',
      criterios_dx: '<strong>Siguen cisuras, pleura y bronquios:</strong> perilinfático. <strong>Por todas partes, sin respetar nada:</strong> miliar. <strong>No tocan cisuras ni pleura:</strong> centrolobulillar.',
      complementarios: '<strong>Perilinfático:</strong> sarcoidosis, linfangitis por cáncer, silicosis. <strong>Miliar:</strong> tuberculosis, hongos, virus, metástasis. <strong>Centrolobulillar:</strong> enfermedad de los bronquios pequeños, como la neumonitis por hipersensibilidad.',
      dx_diferencial: 'Árbol en brote: puntos unidos a ramitas. Casi siempre es infección o inflamación de los bronquiolos.',
      criterios_tips: 'No iniciar tratamiento de tuberculosis miliar sin haber visto las cisuras: una neumonitis por hipersensibilidad puede imitarla.',
      algoritmo: ['Cisuras', 'Pleura', '¿Reparto parejo?', '¿Hay ramitas?', 'Unir con exposición y cuadro']
    },
    {
      nombre: 'Nódulo encontrado por casualidad', color: '#7a4a2f',
      definicion: 'Apareció en una tomografía pedida por otra cosa. El riesgo real es que <strong>nadie le dé seguimiento</strong>.',
      epidemiologia: 'Cerca de 2 de cada 3 no reciben el control indicado.',
      criterios_dx: '<strong>Tranquiliza:</strong> 6 mm o menos, borde liso, calcio o grasa, o junto a una cisura. <strong>Preocupa:</strong> más grande, en lóbulo superior, con una parte sólida y otra en vidrio, o que crece.',
      seguimiento_ambulatorio: 'De más de 8 mm: valorar PET, biopsia o control a 3 meses. De menor tamaño: depende del riesgo; ver el tema de nódulo pulmonar. Los controles van en baja dosis y cortes finos.',
      dx_diferencial: 'Esos plazos no valen en paciente con cáncer, inmunosupresión o menor de 35 años.',
      criterios_tips: 'No dejarlo solo en el informe: decírselo al paciente y ponerlo en la nota de alta con fecha.',
      algoritmo: ['Medir', 'Buscar tomografía previa', 'Riesgo del paciente', 'Fecha de control', 'Avisar por escrito']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Un estudio termina cuando alguien actuó con su resultado.',
    parametros: [
      'Quién ve la imagen y a qué hora, sin esperar el informe si el paciente está grave',
      'Hallazgo urgente: avisado de voz a quien puede resolverlo',
      'Obstrucción sin cirugía: exploración repetida y placa a las 24 horas del contraste hidrosoluble',
      'Colon dilatado: medir el ciego en el mismo punto cada día',
      'Filtrado menor de 30 y contraste: creatinina a las 48 horas',
      'Hallazgo inesperado: avisado al paciente, con responsable y fecha'
    ],
    criterios_uci_general: 'Abdomen rígido, lactato que sube, presión baja o ciego de 12 cm: volver a explorar y llamar al cirujano, aunque el estudio previo fuera normal.',
    criterios_tips_general: 'No tratar la imagen. No repetir la tomografía si no va a cambiar la conducta.',
    criterios_trasplante_general: 'Radiología cuando no coinciden la imagen y el paciente: contarle el caso cambia lo que se busca.',
    prevencion: '<strong>Pregunta escrita en la solicitud:</strong> mejor protocolo. <strong>Estudios previos a la mano:</strong> menos repeticiones. <strong>Baja dosis para cálculos y nódulos:</strong> menos radiación. <strong>Reacción al contraste bien anotada:</strong> menos estudios negados sin motivo.'
  }
};

export const compCites = {
  '¿Qué estudio pido primero?': { epidemiologia: [7], criterios_dx: [1, 7, 18] },
  'Contraste, riñón y metformina': { definicion: [19], criterios_dx: [19], tx_medico: [19, 20], tx_farmacologico: [19, 20], criterios_tips: [15, 19] },
  'Alergia al contraste': { definicion: [21], criterios_dx: [21], dx_diferencial: [21], tx_medico: [21], tx_farmacologico: [21], criterios_tips: [21] },
  'Radiación: ponerla en su lugar': { epidemiologia: [4, 31], criterios_dx: [31], tx_medico: [18, 28], criterios_tips: [4, 6] },
  'Leer la placa en cinco pasos': { epidemiologia: [1], criterios_dx: [5, 8], dx_diferencial: [1] },
  'Aire libre': { epidemiologia: [1], criterios_dx: [3], imagen: [2], dx_diferencial: [2] },
  'Obstrucción de intestino delgado': { epidemiologia: [10, 11], criterios_dx: [5, 9], tx_medico: [9], tx_intervencionista: [9], criterios_tips: [9, 11] },
  'Obstrucción de colon': { definicion: [8], epidemiologia: [8], criterios_dx: [8], criterios_uci: [8] },
  'Vólvulo': { criterios_dx: [8, 12], clinica: [12], tx_intervencionista: [8, 12] },
  'Colon dilatado sin obstrucción (Ogilvie)': { epidemiologia: [13], criterios_dx: [8, 13], factores_riesgo: [13], tx_intervencionista: [8, 13] },
  'Megacolon tóxico': { epidemiologia: [14], criterios_dx: [14], imagen: [8, 14], tx_medico: [14], criterios_tips: [14] },
  'Leer la tomografía de abdomen: diez paradas': { definicion: [2], criterios_dx: [2], tx_medico: [2], dx_diferencial: [2] },
  'Fases y densidades': { criterios_dx: [15, 24], complementarios: [22, 23], dx_diferencial: [22] },
  'Isquemia mesentérica': { definicion: [15], epidemiologia: [16], criterios_dx: [15, 16, 24], dx_diferencial: [15], tx_medico: [15], criterios_tips: [15] },
  'Gas en la pared del intestino': { definicion: [17], criterios_dx: [17], epidemiologia: [16], dx_diferencial: [17] },
  'Apéndice y grasa borrosa': { criterios_dx: [2], complementarios: [25], dx_diferencial: [2] },
  'Sangre y aorta rota': { definicion: [23, 24], criterios_dx: [23, 24], imagen: [24], factores_riesgo: [23, 24] },
  'Cólico renal': { definicion: [18], epidemiologia: [18], criterios_dx: [18], tx_medico: [18], criterios_tips: [18] },
  'Pancreatitis: no tomarla antes de tiempo': { criterios_dx: [26], imagen: [26], tx_medico: [26], criterios_tips: [26] },
  'Embolia pulmonar en la angiotomografía': { criterios_dx: [29], criterios_uci: [29], dx_diferencial: [29], complementarios: [29] },
  'Aorta en la tomografía': { definicion: [30], criterios_dx: [24, 30], dx_diferencial: [30], tx_medico: [30] },
  'Vidrio deslustrado, mosaico y panal': { criterios_dx: [27], dx_diferencial: [27], complementarios: [27], criterios_tips: [27] },
  'Micronódulos: mira las cisuras': { criterios_dx: [27], complementarios: [27], dx_diferencial: [27], criterios_tips: [27] },
  'Nódulo encontrado por casualidad': { definicion: [28], epidemiologia: [28], criterios_dx: [28], seguimiento_ambulatorio: [28], dx_diferencial: [28] }
};

export const estigmasTitulo = 'Lo que te dicen en la guardia';
export const estigmas = [
  { s: '«La placa de abdomen salió normal»', p: 'No descarta casi nada', desc: 'Cerca de 78 de cada 100 salen sin hallazgos. Volver al paciente.' },
  { s: '«No le doy contraste, tiene creatinina de 2»', p: '¿Qué estás buscando?', desc: 'Si es isquemia, disección o embolia, el contraste se da.' },
  { s: '«Es alérgico a los camarones, no puede ir a tomografía»', p: 'Sí puede', desc: 'No hay relación entre el marisco y el contraste.' },
  { s: '«La tomografía no vio isquemia, que espere»', p: 'La tomografía también falla', desc: 'Peritonitis o dolor que crece: cirujano.' },
  { s: '«Tiene 74 años y es su primer cólico»', p: 'Piensa en la aorta', desc: 'A esa edad la tomografía va siempre.' },
  { s: '«El informe menciona un nódulo, pero vino por otra cosa»', p: 'Alguien debe seguirlo', desc: 'Avisar al paciente y poner fecha de control.' }
];

export const escalaRefs = {
  'Colon dilatado (calculadora disponible)': [8, 14],
  'Obstrucción de intestino delgado: ¿cirugía ya? (calculadora disponible)': [9, 11],
  'Cólico renal: ¿hace falta tomografía? (calculadora disponible)': [18],
  'Antes de dar contraste (calculadora disponible)': [19, 20, 21],
  '¿Agua o sangre? (calculadora disponible)': [22, 23],
  'Micronódulos: ¿qué patrón es? (calculadora disponible)': [27]
};
export const escalaCalc = {
  'Colon dilatado (calculadora disponible)': 'imgColon',
  'Obstrucción de intestino delgado: ¿cirugía ya? (calculadora disponible)': 'imgDelgado',
  'Cólico renal: ¿hace falta tomografía? (calculadora disponible)': 'imgColico',
  'Antes de dar contraste (calculadora disponible)': 'imgContraste',
  '¿Agua o sangre? (calculadora disponible)': 'imgDensidad',
  'Micronódulos: ¿qué patrón es? (calculadora disponible)': 'imgMicro'
};
export const compGroups = [
  { title: 'Elegir el estudio', items: ['¿Qué estudio pido primero?', 'Contraste, riñón y metformina', 'Alergia al contraste', 'Radiación: ponerla en su lugar'] },
  { title: 'Radiografía de abdomen', items: ['Leer la placa en cinco pasos', 'Aire libre', 'Obstrucción de intestino delgado', 'Obstrucción de colon', 'Vólvulo', 'Colon dilatado sin obstrucción (Ogilvie)', 'Megacolon tóxico'] },
  { title: 'Tomografía de abdomen', items: ['Leer la tomografía de abdomen: diez paradas', 'Fases y densidades', 'Isquemia mesentérica', 'Gas en la pared del intestino', 'Apéndice y grasa borrosa', 'Sangre y aorta rota', 'Cólico renal', 'Pancreatitis: no tomarla antes de tiempo'] },
  { title: 'Tomografía de tórax', items: ['Embolia pulmonar en la angiotomografía', 'Aorta en la tomografía', 'Vidrio deslustrado, mosaico y panal', 'Micronódulos: mira las cisuras', 'Nódulo encontrado por casualidad'] }
];

export const complicacionesIntro = 'Veinticuatro fichas en cuatro grupos. Si solo hay tiempo para tres: qué estudio pedir, aire libre y las diez paradas de la tomografía.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Cuándo sospecharlo más',
  clinica: 'Cómo llega el paciente',
  criterios_dx: 'Qué buscar',
  laboratorio: 'Laboratorio',
  imagen: 'Cómo se ve',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Señales de alarma',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Primero, qué tan grave está el paciente. Después, qué estudio contesta la pregunta con menos daño.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: 'Dolor abdominal: ¿qué imagen?', color: '#5a4a7a', target: 'definicion' },
  branches: [
    { title: 'Abdomen rígido', sub: '¿Está estable?', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'No', sub: 'Cirujano, no tomografía', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Sí', sub: 'Tomografía con contraste', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Dolor que no cuadra', sub: 'Abdomen blando', color: '#6b2f3a', target: 'complicaciones', leaves: [
      { title: 'Sospecha vascular', sub: 'Angiotomografía ya', color: '#6b2f3a', target: 'complicaciones' }
    ] },
    { title: 'Distensión y vómito', sub: '¿Delgado o colon?', color: '#a0622d', target: 'clasificacion', leaves: [
      { title: 'Delgado', sub: 'Adherencias, hernia', color: '#a0622d', target: 'complicaciones' },
      { title: 'Colon', sub: 'Medir el ciego', color: '#6b4a2f', target: 'complicaciones' }
    ] },
    { title: 'Biliar o embarazo', sub: 'Ultrasonido primero', color: '#3f6b52', target: 'diagnostico', leaves: [
      { title: 'No aclara', sub: 'Tomografía o resonancia', color: '#3d5a73', target: 'diagnostico' }
    ] }
  ]
};

export const diagCites = { clinica: [15, 19], laboratorio: [12, 19], no_invasivos: [7], imagen: [1, 4, 6, 25] };
export const clasificacionCite = [2, 3, 8, 23];
export const seguimientoCite = [8, 9, 20, 28];
export const figurasDefinicion = ['estudio'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a4a7a';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const punto = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><text x="${x}" y="${y + 5.5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;
const paso = (y, n, c, t, d) => `
      <rect x="6" y="${y}" width="468" height="42" rx="11" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.8"/>
      ${punto(30, y + 21, n, c)}
      ${rot(52, y + 26, t, 'start', true)}
      <text x="462" y="${y + 26}" font-size="14.5" fill="var(--ink-dim)" text-anchor="end">${d}</text>`;
// Pulmón con una cisura, para los tres repartos de micronódulos. Mide 130 de ancho.
const pulmon = (x, c, puntos) => `
      <path d="M${x + 70} 40 Q${x + 14} 44 ${x + 6} 130 Q${x + 2} 180 ${x + 12} 204 Q${x + 70} 178 ${x + 124} 200 L${x + 124} 70 Q${x + 110} 40 ${x + 70} 40 Z" fill="${c}" fill-opacity=".10" stroke="${c}" stroke-width="2"/>
      <path d="M${x + 6} 146 L${x + 124} 104" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      ${puntos.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="4" fill="${c}"/>`).join('')}`;
export const figuras = {
  'estudio': {
    titulo: 'La pregunta elige el estudio',
    fuente: 'Estudio de estrategias de imagen, BMJ 2009, y guías de cada enfermedad (dibujo propio).',
    html: `<svg viewBox="0 0 480 276" role="img" aria-labelledby="rat-e-t rat-e-d">
      <title id="rat-e-t">La pregunta elige el estudio</title>
      <desc id="rat-e-d">Vía biliar o embarazo: ultrasonido. Aire libre: placa de tórax de pie. Cálculo: tomografía simple de baja dosis. Obstrucción o absceso: tomografía con contraste. Arteria tapada o rota: angiotomografía.</desc>
      ${paso(6, 1, VERDE, 'Vía biliar, embarazo', 'Ultrasonido')}
      ${paso(53, 2, VERDE, 'Aire libre', 'Placa de tórax de pie')}
      ${paso(100, 3, AMBAR, 'Cálculo', 'Tomografía simple')}
      ${paso(147, 4, AMBAR, 'Obstrucción, absceso', 'Con contraste')}
      ${paso(194, 5, ROJO, 'Arteria tapada o rota', 'Angiotomografía')}
      ${pie(262, 'Ultrasonido y luego tomografía: solo se escapa 6 %')}
    </svg>`
  },
  'cinco': {
    titulo: 'La placa de abdomen en cinco pasos',
    fuente: 'Revisiones de la placa de abdomen, 2012 y 2015, y de obstrucción, 2017 y 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 276" role="img" aria-labelledby="rat-c-t rat-c-d">
      <title id="rat-c-t">La placa de abdomen en cinco pasos</title>
      <desc id="rat-c-d">Uno, aire fuera: bajo el diafragma o a los dos lados de la pared. Dos, aire dentro: delgado al centro y colon en el marco. Tres, calibre: 3, 6 y 9 centímetros. Cuatro, piedras y objetos. Cinco, huesos: columna, costillas y pelvis.</desc>
      ${paso(6, 1, ROJO, 'Aire fuera', 'Diafragma y pared doble')}
      ${paso(53, 2, AZUL, 'Aire dentro', 'Delgado al centro, colon en marco')}
      ${paso(100, 3, AMBAR, 'Calibre', 'Delgado 3, colon 6, ciego 9 cm')}
      ${paso(147, 4, VERDE, 'Blanco de más', 'Piedras y objetos')}
      ${paso(194, 5, VERDE, 'Huesos', 'Columna, costillas y pelvis')}
      ${pie(262, 'Casi 8 de cada 10 placas salen sin hallazgos')}
    </svg>`
  },
  'colon': {
    titulo: 'Colon: tres medidas que cambian la conducta',
    fuente: 'Revisión de obstrucción de colon, 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="rat-k-t rat-k-d">
      <title id="rat-k-t">Colon: tres medidas que cambian la conducta</title>
      <desc id="rat-k-d">Colon dibujado de frente. Ciego dilatado: más de 9 centímetros. Resto del colon dilatado: más de 6 centímetros. Ciego de 12 centímetros: riesgo de perforación.</desc>
      <path d="M62 218 L62 66 Q62 44 84 44 L196 44 Q218 44 218 66 L218 176 Q218 204 190 208 Q150 212 146 256" fill="none" stroke="${AZUL}" stroke-width="28" stroke-opacity=".30" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="62" cy="206" r="37" fill="${ROJO}" fill-opacity=".28" stroke="${ROJO}" stroke-width="2.5"/>
      <path d="M27 212 L97 212 M27 204 L27 220 M97 204 L97 220" stroke="${ROJO}" stroke-width="2.5"/>
      ${punto(62, 188, 1, ROJO)}${punto(140, 44, 2, AZUL)}
      ${punto(282, 53, 1, ROJO)}${rot(304, 58, 'Ciego', 'start', true)}
      ${rot(304, 80, 'Dilatado: más de 9 cm')}
      ${rot(304, 102, 'Se puede romper: 12 cm')}
      ${punto(282, 145, 2, AZUL)}${rot(304, 150, 'Resto del colon', 'start', true)}
      ${rot(304, 172, 'Dilatado: más de 6 cm')}
      ${rot(304, 218, 'Medir cada día', 'start', true)}
      ${rot(304, 240, 'en el mismo punto')}
      ${pie(284, 'La derecha del paciente está a tu izquierda')}
    </svg>`
  },
  'paradas': {
    titulo: 'Diez paradas en la tomografía de abdomen',
    fuente: 'Doce consejos para leer la tomografía, 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 252" role="img" aria-labelledby="rat-p-t rat-p-d">
      <title id="rat-p-t">Diez paradas en la tomografía de abdomen</title>
      <desc id="rat-p-d">Cuatro A: aire, aorta, ascitis y apéndice. Tres B: intestino, vejiga con riñones y vía biliar. Dos C: cáncer, y cutis con partes blandas. Una D: lo que puso el doctor.</desc>
      ${[['A', ROJO, 'Aire, aorta, ascitis, apéndice'], ['B', AZUL, 'Intestino, vejiga y riñón, vía biliar'], ['C', AMBAR, 'Cáncer, cutis y partes blandas'], ['D', VERDE, 'Lo que puso el doctor']].map(([l, c, t], i) => `
      <rect x="6" y="${6 + i * 52}" width="468" height="46" rx="11" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.8"/>
      <text x="36" y="${37 + i * 52}" font-size="22" font-weight="700" fill="var(--ink)" text-anchor="middle">${4 - i} ${l}</text>
      ${rot(74, 35 + i * 52, t)}`).join('')}
      ${pie(238, 'Antes: nombre, fecha, fase y contraste')}
    </svg>`
  },
  'densidad': {
    titulo: 'Qué tan denso es el líquido',
    fuente: 'Estudios de líquido abdominal, 2017 y 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 222" role="img" aria-labelledby="rat-d-t rat-d-d">
      <title id="rat-d-t">Qué tan denso es el líquido</title>
      <desc id="rat-d-d">Escala de unidades Hounsfield. Menos de 10: agua, orina o ascitis simple. De 10 a 30: dudoso, puede ser pus o sangre diluida. De 30 a 60: sangre libre. Más de 60: coágulo, cerca del sitio que sangra.</desc>
      ${[[6, AZUL, '0 a 10', ['Agua,', 'orina o', 'ascitis simple']], [124, AMBAR, '10 a 30', ['Dudoso:', 'pus o sangre', 'diluida']], [242, ROJO, '30 a 60', ['Sangre', 'libre', '']], [360, ROJO, 'Más de 60', ['Coágulo:', 'ahí cerca', 'sangra']]].map(([x, c, t, xs], i) => `
      <rect x="${x}" y="8" width="114" height="140" rx="12" fill="${c}" fill-opacity="${i === 3 ? '.30' : '.12'}" stroke="${c}" stroke-width="2"/>
      <text x="${x + 57}" y="38" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, j) => q ? `<text x="${x + 57}" y="${74 + j * 24}" font-size="14.5" fill="var(--ink)" text-anchor="middle">${q}</text>` : '').join('')}`).join('')}
      ${pie(178, 'Unidades Hounsfield. Aire: −1000')}
      ${pie(204, 'Una densidad baja no descarta perforación', false)}
    </svg>`
  },
  'micro': {
    titulo: 'Micronódulos: la pista está en la cisura',
    fuente: 'Revisión de enfermedad intersticial en tomografía, 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 304" role="img" aria-labelledby="rat-m-t rat-m-d">
      <title id="rat-m-t">Micronódulos: la pista está en la cisura</title>
      <desc id="rat-m-d">Tres pulmones con una cisura. Perilinfático: los puntos siguen la cisura y la pleura, como en la sarcoidosis. Miliar: puntos por todas partes. Centrolobulillar: los puntos no tocan la cisura ni la pleura.</desc>
      ${pulmon(10, MORADO, [[18, 142], [40, 134], [62, 126], [86, 118], [108, 110], [14, 100], [28, 68], [50, 46], [10, 176], [120, 150], [120, 86]])}
      ${pulmon(175, ROJO, [[70, 44], [40, 64], [96, 62], [64, 82], [22, 92], [108, 88], [44, 108], [80, 104], [12, 132], [58, 126], [92, 130], [30, 154], [70, 152], [112, 156], [16, 186], [48, 178], [90, 176]])}
      ${pulmon(340, VERDE, [[66, 66], [42, 86], [92, 76], [70, 96], [32, 114], [52, 154], [80, 144], [104, 134], [34, 172], [74, 168], [104, 170]])}
      ${rot(75, 234, 'Perilinfático', 'middle', true)}${rot(240, 234, 'Miliar', 'middle', true)}${rot(402, 234, 'Centrolobulillar', 'middle', true)}
      ${rot(75, 256, 'En la cisura', 'middle')}${rot(240, 256, 'Por todas partes', 'middle')}${rot(402, 256, 'No la toca', 'middle')}
      ${pie(292, 'Sarcoidosis, tuberculosis o vía aérea', false)}
    </svg>`
  }
};
