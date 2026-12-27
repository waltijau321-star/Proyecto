// topics/incidentaloma-suprarrenal/content.js - Masa suprarrenal hallada por casualidad, secreción leve de cortisol, feocromocitoma, carcinoma y metástasis.
// Fuentes (los números son los de bibliografia[]):
//   [1] Guía europea de incidentaloma 2023 (PDF en Bibliografia/, CC BY).   [2] Guía japonesa de feocromocitoma 2025.   [3] Nölting 2022, feocromocitoma.
//   [4] Clifton-Bligh 2023, embarazo.   [5] Hernandez-Felix 2026, carcinoma.   [6] Golara 2026 y [7] Kelsall 2026, secreción leve de cortisol.
//   [8] Wachtel 2023, metástasis.   [9] Aloini 2023, hemorragia.   [10] Seow 2025, lavado de contraste.   [11] Owei 2025, panorama.
//   [12] ESC 2024 de hipertensión (labetalol en la crisis; misma página que usa hta-secundaria).   [13] Gombert 2025, perioperatorio del feocromocitoma.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - Masa homogénea de 10 UH o menos: no repetir imagen, sin importar el tamaño (R 2.3 y 5.1 de [1]); se aclara que el corte de 4 cm es el anterior.
//   - Secreción leve de cortisol: un solo corte, más de 1.8 µg/dL. Cirugía solo se discute si es de un lado, con ACTH baja y enfermedades relevantes.
//   - Feocromocitoma: doxazosina 1 a 2 mg al día al acostarse, con aumento durante 7 a 14 días [2]; el betabloqueador va después.
//   - Labetalol en la crisis: [12] lo admite y [2, 13] lo desaconsejan. Fentolamina primero, con el desacuerdo escrito. hta-secundaria no se modifica.
// No accesibles y por eso no citadas: guía europea de carcinoma 2018, Endocrine Society 2014 (feocromocitoma) y 2025 (aldosteronismo).
// Sin cita, por criterio clínico: parte de «Cuándo es urgente» y de los diagnósticos diferenciales, y los guiones para explicar el hallazgo al paciente.

export const meta = {
  id: 'incidentaloma-suprarrenal',
  titulo: 'Incidentaloma y neoplasias suprarrenales',
  accent: '#6b5a3d'
};

export const definicionText = `<p style="margin:0 0 14px;">Un incidentaloma suprarrenal es una <strong>masa de 1 cm o más</strong> que aparece en un estudio pedido por otra causa. Es común: cerca de 3 % después de los 50 años y hasta 10 % después de los 80.</p>
<p style="margin:0 0 14px;">Casi todos son adenomas que nunca darán problemas. El trabajo consiste en encontrar a los pocos que sí importan, con <strong>dos preguntas</strong>: ¿puede ser maligno? y ¿produce hormonas? La primera la contesta la <strong>densidad en la tomografía sin contraste</strong>. La segunda, la exploración, una prueba con dexametasona y uno o dos estudios más según el caso.</p>
<p style="margin:0;">Hay un error que puede costar una vida: puncionar u operar la masa <strong>sin haber descartado un feocromocitoma</strong>.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Fassnacht M, Tsagarakis S, Terzolo M, Tabarin A, Sahdev A, Newell-Price J, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1-G42. doi:10.1093/ejendo/lvad066',
  'Tanabe A, Katabami T, Hashimoto S, Izawa S, Ichijo T, Otsuki M, et al. Japan Endocrine Society Clinical Practice Guideline for the Diagnosis and Management of Pheochromocytoma and Paraganglioma 2025. Endocr J. 2026;73(1):115-157. doi:10.1507/endocrj.EJ25-0165',
  'Nölting S, Bechmann N, Taieb D, Beuschlein F, Fassnacht M, Kroiss M, et al. Personalized Management of Pheochromocytoma and Paraganglioma. Endocr Rev. 2022;43(2):199-239. doi:10.1210/endrev/bnab019',
  'Clifton-Bligh RJ. The diagnosis and management of pheochromocytoma and paraganglioma during pregnancy. Rev Endocr Metab Disord. 2023;24(1):49-56. doi:10.1007/s11154-022-09773-2',
  'Hernandez-Felix JH, Laganà M, Cosentini D, Tacchetti MC, Berruti A, Del Rivero J. Systemic management of adrenal malignancies: adrenocortical carcinoma and pheochromocytoma/paraganglioma. Endocr Connect. 2026;15(7):e260334. doi:10.1530/EC-26-0334',
  'Golara A, Kiedrowicz B, Stasiuk R, Safranow K, Dziedziejko V, Machaj M, et al. Mild autonomous cortisol secretion: current concepts and clinical implications. Front Endocrinol (Lausanne). 2026;17:2015347. doi:10.3389/fendo.2026.2015347',
  'Kelsall A, Agboola M, Bryden E, Healey W, Tolhurst K, Hind D, et al. Medical therapy in mild autonomous cortisol secretion. J Endocr Soc. 2026;10(6):bvag090. doi:10.1210/jendso/bvag090',
  'Wachtel H, Dickson P, Fisher SB, Kiernan CM, Solorzano CC. Adrenal Metastasectomy in the Era of Immuno- and Targeted Therapy. Ann Surg Oncol. 2023;30(7):4146-4155. doi:10.1245/s10434-023-13474-8',
  'Aloini ME, Manella S, Biondo I, Maggio R, Roberto G, Ricci F, et al. Bilateral adrenal hemorrhage: learning notes from clinical practice and literature review. Front Endocrinol (Lausanne). 2023;14:1233710. doi:10.3389/fendo.2023.1233710',
  'Seow JH, Stella DL, Welman CJ, Somasundaram AJ, Gerstenmaier JF. Washed up: the end of an era for adrenal incidentaloma CT. Insights Imaging. 2025;16(1):136. doi:10.1186/s13244-025-02015-4',
  'Owei L, Wachtel H. The Landmark Series: Evaluation and Management of Adrenal Incidentalomas. Ann Surg Oncol. 2025;32(7):4712-4719. doi:10.1245/s10434-025-17296-8',
  'McEvoy JW, McCarthy CP, Bruno RM, Brouwers S, Canavan MD, Ceconi C, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J. 2024;45(38):3912-4018. doi:10.1093/eurheartj/ehae178',
  'Gombert AJ, Nerantzinis AM, Li J, Wang W, Yeung IY, Costa A, et al. The Perioperative Biochemical and Clinical Considerations of Pheochromocytoma Management. Int J Mol Sci. 2025;26(13):6080. doi:10.3390/ijms26136080'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Datos que tranquilizan',
      tituloB: 'Datos que preocupan',
      compensada: 'Mayor de 50 años, sin cáncer conocido. Masa <strong>homogénea de 10 UH o menos</strong>. Sin hipertensión difícil, sin cambios en la piel y sin crisis de palpitaciones.',
      descompensada: 'Menor de 40 años o embarazo. Masa <strong>heterogénea, de más de 20 UH o de 4 cm o más</strong>. Vello o voz grave de inicio rápido, ginecomastia reciente, crisis de cefalea con sudor y palpitaciones, potasio bajo, o antecedente de cáncer.'
    },
    laboratorio: [
      { prueba: 'Cortisol tras 1 mg de dexametasona', utilidad: '<strong>En casi todos.</strong> 1.8 µg/dL o menos descarta secreción autónoma. Se puede omitir en la persona frágil sin datos de Cushing.' },
      { prueba: 'Metanefrinas libres en plasma o fraccionadas en orina', utilidad: 'Si la masa tiene <strong>más de 10 UH</strong>, no parece adenoma o no hay tomografía sin contraste. Con 10 o menos no hacen falta.' },
      { prueba: 'Cociente aldosterona/renina', utilidad: 'Si hay hipertensión o potasio bajo sin explicación.' },
      { prueba: 'Andrógenos, estradiol y precursores', utilidad: 'Solo si se sospecha carcinoma por imagen o por virilización rápida.' },
      { prueba: '17-hidroxiprogesterona', utilidad: 'Si las dos glándulas están crecidas de forma difusa.' }
    ],
    no_invasivos: [
      { metodo: 'Tomografía sin contraste', interpretacion: '<strong>Primer estudio.</strong> Mide cuánta grasa tiene la masa.', cutoff: 'Homogénea y 10 UH o menos: benigna' },
      { metodo: 'PET con FDG', interpretacion: 'Buena opción si la masa es indeterminada, y la que ayuda en masas heterogéneas.', cutoff: 'Captación menor que la del hígado: favorece benigna' },
      { metodo: 'Lavado de contraste', interpretacion: 'Cada vez más cuestionado: hasta la mitad de los feocromocitomas puede lavar como adenoma.', cutoff: 'Lavado relativo mayor de 58 %, con poca evidencia' }
    ],
    imagen: [
      { modalidad: 'Tomografía con contraste de rutina', hallazgos: 'No sirve para separar benigno de maligno. Si fue la que encontró la masa, falta la fase sin contraste.' },
      { modalidad: 'Resonancia con desplazamiento químico', hallazgos: 'De elección en embarazo, niños y jóvenes. La pérdida de señal indica grasa. No usarla en masas heterogéneas.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La densidad manda más que el tamaño. <strong>10 UH o menos y homogénea: benigna</strong>, mida lo que mida. De 11 a 20 UH y menos de 4 cm: más de 90 % son benignas. <strong>De 4 cm o más, con más de 20 UH o heterogénea: riesgo alto.</strong> Lo demás queda en medio y se discute en equipo.',
    escalas: [
      { nombre: 'Masa suprarrenal: ¿qué hago con esta imagen? (calculadora disponible)', componentes: 'Densidad sin contraste · tamaño · aspecto · edad · embarazo · cáncer previo', formula: 'Sigue los cuatro grupos de la guía europea de 2023.', interpretacion: 'Dice si no hace falta más imagen, si conviene otro estudio o si hay que discutir cirugía.' },
      { nombre: '¿Qué hormonas pido y cómo las leo? (calculadora disponible)', componentes: 'Aspecto de la masa · presión · potasio · cortisol tras dexametasona · ACTH', formula: 'Corte de cortisol: más de 1.8 µg/dL (50 nmol/L).', interpretacion: 'Lista de estudios y lectura de la dexametasona.' },
      { nombre: '¿Creció de verdad? (calculadora disponible)', componentes: 'Diámetro mayor antes y después · meses entre estudios', formula: 'Significativo: más de 20 % y además 5 mm o más.', interpretacion: 'Con crecimiento significativo se sugiere extirpar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Incidentaloma: las dos preguntas', color: '#6b5a3d',
      figura: 'camino-masa',
      definicion: 'Masa suprarrenal de 1 cm o más hallada en un estudio que no buscaba enfermedad suprarrenal.',
      fisiopatologia: 'La mayoría son adenomas llenos de grasa. La grasa pesa menos que el agua: por eso su densidad en la tomografía es baja.',
      epidemiologia: 'Adenoma o hiperplasia: 80 a 85 %. Metástasis y otros malignos: 3 a 7 %. Mielolipoma: 3 a 6 %. Feocromocitoma: 1 a 5 %. Carcinoma: 0.4 a 4 %.',
      factores_riesgo: ['Edad mayor de 50 años', 'Más tomografías pedidas', 'Cáncer previo: pensar en metástasis', 'Síndromes hereditarios: ya no es un hallazgo casual'],
      clinica: 'Por definición, no da síntomas. Pero <strong>hay que buscarlos ahora</strong>: hipertensión, moretones, debilidad de muslos, vello nuevo, crisis de palpitaciones.',
      criterios_dx: 'Primera pregunta, ¿es benigna?: tomografía <strong>sin contraste</strong>. Homogénea y de <strong>10 UH o menos: benigna, sin más imagen</strong>. Segunda, ¿produce hormonas?: exploración y dexametasona. Una masa menor de 1 cm no se estudia si no hay datos de exceso hormonal.',
      laboratorio: 'Cortisol tras 1 mg de dexametasona. <strong>Metanefrinas si tiene más de 10 UH.</strong> Aldosterona/renina si hay hipertensión o potasio bajo sin explicación.',
      dx_diferencial: 'Quiste, mielolipoma, ganglioneuroma, hemorragia, linfoma, tuberculosis. También un bazo accesorio o un vaso que simulan masa.',
      tx_medico: 'Masa benigna que no produce hormonas: <strong>no se opera</strong> ni se vigila con imagen.',
      tx_farmacologico: 'Ninguno para la masa. Si tiene hipertensión o diabetes, se tratan como siempre.',
      criterios_uci: 'Crisis hipertensiva, choque o potasio muy bajo en alguien con una masa suprarrenal.',
      criterios_tips: 'El corte de <strong>4 cm ya no obliga a vigilar ni a operar</strong> si la masa es homogénea y de 10 UH o menos. La guía de 2016 sí lo pedía y muchos reportes lo repiten.',
      criterios_trasplante: 'Equipo con radiología, endocrinología y cirugía si la imagen no es benigna, si hay exceso hormonal, si creció o si se piensa operar.',
      pronostico: 'Excelente. Una masa que parece benigna se vuelve maligna en cerca de 0.2 %.',
      algoritmo: ['Buscar signos hormonales', 'Tomografía sin contraste', '¿10 UH o menos y homogénea?', 'Dexametasona 1 mg', '¿Más de 10 UH? Metanefrinas', 'Alta o equipo']
    },
    {
      nombre: 'Masa indeterminada en la tomografía', color: '#8a6a2e',
      definicion: 'Masa de más de 10 UH o heterogénea. No es sinónimo de cáncer: la mayoría sigue siendo benigna.',
      fisiopatologia: 'Un adenoma con poca grasa, un feocromocitoma, un carcinoma y una metástasis pueden verse igual.',
      epidemiologia: 'De 11 a 20 UH, homogénea y sin cáncer previo: <strong>más de 90 % son benignas</strong>. De 4 cm o más con más de 20 UH: el riesgo puede llegar a la mitad.',
      factores_riesgo: ['4 cm o más', 'Más de 20 UH', 'Aspecto heterogéneo', 'Menor de 40 años', 'Cáncer previo', 'Crecimiento en meses'],
      clinica: 'Preguntar por pérdida de peso, dolor en el costado y tumores previos.',
      criterios_dx: '<strong>Riesgo bajo:</strong> homogénea, 11 a 20 UH y menos de 4 cm. <strong>Riesgo alto:</strong> 4 cm o más y además heterogénea o con más de 20 UH. <strong>Intermedio:</strong> todo lo demás. Un feocromocitoma sin síntomas cabe en los tres.',
      laboratorio: '<strong>Metanefrinas en todas</strong>, aunque no haya síntomas. Dexametasona. Andrógenos y precursores si parece carcinoma.',
      dx_diferencial: 'Adenoma pobre en grasa, feocromocitoma, carcinoma, metástasis, hemorragia, linfoma.',
      tx_medico: 'Bajo: otro estudio ahora, o tomografía sin contraste en 12 meses. Intermedio: otro estudio ahora; si sigue la duda, repetir en 6 a 12 meses. <strong>Alto: discutir cirugía sin demora</strong>, con tomografía de tórax antes.',
      tx_farmacologico: 'No hay fármaco para aclarar una imagen. Si las metanefrinas salen altas, <strong>bloqueo alfa antes de cualquier procedimiento</strong>.',
      criterios_uci: 'No suele haber. Es prioritaria la masa de riesgo alto: no esperar meses.',
      criterios_tips: 'Pide PET o resonancia antes que lavado de contraste, si los tienes. El lavado <strong>no descarta un feocromocitoma</strong>. Y un PET positivo tampoco prueba cáncer: algunos adenomas captan.',
      criterios_trasplante: 'Más de 20 % y 5 mm de crecimiento en 6 a 12 meses: se sugiere extirpar.',
      pronostico: 'Depende de la causa. Si no crece en 6 a 12 meses, un cáncer es improbable.',
      algoritmo: ['Metanefrinas', 'Densidad, tamaño y aspecto', 'Bajo: otra imagen o 12 meses', 'Intermedio: otra imagen ya', 'Alto: cirugía y tórax', 'Equipo']
    },
    {
      nombre: 'Biopsia: casi nunca y nunca primero', color: '#8c2e3a',
      definicion: 'La punción de una masa suprarrenal rara vez ayuda y puede hacer daño. Es la excepción a la costumbre de «biopsiar lo que no se conoce».',
      fisiopatologia: 'En un <strong>feocromocitoma</strong>, la aguja puede soltar catecolaminas. En un <strong>carcinoma</strong>, rompe la cápsula y puede sembrar el trayecto.',
      epidemiologia: 'Complicaciones en cerca de 2 %. Resultado no útil en 6 a 9 %. Para el carcinoma, deja escapar cerca de 3 de cada 10.',
      factores_riesgo: ['Metanefrinas sin medir', 'Sospecha de carcinoma', 'Resultado que no cambiará el tratamiento'],
      clinica: 'Tras la punción, crisis hipertensiva, dolor intenso o choque: pensar en feocromocitoma o sangrado.',
      criterios_dx: 'Solo si se cumplen <strong>las tres</strong>: 1) no produce hormonas y se <strong>descartó feocromocitoma</strong>; 2) la imagen no la mostró benigna; 3) el resultado cambiará el tratamiento.',
      laboratorio: '<strong>Metanefrinas antes de la aguja, siempre.</strong> También si el paciente tiene un cáncer conocido y «seguro es metástasis».',
      dx_diferencial: 'Donde sí ayuda: metástasis, linfoma, sarcoma, enfermedad infiltrativa o infección.',
      tx_medico: 'Si la masa es operable y parece carcinoma: <strong>se extirpa completa, no se punciona</strong>.',
      tx_farmacologico: 'Si las metanefrinas están altas, se cancela la punción y se inicia bloqueo alfa. <strong>No tomar un betabloqueador solo «por la taquicardia»</strong>.',
      criterios_uci: 'Crisis hipertensiva, arritmia o caída de la hemoglobina después de una punción.',
      criterios_tips: 'Si interconsultan por «biopsia de masa suprarrenal», la primera respuesta es una pregunta: <strong>«¿ya tiene metanefrinas?»</strong>.',
      criterios_trasplante: 'Hacerla en un centro con experiencia y hablar antes con patología sobre cuánto tejido se necesita.',
      pronostico: 'Puncionar un carcinoma en etapa temprana se ha asociado con peor supervivencia.',
      algoritmo: ['¿Benigna? No puncionar', 'Metanefrinas', '¿Parece carcinoma? Cirugía', '¿Cambia la conducta?', 'Centro con experiencia']
    },
    {
      nombre: '¿Produce hormonas? Qué pedir', color: '#3d5a73',
      definicion: 'No hace falta pedir todo. La lista depende de la densidad, la presión, el potasio y la exploración.',
      fisiopatologia: 'La corteza puede producir cortisol, aldosterona o andrógenos. La médula, catecolaminas.',
      epidemiologia: 'Entre los hallazgos casuales: cortisol leve 20 a 50 %, aldosterona 2 a 5 %, Cushing manifiesto 1 a 4 %, feocromocitoma 1 a 5 %.',
      factores_riesgo: ['Hipertensión resistente', 'Potasio bajo', 'Diabetes difícil', 'Fractura sin golpe fuerte', 'Crisis de cefalea y sudor'],
      clinica: 'Cortisol: moretones, estrías, debilidad. Aldosterona: presión alta con potasio bajo. Andrógenos: vello y voz grave en meses. Estrógenos: ginecomastia reciente.',
      criterios_dx: '<strong>Cortisol tras dexametasona de 1.8 µg/dL o menos (50 nmol/L): normal.</strong> Metanefrina o normetanefrina arriba del límite: estudiar; más del doble, sospecha alta.',
      laboratorio: 'Dexametasona 1 mg entre 11 y 12 de la noche y cortisol a las 8. Metanefrinas en plasma: <strong>acostado al menos 20 minutos</strong> antes de la toma. Descongestivos nasales, tricíclicos, levodopa, café y clonidina suspendida las alteran.',
      dx_diferencial: 'Dexametasona falsamente positiva: no la tomó, la absorbe mal, usa anticonvulsivos que la eliminan rápido o <strong>estrógenos orales</strong>, que suben el cortisol total.',
      tx_medico: 'Exceso hormonal claro y tumor de un solo lado: la cirugía es el tratamiento habitual.',
      tx_farmacologico: 'Dar <strong>hidrocortisona en dosis de estrés</strong> durante y después de la cirugía si el cortisol tras dexametasona pasó de 1.8. La otra glándula puede estar dormida.',
      criterios_uci: 'Potasio menor de 2.5, crisis hipertensiva o Cushing grave con infección.',
      criterios_tips: 'Con <strong>10 UH o menos, no pidas metanefrinas</strong>. La probabilidad de feocromocitoma es casi cero y un falso positivo trae meses de estudios.',
      criterios_trasplante: 'Resultados normales: no repetirlos, salvo signos nuevos o si empeoran la presión o la diabetes.',
      pronostico: 'De los que no producen hormonas, cerca de 5 % desarrolla secreción leve de cortisol. Casi ninguno llega a Cushing.',
      algoritmo: ['Exploración dirigida', 'Dexametasona', '¿Más de 10 UH? Metanefrinas', '¿Presión o potasio? Aldosterona', '¿Virilización? Andrógenos', 'Repetir solo si cambia algo']
    },
    {
      nombre: 'Secreción autónoma leve de cortisol', color: '#7a4a63',
      definicion: 'El adenoma produce cortisol sin obedecer a la hipófisis, pero <strong>no hay signos de Cushing</strong>. Antes: «Cushing subclínico».',
      fisiopatologia: 'Un exceso pequeño durante años favorece hipertensión, diabetes y fracturas, y adormece la otra suprarrenal.',
      epidemiologia: '20 a 50 % de los adenomas. Menos de 1 % avanza a Cushing manifiesto. La mortalidad sube sobre todo en <strong>menores de 65 años</strong>, en especial mujeres.',
      factores_riesgo: ['Adenoma mayor de 2.4 cm', 'Nódulos en ambos lados', 'Hipertensión o diabetes de difícil control', 'Fractura vertebral'],
      clinica: 'Nada específico. Preguntar por fracturas, moretones y debilidad: si aparecen, ya no es «leve».',
      criterios_dx: 'Cortisol tras dexametasona <strong>mayor de 1.8 µg/dL</strong>, sin signos de Cushing. Repetir la prueba. Confirmar <strong>ACTH baja o en el límite bajo</strong>. Ya no se separa entre «posible» y «confirmada» con el corte de 5.',
      laboratorio: 'ACTH por la mañana. Hemoglobina glucosilada, lípidos y presión de 24 horas si se puede. Buscar fractura vertebral <strong>en la misma tomografía</strong>.',
      dx_diferencial: 'Falso positivo de la dexametasona, seudo-Cushing por alcohol o depresión, Cushing de origen hipofisario si la ACTH no está baja.',
      tx_medico: 'Tratar presión, glucosa y hueso en todos. <strong>Hablar de cirugía</strong> si es de un lado, la ACTH es baja y esas enfermedades avanzan, son difíciles de controlar, son varias o no corresponden a la edad.',
      tx_farmacologico: 'No hay un fármaco aprobado para esto: metirapona y mifepristona solo tienen estudios pequeños. Si se opera, <strong>hidrocortisona hasta comprobar que la otra glándula despertó</strong>; primera revisión antes de 6 semanas.',
      criterios_uci: 'Después de operar: presión baja, vómito o glucosa baja es insuficiencia suprarrenal hasta demostrar lo contrario.',
      criterios_tips: 'Lo que mejor respaldan los ensayos es la <strong>presión: menos fármacos tras operar</strong>. No hay prueba de menos infartos o muertes. En la persona frágil, ni siquiera conviene pedir la prueba.',
      criterios_trasplante: 'Sin cirugía: una vez al año presión, peso, glucosa y lípidos, en primer nivel. Sin repetir hormonas ni tomografías.',
      pronostico: 'Lo marca el riesgo cardiovascular, no el tumor.',
      algoritmo: ['Cortisol mayor de 1.8', 'Repetir la prueba', 'ACTH baja', 'Presión, glucosa, hueso', '¿De un lado y con daño?', 'Cirugía o control anual']
    },
    {
      nombre: 'Feocromocitoma: sospecharlo y confirmarlo', color: '#b5472f',
      definicion: 'Tumor de la médula suprarrenal que produce catecolaminas. Fuera de la glándula se llama <strong>paraganglioma</strong>.',
      fisiopatologia: 'Las catecolaminas se sueltan por ratos; sus metabolitos, las metanefrinas, <strong>salen todo el tiempo</strong>. Por eso se miden estas.',
      epidemiologia: 'Entre 20 y 40 % es hereditario. Metástasis en 10 a 15 % de los feocromocitomas y en 35 a 70 % de los paragangliomas.',
      factores_riesgo: ['Neoplasia endocrina múltiple tipo 2', 'Von Hippel-Lindau', 'Neurofibromatosis tipo 1', 'Variantes SDHB y SDHD', 'Familiar con feocromocitoma'],
      clinica: 'Crisis de <strong>cefalea, sudor y palpitaciones</strong>, con presión alta sostenida o en picos. Cerca de un tercio no da síntomas.',
      criterios_dx: '<strong>Metanefrinas primero, imagen después.</strong> Libres en plasma arriba del límite, o fraccionadas en orina de más de 3 veces el límite. Normales y bien tomadas: lo hacen muy improbable. En tomografía suele tener 20 UH o más.',
      laboratorio: 'Sangre tras <strong>20 a 30 minutos acostado</strong>, en ayuno, con catéter ya colocado. Si salió apenas alta, repetir en condiciones correctas antes de alarmar.',
      dx_diferencial: 'Ansiedad, hipertiroidismo, hipoglucemia, menopausia, cocaína, suspensión de clonidina.',
      tx_medico: '<strong>Ofrecer estudio genético a todos</strong>, con asesoría: cambia el seguimiento y protege a la familia. El tratamiento es la cirugía, después de prepararlo.',
      tx_farmacologico: 'Bloqueo alfa en cuanto se confirma. <strong>Evitar metoclopramida, glucagón, betabloqueador solo y dexametasona de más de 2 mg.</strong> La prueba de 1 mg sí se puede hacer.',
      criterios_uci: 'Crisis hipertensiva, edema pulmonar, choque o miocardiopatía de estrés sin causa clara.',
      criterios_tips: 'Un antidepresivo o un descongestivo nasal pueden elevar las metanefrinas. <strong>Revisa la lista de medicamentos</strong> antes de pedir más imagen.',
      criterios_trasplante: 'Metanefrinas 2 a 6 semanas después de operar y luego cada año, <strong>al menos 10 años</strong>. De por vida si es hereditario, joven, de 5 cm o más o paraganglioma.',
      pronostico: 'A largo plazo recae cerca de 15 % de los no hereditarios y casi la mitad de algunos hereditarios. Ningún dato del microscopio asegura que «es benigno».',
      algoritmo: ['Sospecha o masa de más de 10 UH', 'Metanefrinas bien tomadas', 'Tomografía o resonancia', 'Bloqueo alfa', 'Cirugía', 'Genética y vigilancia larga']
    },
    {
      nombre: 'Feocromocitoma: preparar la cirugía', color: '#a8562a',
      figura: 'preparacion-feo',
      definicion: 'De 7 a 14 días de tratamiento para que la cirugía no provoque una crisis ni un choque al retirar el tumor.',
      fisiopatologia: 'Años de vasos cerrados reducen el volumen de sangre. Al quitar el tumor los vasos se abren de golpe: si no hay volumen, <strong>la presión se desploma</strong>.',
      epidemiologia: 'Con preparación adecuada, la mortalidad de la cirugía es menor de 3 %. No hay ensayos que comparen preparar con no preparar.',
      factores_riesgo: ['Tumor grande', 'Metanefrinas muy altas', 'Presión sin control', 'Miocardiopatía', 'Sin bloqueo alfa'],
      clinica: 'Vigilar presión sentado y <strong>de pie</strong>. Mareo al levantarse y nariz tapada son esperables.',
      criterios_dx: 'Listo para operar, metas propuestas: <strong>sentado menos de 130/80</strong>, de pie sistólica de 90 o más, pulso de 60 a 70 sentado y 70 a 80 de pie. Son consenso, no evidencia sólida.',
      laboratorio: 'Glucosa, creatinina, potasio, electrocardiograma y <strong>ecocardiograma</strong>. Tras la cirugía, <strong>glucosa durante 48 horas</strong>: puede bajar.',
      dx_diferencial: 'Hipotensión tras operar: vasos abiertos, sangrado, falta de cortisol o corazón dañado.',
      tx_medico: 'Dieta con sal normal (unos 9 g de sal al día) desde el tercer día del bloqueo alfa, si el corazón lo permite. Salina 1 a 2 L desde la noche anterior.',
      tx_farmacologico: '<strong>1) Doxazosina 1 a 2 mg al día, la primera al acostarse.</strong> Subir cada 2 a 3 días hasta la meta; máximo 16 mg. 2) Si falta control: amlodipino. <strong>3) Betabloqueador solo después de varios días de bloqueo alfa</strong>, si hay taquicardia. Nunca antes.',
      criterios_uci: 'Todo paciente operado de feocromocitoma: vigilancia estrecha de presión, ritmo y glucosa.',
      criterios_tips: 'Regla: <strong>alfa antes que beta</strong>. El betabloqueador solo quita el freno que dilata los vasos y la presión sube más. Labetalol y carvedilol no sustituyen al bloqueo alfa.',
      criterios_trasplante: 'Cirugía por laparoscopia hasta 6 cm; abierta si es mayor o invade.',
      pronostico: 'Bueno si se prepara y se opera en un centro con experiencia.',
      algoritmo: ['Doxazosina al acostarse', 'Subir cada 2 a 3 días', 'Sal y líquidos', 'Betabloqueador al final', 'Cirugía a los 7 a 14 días', 'Vigilar presión y glucosa']
    },
    {
      nombre: 'Crisis por feocromocitoma', color: '#8c2e2e',
      definicion: 'Descarga masiva de catecolaminas: hipertensión extrema, o choque con falla de varios órganos.',
      fisiopatologia: 'La presión sube, el corazón se aturde y el volumen es bajo. Por eso puede pasar de crisis hipertensiva a <strong>choque</strong> en horas.',
      epidemiologia: 'Ocurre en 3 a 11 % y mata a cerca de 15 %.',
      factores_riesgo: ['Betabloqueador solo', 'Metoclopramida', 'Glucagón', 'Corticoide en dosis alta', 'Anestesia o cirugía', 'Punción del tumor', 'Embarazo'],
      clinica: 'Cefalea, sudor, palidez, palpitaciones, dolor torácico. Presión que <strong>sube y baja de forma brusca</strong>. Edema pulmonar o miocardiopatía de estrés.',
      criterios_dx: 'Diagnóstico clínico: crisis hipertensiva con síntomas de catecolaminas, sobre todo si hay una masa o empezó tras un fármaco desencadenante. <strong>No esperar las metanefrinas para tratar.</strong>',
      laboratorio: 'Troponina, lactato, creatinina, glucosa y electrocardiograma. Metanefrinas: tomarlas, pero en el paciente grave hay muchos falsos positivos; repetir después.',
      dx_diferencial: 'Cocaína o anfetaminas, suspensión de clonidina, síndrome serotoninérgico, tormenta tiroidea, infarto, disección aórtica.',
      tx_medico: 'Terapia intensiva y línea arterial. Quitar el desencadenante. Reponer volumen si está bajo. Si fallan varios órganos, soporte extracorpóreo donde se tenga.',
      tx_farmacologico: '<strong>Fentolamina intravenosa</strong>, en bolo y luego infusión. Si no hay: nicardipino, nitroprusiato o nitroglicerina en infusión, con o sin sulfato de magnesio. Meta: diastólica de 110 o menos, y cerca de 160/100 en 2 a 6 horas. <strong>Labetalol: hay desacuerdo.</strong> La guía europea de hipertensión lo acepta; la japonesa y las revisiones quirúrgicas lo evitan porque bloquea más beta que alfa.',
      criterios_uci: 'Siempre.',
      criterios_tips: 'Presión que <strong>empeora con un betabloqueador</strong> o con metoclopramida: detente y piensa en feocromocitoma.',
      criterios_trasplante: 'Pasada la crisis, doxazosina por boca. La cirugía casi siempre se hace después de estabilizar.',
      pronostico: 'Grave. Mejora con reconocimiento temprano.',
      algoritmo: ['Quitar el desencadenante', 'Terapia intensiva', 'Fentolamina o nicardipino', 'Sin betabloqueador solo', 'Volumen', 'Doxazosina y cirugía después']
    },
    {
      nombre: 'Carcinoma suprarrenal', color: '#5b2e4a',
      definicion: 'Cáncer de la corteza suprarrenal. Raro y agresivo. La primera cirugía es la que define el resultado.',
      fisiopatologia: 'Produce hormonas de forma desordenada: cortisol, andrógenos o precursores que no hacen nada, pero delatan al tumor.',
      epidemiologia: '0.5 a 2 casos por millón al año. En 50 a 60 % hay exceso hormonal evidente.',
      factores_riesgo: ['Masa de 4 cm o más con más de 20 UH', 'Crecimiento en meses', 'Menor de 40 años', 'Cushing con virilización', 'Síndrome de Li-Fraumeni'],
      clinica: '<strong>Cushing de avance rápido con vello, acné y voz grave.</strong> Dolor o masa en el costado en 30 a 40 %.',
      criterios_dx: 'Sospecha por imagen y hormonas; se confirma en la <strong>pieza completa</strong> (Weiss, Ki-67 y márgenes), no con aguja. Etapa I: 5 cm o menos. II: más de 5. III: invade tejido vecino o ganglios. IV: metástasis a distancia.',
      laboratorio: 'Dexametasona, DHEA-S, androstenediona, 17-hidroxiprogesterona, testosterona en mujeres, estradiol en hombres y metanefrinas. <strong>Tomografía de tórax</strong> antes de operar.',
      dx_diferencial: 'Metástasis, feocromocitoma, sarcoma, adenoma grande pobre en grasa.',
      tx_medico: '<strong>Cirugía completa por un equipo con experiencia</strong>, sin romper la cápsula. Abierta si invade; por laparoscopia solo hasta 6 cm y sin invasión. Prevenir trombosis: el riesgo es alto.',
      tx_farmacologico: '<strong>Mitotano</strong> después de operar si el riesgo de recaída es alto: etapa III, márgenes con tumor o Ki-67 mayor de 10 %. Enfermedad avanzada: mitotano con etopósido, doxorrubicina y cisplatino. Con mitotano hace falta <strong>hidrocortisona, al menos al doble de lo habitual</strong>.',
      criterios_uci: 'Cushing grave con potasio bajo, infección o trombosis: bajar el cortisol rápido, por ejemplo con metirapona.',
      criterios_tips: 'Virilización en meses en una mujer adulta no es ovario poliquístico hasta <strong>ver las suprarrenales</strong>.',
      criterios_trasplante: 'Mitotano en sangre: meta mayor de 14 mg/L; arriba de 20 aumenta la toxicidad neurológica. Imagen y hormonas periódicas en un centro de referencia.',
      pronostico: 'Lo definen la etapa, la resección completa y el Ki-67.',
      algoritmo: ['Masa sospechosa', 'Hormonas y metanefrinas', 'Tomografía de tórax', 'Sin biopsia', 'Cirugía completa', '¿Riesgo alto? Mitotano']
    },
    {
      nombre: 'Metástasis suprarrenal', color: '#4a5a6b',
      definicion: 'Tumor de otro órgano que llegó a la suprarrenal. Es la causa a descartar cuando hay un cáncer conocido.',
      fisiopatologia: 'No produce hormonas suprarrenales. Si hay exceso hormonal, la masa nació en la glándula.',
      epidemiologia: 'Pulmón es el origen más común; siguen riñón, melanoma, sarcoma y colon. Con cáncer previo, <strong>hasta 70 a 75 %</strong> de las masas indeterminadas son malignas.',
      factores_riesgo: ['Cáncer de pulmón', 'Cáncer de riñón', 'Melanoma', 'Cáncer activo', 'Masas en ambos lados'],
      clinica: 'Casi siempre silenciosa. Fatiga, náusea, presión baja y sodio bajo en alguien con masas en ambos lados: buscar <strong>insuficiencia suprarrenal</strong>.',
      criterios_dx: 'Homogénea de 10 UH o menos: <strong>benigna también en quien tiene cáncer</strong>. Captación intensa en PET sugiere metástasis. Algunas de riñón o de linfoma de bajo grado no captan.',
      laboratorio: '<strong>Metanefrinas aunque «sea obvio» que es metástasis</strong>: ni la tomografía ni el PET la separan de un feocromocitoma. Si son grandes y en ambos lados: cortisol y ACTH de la mañana.',
      dx_diferencial: 'Adenoma (común en mayores), feocromocitoma, linfoma, hemorragia.',
      tx_medico: 'Preguntar primero: <strong>¿saberlo cambia el tratamiento?</strong> Si hay muchas metástasis, quizá no. Si es la única, valorar extirparla en equipo; el beneficio se conoce por estudios retrospectivos.',
      tx_farmacologico: 'El del tumor de origen. Si hay insuficiencia suprarrenal: hidrocortisona. <strong>En crisis, 100 mg intravenosos o intramusculares de inmediato.</strong>',
      criterios_uci: 'Choque o sodio bajo con vómito en quien tiene metástasis en ambos lados.',
      criterios_tips: 'La fatiga del paciente con cáncer no siempre es «por el cáncer». Con masas en ambos lados, cerca de <strong>12 %</strong> tiene insuficiencia suprarrenal, y se trata.',
      criterios_trasplante: 'Vigilar con las mismas imágenes del tumor de origen.',
      pronostico: 'El del cáncer de origen. Mejor si apareció tarde y es la única lesión.',
      algoritmo: ['¿10 UH o menos? Benigna', 'Metanefrinas', 'PET', '¿Cambia el tratamiento?', 'Cirugía o biopsia', '¿Ambos lados? Cortisol']
    },
    {
      nombre: 'Masas en ambas suprarrenales', color: '#5b7a4a',
      definicion: 'Cada masa se estudia por separado: pueden ser dos cosas distintas en la misma persona.',
      fisiopatologia: 'Hiperplasia con nódulos, dos adenomas, o una enfermedad que llega a los dos lados, como metástasis, linfoma, infección o hemorragia.',
      epidemiologia: 'Lo más común es enfermedad benigna de la corteza.',
      factores_riesgo: ['Hiperplasia suprarrenal congénita', 'Variantes ARMC5', 'Cáncer conocido', 'Tuberculosis o histoplasmosis', 'Anticoagulación', 'Síndrome hereditario'],
      clinica: 'Buscar los dos extremos: signos de <strong>exceso</strong> y signos de <strong>falta</strong> (fatiga, piel oscura, presión baja, sodio bajo).',
      criterios_dx: 'Cuatro patrones: <strong>hiperplasia</strong>, <strong>dos adenomas</strong>, <strong>dos masas parecidas que no son adenomas</strong> y <strong>dos masas diferentes</strong>. Los dos primeros miden 10 UH o menos.',
      laboratorio: 'Los mismos estudios que en una masa única. Además <strong>17-hidroxiprogesterona</strong> en la hiperplasia, y <strong>cortisol con ACTH</strong> si son masas grandes, infiltrantes o hemorragia.',
      dx_diferencial: 'Tuberculosis e histoplasmosis en México: glándulas grandes, a veces con calcio, e insuficiencia suprarrenal.',
      tx_medico: 'Con secreción leve de cortisol, individualizar; a veces se retira solo el lado dominante. <strong>No quitar las dos glándulas si no hay Cushing manifiesto.</strong>',
      tx_farmacologico: 'Si falta cortisol: hidrocortisona, y fludrocortisona cuando también falta aldosterona. Si son feocromocitomas: bloqueo alfa.',
      criterios_uci: 'Hipotensión que no responde a líquidos con ambas glándulas crecidas: <strong>hidrocortisona ya</strong>.',
      criterios_tips: 'Dos glándulas grandes y sodio bajo son <strong>insuficiencia suprarrenal</strong> hasta demostrar lo contrario.',
      criterios_trasplante: 'Estudio genético si son feocromocitomas, o si hay varios nódulos con exceso de cortisol (ARMC5).',
      pronostico: 'Bueno en la enfermedad benigna. En la infiltrativa depende de la causa y de reponer cortisol a tiempo.',
      algoritmo: ['Estudiar cada masa', 'Densidad', 'Dexametasona', '¿Hiperplasia? 17-OHP', '¿Infiltrantes? Cortisol y ACTH', 'Equipo']
    },
    {
      nombre: 'Hemorragia suprarrenal', color: '#a03a3a',
      definicion: 'Sangrado dentro de la glándula. Si destruye más de 90 % de ambas cortezas, causa <strong>insuficiencia suprarrenal aguda</strong>.',
      fisiopatologia: 'Entran tres arterias y sale una sola vena. Si la vena se trombosa o se cierra por estrés, la sangre no tiene salida.',
      epidemiologia: 'Rara. La mayoría es por trauma y de un lado. La de ambos lados es cerca de 10 %; en crisis, la mortalidad es de 15 %.',
      factores_riesgo: ['Cirugía reciente, sobre todo ortopédica', 'Heparina, con o sin trombocitopenia por heparina', 'Síndrome antifosfolípido', 'Sepsis', 'Tumor previo en la glándula'],
      clinica: 'Dolor abdominal o en el costado, fiebre, náusea y <strong>presión baja en la primera o segunda semana tras una cirugía</strong> o al iniciar anticoagulante.',
      criterios_dx: 'Tomografía <strong>sin contraste</strong>: glándulas que crecieron de forma aguda, con sangre en su interior. Pista: caen la hemoglobina, el sodio y la presión sin otra explicación.',
      laboratorio: 'Cortisol, ACTH, aldosterona, renina, sodio, potasio, glucosa y hemoglobina. <strong>Plaquetas</strong> por trombocitopenia por heparina, y anticuerpos antifosfolípidos si no hay causa clara.',
      dx_diferencial: 'Sepsis abdominal, tromboembolia, infarto intestinal. Una masa que sangra puede ser metástasis, feocromocitoma o carcinoma.',
      tx_medico: 'Conservador casi siempre. Tratar la causa. Operar si sangra sin control o si hay un tumor sospechoso.',
      tx_farmacologico: '<strong>Hidrocortisona 100 mg en cuanto se saca la sangre, sin esperar resultados</strong>, y 200 mg en 24 horas. Con trombocitopenia por heparina: suspender toda heparina y cambiar de anticoagulante.',
      criterios_uci: 'Hipotensión con hemorragia en ambos lados.',
      criterios_tips: 'Paciente de cadera, día 9, con heparina: dolor abdominal, fiebre y presión baja. Antes de aceptar «sepsis sin foco», <strong>mira las suprarrenales</strong>.',
      criterios_trasplante: 'Repetir la imagen al reabsorberse: puede esconder un tumor. Reevaluar el cortisol: la función <strong>puede volver, incluso años después</strong>.',
      pronostico: 'Bueno si se repone el cortisol a tiempo.',
      algoritmo: ['Presión, sodio y hemoglobina bajos', 'Sangre para cortisol y ACTH', 'Hidrocortisona 100 mg', 'Tomografía sin contraste', 'Plaquetas y antifosfolípidos', 'Repetir imagen']
    },
    {
      nombre: 'Menores de 40 años y embarazo', color: '#a5566f',
      definicion: 'Aquí la masa suprarrenal es rara y por eso preocupa más. El estudio es <strong>urgente</strong>, no de rutina.',
      fisiopatologia: 'El adenoma es un tumor de la edad. En un joven, la misma imagen tiene más probabilidad de ser cáncer, feocromocitoma o enfermedad hereditaria.',
      epidemiologia: 'En la población general, 0.2 % entre los 18 y 25 años. Un feocromocitoma sin diagnóstico en el embarazo tiene mortalidad materna alta; <strong>diagnosticado antes del parto, menor de 1 %</strong>.',
      factores_riesgo: ['Familia con feocromocitoma', 'Neurofibromatosis', 'Hipertensión antes de la semana 20', 'Virilización'],
      clinica: 'En el embarazo se confunde con preeclampsia. La pista son <strong>las crisis: sudor, palpitaciones y cefalea</strong>, o hipertensión antes de la semana 20.',
      criterios_dx: 'Mismos cortes de densidad. En embarazo y adolescentes, <strong>resonancia</strong> en lugar de tomografía. Masa indeterminada: se sugiere extirparla, sin meses de vigilancia.',
      laboratorio: '<strong>Metanefrinas con umbral bajo</strong> en la embarazada con hipertensión atípica: se interpretan como fuera del embarazo, aunque no hay rangos propios. La dexametasona y el cortisol son difíciles de leer en el embarazo.',
      dx_diferencial: 'Preeclampsia, hipertensión crónica, tirotoxicosis, ansiedad.',
      tx_medico: 'Cirugía antes de la semana 24 si se detecta temprano; en el tercer trimestre, por lo general después del parto. Decidir caso por caso, con obstetricia y anestesia.',
      tx_farmacologico: 'Bloqueo alfa <strong>al menos 2 semanas</strong>: doxazosina o fenoxibenzamina. La segunda puede deprimir la respiración y bajar la presión del recién nacido.',
      criterios_uci: 'Crisis hipertensiva, edema pulmonar o convulsión.',
      criterios_tips: 'En la preeclampsia grave que no se comporta como tal, <strong>evita metoclopramida</strong> hasta pensar en feocromocitoma. Es un antiemético habitual y puede disparar la crisis.',
      criterios_trasplante: 'Estudio genético. Cesárea si el tumor es grande; el parto vaginal es posible con buen bloqueo.',
      pronostico: 'Cambia por completo si se diagnostica antes del parto.',
      algoritmo: ['Estudio urgente', 'Resonancia si embarazo', 'Metanefrinas', 'Bloqueo alfa 2 semanas', 'Equipo y momento de cirugía', 'Genética']
    },
    {
      nombre: 'Seguimiento: cuándo parar', color: '#3f6b52',
      definicion: 'La mayoría se da de alta. Vigilar «por si acaso» suma radiación, costo y ansiedad.',
      fisiopatologia: 'Los benignos crecen lento o nada. Los malignos crecen en meses.',
      epidemiologia: 'De los que no producen hormonas: Cushing 0 a 0.6 %, aldosteronismo 0 a 1.6 %, feocromocitoma 0 a 2.1 %.',
      factores_riesgo: ['Masa indeterminada no operada', 'Secreción leve de cortisol', 'Edad muy joven', 'Cáncer previo'],
      clinica: 'Volver si aparecen moretones, debilidad, vello, crisis de palpitaciones, o si la presión o la glucosa se descontrolan.',
      criterios_dx: '<strong>Creció de verdad: más de 20 % del diámetro mayor y al menos 5 mm.</strong> Se necesitan las dos. De 20 a 23 mm son 15 % y 3 mm: no cumple.',
      laboratorio: 'Hormonas normales al inicio: <strong>no repetirlas</strong>, salvo cambios clínicos. Secreción leve de cortisol: glucosa, lípidos y presión cada año.',
      dx_diferencial: 'Crecimiento falso por comparar estudios distintos o medir en otro plano: revisar las imágenes juntas.',
      tx_medico: 'Benigna: <strong>alta</strong>. Indeterminada sin cirugía: una tomografía sin contraste en 6 a 12 meses. Sin cambios: alta. Creció menos del límite: otra en 6 a 12 meses.',
      tx_farmacologico: 'Ninguno para evitar el crecimiento. No suspender nada por el hallazgo.',
      criterios_uci: 'No aplica en la masa benigna. Tras cirugía por exceso de cortisol: signos de insuficiencia suprarrenal.',
      criterios_tips: 'Escribe la conclusión en el expediente: <strong>«adenoma benigno que no produce hormonas; no requiere más estudios»</strong>. Evita que cada tomografía futura empiece de cero.',
      criterios_trasplante: 'En personas muy jóvenes puede pedirse una imagen a los 12 meses, aunque parezca benigna.',
      pronostico: 'Excelente.',
      algoritmo: ['¿Benigna y sin hormonas? Alta', '¿Indeterminada? 6 a 12 meses', '¿Más de 20 % y 5 mm?', 'Sí: cirugía', 'No creció: alta', 'Cortisol leve: cada año']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Errores repetidos: puncionar sin metanefrinas, repetir tomografías de una masa claramente benigna, dar un betabloqueador antes del bloqueo alfa y olvidar la hidrocortisona después de operar un tumor que producía cortisol.',
    parametros: [
      'Reporte con tres datos: tamaño, densidad sin contraste y aspecto',
      'Presión sentado y de pie durante el bloqueo alfa',
      'Metanefrinas revisadas antes de punción, anestesia o cirugía',
      'Tras operar un feocromocitoma: presión y glucosa por 48 horas',
      'Tras operar un tumor con cortisol: presión, sodio, glucosa y dosis de hidrocortisona',
      'Glándulas grandes en ambos lados: cortisol y ACTH'
    ],
    criterios_uci_general: 'Crisis por feocromocitoma, crisis suprarrenal, hemorragia en ambos lados con hipotensión y posoperatorio de feocromocitoma.',
    criterios_tips_general: 'Endocrinología si hay exceso hormonal. Equipo completo si la masa no es claramente benigna. Genética en todo feocromocitoma.',
    criterios_trasplante_general: 'Al alta: qué es la masa, si produce hormonas, si necesita otro estudio y en qué fecha. «Correlacionar clínicamente» no es un plan.',
    prevencion: '<strong>Nada de aguja sin metanefrinas.</strong> <strong>Alfa antes que beta.</strong> <strong>Hidrocortisona al operar un tumor con cortisol.</strong> <strong>Dar de alta lo benigno</strong>, por escrito.'
  }
};

export const compCites = {
  'Incidentaloma: las dos preguntas': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Masa indeterminada en la tomografía': { epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1, 10], criterios_trasplante: [1], pronostico: [1] },
  'Biopsia: casi nunca y nunca primero': { fisiopatologia: [1, 5, 8], epidemiologia: [1], criterios_dx: [1], laboratorio: [1, 8], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [2], criterios_trasplante: [1], pronostico: [1] },
  '¿Produce hormonas? Qué pedir': { epidemiologia: [1], clinica: [1], criterios_dx: [1, 3], laboratorio: [1, 2, 3], dx_diferencial: [6], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Secreción autónoma leve de cortisol': { definicion: [1], epidemiologia: [1, 7], factores_riesgo: [6], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 7], criterios_tips: [1, 6], criterios_trasplante: [1] },
  'Feocromocitoma: sospecharlo y confirmarlo': { fisiopatologia: [2], epidemiologia: [2], clinica: [2, 5], criterios_dx: [2, 3], laboratorio: [2, 3], tx_medico: [2, 5], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2, 5] },
  'Feocromocitoma: preparar la cirugía': { fisiopatologia: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2, 13], tx_medico: [2], tx_farmacologico: [2, 13], criterios_uci: [2], criterios_tips: [2, 13], criterios_trasplante: [2] },
  'Crisis por feocromocitoma': { fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 3], clinica: [2], criterios_dx: [2, 12], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2, 12, 13], criterios_trasplante: [2] },
  'Carcinoma suprarrenal': { fisiopatologia: [1, 5], epidemiologia: [5, 10], factores_riesgo: [1], clinica: [1, 5], criterios_dx: [1, 5], laboratorio: [1, 5], tx_medico: [1, 5], tx_farmacologico: [5], criterios_uci: [5], criterios_trasplante: [5], pronostico: [5] },
  'Metástasis suprarrenal': { fisiopatologia: [8], epidemiologia: [1, 8], factores_riesgo: [8], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 8], tx_farmacologico: [5], criterios_tips: [1], criterios_trasplante: [1], pronostico: [8] },
  'Masas en ambas suprarrenales': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [2, 9], criterios_trasplante: [1] },
  'Hemorragia suprarrenal': { definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_trasplante: [9] },
  'Menores de 40 años y embarazo': { fisiopatologia: [1], epidemiologia: [1, 4], clinica: [4], criterios_dx: [1], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], criterios_tips: [2], criterios_trasplante: [4], pronostico: [4] },
  'Seguimiento: cuándo parar': { fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_trasplante: [1] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Cefalea, sudor y palpitaciones en crisis', p: 'Feocromocitoma', desc: 'Metanefrinas antes que nada.' },
  { s: 'La presión empeoró con un betabloqueador', p: 'Feocromocitoma', desc: 'Suspender y usar bloqueo alfa.' },
  { s: 'Crisis hipertensiva tras metoclopramida', p: 'Feocromocitoma', desc: 'También con glucagón o corticoide en dosis alta.' },
  { s: 'Vello, acné y voz grave en pocos meses', p: 'Carcinoma suprarrenal', desc: 'Andrógenos y tomografía.' },
  { s: 'Ginecomastia reciente con masa suprarrenal', p: 'Tumor que produce estrógenos', desc: 'Medir estradiol. Sospechar carcinoma.' },
  { s: 'Hipertensión con potasio bajo', p: 'Aldosteronismo primario', desc: 'Cociente aldosterona/renina.' },
  { s: 'Día 9 de cadera, dolor abdominal y presión baja', p: 'Hemorragia suprarrenal', desc: 'Hidrocortisona y tomografía sin contraste.' },
  { s: 'Cáncer de pulmón, fatiga y sodio bajo', p: 'Metástasis en ambos lados', desc: 'Cortisol y ACTH de la mañana.' }
];

export const escalaRefs = {
  'Masa suprarrenal: ¿qué hago con esta imagen? (calculadora disponible)': [1],
  '¿Qué hormonas pido y cómo las leo? (calculadora disponible)': [1],
  '¿Creció de verdad? (calculadora disponible)': [1]
};
export const escalaCalc = {
  'Masa suprarrenal: ¿qué hago con esta imagen? (calculadora disponible)': 'masaSuprarrenal',
  '¿Qué hormonas pido y cómo las leo? (calculadora disponible)': 'hormonasIncidentaloma',
  '¿Creció de verdad? (calculadora disponible)': 'crecimientoMasa'
};

export const compGroups = [
  { title: 'Primeras preguntas', items: ['Incidentaloma: las dos preguntas', 'Masa indeterminada en la tomografía', 'Biopsia: casi nunca y nunca primero', '¿Produce hormonas? Qué pedir'] },
  { title: 'Tumores que producen hormonas', items: ['Secreción autónoma leve de cortisol', 'Feocromocitoma: sospecharlo y confirmarlo', 'Feocromocitoma: preparar la cirugía', 'Crisis por feocromocitoma'] },
  { title: 'Cáncer', items: ['Carcinoma suprarrenal', 'Metástasis suprarrenal'] },
  { title: 'Situaciones especiales', items: ['Masas en ambas suprarrenales', 'Hemorragia suprarrenal', 'Menores de 40 años y embarazo', 'Seguimiento: cuándo parar'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Si solo hay tiempo para dos: «Incidentaloma: las dos preguntas» y «Biopsia: casi nunca y nunca primero». El aldosteronismo y el Cushing manifiesto tienen su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Busca tres datos en el reporte: tamaño, densidad sin contraste y si es homogénea. Con ellos se decide casi todo.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Ordenar el problema' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Masa suprarrenal de 1 cm o más', color: '#6b5a3d', target: 'definicion' },
  branches: [
    { title: '¿Es benigna?', sub: 'Densidad sin contraste', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: '10 UH o menos', sub: 'Homogénea: sin más imagen', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Más de 10 UH', sub: 'Metanefrinas y equipo', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: '¿Produce hormonas?', sub: 'Exploración y dexametasona', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Cortisol', sub: 'Más de 1.8 µg/dL', color: '#7a4a63', target: 'complicaciones' },
      { title: 'Catecolaminas', sub: 'Alfa antes que beta', color: '#b5472f', target: 'complicaciones' }
    ] },
    { title: '¿Situación especial?', sub: 'Cambia la prisa', color: '#5b2e4a', target: 'seguimiento', leaves: [
      { title: 'Joven, embarazo, cáncer', sub: 'Estudio urgente o dirigido', color: '#5b2e4a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1], no_invasivos: [1, 10], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const fila = (i, alto, izq1, izq2, t, l1, l2, color) => {
  const y = 8 + i * (alto + 10), m = y + alto / 2;
  return `
  <rect x="4" y="${y}" width="176" height="${alto}" rx="8" fill="${color}" opacity="0.28" stroke="${color}" stroke-width="2"/>
  <text x="92" y="${m - 6}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${izq1}</text>
  <text x="92" y="${m + 16}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${izq2}</text>
  <rect x="188" y="${y}" width="288" height="${alto}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="202" y="${m - 14}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="202" y="${m + 7}" font-size="13.5" fill="var(--ink)">${l1}</text>
  <text x="202" y="${m + 27}" font-size="13.5" fill="var(--ink)">${l2}</text>`;
};
export const figuras = {
  'camino-masa': {
    titulo: 'Qué hacer según densidad y tamaño',
    fuente: 'Guía europea de incidentaloma suprarrenal, 2023 (dibujo propio). UH: unidades Hounsfield, sin contraste.',
    html: `<svg viewBox="0 0 480 412" role="img" aria-labelledby="mas-title mas-desc">
      <title id="mas-title">Conducta según la densidad y el tamaño de la masa suprarrenal</title>
      <desc id="mas-desc">Homogénea de 10 unidades Hounsfield o menos: benigna de cualquier tamaño, sin más imagen. Homogénea de 11 a 20 y menos de 4 centímetros: riesgo bajo, otra imagen ahora o tomografía en 12 meses. De 4 centímetros o más y además heterogénea o de más de 20: riesgo alto, cirugía en equipo. Las demás: riesgo intermedio, otra imagen ahora. Con más de 10 unidades siempre se miden metanefrinas.</desc>
      ${fila(0, 80, '10 UH o menos', 'cualquier tamaño', 'Benigna', 'Si es homogénea: sin más imagen', 'Falta revisar el cortisol', VERDE)}
      ${fila(1, 80, '11 a 20 UH', 'y menos de 4 cm', 'Riesgo bajo', 'Homogénea: otra imagen ahora', 'o tomografía en 12 meses', AZUL)}
      ${fila(2, 80, 'Las demás', 'no caben en otro grupo', 'Riesgo intermedio', 'Equipo y otra imagen ahora', 'Si sigue la duda: 6 a 12 meses', AMBAR)}
      ${fila(3, 80, '4 cm o más y', '&gt; 20 UH o irregular', 'Riesgo alto', 'Equipo y cirugía sin demora', 'Antes, tomografía de tórax', ROJO)}
      <text x="240" y="392" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Más de 10 UH: metanefrinas siempre</text>
    </svg>`
  },
  'preparacion-feo': {
    titulo: 'Alfa antes que beta',
    fuente: 'Guía japonesa de feocromocitoma, 2025 (dibujo propio). Los días son aproximados.',
    html: `<svg viewBox="0 0 480 412" role="img" aria-labelledby="feo-title feo-desc">
      <title id="feo-title">Orden de la preparación para operar un feocromocitoma</title>
      <desc id="feo-desc">Día 1: doxazosina de 1 a 2 miligramos al acostarse, con aumento cada 2 a 3 días. Desde el día 3: sal normal y líquidos para recuperar volumen. Varios días después: betabloqueador solo si hay taquicardia. Entre 7 y 14 días: cirugía, con vigilancia de presión y glucosa por 48 horas.</desc>
      ${fila(0, 80, '1. Bloqueo alfa', 'día 1', 'Doxazosina 1 a 2 mg', 'La primera, al acostarse', 'Subir cada 2 a 3 días', AZUL)}
      ${fila(1, 80, '2. Volumen', 'desde el día 3', 'Sal normal y líquidos', 'Los vasos se abren y falta sangre', 'Con cuidado si falla el corazón', VERDE)}
      ${fila(2, 80, '3. Bloqueo beta', 'varios días después', 'Solo si hay taquicardia', 'Nunca antes del bloqueo alfa:', 'la presión subiría más', ROJO)}
      ${fila(3, 80, '4. Cirugía', '7 a 14 días', 'Terapia intensiva después', 'Riesgo: presión y glucosa bajas', 'Vigilar 48 horas', MORADO)}
      <text x="240" y="392" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Meta: menos de 130/80 sentado, 90 o más de pie</text>
    </svg>`
  }
};
