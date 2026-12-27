// topics/neoplasia-endocrina-multiple/content.js - NEM1, NEM2, NEM4 y NEM5, tumores neuroendocrinos funcionantes, carcinoide y hormonas ectópicas.
// Fuentes (los números son los de bibliografia[]):
//   [1] Brandi 2025, recomendaciones de NEM1 (PDF en Bibliografia/).   [2] Consenso AACE 2025 de NEM1.   [3] Raue 2018 y [4] Li 2020, NEM2.
//   [5] Frederiksen 2019, NEM4.   [6] Magi 2023, tumores pancreáticos funcionantes.   [7] Jensen 2025, Zollinger-Ellison.
//   [8] Guía ENETS 2022, carcinoide.   [9] Hayes 2022, ACTH ectópica.   [10] Kometas 2025, calcio alto por tumor.
//   [11] Karamanolis 2024 y [12] Warren 2023: las mismas que ya sostienen las fichas de Paraneoplásicos.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - Vigilancia de NEM1 según [1]; donde [2] difiere (hipófisis y tórax cada 1 a 3 años), se dice.
//   - Secreción ectópica: un solo mapa que remite a Paraneoplásicos y a Cushing, sin repetir dosis.
//   - Cáncer medular: aquí solo lo hereditario; lo demás vive en Nódulo y cáncer de tiroides.
//   - No retirar el inhibidor de la bomba por cuenta propia ante sospecha de gastrinoma [1, 7].
//   - Dosis: solo las que traen las fuentes. La de diazóxido (3 a 8 mg/kg/día) está en [2].
// La guía ATA 2015 de cáncer medular no se pudo abrir completa: sus edades salen de la tabla 1 de [4], y así se dice en la ficha.
// Sin cita, por criterio clínico: parte de «Cuándo es urgente» y de los diferenciales, y péptido C bajo con insulina alta = insulina inyectada.

export const meta = {
  id: 'neoplasia-endocrina-multiple',
  titulo: 'Neoplasia endocrina múltiple y secreción hormonal ectópica',
  accent: '#6a4f63'
};

export const definicionText = `<p style="margin:0 0 14px;">En la <strong>neoplasia endocrina múltiple (NEM)</strong> una sola persona forma tumores en dos o más glándulas, por una variante heredada. Cada hijo tiene 50 % de probabilidad de recibirla. Por eso el diagnóstico nunca es de una persona: <strong>es de una familia</strong>.</p>
<p style="margin:0 0 14px;">Dos cuadros concentran casi todo. <strong>NEM1</strong> (gen MEN1): paratiroides, páncreas e hipófisis. <strong>NEM2</strong> (gen RET): cáncer medular de tiroides y feocromocitoma. En NEM2 hay una regla que salva vidas: <strong>buscar el feocromocitoma antes de cualquier cirugía</strong>.</p>
<p style="margin:0;">La <strong>secreción ectópica</strong> es otra cosa: un tumor produce una hormona que no le corresponde. Se reconoce porque el cuadro hormonal avanza rápido o no encaja con la glándula habitual.</p>`;
export const definicionCite = [1, 3, 4, 9];

export const bibliografia = [
  'Brandi ML, Pieterman CRC, English KA, Lines KE, Shariq OA, Marini F, et al. Multiple endocrine neoplasia type 1 (MEN1): recommendations and guidelines for best practice. Lancet Diabetes Endocrinol. 2025;13(8):699-721. doi:10.1016/S2213-8587(25)00119-6',
  'Del Rivero J, Gangi A, Annes JP, Jasim S, Keller J, Lundholm MD, et al. American Association of Clinical Endocrinology Consensus Statement on Management of Multiple Endocrine Neoplasia Type 1. Endocr Pract. 2025. doi:10.1016/j.eprac.2025.02.001',
  'Raue F, Frank-Raue K. Update on Multiple Endocrine Neoplasia Type 2: Focus on Medullary Thyroid Carcinoma. J Endocr Soc. 2018;2(8):933-943. doi:10.1210/js.2018-00178',
  'Li SY, Ding YQ, Si YL, Ye MJ, Xu CM, Qi XP. 5P Strategies for Management of Multiple Endocrine Neoplasia Type 2: A Paradigm of Precision Medicine. Front Endocrinol (Lausanne). 2020;11:543246. doi:10.3389/fendo.2020.543246',
  'Frederiksen A, Rossing M, Hermann P, Ejersted C, Thakker RV, Frost M. Clinical Features of Multiple Endocrine Neoplasia Type 4: Novel Pathogenic Variant and Review of Published Cases. J Clin Endocrinol Metab. 2019;104(9):3637-3646. doi:10.1210/jc.2019-00082',
  'Magi L, Marasco M, Rinzivillo M, Faggiano A, Panzuto F. Management of Functional Pancreatic Neuroendocrine Neoplasms. Curr Treat Options Oncol. 2023;24(7):725-741. doi:10.1007/s11864-023-01085-0',
  'Jensen RT, Ramos-Alvarez I, Norton JA. Current Medical Controversies in Zollinger-Ellison Syndrome. Biomedicines. 2025;13(12):3051. doi:10.3390/biomedicines13123051',
  'Grozinsky-Glasberg S, Davar J, Hofland J, Dobson R, Prasad V, Pascher A, et al. European Neuroendocrine Tumor Society (ENETS) 2022 Guidance Paper for Carcinoid Syndrome and Carcinoid Heart Disease. J Neuroendocrinol. 2022;34(7):e13146. doi:10.1111/jne.13146',
  "Hayes AR, Grossman AB. Distinguishing Cushing's disease from the ectopic ACTH syndrome: Needles in a haystack or hiding in plain sight? J Neuroendocrinol. 2022;34(8):e13137. doi:10.1111/jne.13137",
  'Kometas ML, Maalouf NM. Hypercalcemia of Malignancy: Mechanisms and Therapeutic Implications of Concurrently Elevated PTHrP and Calcitriol. J Endocr Soc. 2025;9(9):bvaf104. doi:10.1210/jendso/bvaf104',
  'Karamanolis NN, Kounatidis D, Vallianou NG, Alexandropoulos K, Kovlakidi E, Kaparou P, et al. Paraneoplastic hypoglycemia: an overview for optimal clinical guidance. Metabol Open. 2024;23:100305. doi:10.1016/j.metop.2024.100305',
  'Warren AM, Grossmann M, Christ-Crain M, Russell N. Syndrome of inappropriate antidiuresis: from pathophysiology to management. Endocr Rev. 2023;44(5):819-861. doi:10.1210/endrev/bnad010'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sospecha NEM1',
      tituloB: 'Sospecha NEM2',
      compensada: 'Hiperparatiroidismo <strong>antes de los 30 años</strong> o en varias glándulas. Gastrinoma a cualquier edad. Dos tumores de la tríada: paratiroides, páncreas o duodeno, e hipófisis. En la piel: angiofibromas, colagenomas y lipomas.',
      descompensada: '<strong>Todo cáncer medular de tiroides</strong>, aunque parezca aislado. Feocromocitoma con nódulo tiroideo. Neuromas en labios y lengua con cuerpo alto y delgado. Prurito crónico en la espalda con placa pigmentada.'
    },
    laboratorio: [
      { prueba: 'Calcio y paratohormona', utilidad: 'Primera puerta de NEM1. Calcio alto con paratohormona alta o «normal» es hiperparatiroidismo primario.' },
      { prueba: 'Metanefrinas en plasma u orina de 24 horas', utilidad: '<strong>Antes de cualquier cirugía en NEM2.</strong> Si son normales, descartan feocromocitoma.' },
      { prueba: 'Calcitonina y antígeno carcinoembrionario', utilidad: 'Marcan el cáncer medular. La calcitonina sube con la cantidad de tumor.' },
      { prueba: 'Gastrina en ayuno, con pH gástrico', utilidad: 'La gastrina sola no diagnostica: también sube con omeprazol y con gastritis atrófica.' },
      { prueba: '5-HIAA en orina de 24 horas', utilidad: 'Sospecha de síndrome carcinoide. Mejor en dos recolecciones y sin plátano, piña, tomate, aguacate ni nueces.' },
      { prueba: 'Estudio genético', utilidad: 'MEN1, RET y, si son negativos con cuadro claro, un panel con CDKN1B, MAX y otros.' }
    ],
    no_invasivos: [
      { metodo: 'Ayuno supervisado de 72 horas', interpretacion: 'Confirma el insulinoma. Se hace hospitalizado.', cutoff: 'Glucosa de 40 mg/dL o menos con insulina de 6 µU/mL o más' },
      { metodo: 'NT-proBNP en carcinoide', interpretacion: 'Busca daño del corazón derecho antes de que haya síntomas.', cutoff: 'Más de 260 pg/mL: ecocardiograma' },
      { metodo: 'Prueba de secretina', interpretacion: 'Aclara la gastrina poco elevada con pH ácido. Casi no está disponible.', cutoff: 'Aumento de 120 pg/mL o más' }
    ],
    imagen: [
      { modalidad: 'Resonancia de abdomen', hallazgos: 'Primera opción para vigilar páncreas y suprarrenales en NEM1.' },
      { modalidad: 'PET con análogo de somatostatina', hallazgos: 'Antes de operar páncreas o duodeno. También busca el primario en ACTH ectópica y carcinoide.' },
      { modalidad: 'Ultrasonido endoscópico', hallazgos: 'Muy sensible para tumores pequeños. Puede pasar por alto la cola del páncreas. En NEM1 no se biopsia de rutina.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'En todo carcinoide con NT-proBNP alto o datos de falla derecha.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>NEM1 (MEN1):</strong> paratiroides, páncreas y duodeno, hipófisis. <strong>NEM2A (RET):</strong> cáncer medular, feocromocitoma, paratiroides. <strong>NEM2B (RET M918T):</strong> cáncer medular muy temprano, feocromocitoma, neuromas; casi nunca paratiroides. <strong>NEM4 (CDKN1B):</strong> parecida a NEM1. <strong>NEM5 (MAX):</strong> feocromocitoma, paraganglioma, y a veces paratiroides o hipófisis.',
    escalas: [
      { nombre: 'Vigilancia en NEM1 según la edad (calculadora disponible)', componentes: 'Edad · sexo · síntomas · tumor de páncreas conocido', formula: 'Recomendaciones internacionales de 2025.', interpretacion: 'Dice qué estudio toca, desde cuándo y cada cuánto.' },
      { nombre: 'Variante de RET: qué hacer (calculadora disponible)', componentes: 'Variante · edad · calcitonina · metanefrinas', formula: 'Categorías ATA 2015, tomadas de una revisión.', interpretacion: 'Da el riesgo, el momento de la tiroidectomía y cuándo buscar feocromocitoma.' },
      { nombre: 'Lectura del ayuno en hipoglucemia (calculadora disponible)', componentes: 'Glucosa · insulina · péptido C', formula: 'Sugerente: glucosa menor de 55 mg/dL con insulina de 3 µU/mL o más.', interpretacion: 'Separa insulinoma, insulina inyectada y causas sin insulina.' },
      { nombre: 'Lectura de la gastrina (calculadora disponible)', componentes: 'Gastrina · límite del laboratorio · pH gástrico · inhibidor de la bomba', formula: 'Gastrina de 10 veces el límite o más con pH de 2 o menos.', interpretacion: 'Dice si hay gastrinoma, si falta una prueba o si la cifra no se puede leer.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'NEM: cuándo sospecharla', color: '#6a4f63', figura: 'mapa-nem',
      definicion: 'Tumores en dos o más glándulas endocrinas, por una variante que se hereda de forma dominante.',
      fisiopatologia: 'NEM1: se pierde un freno, la menina. NEM2: se queda encendido un acelerador, el receptor RET. En los dos casos aparecen tumores múltiples, en ambos lados y a edad temprana.',
      epidemiologia: 'Son raras. En una familia con NEM1, el diagnóstico de los parientes llega unos 3.5 años después del primer caso (mediana).',
      factores_riesgo: ['Familiar de primer grado con NEM', 'Hiperparatiroidismo antes de los 30 años', 'Dos tumores endocrinos en una persona', 'Cáncer medular de tiroides', 'Gastrinoma', 'Tumor neuroendocrino del timo'],
      clinica: 'Pregunta por cálculos renales, úlceras, cirugía de cuello y muertes súbitas en la familia. Mira labios, lengua y piel de la cara y la espalda.',
      criterios_dx: 'NEM1, por una de tres vías: dos de los tres tumores principales, un tumor con familiar de primer grado afectado, o la variante MEN1 aunque no haya síntomas. NEM2: variante de RET.',
      laboratorio: 'Calcio y paratohormona en todos. Después, dirigido: prolactina, IGF-1 y gastrina si parece NEM1; calcitonina y metanefrinas si parece NEM2.',
      dx_diferencial: 'Hiperparatiroidismo familiar aislado, hipercalcemia hipocalciúrica familiar, von Hippel-Lindau, neurofibromatosis tipo 1. También la coincidencia: el adenoma de hipófisis y el de paratiroides son comunes.',
      tx_medico: 'Enviar a un centro con experiencia y varios especialistas. Un cirujano que ignora el síndrome puede dejar glándulas enfermas.',
      tx_farmacologico: 'Ningún fármaco previene los tumores. Se trata cada exceso hormonal.',
      criterios_uci: 'Crisis hipertensiva, calcio mayor de 14 mg/dL con síntomas, hipoglucemia con convulsión o sangrado digestivo masivo.',
      criterios_tips: 'Un joven operado de paratiroides que vuelve con calcio alto tiene NEM1 <strong>hasta demostrar lo contrario</strong>.',
      criterios_trasplante: 'De por vida, aunque hoy no haya tumores. El familiar sin la variante deja la vigilancia.',
      pronostico: 'En NEM1, dos de cada tres mueren por una causa del síndrome. Lo que más pesa es el tumor neuroendocrino con metástasis.',
      algoritmo: ['¿Tumor joven o múltiple?', 'Historia de tres generaciones', 'Calcio y paratohormona', '¿Cáncer medular? Metanefrinas', 'Estudio genético', 'Estudiar a la familia']
    },
    {
      nombre: 'NEM1: paratiroides', color: '#8a6a2e',
      definicion: 'Hiperparatiroidismo primario que afecta a varias glándulas. Es el tumor más frecuente y casi siempre el primero.',
      fisiopatologia: 'Todas las glándulas tienen la variante, pero no crecen al mismo tiempo. Por eso quitar solo una casi siempre falla.',
      epidemiologia: 'Afecta a cerca de 90 %. A diferencia del esporádico, no predomina en mujeres.',
      factores_riesgo: ['Variante MEN1', 'Edad mayor de 20 años', 'Cirugía previa incompleta', 'Glándulas de más, en 10 %'],
      clinica: 'Al inicio, nada. Después: sed, orina abundante, estreñimiento, cálculos y pérdida de hueso.',
      criterios_dx: 'Calcio alto con paratohormona alta o inapropiadamente normal.',
      laboratorio: 'Calcio corregido, paratohormona, creatinina y calcio en orina de 24 horas. En el adulto, densitometría de columna, cadera y antebrazo.',
      dx_diferencial: 'Hiperparatiroidismo esporádico, hipercalcemia hipocalciúrica familiar, litio, tiazidas.',
      tx_medico: 'Sin síntomas ni daño, <strong>se puede vigilar</strong>. Operar si hay síntomas, daño en hueso o riñón, o calcio más de 1 mg/dL sobre el límite de forma constante. Cirugía de elección: quitar 3 a 3.5 glándulas, con timectomía por el cuello.',
      tx_farmacologico: 'Cinacalcet si espera cirugía o no puede operarse. Baja el calcio, pero uno de cada tres tiene náusea, diarrea u otros efectos.',
      criterios_uci: 'Calcio mayor de 14 mg/dL, confusión o arritmia. Tras la cirugía: hormigueo, espasmos o convulsión por calcio bajo.',
      criterios_tips: 'Con <strong>gastrinoma y calcio alto</strong>, corregir la paratiroides mejora la gastrina en 20 %. Cuenta para decidir cuándo operar.',
      criterios_trasplante: 'Calcio cada año. Antes de reoperar: imagen para localizar la glándula y revisión de cuerdas vocales.',
      pronostico: 'Vuelve en 40 a 60 % tras la cirugía subtotal. El hipoparatiroidismo de larga duración va de 6 a 30 %.',
      algoritmo: ['Calcio y paratohormona', '¿Síntomas, hueso o riñón?', '¿Más de 1 mg/dL sobre el límite?', 'No: vigilar', 'Sí: cirugía subtotal y timo', 'Calcio cada año']
    },
    {
      nombre: 'NEM1: páncreas y duodeno', color: '#a0522d',
      definicion: 'Tumores neuroendocrinos, casi siempre múltiples. La mayoría no produce hormonas con efecto.',
      fisiopatologia: 'Nacen muchos tumores pequeños a la vez. El más grande no siempre es el que produce la hormona.',
      epidemiologia: 'Los no funcionantes pasan de 8 % a los 15 años a 80 % a los 80 años. Les siguen el gastrinoma del duodeno y el insulinoma.',
      factores_riesgo: ['Tamaño mayor de 2 cm', 'Crecimiento en estudios seguidos', 'Ki-67 alto', 'Gastrina muy elevada'],
      clinica: 'El no funcionante no avisa. Los otros sí: hipoglucemia, úlceras, diarrea o erupción.',
      criterios_dx: 'Resonancia de abdomen cada 2 a 3 años, desde los 10 a 15 años. Sin biopsia de rutina.',
      laboratorio: 'Gastrina en ayuno cada año en el adulto. La cromogranina A y otros marcadores <strong>ya no se piden</strong> para tamizaje.',
      dx_diferencial: 'Quiste o adenocarcinoma de páncreas, bazo accesorio, metástasis.',
      tx_medico: 'No funcionante de 2 cm o menos: se vigila. Imagen a los 6 a 12 meses, otra a los 12 y, si crece menos de 1 mm al año, cada 1 a 2 años. Mayor de 2 cm o en crecimiento: valorar cirugía.',
      tx_farmacologico: 'El no funcionante estable no necesita fármacos. Si produce hormona, se trata según cuál: inhibidor de la bomba, diazóxido o análogo de somatostatina.',
      criterios_uci: 'Hipoglucemia con coma, úlcera perforada, sangrado o diarrea con choque.',
      criterios_tips: 'Antes de operar: <strong>PET con análogo de somatostatina</strong>. Puede cambiar el plan.',
      criterios_trasplante: 'Oncología y cirugía de páncreas en un centro con experiencia.',
      pronostico: 'Es la principal causa de muerte temprana en NEM1. Los no funcionantes dan metástasis a distancia en 15 a 20 %.',
      algoritmo: ['Resonancia de abdomen', '¿Produce hormona?', '¿2 cm o menos? Vigilar', '6 a 12 meses y otra a los 12', '¿Crece o pasa de 2 cm?', 'PET y junta quirúrgica']
    },
    {
      nombre: 'NEM1: hipófisis, tórax y suprarrenal', color: '#5f6f8f',
      definicion: 'Los otros tres sitios que se vigilan. El timo es el menos frecuente y el más agresivo.',
      fisiopatologia: 'El adenoma de hipófisis suele producir hormona, sobre todo prolactina. El tumor del timo casi nunca la produce: solo se ve en la imagen.',
      epidemiologia: 'Hipófisis: 36 a 52 %. Pulmón, confirmado: cerca de 5 %. Timo: 2 a 8 %, más en hombres. Suprarrenal: cerca de 40 % a los 80 años.',
      factores_riesgo: ['Sexo masculino, para el timo', 'Tabaco, para el timo', 'Nódulo suprarrenal mayor de 1 cm'],
      clinica: 'Galactorrea, amenorrea, poco deseo, cambio de talla de anillo, pérdida de visión lateral. El tórax no da síntomas hasta tarde.',
      criterios_dx: 'Resonancia de hipófisis cada 3 a 5 años, desde los 15 si se decide en el menor. Tomografía de tórax cada 3 a 5 años desde los 20 a 25. El consenso AACE pide ambas <strong>cada 1 a 3 años</strong>.',
      laboratorio: 'Prolactina e IGF-1 cada año en el adulto. Suprarrenal mayor de 1 cm o con síntomas: supresión con dexametasona, aldosterona, renina y metanefrinas.',
      dx_diferencial: 'Acromegalia por GHRH de un tumor de páncreas o de pulmón. Cushing por ACTH ectópica. En ambos la hipófisis puede no ser la culpable.',
      tx_medico: 'Hipófisis: igual que en quien no tiene NEM. Timo: cirugía. Pulmón de menos de 1 a 2 cm: se puede vigilar. Suprarrenal: operar si pasa de 4 cm, crece en 6 meses o se ve sospechoso.',
      tx_farmacologico: 'Prolactinoma: agonista dopaminérgico, como cabergolina. Responde igual que fuera de NEM1.',
      criterios_uci: 'Cefalea súbita con pérdida visual: apoplejía hipofisaria. Cara y cuello hinchados: compresión de la vena cava.',
      criterios_tips: 'Quitar el timo por el cuello en la cirugía de paratiroides <strong>no lo elimina por completo</strong>. La vigilancia del tórax sigue.',
      criterios_trasplante: 'La resonancia de hipófisis puede terminar a los 75 años si siempre fue normal. Los análisis continúan.',
      pronostico: 'Timo: supervivencia a 10 años de 33 %. Pulmón: evolución lenta y favorable.',
      algoritmo: ['Prolactina e IGF-1', 'Resonancia de hipófisis', 'Tomografía de tórax', '¿Masa en el timo? Cirugía', '¿Suprarrenal mayor de 1 cm?', 'Estudio hormonal']
    },
    {
      nombre: 'Estudio genético y familia', color: '#4f6f6a',
      definicion: 'Buscar la variante en el caso índice y después, en cascada, en los familiares de primer grado.',
      fisiopatologia: 'Herencia dominante: cada hijo tiene 50 %. En NEM2B, cerca de 90 % son variantes nuevas: <strong>una familia sana no la descarta</strong>.',
      epidemiologia: 'En 10 a 30 % de los casos clínicos de NEM1 no se encuentra variante. Hasta 7.3 % de los medulares que parecen esporádicos tienen RET germinal.',
      factores_riesgo: ['Dos tumores clásicos de NEM1', 'Gastrinoma o varios tumores de páncreas', 'Cáncer medular a cualquier edad', 'Tumor neuroendocrino del timo', 'Adenoma de hipófisis en menores de 19 años'],
      clinica: 'Dibuja el árbol familiar. Pregunta por diagnósticos separados que nadie unió: «le operaron la tiroides», «tenía piedras», «murió en una cirugía».',
      criterios_dx: 'Variante patógena o probablemente patógena. Una <strong>de significado incierto no confirma</strong> ni autoriza cirugía preventiva.',
      laboratorio: 'Secuenciación y búsqueda de deleciones de MEN1, de preferencia en un panel. Cáncer medular: RET siempre. En NEM1 negativa: CDKN1B, CDC73, CASR, RET, MAX y AIP.',
      dx_diferencial: 'Mosaicismo, dos tumores comunes por coincidencia, otra enfermedad con cuadro parecido.',
      tx_medico: 'Asesoría genética antes y después de la prueba. NEM1: estudiar en la primera década. NEM2: tan pronto como se sepa la variante de la familia.',
      tx_farmacologico: 'Ninguno. Lo que cambia es la vigilancia y, en RET, la edad de la cirugía.',
      criterios_uci: 'Recién nacido de familia con RET M918T: el estudio no puede esperar meses.',
      criterios_tips: 'El familiar que no tiene la variante conocida tiene el riesgo de cualquier persona. <strong>Se le da de alta.</strong>',
      criterios_trasplante: 'Pregunta por planes de embarazo. Existen diagnóstico prenatal y selección de embriones.',
      pronostico: 'Sin variante, el cuadro parecido a NEM1 aparece más tarde (46 a 52 años) y la esperanza de vida es cercana a la normal.',
      algoritmo: ['Caso índice', 'Asesoría genética', 'Panel o gen dirigido', '¿Variante patógena?', 'Primer grado en cascada', 'Portador: vigilancia']
    },
    {
      nombre: 'NEM2A', color: '#8c2e3a', figura: 'orden-seguro',
      definicion: 'Cáncer medular de tiroides en cerca de 90 %, feocromocitoma en cerca de la mitad e hiperparatiroidismo en 20 a 30 %.',
      fisiopatologia: 'RET queda activado y las células C crecen: primero hiperplasia, luego cáncer y después ganglios.',
      epidemiologia: 'Cerca de 95 % de los casos de NEM2. La variante clásica está en el codón 634. Su proporción bajó al detectarse variantes más leves.',
      factores_riesgo: ['Codón 634: más feocromocitoma y paratiroides', 'Codones 609, 611, 618 y 620: riesgo moderado', 'Diagnóstico después de la edad recomendada'],
      clinica: 'Nódulo o ganglio en cuello. Palpitaciones, cefalea y sudor en crisis. A veces, <strong>prurito crónico en la espalda alta</strong> (amiloidosis liquenoide) o enfermedad de Hirschsprung, años antes.',
      criterios_dx: 'Variante de RET. Calcitonina alta en casi todos los que ya tienen cáncer medular.',
      laboratorio: '<strong>Metanefrinas antes de operar cualquier cosa.</strong> Calcitonina, antígeno carcinoembrionario, calcio y paratohormona.',
      dx_diferencial: 'Cáncer medular esporádico, feocromocitoma por VHL, SDH o NF1, NEM1 si predomina la paratiroides.',
      tx_medico: 'Orden: <strong>primero el feocromocitoma</strong>, después tiroides y paratiroides. Al operar la suprarrenal, conviene conservar corteza: baja la dependencia de esteroides.',
      tx_farmacologico: 'Antes de quitar el feocromocitoma: bloqueo alfa y líquidos. Cáncer medular avanzado: inhibidor selectivo de RET, como selpercatinib. Dosis y opciones en «Nódulo y cáncer de tiroides».',
      criterios_uci: 'Crisis hipertensiva durante una anestesia o tras un bloqueador beta sin bloqueo alfa.',
      criterios_tips: 'Tras quitar las dos suprarrenales: <strong>hidrocortisona de por vida</strong> y plan de estrés. Ver «Insuficiencia suprarrenal».',
      criterios_trasplante: 'Calcitonina y antígeno a los 3 meses de la cirugía, cada 6 meses el primer año y luego cada año. Calcitonina mayor de 150 pg/mL: buscar metástasis con imagen.',
      pronostico: 'Lo decide la etapa al diagnóstico. Que la calcitonina se duplique en menos de 6 a 12 meses es mala señal; en más de 2 años, buena.',
      algoritmo: ['Variante de RET', 'Metanefrinas', '¿Altas? Suprarrenal primero', 'Tiroidectomía total', 'Paratiroides si está grande', 'Calcitonina seriada']
    },
    {
      nombre: 'NEM2B', color: '#7a3d2e',
      definicion: 'La forma más agresiva: cáncer medular desde los primeros meses de vida, feocromocitoma y neuromas en mucosas.',
      fisiopatologia: 'La variante M918T explica cerca de 95 %. Unos pocos tienen A883F, de menor riesgo.',
      epidemiologia: 'Cerca de 5 % de NEM2. En 90 % la variante es nueva: los padres están sanos.',
      factores_riesgo: ['Variante M918T', 'Padre o madre afectado, en pocos casos'],
      clinica: '<strong>Labios gruesos y bultos en la lengua.</strong> Cuerpo alto y delgado con extremidades largas. Estreñimiento desde bebé. Nervios visibles en la córnea.',
      criterios_dx: 'Aspecto típico más variante de RET. El cáncer medular más temprano descrito fue a las 9 semanas de vida.',
      laboratorio: 'RET, calcitonina y metanefrinas. El hiperparatiroidismo es raro: no se busca de rutina.',
      dx_diferencial: 'Síndrome de Marfan, enfermedad de Hirschsprung aislada, neuromas sin NEM2B.',
      tx_medico: 'M918T: tiroidectomía total en el <strong>primer año o los primeros meses</strong> de vida, con cirujano experto. Después de los 4 años, la curación es excepcional.',
      tx_farmacologico: 'Levotiroxina de reemplazo tras la tiroidectomía. En enfermedad avanzada, inhibidor selectivo de RET.',
      criterios_uci: 'Obstrucción o megacolon. Crisis hipertensiva. Calcio bajo después de operar a un niño pequeño.',
      criterios_tips: 'Un niño con <strong>estreñimiento crónico y labios gruesos</strong> merece que le mires la lengua. Es el momento de cambiar su historia.',
      criterios_trasplante: 'Metanefrinas cada año desde los 11 años. Calcitonina de por vida.',
      pronostico: 'Supervivencia por cáncer de 85 % a 5 años y 58 % a 20 años.',
      algoritmo: ['Labios, lengua y talla', 'RET sin demora', 'Calcitonina', 'Metanefrinas', 'Tiroidectomía temprana', 'Vigilancia de por vida']
    },
    {
      nombre: 'Portador de RET sin síntomas', color: '#a8562a',
      definicion: 'Persona con la variante que todavía no tiene cáncer. Quitarle la tiroides a tiempo la cura.',
      fisiopatologia: 'El cáncer medular viene de todas las células C, en ambos lados. Por eso se quita la tiroides completa.',
      epidemiologia: 'El riesgo depende del codón. Con el 611, 10 % lo tiene a los 20 años y 89 % a los 70.',
      factores_riesgo: ['M918T: riesgo máximo', 'C634 y A883F: riesgo alto', 'Las demás: riesgo moderado'],
      clinica: 'Ninguna. Si ya hay un nódulo palpable, la ventana para prevenir probablemente se cerró.',
      criterios_dx: 'Variante patógena de RET y su categoría. Las edades de esta ficha son de la guía ATA 2015, <strong>tomadas de una revisión que reproduce su tabla</strong>.',
      laboratorio: 'Calcitonina basal: desde el primer año si el riesgo es máximo, entre 1 y 5 años si es alto y desde los 5 si es moderado. Con 30 pg/mL o menos no se han descrito ganglios.',
      dx_diferencial: 'Calcitonina alta sin cáncer medular: falla renal, inhibidores de la bomba, tiroiditis. En niños pequeños es normal que sea más alta.',
      tx_medico: 'Máximo: en el primer año. Alto: a los 5 años o antes, según la calcitonina. Moderado: cuando suba la calcitonina, o en la infancia si la familia lo prefiere.',
      tx_farmacologico: 'Levotiroxina después de la cirugía, a dosis de reemplazo: no se busca suprimir la TSH.',
      criterios_uci: 'Espasmos o convulsión tras la cirugía: calcio bajo. En menores de 3 años es más frecuente.',
      criterios_tips: '<strong>Feocromocitoma:</strong> buscarlo cada año desde los 11 años en riesgo máximo y alto, y desde los 16 en moderado.',
      criterios_trasplante: 'En la mujer que planea embarazo, descartar feocromocitoma antes. Si aparece en el embarazo, tratarlo antes de la semana 28.',
      pronostico: 'Operados a tiempo, casi todos quedan con calcitonina indetectable: 114 de 115 niños en una serie.',
      algoritmo: ['Variante de RET', 'Categoría de riesgo', 'Calcitonina basal', 'Metanefrinas según edad', 'Tiroidectomía a su tiempo', 'Control anual']
    },
    {
      nombre: 'NEM4 y NEM5', color: '#7d6a8f',
      definicion: 'Dos formas muy raras. NEM4 se parece a NEM1. NEM5 se inclina al feocromocitoma y al paraganglioma.',
      fisiopatologia: 'NEM4: falla CDKN1B, que codifica un freno del ciclo celular. NEM5: falla MAX.',
      epidemiologia: 'Pocas decenas de portadores descritos hasta 2019. Las cifras de riesgo todavía son frágiles.',
      factores_riesgo: ['Cuadro de NEM1 con estudio MEN1 negativo', 'Familiar con variante CDKN1B o MAX'],
      clinica: 'NEM4: calcio alto leve y a edad mayor que en NEM1. Puede haber acromegalia o Cushing. <strong>No se habían descrito prolactinomas.</strong>',
      criterios_dx: 'Variante patógena de CDKN1B o de MAX.',
      laboratorio: 'NEM4: calcio y paratohormona, prolactina e IGF-1. NEM5: metanefrinas.',
      dx_diferencial: 'NEM1 con variante no detectada, y tumores esporádicos que coinciden.',
      tx_medico: 'NEM4 se vigila como NEM1, a falta de guía propia. Cada tumor se trata como si fuera aislado.',
      tx_farmacologico: 'No hay fármaco específico.',
      criterios_uci: 'Crisis hipertensiva en NEM5.',
      criterios_tips: 'Pide el panel completo cuando el cuadro es claro y <strong>MEN1 sale negativo</strong>. No cierres el caso ahí.',
      criterios_trasplante: 'Genética y endocrinología. Reinterpretar las variantes inciertas cada cierto tiempo.',
      pronostico: 'En NEM4 el hiperparatiroidismo suele ser leve, aunque puede volver tras la cirugía.',
      algoritmo: ['Cuadro de NEM1', 'MEN1 negativo', 'Panel con CDKN1B y MAX', '¿Variante patógena?', 'Vigilar como NEM1', 'NEM5: metanefrinas']
    },
    {
      nombre: 'Insulinoma', color: '#3f6b52',
      definicion: 'Tumor del páncreas que libera insulina aunque la glucosa esté baja.',
      fisiopatologia: 'La insulina no se apaga en el ayuno. El cerebro se queda sin glucosa.',
      epidemiologia: 'De 1 a 3 casos por millón al año. Benigno en 90 a 95 %. En NEM1 aparece hacia los 30 años y hasta un tercio tiene varios.',
      factores_riesgo: ['NEM1', 'Hipoglucemia en ayuno sin diabetes'],
      clinica: 'Confusión, conducta extraña o convulsiones antes de desayunar. Sudor y temblor. Aumento de peso por comer para evitarlas.',
      criterios_dx: '<strong>Tríada de Whipple:</strong> síntomas, glucosa menor de 55 mg/dL y alivio con glucosa. Confirma el ayuno de 72 horas: glucosa de 40 o menos con insulina de 6 µU/mL o más.',
      laboratorio: 'Durante la crisis: glucosa, insulina, péptido C, proinsulina, betahidroxibutirato y sulfonilureas. <strong>Tomar la muestra antes de corregir</strong>, sin retrasar el tratamiento.',
      dx_diferencial: 'Insulina inyectada (péptido C bajo), sulfonilurea, insuficiencia suprarrenal, alcohol, cirugía bariátrica, tumor que produce IGF-2 (insulina baja).',
      tx_medico: 'Comidas pequeñas y frecuentes hasta la cirugía. Extirparlo cura a casi todos. Si es pequeño, benigno y lejos del conducto, basta enuclearlo.',
      tx_farmacologico: 'Diazóxido 3 a 8 mg/kg al día, en 3 o 4 tomas. Sirve en cerca de la mitad y retiene líquidos. Resistente o con metástasis: everolimus.',
      criterios_uci: 'Convulsión, coma o necesidad de glucosa intravenosa continua.',
      criterios_tips: 'Octreotida puede <strong>empeorar la hipoglucemia</strong>, porque también frena el glucagón. La primera dosis va vigilada.',
      criterios_trasplante: 'Todo insulinoma en joven, o múltiple: calcio y estudio de MEN1.',
      pronostico: 'Excelente si se quita. Con ganglios afectados, menos de 24 meses.',
      algoritmo: ['Glucosa baja con síntomas', 'Muestra y luego glucosa', 'Insulina y péptido C', 'Ayuno supervisado', 'Imagen de páncreas', 'Enucleación']
    },
    {
      nombre: 'Gastrinoma (Zollinger-Ellison)', color: '#b5654f',
      definicion: 'Tumor que libera gastrina. El estómago produce ácido sin freno.',
      fisiopatologia: 'La gastrina multiplica las células que producen ácido. El exceso ulcera e inactiva las enzimas digestivas: de ahí la diarrea.',
      epidemiologia: 'De 1 a 1.5 casos por millón al año. Cerca de 70 % está en el duodeno. De 20 a 25 % tiene NEM1.',
      factores_riesgo: ['NEM1', 'Úlceras sin Helicobacter ni antiinflamatorios', 'Úlceras que vuelven', 'Úlcera con diarrea'],
      clinica: 'Úlceras repetidas o perforadas, reflujo intenso y <strong>diarrea que mejora con omeprazol</strong>.',
      criterios_dx: 'Gastrina en ayuno de 10 veces el límite o más, con <strong>pH gástrico de 2 o menos</strong>. Solo un tercio llega a esa cifra. Alternativa: cuadro típico, gastrina alta y tumor con PET positivo o gastrina en la biopsia.',
      laboratorio: 'Gastrina en ayuno con pH. Si es menor de 10 veces: secretina, positiva si sube 120 pg/mL o más. Calcio y paratohormona en todos.',
      dx_diferencial: 'Gastrina alta con pH alto: inhibidor de la bomba o gastritis atrófica. Gastrina alta con pH bajo: Helicobacter, antro retenido, falla renal.',
      tx_medico: 'Esporádico y localizado: cirugía. En NEM1 se discute, porque suelen ser múltiples y la curación es rara con cirugía estándar.',
      tx_farmacologico: 'Omeprazol 60 mg al día, o equivalente. Con NEM1 o enfermedad grave: 40 a 60 mg dos veces al día. Se baja cuando sana la mucosa. Vigilar magnesio y vitamina B12.',
      criterios_uci: 'Perforación, sangrado o deshidratación grave.',
      criterios_tips: '<strong>No suspendas el inhibidor de la bomba por tu cuenta</strong> para medir gastrina. Se han descrito perforaciones y sangrados. Lo decide un centro con experiencia.',
      criterios_trasplante: 'Endoscopia y control del ácido cada 6 a 12 meses.',
      pronostico: 'Cerca de 25 % tiene metástasis a distancia al diagnóstico. En NEM1, supervivencia a 10 años de 65 a 95 %.',
      algoritmo: ['Úlceras y diarrea', 'Seguir con el inhibidor', 'Gastrina en ayuno', 'pH gástrico en centro experto', 'Endoscopia y PET', 'Calcio: ¿es NEM1?']
    },
    {
      nombre: 'VIPoma, glucagonoma y somatostatinoma', color: '#8a7a3e',
      definicion: 'Tres tumores pancreáticos raros, cada uno con una firma clínica propia.',
      fisiopatologia: 'VIP: el intestino secreta agua y potasio. Glucagón: sube la glucosa y consume proteínas. Somatostatina: frena insulina, vesícula y páncreas.',
      epidemiologia: 'Juntos son menos de 10 % de los tumores pancreáticos funcionantes. La mayoría ya tiene metástasis al diagnóstico.',
      factores_riesgo: ['NEM1, en pocos casos', 'Tumor pancreático mayor de 3 cm'],
      clinica: '<strong>VIPoma:</strong> diarrea acuosa de hasta 3 litros al día, incluso en ayuno. <strong>Glucagonoma:</strong> erupción que migra y se ampolla, diabetes, baja de peso y trombosis. <strong>Somatostatinoma:</strong> diabetes, cálculos biliares y heces con grasa.',
      criterios_dx: 'VIP mayor de 500 pg/mL con diarrea secretora y tumor. Glucagón mayor de 500 pg/mL con cuadro típico y tumor.',
      laboratorio: 'VIPoma: potasio, bicarbonato, calcio y brecha osmolar fecal (menor de 50 mOsm/kg es secretora). Glucagonoma: glucosa, albúmina y biometría.',
      dx_diferencial: 'Diarrea infecciosa, laxantes, carcinoide. Erupción: deficiencia de zinc, pelagra, psoriasis, pénfigo.',
      tx_medico: 'VIPoma: <strong>primero líquidos, potasio y bicarbonato</strong>. Glucagonoma: nutrición. Cirugía si es localizado.',
      tx_farmacologico: 'Octreotida de depósito 20 a 30 mg al mes, o lanreotida 60 a 120 mg al mes. Controla parte de los síntomas en hasta 70 %. VIPoma resistente: sunitinib. Glucagonoma: heparina alrededor de la cirugía.',
      criterios_uci: 'Potasio menor de 2.5 mEq/L, choque por diarrea o embolia pulmonar.',
      criterios_tips: 'Diarrea que <strong>sigue durante el ayuno</strong> con potasio bajo: piensa en VIPoma.',
      criterios_trasplante: 'Oncología. Buscar otro síndrome hormonal: puede aparecer un segundo con el tiempo.',
      pronostico: 'Supervivencia a 5 años de 29 a 45 %.',
      algoritmo: ['Reponer agua y potasio', '¿Diarrea en ayuno? VIP', '¿Erupción y diabetes? Glucagón', 'Tomografía o resonancia', 'Análogo de somatostatina', 'Junta oncológica']
    },
    {
      nombre: 'Síndrome carcinoide', color: '#a8562a',
      definicion: 'Rubor y diarrea por serotonina y otras sustancias de un tumor neuroendocrino, casi siempre del intestino.',
      fisiopatologia: 'El hígado destruye la serotonina que llega del intestino. Por eso el síndrome aparece casi siempre <strong>cuando ya hay metástasis hepáticas</strong>. Ovario y pulmón son la excepción.',
      epidemiologia: 'Lo presenta 19 a 35 % de quienes tienen tumores neuroendocrinos.',
      factores_riesgo: ['Metástasis en hígado', 'Primario en intestino delgado', 'Primario en pulmón u ovario'],
      clinica: 'Rubor <strong>seco</strong>, de 1 a 5 minutos, en cara y tórax. Diarrea que sigue en ayuno o de noche. Broncoespasmo en 15 %. El rubor de la menopausia, en cambio, trae sudor.',
      criterios_dx: 'Cuadro compatible y 5-HIAA mayor de 50 µmol en orina de 24 horas. La cromogranina A no distingue quién tiene el síndrome.',
      laboratorio: '5-HIAA en dos recolecciones. Lo elevan en falso el paracetamol, algunos antidepresivos, plátano, piña, tomate, aguacate y nueces. NT-proBNP en todos. Vitamina B3 si hay dermatitis.',
      dx_diferencial: 'Menopausia, mastocitosis (ronchas y prurito), cáncer medular, feocromocitoma, ansiedad, alcohol.',
      tx_medico: 'Reducir tumor si se puede: cirugía, embolización o radioligandos. Nutrición con apoyo de especialista. Evitar los alimentos que disparan síntomas.',
      tx_farmacologico: 'Octreotida de depósito 30 mg cada 4 semanas o lanreotida 120 mg cada 4 semanas. Mejora hasta 70 %. Si persiste la diarrea: telotristat 250 mg tres veces al día. Pelagra: nicotinamida 200 a 250 mg al día.',
      criterios_uci: 'Rubor prolongado con presión baja, broncoespasmo o alteración del estado de alerta: crisis carcinoide.',
      criterios_tips: 'Si la diarrea empeora con tratamiento, no siempre es el tumor. El análogo causa <strong>falta de enzimas pancreáticas</strong> en casi uno de cada cuatro: mira si las heces tienen grasa.',
      criterios_trasplante: 'Síntomas cada mes al inicio y luego cada 4 a 6 meses. Glucosa y vesícula por el análogo.',
      pronostico: 'Mediana de supervivencia de 4.7 años, contra 7.1 sin el síndrome.',
      algoritmo: ['Rubor seco y diarrea', '5-HIAA en orina', 'Imagen y PET', 'NT-proBNP', 'Análogo de somatostatina', '¿Persiste? Buscar la causa']
    },
    {
      nombre: 'Corazón carcinoide', color: '#8c2e3a',
      definicion: 'Placas fibrosas en las válvulas del lado derecho. La tricúspide deja de cerrar y la pulmonar se daña.',
      fisiopatologia: 'La serotonina llega al corazón derecho y forma placa. El pulmón la inactiva y protege al izquierdo, salvo con foramen oval permeable o tumor pulmonar.',
      epidemiologia: 'Entre 20 y 50 % de quienes tienen síndrome carcinoide.',
      factores_riesgo: ['5-HIAA mayor de 300 µmol: riesgo 2 a 3 veces mayor', 'Síndrome mal controlado', 'Foramen oval permeable'],
      clinica: 'Cansancio, falta de aire, venas del cuello llenas, hígado grande, ascitis y edema. Entre 11 y 27 % con daño tricuspídeo moderado o grave tiene pocos síntomas o ninguno.',
      criterios_dx: 'Ecocardiograma con válvulas derechas gruesas, retraídas y con poco movimiento.',
      laboratorio: 'NT-proBNP al diagnóstico y en cada control. <strong>Más de 260 pg/mL: ecocardiograma.</strong> Por debajo, es muy poco probable.',
      dx_diferencial: 'Endocarditis derecha, hipertensión pulmonar, fiebre reumática, daño por cable de marcapasos.',
      tx_medico: 'Cambio valvular si hay falla derecha con síntomas y se esperan al menos 12 meses de vida por el tumor. Se prefiere prótesis biológica.',
      tx_farmacologico: 'Análogo de somatostatina para bajar la serotonina. Diurético con cuidado: el exceso reduce el gasto cardiaco.',
      criterios_uci: 'Choque por falla derecha, o crisis carcinoide en el quirófano.',
      criterios_tips: '<strong>Estudia el corazón antes</strong> de embolizar el hígado o dar radioligandos.',
      criterios_trasplante: 'NT-proBNP y ecocardiograma cada 6 a 12 meses. Junta con cardiología, cirugía y oncología.',
      pronostico: 'Supervivencia a 3 años de 31 %, contra 69 % sin daño cardiaco.',
      algoritmo: ['NT-proBNP', '¿Más de 260? Eco', 'Controlar la serotonina', 'Diurético con cuidado', '¿Síntomas y pronóstico de 12 meses?', 'Prótesis biológica']
    },
    {
      nombre: 'Crisis carcinoide', color: '#6e2430',
      definicion: 'Liberación masiva de serotonina y otras sustancias, con rubor intenso y presión inestable.',
      fisiopatologia: 'El tumor se vacía de golpe. Los vasos se dilatan y cae la presión: choque distributivo.',
      epidemiologia: 'Poco frecuente. Casi siempre la dispara un procedimiento.',
      factores_riesgo: ['Biopsia o cirugía del tumor', 'Anestesia', 'Embolización hepática', 'Radioligandos', 'Adrenalina y otros simpaticomiméticos'],
      clinica: 'Rubor súbito, presión muy baja o muy alta, sibilancias, diarrea profusa, edema de labios y párpados.',
      criterios_dx: 'Clínico, en una persona con tumor neuroendocrino. No esperes resultados.',
      laboratorio: 'No confirma a tiempo. Pide gases, lactato, electrolitos y glucosa. Triptasa si dudas entre crisis y anafilaxia.',
      dx_diferencial: 'Anafilaxia, sepsis, hemorragia, feocromocitoma, embolia pulmonar.',
      tx_medico: 'Detener el estímulo, líquidos intravenosos y oxígeno. Avisar a terapia intensiva.',
      tx_farmacologico: '<strong>Octreotida intravenosa</strong>, bolo e infusión, más corticoide. Vasopresor: fenilefrina o vasopresina. Prevención: octreotida 50 µg/h desde 12 horas antes, hasta 100 a 200 µg/h; o 100 a 500 µg subcutáneos cada 6 a 8 horas.',
      criterios_uci: 'Todas.',
      criterios_tips: 'La <strong>adrenalina puede empeorarla</strong>, porque el tumor libera más hormona. Si no hay otra opción, dar octreotida al mismo tiempo.',
      criterios_trasplante: 'Escribir en el expediente: «riesgo de crisis carcinoide». Avisar a anestesia antes de cualquier procedimiento.',
      pronostico: 'Puede matar. La octreotida preventiva ayuda, pero no la evita siempre.',
      algoritmo: ['Rubor y presión inestable', 'Detener el procedimiento', 'Octreotida intravenosa', 'Líquidos y corticoide', 'Fenilefrina o vasopresina', 'Terapia intensiva']
    },
    {
      nombre: 'Hormona ectópica: el mapa', color: '#3d5a73',
      definicion: 'Un tumor produce una hormona que su tejido normal no libera. Aquí va cómo reconocerla; el tratamiento está en cada tema.',
      fisiopatologia: 'Las células neuroendocrinas, y algunas epiteliales, encienden genes de hormonas que deberían estar apagados.',
      epidemiologia: 'Fuentes de ACTH ectópica: tumor neuroendocrino de pulmón (más de 25 %), células pequeñas (20 %), timo (11 %) y páncreas (8 %). Hasta 20 % no se encuentra.',
      factores_riesgo: ['Cáncer de pulmón de células pequeñas', 'Tumor neuroendocrino de pulmón, timo o páncreas', 'Cánceres escamosos', 'Tumores abdominales muy grandes'],
      clinica: '<strong>ACTH:</strong> potasio bajo, debilidad e hipertensión, a veces sin la cara típica. <strong>Vasopresina:</strong> sodio bajo. <strong>PTHrP:</strong> calcio alto. <strong>IGF-2:</strong> hipoglucemia en ayuno. <strong>GHRH:</strong> acromegalia sin adenoma.',
      criterios_dx: 'Demostrar el exceso, comprobar que la glándula habitual no es la fuente y localizar el tumor. En Cushing con ACTH: muestreo de senos petrosos si la resonancia no muestra un tumor de 10 mm o más.',
      laboratorio: 'Calcio alto: paratohormona <strong>baja</strong>, PTHrP y calcitriol. Hipoglucemia: insulina y péptido C bajos, cociente IGF-2 a IGF-1 de 10 o más. ACTH ectópica: calcitonina y metanefrinas. Sodio bajo: osmolalidad y sodio en orina.',
      dx_diferencial: 'Enfermedad de Cushing, hiperparatiroidismo primario, insulinoma, adenoma de hipófisis, fármacos.',
      tx_medico: 'Tratar el tumor resuelve el cuadro. Mientras tanto, controlar la hormona. Pasos en «Paraneoplásicos» y «Síndrome de Cushing».',
      tx_farmacologico: 'ACTH: inhibidor de la síntesis de cortisol, como metirapona u osilodrostat. Calcio con calcitriol alto: considerar corticoide. IGF-2: glucosa y prednisona. Dosis en los temas citados.',
      criterios_uci: 'Potasio menor de 2.5 mEq/L, sodio bajo con convulsión, calcio mayor de 14 mg/dL o hipoglucemia que se repite.',
      criterios_tips: 'Hasta 10 % de la población tiene un nódulo hipofisario sin importancia. <strong>Verlo en la resonancia no prueba</strong> que sea la causa del Cushing.',
      criterios_trasplante: 'Si no aparece el tumor: tomografía, PET con análogo de somatostatina y repetir con el tiempo.',
      pronostico: 'Depende del tumor. En células pequeñas, un Cushing grave empeora mucho el riesgo de infección y trombosis.',
      algoritmo: ['Cuadro rápido o que no encaja', 'Demostrar el exceso', '¿La glándula habitual?', 'Tomografía de tórax y abdomen', 'PET si no aparece', 'Tratar tumor y hormona']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Errores repetidos: operar la tiroides sin pedir metanefrinas, quitar una sola paratiroides en un joven, suspender el omeprazol para medir gastrina, dar adrenalina en una crisis carcinoide y olvidar a la familia.',
    parametros: [
      'Árbol familiar de tres generaciones en la nota',
      'Metanefrinas antes de cualquier cirugía en NEM2',
      'Calcio cada año en NEM1',
      'Fecha y resultado de la última resonancia y tomografía',
      'NT-proBNP en todo síndrome carcinoide',
      'Alerta escrita: riesgo de crisis carcinoide o de crisis suprarrenal'
    ],
    criterios_uci_general: 'Crisis hipertensiva por feocromocitoma, crisis carcinoide, hipoglucemia con convulsión, VIPoma con potasio muy bajo y úlcera perforada.',
    criterios_tips_general: 'Endocrinología y genética en toda sospecha de NEM. Cirujano con experiencia en el síndrome. Oncología si hay metástasis.',
    criterios_trasplante_general: 'Al alta: qué estudio toca, cuándo, y qué familiares faltan por estudiar.',
    prevencion: '<strong>RET en todo cáncer medular.</strong> <strong>Estudiar a los familiares.</strong> <strong>Tiroidectomía a la edad que marca la variante.</strong> <strong>Octreotida antes de procedimientos en carcinoide.</strong>'
  }
};

export const compCites = {
  'NEM: cuándo sospecharla': { definicion: [1], fisiopatologia: [1, 4], epidemiologia: [1], factores_riesgo: [1, 3], criterios_dx: [2, 3], laboratorio: [1, 4], tx_medico: [1], tx_farmacologico: [1, 2], criterios_trasplante: [1], pronostico: [2] },
  'NEM1: paratiroides': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'NEM1: páncreas y duodeno': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'NEM1: hipófisis, tórax y suprarrenal': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Estudio genético y familia': { definicion: [1], fisiopatologia: [1, 4], epidemiologia: [1, 3], factores_riesgo: [1, 3], criterios_dx: [1], laboratorio: [1, 2, 3], tx_medico: [1, 3], tx_farmacologico: [1, 4], criterios_uci: [3], criterios_tips: [1], criterios_trasplante: [4], pronostico: [2] },
  'NEM2A': { definicion: [1], fisiopatologia: [3], epidemiologia: [4], factores_riesgo: [3, 4], clinica: [4], criterios_dx: [3, 4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [3] },
  'NEM2B': { definicion: [3, 4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [1, 4], criterios_dx: [3, 4], laboratorio: [4], tx_medico: [3, 4], tx_farmacologico: [4], criterios_trasplante: [4], pronostico: [3] },
  'Portador de RET sin síntomas': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [4], criterios_dx: [4], laboratorio: [3], tx_medico: [3, 4], tx_farmacologico: [3], criterios_uci: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [3] },
  'NEM4 y NEM5': { definicion: [1, 5], fisiopatologia: [1, 5], epidemiologia: [5], factores_riesgo: [1, 5], clinica: [5], criterios_dx: [1, 5], laboratorio: [1, 5], tx_medico: [5], tx_farmacologico: [5], criterios_tips: [1], pronostico: [5] },
  'Insulinoma': { definicion: [6], epidemiologia: [1, 6], factores_riesgo: [1], clinica: [6], criterios_dx: [1, 6], laboratorio: [6, 11], tx_medico: [1, 6], tx_farmacologico: [2, 6], criterios_tips: [6], criterios_trasplante: [1], pronostico: [6] },
  'Gastrinoma (Zollinger-Ellison)': { definicion: [6], fisiopatologia: [7], epidemiologia: [6, 7], factores_riesgo: [6], clinica: [6], criterios_dx: [1, 7], laboratorio: [7], dx_diferencial: [6, 7], tx_medico: [6, 7], tx_farmacologico: [6], criterios_uci: [7], criterios_tips: [1, 7], criterios_trasplante: [2], pronostico: [1, 6] },
  'VIPoma, glucagonoma y somatostatinoma': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6, 8], tx_medico: [2, 6], tx_farmacologico: [6], criterios_tips: [6], criterios_trasplante: [6], pronostico: [6] },
  'Síndrome carcinoide': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], dx_diferencial: [8], tx_medico: [8], tx_farmacologico: [8], criterios_uci: [8], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8] },
  'Corazón carcinoide': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8] },
  'Crisis carcinoide': { definicion: [8], fisiopatologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8], pronostico: [8] },
  'Hormona ectópica: el mapa': { definicion: [9], epidemiologia: [9], factores_riesgo: [9, 10, 11, 12], clinica: [1, 9, 10, 11, 12], criterios_dx: [9], laboratorio: [9, 10, 11, 12], tx_medico: [9, 11], tx_farmacologico: [6, 10, 11], criterios_tips: [9], criterios_trasplante: [9] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Bultos en la lengua y labios gruesos', p: 'NEM2B', desc: 'RET y metanefrinas.' },
  { s: 'Prurito y placa oscura en la espalda alta', p: 'NEM2A', desc: 'Palpar tiroides. RET.' },
  { s: 'Pápulas rosadas en la cara y lipomas, con calcio alto', p: 'NEM1', desc: 'Historia familiar y gen MEN1.' },
  { s: 'Úlceras y diarrea que mejoran con omeprazol', p: 'Gastrinoma', desc: 'Gastrina, sin suspenderlo por tu cuenta.' },
  { s: 'Conducta extraña antes del desayuno', p: 'Insulinoma', desc: 'Glucosa, insulina y péptido C en la crisis.' },
  { s: 'Rubor seco, diarrea y venas del cuello llenas', p: 'Corazón carcinoide', desc: 'NT-proBNP y ecocardiograma.' },
  { s: 'Erupción que migra, diabetes y trombosis', p: 'Glucagonoma', desc: 'Glucagón e imagen de páncreas.' },
  { s: 'Potasio bajo, debilidad y glucosa alta en semanas', p: 'ACTH ectópica', desc: 'Cortisol, ACTH y tomografía de tórax.' }
];

export const escalaRefs = {
  'Vigilancia en NEM1 según la edad (calculadora disponible)': [1, 2],
  'Variante de RET: qué hacer (calculadora disponible)': [3, 4],
  'Lectura del ayuno en hipoglucemia (calculadora disponible)': [6, 11],
  'Lectura de la gastrina (calculadora disponible)': [1, 7]
};
export const escalaCalc = {
  'Vigilancia en NEM1 según la edad (calculadora disponible)': 'vigilanciaNEM1',
  'Variante de RET: qué hacer (calculadora disponible)': 'varianteRET',
  'Lectura del ayuno en hipoglucemia (calculadora disponible)': 'lecturaAyuno',
  'Lectura de la gastrina (calculadora disponible)': 'lecturaGastrina'
};

export const compGroups = [
  { title: 'NEM1 y la familia', items: ['NEM: cuándo sospecharla', 'NEM1: paratiroides', 'NEM1: páncreas y duodeno', 'NEM1: hipófisis, tórax y suprarrenal', 'Estudio genético y familia'] },
  { title: 'NEM2 y otras', items: ['NEM2A', 'NEM2B', 'Portador de RET sin síntomas', 'NEM4 y NEM5'] },
  { title: 'Tumores que producen hormonas', items: ['Insulinoma', 'Gastrinoma (Zollinger-Ellison)', 'VIPoma, glucagonoma y somatostatinoma'] },
  { title: 'Carcinoide', items: ['Síndrome carcinoide', 'Corazón carcinoide', 'Crisis carcinoide'] },
  { title: 'Hormonas fuera de lugar', items: ['Hormona ectópica: el mapa'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cinco grupos. Si solo hay tiempo para tres: «NEM: cuándo sospecharla», «NEM2A» y «Crisis carcinoide». El cáncer medular, el Cushing ectópico y los paraneoplásicos tienen su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Empieza por la familia y por la edad. Un tumor endocrino en alguien joven, o dos en la misma persona, piden buscar el síndrome.';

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
  root: { title: 'NEM y hormonas ectópicas', color: '#6a4f63', target: 'definicion' },
  branches: [
    { title: '¿Tumor joven o múltiple?', sub: 'Calcio, familia y genética', color: '#6a4f63', target: 'diagnostico', leaves: [
      { title: 'Paratiroides, páncreas, hipófisis', sub: 'NEM1: gen MEN1', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Cáncer medular', sub: 'NEM2: RET y metanefrinas', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: '¿Un síndrome hormonal?', sub: 'La firma dice el tumor', color: '#a8562a', target: 'clasificacion', leaves: [
      { title: 'Hipoglucemia o úlceras', sub: 'Insulinoma o gastrinoma', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Rubor seco y diarrea', sub: 'Carcinoide: revisar corazón', color: '#a8562a', target: 'complicaciones' }
    ] },
    { title: '¿No encaja la glándula?', sub: 'Avanza en semanas', color: '#3d5a73', target: 'seguimiento', leaves: [
      { title: 'Hormona ectópica', sub: 'Tomografía de tórax y abdomen', color: '#3d5a73', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3, 4], laboratorio: [1, 4, 7, 8], no_invasivos: [6, 7, 8], imagen: [1, 2, 8, 9] };
export const clasificacionCite = [1, 4, 5];
export const seguimientoCite = [1, 4, 8];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const T = (x, y, s, t, peso = 400, ancla = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ancla}" font-size="${s}" font-weight="${peso}" fill="var(--ink)">${t}</text>`;
const caja = (x, y, w, h, color, op = 0.28) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-width="2"/>`;
const flecha = (x, y1, y2, color) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 8}" stroke="${color}" stroke-width="3"/><path d="M${x - 8} ${y2 - 10} L${x + 8} ${y2 - 10} L${x} ${y2} Z" fill="${color}"/>`;
const COLS = [222, 318, 414];
const fila = (i, organo, celdas, color) => {
  const y = 66 + i * 50;
  return `<line x1="8" y1="${y}" x2="472" y2="${y}" stroke="var(--line)" stroke-width="1"/>${T(12, y + 31, 14.5, organo, 600, 'start')}` +
    celdas.map((c, k) => c ? caja(COLS[k] - 42, y + 7, 84, 36, color, c[1]) + T(COLS[k], y + 30, 14, c[0], 700) : T(COLS[k], y + 30, 15, '·')).join('');
};
const paso = (i, num, titulo, l1, color) => {
  const y = 8 + i * 88;
  return caja(8, y, 464, 66, color) + `<circle cx="42" cy="${y + 33}" r="18" fill="${color}"/><text x="42" y="${y + 39}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${num}</text>` +
    T(74, y + 28, 15.5, titulo, 700, 'start') + T(74, y + 51, 13.5, l1, 400, 'start') + (i < 3 ? flecha(240, y + 68, y + 87, color) : '');
};
export const figuras = {
  'mapa-nem': {
    titulo: 'Qué glándula afecta cada NEM',
    fuente: 'Brandi 2025 y Li 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 416" role="img" aria-labelledby="nem-title nem-desc">
      <title id="nem-title">Glándulas afectadas en NEM1, NEM2A y NEM2B</title>
      <desc id="nem-desc">Paratiroides: 90 % en NEM1, 20 a 30 % en NEM2A y rara en NEM2B. Páncreas y duodeno: 30 a 80 % en NEM1. Hipófisis: 36 a 52 % en NEM1. Cáncer medular de tiroides: 90 % en NEM2A y más de 90 % en NEM2B. Feocromocitoma: menos de 1 % en NEM1, 50 % en NEM2A y 40 a 50 % en NEM2B. Seña visible: angiofibromas en NEM1, prurito en la espalda en NEM2A y neuromas en la lengua en NEM2B.</desc>
      ${T(COLS[0], 26, 16, 'NEM1', 700)}${T(COLS[1], 26, 16, 'NEM2A', 700)}${T(COLS[2], 26, 16, 'NEM2B', 700)}
      ${T(COLS[0], 49, 13.5, 'gen MEN1')}${T(COLS[1], 49, 13.5, 'gen RET')}${T(COLS[2], 49, 13.5, 'RET M918T')}
      ${fila(0, 'Paratiroides', [['90 %', 0.5], ['20 a 30 %', 0.22], ['rara', 0.08]], AMBAR)}
      ${fila(1, 'Páncreas, duodeno', [['30 a 80 %', 0.42], null, null], VERDE)}
      ${fila(2, 'Hipófisis', [['36 a 52 %', 0.35], null, null], AZUL)}
      ${fila(3, 'Tiroides medular', [null, ['90 %', 0.5], ['&gt;90 %', 0.5]], ROJO)}
      ${fila(4, 'Feocromocitoma', [['&lt;1 %', 0.06], ['50 %', 0.35], ['40 a 50 %', 0.35]], MORADO)}
      <line x1="8" y1="316" x2="472" y2="316" stroke="var(--line)" stroke-width="1"/>
      ${T(12, 346, 14.5, 'Lo que se ve', 600, 'start')}
      ${T(COLS[0], 338, 13, 'pápulas')}${T(COLS[0], 356, 13, 'en la cara')}
      ${T(COLS[1], 338, 13, 'prurito en')}${T(COLS[1], 356, 13, 'la espalda')}
      ${T(COLS[2], 338, 13, 'bultos en')}${T(COLS[2], 356, 13, 'la lengua')}
      ${T(240, 398, 14, 'Todo cáncer medular lleva estudio de RET', 700)}
    </svg>`
  },
  'orden-seguro': {
    titulo: 'El orden seguro antes de operar en NEM2',
    fuente: 'Li 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 376" role="img" aria-labelledby="ord-title ord-desc">
      <title id="ord-title">Orden de la cirugía en NEM2</title>
      <desc id="ord-desc">Uno: pedir metanefrinas antes de cualquier cirugía. Dos: si son altas, bloqueo alfa y líquidos. Tres: quitar primero el feocromocitoma, conservando corteza si se puede. Cuatro: después, tiroides y paratiroides. Si las metanefrinas son normales, se pasa directo al paso cuatro.</desc>
      ${paso(0, 1, 'Metanefrinas', 'Antes de cualquier cirugía. Normales: ir al paso 4', AZUL)}
      ${paso(1, 2, 'Si son altas: preparar', 'Bloqueo alfa y líquidos', AMBAR)}
      ${paso(2, 3, 'Primero, el feocromocitoma', 'Conservar corteza si se puede', ROJO)}
      ${paso(3, 4, 'Después, el cuello', 'Tiroides completa; paratiroides si está grande', VERDE)}
      ${T(240, 364, 14, 'Saltarse el paso 1 puede matar en la anestesia', 700)}
    </svg>`
  }
};
