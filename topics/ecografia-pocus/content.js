// topics/ecografia-pocus/content.js - ultrasonido a pie de cama: qué pregunta contesta, cómo se ve y cuándo engaña.
//
// Alcance: adultos. Entrada del temario «Ecografía clínica a pie de cama (POCUS)».
// Fuera, porque tienen su tema: técnica de toracocentesis, paracentesis y accesos centrales; tratamiento de choque, trombosis, taponamiento,
//   insuficiencia cardiaca, litiasis y paro.
//
// Fuentes: [1] revisión del NEJM 2021; [2] consenso canadiense de medicina interna 2024; [3] guía internacional de pulmón 2023;
//   [4] recomendaciones de pulmón en medicina interna 2020; [5] revisión de pulmón 2023; [6] neumotórax; [7] neumonía; [8] insuficiencia cardiaca;
//   [9] disnea; [10] choque; [11] derrame pericárdico; [12] errores frecuentes; [13] fracción de expulsión a ojo; [14] embolia; [15, 16] vena cava;
//   [17, 18, 19] VExUS; [20, 21, 22] trombosis; [23, 24] hidronefrosis; [25] vesícula; [26, 27] aorta; [28] líquido libre; [29] absceso;
//   [30] vena periférica; [31] vejiga; [32, 33] paro; [34] equipos portátiles;
//   [35] protocolo RUSH; [36] ultrasonido en nefrología; [37] partes blandas; [38] fascitis necrosante.
//
// Avisos de lectura:
//   - Vena cava: [16] usa 21 mm y [17] usa 2 cm para VExUS. Se respeta el corte de cada uno.
//   - Taponamiento: [11] pide colapso de menos de 50 % y [12] de menos de 20 %. Se publica el más sensible, el de [11].
//   - Neumotórax: [1] da sensibilidad de 81 % y [6], de 97 %. Se publican las dos.
//   - Trombosis: [20] da 91 % en estudios de urgencias y [21], 57 % en residentes con dos horas de curso. La diferencia es el entrenamiento.
//   - Derrame acostado: [4] dice «prone», pero la fórmula de 20 x mm es la de Balik, para paciente boca arriba, como la explica [5].
//   - La orientación de sondas y la física del eco son conocimiento general; solo llevan cita los puntos que la fuente nombra.
export const meta = {
  id: 'ecografia-pocus',
  titulo: 'Ultrasonido a pie de cama (POCUS)',
  accent: '#1f5f7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Es el ultrasonido que haces tú, junto a la cama, para contestar <strong>una pregunta de sí o no</strong>: ¿hay líquido?, ¿se desliza el pulmón?, ¿contrae bien el corazón?</p>
<p style="margin:0 0 14px;">No reemplaza al estudio formal. Se parece más a un estetoscopio que ve: <strong>completa la exploración y acelera la decisión</strong>.</p>
<p style="margin:0;">La regla más útil: <strong>lo que ves con claridad ayuda a confirmar; lo que no ves casi nunca descarta.</strong></p>`;
export const definicionCite = [1, 12];

export const bibliografia = [
  'Díaz-Gómez JL, Mayo PH, Koenig SJ. Point-of-Care Ultrasonography. N Engl J Med. 2021;385(17):1593-1602. doi:10.1056/NEJMra1916062',
  'Canadian Internal Medicine Ultrasound. Canadian Internal Medicine Ultrasound (CIMUS) consensus statement: recommendations for mandatory ultrasound competencies for ultrasound-guided thoracentesis, paracentesis, and central venous catheterization. Ultrasound J. 2024;16(1):21. doi:10.1186/s13089-024-00363-8',
  'Demi L, Wolfram F, Klersy C, De Silvestri A, Ferretti VV, Muller M, et al. New International Guidelines and Consensus on the Use of Lung Ultrasound. J Ultrasound Med. 2023;42(2):309-344. doi:10.1002/jum.16088',
  'Buda N, Kosiak W, Wełnicki M, Skoczylas A, Olszewski R, Piotrkowski J, et al. Recommendations for Lung Ultrasound in Internal Medicine. Diagnostics (Basel). 2020;10(8):597. doi:10.3390/diagnostics10080597',
  'Rocca E, Zanza C, Longhitano Y, Piccolella F, Romenskaya T, Racca F, et al. Lung Ultrasound in Critical Care and Emergency Medicine: Clinical Review. Adv Respir Med. 2023;91(3):203-223. doi:10.3390/arm91030017',
  'Ranganath L, Gowda D, G N M. Diagnostic Accuracy of Point-of-Care Ultrasound in Detecting Pneumothorax: A Systematic Review and Meta-Analysis. Cureus. 2026;18(1):e100652. doi:10.7759/cureus.100652',
  'Chavez MA, Shams N, Ellington LE, Naithani N, Gilman RH, Steinhoff MC, et al. Lung ultrasound for the diagnosis of pneumonia in adults: a systematic review and meta-analysis. Respir Res. 2014;15:50. doi:10.1186/1465-9921-15-50',
  'Chotalia R, Mohee K, Ambrogetti R, Chotalia M, Rahman LR, Mohiaddin H. Lung ultrasound guided management in chronic heart failure: an updated systematic review and meta-analysis of randomized controlled trials. Eur Heart J Imaging Methods Pract. 2026;4(1):qyag049. doi:10.1093/ehjimp/qyag049',
  'Szabó GV, Szigetváry C, Szabó L, Dembrovszky F, Rottler M, Ocskay K, et al. Point-of-care ultrasound improves clinical outcomes in patients with acute onset dyspnea: a systematic review and meta-analysis. Intern Emerg Med. 2023;18(2):639-653. doi:10.1007/s11739-022-03126-2',
  'Yoshida T, Yoshida T, Noma H, Nomura T, Suzuki A, Mihara T. Diagnostic accuracy of point-of-care ultrasound for shock: a systematic review and meta-analysis. Crit Care. 2023;27(1):200. doi:10.1186/s13054-023-04495-6',
  'Goodman A, Perera P, Mailhot T, Mandavia D. The role of bedside ultrasound in the diagnosis of pericardial effusion and cardiac tamponade. J Emerg Trauma Shock. 2012;5(1):72-75. doi:10.4103/0974-2700.93118',
  'Blanco P, Volpicelli G. Common pitfalls in point-of-care ultrasound: a practical guide for emergency and critical care physicians. Crit Ultrasound J. 2016;8(1):15. doi:10.1186/s13089-016-0052-x',
  'Unlüer EE, Karagöz A, Akoğlu H, Bayata S. Visual estimation of bedside echocardiographic ejection fraction by emergency physicians. West J Emerg Med. 2014;15(2):221-226. doi:10.5811/westjem.2013.9.16185',
  'Melo RH, Gioli-Pereira L, Lourenço ID, Da Hora Passos R, Bernardo AT, Volpicelli G. Diagnostic accuracy of multi-organ point-of-care ultrasound for pulmonary embolism in critically ill patients: a systematic review and meta-analysis. Crit Care. 2025;29(1):162. doi:10.1186/s13054-025-05359-x',
  'Airapetian N, Maizel J, Alyamani O, Mahjoub Y, Lorne E, Levrard M, et al. Does inferior vena cava respiratory variability predict fluid responsiveness in spontaneously breathing patients? Crit Care. 2015;19:400. doi:10.1186/s13054-015-1100-9',
  'Salazar Ore JV, Alonso Ramírez AC, Barragán Roca NV, Pandithurai ES, Motino Villanueva AL, Molinary Martínez JL, et al. Inferior Vena Cava Ultrasound for Decongestion Assessment in Acute Heart Failure: Systematic Review. Echocardiography. 2026;43(7):e70495. doi:10.1111/echo.70495',
  'Assavapokee T, Rola P, Assavapokee N, Koratala A. Decoding VExUS: a practical guide for excelling in point-of-care ultrasound assessment of venous congestion. Ultrasound J. 2024;16(1):48. doi:10.1186/s13089-024-00396-z',
  'Rola P, Miralles-Aguiar F, Argaiz E, Beaubien-Souligny W, Haycock K, Karimov T, et al. Clinical applications of the venous excess ultrasound (VExUS) score: conceptual review and case series. Ultrasound J. 2021;13(1):32. doi:10.1186/s13089-021-00232-8',
  'Longino A, Martin K, Leyba K, Siegel G, Gill E, Douglas IS, et al. Correlation between the VExUS score and right atrial pressure: a pilot prospective observational study. Crit Care. 2023;27(1):205. doi:10.1186/s13054-023-04471-0',
  'Lee JH, Lee SH, Yun SJ. Comparison of 2-point and 3-point point-of-care ultrasound techniques for deep vein thrombosis at the emergency department: A meta-analysis. Medicine (Baltimore). 2019;98(22):e15791. doi:10.1097/MD.0000000000015791',
  'Zitek T, Baydoun J, Yepez S, Forred W, Slattery DE. Mistakes and Pitfalls Associated with Two-Point Compression Ultrasound for Deep Vein Thrombosis. West J Emerg Med. 2016;17(2):201-208. doi:10.5811/westjem.2016.1.29335',
  'D\'Oria M, Girardi L, Amgad A, Sherif M, Piffaretti G, Ruaro B, et al. Expert-Based Narrative Review on Compression UltraSonography (CUS) for Diagnosis and Follow-Up of Deep Venous Thrombosis (DVT). Diagnostics (Basel). 2025;15(1):82. doi:10.3390/diagnostics15010082',
  'Sibley S, Roth N, Scott C, Rang L, White H, Sivilotti MLA, et al. Point-of-care ultrasound for the detection of hydronephrosis in emergency department patients with suspected renal colic. Ultrasound J. 2020;12(1):31. doi:10.1186/s13089-020-00178-3',
  'Al-Balushi A, Al-Shibli A, Al-Reesi A, Ullah QZ, Al-Shukaili W, Baawain S, et al. The Accuracy of Point-of-Care Ultrasound Performed by Emergency Physicians in Detecting Hydronephrosis in Patients with Renal Colic. Sultan Qaboos Univ Med J. 2022;22(3):351-356. doi:10.18295/squmj.9.2021.130',
  'Huang SS, Lin KW, Liu KL, Wu YM, Lien WC, Wang HP. Diagnostic performance of ultrasound in acute cholecystitis: a systematic review and meta-analysis. World J Emerg Surg. 2023;18(1):54. doi:10.1186/s13017-023-00524-5',
  'Funamizu Y, Goto H, Oda A, Miki T, Saijo Y. Opportunistic Ultrasound Screening for Abdominal Aortic Aneurysm. Ann Vasc Dis. 2024;17(2):157-163. doi:10.3400/avd.oa.23-00110',
  'Sisó-Almirall A, Kostov B, Navarro González M, Cararach Salami D, Pérez Jiménez A, Gilabert Solé R, et al. Abdominal aortic aneurysm screening program using hand-held ultrasound in primary healthcare. PLoS One. 2017;12(4):e0176877. doi:10.1371/journal.pone.0176877',
  'Lin KT, Lin ZY, Huang CC, Yu SY, Huang JL, Lin JH, et al. Prehospital ultrasound scanning for abdominal free fluid detection in trauma patients: a systematic review and meta-analysis. BMC Emerg Med. 2024;24(1):7. doi:10.1186/s12873-023-00919-2',
  'Barbic D, Chenkin J, Cho DD, Jelic T, Scheuermeyer FX. In patients presenting to the emergency department with skin and soft tissue infections what is the diagnostic accuracy of point-of-care ultrasonography for the diagnosis of abscess compared to the current standard of care? A systematic review and meta-analysis. BMJ Open. 2017;7(1):e013688. doi:10.1136/bmjopen-2016-013688',
  'Gottlieb M, Sundaram T, Holladay D, Nakitende D. Ultrasound-Guided Peripheral Intravenous Line Placement: A Narrative Review of Evidence-based Best Practices. West J Emerg Med. 2017;18(6):1047-1054. doi:10.5811/westjem.2017.7.34610',
  'Brouwer TA, van den Boogaard C, van Roon EN, Kalkman CJ, Veeger N. Non-invasive bladder volume measurement for the prevention of postoperative urinary retention: validation of two ultrasound devices in a clinical setting. J Clin Monit Comput. 2018;32(6):1117-1126. doi:10.1007/s10877-018-0123-6',
  'Kedan I, Ciozda W, Palatinus JA, Palatinus HN, Kimchi A. Prognostic value of point-of-care ultrasound during cardiac arrest: a systematic review. Cardiovasc Ultrasound. 2020;18(1):1. doi:10.1186/s12947-020-0185-8',
  'Magon F, Longhitano Y, Savioli G, Piccioni A, Tesauro M, Del Duca F, et al. Point-of-Care Ultrasound (POCUS) in Adult Cardiac Arrest: Clinical Review. Diagnostics (Basel). 2024;14(4):434. doi:10.3390/diagnostics14040434',
  'Hsieh A, Baker MB, Phalen JM, Mejias-Garcia J, Hsieh A, Hsieh A, et al. Handheld Point-of-Care Ultrasound: Safety Considerations for Creating Guidelines. J Intensive Care Med. 2022;37(9):1146-1151. doi:10.1177/08850666221076041',
  'Seif D, Perera P, Mailhot T, Riley D, Mandavia D. Bedside ultrasound in resuscitation and the rapid ultrasound in shock protocol. Crit Care Res Pract. 2012;2012:503254. doi:10.1155/2012/503254',
  'Romero-González G, Manrique J, Slon-Roblero MF, Husain-Syed F, De la Espriella R, Ferrari F, et al. PoCUS in nephrology: a new tool to improve our diagnostic skills. Clin Kidney J. 2023;16(2):218-229. doi:10.1093/ckj/sfac203',
  'Chen KC, Lin AC, Chong CF, Wang TL. An overview of point-of-care ultrasound for soft tissue and musculoskeletal applications in the emergency department. J Intensive Care. 2016;4:55. doi:10.1186/s40560-016-0173-0',
  'Gan RK, Sanchez Martinez A, Abu Hasan MA, Castro Delgado R, Arcos González P. Point-of-care ultrasonography in diagnosing necrotizing fasciitis-a literature review. J Ultrasound. 2023;26(2):343-353. doi:10.1007/s40477-022-00761-5'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Paciente estable',
      tituloB: 'Paciente grave',
      compensada: 'Una pregunta por estudio. Si la imagen no es clara, pide el estudio formal. No hay prisa por decidir con una mala imagen.',
      descompensada: 'Primero lo que se resuelve en minutos: taponamiento, neumotórax a tensión y ventrículo derecho grande. El ultrasonido nunca retrasa las compresiones, el oxígeno ni la descompresión.'
    },
    laboratorio: [
      { prueba: 'Dímero D', utilidad: 'Con probabilidad baja y dímero negativo no hace falta ultrasonido de piernas.' },
      { prueba: 'Creatinina', utilidad: 'Si sube sin causa clara, mirar vejiga y riñones: la obstrucción se ve en un minuto.' }
    ],
    no_invasivos: [
      { metodo: 'Edema pulmonar', interpretacion: 'Lo detecta en 88 de cada 100. Especificidad de 90 %.', cutoff: '3 o más líneas B por espacio' },
      { metodo: 'Neumonía', interpretacion: 'Lo detecta en 88 a 94 de cada 100. Especificidad de 93 a 96 %.', cutoff: 'Consolidación con aire dentro' },
      { metodo: 'Función del ventrículo izquierdo', interpretacion: 'Detecta la mala función en 69 a 94 de cada 100. Especificidad de 88 a 96 %.', cutoff: 'A ojo: buena, regular o mala' },
      { metodo: 'Líquido libre en trauma', interpretacion: 'Si lo ves, casi seguro está. Si no lo ves, puede estar.', cutoff: 'Sensibilidad de 60 a 74 %' }
    ],
    imagen: [
      { modalidad: 'Transductor lineal', hallazgos: 'Lo superficial: venas, pleura, piel y guía para puncionar.' },
      { modalidad: 'Transductor convexo', hallazgos: 'Lo profundo: abdomen, riñón, aorta, derrame pleural y líneas B.' },
      { modalidad: 'Transductor sectorial', hallazgos: 'El corazón, porque cabe entre las costillas. También sirve para pulmón y abdomen.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Negro:</strong> líquido. Sangre, orina, ascitis, derrame o el interior de un vaso. <strong>Gris:</strong> tejido. <strong>Blanco brillante:</strong> hueso, piedra o aire. <strong>Sombra negra detrás de algo blanco:</strong> piedra o hueso. El aire no deja ver lo que hay detrás.',
    escalas: [
      { nombre: '¿Qué me dice este punto del pulmón? (calculadora disponible)', componentes: 'Deslizamiento · líneas B · pulso pulmonar · consolidación', formula: 'Recomendaciones de ultrasonido pulmonar en medicina interna, 2020.', interpretacion: 'Aireado, con líquido, consolidado o posible neumotórax.' },
      { nombre: '¿Cuánto líquido hay en la pleura? (calculadora disponible)', componentes: 'Posición · medidas', formula: 'Sentado: (altura + distancia al diafragma) × 70, en cm. Boca arriba: separación en mm × 20.', interpretacion: 'Volumen aproximado en mililitros.' },
      { nombre: 'Vena cava inferior (calculadora disponible)', componentes: 'Diámetro mayor y menor · quién respira', formula: 'Colapso = (mayor − menor) ÷ mayor.', interpretacion: 'Presión derecha normal, alta o zona gris.' },
      { nombre: 'VExUS: congestión venosa (calculadora disponible)', componentes: 'Vena cava · hepática · porta · renal', formula: 'Grado 0 a 3 según cuántas venas están gravemente alteradas.', interpretacion: 'Grado 3: congestión grave.' },
      { nombre: 'Trombosis: ¿y ahora qué? (calculadora disponible)', componentes: 'Compresión · probabilidad · dímero D', formula: 'Revisión de ultrasonido con compresión, 2025.', interpretacion: 'Hay trombo, se descarta o se repite.' },
      { nombre: 'Choque: ¿qué patrón es? (calculadora disponible)', componentes: 'Pericardio · ventrículos · pleura · vena cava · abdomen', formula: 'Primero se busca lo que obstruye.', interpretacion: 'Obstructivo, cardiogénico o falta de llenado.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'La pregunta antes que la sonda', color: '#1f5f7a',
      definicion: 'Si no puedes escribir la pregunta en una línea, todavía no toca hacer ultrasonido.',
      epidemiologia: 'En un estudio confirmó el diagnóstico en la mitad de los casos y lo cambió en 23 %.',
      criterios_dx: '<strong>Buenas preguntas:</strong> ¿hay derrame?, ¿se desliza el pulmón?, ¿la vena se comprime?, ¿hay orina en la vejiga? <strong>Malas preguntas:</strong> ¿cómo está el corazón?, ¿por qué le duele?',
      tx_medico: 'Anotar qué buscaste, qué viste y qué no alcanzaste a ver. Guardar la imagen en el expediente.',
      criterios_tips: 'No escribir «ultrasonido normal». Escribir «sin derrame pericárdico; no valoré válvulas».',
      criterios_trasplante: 'Estudio formal si la imagen es mala, si lo que ves no cuadra con el paciente o si la pregunta es de válvulas, masas o medidas finas.',
      algoritmo: ['Pregunta de sí o no', 'Sonda correcta', 'Dos planos', '¿Cuadra con el paciente?', 'Anotar y guardar']
    },
    {
      nombre: 'Sonda, profundidad y brillo', color: '#3d5a73',
      definicion: 'Tres ajustes resuelven casi todas las malas imágenes: <strong>sonda, profundidad y ganancia</strong>.',
      criterios_dx: 'Manejar profundidad y ganancia es competencia obligatoria. <strong>Profundidad:</strong> lo que buscas debe quedar al centro de la pantalla. <strong>Ganancia:</strong> el líquido se ve negro, no gris. <strong>Gel:</strong> más del que crees.',
      complementarios: 'Antes de empezar, tocar un borde de la sonda y ver de qué lado se mueve la pantalla. Así sabes qué es derecha y qué es izquierda.',
      dx_diferencial: 'Pantalla negra a los lados: falta gel. Todo negro detrás de algo blanco: costilla. Todo blanco y borroso: ganancia alta o aire.',
      tx_medico: 'Mover la sonda despacio y de una sola forma a la vez: deslizar, inclinar, girar o presionar.',
      criterios_tips: 'No decidir con un solo corte. Lo real se ve en dos planos.',
      algoritmo: ['Elegir sonda', 'Gel', 'Orientar', 'Profundidad', 'Ganancia', 'Dos planos']
    },
    {
      nombre: 'Límites, limpieza y privacidad', color: '#8a6a2e',
      definicion: 'El riesgo no está en el ultrasonido. Está en <strong>decidir con una imagen que no sabes leer</strong>.',
      epidemiologia: 'Por consenso se piden de 25 a 50 estudios por tipo para tener lo básico, y cerca de 10 para guiar un procedimiento. El número solo no garantiza que sepas hacerlo.',
      criterios_dx: '<strong>Competencias obligatorias para medicina interna:</strong> elegir la sonda, manejar profundidad y ganancia, prevenir infecciones, usar funda si guías en tiempo real, relacionar la imagen con la piel y reconocer tus límites.',
      tx_medico: 'Limpiar la sonda y el equipo entre pacientes, también si es portátil. Seguir las instrucciones del fabricante.',
      criterios_tips: 'No guardar imágenes con el nombre del paciente en tu teléfono personal.',
      algoritmo: ['Practicar con supervisión', 'Comparar con el estudio formal', 'Limpiar', 'Guardar donde toca', 'Decir «no lo sé»']
    },
    {
      nombre: 'Leer el pulmón', color: '#2f6f73', figura: 'pulmon',
      definicion: 'El aire no deja pasar el ultrasonido. Por eso en el pulmón se leen <strong>artefactos</strong>: dibujos que hace el eco.',
      criterios_dx: '<strong>Deslizamiento:</strong> la pleura brilla y se mueve al respirar. <strong>Líneas A:</strong> horizontales; abajo hay aire. <strong>Líneas B:</strong> verticales, nacen en la pleura y llegan al fondo; hay líquido o densidad.',
      complementarios: '<strong>Hasta 2 líneas B por espacio:</strong> normal. <strong>3 o más:</strong> patrón intersticial. <strong>Se ve como hígado:</strong> pulmón sin aire.',
      dx_diferencial: 'Las líneas B no son sinónimo de insuficiencia cardiaca. También salen en neumonía, síndrome de distrés respiratorio y fibrosis.',
      tx_medico: 'Explorar por delante, a los lados y atrás, en ambos lados. En el seguimiento, usar la misma sonda y los mismos puntos.',
      criterios_tips: 'No explorar solo por delante: el derrame y la neumonía suelen estar atrás.',
      algoritmo: ['Encontrar dos costillas', 'Pleura entre ellas', '¿Se desliza?', '¿A o B?', 'Atrás: ¿líquido?']
    },
    {
      nombre: 'Neumotórax', color: '#8c2e3a',
      definicion: 'El aire separa las dos pleuras y <strong>deja de verse el deslizamiento</strong>.',
      epidemiologia: 'Sensibilidad de 81 a 97 % y especificidad de 94 a 100 %, según el metaanálisis.',
      criterios_dx: '<strong>Lo descarta en ese punto:</strong> deslizamiento, líneas B o pulso pulmonar. Basta uno. <strong>Lo confirma:</strong> el punto pulmonar, donde en la misma imagen el deslizamiento aparece y desaparece.',
      dx_diferencial: 'Sin deslizamiento pero sin neumotórax: intubación de un solo bronquio, atelectasia, bulas, pleurodesis o pulmón muy rígido.',
      tx_medico: 'Paciente boca arriba; empezar por la parte de adelante del tórax. Si está estable y hay duda, tomografía.',
      criterios_uci: 'Choque o falla respiratoria grave con sospecha fuerte: tratar. No hace falta buscar el punto pulmonar.',
      criterios_tips: 'No poner un tubo solo porque no viste deslizamiento.',
      algoritmo: ['Boca arriba, adelante', '¿Se desliza?', '¿Líneas B?', '¿Pulso?', 'Buscar el punto', '¿Grave? Tratar']
    },
    {
      nombre: 'Derrame pleural', color: '#3d5a73',
      definicion: 'Negro por encima del diafragma, con el pulmón flotando dentro.',
      epidemiologia: 'El ultrasonido ve desde 5 mL. La radiografía necesita cerca de 150.',
      criterios_dx: 'Primero ubicar el <strong>diafragma</strong>, con el hígado o el bazo debajo. Si atrás del líquido se ve la columna, el derrame es real: el pulmón con aire la taparía.',
      complementarios: '<strong>Negro uniforme:</strong> suele ser trasudado. <strong>Con hilos o tabiques:</strong> pensar en exudado, pus o sangre.',
      dx_diferencial: 'Espejo: arriba del diafragma se repite la imagen del hígado, sin líquido ni aire en ramas. No es neumonía.',
      tx_medico: 'Marcar el sitio y puncionar enseguida, sin mover al paciente. Mirar en dos planos y ver cómo se mueve el diafragma al respirar hondo.',
      criterios_tips: 'No puncionar sin haber visto diafragma, órgano y pulmón.',
      algoritmo: ['Diafragma', 'Hígado o bazo', '¿Líquido?', '¿Tabiques?', '¿Cuánto?', 'Marcar en dos planos']
    },
    {
      nombre: 'Neumonía', color: '#a0622d',
      definicion: 'El pulmón lleno se ve como hígado. Dentro brillan puntos o ramas blancas: aire en los bronquios.',
      epidemiologia: 'Sensibilidad de 94 % y especificidad de 96 % en adultos. Supera a la radiografía.',
      criterios_dx: 'Consolidación de borde irregular, <strong>aire en ramas que se mueve al respirar</strong>, líneas B alrededor y, a veces, derrame.',
      dx_diferencial: '<strong>Atelectasia:</strong> el aire en ramas no se mueve o no hay. <strong>Embolia:</strong> cuñas pequeñas pegadas a la pleura. <strong>Tumor:</strong> también consolida.',
      tx_medico: 'Con cuadro clínico e imagen típica no hace falta una radiografía para confirmar.',
      criterios_tips: 'No descartarla con un ultrasonido normal: si la lesión no toca la pleura, no se ve.',
      algoritmo: ['Buscar donde duele o truena', 'Atrás y abajo', '¿Como hígado?', '¿Aire que se mueve?', '¿Derrame?']
    },
    {
      nombre: 'Edema pulmonar', color: '#6b4a2f',
      definicion: 'Líquido en el pulmón: muchas líneas B, <strong>en los dos lados y más abajo que arriba</strong>.',
      epidemiologia: 'Sensibilidad de 88 % y especificidad de 90 %.',
      criterios_dx: '3 o más líneas B por espacio, en al menos 2 zonas de cada lado. Pleura lisa que se desliza. Con frecuencia, derrame en ambos lados.',
      dx_diferencial: 'Pleura gruesa e irregular, poco deslizamiento y zonas respetadas: neumonía grave o distrés respiratorio, no corazón.',
      tx_medico: 'Repetir para ver si las líneas B bajan con el diurético.',
      pronostico: 'En insuficiencia cardiaca crónica, guiar el tratamiento con ultrasonido redujo las visitas urgentes a cerca de un tercio. No cambió de forma demostrable las hospitalizaciones ni la mortalidad.',
      criterios_tips: 'No subir el diurético por líneas B de un solo lado: puede ser neumonía.',
      algoritmo: ['¿3 o más?', '¿Dos lados?', '¿Pleura lisa?', '¿Corazón débil?', 'Repetir tras el diurético']
    },
    {
      nombre: '¿Contrae bien el corazón?', color: '#8a3d4a',
      definicion: 'A ojo se clasifica en <strong>buena, regular o mala</strong>. No se da un número.',
      epidemiologia: 'Dos urgenciólogos entrenados detectaron a casi todos los pacientes con función baja. De 58 con función normal, llamaron «baja» a 7 u 8.',
      criterios_dx: '<strong>Buena:</strong> las paredes se acercan y se engruesan, y la mitral casi toca el tabique. <strong>Mala:</strong> las paredes apenas se mueven y la mitral abre poco. <strong>Vacío:</strong> las paredes se tocan al final de cada latido.',
      dx_diferencial: 'Un corazón débil puede llevar años así. No siempre explica el cuadro de hoy.',
      tx_medico: 'Mirarlo en al menos dos ventanas: paraesternal, apical o debajo del esternón.',
      criterios_tips: 'No concluir con una sola ventana mala. No escribir «sin alteraciones de la movilidad»: eso es del ecocardiograma formal.',
      algoritmo: ['Paraesternal', '¿Se acercan las paredes?', '¿Abre la mitral?', 'Otra ventana', 'Buena, regular o mala']
    },
    {
      nombre: 'Derrame pericárdico y taponamiento', color: '#8c2e3a',
      definicion: 'El derrame se ve. El <strong>taponamiento es un diagnóstico del paciente</strong>: líquido más mala perfusión.',
      epidemiologia: 'Bastan 50 mL si se juntan rápido. Menos de 10 % de los casos de un estudio llegó con presión baja, aunque la mayoría tenía derrame moderado o grande.',
      criterios_dx: 'Negro alrededor del corazón <strong>más</strong> cavidades derechas que se hunden en diástole <strong>más</strong> vena cava de más de 2 cm que colapsa menos de 50 %.',
      dx_diferencial: '<strong>Derrame pleural:</strong> queda detrás de la aorta descendente; el pericárdico, delante. <strong>Grasa:</strong> solo por delante, gris y se mueve con el corazón. <strong>Ascitis:</strong> se ve por debajo del esternón, con el ligamento falciforme adentro.',
      criterios_uci: 'Presión baja con estos datos: drenar sin esperar otro estudio.',
      criterios_tips: 'No descartarlo por presión normal. No drenar grasa. En hipertensión pulmonar, las cavidades derechas pueden no hundirse.',
      algoritmo: ['¿Hay líquido?', '¿Delante de la aorta?', '¿Se hunde el lado derecho?', '¿Vena cava llena?', '¿Presión baja? Drenar']
    },
    {
      nombre: 'Ventrículo derecho grande', color: '#6b2f3a', figura: 'ventriculos',
      definicion: 'Normalmente el derecho mide cerca de 0.6 del izquierdo. <strong>Si se igualan, está dilatado.</strong>',
      epidemiologia: 'Mirar pulmón, corazón y venas juntos detectó 90 de cada 100 embolias en pacientes graves. Especificidad: solo 69 %.',
      criterios_dx: 'Vista apical de cuatro cavidades, al final de la diástole: <strong>derecho entre izquierdo de más de 0.9</strong>. Apoyan: tabique aplanado y trombo en cavidades derechas.',
      dx_diferencial: 'Hipertensión pulmonar crónica, EPOC, infarto derecho y distrés respiratorio. Durante un paro también se dilata sin embolia.',
      tx_medico: 'Sospecha de embolia: comprimir también las venas de las piernas. Si está estable, angiotomografía.',
      criterios_tips: 'No dar trombolítico solo por un ventrículo derecho grande. No descartar embolia por un ultrasonido normal.',
      algoritmo: ['Cuatro cavidades', 'Comparar al final de la diástole', '¿Tabique plano?', 'Venas de las piernas', 'Angiotomografía']
    },
    {
      nombre: 'Vena cava inferior', color: '#3d5a73', figura: 'cava',
      definicion: 'Estima la <strong>presión del lado derecho</strong>. No dice cuánto líquido le falta al paciente.',
      criterios_dx: '<strong>Presión derecha normal:</strong> menos de 2.1 cm y colapsa más de 50 %. <strong>Alta:</strong> 2.1 cm o más y casi no colapsa. <strong>Otra combinación:</strong> zona gris.',
      complementarios: 'Medirla a 2 cm de la aurícula, en eje largo. Confirmar que es la cava y no la aorta: la cava atraviesa el hígado y entra a la aurícula.',
      dx_diferencial: 'Grande sin exceso de líquido: embolia, taponamiento, infarto derecho, crisis de asma o EPOC, ventilador. Pequeña con presión izquierda alta: también pasa.',
      tx_medico: 'Respira solo y está en choque: un colapso de 42 % o más predice que responderá a líquidos. <strong>Menos de eso no lo descarta.</strong> Levantar las piernas y medir el gasto funciona mejor.',
      criterios_tips: 'No usarla sola para dar o negar líquidos. No aplicar estos cortes en un paciente con ventilador.',
      algoritmo: ['¿Es la cava?', 'Medir a 2 cm', '¿Colapsa?', 'Corazón y pulmón', 'Decidir con todo']
    },
    {
      nombre: 'VExUS: congestión en los órganos', color: '#5a4a7a', figura: 'vexus',
      definicion: 'Mide con Doppler cuánta presión les llega de regreso a <strong>hígado, intestino y riñón</strong>. Se hace solo si la cava mide más de 2 cm.',
      criterios_dx: '<strong>Grave si:</strong> en la hepática, la onda S se invierte; en la porta, el pulso es de 50 % o más; en la renal, solo queda la onda D. <strong>Grado 1:</strong> sin datos graves. <strong>Grado 2:</strong> uno. <strong>Grado 3:</strong> dos o más.',
      complementarios: 'Pulso de la porta = (velocidad máxima − mínima) ÷ máxima. Normal: menos de 30 %.',
      epidemiologia: 'En un estudio piloto, el grado 3 detectó a todos los pacientes con presión auricular derecha de 12 mmHg o más. Era una muestra pequeña.',
      dx_diferencial: 'La cirrosis, la insuficiencia tricuspídea grave y la delgadez alteran las ondas sin que haya la congestión que parecen mostrar.',
      tx_medico: 'Sirve para seguir la descongestión: la misma persona lo repite después del diurético.',
      criterios_tips: 'No dar diurético por el grado sin ver el corazón. En taponamiento o hipertensión pulmonar, quitar volumen puede empeorarlo.',
      algoritmo: ['¿Cava de más de 2 cm?', 'Hepática', 'Porta', 'Renal', 'Contar las graves', 'Unir con el corazón']
    },
    {
      nombre: 'Trombosis de la pierna', color: '#2f6f73', figura: 'compresion',
      definicion: 'Una vena sana <strong>se aplasta por completo</strong>. Si no se aplasta, tiene un trombo.',
      epidemiologia: 'Urgenciólogos: 91 %. Residentes con 2 horas de curso: 57 %. La especificidad fue alta en ambos.',
      criterios_dx: 'Comprimir en la ingle y detrás de la rodilla, y también a lo largo del muslo: hasta 5.5 % de los trombos altos están solo ahí.',
      dx_diferencial: 'Ganglio en la ingle, nervio, quiste detrás de la rodilla o sangre lenta que se ve gris pero se aplasta.',
      tx_medico: '<strong>Se aplasta todo y la probabilidad es media o alta:</strong> repetir en 5 a 7 días o pedir ultrasonido de toda la pierna. <strong>Probabilidad baja y dímero negativo:</strong> se descarta.',
      criterios_tips: 'No dar por bueno un estudio donde no viste bien la poplítea: es el error más común. Aplicar presión suficiente: la arteria debe empezar a deformarse.',
      algoritmo: ['Probabilidad', 'Ingle', 'Muslo', 'Rodilla', '¿Se aplasta toda?', '¿Repetir?']
    },
    {
      nombre: 'Aorta abdominal', color: '#8c2e3a',
      definicion: '3 cm o más es aneurisma. Con dolor o presión baja, <strong>está roto hasta demostrar lo contrario</strong>.',
      factores_riesgo: ['Hombre de 65 años o más', 'Fumador o exfumador', 'Hipertensión', 'Familiar con aneurisma'],
      clinica: 'Dolor en abdomen, espalda o flanco, a veces con desmayo. En una persona mayor puede parecer un primer cólico renal.',
      criterios_dx: 'Medir de <strong>pared externa a pared externa</strong>, en corte transversal, desde el epigastrio hasta donde se divide.',
      dx_diferencial: 'La cava queda a la derecha del paciente y pasa pegada al hígado. La aorta está a la izquierda, separada del hígado y con ramas por delante. El pulso solo no las distingue: la cava también puede pulsar.',
      tx_medico: 'Con dolor o presión baja: cirugía vascular ya. Si está estable, angiotomografía.',
      criterios_tips: 'No medir solo la luz: el trombo la hace ver más chica. No descartar la rotura porque no hay líquido: sangra hacia atrás, donde el ultrasonido no ve.',
      algoritmo: ['Epigastrio', 'Columna y aorta', 'De fuera a fuera', 'Seguirla hasta dividirse', '¿3 cm y dolor? Cirujano']
    },
    {
      nombre: 'Líquido libre en el abdomen', color: '#a0622d',
      definicion: 'Negro con <strong>bordes en punta</strong>, entre los órganos. Se junta en las partes más bajas.',
      epidemiologia: 'En trauma, antes de llegar al hospital: sensibilidad de 60 % y especificidad de 97 %.',
      criterios_dx: 'Tres sitios: entre hígado y riñón, alrededor del bazo y en la pelvis, detrás de la vejiga.',
      dx_diferencial: 'Estómago lleno, vejiga, asa con líquido, quiste o grasa alrededor del riñón. El líquido dentro de un órgano tiene bordes redondos.',
      tx_medico: 'Antes de puncionar una ascitis: dos planos, comprobar que la capa sigue siendo gruesa al presionar y buscar vasos en la pared.',
      criterios_uci: 'Choque con líquido libre: sangrado hasta demostrar lo contrario. Cirujano.',
      criterios_tips: 'No descartar sangrado con un ultrasonido negativo. Repetirlo si el paciente cambia.',
      algoritmo: ['Hígado y riñón', 'Bazo', 'Pelvis', '¿Bordes en punta?', 'Repetir']
    },
    {
      nombre: 'Riñón dilatado', color: '#3f6b52',
      definicion: 'En el centro blanco del riñón aparece negro, en forma de ramas: <strong>orina que no baja</strong>.',
      epidemiologia: 'En cólico renal detecta la dilatación en 77 de cada 100. Especificidad: de 55 a 72 %.',
      criterios_dx: 'Ver los dos riñones y <strong>siempre la vejiga</strong>. Si los dos están dilatados, la obstrucción suele estar abajo.',
      dx_diferencial: 'Quistes: redondos y sin conexión entre sí. Vejiga muy llena: dilata ambos riñones; vaciar y volver a mirar. Vasos: el color lo aclara.',
      tx_medico: 'Vejiga llena: sonda y repetir. Vejiga vacía con riñón dilatado: tomografía sin contraste y urología.',
      criterios_uci: 'Fiebre con riñón obstruido: drenaje urgente.',
      criterios_tips: 'No descartar una piedra porque no hay dilatación.',
      algoritmo: ['Riñón derecho', 'Riñón izquierdo', 'Vejiga', '¿Fiebre?', 'Tomografía o urología']
    },
    {
      nombre: 'Vejiga: ¿retiene orina?', color: '#2f6f73',
      definicion: 'El estudio más fácil y uno de los más útiles: <strong>antes de poner una sonda, mira</strong>.',
      criterios_dx: 'Preguntar cuándo orinó y medir. En los estudios, el límite para vaciarla va de 400 a 600 mL.',
      complementarios: 'Los aparatos se equivocan: con más de 400 mL, uno subestimó en promedio 100 mL. Cerca del límite, repetir la medida.',
      dx_diferencial: 'Quiste de ovario, ascitis o útero. Si ya tiene sonda y la vejiga está llena, la sonda está tapada.',
      tx_medico: 'Poca orina y vejiga vacía: el problema no está abajo. Buscar volumen, corazón y riñón.',
      criterios_tips: 'No poner una sonda «para medir» si el ultrasonido contesta lo mismo.',
      algoritmo: ['¿Cuándo orinó?', 'Dos planos', 'Volumen', '¿Sonda tapada?', 'Vaciar o vigilar']
    },
    {
      nombre: 'Vesícula inflamada', color: '#8a6a2e',
      definicion: 'Piedra más dolor justo encima de la vesícula al presionar con la sonda.',
      epidemiologia: 'El ultrasonido detecta 71 de cada 100 colecistitis, con especificidad de 85 %. Fue parecido con radiólogos, cirujanos y urgenciólogos.',
      criterios_dx: '<strong>Piedras</strong> (el dato más sensible: 88 %), pared gruesa, líquido alrededor (el más específico: 92 %) y dolor con la sonda. <strong>Ningún signo solo basta.</strong>',
      dx_diferencial: 'Pared gruesa sin colecistitis: insuficiencia cardiaca, falla renal, ascitis o vesícula contraída porque acaba de comer.',
      tx_medico: 'Sin piedras visibles, confirmar con otro estudio. En el paciente grave puede haber colecistitis sin piedras.',
      criterios_tips: 'No operar una pared gruesa. No descartar la colecistitis con una vesícula casi normal si el cuadro es claro.',
      algoritmo: ['¿Comió?', '¿Piedras?', '¿Pared?', '¿Líquido?', '¿Duele con la sonda?', 'Estudio formal']
    },
    {
      nombre: '¿Celulitis o absceso?', color: '#7a4a2f',
      definicion: 'Cambia el tratamiento: el absceso <strong>se drena</strong>; la celulitis no.',
      epidemiologia: 'Detecta 96 de cada 100 abscesos, con especificidad de 83 %.',
      criterios_dx: '<strong>Absceso:</strong> bolsa, oscura o con mezcla de grises, cuyo contenido se mueve al presionar. <strong>Celulitis:</strong> tejido hinchado con líneas negras, como empedrado.',
      dx_diferencial: 'Encender el color antes de cortar: un aneurisma o un ganglio pueden parecer un absceso. El empedrado solo indica inflamación: también sale en otros edemas.',
      criterios_uci: 'Puntos blancos con sombra sucia bajo la piel: es gas. Si el paciente está grave, cirujano ya.',
      criterios_tips: 'No descartar fascitis necrosante con un ultrasonido normal.',
      algoritmo: ['Lado sano primero', '¿Bolsa?', '¿Se mueve?', 'Color', 'Medir y drenar']
    },
    {
      nombre: 'Guiar una punción', color: '#1f5f7a',
      definicion: 'Dos formas: <strong>marcar y puncionar</strong>, o <strong>ver la aguja entrar</strong>.',
      criterios_dx: '<strong>Marcar basta:</strong> toracocentesis y paracentesis. <strong>Ver la aguja:</strong> catéter yugular y femoral.',
      complementarios: 'Antes de un catéter central: distinguir vena de arteria, comprobar que la vena no tiene trombo y ver dónde está el pulmón. Después, <strong>ver la guía dentro de la vena</strong> antes de dilatar.',
      tx_medico: '<strong>Vena periférica difícil:</strong> elegir una de más de 0.4 cm de diámetro, a una profundidad de 0.3 a 1.5 cm. Usar un catéter largo, para que quede suficiente dentro de la vena.',
      dx_diferencial: 'La vena se aplasta con poca presión. La arteria pulsa y resiste.',
      criterios_tips: 'No avanzar si perdiste la punta. No apoyar la sonda tan fuerte que aplastes la vena.',
      algoritmo: ['Mirar antes de preparar', 'Funda y gel estériles', '¿Vena o arteria?', 'Seguir la punta', 'Ver la guía']
    },
    {
      nombre: 'Choque sin causa clara', color: '#6b2f3a', figura: 'choque',
      definicion: 'Se empieza por lo que <strong>obstruye</strong>: se ve rápido y se resuelve con un procedimiento.',
      epidemiologia: 'Especificidad de 92 a 98 % según el tipo de choque. Sensibilidad cercana a 80 o 90 %.',
      criterios_dx: '<strong>Obstructivo:</strong> derrame con colapso, ventrículo derecho grande o pulmón que no se desliza, con cava llena. <strong>Cardiogénico:</strong> corazón que apenas se mueve, líneas B y cava llena. <strong>Falta de llenado:</strong> corazón vacío que se mueve mucho y cava pequeña.',
      dx_diferencial: 'La sepsis y la hipovolemia <strong>se ven igual</strong>. Las separan la historia, la piel y el sangrado.',
      pronostico: 'Mejora el diagnóstico. El primer ensayo en pacientes con presión baja no encontró beneficio en supervivencia ni en días de estancia.',
      tx_medico: 'Empezar debajo del esternón: en una vista se ven pericardio, ventrículos y vena cava.',
      criterios_tips: 'No quedarse con el primer hallazgo: un choque puede tener dos causas.',
      algoritmo: ['Debajo del esternón', 'Pericardio', 'Ventrículos', 'Vena cava', 'Pulmones', 'Abdomen y aorta']
    },
    {
      nombre: 'Disnea aguda', color: '#2f6f73',
      definicion: 'Pulmón, corazón y piernas, en ese orden. Toma pocos minutos.',
      epidemiologia: 'Con ultrasonido, el diagnóstico llegó 63 minutos antes y el tratamiento, 27. La mortalidad no cambió de forma demostrable.',
      criterios_dx: '<strong>Líneas B en ambos lados:</strong> edema. <strong>Consolidación:</strong> neumonía. <strong>Negro atrás:</strong> derrame. <strong>Sin deslizamiento:</strong> neumotórax. <strong>Pulmón limpio con falta de oxígeno:</strong> embolia, asma o EPOC.',
      dx_diferencial: 'Es mejor que la radiografía para insuficiencia cardiaca. Es peor que la evaluación habitual para EPOC y embolia.',
      tx_medico: 'Pulmón limpio: mirar el ventrículo derecho y comprimir las venas de las piernas.',
      criterios_tips: 'No cerrar el caso con «pulmón limpio». Es una pista, no un diagnóstico.',
      algoritmo: ['¿Se desliza?', '¿A o B?', 'Atrás: ¿líquido?', 'Corazón', 'Venas']
    },
    {
      nombre: 'Paro cardiaco', color: '#8c2e3a',
      definicion: 'Las compresiones mandan. El ultrasonido cabe en la <strong>pausa de 10 segundos</strong>, y no la alarga.',
      criterios_dx: 'Buscar lo que se puede resolver: <strong>taponamiento, neumotórax a tensión, embolia e hipovolemia.</strong> Y ver si el corazón se mueve.',
      complementarios: 'Actividad eléctrica sin pulso, pero con corazón que se mueve: hay algo de circulación. Buscar una causa tratable.',
      pronostico: 'Si el corazón se mueve, es más probable recuperar el pulso. Si no se mueve, la supervivencia es muy baja.',
      dx_diferencial: 'El ventrículo derecho se dilata en muchos paros, sin que haya embolia.',
      tx_medico: 'La sonda se coloca <strong>antes</strong> de la pausa. Una persona graba 10 segundos y se interpreta después, con las compresiones en marcha.',
      criterios_tips: 'No suspender la reanimación solo porque el corazón no se mueve. Menos aún en hipotermia o intoxicación.',
      algoritmo: ['Sonda lista', 'Alguien cuenta en voz alta', 'Grabar 10 segundos', 'Comprimir', 'Interpretar', 'Tratar la causa']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El ultrasonido se puede repetir cada vez que el paciente cambia. Ahí está su mayor ventaja.',
    parametros: [
      'Edema pulmonar: líneas B antes y después del diurético, en los mismos puntos y con la misma sonda',
      'Congestión: vena cava y VExUS, de preferencia por la misma persona',
      'Derrame pleural o ascitis: antes de puncionar y si hay síntomas después',
      'Pierna con primer estudio normal y probabilidad media o alta: repetir en 5 a 7 días',
      'Sangrado sospechado con primer ultrasonido negativo: repetir si baja la presión o la hemoglobina',
      'Todo hallazgo inesperado: estudio formal con fecha y responsable'
    ],
    criterios_uci_general: 'Presión baja con derrame pericárdico, pulmón que no se desliza, ventrículo derecho grande o líquido libre en el abdomen: pedir ayuda mientras sigues explorando.',
    criterios_tips_general: 'No cambiar una conducta importante por una sola imagen dudosa. No repetir lo que no va a cambiar la decisión.',
    criterios_trasplante_general: 'Ecocardiograma o ultrasonido formal cuando la imagen es mala, la pregunta es fina o el hallazgo no cuadra con el paciente.',
    prevencion: '<strong>Sonda limpia entre pacientes:</strong> menos infecciones. <strong>Ver antes de puncionar:</strong> menos complicaciones. <strong>Anotar lo que no viste:</strong> menos falsas tranquilidades. <strong>Comparar tus estudios con los formales:</strong> así se aprende.'
  }
};

export const compCites = {
  'La pregunta antes que la sonda': { epidemiologia: [1], criterios_dx: [1], tx_medico: [1] },
  'Sonda, profundidad y brillo': { criterios_dx: [2] },
  'Límites, limpieza y privacidad': { epidemiologia: [1], criterios_dx: [2], tx_medico: [34], criterios_tips: [1, 34] },
  'Leer el pulmón': { definicion: [3], criterios_dx: [3, 5], complementarios: [4, 5], dx_diferencial: [3, 4], tx_medico: [3, 5] },
  'Neumotórax': { definicion: [5], epidemiologia: [1, 6], criterios_dx: [4, 5], dx_diferencial: [4, 5, 12], tx_medico: [4, 5, 12], criterios_uci: [4], criterios_tips: [4, 12] },
  'Derrame pleural': { definicion: [5], epidemiologia: [5], criterios_dx: [2], complementarios: [5], dx_diferencial: [12], tx_medico: [2, 4] },
  'Neumonía': { epidemiologia: [4, 7], criterios_dx: [4, 5], dx_diferencial: [4, 5], tx_medico: [4], criterios_tips: [3] },
  'Edema pulmonar': { definicion: [4], epidemiologia: [1], criterios_dx: [4, 5], dx_diferencial: [5], pronostico: [8] },
  '¿Contrae bien el corazón?': { epidemiologia: [13], criterios_dx: [35], dx_diferencial: [10] },
  'Derrame pericárdico y taponamiento': { definicion: [12], epidemiologia: [11], criterios_dx: [11, 12], dx_diferencial: [12], criterios_uci: [11], criterios_tips: [11, 12] },
  'Ventrículo derecho grande': { definicion: [33], epidemiologia: [14], criterios_dx: [12, 14], dx_diferencial: [12, 33], criterios_tips: [12, 14] },
  'Vena cava inferior': { definicion: [12], criterios_dx: [16], complementarios: [15, 17], dx_diferencial: [12], tx_medico: [15], criterios_tips: [12, 15] },
  'VExUS: congestión en los órganos': { definicion: [17, 18], criterios_dx: [17], complementarios: [17], epidemiologia: [19], dx_diferencial: [17, 18], tx_medico: [17], criterios_tips: [17] },
  'Trombosis de la pierna': { definicion: [22], epidemiologia: [20, 21], criterios_dx: [21, 22], dx_diferencial: [12, 21], tx_medico: [22], criterios_tips: [21] },
  'Aorta abdominal': { definicion: [26, 27], factores_riesgo: [27], criterios_dx: [27, 35], dx_diferencial: [17], tx_medico: [35], criterios_tips: [35] },
  'Líquido libre en el abdomen': { epidemiologia: [28], criterios_dx: [35], dx_diferencial: [2, 12], tx_medico: [2], criterios_tips: [28] },
  'Riñón dilatado': { definicion: [36], epidemiologia: [23, 24], criterios_dx: [36], criterios_tips: [23, 24] },
  'Vejiga: ¿retiene orina?': { criterios_dx: [31], complementarios: [31] },
  'Vesícula inflamada': { epidemiologia: [25], criterios_dx: [12, 25], dx_diferencial: [12], tx_medico: [12] },
  '¿Celulitis o absceso?': { epidemiologia: [29], criterios_dx: [37], dx_diferencial: [37], criterios_uci: [38] },
  'Guiar una punción': { criterios_dx: [2], complementarios: [2], tx_medico: [30], dx_diferencial: [30], criterios_tips: [2, 30] },
  'Choque sin causa clara': { definicion: [10], epidemiologia: [10], criterios_dx: [10, 35], dx_diferencial: [10], pronostico: [1], tx_medico: [10] },
  'Disnea aguda': { epidemiologia: [9], criterios_dx: [4, 5], dx_diferencial: [1], tx_medico: [5] },
  'Paro cardiaco': { definicion: [33], criterios_dx: [33], complementarios: [1], pronostico: [1, 32], dx_diferencial: [33], tx_medico: [1, 33], criterios_tips: [32] }
};

export const estigmasTitulo = 'Lo que te dicen en la guardia';
export const estigmas = [
  { s: '«La cava está chiquita, pásale un litro»', p: 'Falta ver al paciente', desc: 'La cava estima presión derecha, no cuánto líquido necesita. Ver corazón, pulmón y perfusión.' },
  { s: '«Tiene líneas B, dale furosemida»', p: '¿De un lado o de los dos?', desc: 'De un solo lado y con fiebre puede ser neumonía.' },
  { s: '«No hay deslizamiento, pon un tubo»', p: '¿Hay pulso o líneas B?', desc: 'Con cualquiera de los dos, en ese punto no hay neumotórax.' },
  { s: '«Se aplastaron las dos venas, no tiene trombosis»', p: 'Depende de la probabilidad', desc: 'Si es media o alta, repetir en 5 a 7 días.' },
  { s: '«El FAST salió negativo, no sangra»', p: 'Puede estar sangrando', desc: 'Se le escapan varios de cada 10. Repetir o pedir tomografía si está estable.' },
  { s: '«Es un cólico renal, tiene 70 años»', p: 'Mide la aorta', desc: 'Toma un minuto y puede cambiar todo.' }
];

export const escalaRefs = {
  '¿Qué me dice este punto del pulmón? (calculadora disponible)': [4, 5],
  '¿Cuánto líquido hay en la pleura? (calculadora disponible)': [4, 5],
  'Vena cava inferior (calculadora disponible)': [15, 16],
  'VExUS: congestión venosa (calculadora disponible)': [17],
  'Trombosis: ¿y ahora qué? (calculadora disponible)': [21, 22],
  'Choque: ¿qué patrón es? (calculadora disponible)': [10, 35]
};
export const escalaCalc = {
  '¿Qué me dice este punto del pulmón? (calculadora disponible)': 'usPulmon',
  '¿Cuánto líquido hay en la pleura? (calculadora disponible)': 'usDerrame',
  'Vena cava inferior (calculadora disponible)': 'usCava',
  'VExUS: congestión venosa (calculadora disponible)': 'usVexus',
  'Trombosis: ¿y ahora qué? (calculadora disponible)': 'usTrombosis',
  'Choque: ¿qué patrón es? (calculadora disponible)': 'usChoque'
};
export const compGroups = [
  { title: 'Antes de empezar', items: ['La pregunta antes que la sonda', 'Sonda, profundidad y brillo', 'Límites, limpieza y privacidad'] },
  { title: 'Pulmón', items: ['Leer el pulmón', 'Neumotórax', 'Derrame pleural', 'Neumonía', 'Edema pulmonar'] },
  { title: 'Corazón y congestión', items: ['¿Contrae bien el corazón?', 'Derrame pericárdico y taponamiento', 'Ventrículo derecho grande', 'Vena cava inferior', 'VExUS: congestión en los órganos'] },
  { title: 'Venas, abdomen y piel', items: ['Trombosis de la pierna', 'Aorta abdominal', 'Líquido libre en el abdomen', 'Riñón dilatado', 'Vejiga: ¿retiene orina?', 'Vesícula inflamada', '¿Celulitis o absceso?', 'Guiar una punción'] },
  { title: 'Juntar todo', items: ['Choque sin causa clara', 'Disnea aguda', 'Paro cardiaco'] }
];

export const complicacionesIntro = 'Veinticuatro fichas en cinco grupos. Si solo hay tiempo para tres: leer el pulmón, vena cava inferior y choque sin causa clara.';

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
  criterios_trasplante: 'Cuándo pedir el estudio formal',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Primero, qué tan grave está el paciente. Después, qué sonda usar y cuánto puedes confiar en lo que ves.';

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
  root: { title: '¿Qué quieres saber?', color: '#1f5f7a', target: 'definicion' },
  branches: [
    { title: 'Está en choque', sub: 'Debajo del esternón', color: '#6b2f3a', target: 'complicaciones', leaves: [
      { title: 'Algo obstruye', sub: 'Drenar o descomprimir', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Corazón débil', sub: 'Cardiogénico', color: '#8a3d4a', target: 'complicaciones' },
      { title: 'Corazón vacío', sub: 'Sangrado o sepsis', color: '#a0622d', target: 'complicaciones' }
    ] },
    { title: 'No respira bien', sub: 'Pulmón primero', color: '#2f6f73', target: 'complicaciones', leaves: [
      { title: 'Líneas B', sub: 'Edema o neumonía', color: '#6b4a2f', target: 'complicaciones' },
      { title: 'Pulmón limpio', sub: 'Embolia, asma, EPOC', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'No orina', sub: 'Vejiga y riñones', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Vejiga llena', sub: 'Vaciar', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Voy a puncionar', sub: 'Mirar antes', color: '#1f5f7a', target: 'complicaciones', leaves: [
      { title: 'Líquido o vena', sub: 'Dos planos', color: '#1f5f7a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [10, 33], laboratorio: [22], no_invasivos: [1, 4, 7, 28], imagen: [4, 5, 22, 26] };
export const clasificacionCite = [5, 12];
export const seguimientoCite = [1, 3, 17, 22];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const punto = (x, y, n, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><text x="${x}" y="${y + 5.5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;
const paso = (y, n, c, t, d) => `
      <rect x="6" y="${y}" width="468" height="58" rx="11" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="1.8"/>
      ${punto(30, y + 29, n, c)}
      ${rot(54, y + 25, t, 'start', true)}
      <text x="54" y="${y + 46}" font-size="14.5" fill="var(--ink-dim)">${d}</text>`;
// Pantalla de ultrasonido: siempre oscura, como en el aparato, también en modo claro. Dos costillas con sombra y la pleura entre ellas.
const pantalla = (x, dentro) => `
      <rect x="${x}" y="6" width="150" height="170" rx="8" fill="#14181c"/>
      <path d="M${x + 4} 44 Q${x + 18} 30 ${x + 32} 44" stroke="#e8ecef" stroke-width="4" fill="none"/>
      <path d="M${x + 118} 44 Q${x + 132} 30 ${x + 146} 44" stroke="#e8ecef" stroke-width="4" fill="none"/>
      <path d="M${x + 36} 60 L${x + 114} 60" stroke="#fff" stroke-width="4"/>
      ${dentro}`;
// Onda de Doppler venoso sobre su línea de base.
const onda = (x, y, d, c) => `
      <path d="M${x} ${y} L${x + 112} ${y}" stroke="var(--ink-dim)" stroke-width="1" stroke-dasharray="4 4"/>
      <path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

export const figuras = {
  'pulmon': {
    titulo: 'Tres imágenes del pulmón',
    fuente: 'Revisión de ultrasonido pulmonar, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 282" role="img" aria-labelledby="poc-p-t poc-p-d">
      <title id="poc-p-t">Tres imágenes del pulmón</title>
      <desc id="poc-p-d">Tres pantallas de ultrasonido. Líneas A: rayas horizontales repetidas, hay aire. Líneas B: rayos verticales que nacen en la pleura y llegan al fondo, hay líquido o densidad. Consolidación: tejido gris como hígado con puntos blancos de aire.</desc>
      ${pantalla(6, [92, 124, 156].map((y, i) => `<path d="M46 ${y} L116 ${y}" stroke="#fff" stroke-width="3" stroke-opacity="${0.75 - i * 0.2}"/>`).join(''))}
      ${pantalla(165, [212, 229, 246, 263].map(x => `<path d="M${x} 62 L${x - 3} 174 L${x + 5} 174 Z" fill="#fff" fill-opacity=".72"/>`).join(''))}
      ${pantalla(324, '<path d="M362 66 L436 66 L446 142 Q400 168 350 146 Z" fill="#8b949b"/><path d="M400 78 L396 100 L380 116 M396 100 L414 120 M414 120 L410 136" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>')}
      ${rot(81, 202, 'Líneas A', 'middle', true)}${rot(240, 202, 'Líneas B', 'middle', true)}${rot(399, 202, 'Consolidación', 'middle', true)}
      ${rot(81, 224, 'Abajo hay aire', 'middle')}${rot(240, 224, 'Líquido', 'middle')}${rot(399, 224, 'Pulmón sin aire', 'middle')}
      ${rot(240, 244, 'o densidad', 'middle')}
      ${pie(274, 'La raya blanca de arriba es la pleura: debe moverse')}
    </svg>`
  },
  'ventriculos': {
    titulo: 'Comparar los dos ventrículos',
    fuente: 'Guía de errores frecuentes, 2016, y revisión de paro, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="poc-v-t poc-v-d">
      <title id="poc-v-t">Comparar los dos ventrículos</title>
      <desc id="poc-v-d">Vista de cuatro cavidades. Normal: el ventrículo derecho mide cerca de 0.6 del izquierdo. Dilatado: el derecho mide más de 0.9 del izquierdo y empuja el tabique.</desc>
      <path d="M44 176 Q34 84 112 24 Q206 78 198 176 Z" fill="${AZUL}" fill-opacity=".10" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M112 24 Q100 100 100 176" stroke="var(--ink)" stroke-width="5" fill="none"/>
      <path d="M52 164 L94 164" stroke="${AZUL}" stroke-width="4"/><path d="M108 164 L190 164" stroke="${AZUL}" stroke-width="4"/>
      ${rot(73, 150, 'VD', 'middle', true)}${rot(149, 150, 'VI', 'middle', true)}
      <path d="M282 176 Q272 84 360 24 Q444 78 438 176 Z" fill="${ROJO}" fill-opacity=".10" stroke="var(--ink)" stroke-width="2.5"/>
      <path d="M360 24 Q392 100 370 176" stroke="var(--ink)" stroke-width="5" fill="none"/>
      <path d="M290 164 L364 164" stroke="${ROJO}" stroke-width="4"/><path d="M380 164 L430 164" stroke="${ROJO}" stroke-width="4"/>
      ${rot(327, 150, 'VD', 'middle', true)}${rot(406, 150, 'VI', 'middle', true)}
      ${rot(120, 206, 'Normal', 'middle', true)}${rot(360, 206, 'Dilatado', 'middle', true)}
      ${rot(120, 228, 'VD ÷ VI cerca de 0.6', 'middle')}${rot(360, 228, 'VD ÷ VI más de 0.9', 'middle')}
      ${pie(260, 'Medir al final de la diástole, junto a las válvulas')}
    </svg>`
  },
  'cava': {
    titulo: 'Vena cava: tamaño y colapso',
    fuente: 'Revisión en insuficiencia cardiaca aguda, 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="poc-c-t poc-c-d">
      <title id="poc-c-t">Vena cava: tamaño y colapso</title>
      <desc id="poc-c-d">Izquierda: vena de menos de 2.1 centímetros que se cierra más de la mitad al inspirar; presión derecha normal. Derecha: vena de 2.1 centímetros o más que casi no cambia; presión derecha alta.</desc>
      <path d="M14 62 C60 62 74 82 116 82 C158 82 172 62 222 62 L222 118 C172 118 158 98 116 98 C74 98 60 118 14 118 Z" fill="${VERDE}" fill-opacity=".22" stroke="${VERDE}" stroke-width="2.5"/>
      <path d="M258 40 C320 40 340 46 362 46 C392 46 410 40 466 40 L466 140 C410 140 392 134 362 134 C340 134 320 140 258 140 Z" fill="${ROJO}" fill-opacity=".20" stroke="${ROJO}" stroke-width="2.5"/>
      ${rot(116, 34, 'Se cierra al inspirar', 'middle')}
      ${rot(362, 26, 'Casi no cambia', 'middle')}
      ${rot(116, 178, 'Menos de 2.1 cm', 'middle', true)}${rot(362, 178, '2.1 cm o más', 'middle', true)}
      ${rot(116, 200, 'Colapsa más de 50 %', 'middle')}${rot(362, 200, 'Colapsa menos de 50 %', 'middle')}
      ${rot(116, 222, 'Presión derecha normal', 'middle')}${rot(362, 222, 'Presión derecha alta', 'middle')}
      ${pie(260, 'Solo si respira sin ventilador')}
    </svg>`
  },
  'vexus': {
    titulo: 'VExUS: tres venas, tres ondas',
    fuente: 'Guía práctica de VExUS, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="poc-x-t poc-x-d">
      <title id="poc-x-t">VExUS: tres venas, tres ondas</title>
      <desc id="poc-x-d">Cuadro de ondas Doppler. Hepática: normal, onda S mayor que D; leve, S menor que D; grave, S invertida. Porta: normal, continua con pulso menor de 30 por ciento; leve, de 30 a 49; grave, 50 o más. Renal: normal, continua; leve, dos ondas separadas; grave, solo onda D.</desc>
      ${rot(172, 22, 'Normal', 'middle', true)}${rot(292, 22, 'Leve', 'middle', true)}${rot(412, 22, 'Grave', 'middle', true)}
      ${rot(8, 76, 'Hepática', 'start', true)}${rot(8, 180, 'Porta', 'start', true)}${rot(8, 284, 'Renal', 'start', true)}
      ${onda(116, 56, 'M116 58 Q134 118 152 58 Q170 88 188 58 L196 48 L204 56 L226 58', VERDE)}
      ${onda(236, 56, 'M236 58 Q254 82 272 58 Q292 116 312 58 L320 48 L328 56 L346 58', AMBAR)}
      ${onda(356, 66, 'M356 66 Q374 34 392 66 Q412 122 432 66 L466 66', ROJO)}
      ${rot(172, 116, 'S más que D', 'middle')}${rot(292, 116, 'S menos que D', 'middle')}${rot(412, 116, 'S invertida', 'middle')}
      ${onda(116, 196, 'M116 160 Q130 154 144 160 Q158 166 172 160 Q186 154 200 160 Q214 166 228 160', VERDE)}
      ${onda(236, 196, 'M236 172 Q250 146 264 172 Q278 184 292 172 Q306 146 320 172 Q334 184 346 172', AMBAR)}
      ${onda(356, 196, 'M356 190 Q374 128 392 190 L412 190 Q430 128 448 190 L466 190', ROJO)}
      ${rot(172, 220, 'Menos de 30 %', 'middle')}${rot(292, 220, '30 a 49 %', 'middle')}${rot(412, 220, '50 % o más', 'middle')}
      ${onda(116, 256, 'M116 280 Q144 288 172 280 Q200 288 228 280', VERDE)}
      ${onda(236, 256, 'M240 258 Q256 300 272 258 M286 258 Q302 300 318 258', AMBAR)}
      ${onda(356, 256, 'M392 258 Q412 312 432 258', ROJO)}
      ${rot(172, 326, 'Continua', 'middle')}${rot(292, 326, 'Dos ondas', 'middle')}${rot(412, 326, 'Solo D', 'middle')}
      ${pie(362, '1: ninguna grave · 2: una · 3: dos o más')}
    </svg>`
  },
  'compresion': {
    titulo: 'La vena sana se aplasta',
    fuente: 'Revisión de ultrasonido con compresión, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="poc-t-t poc-t-d">
      <title id="poc-t-t">La vena sana se aplasta</title>
      <desc id="poc-t-d">Tres dibujos. Sin presionar se ven dos círculos: la arteria y la vena. Al presionar, la vena sana desaparece y la arteria queda. Con trombo, la vena no se aplasta.</desc>
      ${[[6, 0], [165, 1], [324, 2]].map(([x, i]) => `<rect x="${x}" y="30" width="150" height="130" rx="8" fill="${AZUL}" fill-opacity=".08" stroke="var(--line)" stroke-width="1.5"/>
      <rect x="${x + 48}" y="${i ? 14 : 6}" width="54" height="22" rx="5" fill="var(--ink-dim)"/>
      <circle cx="${x + 46}" cy="104" r="19" fill="${ROJO}" fill-opacity=".28" stroke="${ROJO}" stroke-width="3"/>`).join('')}
      <ellipse cx="106" cy="104" rx="27" ry="24" fill="${AZUL}" fill-opacity=".30" stroke="${AZUL}" stroke-width="3"/>
      <path d="M240 104 L300 104" stroke="${AZUL}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="424" cy="104" rx="27" ry="23" fill="${AZUL}" fill-opacity=".30" stroke="${AZUL}" stroke-width="3"/>
      <ellipse cx="424" cy="106" rx="17" ry="14" fill="var(--ink-dim)"/>
      ${rot(81, 188, 'Sin presionar', 'middle', true)}${rot(240, 188, 'Vena sana', 'middle', true)}${rot(399, 188, 'Con trombo', 'middle', true)}
      ${rot(81, 210, 'Arteria y vena', 'middle')}${rot(240, 210, 'Desaparece', 'middle')}${rot(399, 210, 'No se aplasta', 'middle')}
      ${pie(256, 'Presionar hasta que la arteria empiece a deformarse')}
    </svg>`
  },
  'choque': {
    titulo: 'Choque: el orden importa',
    fuente: 'Metaanálisis de ultrasonido en choque, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="poc-s-t poc-s-d">
      <title id="poc-s-t">Choque: el orden importa</title>
      <desc id="poc-s-d">Cinco pasos. Uno, pericardio: líquido con colapso, drenar. Dos, ventrículo derecho grande: pensar en embolia. Tres, pulmón que no se desliza: descomprimir. Cuatro, ventrículo izquierdo débil: cardiogénico. Cinco, corazón vacío con vena cava pequeña: sangrado o sepsis.</desc>
      ${paso(6, 1, ROJO, '¿Líquido en el pericardio?', 'Con colapso y vena cava llena: drenar')}
      ${paso(70, 2, ROJO, '¿Ventrículo derecho grande?', 'Pensar en embolia: ver las piernas')}
      ${paso(134, 3, ROJO, '¿Pulmón que no se desliza?', 'Neumotórax a tensión: descomprimir')}
      ${paso(198, 4, AMBAR, '¿Corazón que apenas se mueve?', 'Cardiogénico: cuidado con los líquidos')}
      ${paso(262, 5, AZUL, '¿Corazón vacío y cava pequeña?', 'Sangrado o sepsis: ver abdomen y aorta')}
      ${pie(346, 'Los tres primeros se resuelven con las manos')}
    </svg>`
  }
};
