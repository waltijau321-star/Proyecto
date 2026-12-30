// topics/neoplasias-digestivas/content.js - neoplasias del esófago, estómago y colon-recto, con GIST, neuroendocrinos y cáncer de ano.
//
// FUENTES (base 1): 1 SEOM esófago 2021 · 2 ESMO esófago, actualización 2025 · 3 ESMO adaptada para Asia, estómago 2024 · 4 Corea, estómago 2024
//   5 Cáncer gástrico difuso hereditario 2020 · 6 MATTERHORN 2026 (solo resumen) · 7 JSCCR colon-recto 2024 · 8 SEOM recto 2025 · 9 SEOM colon 2023
//   10 WSES urgencias 2017 · 11 Dinamarca, obstrucción 2024 · 12 ASCO metastásico 2023 · 13 ESMO adaptada para Asia, metastásico 2023
//   14 FIT con síntomas 2022 · 15 Lynch 2021 · 16 Poliposis 2024 · 17 Colon-recto antes de los 50, 2023 · 18 Dumping 2020 · 19 LARS 2021
//   20 GIST 2025 · 21 Neuroendocrinos, Japón 2021 · 22 Ano, SEOM 2025 · 23 BSG hereditario 2020
//   Las NCCN del repo NO se usaron: su cláusula excluye este uso.
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Adenocarcinoma de esófago operable: [1] da por iguales quimiorradioterapia y quimioterapia; [2] prefiere FLOT tras ESOPEC. Se sigue a [2], más reciente.
//   Inmunoterapia con FLOT: [2], [3] y [4] no la incluyen; [6] mejora la supervivencia. Se dice como lo más nuevo, donde se tenga.
//   PD-L1 en estómago: nivolumab con CPS de 5 o más en [3] y [4]; pembrolizumab con CPS de 1 o más en [4].
//   PET en estómago: [3] no de rutina; [4] complemento opcional. Se sigue a [3].
//   FIT con síntomas: [14] ordena la prisa con 10 µg/g a cualquier edad; [17] pide colonoscopia directa a menores de 50 con sangrado, anemia o pérdida de peso.
//     Van las dos: con dato de alarma, un FIT negativo no cierra el caso.
//   Profundidad del pT1: [7] umbral de 1,000 µm; [8] favorable si es menor de 1 a 2 mm. Se usa 1,000 µm, y se dice que sola pesa poco.
//   TAC de vigilancia: colon cada 6 a 12 meses [9].
//   Lynch, PMS2: [15] cada 5 años se puede considerar; [23] cada 2 años en todos los genes. Se dicen las dos.
//
// HUECOS: [6] solo se leyó en resumen. Los datos de síntomas del cáncer gástrico y de esófago no vienen en sus guías: van sin cita.
// NO SE DUPLICA: tamizaje y vigilancia de pólipos («Tamizaje oncológico»), Barrett («ERGE»), MALT y metaplasia («Enfermedad ácido-péptica»),
//   disfagia y stent («Disfagia»), sangrado («Hemorragia digestiva»), toxicidad y síntomas (temas de Oncología), NEM1.

export const meta = { id: 'neoplasias-digestivas', titulo: 'Neoplasias del esófago, estómago y colon-recto', accent: '#7a4a2b' };

export const definicionText = `<p style="margin:0 0 14px;">Son los cánceres del tubo digestivo. Casi todos son <strong>adenocarcinomas</strong>. En el esófago también hay carcinoma escamoso.</p>
<p style="margin:0 0 14px;">El trabajo del internista tiene tres partes: <strong>sospechar a tiempo, confirmar con biopsia y estadificar bien</strong>. El estadio y unas pocas pruebas del tumor deciden casi todo lo demás.</p>
<p style="margin:0 0 14px;">Tres ideas que ordenan el tema. <strong>Superficial</strong>: se puede quitar por endoscopia. <strong>Local, pero profundo o con ganglios</strong>: cirugía más quimioterapia o radioterapia. <strong>Con metástasis</strong>: tratamiento según los biomarcadores, y en el colon-recto a veces todavía se puede curar.</p>
<p style="margin:0;">Tres errores frecuentes: dar hierro sin buscar la causa de la anemia, atribuir el sangrado a hemorroides sin mirar, y no pedir la prueba de reparación del ADN (MMR).</p>`;
export const definicionCite = [1, 3, 9];

export const bibliografia = [
  'Fernández-Montes A, Alcaide J, Alsina M, Custodio AB, Franco LF, Gallego Plazas J, et al. SEOM-GEMCAD-TTD Clinical Guideline for the diagnosis and treatment of esophageal cancer (2021). Clin Transl Oncol. 2022;24:658-669. doi:10.1007/s12094-022-02801-2',
  'Obermannová RL, Leong T; ESMO Guidelines Committee. ESMO Clinical Practice Guideline interim update on the treatment of locally advanced oesophageal and oesophagogastric junction adenocarcinoma and metastatic squamous-cell carcinoma. ESMO Open. 2025;10:104134. doi:10.1016/j.esmoop.2025.104134',
  'Shitara K, Fleitas T, Kawakami H, Curigliano G, Narita Y, Wang F, et al. Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with gastric cancer. ESMO Open. 2024;9:102226. doi:10.1016/j.esmoop.2023.102226',
  'Kim IH, Kang SJ, Choi W, Seo AN, Eom BW, Kang B, et al. Korean Practice Guidelines for Gastric Cancer 2024: An Evidence-based, Multidisciplinary Approach (Update of 2022 Guideline). J Gastric Cancer. 2025;25:5-114. doi:10.5230/jgc.2025.25.e11',
  'Blair VR, McLeod M, Carneiro F, Coit DG, D\'Addario JL, van Dieren JM, et al. Hereditary diffuse gastric cancer: updated clinical practice guidelines. Lancet Oncol. 2020;21:e386-e397. doi:10.1016/S1470-2045(20)30219-9',
  'Janjigian YY, Al-Batran SE, Wainberg ZA, Muro K, Molena D, Van Cutsem E, et al. Perioperative durvalumab plus fluorouracil, leucovorin, oxaliplatin, and docetaxel for resectable gastric and gastro-oesophageal junction adenocarcinoma (MATTERHORN): final results of overall survival and event-free survival by pathological response in a global, randomised, double-blind, placebo-controlled, multicentre, phase 3 trial. Lancet. 2026;408:1114-1128. doi:10.1016/S0140-6736(26)01254-7',
  'Kinugasa Y, Uehara K, Yamaguchi K, Saito Y, Murofushi K, Sugai T, et al. Japanese Society for Cancer of the Colon and Rectum (JSCCR) guidelines 2024 for the treatment of colorectal cancer. Int J Clin Oncol. 2025;30:2410-2463. doi:10.1007/s10147-025-02899-8',
  'Aguilera MJS, Gaspá FL, González-Flores E, Mirón MLL, Mozo JLM, Del Carmen Riesco Martínez M, et al. SEOM-GEMCAD-TTD clinical guidelines for localized rectal cancer (2025). Clin Transl Oncol. 2026;28:451-462. doi:10.1007/s12094-025-04140-4',
  'Pericay C, Montagut C, Reina JJ, Melian M, Alcaide J, Tarazona N, et al. SEOM-GEMCAD-TTD clinical guidelines for the adjuvant treatment of colon cancer (2023). Clin Transl Oncol. 2024;26:2812-2825. doi:10.1007/s12094-024-03559-5',
  'Pisano M, Zorcolo L, Merli C, Cimbanassi S, Poiasina E, Ceresoli M, et al. 2017 WSES guidelines on colon and rectal cancer emergencies: obstruction and perforation. World J Emerg Surg. 2018;13:36. doi:10.1186/s13017-018-0192-3',
  'Mikalonis M, Avlund TH, Løve US. Danish guidelines for treating acute colonic obstruction caused by colorectal cancer: a review. Front Surg. 2024;11:1400814. doi:10.3389/fsurg.2024.1400814',
  'Morris VK, Kennedy EB, Baxter NN, Benson AB, Cercek A, Cho M, et al. Treatment of Metastatic Colorectal Cancer: ASCO Guideline. J Clin Oncol. 2023;41:678-700. doi:10.1200/JCO.22.01690',
  'Yoshino T, Cervantes A, Bando H, Martinelli E, Oki E, Xu RH, et al. Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with metastatic colorectal cancer. ESMO Open. 2023;8:101558. doi:10.1016/j.esmoop.2023.101558',
  'Monahan KJ, Davies MM, Abulafi M, Banerjea A, Nicholson BD, Arasaradnam R, et al. Faecal immunochemical testing (FIT) in patients with signs or symptoms of suspected colorectal cancer (CRC): a joint guideline from the ACPGBI and the BSG. Gut. 2022;71:1939-1962. doi:10.1136/gutjnl-2022-327985',
  'Seppälä TT, Latchford A, Negoi I, Sampaio Soares A, Jimenez-Rodriguez R, Sánchez-Guillén L, et al. European guidelines from the EHTG and ESCP for Lynch syndrome: an updated third edition of the Mallorca guidelines based on gene and gender. Br J Surg. 2021;108:484-498. doi:10.1002/bjs.11902',
  'Zaffaroni G, Mannucci A, Koskenvuo L, de Lacy B, Maffioli A, Bisseling T, et al. Updated European guidelines for clinical management of familial adenomatous polyposis (FAP), MUTYH-associated polyposis (MAP), gastric adenocarcinoma, proximal polyposis of the stomach (GAPPS) and other rare adenomatous polyposis syndromes: a joint EHTG-ESCP revision. Br J Surg. 2024;111:znae070. doi:10.1093/bjs/znae070',
  'Cavestro GM, Mannucci A, Balaguer F, Hampel H, Kupfer SS, Repici A, et al. Delphi Initiative for Early-Onset Colorectal Cancer (DIRECt) International Management Guidelines. Clin Gastroenterol Hepatol. 2023;21:581-603.e33. doi:10.1016/j.cgh.2022.12.006',
  'Scarpellini E, Arts J, Karamanolis G, Laurenius A, Siquini W, Suzuki H, et al. International consensus on the diagnosis and management of dumping syndrome. Nat Rev Endocrinol. 2020;16:448-466. doi:10.1038/s41574-020-0357-5',
  'Christensen P, Im Baeten C, Espín-Basany E, Martellucci J, Nugent KP, Zerbib F, et al. Management guidelines for low anterior resection syndrome: the MANUEL project. Colorectal Dis. 2021;23:461-475. doi:10.1111/codi.15517',
  'Judson I, Jones RL, Wong NACS, Dileo P, Bulusu R, Smith M, et al. Gastrointestinal stromal tumour (GIST): British Sarcoma Group clinical practice guidelines. Br J Cancer. 2025;132:1-10. doi:10.1038/s41416-024-02672-0',
  'Ito T, Masui T, Komoto I, Doi R, Osamura RY, Sakurai A, et al. JNETS clinical practice guidelines for gastroenteropancreatic neuroendocrine neoplasms: diagnosis, treatment, and follow-up: a synopsis. J Gastroenterol. 2021;56:1033-1044. doi:10.1007/s00535-021-01827-7',
  'Morales MG, Montes AF, Fernández-Plana J, Cañete IG, Raga MG, Jiménez-Castro J, et al. SEOM-GEMCAD-TTD clinical guidelines for anal cancer (2025). Clin Transl Oncol. 2026;28:1138-1150. doi:10.1007/s12094-025-04163-x',
  'Monahan KJ, Bradshaw N, Dolwani S, Desouza B, Dunlop MG, East JE, et al. Guidelines for the management of hereditary colorectal cancer from the British Society of Gastroenterology (BSG)/Association of Coloproctology of Great Britain and Ireland (ACPGBI)/United Kingdom Cancer Genetics Group (UKCGG). Gut. 2020;69:411-444. doi:10.1136/gutjnl-2019-319915'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sospecha alta: esófago o estómago',
      tituloB: 'Sospecha baja: colon, recto o ano',
      compensada: '<strong>Disfagia que avanza de sólidos a líquidos</strong>, pérdida de peso, vómito repetido, saciedad temprana, anemia o sangrado digestivo alto. Se pide endoscopia con biopsia. Un inhibidor de la bomba no sustituye la endoscopia.',
      descompensada: '<strong>Sangre en las heces, anemia ferropénica, pérdida de peso</strong> o cambio del ritmo intestinal. Tacto rectal en todos. Se pide colonoscopia completa. Entre 20 y 25 % no tiene síntomas al diagnóstico.'
    },
    laboratorio: [
      { prueba: 'Biometría y ferritina', utilidad: 'La anemia ferropénica es el hallazgo más común del cáncer colorrectal. Normales: no descartan cáncer.' },
      { prueba: 'Antígeno carcinoembrionario (ACE)', utilidad: 'No diagnostica. Se mide antes de operar y sirve para vigilar después.' },
      { prueba: 'Sangre oculta inmunoquímica (FIT) con síntomas', utilidad: '10 µg/g o más: estudio urgente del colon. Menos de 10: riesgo bajo, no cero.' },
      { prueba: 'MMR o inestabilidad de microsatélites (MSI), en la biopsia', utilidad: 'A todo cáncer colorrectal. Detecta Lynch y cambia el tratamiento. También en estómago avanzado.' },
      { prueba: 'DPD (gen DPYD)', utilidad: 'Antes de fluorouracilo o capecitabina: la deficiencia causa toxicidad grave.' }
    ],
    no_invasivos: [
      { metodo: 'Endoscopia alta con biopsia', interpretacion: 'Confirma el cáncer de esófago y de estómago.', cutoff: 'Estómago: de 5 a 8 biopsias' },
      { metodo: 'Colonoscopia completa con biopsia', interpretacion: 'Ve el tumor y busca otro. Si el tumor no deja pasar, completar con colonoscopia por TAC o repetirla tras la cirugía.', cutoff: 'Tras operar un tumor obstructivo: a los 3 a 6 meses' },
      { metodo: 'Ultrasonido endoscópico', interpretacion: 'Mide la profundidad en esófago y en recto temprano. Guía la biopsia de lesiones bajo la mucosa.', cutoff: 'GIST: biopsiar si mide más de 2 cm' }
    ],
    imagen: [
      { modalidad: 'TAC de tórax, abdomen y pelvis con contraste', hallazgos: 'El primer estudio para estadificar todos. Busca metástasis en hígado, pulmón, peritoneo y ganglios.' },
      { modalidad: 'Resonancia de pelvis', hallazgos: 'Indispensable en el recto: profundidad, ganglios, distancia a la fascia y venas invadidas. También en el ano.' },
      { modalidad: 'PET-TC', hallazgos: 'En esófago encuentra metástasis ocultas en 10 a 20 %. No es de rutina en estómago ni en colon.' },
      { modalidad: 'Laparoscopia con lavado', hallazgos: 'Busca metástasis del peritoneo que la TAC no ve. En estómago, antes de la quimioterapia perioperatoria; en esófago distal, si es T3 o T4.' },
      { modalidad: 'Resonancia de hígado', hallazgos: 'Si hay una lesión dudosa o si se piensa resecar metástasis. Ve mejor que la TAC las menores de 10 mm.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas, en este orden. <strong>¿Hay metástasis?</strong> <strong>¿Es superficial?</strong> Si lo es, quizá baste la endoscopia. <strong>¿Está obstruido, perforado o sangrando?</strong> Eso va primero. <strong>¿Qué dicen los biomarcadores?</strong> MMR en todos; HER2, PD-L1 y claudina en estómago; RAS y BRAF en colon-recto con metástasis.',
    escalas: [
      { nombre: 'Estadio del cáncer de colon y qué sigue (calculadora disponible)', componentes: 'Profundidad (T) · ganglios (N) · metástasis (M) · MMR · factores de riesgo', formula: 'I: hasta el músculo. II: más allá del músculo. III: ganglios. IV: metástasis.', interpretacion: 'III: quimioterapia. II: solo con factores de riesgo.' },
      { nombre: 'FIT en quien ya tiene síntomas (calculadora disponible)', componentes: 'Resultado en µg/g · sangrado · anemia · edad · masa', formula: 'Corte: 10 µg/g.', interpretacion: 'Ordena la prisa. No excluye el cáncer.' },
      { nombre: 'Cáncer superficial de esófago o estómago (calculadora disponible)', componentes: 'Profundidad · tamaño · diferenciación · úlcera · vasos', formula: 'Mucosa, 2 cm o menos, bien diferenciado y sin úlcera.', interpretacion: 'Si cumple todo: resección endoscópica.' },
      { nombre: 'Pólipo con cáncer pT1 (calculadora disponible)', componentes: 'Margen · profundidad · histología · yemas tumorales · vasos', formula: 'Un solo dato de riesgo obliga a hablar de cirugía.', interpretacion: 'Sin ninguno: vigilar.' },
      { nombre: 'Cáncer de recto: qué sigue tras la resonancia (calculadora disponible)', componentes: 'T · N · fascia · venas · altura · MMR', formula: 'Bajo 0 a 5 cm, medio 5 a 10, alto 10 a 15 desde el margen anal.', interpretacion: 'Alto riesgo: todo el tratamiento antes de operar.' },
      { nombre: 'Obstrucción o perforación por cáncer (calculadora disponible)', componentes: 'Sitio · perforación · estabilidad · riesgo quirúrgico', formula: 'Inestable: cirugía de control de daños.', interpretacion: 'Recto obstruido: estoma, sin resecar.' },
      { nombre: 'Colon-recto con metástasis: primera línea (calculadora disponible)', componentes: 'MMR · RAS · BRAF · lado · ¿resecable?', formula: 'Primero MMR; luego RAS y lado.', interpretacion: 'Orienta la conversación con oncología.' },
      { nombre: 'Dumping: temprano o tardío (calculadora disponible)', componentes: 'Hora de los síntomas · glucosa · pulso · hematocrito', formula: 'Temprano: primera hora. Tardío: de 1 a 3 horas.', interpretacion: 'Tardío: hay hipoglucemia.' },
      { nombre: 'Puntaje LARS tras cirugía de recto (calculadora disponible)', componentes: 'Gases · fuga · frecuencia · agrupamiento · urgencia', formula: 'De 0 a 42 puntos.', interpretacion: '0 a 20 sin LARS, 21 a 29 menor, 30 a 42 mayor.' },
      { nombre: 'Grado de los tumores neuroendocrinos (OMS)', componentes: 'Diferenciación · Ki-67 · mitosis', formula: 'G1: Ki-67 menor de 3 %. G2: 3 a 20 %. G3: más de 20 %.', interpretacion: 'Mal diferenciado: es carcinoma y se trata con platino.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cáncer de esófago: confirmar y estadificar',
      color: '#8c3a34',
      definicion: 'Dos tumores en un mismo órgano. El <strong>escamoso</strong> es el más común en el mundo (84 %) y sale en los tercios superior y medio. El <strong>adenocarcinoma</strong> (15 %) sale en el tercio inferior.',
      fisiopatologia: 'El escamoso nace del daño por alcohol y tabaco. El adenocarcinoma nace del esófago de Barrett, por reflujo y obesidad.',
      epidemiologia: 'Cerca de 70 % son hombres. Sobreviven a 5 años entre 15 y 20 %.',
      factores_riesgo: ['Escamoso: alcohol y tabaco', 'Adenocarcinoma: reflujo, obesidad central y Barrett'],
      clinica: 'Disfagia progresiva y pérdida de peso. Ronquera, tos al beber o neumonías repetidas sugieren invasión o fístula.',
      criterios_dx: 'Biopsia por endoscopia. Después, estadificar por TNM: T1 mucosa o submucosa, T2 músculo, T3 adventicia, T4a pleura, pericardio o diafragma, T4b aorta, vértebra o tráquea. N1: 1 o 2 ganglios; N2: 3 a 6; N3: 7 o más.',
      laboratorio: 'Biometría y función renal. Valorar la nutrición desde el primer día.',
      imagen: 'TAC de tórax y abdomen. Si se piensa curar: ultrasonido endoscópico y PET-TC. Broncoscopia si el tumor está a nivel de la bifurcación de la tráquea o arriba. Laparoscopia con citología si es T3 o T4 del esófago distal o de la unión: 15 % tiene metástasis ocultas en el peritoneo.',
      dx_diferencial: 'Estenosis péptica, acalasia, esofagitis eosinofílica. Una acalasia de inicio reciente en un mayor con pérdida de peso puede ser un tumor de la unión. Ver «Disfagia».',
      tx_medico: 'Discutir el caso en un grupo de varias especialidades. Apoyo nutricional. Dejar alcohol y tabaco.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'No puede pasar saliva, sangrado, o tos al beber (fístula).',
      criterios_tips: 'El tipo de tumor cambia el tratamiento. No basta «cáncer de esófago»: hay que leer escamoso o adenocarcinoma.',
      algoritmo: ['Endoscopia con biopsia.', 'TAC de tórax y abdomen.', 'Sin metástasis y apto: ultrasonido endoscópico y PET-TC.', 'Broncoscopia o laparoscopia según el sitio.', 'Decidir en equipo.']
    },
    {
      nombre: 'Cáncer de esófago temprano',
      color: '#8c3a34',
      definicion: 'El que no pasa de la mucosa (T1a) o la submucosa (T1b), sin ganglios.',
      fisiopatologia: 'En la mucosa casi no hay riesgo de ganglios. Al llegar a la submucosa el riesgo sube.',
      clinica: 'Casi siempre sin síntomas. Se encuentra al vigilar un Barrett o por otra endoscopia.',
      criterios_dx: 'Se puede resecar por endoscopia si está en la mucosa, es bien o moderadamente diferenciado, sin úlcera y sin invasión de vasos. El adenocarcinoma se acepta hasta m3; el escamoso, hasta m2.',
      laboratorio: 'No aplica',
      tx_medico: 'La pieza resecada es la que da el diagnóstico completo. Si aparece un dato de riesgo, se propone cirugía.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Resección endoscópica. En el adenocarcinoma, además, ablación del Barrett que queda. Adenocarcinoma con submucosa invadida menos de 500 µm y menor de 20 mm: posible, con peor resultado. T1b o T2 sin ganglios: esofagectomía.',
      criterios_tips: 'La calculadora de este tema revisa los requisitos uno por uno.',
      criterios_trasplante: 'Endoscopias de control. El Barrett restante se vigila como dice «ERGE y trastornos esofágicos».'
    },
    {
      nombre: 'Adenocarcinoma de esófago o de la unión, avanzado pero operable',
      color: '#8c3a34',
      definicion: 'Adenocarcinoma que pasa de la submucosa o tiene ganglios, sin metástasis.',
      criterios_dx: 'TNM con TAC, ultrasonido endoscópico y PET-TC. Laparoscopia en T3 o T4 distal. Hay que saber si aguanta quimioterapia de tres fármacos y una cirugía mayor.',
      laboratorio: 'Biometría y función renal antes de cada ciclo. DPD antes del fluorouracilo.',
      tx_medico: 'Nutrición y ejercicio antes de operar. Tratar la anemia.',
      tx_farmacologico: '<strong>FLOT antes y después de la cirugía</strong> (docetaxel, oxaliplatino, leucovorina y fluorouracilo) es lo preferido. En el ensayo ESOPEC la mediana de vida fue de 66 meses, contra 37 con quimiorradioterapia previa. Si no aguanta FLOT: quimiorradioterapia y luego cirugía. Si después queda tumor en la pieza: nivolumab.',
      tx_intervencionista: 'Esofagectomía con ganglios, en un centro con experiencia.',
      criterios_uci: 'Fiebre con neutrófilos bajos. Tras la cirugía: fiebre, taquicardia o dolor torácico hacen pensar en fuga.',
      criterios_tips: 'Guías anteriores daban por iguales las dos estrategias. La actualización europea de 2025 ya prefiere FLOT.',
      pronostico: 'A 5 años viven 50.6 % con FLOT y 38.7 % con quimiorradioterapia previa.'
    },
    {
      nombre: 'Carcinoma escamoso de esófago, localizado',
      color: '#8c3a34',
      definicion: 'Escamoso sin metástasis. Es más sensible a la radioterapia que el adenocarcinoma.',
      criterios_dx: 'Biopsia y TNM. Definir la altura: el cervical casi nunca se opera. Broncoscopia si está a nivel de la tráquea.',
      laboratorio: 'Biometría y función renal: el esquema lleva platino.',
      dx_diferencial: 'Un segundo tumor de cabeza y cuello o de pulmón: comparten alcohol y tabaco.',
      tx_medico: 'Nutrición, a veces por sonda. Cuidado dental antes de radiar el cuello.',
      tx_farmacologico: 'Quimiorradioterapia y luego cirugía: carboplatino (AUC 2) con paclitaxel 50 mg/m² cada semana y 41.4 Gy. Cervical o no operable: quimiorradioterapia definitiva, 50.4 Gy con cisplatino y fluorouracilo. Si queda tumor en la pieza operada: nivolumab.',
      tx_intervencionista: 'Esofagectomía después de la quimiorradioterapia. Si persiste o regresa tras la definitiva: cirugía de rescate, con más riesgo.',
      criterios_uci: 'Tumor que invade aorta o tráquea: la radioterapia puede causar hemorragia masiva o fístula. En ese caso se empieza con quimioterapia sola.',
      criterios_trasplante: 'Vigilar deglución, peso y un segundo tumor.',
      pronostico: 'A 10 años viven 38 % con quimiorradioterapia previa a la cirugía y 25 % con cirugía sola.'
    },
    {
      nombre: 'Cáncer de esófago con metástasis o que no se puede operar',
      color: '#8c3a34',
      definicion: 'Enfermedad a distancia, o local que no permite cirugía. La meta es vivir más y tragar mejor.',
      criterios_dx: 'Metástasis en imagen, con biopsia si hay duda. Pedir PD-L1 en todos y HER2 en el adenocarcinoma. Pedir MMR.',
      laboratorio: 'Biometría y función renal.',
      tx_medico: 'Paliativos desde el inicio. Tratar dolor, náusea y desnutrición. Ver «Soporte y síntomas en el paciente con cáncer».',
      tx_farmacologico: 'Platino con fluoropirimidina, más inmunoterapia según PD-L1. Escamoso: pembrolizumab con CPS de 10 o más, o tislelizumab con TAP de 5 % o más (17.2 contra 10.6 meses). Adenocarcinoma: nivolumab con CPS de 5 o más. HER2 positivo: agregar trastuzumab.',
      tx_intervencionista: 'Disfagia: stent metálico o radioterapia. Fístula: stent cubierto. La elección está en la calculadora de stent de «Disfagia».',
      criterios_uci: 'Hemorragia, fístula con neumonía, o no pasa saliva.',
      pronostico: 'Con quimioterapia sola, menos de un año de mediana.'
    },
    {
      nombre: 'Cáncer gástrico: confirmar y estadificar',
      color: '#8a5a1e',
      definicion: 'Adenocarcinoma del estómago. El <strong>intestinal</strong> forma glándulas y crece como masa. El <strong>difuso</strong> infiltra la pared y a veces no se ve.',
      fisiopatologia: 'El distal se relaciona con <em>H. pylori</em>. El proximal, también con reflujo y obesidad.',
      epidemiologia: 'Fue el sexto cáncer del mundo y la tercera causa de muerte por cáncer en 2020. Es el doble de frecuente en hombres.',
      factores_riesgo: ['Infección por H. pylori', 'Reflujo y obesidad, en el proximal', 'Dieta y estilo de vida', 'Familia con cáncer gástrico difuso o de mama lobulillar'],
      clinica: 'Al inicio, nada o dispepsia. Después: pérdida de peso, saciedad temprana, vómito, anemia. Ganglio supraclavicular izquierdo, ascitis o masa en el ombligo: ya hay metástasis.',
      criterios_dx: 'Endoscopia con 5 a 8 biopsias. Reportar el tipo. Si está avanzado: HER2, PD-L1, MMR y, donde se pueda, claudina 18.2.',
      laboratorio: 'Biometría y ferritina. Buscar <em>H. pylori</em> y tratarlo.',
      imagen: 'TAC de tórax, abdomen y pelvis. PET-TC no de rutina. Laparoscopia con lavado antes de dar quimioterapia perioperatoria.',
      dx_diferencial: 'Úlcera benigna: toda úlcera gástrica se biopsia. Linfoma MALT, GIST. Ver «Enfermedad ácido-péptica».',
      tx_medico: 'Nutrición y decisión en equipo.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Vómito de alimento viejo, hematemesis o perforación.',
      criterios_tips: 'Un estómago que no se distiende con biopsias normales no descarta el difuso. Repetir con biopsias más profundas.',
      prevencion: 'Erradicar <em>H. pylori</em> baja el riesgo cerca de un tercio.'
    },
    {
      nombre: 'Cáncer gástrico temprano',
      color: '#8a5a1e',
      definicion: 'El que no pasa de la submucosa, tenga o no ganglios.',
      criterios_dx: 'Endoscópico clásico: en la mucosa, bien o moderadamente diferenciado, 2 cm o menos y sin úlcera. En centros con experiencia se amplía a más de 2 cm sin úlcera, o hasta 3 cm con úlcera.',
      laboratorio: 'Prueba de <em>H. pylori</em> en todos.',
      tx_medico: 'Hablar del riesgo de otro cáncer en el estómago que queda.',
      tx_farmacologico: 'Erradicar <em>H. pylori</em>: previene un segundo cáncer. Sin quimioterapia si no hay ganglios.',
      tx_intervencionista: 'Disección endoscópica en bloque. <strong>Cirugía si la pieza muestra invasión de vasos, margen profundo positivo</strong> o no cumple los requisitos de curación. Solo margen lateral positivo: se puede repetir la endoscopia.',
      criterios_tips: 'El tipo difuso o de células en anillo se reseca por endoscopia solo en casos muy escogidos: 2 cm o menos, mucoso y sin úlcera.',
      criterios_trasplante: 'Endoscopia de control periódica: el estómago sigue ahí.'
    },
    {
      nombre: 'Cáncer gástrico operable',
      color: '#8a5a1e',
      definicion: 'Pasa de la submucosa o tiene ganglios, sin metástasis.',
      criterios_dx: 'Estadio mayor de IB por TAC, con laparoscopia y lavado sin células malignas. Pedir MMR antes de decidir la quimioterapia.',
      laboratorio: 'Biometría, función renal, DPD. Ferritina y B12 de base.',
      tx_medico: 'Corregir la desnutrición y la anemia antes de operar.',
      tx_farmacologico: '<strong>FLOT antes y después de la cirugía</strong>. Lo más nuevo es agregar durvalumab 1500 mg cada 4 semanas: bajó 22 % el riesgo de morir en el ensayo MATTERHORN. Si se operó primero y resultó estadio II o III: S-1 un año, o capecitabina con oxaliplatino 6 meses. Con MSI alta, la quimioterapia posterior se piensa dos veces.',
      tx_intervencionista: 'Gastrectomía con ganglios D2. Margen de 3 cm o más; de 5 cm en el difuso. Total o parcial según el sitio. No se quita el bazo de rutina.',
      criterios_uci: 'Tras la cirugía: fiebre, taquicardia o dolor nuevo hacen pensar en fuga.',
      criterios_tips: 'La radioterapia después de una resección completa no se recomienda.',
      criterios_trasplante: 'Peso, hierro, B12 y síntomas de dumping. Ver la ficha «Dumping y carencias después de la gastrectomía».'
    },
    {
      nombre: 'Cáncer gástrico con metástasis',
      color: '#8a5a1e',
      definicion: 'Con enfermedad en peritoneo, hígado, ganglios lejanos u ovario, o que no se puede resecar.',
      criterios_dx: 'Metástasis en imagen o laparoscopia. <strong>Antes de tratar: HER2, PD-L1 (CPS), MMR y claudina 18.2.</strong>',
      laboratorio: 'Biometría, función renal y hepática, DPD.',
      tx_medico: 'Paliativos y nutrición desde el primer día. Olanzapina a dosis baja puede ayudar con el apetito.',
      tx_farmacologico: 'Primera línea: platino con fluoropirimidina, más el fármaco que indique el tumor. HER2 positivo: trastuzumab. PD-L1 con CPS de 5 o más: nivolumab. Claudina 18.2 positiva: zolbetuximab. Segunda línea: paclitaxel con ramucirumab; con MSI alta, pembrolizumab. Tercera: trastuzumab deruxtecán si es HER2 positivo.',
      tx_intervencionista: 'Obstrucción de la salida: stent o derivación. Sangrado: endoscopia o radioterapia. <strong>No operar el tumor de entrada</strong> si no da síntomas.',
      criterios_uci: 'Hemorragia, obstrucción o perforación.',
      criterios_trasplante: 'TAC cada 6 a 12 semanas durante el tratamiento.'
    },
    {
      nombre: 'Cáncer gástrico difuso hereditario',
      color: '#8a5a1e',
      definicion: 'Variante dañina heredada en <em>CDH1</em> (casi siempre) o <em>CTNNA1</em>, con cáncer gástrico difuso en la persona o la familia. También da cáncer de mama lobulillar.',
      fisiopatologia: '<em>CDH1</em> produce la E-cadherina, que mantiene unidas las células. Sin ella, se sueltan e infiltran.',
      epidemiologia: 'Riesgo de cáncer gástrico a los 80 años: 70 % en hombres y 56 % en mujeres en familias muy afectadas; 42 y 33 % en estudios menos seleccionados. Riesgo de cáncer de mama: 39 a 55 %.',
      factores_riesgo: ['Familiar de primer o segundo grado con cáncer gástrico difuso', 'Cáncer de mama lobulillar en la familia', 'Labio o paladar hendido, propio o familiar'],
      clinica: 'Endoscopia casi normal con focos microscópicos de células en anillo.',
      criterios_dx: 'Pedir el gen si hay: dos o más casos de cáncer gástrico en la familia y uno es difuso; uno difuso y otro de mama lobulillar antes de los 70; difuso antes de los 50; o mama lobulillar bilateral antes de los 70. Si <em>CDH1</em> es negativo, seguir con <em>CTNNA1</em>.',
      laboratorio: 'Secuenciación de sangre en laboratorio certificado, con consejo genético. Tratar <em>H. pylori</em> si está presente.',
      tx_medico: 'Consejo genético a la familia. Apoyo psicológico antes de la cirugía.',
      tx_farmacologico: 'Erradicar <em>H. pylori</em>. No hay fármaco que evite este cáncer.',
      tx_intervencionista: '<strong>Gastrectomía total preventiva</strong>, aconsejada entre los 20 y 30 años en familias confirmadas, aunque la endoscopia sea normal. Quien no la acepta: endoscopia anual en un centro experto.',
      criterios_tips: 'La endoscopia normal no tranquiliza: 95 % de los estómagos quitados ya tenía focos.',
      criterios_trasplante: 'Mama: resonancia anual desde los 30 años. La mastectomía preventiva es una opción.'
    },
    {
      nombre: 'Dumping y carencias después de la gastrectomía',
      color: '#8a5a1e',
      definicion: 'El alimento llega demasiado rápido al intestino. <strong>Temprano</strong>: en la primera hora. <strong>Tardío</strong>: de 1 a 3 horas después, con hipoglucemia.',
      fisiopatologia: 'Temprano: el contenido concentrado jala líquido al intestino y libera hormonas. Tardío: la glucosa sube de golpe, sale demasiada insulina y luego cae.',
      epidemiologia: 'Lo tiene hasta 40 % tras gastrectomía y hasta 50 % tras esofagectomía.',
      factores_riesgo: ['Gastrectomía o esofagectomía', 'Derivación gástrica por obesidad', 'Vagotomía con piloroplastia'],
      clinica: 'Temprano: cólico, diarrea, palpitaciones, sudor, ganas de acostarse. Tardío: hambre, temblor, confusión o síncope.',
      criterios_dx: 'Glucosa oral de 75 g, con mediciones cada 30 minutos por 3 horas. Temprano: a los 30 minutos el pulso sube más de 10 o el hematocrito más de 3 %. Tardío: glucosa menor de 50 mg/dL entre 60 y 180 minutos.',
      laboratorio: 'Glucosa durante los síntomas. En la gastrectomía total, B12 y hierro: 58 % necesitó B12 en los primeros 2 años.',
      dx_diferencial: 'Estrechez de la unión, sobrecrecimiento bacteriano, insuficiencia pancreática, recurrencia.',
      tx_medico: '<strong>La dieta es lo primero</strong>: porciones pequeñas, líquidos 30 minutos después de comer, sin azúcares rápidos, más fibra y proteína. Acostarse 30 minutos si se marea.',
      tx_farmacologico: 'Tardío que no mejora: acarbosa 50 a 100 mg tres veces al día con los alimentos. Si falla, en cualquiera de los dos: análogo de somatostatina. Reponer vitamina B12, hierro y otras carencias.',
      tx_intervencionista: 'Reoperar es lo último: mejora con el tiempo. Refractario: alimentación continua por yeyunostomía.',
      criterios_uci: 'Hipoglucemia con confusión o síncope.',
      criterios_trasplante: 'Peso, biometría, hierro, B12, calcio y vitamina D, de forma periódica.'
    },
    {
      nombre: 'Síntomas que sugieren cáncer colorrectal',
      color: '#5a4a7a',
      definicion: 'La persona ya tiene síntomas. Esto no es tamizaje: el tamizaje es para quien se siente bien.',
      epidemiologia: 'En 70 % es esporádico, en 25 % hay familiares y en 5 % es hereditario. El derecho suele sangrar poco a poco; el izquierdo obstruye.',
      factores_riesgo: ['Edad', 'Familiar de primer grado con cáncer colorrectal', 'Colitis ulcerosa o Crohn de años', 'Tabaco, alcohol, obesidad y sedentarismo'],
      clinica: 'Sangre en las heces, anemia, cambio del ritmo intestinal, dolor, pérdida de peso o masa. El tacto rectal es parte de la exploración.',
      criterios_dx: 'Colonoscopia completa con biopsia. La colonoscopia por TAC detecta el cáncer igual de bien. Si hay que ordenar la prisa, FIT: con 10 µg/g o más, estudio urgente.',
      laboratorio: 'FIT: con el corte de 10 detecta 87 % de los cánceres. Con menos de 10, el riesgo ronda 0.4 %. Biometría y ferritina.',
      dx_diferencial: 'Hemorroides, divertículos, colitis, isquemia. <strong>Las hemorroides no explican una anemia ferropénica</strong> sin revisar el colon.',
      tx_medico: 'Con FIT bajo: citar de nuevo y decir por escrito cuándo volver. Si los síntomas siguen, se estudia igual.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Obstrucción, peritonitis o sangrado con choque.',
      criterios_tips: 'Un FIT negativo no descarta: se escapa cerca de 1 de cada 10 cánceres. Con sangrado persistente y FIT bajo: sigmoidoscopia.',
      criterios_trasplante: 'Tamizaje y vigilancia de pólipos: ver «Tamizaje oncológico».'
    },
    {
      nombre: 'Pólipo extirpado que resultó cáncer (pT1)',
      color: '#5a4a7a',
      definicion: 'Cáncer que llegó a la submucosa, en un pólipo que ya se quitó. La pregunta es si basta.',
      fisiopatologia: 'La submucosa tiene vasos linfáticos. Con más de 1,000 µm de invasión el riesgo sube, pero cerca de 90 % no tiene ganglios.',
      criterios_dx: 'Proponer cirugía si hay uno de estos: margen profundo positivo, invasión de 1,000 µm o más, mal diferenciado, en anillo o mucinoso, muchas yemas tumorales (grado 2 o 3), o invasión de vasos.',
      laboratorio: 'Revisar la patología: margen, micras, grado, yemas y vasos. Pedir MMR. ACE de base.',
      imagen: 'TAC de tórax, abdomen y pelvis. En el recto, resonancia.',
      tx_medico: 'Decidir con cirugía, patología y el paciente. Si la profundidad es el <strong>único</strong> dato, el riesgo de ganglios fue de 1.3 %.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Resección del segmento con ganglios. En el recto con datos favorables: basta la resección local.',
      criterios_tips: 'Un pólipo quitado en pedazos no deja medir el margen. Lo sospechoso se quita en una sola pieza.',
      criterios_trasplante: 'Si no se opera: endoscopia, TAC y ACE. Casi todas las recurrencias salen en los primeros 3 años. Resección en pedazos: colonoscopia cerca de los 6 meses.'
    },
    {
      nombre: 'Cáncer de colon sin metástasis',
      color: '#5a4a7a',
      definicion: 'Estadios I a III. Se opera primero, y la pieza decide si sigue quimioterapia.',
      epidemiologia: 'Cerca de 42 % está del lado derecho y 51 % del izquierdo.',
      clinica: 'Anemia ferropénica, sangre en heces, dolor o cambio del ritmo. De 20 a 25 % no tiene síntomas.',
      criterios_dx: 'Colonoscopia con biopsia. Tras la cirugía, TNM con <strong>12 ganglios o más</strong>. I: T1 o T2. II: T3 o T4 sin ganglios. III: cualquier T con ganglios.',
      laboratorio: 'Biometría, química, ACE antes de operar. MMR en todos. DPD antes de la fluoropirimidina.',
      imagen: 'TAC de tórax, abdomen y pelvis. PET-TC no de rutina.',
      tx_medico: 'Corregir la anemia. Buscar Lynch si el MMR está alterado.',
      tx_farmacologico: '<strong>Estadio III</strong>: capecitabina con oxaliplatino (CAPOX) 3 meses si es T1 a T3 con N1; 6 meses de CAPOX o FOLFOX si es T4 o N2. Empezar antes de 8 semanas. <strong>Estadio II</strong>: ofrecer si es T4, se perforó o hay menos de 12 ganglios. Estadio II con MMR deficiente: no dar fluoropirimidina sola.',
      tx_intervencionista: 'Colectomía del segmento con sus ganglios.',
      criterios_uci: 'Obstrucción o perforación. Tras la cirugía: fiebre y taquicardia sugieren fuga.',
      criterios_tips: 'En mayores de 70 años la fluoropirimidina sola ya da beneficio en estadio III. El oxaliplatino se decide caso por caso.',
      criterios_trasplante: 'Ver la ficha «Vigilancia después de curar el cáncer colorrectal».'
    },
    {
      nombre: 'Cáncer de recto sin metástasis',
      color: '#5a4a7a',
      definicion: 'Tumor hasta 15 cm del margen anal. Bajo: 0 a 5. Medio: 5 a 10. Alto: 10 a 15.',
      fisiopatologia: 'La pelvis es estrecha. Si el tumor toca la fascia que envuelve al recto, regresa con más facilidad.',
      clinica: 'Sangre roja, pujo, sensación de evacuación incompleta. Muchos se tocan con el dedo.',
      criterios_dx: 'Colonoscopia con biopsia y <strong>resonancia de pelvis</strong>. El reporte debe decir T, ganglios, fascia, venas invadidas y altura.',
      laboratorio: 'MMR en todos. ACE y biometría.',
      imagen: 'Resonancia para lo local. TAC de tórax y abdomen para lo lejano.',
      dx_diferencial: 'Hemorroides, proctitis por infección o radiación, úlcera rectal solitaria, cáncer de ano.',
      tx_medico: 'Marcar el sitio del estoma antes de operar. Hablar de función intestinal, urinaria, sexual y de fertilidad.',
      tx_farmacologico: 'Alto riesgo (T4, fascia tocada, N2, venas o ganglios laterales): <strong>quimioterapia y radioterapia completas antes de operar</strong>. Riesgo medio que permite conservar el esfínter: FOLFOX sin radioterapia es opción. MMR deficiente: dostarlimab 6 meses, y muchos no necesitan cirugía.',
      tx_intervencionista: 'T1 favorable: resección local. T2: cirugía con mesorrecto, porque 10 a 25 % tiene ganglios ocultos. T3 temprano alto o medio, sin ganglios: cirugía directa.',
      criterios_uci: 'Obstrucción: hacer estoma, sin quitar el tumor de urgencia.',
      criterios_tips: '<strong>Observar sin operar</strong> es posible si el tumor desaparece por completo en tacto, endoscopia y resonancia. Regresa en 25 a 30 %, casi siempre dentro de 3 años, y la mayoría se rescata con cirugía.',
      criterios_trasplante: 'Sin operar: resonancia y sigmoidoscopia cada 3 meses por 3 años, luego cada 6 meses.'
    },
    {
      nombre: 'Obstrucción por cáncer colorrectal',
      color: '#a8562a',
      definicion: 'El tumor cierra el colon. Es la primera señal en cerca de 14 % de los cánceres de colon.',
      clinica: 'Distensión, dolor cólico y falta de gases y evacuaciones. El vómito es tardío. Preguntar por sangre en heces.',
      criterios_dx: 'TAC con contraste: confirma, muestra el sitio y busca metástasis. Sin TAC: enema con contraste hidrosoluble. Tacto rectal siempre.',
      laboratorio: 'Electrolitos, creatinina, gasometría y lactato. Buscar deshidratación y alcalosis.',
      imagen: 'Ciego de 12 cm o más: riesgo alto de perforación, descomprimir ya.',
      dx_diferencial: 'Vólvulo, diverticulitis con estrechez, pseudoobstrucción, impactación. Ver «Abdomen agudo».',
      tx_medico: 'Ayuno, líquidos, corregir electrolitos, sonda nasogástrica si vomita. <strong>No dar laxantes ni procinéticos.</strong>',
      tx_farmacologico: 'Antibiótico profiláctico contra gramnegativos y anaerobios, por 24 horas o menos. Si hay perforación, es tratamiento y no profilaxis.',
      tx_intervencionista: 'Derecha: colectomía con unión. Izquierda: resección con unión si el riesgo es bajo; Hartmann si es alto. Sin posibilidad de cura: <strong>stent antes que colostomía</strong>, si hay quien lo ponga. Stent como puente a la cirugía: solo en casos escogidos. Recto bajo: estoma, sin stent ni resección.',
      criterios_uci: 'Peritonitis, sepsis, pH menor de 7.2, temperatura menor de 35 °C o alteración de la coagulación: cirugía de control de daños.',
      criterios_tips: 'Si recibe o recibirá bevacizumab, evitar el stent: aumenta el riesgo de perforación.',
      criterios_trasplante: 'Colonoscopia completa a los 3 a 6 meses si no se pudo ver todo el colon.',
      pronostico: 'La cirugía de urgencia tiene una mortalidad a 30 días de 8 a 12 %.'
    },
    {
      nombre: 'Perforación por cáncer colorrectal',
      color: '#a8562a',
      definicion: 'Se rompe el tumor, o se rompe el colon distendido arriba de él (casi siempre el ciego).',
      fisiopatologia: 'En el tumor: contaminación local o absceso. Arriba del tumor: materia fecal en todo el abdomen y choque.',
      clinica: 'Dolor, fiebre, taquicardia y rigidez. En mayores o con corticoide, los signos pueden faltar.',
      criterios_dx: 'TAC en el paciente estable. Con peritonitis difusa clara, no se retrasa la cirugía por el estudio.',
      laboratorio: 'Lactato, gasometría, biometría, coagulación, hemocultivos. Tipo y cruce.',
      dx_diferencial: 'Diverticulitis perforada, úlcera péptica perforada, isquemia.',
      tx_medico: '<strong>Primero la sepsis</strong>: líquidos, antibiótico y vasopresor si hace falta. Ver «Sepsis».',
      tx_farmacologico: 'Antibiótico contra gramnegativos y anaerobios, de amplio espectro si está grave. Ajustar con el cultivo.',
      tx_intervencionista: 'Resección con criterio oncológico, con unión o estoma según el estado. Si se perforó arriba del tumor: quitar el tumor y tratar la otra lesión, a veces con colectomía subtotal.',
      criterios_uci: 'pH menor de 7.2, exceso de base menor de -8, temperatura menor de 35 °C, coagulopatía o vasopresor: control de daños y completar después.',
      criterios_tips: 'Un cáncer de colon perforado es de alto riesgo: se ofrece quimioterapia aunque no haya ganglios.',
      pronostico: 'Mortalidad cercana a la cirugía de 5 a 19 %. Aumenta el riesgo de metástasis en el peritoneo.'
    },
    {
      nombre: 'Cáncer colorrectal con metástasis',
      color: '#5a4a7a',
      definicion: 'Estadio IV. No es sinónimo de incurable: algunas metástasis de hígado o pulmón se resecan.',
      criterios_dx: 'TAC de tórax, abdomen y pelvis. <strong>Pedir MMR, RAS, BRAF</strong> y, si RAS es normal, HER2. Resonancia de hígado si se piensa resecar.',
      laboratorio: 'ACE, función hepática y renal, DPD. UGT1A1 si se sospecha su deficiencia y se dará irinotecán.',
      tx_medico: 'Presentar el caso a un equipo con cirugía de hígado <strong>antes</strong> de decir que no se opera.',
      tx_farmacologico: 'MMR deficiente: <strong>pembrolizumab</strong> de primera línea. MMR normal: FOLFOX o FOLFIRI más un biológico. Izquierdo con RAS y BRAF normales: anti-EGFR (cetuximab o panitumumab). Derecho o RAS mutado: bevacizumab. BRAF V600E ya tratado: encorafenib con cetuximab.',
      tx_intervencionista: 'Metástasis resecables: cirugía, con o sin quimioterapia alrededor, 6 meses en total. Lesiones pequeñas no operables: ablación o radioterapia dirigida. No quitar el tumor primario si no da síntomas y las metástasis no se pueden resecar.',
      criterios_uci: 'Obstrucción, perforación, hemorragia. Fiebre con neutrófilos bajos.',
      criterios_tips: 'Un anti-EGFR no sirve con RAS mutado. Tampoco se combina con bevacizumab. La quimioterapia caliente en el peritoneo con oxaliplatino no se recomienda.',
      criterios_trasplante: 'Imagen y ACE al menos cada 12 semanas en tratamiento. Tras resecar metástasis: cada 3 meses por 2 años y luego cada 6.',
      pronostico: 'Tras resecar metástasis de hígado, a 5 años viven entre 35 y 58 %.'
    },
    {
      nombre: 'Cáncer colorrectal hereditario y antes de los 50 años',
      color: '#3d5a73',
      definicion: '<strong>Lynch</strong>: falla un gen de reparación (<em>MLH1, MSH2, MSH6, PMS2</em>). Pocos pólipos y mucho cáncer. <strong>Poliposis adenomatosa</strong>: falla <em>APC</em>, con decenas a miles de adenomas.',
      epidemiologia: 'Antes de los 50 años, 13 % tiene una variante heredada. En Lynch el riesgo de cáncer colorrectal a los 70 años va de cerca de 50 % con <em>MLH1</em> a 10 % con <em>PMS2</em>.',
      factores_riesgo: ['Cáncer colorrectal o de endometrio en la familia', 'Diagnóstico antes de los 50 años', 'Más de 10 adenomas', 'Tumor con MMR deficiente'],
      clinica: 'Antes de los 50 años lo más común es la sangre en heces (46 %) y la anemia (13 %). En Lynch también hay cáncer de endometrio, ovario, estómago y vía urinaria.',
      criterios_dx: 'MMR en todo cáncer colorrectal. Si falta MLH1, buscar metilación antes de pensar en herencia. Prueba genética de varios genes a <strong>todo</strong> cáncer colorrectal antes de los 50 años, aunque el MMR sea normal.',
      laboratorio: 'Inmunohistoquímica de MMR en la biopsia. Panel genético en sangre con consejo genético.',
      dx_diferencial: 'Poliposis por <em>MUTYH</em> (recesiva), poliposis serrada, síndrome de Peutz-Jeghers.',
      tx_medico: 'Estudiar a los familiares. Dejar tabaco, bajar de peso y moverse más.',
      tx_farmacologico: 'Lynch: aspirina diaria, al menos 75 a 100 mg, baja el riesgo de cáncer. Valorar antes el riesgo de sangrado.',
      tx_intervencionista: 'Lynch por <em>MLH1</em> o <em>MSH2</em> con cáncer de colon: colectomía amplia. Poliposis: colectomía preventiva según número, tamaño e histología de los pólipos.',
      criterios_uci: 'En menor de 50 con sangrado, anemia ferropénica o pérdida de peso: colonoscopia, de preferencia en 30 días.',
      criterios_tips: 'Los criterios de Ámsterdam y Bethesda dejan escapar muchos casos. Por eso se prueba el tumor de todos.',
      criterios_trasplante: 'Lynch: colonoscopia cada 2 a 3 años, desde los 25 (<em>MLH1, MSH2</em>) o los 35 (<em>MSH6, PMS2</em>). Con <em>PMS2</em>, Europa acepta cada 5 años; la guía británica, cada 2. Poliposis clásica: desde los 12 años.'
    },
    {
      nombre: 'Vigilancia después de curar el cáncer colorrectal',
      color: '#5a4a7a',
      definicion: 'Buscar a tiempo una recurrencia que aún se pueda operar, y un segundo cáncer.',
      epidemiologia: 'Cerca de 80 % de las recurrencias sale en los primeros 3 años.',
      criterios_dx: 'Sospechar recurrencia si el ACE sube o hay una lesión nueva en la TAC. Confirmar con imagen y, si se puede, biopsia.',
      laboratorio: 'ACE cada 3 a 6 meses por 3 años; después, cada 6 meses hasta los 5.',
      imagen: 'TAC de tórax, abdomen y pelvis cada 6 a 12 meses por 5 años. Colonoscopia al año, a los 3 años y luego cada 5.',
      dx_diferencial: 'ACE un poco alto: tabaco, enfermedad hepática, pancreatitis o colitis.',
      tx_medico: 'Ejercicio, dejar de fumar, peso sano y dieta con más fruta, verdura y pescado. Buscar neuropatía, fatiga y miedo a la recurrencia.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Obstrucción, sangrado o ictericia nueva.',
      criterios_tips: 'La vigilancia intensa encuentra antes la recurrencia, pero no ha mostrado alargar la vida. No se hace si la persona no aceptaría o no aguantaría otra cirugía.',
      criterios_trasplante: 'El ADN tumoral en sangre todavía no se recomienda fuera de estudios.'
    },
    {
      nombre: 'Síndrome de resección anterior baja (LARS)',
      color: '#5a4a7a',
      definicion: 'Mala función del intestino tras quitar el recto conservando el ano, con daño a la calidad de vida.',
      fisiopatologia: 'Se pierde el reservorio y parte de la sensibilidad. La radioterapia y el daño a nervios lo empeoran.',
      epidemiologia: 'Con cirugía, 67 % tenía LARS mayor a los 2 años; con observación sin operar, 36 %.',
      factores_riesgo: ['Radioterapia previa', 'Unión muy baja', 'Estoma temporal prolongado'],
      clinica: 'Urgencia, muchas evacuaciones seguidas, fuga de gas o heces, y vaciado incompleto.',
      criterios_dx: 'Puntaje LARS: 21 a 29 menor, 30 a 42 mayor. Antes, descartar estrechez, fuga crónica y recurrencia con tacto y endoscopia.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Recurrencia, estrechez de la unión, proctitis por radiación, diarrea por sales biliares.',
      tx_medico: 'Fibra soluble, evitar lo que dispara los síntomas, cuidar la piel. Rehabilitación del piso pélvico.',
      tx_farmacologico: 'Loperamida para la urgencia y la frecuencia. Los antagonistas 5-HT3 y el colesevelam son prometedores, con poca evidencia.',
      tx_intervencionista: 'Si no basta: irrigación transanal, con enseñanza. Después: neuromodulación o irrigación por arriba. Último recurso: estoma definitivo.',
      criterios_tips: 'Preguntar siempre: solo un tercio pide ayuda por su cuenta.',
      criterios_trasplante: 'Repetir el puntaje. Avisar del riesgo antes de la cirugía.'
    },
    {
      nombre: 'Tumor del estroma gastrointestinal (GIST)',
      color: '#3f6b52',
      definicion: 'Sarcoma de la pared del tubo digestivo. Más común en estómago y luego en intestino delgado.',
      fisiopatologia: 'Casi siempre hay una mutación que activa <em>KIT</em> o <em>PDGFRA</em>.',
      epidemiologia: 'De 1 a 1.5 casos por 100,000 al año. Edad media de 60 a 65 años.',
      factores_riesgo: ['La mayoría no tiene causa conocida', 'Neurofibromatosis tipo 1', 'Síndromes de Carney'],
      clinica: 'Sangrado alto y anemia. También dolor, masa, o hallazgo casual: un bulto con mucosa sana.',
      criterios_dx: 'Biopsia guiada por ultrasonido endoscópico si mide más de 2 cm. Marcadores: CD117 y DOG1. <strong>Estudio de mutaciones antes de dar imatinib.</strong>',
      laboratorio: 'Biometría y función hepática. Mutación de <em>KIT</em> y <em>PDGFRA</em> en el tumor.',
      imagen: 'TAC de abdomen y pelvis. En el recto, resonancia. Da metástasis a hígado y peritoneo; casi nunca a ganglios.',
      dx_diferencial: 'Leiomioma, schwannoma, linfoma, tumor neuroendocrino, lipoma.',
      tx_medico: 'Menor de 2 cm en estómago y sin síntomas: observar es razonable.',
      tx_farmacologico: '<strong>Imatinib 400 mg al día.</strong> Alto riesgo de recurrencia: 3 años tras la cirugía. Con metástasis: sin suspender mientras responda. Mutación D842V de <em>PDGFRA</em>: no responde a imatinib; avapritinib donde lo haya. Al progresar: sunitinib y luego regorafenib.',
      tx_intervencionista: 'Resección completa sin romper el tumor y sin quitar ganglios. Si la cirugía sería muy extensa: imatinib primero.',
      criterios_uci: 'Hemorragia o rotura.',
      criterios_tips: 'El riesgo depende de tres datos: tamaño, mitosis y sitio. El de estómago se porta mejor que el de intestino. Si se rompe, el riesgo es muy alto.',
      criterios_trasplante: 'Alto riesgo: TAC o resonancia cada 3 a 6 meses durante el imatinib y cada 3 meses los 2 años siguientes.'
    },
    {
      nombre: 'Tumor neuroendocrino digestivo',
      color: '#3f6b52',
      definicion: 'Nace de células que producen hormonas. Los bien diferenciados crecen lento. El carcinoma neuroendocrino, mal diferenciado, es agresivo.',
      epidemiologia: 'El síndrome carcinoide es raro: 1 % en una serie japonesa, y más en los de intestino medio.',
      factores_riesgo: ['Neoplasia endocrina múltiple tipo 1', 'Enfermedad de von Hippel-Lindau'],
      clinica: 'Muchos son hallazgo. <strong>Carcinoide</strong>: rubor sin sudor, diarrea, broncoespasmo y daño del corazón derecho.',
      criterios_dx: 'Biopsia con Ki-67 y mitosis. G1 menos de 3 %, G2 de 3 a 20 %, G3 más de 20 % si es bien diferenciado.',
      laboratorio: 'Si hay rubor o diarrea: 5-HIAA en orina de 24 horas, sin alimentos ni fármacos que lo alteren. Gastrina si hay úlceras repetidas con diarrea.',
      imagen: 'TAC trifásica o resonancia. Imagen de receptores de somatostatina en los bien diferenciados. FDG-PET en los de alto grado.',
      dx_diferencial: 'Menopausia, feocromocitoma, mastocitosis, GIST. En páncreas: ver «Neoplasia endocrina múltiple».',
      tx_medico: 'Ecocardiograma si hay síndrome carcinoide.',
      tx_farmacologico: 'Octreótida o lanreótida: controlan los síntomas y frenan el crecimiento. Si avanza: everolimus o radioligando. Carcinoma mal diferenciado: platino con etopósido o irinotecán.',
      tx_intervencionista: 'Pequeño del recto: resección endoscópica. Cirugía con ganglios si mide 1 cm o más, es G2 o más, o invade el músculo. Metástasis de hígado bien diferenciadas: resecar, ablación o embolizar.',
      criterios_uci: 'Crisis carcinoide en anestesia o embolización: rubor y colapso.',
      criterios_tips: 'G3 y carcinoma no son lo mismo, aunque los dos pasen de 20 %. La forma de las células decide.',
      criterios_trasplante: 'Imagen periódica por años: puede volver tarde.'
    },
    {
      nombre: 'Cáncer de ano',
      color: '#3f6b52',
      definicion: 'Carcinoma escamoso, casi siempre por virus del papiloma humano (VPH). Se cura sin cirugía en la mayoría.',
      epidemiologia: 'Es 2 % de los tumores digestivos y va en aumento. El VPH está en 80 a 85 %, sobre todo el tipo 16.',
      factores_riesgo: ['Infección por VPH', 'VIH, trasplante u otra inmunosupresión', 'Cáncer o lesión previa de cérvix, vulva o vagina', 'Tabaco'],
      clinica: 'Sangrado, dolor y bulto. <strong>Se confunde con hemorroides.</strong> Palpar siempre las ingles.',
      criterios_dx: 'Tacto rectal, anoscopia y biopsia. T1: 2 cm o menos. T2: hasta 5. T3: más de 5. T4: invade vagina, uretra o vejiga.',
      laboratorio: 'Prueba de VIH; si es positivo, CD4. Prueba de p16 o VPH en el tumor, según el caso.',
      imagen: 'Resonancia de pelvis y TAC de tórax y abdomen.',
      dx_diferencial: 'Hemorroides, fisura, condiloma, cáncer de recto bajo, sífilis, linfogranuloma venéreo.',
      tx_medico: 'Tratar el VIH. En mujeres: revisión ginecológica.',
      tx_farmacologico: '<strong>Quimiorradioterapia</strong>: fluorouracilo 1000 mg/m² los días 1 a 4 y 29 a 32, con mitomicina, y 50.4 Gy o más. La capecitabina puede sustituir al fluorouracilo. Con metástasis: carboplatino con paclitaxel.',
      tx_intervencionista: 'Resección con colostomía definitiva: solo si persiste o regresa.',
      criterios_tips: '<strong>No declarar fracaso antes de 26 semanas</strong>: el tumor sigue encogiendo. Si crece, biopsia de inmediato.',
      criterios_trasplante: 'Exploración cada 3 a 6 meses por 2 años y luego cada 6 a 12 hasta los 5.',
      prevencion: 'Vacuna contra VPH. En personas con VIH, buscar y tratar la lesión de alto grado baja el riesgo de cáncer.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital la meta es resolver la urgencia sin perder el orden: confirmar, estadificar y presentar el caso. En la consulta, vigilar y cuidar lo que dejó el tratamiento.',
    parametros: [
      'Biopsia: fecha, resultado completo y quién le da seguimiento',
      'Pruebas del tumor pedidas: MMR en todos; las demás según el sitio',
      'TAC de tórax, abdomen y pelvis; resonancia si es de recto',
      'Peso, porcentaje perdido y lo que come cada día',
      'Hemoglobina, ferritina, ACE, función renal y hepática',
      'Distensión, gases y evacuaciones si el tumor estrecha',
      'Historia familiar de tres generaciones'
    ],
    criterios_uci_general: 'Peritonitis, obstrucción con ciego de 12 cm o más, hemorragia con choque, fiebre con neutrófilos bajos, o tos al beber en cáncer de esófago.',
    criterios_tips_general: 'Antes del alta: ¿ya sabe el diagnóstico?, ¿tiene cita con oncología y cirugía?, ¿quién recogerá la patología?, ¿a qué familiar hay que estudiar?',
    criterios_trasplante_general: 'Equipo oncológico: todos. Cirugía de hígado: metástasis hepáticas. Genética: MMR alterado, menor de 50 años o familia afectada. Nutrición: esófago y estómago. Paliativos: enfermedad avanzada, desde el inicio.',
    prevencion: 'Tratar <em>H. pylori</em>. Dejar tabaco y alcohol. Peso sano y ejercicio. Vacuna contra VPH. Tamizaje colorrectal a tiempo. Vigilar el Barrett.'
  }
};

export const compCites = {
  'Cáncer de esófago: confirmar y estadificar': { definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1] },
  'Cáncer de esófago temprano': { criterios_dx: [1], tx_intervencionista: [1] },
  'Adenocarcinoma de esófago o de la unión, avanzado pero operable': { criterios_dx: [1], laboratorio: [1, 9], tx_farmacologico: [1, 2], criterios_tips: [1, 2], pronostico: [2] },
  'Carcinoma escamoso de esófago, localizado': { criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], pronostico: [1] },
  'Cáncer de esófago con metástasis o que no se puede operar': { criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1, 2], pronostico: [1] },
  'Cáncer gástrico: confirmar y estadificar': { fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3, 5], criterios_dx: [3], laboratorio: [3, 4], imagen: [3], prevencion: [3, 4] },
  'Cáncer gástrico temprano': { criterios_dx: [3, 4], laboratorio: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4] },
  'Cáncer gástrico operable': { criterios_dx: [3], laboratorio: [3, 9], tx_farmacologico: [3, 4, 6], tx_intervencionista: [3, 4], criterios_tips: [3, 4], criterios_trasplante: [3] },
  'Cáncer gástrico con metástasis': { criterios_dx: [3], laboratorio: [3, 9], tx_medico: [3], tx_farmacologico: [3, 4], tx_intervencionista: [3, 4], criterios_trasplante: [3] },
  'Cáncer gástrico difuso hereditario': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_tips: [5], criterios_trasplante: [5] },
  'Dumping y carencias después de la gastrectomía': { definicion: [18], fisiopatologia: [18], epidemiologia: [18], factores_riesgo: [18], clinica: [18], criterios_dx: [18], laboratorio: [4, 18], tx_medico: [18], tx_farmacologico: [3, 18], tx_intervencionista: [18] },
  'Síntomas que sugieren cáncer colorrectal': { epidemiologia: [9], criterios_dx: [14], laboratorio: [9, 14], tx_medico: [14], criterios_tips: [14] },
  'Pólipo extirpado que resultó cáncer (pT1)': { fisiopatologia: [7], criterios_dx: [7, 8], laboratorio: [7, 8], tx_medico: [7], tx_intervencionista: [7, 8], criterios_tips: [7], criterios_trasplante: [7] },
  'Cáncer de colon sin metástasis': { epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_farmacologico: [9], criterios_tips: [9] },
  'Cáncer de recto sin metástasis': { definicion: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], tx_farmacologico: [8], tx_intervencionista: [8], criterios_uci: [10], criterios_tips: [8], criterios_trasplante: [8] },
  'Obstrucción por cáncer colorrectal': { definicion: [11], clinica: [10], criterios_dx: [10], laboratorio: [10], imagen: [11], tx_farmacologico: [10], tx_intervencionista: [10, 11], criterios_uci: [10], criterios_tips: [10, 11], criterios_trasplante: [8], pronostico: [11] },
  'Perforación por cáncer colorrectal': { definicion: [10], fisiopatologia: [10, 11], clinica: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [10, 11], tx_farmacologico: [10], tx_intervencionista: [10], criterios_uci: [10], criterios_tips: [9], pronostico: [11] },
  'Cáncer colorrectal con metástasis': { criterios_dx: [13], laboratorio: [13], tx_farmacologico: [12, 13], tx_intervencionista: [12, 13], criterios_tips: [12, 13], criterios_trasplante: [13], pronostico: [7] },
  'Cáncer colorrectal hereditario y antes de los 50 años': { definicion: [15, 16], epidemiologia: [15, 17], clinica: [15, 17], criterios_dx: [15, 17], laboratorio: [15, 17], tx_medico: [15], tx_farmacologico: [15], tx_intervencionista: [15, 16], criterios_uci: [17], criterios_tips: [15], criterios_trasplante: [15, 16, 23] },
  'Vigilancia después de curar el cáncer colorrectal': { epidemiologia: [9], criterios_dx: [8, 9], laboratorio: [9], imagen: [9], tx_medico: [9], criterios_tips: [8], criterios_trasplante: [9] },
  'Síndrome de resección anterior baja (LARS)': { definicion: [19], fisiopatologia: [19], epidemiologia: [19], factores_riesgo: [19], clinica: [19], criterios_dx: [19], tx_medico: [19], tx_farmacologico: [19], tx_intervencionista: [19], criterios_tips: [19] },
  'Tumor del estroma gastrointestinal (GIST)': { fisiopatologia: [20], epidemiologia: [20], factores_riesgo: [20], clinica: [20], criterios_dx: [20], laboratorio: [20], imagen: [20], tx_medico: [20], tx_farmacologico: [20], tx_intervencionista: [20], criterios_tips: [20], criterios_trasplante: [20] },
  'Tumor neuroendocrino digestivo': { epidemiologia: [21], factores_riesgo: [21], clinica: [21], criterios_dx: [21], laboratorio: [21], imagen: [21], tx_farmacologico: [21], tx_intervencionista: [21], criterios_tips: [21] },
  'Cáncer de ano': { definicion: [22], epidemiologia: [22], factores_riesgo: [22], clinica: [22], criterios_dx: [22], laboratorio: [22], imagen: [22], tx_farmacologico: [22], tx_intervencionista: [22], criterios_tips: [22], criterios_trasplante: [22], prevencion: [22] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Primero la carne, luego el puré, ahora el agua', p: 'Cáncer de esófago', desc: 'Endoscopia con biopsia, sin probar antes un tratamiento.' },
  { s: 'Tose cada vez que bebe', p: 'Fístula entre esófago y tráquea', desc: 'Suspender la vía oral y pedir TAC. Stent cubierto.' },
  { s: 'Ganglio duro arriba de la clavícula izquierda', p: 'Cáncer gástrico con metástasis', desc: 'Biopsiar el ganglio. Pedir HER2, PD-L1 y MMR.' },
  { s: 'Hombre mayor con ferritina baja y colon «ya lo revisan luego»', p: 'Cáncer del colon derecho', desc: 'Colonoscopia ahora. El hierro no cierra el caso.' },
  { s: '«Hemorroides» que no mejoran en semanas', p: 'Cáncer de recto o de ano', desc: 'Tacto, anoscopia y biopsia de lo que se vea raro.' },
  { s: 'No pasa gases y el ciego mide 12 cm', p: 'Colon a punto de romperse', desc: 'Cirugía o descompresión hoy.' },
  { s: 'Tiembla y se confunde dos horas después de comer; le quitaron el estómago', p: 'Dumping tardío', desc: 'Medir la glucosa en ese momento.' }
];

export const escalaRefs = {
  'Estadio del cáncer de colon y qué sigue (calculadora disponible)': [9],
  'FIT en quien ya tiene síntomas (calculadora disponible)': [14, 17],
  'Cáncer superficial de esófago o estómago (calculadora disponible)': [1, 3, 4],
  'Pólipo con cáncer pT1 (calculadora disponible)': [7, 8],
  'Cáncer de recto: qué sigue tras la resonancia (calculadora disponible)': [8],
  'Obstrucción o perforación por cáncer (calculadora disponible)': [10, 11],
  'Colon-recto con metástasis: primera línea (calculadora disponible)': [12, 13],
  'Dumping: temprano o tardío (calculadora disponible)': [18],
  'Puntaje LARS tras cirugía de recto (calculadora disponible)': [19],
  'Grado de los tumores neuroendocrinos (OMS)': [21]
};
export const escalaCalc = {
  'Estadio del cáncer de colon y qué sigue (calculadora disponible)': 'neoColon',
  'FIT en quien ya tiene síntomas (calculadora disponible)': 'neoFit',
  'Cáncer superficial de esófago o estómago (calculadora disponible)': 'neoTemprano',
  'Pólipo con cáncer pT1 (calculadora disponible)': 'neoPolipo',
  'Cáncer de recto: qué sigue tras la resonancia (calculadora disponible)': 'neoRecto',
  'Obstrucción o perforación por cáncer (calculadora disponible)': 'neoUrgencia',
  'Colon-recto con metástasis: primera línea (calculadora disponible)': 'neoMetastasis',
  'Dumping: temprano o tardío (calculadora disponible)': 'neoDumping',
  'Puntaje LARS tras cirugía de recto (calculadora disponible)': 'neoLars'
};

export const compGroups = [
  { title: 'Esófago', items: ['Cáncer de esófago: confirmar y estadificar', 'Cáncer de esófago temprano', 'Adenocarcinoma de esófago o de la unión, avanzado pero operable', 'Carcinoma escamoso de esófago, localizado', 'Cáncer de esófago con metástasis o que no se puede operar'] },
  { title: 'Estómago', items: ['Cáncer gástrico: confirmar y estadificar', 'Cáncer gástrico temprano', 'Cáncer gástrico operable', 'Cáncer gástrico con metástasis', 'Cáncer gástrico difuso hereditario', 'Dumping y carencias después de la gastrectomía'] },
  { title: 'Colon y recto: del síntoma al tratamiento', items: ['Síntomas que sugieren cáncer colorrectal', 'Pólipo extirpado que resultó cáncer (pT1)', 'Cáncer de colon sin metástasis', 'Cáncer de recto sin metástasis', 'Cáncer colorrectal con metástasis', 'Cáncer colorrectal hereditario y antes de los 50 años'] },
  { title: 'Colon y recto: urgencias', items: ['Obstrucción por cáncer colorrectal', 'Perforación por cáncer colorrectal'] },
  { title: 'Colon y recto: después del tratamiento', items: ['Vigilancia después de curar el cáncer colorrectal', 'Síndrome de resección anterior baja (LARS)'] },
  { title: 'Otros tumores del tubo digestivo', items: ['Tumor del estroma gastrointestinal (GIST)', 'Tumor neuroendocrino digestivo', 'Cáncer de ano'] }
];

export const complicacionesIntro = 'Veinticuatro fichas en seis grupos. Si hay distensión o peritonitis, empezar por «urgencias». El tamizaje de quien no tiene síntomas está en «Tamizaje oncológico». Los fármacos contra el cáncer los indica y ajusta oncología.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Sospechar, ver y biopsiar. Después, estadificar. Ningún marcador en sangre sustituye la biopsia.';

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
  root: { title: 'Sospecha de cáncer digestivo', color: '#7a4a2b', target: 'definicion' },
  branches: [
    { title: 'Esófago', sub: 'Disfagia que avanza', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Endoscopia y biopsia', sub: '¿Escamoso o adenocarcinoma?', color: '#8c3a34', target: 'diagnostico' }
    ] },
    { title: 'Estómago', sub: 'Peso, saciedad, anemia', color: '#8a5a1e', target: 'complicaciones', leaves: [
      { title: 'De 5 a 8 biopsias', sub: 'Tratar H. pylori', color: '#8a5a1e', target: 'diagnostico' }
    ] },
    { title: 'Colon y recto', sub: 'Sangre, anemia, cambio de ritmo', color: '#5a4a7a', target: 'complicaciones', leaves: [
      { title: 'Colonoscopia completa', sub: 'MMR en todos', color: '#5a4a7a', target: 'diagnostico' },
      { title: 'Obstruido o perforado', sub: 'Cirugía primero', color: '#a8562a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [9], laboratorio: [3, 8, 9, 14], no_invasivos: [1, 3, 8, 20], imagen: [1, 3, 7, 8, 9, 13, 22] };
export const clasificacionCite = [3, 9, 13];
export const seguimientoCite = [9, 10, 13];
export const figurasDefinicion = ['capas'];
export const figurasClasificacion = ['obstruccion', 'biomarcadores'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const ROJO = '#8c3a34', NARANJA = '#a8562a', AZUL = '#3d5a73', MORADO = '#5a4a7a', AMBAR = '#8a6a2e', VERDE = '#3f6b52';

const capa = (y, h, op, nombre) => `<rect x="6" y="${y}" width="286" height="${h}" fill="${AMBAR}" opacity="${op}"/>
      <text x="14" y="${y + h / 2 + 5}" font-size="14" fill="var(--ink)">${nombre}</text>`;
const tumor = (x, y2, color, t) => `<rect x="${x}" y="30" width="26" height="${y2 - 30}" rx="11" fill="${color}"/>
      <text x="${x + 13}" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>`;
const paso = (y, color, pregunta, si, fuerte) => `<rect x="6" y="${y}" width="468" height="62" rx="8" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="6" y="${y}" width="8" height="62" rx="4" fill="${color}"/>
      <text x="26" y="${y + 25}" font-size="15" font-weight="700" fill="var(--ink)">${pregunta}</text>
      <text x="26" y="${y + 48}" font-size="14" fill="var(--ink)">${si} <tspan font-weight="700">${fuerte}</tspan></text>`;

export const figuras = {
  'capas': {
    titulo: 'Qué tan hondo llegó: la T del colon',
    fuente: 'Pericay et al. 2024; Kinugasa et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="nd-ct nd-cd">
      <title id="nd-ct">Profundidad del tumor en la pared del colon</title>
      <desc id="nd-cd">T1 llega a la submucosa; T2 al músculo; T3 pasa el músculo; T4 atraviesa la cubierta externa o invade otro órgano. T1 favorable puede bastar con endoscopia. T1 y T2 sin ganglios son estadio I; T3 y T4 sin ganglios, estadio II. Cualquier T con ganglios es estadio III.</desc>
      ${capa(30, 34, .16, 'Mucosa')}
      ${capa(64, 40, .28, 'Submucosa')}
      ${capa(104, 50, .42, 'Músculo')}
      ${capa(154, 44, .22, 'Grasa')}
      <path d="M6 198 H292" stroke="var(--ink)" stroke-width="3"/>
      <text x="14" y="220" font-size="13.5" fill="var(--ink-dim)">Cubierta externa</text>
      ${tumor(120, 86, VERDE, 'T1')}
      ${tumor(162, 134, AZUL, 'T2')}
      ${tumor(204, 180, NARANJA, 'T3')}
      ${tumor(246, 214, ROJO, 'T4')}
      <text x="306" y="52" font-size="14.5" font-weight="700" fill="var(--ink)">T1 favorable</text>
      <text x="306" y="71" font-size="13.5" fill="var(--ink)">Endoscopia</text>
      <text x="306" y="104" font-size="14.5" font-weight="700" fill="var(--ink)">T1 o T2: estadio I</text>
      <text x="306" y="123" font-size="13.5" fill="var(--ink)">Cirugía sola</text>
      <text x="306" y="156" font-size="14.5" font-weight="700" fill="var(--ink)">T3 o T4: estadio II</text>
      <text x="306" y="175" font-size="13.5" fill="var(--ink)">Cirugía; a veces</text>
      <text x="306" y="192" font-size="13.5" fill="var(--ink)">quimioterapia</text>
      <rect x="6" y="238" width="468" height="84" rx="8" fill="var(--panel)" stroke="var(--line)"/>
      <circle cx="34" cy="264" r="9" fill="${MORADO}"/><circle cx="56" cy="274" r="9" fill="${MORADO}"/>
      <text x="80" y="265" font-size="14.5" font-weight="700" fill="var(--ink)">Con ganglios: estadio III</text>
      <text x="80" y="285" font-size="13.5" fill="var(--ink)">Sin importar la T. Cirugía y quimioterapia.</text>
      <text x="80" y="308" font-size="13.5" fill="var(--ink)">Contar 12 ganglios o más para estar seguro.</text>
    </svg>`
  },
  'obstruccion': {
    titulo: 'Colon tapado por un tumor: el sitio decide',
    fuente: 'Pisano et al. 2018; Mikalonis et al. 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="nd-ot nd-od">
      <title id="nd-ot">Conducta según el sitio de la obstrucción</title>
      <desc id="nd-od">Lado derecho: colectomía derecha con unión. Lado izquierdo: resección con unión si el riesgo es bajo, Hartmann si es alto, stent si es paliativo. Recto bajo: estoma sin quitar el tumor. Ciego de 12 centímetros o más: riesgo de perforación.</desc>
      <path d="M150 206 V80 C150 56 164 48 186 52 C226 62 258 62 292 46 C316 38 328 50 328 74 V180 C328 208 308 212 288 208 C262 204 246 212 244 236 V270" fill="none" stroke="var(--ink-dim)" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M150 206 V80 C150 56 164 48 186 52 C226 62 258 62 292 46 C316 38 328 50 328 74 V180 C328 208 308 212 288 208 C262 204 246 212 244 236 V270" fill="none" stroke="var(--panel)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="150" cy="120" r="16" fill="${AZUL}"/><text x="150" y="126" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">1</text>
      <circle cx="328" cy="140" r="16" fill="${NARANJA}"/><text x="328" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">2</text>
      <circle cx="244" cy="262" r="16" fill="${MORADO}"/><text x="244" y="268" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">3</text>
      <text x="6" y="92" font-size="14.5" font-weight="700" fill="var(--ink)">1. Derecho</text>
      <text x="6" y="111" font-size="13.5" fill="var(--ink)">Quitar el lado</text>
      <text x="6" y="128" font-size="13.5" fill="var(--ink)">derecho y unir</text>
      <text x="6" y="190" font-size="14.5" font-weight="700" fill="var(--ink)">Ciego 12 cm</text>
      <text x="6" y="209" font-size="13.5" fill="var(--ink)">o más: puede</text>
      <text x="6" y="226" font-size="13.5" fill="var(--ink)">romperse hoy</text>
      <text x="354" y="86" font-size="14.5" font-weight="700" fill="var(--ink)">2. Izquierdo</text>
      <text x="354" y="106" font-size="13.5" fill="var(--ink)">Riesgo bajo:</text>
      <text x="354" y="123" font-size="13.5" fill="var(--ink)">quitar y unir</text>
      <text x="354" y="146" font-size="13.5" fill="var(--ink)">Riesgo alto:</text>
      <text x="354" y="163" font-size="13.5" fill="var(--ink)">Hartmann</text>
      <text x="354" y="186" font-size="13.5" fill="var(--ink)">Sin cura: stent</text>
      <rect x="6" y="294" width="468" height="70" rx="8" fill="var(--panel)" stroke="var(--line)"/>
      <text x="20" y="320" font-size="14.5" font-weight="700" fill="var(--ink)">3. Recto bajo: estoma, sin quitar el tumor</text>
      <text x="20" y="344" font-size="13.5" fill="var(--ink)">Primero se estadifica. El stent aquí no se recomienda.</text>
    </svg>`
  },
  'biomarcadores': {
    titulo: 'Colon-recto con metástasis: el orden de las preguntas',
    fuente: 'Morris et al. 2023; Yoshino et al. 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="nd-bt nd-bd">
      <title id="nd-bt">Preguntas para elegir la primera línea</title>
      <desc id="nd-bd">Primero, si las metástasis se pueden resecar, valorar cirugía. Segundo, si el MMR es deficiente, pembrolizumab. Tercero, si RAS está mutado o el tumor es derecho, quimioterapia con bevacizumab. Cuarto, si es izquierdo con RAS y BRAF normales, quimioterapia con anti-EGFR. Quinto, BRAF V600E tras una línea: encorafenib con cetuximab.</desc>
      ${paso(6, VERDE, '1. ¿Se pueden resecar?', 'Sí:', 'valorar cirugía')}
      ${paso(80, MORADO, '2. ¿MMR deficiente?', 'Sí:', 'pembrolizumab')}
      ${paso(154, AZUL, '3. ¿RAS mutado o lado derecho?', 'Quimioterapia con', 'bevacizumab')}
      ${paso(228, NARANJA, '4. ¿Izquierdo, RAS y BRAF normales?', 'Quimioterapia con', 'anti-EGFR')}
      ${paso(302, ROJO, '5. ¿BRAF V600E, ya tratado?', 'Encorafenib con', 'cetuximab')}
    </svg>`
  }
};
