// topics/cancer-mama/content.js - Cáncer de mama para el internista: del síntoma al diagnóstico, subtipo, etapa, efectos del tratamiento y recaída.
//
// Alcance: síntoma en la mama, biopsia, subtipo, etapa, ideas generales del tratamiento, efectos adversos que llegan a medicina interna,
//   seguimiento, enfermedad metastásica, embarazo, mujer joven, hombre y persona mayor.
//   Fuera, porque tienen su tema: tamizaje y vigilancia de alto riesgo (tamizaje-oncologico), compresión medular (urgencias-oncologicas),
//   antraciclinas, capecitabina e inmunoterapia (toxicidad-quimio-radioterapia), dolor óseo (soporte-sintomas-cancer), bochornos y síndrome
//   genitourinario (salud-mujer-climaterio), fiebre y neutropenia (infecciones-neutropenico-trasplantado).
//
// Fuentes: [1] PRONAM 2026, [2] consenso mexicano temprano, [3] metastásico y [4] poblaciones especiales, [5] y [6] SEOM temprano y avanzado,
//   [7] AGO 2026, [8] ABC 6 y 7, [9] crisis visceral 2024, [10] ESMO panasiática 2024, [11] neumonitis por T-DXd 2023, [12] hueso 2025,
//   [13] ESMO corazón 2020, [14] cáncer inflamatorio 2018, [15] CPIC tamoxifeno 2018, [16] tamoxifeno y endometrio 2020, [17] secreción 2019,
//   [18] mastalgia 2026, [19] nódulo por edad 2022, [20] inhibidores de CDK4/6 2026, [21] linfedema 2023, [22] CYP2D6 y antidepresivos 2011.
//
// Avisos de lectura:
//   - Triple negativo T1c: [1] p. 15 acepta operar primero hasta T1c, pero en su sección de triple negativo pide neoadyuvancia desde T1c.
//     [7] la recomienda desde 1 cm. [2] dice que el corte no es categórico. Se muestran las dos posturas.
//   - BRCA y cirugía conservadora: [2] la da como contraindicación relativa; [1] la acepta con radioterapia. Se muestran las dos.
//   - Estudios de extensión: [1] los pide desde IIB; [5] desde III. Se usa [1], por ser la norma nacional.
//   - Neumonitis por T-DXd: [3] suspende de forma definitiva desde grado 2. [11] coincide.
//   - Denosumab o bisfosfonato: [12] deja elegir. Al suspender denosumab hay que dar otro antirresortivo.
//   - Fluoxetina y paroxetina: [22] reconoce que los estudios de desenlace no coinciden. La recomendación de evitarlos es de [15] y [22].
//   - [18] y [19] son revisiones narrativas: sostienen el orden del estudio, no una cifra propia.
export const meta = {
  id: 'cancer-mama',
  titulo: 'Cáncer de mama',
  accent: '#9a3f68'
};

export const definicionText = `<p style="margin:0 0 14px;">Es la primera causa de muerte por cáncer en las mujeres mexicanas. La mediana de edad al diagnóstico es de 52 años, y hasta 17.5 % tiene menos de 40. Entre 64 y 72.8 % se diagnostica en etapas II y III.</p>
<p style="margin:0 0 14px;">Tres reglas cambian el pronóstico. <strong>Un cambio en la mama que dura más de 3 semanas se estudia</strong>, a cualquier edad. <strong>Una mastografía normal no descarta un nódulo que se palpa.</strong> <strong>El diagnóstico se hace con aguja de corte</strong>, no operando primero.</p>
<p style="margin:0;">El internista la verá después: trombosis con tamoxifeno, fractura con inhibidor de aromatasa, corazón débil con trastuzumab, neumonitis con un fármaco nuevo o una recaída años más tarde. Aquí se aprende a reconocerlo. El tratamiento del cáncer lo dirige oncología.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Consejo de Salubridad General. Protocolo Nacional de Atención Médica (PRONAM): cáncer de mama. México; 6 de marzo de 2026. https://pronamsalud.csg.gob.mx/pronam-cancer-de-mama.pdf',
  'Bargalló-Rocha JE, et al. Consenso Mexicano de Cáncer de Mama 2025: manejo del cáncer de mama temprano. Gac Mex Oncol. 2026;25(1):29. doi:10.24875/j.gamo.25000100',
  'Cervantes-Sánchez G, et al. Consenso Mexicano de Cáncer de Mama 2025: cáncer de mama metastásico recurrente. Gac Mex Oncol. 2025;24(4):159. doi:10.24875/j.gamo.25000092',
  'Torrecillas-Torres L, et al. Consenso Mexicano de Cáncer de Mama 2025: poblaciones especiales. Gac Mex Oncol. 2026;25(2):98. doi:10.24875/j.gamo.25000094',
  'de la Peña FA, Novoa SA, Gregori JG, Cortijo LG, Carrasco FH, Martínez Martínez MT, et al. SEOM-GEICAM-SOLTI clinical guidelines for early-stage breast cancer (UPDATE 2025). Clin Transl Oncol. 2026;28(1):105-125. doi:10.1007/s12094-025-04139-x',
  'Garcia-Saenz JA, Lopez-Barajas IB, Echavarria I, Gonzalez CH, Vila MM, Antón FM, et al. SEOM-GEICAM-SOLTI clinical guidelines in advanced breast cancer (UPDATE 2025). Clin Transl Oncol. 2026;28(1):126-147. doi:10.1007/s12094-025-04102-w',
  'Park-Simon TW, Müller V, Albert US, Banys-Paluchowski M, Bartsch R, Bauerfeind I, et al. AGO Recommendations for the Diagnosis and Treatment of Patients with Early Breast Cancer: Update 2026. Breast Care (Basel). 2026;21(4):307-323. doi:10.1159/000551512',
  'Cardoso F, Paluch-Shimon S, Schumacher-Wulf E, Matos L, Gelmon K, Aapro MS, et al. 6th and 7th International consensus guidelines for the management of advanced breast cancer (ABC guidelines 6 and 7). Breast. 2024;76:103756. doi:10.1016/j.breast.2024.103756',
  'Andrade MO, Bonadio RRDCC, Diz MDPE, Testa L. Visceral crisis in metastatic breast cancer: an old concept with new perspectives. Clinics (Sao Paulo). 2024;79:100362. doi:10.1016/j.clinsp.2024.100362',
  'Park KH, Loibl S, Sohn J, Park YH, Jiang Z, Tadjoedin H, et al. Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with early breast cancer. ESMO Open. 2024;9(5):102974. doi:10.1016/j.esmoop.2024.102974',
  'Wekking D, Porcu M, Pellegrino B, Lai E, Mura G, Denaro N, et al. Multidisciplinary clinical guidelines in proactive monitoring, early diagnosis, and effective management of trastuzumab deruxtecan (T-DXd)-induced interstitial lung disease (ILD) in breast cancer patients. ESMO Open. 2023;8(6):102043. doi:10.1016/j.esmoop.2023.102043',
  'Hadji P, Aapro M, Al-Dagri N, Alokail M, Biver E, Body JJ, et al. Management of aromatase inhibitor-associated bone loss (AIBL) in women with hormone-sensitive breast cancer: An updated joint position statement of the IOF, CABS, ECTS, IEG, ESCEO, IMS, and SIOG. J Bone Oncol. 2025;53:100694. doi:10.1016/j.jbo.2025.100694',
  'Curigliano G, Lenihan D, Fradley M, Ganatra S, Barac A, Blaes A, et al. Management of cardiac disease in cancer patients throughout oncological treatment: ESMO consensus recommendations. Ann Oncol. 2020;31(2):171-190. doi:10.1016/j.annonc.2019.10.023',
  'Ueno NT, Espinosa Fernandez JR, Cristofanilli M, Overmoyer B, Rea D, Berdichevski F, et al. International Consensus on the Clinical Management of Inflammatory Breast Cancer from the Morgan Welch Inflammatory Breast Cancer Research Program 10th Anniversary Conference. J Cancer. 2018;9(8):1437-1447. doi:10.7150/jca.23969',
  'Goetz MP, Sangkuhl K, Guchelaar HJ, Schwab M, Province M, Whirl-Carrillo M, et al. Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6 and Tamoxifen Therapy. Clin Pharmacol Ther. 2018;103(5):770-777. doi:10.1002/cpt.1007',
  'Emons G, Mustea A, Tempfer C. Tamoxifen and Endometrial Cancer: A Janus-Headed Drug. Cancers (Basel). 2020;12(9):2535. doi:10.3390/cancers12092535',
  'Panzironi G, Pediconi F, Sardanelli F. Nipple discharge: The state of the art. BJR Open. 2019;1(1):20180016. doi:10.1259/bjro.20180016',
  'Rizk M, Mokbel K. Mastalgia: A contemporary narrative review of evaluation and management. J Family Med Prim Care. 2026;15(8):2692-2696. doi:10.4103/jfmpc.jfmpc_928_26',
  'Malherbe F, Nel D, Molabe H, Cairncross L, Roodt L. Palpable breast lumps: An age-based approach to evaluation and diagnosis. S Afr Fam Pract (2004). 2022;64(1):e1-e5. doi:10.4102/safp.v64i1.5571',
  'Shrivastava N, Gaonkar SL, Shaik Mahammad F. Safety-guided selection of CDK4/6 inhibitors in HR+/HER2- metastatic breast cancer: toxicity profiles, dose modification, and clinical risk-benefit considerations. Ther Adv Drug Saf. 2026;17:20420986261454205. doi:10.1177/20420986261454205',
  'Donahue PMC, MacKenzie A, Filipovic A, Koelmeyer L. Advances in the prevention and treatment of breast cancer-related lymphedema. Breast Cancer Res Treat. 2023;200(1):1-14. doi:10.1007/s10549-023-06947-7',
  'de Souza JA, Olopade OI. CYP2D6 genotyping and tamoxifen: an unfinished story in the quest for personalized medicine. Semin Oncol. 2011;38(2):263-273. doi:10.1053/j.seminoncol.2011.01.002'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Obliga a estudiar pronto', tituloB: 'Orienta a algo benigno, después de estudiar',
      compensada: 'Nódulo duro, de bordes irregulares, fijo o sin dolor, sobre todo después de la menopausia. Piel roja, con úlcera, hundida o como cáscara de naranja. Pezón que se retrae o se descama. Secreción con sangre, de un solo lado. Ganglio en la axila.',
      descompensada: 'Dolor en las dos mamas que va y viene con la menstruación, con exploración normal. Secreción verde o lechosa, de varios conductos, que solo sale al apretar. Nódulo móvil y liso en una joven: suele ser fibroadenoma, pero necesita ultrasonido.'
    },
    laboratorio: [
      { prueba: 'Biopsia con aguja de corte', utilidad: 'Es la que hace el diagnóstico. Sensibilidad de 97 a 99 %.' },
      { prueba: 'Receptores de estrógeno y progesterona, HER2 y Ki-67', utilidad: 'En todo carcinoma. Deciden el tratamiento.' },
      { prueba: 'HER2 con resultado 2+', utilidad: 'Es dudoso: se completa con hibridación in situ.' },
      { prueba: 'Biometría, función renal y hepática, fosfatasa alcalina y calcio', utilidad: 'Antes del tratamiento. Si están alterados, buscar metástasis.' },
      { prueba: 'Marcadores tumorales', utilidad: 'No se piden de rutina para buscar recaída en quien no tiene síntomas.' }
    ],
    no_invasivos: [
      { metodo: 'BI-RADS 0', interpretacion: 'Estudio incompleto', cutoff: 'Completar en 15 días o menos' },
      { metodo: 'BI-RADS 3', interpretacion: 'Probablemente benigno, menos de 2 %', cutoff: 'Control a 6 meses, solo si no hay signos ni síntomas' },
      { metodo: 'BI-RADS 4', interpretacion: '4A: 2 a 10 %. 4B: hasta 50 %. 4C: hasta 95 %', cutoff: 'Biopsia' },
      { metodo: 'BI-RADS 5', interpretacion: 'Más de 95 % de probabilidad de cáncer', cutoff: 'Biopsia' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido', hallazgos: 'Primero en la mujer joven y en el embarazo. Distingue quiste de sólido y guía la biopsia.' },
      { modalidad: 'Mastografía', hallazgos: 'En la mayor de 40 años con un nódulo, junto con el ultrasonido. Se puede hacer en el embarazo.' },
      { modalidad: 'Tomografía y gammagrama óseo, o PET-CT', hallazgos: 'Solo para buscar metástasis en etapa IIB o más, o con síntomas.' },
      { modalidad: 'Resonancia de cráneo', hallazgos: 'Solo con síntomas neurológicos.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El tamaño dice cuánto ha avanzado. El subtipo dice cómo se trata. Se necesitan los dos. Los cortes de Ki-67 y de receptor de progesterona son los del protocolo mexicano de 2026.',
    escalas: [
      { nombre: 'Reporte BI-RADS: qué sigue (calculadora disponible)', componentes: 'Categoría del reporte y presencia de un signo o síntoma.', formula: '0: completar. 1 y 2: benigno. 3: control a 6 meses. 4 y 5: biopsia. 6: cáncer ya confirmado.', interpretacion: 'Un signo sospechoso se estudia aunque el reporte sea 1, 2 o 3.' },
      { nombre: 'Subtipo por inmunohistoquímica (calculadora disponible)', componentes: 'Receptor de estrógeno, receptor de progesterona, HER2 y Ki-67.', formula: 'Hormonal con HER2 negativo. HER2 positivo, con o sin receptores hormonales. Triple negativo.', interpretacion: 'HER2 2+ no se clasifica hasta tener la hibridación.' },
      { nombre: '¿Necesita estudios de extensión? (calculadora disponible)', componentes: 'Tamaño, ganglios, síntomas y laboratorio.', formula: 'Sí: etapa IIB, más de 5 cm, ganglios palpables, síntomas o laboratorio alterado.', interpretacion: 'En T1 o T2 sin ganglios ni síntomas no se piden: retrasan el tratamiento y dan falsos positivos.' },
      { nombre: 'Hueso con inhibidor de aromatasa (calculadora disponible)', componentes: 'T más bajo de columna o cadera, y factores de riesgo.', formula: 'Antirresortivo con T menor de -2.0, o con dos factores de riesgo.', interpretacion: 'Los demás: ejercicio, calcio, vitamina D y repetir en 1 a 2 años.' },
      { nombre: 'Fracción de expulsión con trastuzumab (calculadora disponible)', componentes: 'Fracción previa, fracción actual y síntomas.', formula: 'Alerta: baja 10 puntos o más, o queda entre 40 y 49 %. Suspender: menos de 40 % o insuficiencia cardiaca.', interpretacion: 'Medir antes de iniciar y cada 3 meses.' },
      { nombre: '¿Qué vigilo con este fármaco? (calculadora disponible)', componentes: 'Fármaco que toma la paciente.', formula: 'Muestra qué medir, qué preguntar y qué es urgente.', interpretacion: 'No sustituye la ficha técnica ni al oncólogo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Nódulo que se palpa', color: '#8c2e3a', figura: 'nodulo',
      definicion: 'Todo nódulo se completa con tres pasos: exploración, imagen y, si es sólido o sospechoso, biopsia. Si los tres no coinciden, se sigue estudiando.',
      epidemiologia: 'La causa más frecuente en la mujer joven es el fibroadenoma. El riesgo de cáncer sube con la edad.',
      factores_riesgo: ['Posmenopausia', 'Familiar con cáncer de mama u ovario', 'Radioterapia en el tórax', 'Lesión con atipia previa', 'Alcohol y obesidad'],
      clinica: 'Preguntar desde cuándo, si crece, embarazo, hormonas y familia. Explorar las dos mamas, las axilas y el hueco sobre la clavícula, sentada y acostada.',
      criterios_dx: 'Más probable maligno: posmenopausia, un solo lado, sin dolor, sólido, irregular, fijo o con ganglios. Lo que no se resuelve en 3 semanas es sospechoso.',
      imagen: 'Menor de 35 años: ultrasonido primero. Desde los 40 años: mastografía y ultrasonido. Entre ambas edades, ultrasonido, y mastografía si hay sospecha.',
      dx_diferencial: 'Fibroadenoma, quiste, absceso, necrosis grasa tras un golpe y mastopatía.',
      tx_medico: 'Referir en menos de 10 días. Meta: biopsia y diagnóstico en menos de 60.',
      tx_intervencionista: 'Aguja de corte guiada por ultrasonido, aunque la mastografía sea normal.',
      criterios_tips: 'No decir «vuelva en 6 meses» a un nódulo nuevo sin imagen. No dar antibiótico ni antiinflamatorio en lugar de estudiar.',
      criterios_trasplante: 'Clínica de mama o cirugía oncológica.',
      algoritmo: ['Explorar', 'Ultrasonido o mastografía', '¿Sólido o sospechoso?', 'Aguja de corte', '¿Coinciden los tres?']
    },
    {
      nombre: 'Secreción por el pezón', color: '#8a6a2e',
      definicion: 'Más de 80 % de las mujeres la tiene alguna vez. Hay que separar la que preocupa de la que no.',
      epidemiologia: 'Cuando es sospechosa, la causa más frecuente es un papiloma benigno. Hay cáncer en 5 a 33 % de los casos, según la serie.',
      factores_riesgo: ['Más de 50 años', 'Mutación en BRCA', 'Cáncer previo en esa mama', 'Nódulo acompañante'],
      clinica: 'Sospechosa: sale sola, de un solo conducto, de un lado, y es transparente o con sangre. No sospechosa: verde o lechosa, de varios conductos o de ambos lados.',
      criterios_dx: 'La sospechosa se estudia siempre. La imagen normal no descarta cáncer.',
      imagen: 'Mastografía y ultrasonido. Si son normales y la secreción es sospechosa, valorar resonancia.',
      dx_diferencial: 'Lechosa en ambos lados: embarazo, fármacos o prolactina alta.',
      tx_intervencionista: 'Biopsia de la lesión visible. Si no hay lesión y persiste, cirugía de mama valora quitar el conducto.',
      criterios_tips: 'No apretar el pezón cada día para revisar: mantiene la secreción.',
      criterios_trasplante: 'Cirugía de mama, si sale sola, de un lado o con sangre.',
      algoritmo: ['¿Sale sola?', '¿Un conducto, un lado?', 'Color', 'Mastografía y ultrasonido', 'Biopsia']
    },
    {
      nombre: 'Dolor de mama', color: '#5a6b2f',
      definicion: 'El dolor solo, con exploración e imagen normales, casi nunca es cáncer: 1 a 2 % o menos.',
      clinica: 'Cíclico: ambas mamas, antes de la menstruación. No cíclico: un punto fijo. Tocar la pared del tórax: muchas veces duele ahí y no en la mama.',
      criterios_dx: 'Dolor difuso y cíclico con exploración normal: no necesita imagen. Dolor en un punto: sí.',
      imagen: 'En un punto fijo: ultrasonido antes de los 30 años; desde los 30, mastografía con o sin ultrasonido.',
      dx_diferencial: 'Costocondritis, herpes zóster, angina y dolor cervical irradiado.',
      tx_medico: 'Explicar que no es cáncer ya es tratamiento. Sostén con buen soporte.',
      tx_farmacologico: 'Diclofenaco en gel si el dolor es de un punto. Revisar hormonas y otros fármacos que lo causen.',
      criterios_tips: 'No recetar tamoxifeno para dolor de mama desde la consulta general.',
      algoritmo: ['¿Hay nódulo?', '¿Cíclico?', 'Tocar la pared del tórax', 'Imagen si es un punto', 'Explicar']
    },
    {
      nombre: 'Mama roja: infección o cáncer', color: '#b0413e',
      definicion: 'El cáncer inflamatorio se parece a una mastitis. Avanza en semanas y es de los más agresivos.',
      clinica: 'Mama que crece rápido, con piel de naranja o pezón que se retrae. El color rojo puede faltar. No siempre hay nódulo.',
      criterios_dx: 'Cuadro clínico más biopsia que muestre carcinoma invasor. La biopsia de piel ayuda: encuentra tumor en los vasos linfáticos hasta en 75 %, pero si es normal no lo descarta.',
      imagen: 'Mastografía y ultrasonido de las dos mamas y las axilas. Después PET-CT o tomografía: es etapa avanzada desde el inicio.',
      dx_diferencial: 'Mastitis de la lactancia, absceso, celulitis y mastitis granulomatosa.',
      tx_medico: 'Si se trata como infección, citar en pocos días. Sin mejoría clara: imagen y biopsia, no otro antibiótico.',
      tx_intervencionista: 'Orden fijo: tratamiento sistémico, mastectomía radical modificada y radioterapia. No se opera primero ni se conserva la mama.',
      criterios_uci: 'Absceso con sepsis.',
      criterios_tips: 'No repetir antibióticos. Fuera de la lactancia, dudar desde el primer día.',
      criterios_trasplante: 'Oncología, esta semana.',
      algoritmo: ['Mama roja o hinchada', '¿Mejoró en días?', 'Imagen', 'Biopsia de mama y piel', 'Oncología']
    },
    {
      nombre: 'Biopsia y reporte de patología', color: '#3d5a73',
      definicion: 'El reporte decide el tratamiento. Conviene saber qué debe traer.',
      epidemiologia: 'Ductal: 70 a 80 %. Lobulillar: 5 a 15 %; suele tener varios focos, afectar las dos mamas y dar metástasis en meninges o en el tubo digestivo.',
      criterios_dx: 'Aguja de corte calibre 14 o más gruesa. Debe informar tipo, grado, receptores de estrógeno y progesterona, HER2 y Ki-67.',
      laboratorio: 'HER2: 0 y 1+ es negativo, 3+ es positivo y 2+ requiere hibridación. El tejido va a formol en menos de 1 hora, y ahí queda de 6 a 72 horas.',
      dx_diferencial: 'Carcinoma lobulillar in situ: pese a su nombre, es un marcador de riesgo en ambas mamas.',
      tx_medico: 'Si el resultado es benigno pero la imagen es muy sospechosa, no coinciden: repetir la biopsia.',
      tx_intervencionista: 'Biopsia quirúrgica solo si no coinciden los hallazgos, si la aguja no fue concluyente o si hay lesión de piel.',
      criterios_tips: 'No usar aspiración con aguja fina para el diagnóstico. No hacer biopsia quirúrgica de inicio.',
      algoritmo: ['Aguja de corte', 'Tipo y grado', 'Receptores', 'HER2', '¿Coincide con la imagen?']
    },
    {
      nombre: 'Subtipo: lo que manda', color: '#6b4a7a', figura: 'subtipos',
      definicion: 'Los receptores dicen qué fármaco funciona. Hay tres grupos en la práctica.',
      criterios_dx: '<strong>Hormonal, HER2 negativo:</strong> luminal A si Ki-67 es menor de 20 %; luminal B si es de 20 % o más. <strong>HER2 positivo:</strong> 3+ o hibridación positiva. <strong>Triple negativo:</strong> ninguno de los tres.',
      clinica: 'Hormonal: puede recaer muchos años después. Triple negativo: el mayor riesgo es en los primeros 2 a 3 años.',
      laboratorio: 'Triple negativo avanzado: medir también PD-L1. En HER2 negativo con alto riesgo o metástasis: BRCA.',
      tx_farmacologico: '<strong>Hormonal:</strong> tamoxifeno o inhibidor de aromatasa. <strong>HER2:</strong> trastuzumab, solo o con pertuzumab, más quimioterapia. <strong>Triple negativo:</strong> quimioterapia, con pembrolizumab en casos elegidos.',
      complementarios: 'HER2 bajo es 1+, o 2+ con hibridación negativa. En enfermedad metastásica ya tratada puede recibir trastuzumab deruxtecán.',
      criterios_tips: 'Un receptor de estrógeno de 1 a 9 % se comporta casi como negativo. Lo decide oncología.',
      algoritmo: ['Receptores hormonales', 'HER2', '¿2+? Hibridación', 'Ki-67', 'Subtipo']
    },
    {
      nombre: 'Etapa: a quién buscar metástasis', color: '#2f6f73',
      definicion: 'Buscar metástasis en todas no ayuda. Retrasa el tratamiento y encuentra lesiones que no lo son.',
      criterios_dx: 'Sí: etapa IIB o más, tumor mayor de 5 cm, ganglios palpables, laboratorio alterado o síntomas. No: tumor de hasta 5 cm, sin ganglios y sin síntomas.',
      laboratorio: 'Biometría, función renal y hepática, fosfatasa alcalina y calcio. Estradiol y hormona foliculoestimulante cerca de la menopausia.',
      clinica: 'Preguntar por dolor de hueso, falta de aire, pérdida de peso, ictericia y dolor de cabeza nuevo.',
      imagen: 'Tomografía de tórax, abdomen y pelvis con gammagrama óseo, o PET-CT.',
      complementarios: 'Ecocardiograma antes de antraciclina o de un fármaco contra HER2.',
      dx_diferencial: 'La guía española de 2025 pide estos estudios desde la etapa III. El protocolo mexicano, desde IIB.',
      criterios_tips: 'No pedir PET ni resonancia de cráneo «por si acaso».',
      algoritmo: ['Tamaño', 'Axila', 'Síntomas', 'Laboratorio', '¿Extensión?']
    },
    {
      nombre: 'Cirugía, ganglio y radioterapia', color: '#7a5a3e',
      definicion: 'Conservar la mama y dar radioterapia ofrece una supervivencia similar a la mastectomía.',
      criterios_dx: 'No se puede conservar: cáncer inflamatorio, piel muy afectada, microcalcificaciones extensas, imposibilidad de dar radioterapia o mala proporción entre tumor y mama.',
      tx_intervencionista: 'Axila sin ganglios palpables: ganglio centinela. Con 1 o 2 positivos, cirugía conservadora y radioterapia, se puede evitar la disección completa.',
      tx_medico: 'Radioterapia después de conservar la mama. Tras mastectomía: tumor de más de 5 cm, T4, o 4 ganglios o más; se valora con 1 a 3.',
      complementarios: 'Mayor de 65 a 70 años, con tumor pequeño, sin ganglios y hormonal: se puede omitir la radioterapia si tomará la terapia endocrina.',
      dx_diferencial: 'Mutación en BRCA: el consenso mexicano la da como contraindicación relativa para conservar. El protocolo nacional lo acepta con radioterapia. Se decide con la paciente.',
      seguimiento_ambulatorio: 'De 25 a 60 % queda con dolor crónico tras la cirugía. Preguntarlo y tratarlo como dolor neuropático.',
      criterios_tips: 'No decir que la mastectomía «cura más».',
      algoritmo: ['¿Se puede conservar?', 'Ganglio centinela', 'Margen negativo', 'Radioterapia', 'Preguntar por dolor']
    },
    {
      nombre: 'Tratamiento antes o después de operar', color: '#4f5f7a',
      definicion: 'Dar el tratamiento antes de la cirugía permite ver si el tumor responde, y con eso elegir lo que sigue.',
      criterios_dx: 'Se prefiere antes de operar: HER2 positivo o triple negativo mayor de 2 cm o con ganglios, enfermedad localmente avanzada y cáncer inflamatorio.',
      dx_diferencial: 'Triple negativo de 1 a 2 cm: el protocolo mexicano acepta operar primero en una sección y pide tratar antes en otra. La guía alemana de 2026 prefiere tratar antes desde 1 cm.',
      tx_farmacologico: '<strong>HER2:</strong> quimioterapia con trastuzumab y pertuzumab. Si queda tumor: trastuzumab emtansina. En total, 1 año. <strong>Triple negativo:</strong> quimioterapia con pembrolizumab. Si queda tumor: olaparib con BRCA, o capecitabina sin BRCA. <strong>Hormonal:</strong> terapia endocrina de 5 a 10 años; abemaciclib 2 años o ribociclib 3 años si el riesgo es alto.',
      complementarios: 'Hormonal temprano: una prueba genómica del tumor ayuda a decidir si la quimioterapia aporta algo.',
      tx_medico: 'Iniciar la quimioterapia posoperatoria antes de 60 días; en triple negativo, antes de 30.',
      criterios_tips: 'No retrasar el oncológico por controlar «perfecto» una glucosa o una presión. Se ajustan a la par.',
      algoritmo: ['Subtipo', 'Tamaño y ganglios', '¿Antes de operar?', 'Respuesta', 'Completar el año o los años']
    },
    {
      nombre: 'Carcinoma ductal in situ', color: '#8a5a6b',
      definicion: 'Células malignas que no han salido del conducto. No amenaza la vida por sí mismo, pero puede avanzar a cáncer invasor.',
      clinica: 'Casi siempre sin síntomas. Se descubre por microcalcificaciones en la mastografía.',
      criterios_dx: 'Biopsia. Si aparece invasión en la pieza, se trata como cáncer invasor.',
      tx_intervencionista: 'Cirugía conservadora con radioterapia, o mastectomía si es extenso.',
      tx_farmacologico: 'Con receptores positivos y mama conservada: tamoxifeno 20 mg al día por 5 años. También se ha usado 5 mg al día por 3 años. En posmenopausia, inhibidor de aromatasa.',
      dx_diferencial: 'La guía alemana lo ofrece como opción, no como regla. El consenso mexicano lo recomienda.',
      criterios_tips: 'No recibe quimioterapia. No pedir estudios para buscar metástasis.',
      pronostico: 'Muy bueno con tratamiento local.',
      algoritmo: ['Microcalcificaciones', 'Biopsia', '¿Hay invasión?', 'Cirugía', '¿Receptores? Endocrino']
    },
    {
      nombre: '¿A quién pedir panel genético?', color: '#6b5a2f',
      definicion: 'El resultado cambia la cirugía, los fármacos y la vigilancia de toda la familia.',
      criterios_dx: 'Cáncer antes de los 50 años, triple negativo, bilateral o en un hombre. Familia con cáncer de ovario, páncreas, próstata o gástrico. También si define la cirugía o el uso de olaparib.',
      laboratorio: 'Panel que incluya BRCA1, BRCA2, PALB2, TP53, PTEN, CDH1 y STK11, con consejo antes y después.',
      tx_medico: 'A toda paciente de 40 años o menos se le ofrece, sin importar el subtipo. Si no se hizo al inicio, se ofrece en el seguimiento.',
      tx_intervencionista: 'Retirar ovarios y trompas: entre los 35 y 40 años en BRCA1, y entre 40 y 45 en BRCA2. Reduce el riesgo cerca de 80 %.',
      tx_farmacologico: 'Olaparib en cáncer HER2 negativo de alto riesgo o metastásico con BRCA.',
      complementarios: 'Medicina interna atiende la menopausia temprana: hueso, corazón y síntomas.',
      criterios_tips: 'Una «variante de significado incierto» no es una mutación: no decide cirugías.',
      criterios_trasplante: 'Genética o clínica de mama.',
      algoritmo: ['Árbol familiar', '¿Cumple criterio?', 'Consejo previo', 'Panel', 'Avisar a la familia']
    },
    {
      nombre: 'Tamoxifeno', color: '#9a3f68', figura: 'endocrino',
      definicion: 'Bloquea el estrógeno en la mama, pero lo imita en el útero y en la coagulación. De ahí sus dos riesgos.',
      epidemiologia: 'El riesgo de cáncer de endometrio sube de 1.5 a 6.9 veces según el estudio. Antes de la menopausia es muy bajo.',
      factores_riesgo: ['Posmenopausia', 'Obesidad', 'Enfermedad previa del endometrio', 'Trombosis previa'],
      clinica: 'Bochornos. Alarma: sangrado vaginal después de la menopausia, pierna hinchada o falta de aire súbita.',
      criterios_dx: 'Todo sangrado posmenopáusico se estudia con ginecología: ultrasonido y biopsia de endometrio.',
      tx_farmacologico: '20 mg al día, de 5 a 10 años. <strong>Evitar fluoxetina, paroxetina y bupropión:</strong> frenan la enzima CYP2D6, que lo activa. Alternativas: venlafaxina o citalopram.',
      laboratorio: 'No hace falta el genotipo de CYP2D6 de rutina. Si ya se sabe que metaboliza poco, conviene otro tratamiento.',
      tx_medico: 'Confirmar que no está embarazada y usar anticonceptivo sin hormonas: es teratogénico.',
      criterios_uci: 'Sospecha de trombosis o de embolia pulmonar.',
      criterios_tips: 'No hacer ultrasonido vaginal cada año si no hay sangrado. No suspenderlo sin avisar a oncología.',
      algoritmo: ['¿Trombosis previa?', 'Revisar antidepresivo', 'Anticonceptivo sin hormonas', 'Preguntar por sangrado', 'Preguntar si lo toma']
    },
    {
      nombre: 'Inhibidores de aromatasa y hueso', color: '#5b4636',
      definicion: 'Letrozol, anastrozol y exemestano quitan casi todo el estrógeno. El hueso lo resiente desde el inicio.',
      factores_riesgo: ['T menor de -1.5', 'Edad avanzada', 'Menopausia antes de los 45 años', 'Familiar con osteoporosis', 'Peso bajo', 'Tabaco o alcohol en exceso', 'Esteroides por más de 6 meses'],
      clinica: 'Dolor de articulaciones y rigidez por la mañana. Bochornos y sequedad vaginal.',
      criterios_dx: 'Densitometría al iniciar. Tratar con T menor de -2.0, o con dos factores de riesgo. Usar el valor más bajo de columna o cadera.',
      laboratorio: 'Calcio, vitamina D y creatinina antes del antirresortivo.',
      tx_farmacologico: 'Ácido zoledrónico 4 mg intravenoso cada 6 meses, o denosumab 60 mg subcutáneo cada 6 meses. Oral: alendronato 70 mg o risedronato 35 mg por semana. Todas: ejercicio, calcio suficiente y vitamina D, de 800 a 2,000 UI al día.',
      tx_medico: 'Con T mayor de -2.0 y sin factores: repetir en 1 a 2 años. Con tratamiento: cada 2 años.',
      complementarios: 'En posmenopausia con alto riesgo de recaída, el bisfosfonato también previene recaídas, aunque el hueso esté bien.',
      criterios_uci: 'Dolor de espalda con debilidad: es compresión medular hasta demostrar lo contrario.',
      criterios_tips: '<strong>No suspender denosumab sin dar otro antirresortivo:</strong> hay rebote con fracturas de varias vértebras. No dar inhibidor de aromatasa solo a quien aún tiene ovarios activos: no funciona.',
      algoritmo: ['Densitometría', 'Factores de riesgo', '¿T menor de -2.0?', 'Antirresortivo', 'Repetir en 1 a 2 años']
    },
    {
      nombre: 'Inhibidores de CDK4/6', color: '#3f6b52',
      definicion: 'Palbociclib, ribociclib y abemaciclib se suman a la terapia endocrina. Cada uno tiene un efecto que lo distingue.',
      epidemiologia: 'Neutropenia grado 3 o 4: cerca de 60 a 66 % con palbociclib y ribociclib, y 20 % con abemaciclib. La fiebre con neutropenia es rara: menos de 2 %.',
      clinica: 'Abemaciclib: diarrea en 86 %, desde la primera semana, y trombosis en cerca de 5 %. Ribociclib: QT largo y daño del hígado.',
      criterios_dx: 'Ribociclib: detener si el QTc pasa de 480 ms, y suspender de forma definitiva si pasa de 500 o hay arritmia. Avisar a oncología.',
      laboratorio: 'Biometría basal, a mitad y al inicio de los primeros ciclos. Pruebas de hígado cada 2 semanas en los primeros 2 ciclos, después cada mes. Con ribociclib, además: electrocardiograma basal, al día 14 y al iniciar el ciclo 2, con potasio y magnesio.',
      tx_farmacologico: 'Diarrea: loperamida pronto y líquidos. Trombosis: anticoagular; a veces se puede seguir con abemaciclib. Los tres interactúan con inhibidores e inductores de CYP3A.',
      tx_medico: 'La neutropenia es distinta de la que da la quimioterapia: se corrige al pausar y rara vez necesita factor estimulante.',
      criterios_uci: 'Fiebre con neutrófilos bajos. Síncope con ribociclib. Falta de aire: pensar en embolia o neumonitis.',
      criterios_tips: 'Con ribociclib, no agregar ondansetrón, macrólidos, quinolonas ni otros que alarguen el QT sin revisarlo.',
      algoritmo: ['¿Cuál toma?', 'Biometría', 'QT si es ribociclib', 'Diarrea si es abemaciclib', 'Interacciones']
    },
    {
      nombre: 'Corazón y fármacos contra HER2', color: '#8c2e3a',
      definicion: 'Trastuzumab debilita el corazón. A diferencia de las antraciclinas, muchas veces se recupera al pausarlo.',
      epidemiologia: 'En 1 año, la fracción de expulsión baja en 1 de cada 10 pacientes sin antraciclina previa, y en 1 de cada 4 con ella.',
      factores_riesgo: ['Antraciclina previa', 'Cardiopatía o fracción baja', 'Edad avanzada', 'Hipertensión', 'Obesidad'],
      clinica: 'Casi siempre sin síntomas. Falta de aire, edema o taquicardia sin causa obligan a medir la fracción.',
      criterios_dx: 'Alerta: baja 10 puntos o más, o queda entre 40 y 49 %. Grave: menos de 40 %, o insuficiencia cardiaca.',
      laboratorio: 'Troponina y péptido natriurético: útiles si el riesgo es alto.',
      imagen: 'Ecocardiograma antes de iniciar, cada 3 meses y al terminar.',
      tx_farmacologico: 'Alerta: cardiología e iniciar inhibidor de la enzima convertidora o ARA-II, betabloqueador, o ambos. Grave: lo mismo y <strong>pausar el fármaco contra HER2</strong> hasta estabilizar.',
      tx_medico: 'Con baja leve y sin síntomas se puede continuar, junto con cardiología. Si se pausó, repetir la fracción en 3 a 6 semanas.',
      criterios_uci: 'Edema pulmonar o choque.',
      criterios_tips: 'No suspender por cuenta propia: cada pausa resta eficacia. No dar trastuzumab al mismo tiempo que antraciclina.',
      criterios_trasplante: 'Cardiología, de preferencia con experiencia en cáncer.',
      algoritmo: ['Ecocardiograma basal', 'Cada 3 meses', '¿Bajó 10 puntos?', 'Proteger el corazón', '¿Menos de 40 %? Pausar']
    },
    {
      nombre: 'Neumonitis por trastuzumab deruxtecán', color: '#4a6fa5', figura: 'neumonitis',
      definicion: 'Inflamación del pulmón que puede matar. Es la urgencia que no debe pasar por «bronquitis».',
      epidemiologia: 'De 10 a 20 % de las pacientes. Aparece a los 5.6 meses en promedio, y 97 % en el primer año.',
      factores_riesgo: ['Enfermedad pulmonar previa', 'Origen asiático', 'Dosis alta', 'Daño renal moderado o grave', 'Tabaco', 'Radioterapia en el tórax'],
      clinica: 'Tos seca, fiebre, cansancio o falta de aire. Puede no dar síntomas y verse solo en la tomografía.',
      criterios_dx: 'Imagen nueva compatible, sin otra causa. Grado 1: solo imagen. Grado 2: síntomas. Grado 3: oxígeno o limitación grave. Grado 4: amenaza la vida.',
      laboratorio: 'Biometría, gases, proteína C reactiva, cultivos y pruebas virales. Difusión de monóxido de carbono si se puede.',
      imagen: 'Tomografía de alta resolución el mismo día. De control: cada 9 a 12 semanas durante el tratamiento.',
      dx_diferencial: 'Infección, embolia, insuficiencia cardiaca, linfangitis por el cáncer y neumonitis por radioterapia.',
      tx_farmacologico: '<strong>Suspender desde la sospecha.</strong> Grado 2: prednisona 1 mg/kg al día o más, al menos 14 días, y bajar despacio. Grado 3 o 4: hospital y metilprednisolona de 500 a 1,000 mg al día por 3 días.',
      tx_medico: 'Grado 1: detener y dar prednisona 0.5 mg/kg al día o más; puede reiniciarse cuando la imagen se limpia por completo. Desde grado 2: no se vuelve a dar.',
      criterios_uci: 'Saturación baja o necesidad creciente de oxígeno.',
      criterios_tips: 'No esperar a que «pase el antibiótico» para llamar a oncología.',
      algoritmo: ['Tos o falta de aire', 'Suspender', 'Tomografía', 'Buscar infección', 'Esteroide']
    },
    {
      nombre: 'Linfedema del brazo', color: '#2f6f73',
      definicion: 'Hinchazón del brazo por daño a los ganglios. Se controla mejor si se detecta temprano.',
      factores_riesgo: ['Disección completa de la axila', 'Obesidad', 'Infección después de la cirugía', 'Edad', 'Hinchazón leve previa'],
      clinica: 'Pesadez, anillo o manga que aprieta. Comparar ambos brazos en cada visita.',
      criterios_dx: 'Síntomas del brazo y aumento de volumen o de perímetro frente al otro lado, sin otra causa. No hay un corte único aceptado.',
      imagen: 'Doppler si apareció de golpe o duele: primero se descarta trombosis.',
      dx_diferencial: 'Trombosis venosa, celulitis y recaída en la axila. Esta última da dolor, debilidad de la mano o un ganglio.',
      tx_medico: 'Terapia descongestiva: vendaje, drenaje, ejercicio y cuidado de la piel. Después, manga de compresión. Tratar pronto toda celulitis: cada infección lo empeora.',
      tx_farmacologico: 'Ningún fármaco ha demostrado servir.',
      complementarios: 'El ejercicio con pesas es seguro y reduce volumen.',
      criterios_tips: 'No prohibir el uso del brazo.',
      criterios_trasplante: 'Rehabilitación, desde la primera señal.',
      algoritmo: ['Comparar brazos', '¿De golpe? Doppler', '¿Rojo? Celulitis', 'Vendaje y ejercicio', 'Manga']
    },
    {
      nombre: 'Seguimiento tras el tratamiento', color: '#5a6b2f',
      definicion: 'Lo que más ayuda es preguntar, explorar y hacer mastografía cada año. Más estudios no alargan la vida.',
      criterios_dx: 'Visita cada 3 a 6 meses los primeros 2 años, cada 6 meses hasta el quinto, y luego cada año.',
      imagen: 'Mastografía anual de la mama conservada y de la otra.',
      laboratorio: 'Sin síntomas: ni marcadores, ni tomografía, ni PET. Con síntomas: estudiar pronto.',
      clinica: 'Preguntar por dolor de hueso que no cede, tos, dolor de cabeza nuevo, pérdida de peso y cambios en la cicatriz.',
      tx_medico: 'Revisar si toma la terapia endocrina y qué le molesta. Hueso, presión, peso, ejercicio, alcohol, ánimo y vida sexual.',
      dx_diferencial: 'Un dolor de espalda nuevo en ella no es «lumbalgia mecánica» hasta estudiarlo.',
      criterios_tips: 'No pedir CA 15-3 a quien se siente bien: asusta y no cambia la supervivencia.',
      pronostico: 'El tipo hormonal puede recaer después de los 5 años: el antecedente siempre cuenta.',
      algoritmo: ['Preguntar', 'Explorar', 'Mastografía anual', '¿Toma su pastilla?', 'Hueso y corazón']
    },
    {
      nombre: 'Enfermedad metastásica: primeros pasos', color: '#7a4a2f',
      definicion: 'No suele curarse, pero se puede vivir años. La meta es vivir más y mejor.',
      epidemiologia: 'De 6 a 12 % ya tiene metástasis al diagnóstico. Cerca de 31 % sigue viva a los 5 años.',
      criterios_dx: '<strong>Biopsia de la metástasis</strong> siempre que se pueda. Los receptores cambian hasta en 30 %, y con ellos el tratamiento.',
      laboratorio: 'Receptores y HER2 de nuevo. Además BRCA; PD-L1 en triple negativo, y PIK3CA en el hormonal que progresa.',
      imagen: 'Tomografía de tórax y abdomen con gammagrama óseo, o PET-CT.',
      tx_farmacologico: '<strong>Hormonal:</strong> endocrino más inhibidor de CDK4/6. <strong>HER2:</strong> taxano, trastuzumab y pertuzumab; después, trastuzumab deruxtecán. <strong>Triple negativo:</strong> quimioterapia, con pembrolizumab si PD-L1 es de 10 o más; olaparib con BRCA; después, sacituzumab govitecán.',
      complementarios: 'Metástasis en hueso: ácido zoledrónico o denosumab, con revisión dental previa. Dolor: radioterapia, a veces de una sola sesión.',
      tx_medico: 'Cuidados paliativos desde el inicio, no solo al final.',
      criterios_uci: 'Compresión medular, calcio alto, derrame con falta de aire o crisis visceral.',
      criterios_tips: 'No cambiar el tratamiento solo porque subió un marcador.',
      algoritmo: ['Biopsia', 'Subtipo actual', 'Extensión', 'Tratamiento', 'Paliativos']
    },
    {
      nombre: 'Crisis visceral', color: '#a33b2e',
      definicion: 'Un órgano falla rápido por el cáncer. Es distinta de tener metástasis en el hígado o en el pulmón.',
      clinica: 'Empeora en días: ictericia, confusión, falta de aire en reposo o sangrado.',
      criterios_dx: 'Hígado: bilirrubina que sube rápido, a más de 1.5 veces lo normal, sin obstrucción. Pulmón: falta de aire en reposo que avanza rápido, sin derrame.',
      laboratorio: 'Bilirrubina, tiempos de coagulación, biometría, creatinina y calcio.',
      imagen: 'Ultrasonido de vías biliares y tomografía o placa de tórax: buscan lo que se puede drenar.',
      dx_diferencial: 'Obstrucción biliar, derrame pleural, embolia, sepsis, neumonitis y daño por fármacos. Varias tienen solución inmediata.',
      tx_farmacologico: 'Quimioterapia pronto. En el hormonal, ribociclib con terapia endocrina es otra opción, pero el ensayo no incluyó bilirrubina de más de 1.5 veces lo normal.',
      tx_medico: 'Hablar el mismo día de metas y de qué hacer si no responde.',
      criterios_uci: 'Se decide con oncología. Pesa si aún no ha recibido tratamiento.',
      pronostico: 'Es grave. Con falla del hígado, la supervivencia se mide en meses o menos.',
      criterios_trasplante: 'Oncología, el mismo día.',
      algoritmo: ['¿Falla rápida?', 'Buscar obstrucción o derrame', 'Descartar infección', 'Llamar a oncología', 'Hablar de metas']
    },
    {
      nombre: 'Metástasis en cerebro y meninges', color: '#4a4a7a',
      definicion: 'Más frecuentes en HER2 positivo y en triple negativo.',
      epidemiologia: 'Hasta 40 % durante la enfermedad metastásica, y hasta 50 % si es HER2 positivo.',
      clinica: 'Dolor de cabeza nuevo, vómito, crisis convulsiva, debilidad o cambio de conducta. Meninges: varios nervios craneales o raíces a la vez.',
      criterios_dx: 'Resonancia con contraste ante cualquier síntoma. No se busca si no hay síntomas. Meninges: resonancia de cráneo y columna, y citología del líquido cefalorraquídeo.',
      dx_diferencial: 'La confusión también puede venir de sodio, calcio o glucosa alterados, o de los fármacos.',
      tx_intervencionista: 'Radiocirugía si son pocas. Cirugía en una lesión única que comprime. Radioterapia de todo el cráneo si son muchas.',
      tx_farmacologico: 'El sistémico depende del subtipo: trastuzumab deruxtecán en HER2 positivo y abemaciclib en el hormonal también actúan en el cerebro.',
      tx_medico: 'Con edema y síntomas: dexametasona. Anticonvulsivo solo si ya hubo crisis.',
      criterios_uci: 'Somnolencia progresiva, pupila dilatada o crisis que no ceden.',
      criterios_tips: 'No hacer punción lumbar antes de la imagen.',
      pronostico: 'En meninges, de 4 a 6 semanas sin tratamiento y de 3 a 6 meses con él.',
      algoritmo: ['Síntoma nuevo', 'Resonancia', 'Dexametasona si hay edema', 'Radiocirugía o cirugía', 'Subtipo']
    },
    {
      nombre: 'Embarazo y lactancia', color: '#8a4a6a',
      definicion: 'Cáncer durante el embarazo o hasta un año después. Se retrasa porque nadie lo sospecha.',
      epidemiologia: 'Cerca de 1 por cada 1,000 embarazos. El 80 % de los nódulos es benigno.',
      clinica: 'Nódulo o cambio que dura más de 2 semanas: se estudia sin esperar al parto.',
      criterios_dx: 'Ultrasonido primero. Mastografía con protección: la dosis al feto es mínima. Aguja de corte con anestesia local.',
      imagen: 'Tumor de hasta 5 cm sin ganglios: placa de tórax protegida. Si es mayor o con ganglios: ultrasonido de hígado y, si hace falta, resonancia de columna sin contraste.',
      laboratorio: 'Biometría, función del hígado y del riñón.',
      tx_intervencionista: 'La cirugía es segura en cualquier trimestre. La radioterapia espera al parto.',
      tx_farmacologico: 'Quimioterapia: <strong>después de la semana 12</strong>, y se detiene 3 semanas antes del parto. Contraindicados: trastuzumab, pertuzumab, tamoxifeno y metotrexato. Tampoco inmunoterapia ni olaparib.',
      tx_medico: 'Llegar a más de 37 semanas si se puede. Heparina de bajo peso molecular alrededor del parto: valorarla. No amamantar durante la quimioterapia.',
      criterios_tips: 'Interrumpir el embarazo no mejora el pronóstico del cáncer. No atribuir todo nódulo a «leche acumulada».',
      criterios_trasplante: 'Oncología y medicina materno-fetal, juntas.',
      algoritmo: ['Nódulo de más de 2 semanas', 'Ultrasonido', 'Biopsia', 'Quimioterapia desde la semana 13', 'Parto a término']
    },
    {
      nombre: 'Mujer joven: fertilidad y anticoncepción', color: '#7a4a8c',
      definicion: 'En México, hasta 17.5 % tiene menos de 40 años. Hay temas que solo se pueden atender antes de iniciar.',
      criterios_dx: 'Edad de 40 años o menos. Prueba de embarazo antes de quimioterapia o de terapia endocrina.',
      laboratorio: 'Estradiol periódico si recibe inhibidor de aromatasa con supresión ovárica: confirma que los ovarios están en pausa.',
      tx_medico: 'Referir a fertilidad <strong>antes</strong> del tratamiento. Los análogos de GnRH protegen algo, pero no sustituyen congelar óvulos o embriones.',
      tx_farmacologico: 'Anticoncepción sin hormonas: dispositivo de cobre, preservativo o método definitivo. Las hormonas suelen estar contraindicadas; el dispositivo con levonorgestrel es motivo de debate.',
      complementarios: 'Embarazo después del cáncer: no empeora el pronóstico. Esperar al menos 12 meses. Con terapia endocrina se puede hacer una pausa de hasta 2 años, tras 18 a 30 meses de tomarla y 3 de lavado.',
      clinica: 'No menstruar no significa que no pueda embarazarse.',
      criterios_tips: 'La edad sola no justifica un tratamiento más agresivo ni una mastectomía.',
      criterios_trasplante: 'Reproducción, genética y psicología.',
      algoritmo: ['Prueba de embarazo', 'Fertilidad', 'Panel genético', 'Método sin hormonas', 'Hueso']
    },
    {
      nombre: 'Cáncer de mama en el hombre', color: '#3d5a73',
      definicion: 'Menos de 1 % de los casos. Se diagnostica tarde porque no se piensa.',
      epidemiologia: 'Edad media cercana a los 68 años. Casi todos son hormonales: 99 % tiene receptores de estrógeno.',
      factores_riesgo: ['Mutación en BRCA2', 'Familiar con cáncer de mama', 'Síndrome de Klinefelter', 'Radioterapia en el tórax', 'Obesidad', 'Uso de estrógenos'],
      clinica: 'Nódulo duro, de un solo lado, bajo la areola o fuera de su centro. Pezón hundido o con úlcera.',
      criterios_dx: 'Misma ruta: imagen y aguja de corte.',
      laboratorio: 'Panel genético a todos: cerca de 20 % tiene una mutación.',
      dx_diferencial: 'Ginecomastia: disco blando, centrado bajo el pezón, a menudo en ambos lados y con dolor.',
      tx_intervencionista: 'Mastectomía simple con ganglio centinela.',
      tx_farmacologico: 'Tamoxifeno por 5 años. El inhibidor de aromatasa solo no sirve: necesita un análogo de GnRH.',
      criterios_tips: 'No tratar como ginecomastia un nódulo duro y de un solo lado.',
      algoritmo: ['¿Un lado y duro?', 'Imagen', 'Aguja de corte', 'Panel genético', 'Tamoxifeno']
    },
    {
      nombre: 'Persona mayor', color: '#4f5f7a',
      definicion: 'La edad no decide el tratamiento. Deciden la función, las enfermedades y lo que ella quiere.',
      criterios_dx: 'Cuestionario G8 desde los 65 años. Con 14 puntos o menos: valoración geriátrica. Con más de 14: tratamiento habitual.',
      tx_medico: 'Apta: tratamiento completo. Vulnerable: completo con vigilancia estrecha. Frágil: ajustado o cuidados de soporte.',
      tx_farmacologico: 'Frágil, con tumor hormonal y sin opción de cirugía: terapia endocrina como tratamiento principal. Si necesita quimioterapia, un esquema sin antraciclina causa menos hospitalizaciones.',
      complementarios: 'Una calculadora de toxicidad sirve para prevenir, no para negar el tratamiento.',
      criterios_tips: 'No decir «a su edad ya no» sin medir la función.',
      criterios_trasplante: 'Geriatría, si G8 es de 14 o menos.',
      algoritmo: ['G8', '¿14 o menos? Geriatría', 'Expectativa de vida', 'Preferencias', 'Plan']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lista breve para cuando una mujer con cáncer de mama, actual o pasado, llega a urgencias o se interna por otra causa.',
    parametros: [
      'Subtipo, etapa y fecha del último tratamiento',
      'Fármacos exactos: endocrino, contra HER2, inhibidor de CDK4/6, inmunoterapia',
      'Fiebre: biometría de inmediato y primer antibiótico sin esperar',
      'Falta de aire: embolia, neumonitis, corazón, derrame o infección',
      'Dolor de espalda: fuerza, sensibilidad y esfínteres hoy mismo',
      'Confusión: calcio, sodio, glucosa, hígado e imagen de cráneo',
      'Antiemético y antibiótico nuevos: revisar QT e interacciones',
      'Profilaxis de trombosis si no hay sangrado'
    ],
    criterios_uci_general: 'Fiebre con neutrófilos bajos. Debilidad de las piernas. Falta de aire en reposo. Ictericia que avanza en días. Crisis convulsiva o somnolencia.',
    criterios_tips_general: 'No asumir que todo dolor es del cáncer, ni que ninguno lo es. No suspender la terapia endocrina ni el fármaco contra HER2 sin hablar con oncología. La excepción es la sospecha de neumonitis: ahí se detiene y se llama.',
    criterios_trasplante_general: 'Oncología hoy: neumonitis, crisis visceral, compresión medular o metástasis nuevas. En la semana: fracción de expulsión que bajó 10 puntos, dolor de hueso sin explicación o efectos que le impiden tomar su tratamiento.',
    prevencion: '<strong>Hueso:</strong> densitometría y ejercicio. <strong>Corazón:</strong> presión, peso y ecocardiograma a tiempo. <strong>Trombosis:</strong> avisar antes de cirugía o viaje largo si toma tamoxifeno. <strong>Recaída:</strong> tomar la terapia endocrina completa, limitar el alcohol y cuidar el peso.'
  }
};

export const compCites = {
  'Nódulo que se palpa': { definicion: [19], epidemiologia: [19], factores_riesgo: [1], clinica: [19], criterios_dx: [1], imagen: [1, 19], dx_diferencial: [19], tx_medico: [1], tx_intervencionista: [1, 19], criterios_tips: [1] },
  'Secreción por el pezón': { definicion: [17], epidemiologia: [17], factores_riesgo: [17], clinica: [17], criterios_dx: [1, 17], imagen: [17], tx_intervencionista: [17] },
  'Dolor de mama': { definicion: [18], criterios_dx: [18], imagen: [18], tx_medico: [18], tx_farmacologico: [18] },
  'Mama roja: infección o cáncer': { clinica: [1, 14], criterios_dx: [14], imagen: [14], tx_medico: [1], tx_intervencionista: [14], criterios_tips: [1] },
  'Biopsia y reporte de patología': { epidemiologia: [1], criterios_dx: [1], laboratorio: [1, 10], dx_diferencial: [1], tx_intervencionista: [1], criterios_tips: [1, 2] },
  'Subtipo: lo que manda': { criterios_dx: [1, 10], clinica: [1], laboratorio: [1, 3], tx_farmacologico: [1, 2], complementarios: [3, 6], criterios_tips: [7] },
  'Etapa: a quién buscar metástasis': { definicion: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1, 5], dx_diferencial: [1, 5], criterios_tips: [1, 6] },
  'Cirugía, ganglio y radioterapia': { definicion: [5, 7], criterios_dx: [1], tx_intervencionista: [1], tx_medico: [1], complementarios: [1, 4], dx_diferencial: [1, 2], seguimiento_ambulatorio: [2] },
  'Tratamiento antes o después de operar': { definicion: [1], criterios_dx: [1, 5], dx_diferencial: [1, 2, 7], tx_farmacologico: [1, 2], complementarios: [2, 5], tx_medico: [2] },
  'Carcinoma ductal in situ': { definicion: [7], clinica: [7], tx_intervencionista: [1, 7], tx_farmacologico: [2, 7], dx_diferencial: [2, 7], criterios_dx: [7] },
  '¿A quién pedir panel genético?': { criterios_dx: [1], laboratorio: [1], tx_medico: [4], tx_intervencionista: [1], tx_farmacologico: [1, 3] },
  'Tamoxifeno': { definicion: [16], epidemiologia: [16], factores_riesgo: [16], clinica: [4, 16], criterios_dx: [16], tx_farmacologico: [2, 15, 22], laboratorio: [15], tx_medico: [4], criterios_tips: [16] },
  'Inhibidores de aromatasa y hueso': { factores_riesgo: [12], criterios_dx: [12], laboratorio: [12], tx_farmacologico: [12], tx_medico: [12], complementarios: [5, 12], criterios_tips: [4, 12] },
  'Inhibidores de CDK4/6': { definicion: [20], epidemiologia: [20], clinica: [20], criterios_dx: [20], laboratorio: [20], tx_farmacologico: [20], tx_medico: [20], criterios_tips: [20] },
  'Corazón y fármacos contra HER2': { epidemiologia: [13], factores_riesgo: [2, 13], clinica: [13], criterios_dx: [13], laboratorio: [13], imagen: [2, 13], tx_farmacologico: [13], tx_medico: [13], criterios_tips: [2] },
  'Neumonitis por trastuzumab deruxtecán': { epidemiologia: [11], factores_riesgo: [8, 11], clinica: [11], criterios_dx: [8, 11], laboratorio: [11], imagen: [11], dx_diferencial: [8], tx_farmacologico: [3, 11], tx_medico: [3, 8, 11] },
  'Linfedema del brazo': { definicion: [21], factores_riesgo: [21], criterios_dx: [21], tx_medico: [21], tx_farmacologico: [21], complementarios: [21] },
  'Seguimiento tras el tratamiento': { definicion: [5], criterios_dx: [5], imagen: [5], laboratorio: [5, 10], criterios_tips: [5, 10] },
  'Enfermedad metastásica: primeros pasos': { definicion: [3], epidemiologia: [3], criterios_dx: [3, 6], laboratorio: [3, 6], imagen: [6], tx_farmacologico: [1, 3], complementarios: [1, 6], tx_medico: [6], criterios_tips: [6] },
  'Crisis visceral': { definicion: [8, 9], criterios_dx: [8], laboratorio: [8, 9], tx_farmacologico: [3, 8], pronostico: [9] },
  'Metástasis en cerebro y meninges': { definicion: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3, 6], tx_intervencionista: [3], tx_farmacologico: [3], pronostico: [3] },
  'Embarazo y lactancia': { definicion: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], imagen: [4], laboratorio: [4], tx_intervencionista: [4], tx_farmacologico: [4], tx_medico: [4], criterios_tips: [4], criterios_trasplante: [4] },
  'Mujer joven: fertilidad y anticoncepción': { definicion: [1], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], complementarios: [4], clinica: [4], criterios_tips: [4], criterios_trasplante: [4] },
  'Cáncer de mama en el hombre': { definicion: [4], epidemiologia: [4], factores_riesgo: [4], criterios_dx: [1, 4], laboratorio: [4], tx_intervencionista: [4], tx_farmacologico: [4] },
  'Persona mayor': { definicion: [4], criterios_dx: [4], tx_medico: [4], tx_farmacologico: [4], complementarios: [4], criterios_trasplante: [4] }
};

export const estigmasTitulo = 'Lo que te dicen en consulta';
export const estigmas = [
  { s: '«Me salió una bolita, pero mi mastografía salió bien»', p: 'Falso negativo de la imagen', desc: 'Ultrasonido dirigido y aguja de corte. El nódulo manda.' },
  { s: '«Llevo dos antibióticos y la mama sigue roja»', p: 'Cáncer inflamatorio', desc: 'Imagen y biopsia de mama y piel esta semana.' },
  { s: '«Me mancho otra vez, y ya no tenía regla»', p: 'Endometrio y tamoxifeno', desc: 'Ultrasonido vaginal y biopsia con ginecología.' },
  { s: '«Desde hace días tengo tos y me canso al caminar»', p: 'Neumonitis por trastuzumab deruxtecán', desc: 'Tomografía hoy. Detener el fármaco y llamar a oncología.' },
  { s: '«Me duele la espalda y siento las piernas flojas»', p: 'Compresión medular', desc: 'Dexametasona y resonancia de toda la columna, de urgencia.' },
  { s: '«Dejé la pastilla porque me duelen las manos»', p: 'Dolor por inhibidor de aromatasa', desc: 'Ejercicio, analgésico y pedir a oncología un cambio de fármaco.' }
];

export const escalaRefs = {
  'Reporte BI-RADS: qué sigue (calculadora disponible)': [1],
  'Subtipo por inmunohistoquímica (calculadora disponible)': [1, 2, 10],
  '¿Necesita estudios de extensión? (calculadora disponible)': [1, 5],
  'Hueso con inhibidor de aromatasa (calculadora disponible)': [12],
  'Fracción de expulsión con trastuzumab (calculadora disponible)': [2, 13],
  '¿Qué vigilo con este fármaco? (calculadora disponible)': [11, 12, 13, 16, 20]
};
export const escalaCalc = {
  'Reporte BI-RADS: qué sigue (calculadora disponible)': 'cmaBirads',
  'Subtipo por inmunohistoquímica (calculadora disponible)': 'cmaSubtipo',
  '¿Necesita estudios de extensión? (calculadora disponible)': 'cmaExtension',
  'Hueso con inhibidor de aromatasa (calculadora disponible)': 'cmaHueso',
  'Fracción de expulsión con trastuzumab (calculadora disponible)': 'cmaFevi',
  '¿Qué vigilo con este fármaco? (calculadora disponible)': 'cmaFarmaco'
};
export const compGroups = [
  { title: 'Del síntoma al diagnóstico', items: ['Nódulo que se palpa', 'Secreción por el pezón', 'Dolor de mama', 'Mama roja: infección o cáncer', 'Biopsia y reporte de patología'] },
  { title: 'Etapa y tratamiento', items: ['Subtipo: lo que manda', 'Etapa: a quién buscar metástasis', 'Cirugía, ganglio y radioterapia', 'Tratamiento antes o después de operar', 'Carcinoma ductal in situ', '¿A quién pedir panel genético?'] },
  { title: 'Efectos que verá el internista', items: ['Tamoxifeno', 'Inhibidores de aromatasa y hueso', 'Inhibidores de CDK4/6', 'Corazón y fármacos contra HER2', 'Neumonitis por trastuzumab deruxtecán', 'Linfedema del brazo'] },
  { title: 'Seguimiento y recaída', items: ['Seguimiento tras el tratamiento', 'Enfermedad metastásica: primeros pasos', 'Crisis visceral', 'Metástasis en cerebro y meninges'] },
  { title: 'Situaciones especiales', items: ['Embarazo y lactancia', 'Mujer joven: fertilidad y anticoncepción', 'Cáncer de mama en el hombre', 'Persona mayor'] }
];

export const complicacionesIntro = 'Veinticinco fichas en cinco grupos. Si solo hay tiempo para tres: nódulo que se palpa, neumonitis por trastuzumab deruxtecán y enfermedad metastásica.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Aquí hay un signo o un síntoma: ya no es tamizaje. Qué pedir a una mujer sana, y a qué edad, está en el tema Tamizaje oncológico.';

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
  root: { title: 'Cáncer de mama', color: '#9a3f68', target: 'definicion' },
  branches: [
    { title: 'Síntoma', sub: 'Más de 3 semanas', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Imagen', sub: 'Según la edad', color: '#3d5a73', target: 'diagnostico' },
      { title: 'Aguja de corte', sub: 'Aunque la imagen sea normal', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Tratamiento', sub: 'Subtipo y etapa', color: '#6b4a7a', target: 'clasificacion', leaves: [
      { title: 'Subtipo', sub: 'Hormonal, HER2 o ninguno', color: '#6b4a7a', target: 'clasificacion' },
      { title: 'Efectos', sub: 'Hueso, corazón y pulmón', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Después', sub: 'Años de seguimiento', color: '#5a6b2f', target: 'seguimiento', leaves: [
      { title: 'Mastografía anual', sub: 'Sin marcadores', color: '#5a6b2f', target: 'complicaciones' },
      { title: 'Recaída', sub: 'Biopsia de nuevo', color: '#7a4a2f', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 17, 18, 19], laboratorio: [1, 5, 10], no_invasivos: [1], imagen: [1, 4, 6, 19] };
export const clasificacionCite = [1, 12, 13];
export const seguimientoCite = [3, 8, 11, 20];
export const figurasDefinicion = ['tiempos'];
export const figurasClasificacion = ['subtipos'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TURQ = '#2f6f73', ROSA = '#9a3f68';
const columnas = (cols, h, y0 = 8) => cols.map(([x, t, s, c, xs]) => `
      <rect x="${x}" y="${y0}" width="148" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="${y0 + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 74}" y="${y0 + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${s}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${y0 + 82 + i * 25}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('');
export const figuras = {
  'tiempos': {
    titulo: 'Los plazos que no deben pasar',
    fuente: 'Protocolo nacional de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 186" role="img" aria-labelledby="cma-t-t cma-t-d">
      <title id="cma-t-t">Los plazos que no deben pasar</title>
      <desc id="cma-t-d">Un cambio en la mama que dura 3 semanas es sospechoso. Se refiere en menos de 10 días. El reporte de imagen sale en menos de 15 días. La biopsia y el diagnóstico, en menos de 60 días.</desc>
      <line x1="60" y1="60" x2="420" y2="60" stroke="var(--line)" stroke-width="4"/>
      ${[[60, '3', 'semanas', 'El cambio', 'sigue ahí', ROJO], [180, '10', 'días', 'Referir', 'a mama', AMBAR], [300, '15', 'días', 'Reporte', 'de imagen', AZUL], [420, '60', 'días', 'Biopsia y', 'diagnóstico', VERDE]].map(([x, n, u, a, b, c]) => `
      <circle cx="${x}" cy="60" r="32" fill="var(--panel)" stroke="${c}" stroke-width="4"/>
      <text x="${x}" y="69" font-size="25" font-weight="700" fill="var(--ink)" text-anchor="middle">${n}</text>
      <text x="${x}" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${u}</text>
      <text x="${x}" y="138" font-size="15" fill="var(--ink)" text-anchor="middle">${a}</text>
      <text x="${x}" y="158" font-size="15" fill="var(--ink)" text-anchor="middle">${b}</text>`).join('')}
    </svg>`
  },
  'nodulo': {
    titulo: 'Nódulo: los tres pasos deben coincidir',
    fuente: 'Protocolo nacional de 2026 y revisión de 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="cma-n-t cma-n-d">
      <title id="cma-n-t">Nódulo: los tres pasos deben coincidir</title>
      <desc id="cma-n-d">Paso 1, explorar mama y axila. Paso 2, imagen: ultrasonido en la menor de 35 años; mastografía y ultrasonido desde los 40. Paso 3, aguja de corte si es sólido o sospechoso. Si uno de los tres no coincide, se sigue estudiando.</desc>
      ${columnas([[6, '1. Explorar', 'Mama y axila', AZUL, ['Duro', 'Irregular', 'Fijo', 'Con ganglio']], [166, '2. Imagen', 'Según la edad', TURQ, ['Menos de 35:', 'ultrasonido', 'Desde 40: más', 'mastografía']], [326, '3. Biopsia', 'Aguja de corte', ROJO, ['Sólido o', 'sospechoso,', 'aunque la imagen', 'sea normal']]], 170)}
      <text x="240" y="212" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">¿Uno de los tres no coincide?</text>
      <text x="240" y="238" font-size="15" fill="var(--ink)" text-anchor="middle">No se da de alta: se repite o se amplía el estudio</text>
    </svg>`
  },
  'subtipos': {
    titulo: 'Tres subtipos, tres tratamientos',
    fuente: 'Protocolo nacional de 2026 y consenso mexicano de 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="cma-s-t cma-s-d">
      <title id="cma-s-t">Tres subtipos, tres tratamientos</title>
      <desc id="cma-s-d">Hormonal: receptores positivos y HER2 negativo; se trata con terapia endocrina y puede recaer tarde. HER2 positivo: trastuzumab con quimioterapia; se vigila el corazón. Triple negativo: quimioterapia y a veces inmunoterapia; el mayor riesgo es en los primeros 2 a 3 años.</desc>
      ${columnas([[6, 'Hormonal', 'HER2 negativo', ROSA, ['Tamoxifeno o', 'inhibidor de', 'aromatasa', '', 'Recae tarde']], [166, 'HER2', '3+ o hibridación', AMBAR, ['Trastuzumab', 'más', 'quimioterapia', '', 'Vigilar corazón']], [326, 'Triple negativo', 'Los tres ausentes', AZUL, ['Quimioterapia,', 'a veces con', 'inmunoterapia', '', 'Recae pronto']]], 210)}
    </svg>`
  },
  'endocrino': {
    titulo: 'Tamoxifeno o inhibidor de aromatasa',
    fuente: 'Consenso mexicano de 2025 y documentos de hueso y endometrio (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="cma-e-t cma-e-d">
      <title id="cma-e-t">Tamoxifeno o inhibidor de aromatasa</title>
      <desc id="cma-e-d">Tamoxifeno: antes o después de la menopausia; riesgo de trombosis y de cáncer de endometrio; evitar fluoxetina y paroxetina. Inhibidor de aromatasa: solo con ovarios inactivos; riesgo de osteoporosis, fracturas y dolor articular; densitometría al iniciar.</desc>
      ${[[6, 'Tamoxifeno', 'Antes o después', 'de la menopausia', ROSA, ['Trombosis', 'Endometrio', 'Bochornos'], 'Evitar fluoxetina', 'y paroxetina'], [246, 'Inh. de aromatasa', 'Solo con ovarios', 'inactivos', AZUL, ['Osteoporosis', 'Fracturas', 'Dolor articular'], 'Densitometría', 'al iniciar']].map(([x, t, a, b, c, xs, p, q]) => `
      <rect x="${x}" y="8" width="228" height="220" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 114}" y="36" font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 114}" y="60" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${a}</text>
      <text x="${x + 114}" y="79" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${b}</text>
      ${xs.map((z, i) => `<text x="${x + 114}" y="${108 + i * 24}" font-size="15.5" fill="var(--ink)" text-anchor="middle">${z}</text>`).join('')}
      <line x1="${x + 24}" y1="172" x2="${x + 204}" y2="172" stroke="${c}" stroke-width="1.5"/>
      <text x="${x + 114}" y="195" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${p}</text>
      <text x="${x + 114}" y="215" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}
    </svg>`
  },
  'neumonitis': {
    titulo: 'Neumonitis por trastuzumab deruxtecán',
    fuente: 'Recomendaciones de 2023 y consenso mexicano de 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="cma-p-t cma-p-d">
      <title id="cma-p-t">Neumonitis por trastuzumab deruxtecán</title>
      <desc id="cma-p-d">Ante la sospecha se suspende el fármaco. Grado 1, solo imagen: pausar y prednisona 0.5 mg/kg o más; puede reiniciarse si se limpia. Grado 2, con síntomas: prednisona 1 mg/kg o más por 14 días o más; no se reinicia. Grado 3 o 4, con oxígeno: hospital y pulsos de metilprednisolona; no se reinicia.</desc>
      <rect x="6" y="8" width="468" height="42" rx="10" fill="${ROJO}" fill-opacity=".16" stroke="${ROJO}" stroke-width="2"/>
      <text x="240" y="35" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Tos, fiebre o falta de aire: suspender y tomografía</text>
      ${columnas([[6, 'Grado 1', 'Solo en imagen', VERDE, ['Pausar', 'Prednisona', '0.5 mg/kg o más', 'Reiniciar solo', 'si se limpia']], [166, 'Grado 2', 'Con síntomas', AMBAR, ['Prednisona', '1 mg/kg o más,', '14 días o más', 'No se vuelve', 'a dar']], [326, 'Grado 3 o 4', 'Con oxígeno', ROJO, ['Hospital', 'Metilpredniso-', 'lona en pulsos', 'No se vuelve', 'a dar']]], 190, 62)}
    </svg>`
  }
};
