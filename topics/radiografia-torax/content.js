// topics/radiografia-torax/content.js - radiografía de tórax: cómo leerla en orden, qué no dejar pasar y dónde deben quedar sondas y catéteres.
//
// Alcance: adultos. Fuera, porque tienen su tema: drenaje y tratamiento del neumotórax y del derrame (patologia-pleural), tratamiento de la neumonía
//   (neumonia), de la insuficiencia cardiaca (insuficiencia-cardiaca), de la tuberculosis (tuberculosis) y colocación del catéter central
//   (accesos-venosos-centrales).
//
// Fuentes: [1] revisión de CHEST 2012, columna del tema; [2] zonas ciegas 2020; [3, 4] signos clásicos 2015 y 2019; [5] edema 2020;
//   [6] placa en terapia intensiva 2019; [7] aire anormal en el paciente acostado 2020; [8] neumotórax y hemotórax 2026; [9] a [12] metaanálisis
//   que comparan ultrasonido y placa; [13] índice cardiotorácico 2011; [14] ancho del mediastino 2012; [15] un caso de disección 2025;
//   [16] tuberculosis sin síntomas 2022; [17, 18] sondas y catéteres 2023 y 2020; [19] placa diaria en terapia 2012.
//
// Avisos de lectura:
//   - [5] dice que las líneas B de Kerley miden menos de 2 mm: es un error de unidades. Se usa 1 a 2 cm, que da [6].
//   - [1] calcula 104 % de aumento de volumen al pasar de 3.0 a 4.2 cm: con sus propias cifras es 174 %. La calculadora hace la cuenta correcta.
//   - Pedículo vascular: [6] da 7 a 8 cm como valor normal y también como dato de sobrecarga. No se publica ningún corte.
//   - Placa diaria en terapia: [6] cita la recomendación antigua de hacerla a diario; [18] cita la nueva, que no la pide, y [19] no encontró
//     diferencia de mortalidad. Se sigue a [18, 19].
//   - Sensibilidad de la placa en neumonía: 77 % contra el diagnóstico de egreso y 54 % en los casos dudosos con tomografía [10].
//   - Neumotórax: casi todas las placas de [9] se tomaron con el paciente acostado; por eso su 40 % no vale para la placa de pie.
//   - [14] estudió 100 disecciones ya confirmadas contra controles normales: sus cortes no sirven para descartar.
export const meta = {
  id: 'radiografia-torax',
  titulo: 'Radiografía de tórax',
  accent: '#3d5a73'
};

export const definicionText = `<p style="margin:0 0 14px;">La placa de tórax es barata, rápida y se pide a diario. También <strong>se equivoca con facilidad</strong>: una placa normal no descarta neumonía, embolia, disección ni un tumor pequeño.</p>
<p style="margin:0 0 14px;">Tres hábitos evitan la mayoría de los errores. <strong>Leerla siempre en el mismo orden.</strong> <strong>No detenerse en el primer hallazgo.</strong> <strong>Compararla con la placa anterior.</strong></p>
<p style="margin:0;">Mírala tú primero y después lee el informe. Describe lo que ves antes de ponerle nombre.</p>`;
export const definicionCite = [1, 2, 10, 14];

export const bibliografia = [
  'Raoof S, Feigin D, Sung A, Raoof S, Irugulpati L, Rosenow EC 3rd. Interpretation of plain chest roentgenogram. Chest. 2012;141(2):545-558. doi:10.1378/chest.10-1302',
  'Choi G, Nam BD, Hwang JH, Kim KU, Kim HJ, Kim DW. Missed Lung Cancers on Chest Radiograph: An Illustrative Review of Common Blind Spots on Chest Radiograph with Emphasis on Various Radiologic Presentations of Lung Cancers. Taehan Yongsang Uihakhoe Chi. 2020;81(2):351-364. doi:10.3348/jksr.2020.81.2.351',
  'Kumaresh A, Kumar M, Dev B, Gorantla R, Sai PV, Thanasekaraan V. Back to Basics - \'Must Know\' Classical Signs in Thoracic Radiology. J Clin Imaging Sci. 2015;5:43. doi:10.4103/2156-7514.161977',
  'Chiarenza A, Esposto Ultimo L, Falsaperla D, Travali M, Foti PV, Torrisi SE, et al. Chest imaging using signs, symbols, and naturalistic images: a practical guide for radiologists and non-radiologists. Insights Imaging. 2019;10(1):114. doi:10.1186/s13244-019-0789-4',
  'Barile M. Pulmonary Edema: A Pictorial Review of Imaging Manifestations and Current Understanding of Mechanisms of Disease. Eur J Radiol Open. 2020;7:100274. doi:10.1016/j.ejro.2020.100274',
  'Jain SN, Modi T, Aswani Y, Varma RU. Chest radiography in adult critical care unit: A pictorial review. Indian J Radiol Imaging. 2019;29(4):418-425. doi:10.4103/ijri.ijri_329_19',
  'Sakai M, Hiyama T, Kuno H, Mori K, Saida T, Ishiguro T, et al. Thoracic abnormal air collections in patients in the intensive care unit: radiograph findings correlated with CT. Insights Imaging. 2020;11(1):35. doi:10.1186/s13244-020-0838-z',
  'Lim WH. Pneumothorax and Hemothorax: Practical Approaches for Radiologists. J Korean Soc Radiol. 2026;87(4):607-629. doi:10.3348/jksr.2026.0038',
  'Alrajab S, Youssef AM, Akkus NI, Caldito G. Pleural ultrasonography versus chest radiography for the diagnosis of pneumothorax: review of the literature and meta-analysis. Crit Care. 2013;17(5):R208. doi:10.1186/cc13016',
  'Ye X, Xiao H, Chen B, Zhang S. Accuracy of Lung Ultrasonography versus Chest Radiography for the Diagnosis of Adult Community-Acquired Pneumonia: Review of the Literature and Meta-Analysis. PLoS One. 2015;10(6):e0130066. doi:10.1371/journal.pone.0130066',
  'Yousefifard M, Baikpour M, Ghelichkhani P, Asady H, Shahsavari Nia K, Moghadas Jafari A, et al. Screening Performance Characteristic of Ultrasonography and Radiography in Detection of Pleural Effusion; a Meta-Analysis. Emerg (Tehran). 2016;4(1):1-10. PMC4744606',
  'Maw AM, Hassanin A, Ho PM, McInnes MDF, Moss A, Juarez-Colunga E, et al. Diagnostic Accuracy of Point-of-Care Lung Ultrasonography and Chest Radiography in Adults With Symptoms Suggestive of Acute Decompensated Heart Failure: A Systematic Review and Meta-analysis. JAMA Netw Open. 2019;2(3):e190703. doi:10.1001/jamanetworkopen.2019.0703',
  'Chon SB, Oh WS, Cho JH, Kim SS, Lee SJ. Calculation of the cardiothoracic ratio from portable anteroposterior chest radiography. J Korean Med Sci. 2011;26(11):1446-1453. doi:10.3346/jkms.2011.26.11.1446',
  'Lai V, Tsang WK, Chan WC, Yeung TW. Diagnostic accuracy of mediastinal width measurement on posteroanterior and anteroposterior chest radiographs in the depiction of acute nontraumatic thoracic aortic dissection. Emerg Radiol. 2012;19(4):309-315. doi:10.1007/s10140-012-1034-3',
  'Chen Y, Wang W, Lin L, Tang Z. Delayed diagnosis of aortic dissection: the overlooked clues on chest X-ray. Int J Emerg Med. 2025;18(1):158. doi:10.1186/s12245-025-00971-8',
  'Lau A, Lin C, Barrie J, Winter C, Armstrong G, Egedahl ML, et al. A comparison of the chest radiographic and computed tomographic features of subclinical pulmonary tuberculosis. Sci Rep. 2022;12(1):16567. doi:10.1038/s41598-022-21016-7',
  'Gambato M, Scotti N, Borsari G, Zambon Bertoja J, Gabrieli JD, De Cassai A, et al. Chest X-ray Interpretation: Detecting Devices and Device-Related Complications. Diagnostics (Basel). 2023;13(4):599. doi:10.3390/diagnostics13040599',
  'Sakthivel MK, Bosemani T, Bacchus L, Pamuklar E. Malpositioned Lines and Tubes on Chest Radiograph - A Concise Pictorial Review. J Clin Imaging Sci. 2020;10:66. doi:10.25259/jcis_170_2020',
  'Ganapathy A, Adhikari NK, Spiegelman J, Scales DC. Routine chest x-rays in intensive care units: a systematic review and meta-analysis. Crit Care. 2012;16(2):R68. doi:10.1186/cc11321'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Placa confiable',
      tituloB: 'Placa que engaña',
      compensada: 'De pie, de espaldas al tubo y con buena inspiración. Se ven las vértebras detrás del corazón y el diafragma izquierdo hasta la columna. Hay lateral y placa previa.',
      descompensada: 'Portátil, acostado o rotado. Poca inspiración, que simula congestión. Poco penetrada, que esconde lo que está detrás del corazón. Sin placa previa.'
    },
    laboratorio: [
      { prueba: 'Dímero D', utilidad: 'Placa normal con dolor desgarrante: junto con la escala de riesgo, ayuda a decidir la angiotomografía por disección.' },
      { prueba: 'Baciloscopia y cultivo', utilidad: 'En tuberculosis sin síntomas la placa puede ser normal y la baciloscopia casi siempre sale negativa.' }
    ],
    no_invasivos: [
      { metodo: 'Ultrasonido para neumotórax', interpretacion: 'Detecta 79 de cada 100. La placa, casi siempre acostado, 40.', cutoff: 'Especificidad de 98 a 99 % en los dos' },
      { metodo: 'Ultrasonido para derrame', interpretacion: 'Detecta 94 de cada 100. La placa, 51.', cutoff: 'Placa normal no descarta derrame' },
      { metodo: 'Ultrasonido para neumonía', interpretacion: 'Detecta 95 de cada 100. La placa, 77.', cutoff: 'Especificidad parecida: 90 y 91 %' },
      { metodo: 'Ultrasonido para edema por insuficiencia cardiaca', interpretacion: 'Detecta 88 de cada 100. La placa, 73.', cutoff: 'Especificidad de 90 % en los dos' }
    ],
    imagen: [
      { modalidad: 'Placa de frente, de pie', hallazgos: 'La mejor para empezar. El corazón se ve de su tamaño.' },
      { modalidad: 'Lateral', hallazgos: 'Muestra lo que se esconde detrás del corazón y del diafragma: cerca de 15 % del pulmón.' },
      { modalidad: 'Portátil', hallazgos: 'Sirve para sondas, catéteres y cambios grandes. Agranda el corazón y esconde aire y líquido.' },
      { modalidad: 'Tomografía', hallazgos: 'Cuando la placa no explica al paciente, o cuando hay masa, mediastino ancho o duda sobre un catéter.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Blanco de más:</strong> consolidación, colapso, líquido, edema o masa. <strong>Negro de más:</strong> neumotórax, enfisema, cavidad o aire en el mediastino. <strong>Borde que se perdió:</strong> hay algo pegado a él. <strong>Borde demasiado nítido:</strong> en un paciente acostado, puede ser aire. <strong>Estructura fuera de su lugar:</strong> ¿la jalan (colapso) o la empujan (aire o líquido a presión)?',
    escalas: [
      { nombre: '¿Puedo confiar en esta placa? (calculadora disponible)', componentes: 'Proyección · inspiración · penetración · rotación', formula: 'Revisión de CHEST 2012 y revisiones de placa portátil.', interpretacion: 'Qué hallazgos dejar en duda.' },
      { nombre: 'Índice cardiotorácico (calculadora disponible)', componentes: 'Ancho del corazón · ancho del tórax · proyección', formula: 'Corazón entre tórax.', interpretacion: '0.5 o más: corazón grande, si la placa es de pie.' },
      { nombre: 'Tubo endotraqueal y carina (calculadora disponible)', componentes: 'Distancia a la carina · posición del cuello', formula: '5 cm, con 2 de margen; se corrige 2 cm si el cuello está flexionado o extendido.', interpretacion: 'Bien, retirar o avanzar.' },
      { nombre: '¿Puedo usar la sonda nasogástrica? (calculadora disponible)', componentes: 'Cuatro cosas que ver en la placa', formula: 'Revisiones de 2020 y 2023.', interpretacion: 'Usarla o no.' },
      { nombre: 'Ancho del mediastino (calculadora disponible)', componentes: 'Centímetros · proyección', formula: 'Cortes de 7.45 cm (de pie) y 8.65 cm (portátil).', interpretacion: 'Apoya la sospecha de disección; no la descarta.' },
      { nombre: 'Crecimiento de un nódulo (calculadora disponible)', componentes: 'Dos diámetros · días entre placas', formula: 'El volumen cambia con el cubo del diámetro.', interpretacion: 'Con 26 % más de diámetro, el volumen ya es el doble.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Los seis pasos, siempre en el mismo orden', color: '#3d5a73', figura: 'orden',
      definicion: 'No importa qué orden elijas. Importa que sea siempre el mismo y que lo termines.',
      epidemiologia: 'Aun con un método, se escapa de 10 a 15 % de las lesiones.',
      criterios_dx: '<strong>1.</strong> Nombre, fecha y lado. <strong>2.</strong> Calidad de la placa. <strong>3.</strong> Pulmones, comparando un lado con el otro. <strong>4.</strong> Pleura: orillas y ángulos. <strong>5.</strong> Corazón, mediastino, tráquea e hilios. <strong>6.</strong> Huesos, partes blandas y lo que está bajo el diafragma. Al final, sondas y catéteres.',
      tx_medico: 'Primero describir, después diagnosticar. Escribir la lista de hallazgos y solo entonces unirla con la historia.',
      dx_diferencial: 'El corazón no sirve para saber cuál es el lado derecho: puede estar desplazado. Se usa la marca de la placa.',
      criterios_tips: 'No parar en el primer hallazgo. No leer el informe antes de ver la imagen.',
      algoritmo: ['Nombre, fecha y lado', 'Calidad', 'Pulmones', 'Pleura', 'Centro', 'Orillas y sondas', 'Comparar con la previa']
    },
    {
      nombre: '¿Es una buena placa?', color: '#4b5a8a',
      definicion: 'Antes de buscar enfermedad, decide si la imagen permite verla.',
      criterios_dx: '<strong>Penetración:</strong> se ven las vértebras detrás del corazón, y el diafragma izquierdo hasta la columna. <strong>Inspiración:</strong> si es pobre, los vasos y los hilios parecen llenos. <strong>Rotación:</strong> mueve la tráquea, el corazón y los catéteres de donde están.',
      dx_diferencial: 'Una placa en espiración, o poco penetrada, simula insuficiencia cardiaca. Con una buena inspiración, la «congestión» desaparece.',
      tx_medico: 'Si el paciente puede, repetirla de pie y con aire adentro. En la pantalla, ajustar brillo y contraste antes de repetir.',
      criterios_tips: 'No dar diurético por una congestión que solo se ve en una placa mal inspirada.',
      algoritmo: ['¿Vértebras visibles?', '¿Buena inspiración?', '¿Rotado?', 'Ajustar el contraste', 'Repetir si cambia la conducta']
    },
    {
      nombre: 'De pie, portátil y lateral', color: '#2f6f73',
      definicion: 'La misma persona se ve distinta según cómo se tomó la placa.',
      criterios_dx: '<strong>De pie, de espaldas al tubo (PA):</strong> la preferida. <strong>Portátil (AP):</strong> el corazón se ve más grande. <strong>Lateral:</strong> se busca que la columna se oscurezca al bajar; si se aclara, hay algo en el lóbulo inferior o detrás del mediastino.',
      epidemiologia: 'Cerca de 15 % del pulmón queda escondido en la placa de frente.',
      complementarios: 'En la lateral también se ve si el diafragma está aplanado: menos de 2.7 cm de altura. Orienta a enfisema, aunque también ocurre en el asma aguda grave.',
      dx_diferencial: 'Acostado, el aire sube al frente y a la base, y el líquido se va atrás. Los dos pueden pasar sin verse.',
      algoritmo: ['¿Cómo se tomó?', 'De pie si se puede', 'Pedir lateral', 'Seguir la columna hacia abajo']
    },
    {
      nombre: 'Zonas ciegas y placa previa', color: '#6a5a3a', figura: 'ciegas',
      definicion: 'Los tumores que se escapan casi siempre están en los mismos cinco lugares.',
      epidemiologia: 'En el cáncer de pulmón temprano, el error de lectura va de 20 a 50 %.',
      criterios_dx: 'Volver a mirar: <strong>vértices</strong>, <strong>junto al mediastino</strong>, <strong>hilios</strong>, <strong>detrás del corazón</strong>, <strong>bajo el diafragma</strong> y en costillas y hombros.',
      clinica: 'Vértice asimétrico, engrosamiento de más de 5 mm o costilla destruida: pensar en tumor de Pancoast, sobre todo con dolor de brazo.',
      tx_medico: 'Buscar la placa previa aunque sea de otro hospital. Una opacidad igual desde hace 6 meses aleja infección y cáncer.',
      criterios_tips: 'No escribir «sin cambios» sin haber visto las dos imágenes.',
      algoritmo: ['Terminar la lectura', 'Vértices', 'Hilios', 'Detrás del corazón', 'Bajo el diafragma', 'Comparar']
    },
    {
      nombre: 'Signo de la silueta', color: '#2f5d8a', figura: 'silueta',
      definicion: 'Un borde se ve porque hay aire a su lado. Si el aire se llena, <strong>el borde se borra</strong>, y eso dice dónde está la lesión.',
      criterios_dx: '<strong>Borde derecho del corazón:</strong> lóbulo medio. <strong>Borde izquierdo:</strong> língula. <strong>Diafragma o aorta descendente:</strong> lóbulo inferior. <strong>Botón aórtico:</strong> parte apical y posterior del lóbulo superior izquierdo.',
      dx_diferencial: 'Opacidad sobre el corazón con el borde nítido: está atrás, en el lóbulo inferior.',
      complementarios: 'Lo mismo sirve en el hilio: si los vasos se ven a través de la masa, la masa está delante o detrás de ellos.',
      algoritmo: ['Recorrer cada borde', '¿Cuál se perdió?', 'Asignar el lóbulo', 'Confirmar con la lateral']
    },
    {
      nombre: 'Consolidación y neumonía', color: '#8a6a2e',
      definicion: 'Opacidad como nube, sin pérdida de volumen, muchas veces con bronquios negros dentro (broncograma aéreo).',
      epidemiologia: 'La placa detecta 77 de cada 100 neumonías. En los casos dudosos, comparada con tomografía, 54.',
      criterios_dx: 'Opacidad nueva junto con un cuadro clínico compatible. La placa sola no dice cuál es el germen.',
      dx_diferencial: 'Colapso (hay pérdida de volumen), edema (cambia en horas), hemorragia, infarto y adenocarcinoma, que puede verse igual que una neumonía.',
      tx_medico: 'Con sospecha alta y placa normal: tratar como neumonía y pedir ultrasonido o tomografía si cambia la conducta.',
      seguimiento_ambulatorio: 'No mejora con antibiótico, o vuelve en el mismo lóbulo: tomografía para buscar un tumor.',
      criterios_tips: 'No descartar neumonía por una placa normal, menos en el inmunosuprimido.',
      algoritmo: ['Opacidad', '¿Pierde volumen?', '¿Qué borde borra?', 'Unir con la clínica', 'Vigilar que se resuelva']
    },
    {
      nombre: 'Atelectasia', color: '#5a6b2f',
      definicion: 'Pulmón sin aire que <strong>se encoge y jala</strong> lo que tiene alrededor. Es la causa más común de una opacidad en terapia intensiva.',
      criterios_dx: 'Opacidad con pérdida de volumen: cisura desplazada, tráquea o hilio jalados <strong>hacia</strong> la lesión, diafragma elevado y costillas más juntas.',
      imagen: '<strong>Superior derecho:</strong> triángulo arriba, con la cisura elevada. <strong>Superior izquierdo:</strong> velo tenue; puede quedar una media luna negra junto a la aorta. <strong>Medio:</strong> se borra el corazón derecho. <strong>Inferior:</strong> cuña detrás del corazón que borra el diafragma.',
      dx_diferencial: 'Derrame grande: también blanquea el tórax, pero <strong>empuja</strong> la tráquea al lado contrario.',
      clinica: 'En el intubado que se desatura: pensar en tubo profundo o en un tapón de moco.',
      criterios_uci: 'Colapso superior derecho con una masa en el hilio dibuja una S invertida (S de Golden): sospechar cáncer y pedir tomografía.',
      algoritmo: ['Opacidad', '¿Hacia dónde va la tráquea?', 'Qué lóbulo', '¿Tubo, moco o masa?', 'Tratar la obstrucción']
    },
    {
      nombre: 'Edema pulmonar', color: '#3f6b8a', figura: 'edema',
      definicion: 'El líquido sigue un orden: primero se llenan los vasos de arriba, después el intersticio y al final los alvéolos.',
      epidemiologia: 'La placa detecta 73 de cada 100 edemas por insuficiencia cardiaca. El ultrasonido, 88.',
      criterios_dx: '<strong>Congestión:</strong> vasos superiores iguales o más gruesos que los inferiores. <strong>Intersticial:</strong> vasos borrosos, bronquios con pared gruesa y líneas B de Kerley, de 1 a 2 cm, en la orilla. <strong>Alveolar:</strong> opacidades alrededor de los hilios.',
      dx_diferencial: 'SDRA: corazón de tamaño normal, sin derrames grandes ni vasos superiores llenos. Neumonía: no cambia en horas.',
      clinica: 'Edema solo del lóbulo superior derecho: pensar en insuficiencia mitral aguda.',
      tx_medico: 'Tratar con el cuadro clínico, no con la placa. Si sigue la duda: ultrasonido y péptido natriurético.',
      criterios_tips: 'No descartar insuficiencia cardiaca por una placa sin congestión.',
      algoritmo: ['¿Buena inspiración?', 'Vasos de arriba', 'Líneas y bronquios', 'Opacidades centrales', 'Corazón y derrames']
    },
    {
      nombre: 'Derrame pleural', color: '#4a7a8a',
      definicion: 'De pie, el líquido borra el ángulo entre la costilla y el diafragma y sube por la orilla.',
      epidemiologia: 'La placa detecta la mitad de los derrames (51 %). El ultrasonido, 94 %.',
      criterios_dx: 'Hacen falta de 200 a 400 mL para borrar el ángulo en la placa de frente. Acostado pueden pasar hasta 500 mL sin verse: a veces solo se ve un lado más gris o el diafragma borrado.',
      dx_diferencial: '<strong>Líquido bajo el pulmón:</strong> parece un diafragma elevado, con el punto más alto hacia afuera. <strong>Cicatriz pleural:</strong> también borra el ángulo, pero no cambia.',
      tx_medico: 'Confirmar y medir con ultrasonido antes de puncionar.',
      criterios_tips: 'No puncionar solo con la placa.',
      algoritmo: ['Ángulos', '¿De pie o acostado?', 'Ultrasonido', '¿Puncionar? Ver el tema de pleura']
    },
    {
      nombre: 'Nódulo o masa', color: '#7a4a2f',
      definicion: 'Una lesión de menos de 8 a 10 mm casi nunca se ve en la placa.',
      criterios_dx: '<strong>Comparar con la placa previa.</strong> Si el diámetro creció 26 %, el volumen ya se duplicó. Un nódulo que no está claramente calcificado y no tiene placa previa necesita tomografía.',
      imagen: 'Apuntan a benigno: calcio central, en capas, en palomita o en todo el nódulo. El calcio punteado o en una orilla no tranquiliza.',
      clinica: 'Tabaquismo, pérdida de peso, sangre al toser, voz ronca o dolor de hombro suben la sospecha.',
      dx_diferencial: 'Pezón, unión de costilla y cartílago, vaso de frente, lunar o electrodo. Mirar la piel del paciente antes de pedir más.',
      tx_medico: 'Avisar al paciente el mismo día y dejar escrito quién pide la tomografía y para cuándo.',
      criterios_trasplante: 'Masa, crecimiento o ganglios: neumología u oncología sin esperar otra placa de control.',
      algoritmo: ['¿Es real?', 'Placa previa', '¿Creció?', 'Tomografía', 'Responsable y fecha']
    },
    {
      nombre: 'Cavidad y sospecha de tuberculosis', color: '#8c5a2f',
      definicion: 'Una cavidad es aire dentro de una consolidación, una masa o un nódulo.',
      criterios_dx: 'Patrón típico del adulto: enfermedad en la <strong>parte alta de los pulmones</strong>, con o sin cavidad. Se sospecha con la placa y se confirma con muestra de esputo.',
      epidemiologia: 'Hay cavidad en 30 a 50 % de los adultos con tuberculosis. En quien no tiene síntomas, en 7 %.',
      dx_diferencial: 'Absceso (nivel de líquido), cáncer (pared gruesa e irregular), hongos y embolias sépticas.',
      tx_medico: 'Cubrebocas y cuarto aislado desde que se sospecha, antes de tener el resultado.',
      criterios_tips: 'No descartar tuberculosis por una placa normal si hay síntomas o contacto.',
      algoritmo: ['Lesión alta o cavidad', 'Aislar', 'Esputo', 'VIH y glucosa', 'Placa de control al final']
    },
    {
      nombre: 'Neumotórax de pie', color: '#3f6b52',
      definicion: 'El aire sube al vértice y separa el pulmón de la costilla.',
      criterios_dx: 'Línea fina y blanca, con <strong>ningún vaso por fuera</strong>. Es grande si mide 2 cm o más a la altura del hilio (guía británica) o 3 cm o más en el vértice (guía estadounidense).',
      dx_diferencial: '<strong>Pliegue de piel:</strong> banda ancha, no línea; se ven vasos por fuera y puede salirse del tórax. <strong>Bula:</strong> pared curva hacia adentro.',
      tx_medico: 'Lo que decide el drenaje es cómo está el paciente, no solo los centímetros. Está en el tema de patología pleural.',
      criterios_tips: 'No meter un tubo en una bula: con duda, tomografía.',
      algoritmo: ['Seguir la orilla', '¿Línea o banda?', '¿Hay vasos por fuera?', 'Medir', 'Ver al paciente']
    },
    {
      nombre: 'Neumotórax con el paciente acostado', color: '#a0622d', figura: 'acostado',
      definicion: 'Acostado, el aire no va al vértice. Va <strong>al frente y a la base</strong>, y casi nunca se ve la línea.',
      epidemiologia: 'La placa detecta 40 de cada 100. El ultrasonido, 79.',
      criterios_dx: '<strong>Surco profundo:</strong> el ángulo de la costilla se ve muy negro y baja hacia el abdomen. <strong>Bordes demasiado nítidos</strong> del corazón, de la cava o del diafragma. <strong>Medio tórax o hipocondrio más negro</strong> que el otro.',
      factores_riesgo: ['Ventilación con presión positiva', 'Trauma o costillas rotas', 'Catéter central o punción reciente', 'Aire bajo la piel'],
      dx_diferencial: 'La EPOC también puede dar un surco profundo falso.',
      tx_medico: 'Ultrasonido en la cama. Si el paciente está estable y sigue la duda, tomografía.',
      criterios_uci: 'Paciente ventilado que se desatura o sube su presión de vía aérea: buscarlo aunque la placa parezca normal.',
      algoritmo: ['¿Está acostado?', 'Comparar los dos ángulos', 'Bordes nítidos', 'Ultrasonido', 'Repetir si va a ventilarse']
    },
    {
      nombre: 'Neumotórax a tensión', color: '#8c2e3a',
      definicion: 'El aire entra y no sale. Aplasta el pulmón, empuja el corazón e impide que regrese la sangre.',
      criterios_dx: '<strong>El diagnóstico es clínico y no espera a la placa.</strong> Si ya se tomó: mediastino empujado al lado contrario, diafragma bajo o invertido, costillas separadas y borde del corazón aplanado.',
      clinica: 'Presión baja, falta de aire súbita, un lado sin ruidos y venas del cuello llenas.',
      tx_intervencionista: 'Descomprimir de inmediato y después colocar el tubo.',
      criterios_tips: 'No mandar a radiología a un paciente en choque con un lado sin ruidos.',
      algoritmo: ['Choque y un lado sin ruidos', 'Descomprimir', 'Tubo de tórax', 'Placa después']
    },
    {
      nombre: 'Aire en el mediastino, en la piel o bajo el diafragma', color: '#7a3d5a',
      definicion: 'El aire fuera de lugar pide una causa. A veces es benigna; a veces es una víscera rota.',
      criterios_dx: '<strong>Mediastino:</strong> se ve el diafragma completo, de lado a lado, por debajo del corazón. <strong>Piel:</strong> rayas negras que siguen las fibras del pectoral. <strong>Bajo el diafragma:</strong> media luna negra, en la placa de pie.',
      clinica: 'Dolor de pecho después de vomitar, más aire en el mediastino: rotura de esófago hasta demostrar lo contrario.',
      dx_diferencial: 'Colon entre el hígado y el diafragma: se ven los pliegues del intestino. El aire bajo el diafragma también es esperable después de una laparoscopia.',
      tx_medico: 'Tomografía para encontrar la causa. Ayuno y cirugía si se sospecha esófago, tráquea o intestino roto.',
      criterios_uci: 'Fiebre, choque, vómito previo o abdomen rígido.',
      algoritmo: ['¿Dónde está el aire?', '¿Vomitó, lo intubaron o se operó?', 'Tomografía', 'Cirugía si hay rotura']
    },
    {
      nombre: 'Corazón grande', color: '#8a3d4a',
      definicion: 'Índice cardiotorácico: el ancho del corazón entre el ancho del tórax por dentro de las costillas.',
      criterios_dx: '<strong>0.5 o más</strong> en una placa de pie y bien inspirada. En la portátil el corazón se ve más grande, así que el corte no vale igual.',
      epidemiologia: 'Aun corregido para la portátil, acertó poco: detectó 61 % de los corazones con congestión y descartó bien 54 %.',
      dx_diferencial: 'Espiración, placa portátil o derrame pericárdico.',
      complementarios: 'Doble contorno detrás del corazón derecho: aurícula izquierda grande, como en la enfermedad mitral.',
      tx_medico: 'El ecocardiograma responde la pregunta. La placa solo la plantea.',
      algoritmo: ['¿De pie?', '¿Buena inspiración?', 'Medir', 'Congestión y derrames', 'Ecocardiograma']
    },
    {
      nombre: 'Mediastino ancho y disección aórtica', color: '#6b2f3a',
      definicion: 'Un mediastino ancho apoya la sospecha de disección. <strong>Uno normal no la quita.</strong>',
      epidemiologia: 'Una revisión calcula que la placa detecta cerca de 60 % de las disecciones.',
      criterios_dx: 'Más de 8 cm es el corte clásico. En un estudio, los mejores fueron 7.45 cm de pie y 8.65 cm en portátil. También cuentan: contorno raro de la aorta, calcio separado de su borde y tráquea desviada.',
      clinica: 'Dolor súbito y desgarrante, pulsos o presiones distintas entre los brazos, o un déficit neurológico junto con el dolor.',
      dx_diferencial: 'Placa portátil o rotada, grasa, aorta tortuosa, bocio, ganglios y timoma.',
      tx_medico: 'Con sospecha alta: angiotomografía directa. No esperar la placa.',
      criterios_tips: 'No anticoagular ni trombolizar un dolor de pecho con mediastino ancho sin pensar antes en la aorta.',
      algoritmo: ['Dolor desgarrante', 'Pulsos en los dos brazos', 'Riesgo y dímero D', 'Angiotomografía', 'Cirugía']
    },
    {
      nombre: 'Hilios y embolia pulmonar', color: '#5a4a7a',
      definicion: 'El hilio izquierdo está un poco más alto que el derecho y los dos deben tener la misma densidad.',
      criterios_dx: '<strong>Hilio anormal:</strong> más grande, más denso o con contorno abultado en comparación con el otro. Los vasos que convergen en él apuntan a arteria dilatada; si no convergen, a masa o ganglios.',
      imagen: '<strong>Embolia:</strong> la placa sirve para buscar otra causa. Los signos clásicos son poco comunes: zona sin vasos (Westermark), triángulo pegado a la pleura (joroba de Hampton) y arteria central dilatada (Fleischner).',
      epidemiologia: 'En la embolia, cerca de la mitad tiene un derrame pequeño.',
      dx_diferencial: 'Ganglios en los dos hilios y junto a la tráquea: sarcoidosis, linfoma, tuberculosis o histoplasmosis.',
      tx_medico: 'Falta de aire con placa casi normal: pensar en embolia y calcular su probabilidad.',
      criterios_tips: 'No descartar embolia por una placa normal.',
      algoritmo: ['Comparar los hilios', '¿Vasos o masa?', 'Falta de aire con placa limpia', 'Pensar en embolia']
    },
    {
      nombre: 'Tubo endotraqueal y traqueostomía', color: '#3a6a5a', figura: 'tubos',
      definicion: 'El tubo se mueve con la cabeza: <strong>baja al flexionar el cuello y sube al extenderlo</strong>, unos 2 cm.',
      criterios_dx: 'La punta va <strong>5 cm arriba de la carina, con 2 de margen</strong>, con el cuello neutro. Si no se ve la carina, justo por arriba del botón aórtico. La traqueostomía llega entre la mitad y dos tercios de la distancia a la carina.',
      clinica: 'Tubo profundo: casi siempre entra al bronquio derecho. El pulmón izquierdo se colapsa y el derecho se infla de más.',
      dx_diferencial: '<strong>Tubo en el esófago:</strong> estómago lleno de aire y pulmones poco inflados. En la placa de frente puede verse «en su lugar»: lo que confirma es la capnografía.',
      tx_medico: 'Retirarlo los centímetros que sobran, fijarlo, anotar la marca en los dientes y repetir la placa.',
      criterios_uci: 'Desaturación después de intubar: tubo desplazado, tapado, neumotórax o equipo.',
      algoritmo: ['Buscar la carina', 'Medir', '¿Cuello flexionado?', 'Corregir', 'Ver los dos pulmones']
    },
    {
      nombre: 'Sonda nasogástrica', color: '#7a6a2f',
      definicion: 'Una sonda en el bronquio con nutrición corriendo puede matar. <strong>Primero la placa, después la dieta.</strong>',
      criterios_dx: 'Baja por la línea media, <strong>cruza la carina sin seguir un bronquio</strong>, cruza el diafragma y termina unos 10 cm por debajo de la unión con el esófago. Los orificios laterales también deben quedar en el estómago.',
      dx_diferencial: 'Enrollada en la garganta o en el esófago. Hernia hiatal: parece quedar en el tórax. La sonda delgada para el duodeno llega más lejos a propósito.',
      tx_medico: 'Si está en el bronquio: retirarla completa y buscar neumotórax. Si quedó alta: avanzarla y repetir la placa.',
      criterios_tips: 'No confiar en escuchar aire en el estómago. No avanzarla si hay resistencia.',
      algoritmo: ['Línea media', 'Carina', 'Diafragma', 'Punta y orificios', 'Escribir «se puede usar»']
    },
    {
      nombre: 'Catéter central, marcapasos y tubo de tórax', color: '#4a5a6a',
      definicion: 'De cada uno se revisa lo mismo: recorrido, punta y complicaciones.',
      criterios_dx: '<strong>Catéter central:</strong> punta en la cava superior, junto a la aurícula derecha. <strong>Marcapasos:</strong> cables enteros y en su sitio; el desfibrilador se reconoce por un segmento grueso. <strong>Tubo de tórax:</strong> hacia arriba y adelante para aire; hacia abajo y atrás para líquido.',
      dx_diferencial: 'Catéter que baja a la izquierda de la columna: cava izquierda, arteria o fuera del vaso. Cables enrollados junto al generador: el paciente lo giró (síndrome de Twiddler).',
      complementarios: 'Marca blanca del tubo de tórax: el corte en la raya señala el primer orificio. Debe quedar dentro del tórax.',
      tx_medico: 'Si el catéter pudo perforar un vaso: no retirarlo sin tomografía.',
      criterios_tips: 'No confundir la línea que deja un tubo recién retirado con un neumotórax.',
      algoritmo: ['Seguir el recorrido', 'Punta', 'Orificios', 'Neumotórax', 'Anotar que se revisó']
    },
    {
      nombre: '¿Placa todos los días en terapia intensiva?', color: '#5a5a5a',
      definicion: 'No hace falta por rutina. Se pide cuando algo cambió.',
      epidemiologia: 'Pedirla solo con motivo no aumentó la mortalidad ni los días de estancia, frente a hacerla a diario.',
      criterios_dx: '<strong>Sí:</strong> cambio clínico importante, después de colocar o mover un tubo, sonda o catéter, y después de un procedimiento.',
      complementarios: 'Para neumotórax, derrame o edema, el ultrasonido en la cama contesta antes y mejor.',
      criterios_tips: 'No tratar a la placa. En la neumonía, la imagen tarda más en mejorar que el paciente.',
      algoritmo: ['¿Qué cambió?', '¿Qué pregunta responde?', '¿La contesta el ultrasonido?', 'Pedirla y verla hoy']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una placa pedida y no vista no sirve. Esto es lo que se deja cerrado.',
    parametros: [
      'Quién la ve y a qué hora, sobre todo si se tomó para confirmar una sonda',
      'Hallazgo escrito en la nota: qué es, dónde está y si es nuevo',
      'Sondas y catéteres: «se puede usar» por escrito',
      'Hallazgo inesperado: avisado al paciente, con responsable y fecha',
      'Informe final del radiólogo comparado con tu lectura',
      'Neumonía: control solo si no mejora, si repite en el mismo lugar o si hay riesgo de cáncer'
    ],
    criterios_uci_general: 'Desaturación o presión baja con un cambio nuevo en la placa: neumotórax, tubo desplazado, colapso de un pulmón o edema.',
    criterios_tips_general: 'No mandar a radiología a un paciente inestable. No esperar la placa para descomprimir una tensión.',
    criterios_trasplante_general: 'Radiología cuando no coinciden la imagen y el paciente. Neumología si hay masa, nódulo que crece o colapso sin causa.',
    prevencion: '<strong>Mismo orden, siempre:</strong> menos hallazgos perdidos. <strong>Placa previa a un lado:</strong> menos falsas alarmas. <strong>Doble lectura:</strong> clínico y radiólogo. <strong>Ultrasonido en la cama:</strong> cubre lo que la placa no ve.'
  }
};

export const compCites = {
  'Los seis pasos, siempre en el mismo orden': { definicion: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], dx_diferencial: [1], criterios_tips: [1] },
  '¿Es una buena placa?': { criterios_dx: [1, 17], dx_diferencial: [1], tx_medico: [1] },
  'De pie, portátil y lateral': { criterios_dx: [1], epidemiologia: [1], complementarios: [1], dx_diferencial: [7, 8] },
  'Zonas ciegas y placa previa': { definicion: [2], epidemiologia: [2], criterios_dx: [2], clinica: [1, 2], tx_medico: [1] },
  'Signo de la silueta': { definicion: [3], criterios_dx: [3], dx_diferencial: [3], complementarios: [2, 3] },
  'Consolidación y neumonía': { epidemiologia: [10], criterios_dx: [1, 6], dx_diferencial: [2, 6], seguimiento_ambulatorio: [2], criterios_tips: [6, 10] },
  'Atelectasia': { definicion: [6], criterios_dx: [6], imagen: [1, 6], criterios_uci: [4] },
  'Edema pulmonar': { definicion: [5], epidemiologia: [12], criterios_dx: [5, 6], dx_diferencial: [5, 6], clinica: [5, 6] },
  'Derrame pleural': { epidemiologia: [11], criterios_dx: [1, 8], dx_diferencial: [1] },
  'Nódulo o masa': { definicion: [1], criterios_dx: [1], imagen: [2] },
  'Cavidad y sospecha de tuberculosis': { definicion: [16], criterios_dx: [16], epidemiologia: [16], dx_diferencial: [2, 6] },
  'Neumotórax de pie': { criterios_dx: [7, 8], dx_diferencial: [1, 7] },
  'Neumotórax con el paciente acostado': { definicion: [7], epidemiologia: [9], criterios_dx: [3, 7, 8], factores_riesgo: [7, 8], dx_diferencial: [3], tx_medico: [8, 9] },
  'Neumotórax a tensión': { definicion: [7], criterios_dx: [7, 8], tx_intervencionista: [7] },
  'Aire en el mediastino, en la piel o bajo el diafragma': { criterios_dx: [1, 3, 7], clinica: [3], tx_medico: [7] },
  'Corazón grande': { criterios_dx: [1, 13], epidemiologia: [13], complementarios: [3] },
  'Mediastino ancho y disección aórtica': { definicion: [14, 15], epidemiologia: [15], criterios_dx: [14, 15], tx_medico: [15] },
  'Hilios y embolia pulmonar': { definicion: [2], criterios_dx: [1, 2], imagen: [3, 6], epidemiologia: [6], dx_diferencial: [1] },
  'Tubo endotraqueal y traqueostomía': { definicion: [17, 18], criterios_dx: [17, 18], clinica: [17], dx_diferencial: [17, 18] },
  'Sonda nasogástrica': { criterios_dx: [17, 18], dx_diferencial: [17, 18] },
  'Catéter central, marcapasos y tubo de tórax': { criterios_dx: [17, 18], dx_diferencial: [17, 18], complementarios: [17], tx_medico: [17], criterios_tips: [17] },
  '¿Placa todos los días en terapia intensiva?': { definicion: [18, 19], epidemiologia: [19], criterios_dx: [18], complementarios: [9, 11, 12] }
};

export const estigmasTitulo = 'Lo que te dicen en la guardia';
export const estigmas = [
  { s: '«La placa salió normal, no es neumonía»', p: 'La placa no la descarta', desc: 'Se le escapan unas 23 de cada 100.' },
  { s: '«Está congestionado, ponle furosemida»', p: '¿Placa en espiración?', desc: 'La poca inspiración simula congestión. Ver al paciente.' },
  { s: '«Ya le pasé la sonda; se escucha bien el aire»', p: 'Falta confirmar', desc: 'Placa antes de la dieta: puede estar en el bronquio.' },
  { s: '«Se desaturó al intubarlo y el lado izquierdo no se oye»', p: 'Tubo en el bronquio derecho', desc: 'Retirarlo unos centímetros y volver a escuchar.' },
  { s: '«No hay línea de neumotórax»', p: '¿Estaba acostado?', desc: 'Buscar el surco profundo y usar ultrasonido.' },
  { s: '«El mediastino mide bien, no es la aorta»', p: 'La placa no descarta disección', desc: 'Con dolor desgarrante, angiotomografía.' }
];

export const escalaRefs = {
  '¿Puedo confiar en esta placa? (calculadora disponible)': [1, 7, 17],
  'Índice cardiotorácico (calculadora disponible)': [1, 13],
  'Tubo endotraqueal y carina (calculadora disponible)': [17, 18],
  '¿Puedo usar la sonda nasogástrica? (calculadora disponible)': [17, 18],
  'Ancho del mediastino (calculadora disponible)': [14, 15],
  'Crecimiento de un nódulo (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Puedo confiar en esta placa? (calculadora disponible)': 'rxCalidad',
  'Índice cardiotorácico (calculadora disponible)': 'rxCardio',
  'Tubo endotraqueal y carina (calculadora disponible)': 'rxTubo',
  '¿Puedo usar la sonda nasogástrica? (calculadora disponible)': 'rxSonda',
  'Ancho del mediastino (calculadora disponible)': 'rxMediastino',
  'Crecimiento de un nódulo (calculadora disponible)': 'rxNodulo'
};
export const compGroups = [
  { title: 'Antes de interpretar', items: ['Los seis pasos, siempre en el mismo orden', '¿Es una buena placa?', 'De pie, portátil y lateral', 'Zonas ciegas y placa previa'] },
  { title: 'Blanco de más', items: ['Signo de la silueta', 'Consolidación y neumonía', 'Atelectasia', 'Edema pulmonar', 'Derrame pleural', 'Nódulo o masa', 'Cavidad y sospecha de tuberculosis'] },
  { title: 'Aire donde no debe', items: ['Neumotórax de pie', 'Neumotórax con el paciente acostado', 'Neumotórax a tensión', 'Aire en el mediastino, en la piel o bajo el diafragma'] },
  { title: 'Corazón, mediastino e hilios', items: ['Corazón grande', 'Mediastino ancho y disección aórtica', 'Hilios y embolia pulmonar'] },
  { title: 'Sondas y catéteres', items: ['Tubo endotraqueal y traqueostomía', 'Sonda nasogástrica', 'Catéter central, marcapasos y tubo de tórax', '¿Placa todos los días en terapia intensiva?'] }
];

export const complicacionesIntro = 'Veintidós fichas en cinco grupos. Si solo hay tiempo para tres: los seis pasos, neumotórax acostado y sonda nasogástrica.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Cuándo sospecharlo más',
  clinica: 'Lo que dice el paciente',
  criterios_dx: 'Qué ver en la placa',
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
export const diagnosticoIntro = 'Primero, si la placa es confiable. Después, qué estudio responde mejor cuando la placa no alcanza.';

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
  root: { title: '¿Qué llama la atención?', color: '#3d5a73', target: 'definicion' },
  branches: [
    { title: 'Blanco de más', sub: '¿Hacia dónde va la tráquea?', color: '#2f5d8a', target: 'clasificacion', leaves: [
      { title: 'Hacia la lesión', sub: 'Atelectasia', color: '#5a6b2f', target: 'complicaciones' },
      { title: 'Al lado contrario', sub: 'Derrame grande', color: '#4a7a8a', target: 'complicaciones' }
    ] },
    { title: 'Negro de más', sub: '¿De pie o acostado?', color: '#a0622d', target: 'clasificacion', leaves: [
      { title: 'De pie', sub: 'Línea sin vasos afuera', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Acostado', sub: 'Surco profundo', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Placa normal', sub: 'Y paciente grave', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Falta de aire', sub: 'Embolia', color: '#5a4a7a', target: 'complicaciones' },
      { title: 'Dolor desgarrante', sub: 'Disección', color: '#6b2f3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [15, 16], no_invasivos: [9, 10, 11, 12], imagen: [1, 7, 17] };
export const clasificacionCite = [1, 3, 6, 7];
export const seguimientoCite = [1, 2, 18];
export const figurasDefinicion = ['orden'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const punto = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><text x="${x}" y="${y + 5.5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;
const paso = (y, n, c, t, d) => `
      <rect x="6" y="${y}" width="468" height="42" rx="11" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.8"/>
      ${punto(30, y + 21, n, c)}
      ${rot(52, y + 26, t, 'start', true)}
      <text x="462" y="${y + 26}" font-size="14.5" fill="var(--ink-dim)" text-anchor="end">${d}</text>`;
// Tórax visto de frente: la derecha del paciente queda a la izquierda del dibujo. Ocupa de x=40 a x=262.
const PULMON_D = 'M132 30 Q84 20 62 90 Q40 160 44 236 Q90 206 134 230 L134 120 Q130 60 132 30 Z';
const PULMON_I = 'M168 30 Q216 20 238 90 Q260 160 256 244 Q230 222 206 230 Q212 170 172 130 Q168 60 168 30 Z';
const CORAZON = 'M134 140 Q124 190 136 226 Q176 246 206 230 Q212 170 172 130 Q152 120 134 140 Z';
const torax = `
      <path d="${PULMON_D}" fill="${AZUL}" fill-opacity=".16" stroke="${AZUL}" stroke-width="2"/>
      <path d="${PULMON_I}" fill="${AZUL}" fill-opacity=".16" stroke="${AZUL}" stroke-width="2"/>
      <path d="${CORAZON}" fill="var(--ink-dim)" fill-opacity=".28" stroke="var(--ink-dim)" stroke-width="2"/>
      <path d="M144 8 L144 84 L124 106 M156 8 L156 84 L178 106" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>`;
const COLUMNA = (y, n, c, t, d) => `${punto(296, y - 5, n, c)}${rot(316, y, t, 'start', true)}${d ? rot(316, y + 20, d) : ''}`;
export const figuras = {
  'orden': {
    titulo: 'Seis pasos, siempre en el mismo orden',
    fuente: 'Revisión de CHEST 2012 (dibujo propio).',
    html: `<svg viewBox="0 0 480 324" role="img" aria-labelledby="rxt-o-t rxt-o-d">
      <title id="rxt-o-t">Seis pasos, siempre en el mismo orden</title>
      <desc id="rxt-o-d">Uno, datos: nombre, fecha y lado. Dos, calidad: inspiración, penetración y rotación. Tres, pulmones: comparar los dos lados. Cuatro, pleura: orillas y ángulos. Cinco, centro: corazón, mediastino e hilios. Seis, orillas: huesos, piel y abdomen. Al final, sondas y la placa anterior.</desc>
      ${paso(6, 1, AZUL, 'Datos', 'Nombre, fecha y lado')}
      ${paso(53, 2, AZUL, 'Calidad', 'Inspiración, penetración, rotación')}
      ${paso(100, 3, VERDE, 'Pulmones', 'Comparar los dos lados')}
      ${paso(147, 4, VERDE, 'Pleura', 'Orillas y ángulos')}
      ${paso(194, 5, AMBAR, 'Centro', 'Corazón, mediastino e hilios')}
      ${paso(241, 6, AMBAR, 'Orillas', 'Huesos, piel y abdomen')}
      ${pie(310, 'Al final: sondas y la placa anterior')}
    </svg>`
  },
  'ciegas': {
    titulo: 'Vuelve a mirar aquí',
    fuente: 'Revisión de cánceres no vistos en la placa, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="rxt-c-t rxt-c-d">
      <title id="rxt-c-t">Vuelve a mirar aquí</title>
      <desc id="rxt-c-d">Tórax de frente con cinco zonas donde se escapan los tumores: vértices, hilios, detrás del corazón, bajo el diafragma, y costillas y hombros.</desc>
      ${torax}
      ${punto(98, 48, 1, ROJO)}${punto(200, 48, 1, ROJO)}
      ${punto(114, 128, 2, ROJO)}${punto(190, 116, 2, ROJO)}
      ${punto(176, 192, 3, ROJO)}
      ${punto(90, 238, 4, ROJO)}${punto(230, 254, 4, ROJO)}
      ${punto(28, 132, 5, ROJO)}
      ${COLUMNA(40, 1, ROJO, 'Vértices', '')}
      ${COLUMNA(84, 2, ROJO, 'Hilios', 'y junto al centro')}
      ${COLUMNA(146, 3, ROJO, 'Detrás', 'del corazón')}
      ${COLUMNA(202, 4, ROJO, 'Bajo el', 'diafragma')}
      ${COLUMNA(254, 5, ROJO, 'Costillas', '')}
      ${pie(284, 'La lateral ayuda con 3 y 4')}
    </svg>`
  },
  'silueta': {
    titulo: 'El borde que se borra dice dónde está',
    fuente: 'Signos clásicos de radiología torácica, 2015 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="rxt-s-t rxt-s-d">
      <title id="rxt-s-t">El borde que se borra dice dónde está</title>
      <desc id="rxt-s-d">Tórax de frente. Si se borra el borde derecho del corazón, la lesión está en el lóbulo medio. Si se borra el borde izquierdo, en la língula. Si se borra el diafragma, en el lóbulo inferior. Si se borra el botón aórtico, en el lóbulo superior izquierdo.</desc>
      ${torax}
      <path d="M134 140 Q124 190 136 226" stroke="${ROJO}" stroke-width="6" fill="none"/>
      <path d="M176 134 Q210 172 206 228" stroke="${VERDE}" stroke-width="6" fill="none"/>
      <path d="M46 236 Q90 206 132 230 M208 230 Q230 222 254 243" stroke="${AMBAR}" stroke-width="6" fill="none"/>
      <path d="M168 78 Q190 88 172 112" stroke="${AZUL}" stroke-width="6" fill="none"/>
      ${punto(108, 178, 1, ROJO)}${punto(224, 178, 2, VERDE)}${punto(88, 250, 3, AMBAR)}${punto(206, 90, 4, AZUL)}
      ${COLUMNA(46, 1, ROJO, 'Corazón derecho:', 'lóbulo medio')}
      ${COLUMNA(104, 2, VERDE, 'Corazón izquierdo:', 'língula')}
      ${COLUMNA(162, 3, AMBAR, 'Diafragma:', 'lóbulo inferior')}
      ${COLUMNA(220, 4, AZUL, 'Botón aórtico:', 'superior izquierdo')}
      ${pie(284, 'La derecha del paciente está a tu izquierda')}
    </svg>`
  },
  'edema': {
    titulo: 'El edema avanza en tres pasos',
    fuente: 'Revisiones de edema pulmonar 2020 y de placa en terapia intensiva 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 232" role="img" aria-labelledby="rxt-e-t rxt-e-d">
      <title id="rxt-e-t">El edema avanza en tres pasos</title>
      <desc id="rxt-e-d">Congestión: vasos superiores gruesos. Intersticial: vasos borrosos, bronquios con pared gruesa y líneas B de Kerley de 1 a 2 cm en la orilla. Alveolar: opacidades alrededor de los hilios, en alas de mariposa.</desc>
      ${[[6, VERDE, 'Congestión', ['Vasos de arriba', 'tan gruesos como', 'los de abajo', '']], [166, AMBAR, 'Intersticial', ['Vasos borrosos', 'Bronquios gruesos', 'Líneas B de Kerley,', 'de 1 a 2 cm']], [326, ROJO, 'Alveolar', ['Opacidades junto', 'a los hilios', '(alas de', 'mariposa)']]].map(([x, c, t, xs]) => `
      <rect x="${x}" y="8" width="148" height="152" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="36" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, i) => q ? `<text x="${x + 74}" y="${68 + i * 25}" font-size="14.5" fill="var(--ink)" text-anchor="middle">${q}</text>` : '').join('')}`).join('')}
      ${pie(188, 'A favor del corazón: corazón grande y derrames')}
      ${pie(214, 'Ojo: la poca inspiración simula el primer paso', false)}
    </svg>`
  },
  'acostado': {
    titulo: 'Neumotórax: de pie y acostado',
    fuente: 'Revisiones de aire anormal en el tórax, 2020 y 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="rxt-a-t rxt-a-d">
      <title id="rxt-a-t">Neumotórax: de pie y acostado</title>
      <desc id="rxt-a-d">De pie, el aire sube al vértice y se ve una línea fina sin vasos por fuera. Acostado, el aire va al frente y a la base: el ángulo de la costilla se ve muy negro y baja hacia el abdomen, y el borde del corazón y del diafragma se ven demasiado nítidos.</desc>
      ${rot(119, 22, 'De pie', 'middle', true)}
      ${rot(361, 22, 'Acostado', 'middle', true)}
      <path d="M170 46 Q92 34 66 106 Q48 166 52 226 Q110 188 174 214 Z" fill="${AZUL}" fill-opacity=".14" stroke="${AZUL}" stroke-width="2"/>
      <path d="M170 46 Q92 34 66 106 Q60 124 58 142 Q84 86 170 82 Z" fill="${ROJO}" fill-opacity=".40"/>
      <path d="M170 82 Q84 86 58 142" stroke="${ROJO}" stroke-width="3" fill="none"/>
      <path d="M412 46 Q334 34 308 106 Q290 166 286 254 Q318 200 416 214 Z" fill="${AZUL}" fill-opacity=".14" stroke="${AZUL}" stroke-width="2"/>
      <path d="M299 146 Q288 196 286 254 Q318 200 416 214 L416 198 Q334 184 299 146 Z" fill="${ROJO}" fill-opacity=".40"/>
      <path d="M414 110 Q392 160 416 212" stroke="var(--ink)" stroke-width="4" fill="none"/>
      ${rot(119, 246, 'Línea fina,', 'middle')}
      ${rot(119, 266, 'sin vasos por fuera', 'middle')}
      ${rot(378, 246, 'Surco profundo y', 'middle')}
      ${rot(378, 266, 'bordes muy nítidos', 'middle')}
      ${pie(292, 'Acostado, la placa solo ve 40 de cada 100')}
    </svg>`
  },
  'tubos': {
    titulo: 'Tubo y sonda: dónde deben terminar',
    fuente: 'Revisiones de sondas y catéteres, 2020 y 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="rxt-t-t rxt-t-d">
      <title id="rxt-t-t">Tubo y sonda: dónde deben terminar</title>
      <desc id="rxt-t-d">La punta del tubo endotraqueal queda 5 cm arriba de la carina, con 2 de margen. La sonda nasogástrica baja por la línea media, cruza la carina sin seguir un bronquio, cruza el diafragma y termina en el estómago, unos 10 cm por debajo de la unión con el esófago.</desc>
      <path d="M118 6 L118 132 L64 178 M166 6 L166 132 L226 178 M90 196 L142 150 L198 196" stroke="${AZUL}" stroke-width="3" fill="none"/>
      <path d="M134 6 L134 72" stroke="var(--ink)" stroke-width="9" fill="none"/>
      <path d="M20 240 Q80 210 142 226 Q210 210 262 240" stroke="var(--ink-dim)" stroke-width="3" fill="none"/>
      <path d="M154 6 L150 120 L148 226 Q152 262 196 278" stroke="${VERDE}" stroke-width="4" fill="none"/>
      <path d="M140 230 Q138 290 192 298 Q240 298 236 256 Q220 244 200 252 Q170 252 158 230" fill="${VERDE}" fill-opacity=".14" stroke="${VERDE}" stroke-width="2"/>
      <circle cx="196" cy="278" r="7" fill="${VERDE}"/>
      <path d="M54 72 L54 150 M46 72 L62 72 M46 150 L62 150" stroke="${ROJO}" stroke-width="2.5" fill="none"/>
      <path d="M62 72 L128 72 M62 150 L136 150" stroke="${ROJO}" stroke-width="1.2" stroke-dasharray="4 4" fill="none"/>
      ${rot(44, 106, '5 cm', 'end', true)}
      ${rot(44, 126, '± 2', 'end')}
      ${rot(256, 40, 'Tubo endotraqueal', 'start', true)}
      ${rot(256, 62, 'Baja al flexionar el cuello')}
      ${rot(256, 82, 'y sube al extenderlo')}
      ${rot(256, 154, 'Carina', 'start', true)}
      <path d="M250 149 L150 149" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(280, 206, 'Sonda nasogástrica', 'start', true)}
      ${rot(280, 228, 'No sigue un bronquio')}
      ${rot(280, 250, 'Cruza el diafragma')}
      ${rot(280, 272, 'Punta en el estómago')}
      ${pie(322, 'Primero la placa, después la dieta')}
    </svg>`
  }
};
