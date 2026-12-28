// topics/diarrea-cronica-malabsorcion/content.js - diarrea crónica, enfermedad celiaca y otras causas de malabsorción.
//
// FUENTES. Los números de compCites son base 1 sobre bibliografia[].
//   [1] BSG 2018, diarrea crónica. [2] ESsCD 2025 parte 1, diagnóstico de la enfermedad celiaca. [3] ESsCD 2025 parte 2, manejo.
//   [4] Guía europea de colitis microscópica 2021. [5] Farrugia 2021, ácidos biliares. [6] Federación Brasileña 2025, sobrecrecimiento.
//   [7] Borralho 2025, lactosa. [8] Guía práctica austriaca 2025, intestino corto (en alemán). [9] Consenso europeo de pruebas de aliento 2022.
//   [10] Consenso israelí de pruebas de aliento 2026. [11] AGA 2019, laboratorio (Bibliografia/III). [12] Brenner 2023, páncreas exocrino.
//   [13] JGA 2023, diarrea crónica. [14] Carneiro 2016, olmesartán. [15] Batista 2023, Whipple. [16] Farina 2019, VIPoma.
//   [17] Lepori 2026, McKittrick-Wheelock: de aquí sale la fórmula y los cortes de la brecha osmolar.
//   [18] HaPanEU 2017 (Bibliografia/III), dosis de enzimas. [19] Chen 2026, revisión narrativa de la metformina.
//
// DISCREPANCIAS ENTRE FUENTES.
//   Sobrecrecimiento: [6] y [10] piden prueba de aliento primero; [1] no la recomienda y prefiere un ensayo de antibiótico si la probabilidad es alta;
//     [9] la acepta mientras no haya algo mejor. [10] desaconseja el antibiótico sin prueba en la mayoría. Sustrato preferido: glucosa en [9], lactulosa en [10].
//     Corte con glucosa: 20 ppm en [6], 10 a 12 ppm en los consensos europeos que [6] cita.
//   Ácidos biliares: [1] pide la prueba y solo acepta el ensayo del fármaco si no hay ninguna; [11] considera razonable cualquiera de los dos caminos. C4: 47,1 ng/mL en [1], 48,4 en [5].
//   Parásitos: [1] pide tres muestras; [11] solo Giardia si no hay viaje ni zona de riesgo. En México aplica lo primero.
//   Bulbo duodenal en la biopsia celiaca: [2] pide 2 fragmentos en el texto y en el resumen lo llama condicional.
//   Biopsia celiaca: [2] acepta no hacerla en casos elegidos; [11] (2019) la pide siempre en el adulto.
//   Densitometría en intestino corto: cada 2 años en la tabla de [8] y cada año en su texto.
//   Colitis microscópica: la banda de colágena se mide en micras; el texto extraído de [4] pierde el signo.
//
// HUECOS. Esprúe tropical: ninguna fuente abierta con tratamiento; solo se nombra en el diferencial.
//   Whipple: [15] es un caso con revisión breve; no hay guía. Dosis de colestiramina y de dapsona: las fuentes no las dan, así que no se escriben.
//
// NO SE DUPLICA: intestino irritable y enfermedad inflamatoria (enfermedad-inflamatoria-intestinal-sii), enzimas pancreáticas
//   (pancreatitis-aguda-cronica), Giardia y amebas (parasitosis-intestinales-tisulares), C. difficile (diarreas-invasivas), linfoma (linfomas).

export const meta = {
  id: 'diarrea-cronica-malabsorcion',
  titulo: 'Diarrea crónica y malabsorción',
  accent: '#4a6a3a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>diarrea crónica</strong> dura más de 4 semanas: heces blandas o líquidas y más evacuaciones. A partir de ese tiempo, la infección común ya es poco probable.</p><p style="margin:0 0 14px;">La <strong>malabsorción</strong> es otra cosa: el intestino no toma los nutrientes. Puede dar diarrea con grasa, pero también solo anemia, fracturas o cansancio.</p><p style="margin:0 0 14px;">El aspecto de las heces da la primera pista. <strong>Acuosa</strong>: ácidos biliares, colitis microscópica, lactosa, fármacos, intestino irritable. <strong>Con grasa</strong>: enfermedad celiaca, páncreas, sobrecrecimiento bacteriano. <strong>Con sangre o pus</strong>: inflamación o infección.</p><p style="margin:0;">Dos hábitos evitan la mayoría de los errores: <strong>revisar los fármacos</strong> y <strong>pedir la prueba de enfermedad celiaca antes de quitar el gluten</strong>.</p>`;
export const definicionCite = [1, 2, 12, 13];

export const bibliografia = [
  'Arasaradnam RP, Brown S, Forbes A, Fox MR, Hungin P, Kelman L, et al. Guidelines for the investigation of chronic diarrhoea in adults: British Society of Gastroenterology, 3rd edition. Gut. 2018;67(8):1380-1399. doi:10.1136/gutjnl-2017-315909',
  'Al-Toma A, Zingone F, Branchi F, Schiepatti A, Malamut G, Canova C, et al. European Society for the Study of Coeliac Disease 2025 Updated Guidelines on the Diagnosis and Management of Coeliac Disease in Adults. Part 1: Diagnostic Approach. United European Gastroenterol J. 2025;13(10):1855-1886. doi:10.1002/ueg2.70119',
  'Al-Toma A, Branchi F, Zingone F, Schiepatti A, Malamut G, Canova C, et al. European Society for the Study of Coeliac Disease (ESsCD) 2025 Updated Guidelines on the Diagnosis and Management of Coeliac Disease in Adults. Part 2: Management, Follow-Up, and Complex Disease Courses. United European Gastroenterol J. 2026;14(2):e70195. doi:10.1002/ueg2.70195',
  'Miehlke S, Guagnozzi D, Zabana Y, Tontini GE, Kanstrup Fiehn AM, Wildt S, et al. European guidelines on microscopic colitis: United European Gastroenterology and European Microscopic Colitis Group statements and recommendations. United European Gastroenterol J. 2021;9(1):13-37. doi:10.1177/2050640620951905',
  'Farrugia A, Arasaradnam R. Bile acid diarrhoea: pathophysiology, diagnosis and management. Frontline Gastroenterol. 2021;12(6):500-507. doi:10.1136/flgastro-2020-101436',
  'Silva BCD, Ramos GP, Barros LL, Ramos AFP, Domingues G, Chinzon D, et al. Diagnosis and treatment of small intestinal bacterial overgrowth: an official position paper from the Brazilian Federation of Gastroenterology. Arq Gastroenterol. 2025;62:e24107. doi:10.1590/S0004-2803.24612024-107',
  'Borralho AI, Marcos P. Lactose Intolerance and Malabsorption Revisited: Exploring the Impact and Solutions. GE Port J Gastroenterol. 2025;32(5):350-357. doi:10.1159/000545923',
  'Dabsch S, Datz C, Dejaco C, Harpain F, Hütterer E, Kramer L, et al. [Practical guideline for short bowel syndrome]. Z Gastroenterol. 2025;63(5):502-511. doi:10.1055/a-2375-4601',
  'Hammer HF, Fox MR, Keller J, Salvatore S, Basilisco G, Hammer J, et al. European guideline on indications, performance, and clinical impact of hydrogen and methane breath tests in adult and pediatric patients. United European Gastroenterol J. 2022;10(1):15-40. doi:10.1002/ueg2.12133',
  'Perets TT, Thurm T, Ben-Yehoyada M, Deutsch L, Ron Y, Baruch R, et al. A national consensus guideline on the performance and interpretation of hydrogen- and methane-based breath tests for carbohydrate malabsorption, small intestinal bacterial overgrowth, and intestinal methanogen overgrowth. Ann Gastroenterol. 2026;39(4):383-389. doi:10.20524/aog.2026.1082',
  'Smalley W, Falck-Ytter C, Carrasco-Labra A, Wani S, Lytvyn L, Falck-Ytter Y. AGA Clinical Practice Guidelines on the Laboratory Evaluation of Functional Diarrhea and Diarrhea-Predominant Irritable Bowel Syndrome in Adults (IBS-D). Gastroenterology. 2019;157(3):851-854. doi:10.1053/j.gastro.2019.07.004',
  'Brenner DM, Domínguez-Muñoz JE. Differential Diagnosis of Chronic Diarrhea: An Algorithm to Distinguish Irritable Bowel Syndrome With Diarrhea From Other Organic Gastrointestinal Diseases, With Special Focus on Exocrine Pancreatic Insufficiency. J Clin Gastroenterol. 2023;57(7):663-670. doi:10.1097/MCG.0000000000001855',
  'Ihara E, Manabe N, Ohkubo H, Ogasawara N, Ogino H, Kakimoto K, et al. Evidence-Based Clinical Guidelines for Chronic Diarrhea 2023. Digestion. 2024;105(6):480-497. doi:10.1159/000541121',
  'Carneiro L, Moreira A, Pereira A, Andrade C, Soares J, Silva A. Olmesartan-Induced Sprue Like Enteropathy. GE Port J Gastroenterol. 2016;23(2):101-105. doi:10.1016/j.jpge.2015.12.003',
  'Batista M, Santos ML, Silva C, Pereira G, Alves G, Cotter J. Whipple\'s Disease: A Case Report. Cureus. 2023;15(6):e39963. doi:10.7759/cureus.39963',
  'Farina DA, Krogh KM, Boike JR. Chronic Diarrhea Secondary to Newly Diagnosed VIPoma. Case Rep Gastroenterol. 2019;13(1):225-229. doi:10.1159/000494554',
  'Lepori M, Turner V, Bertacchi M, Bianchetti MG, Camozzi P, Lava SAG, et al. Clinical, Biochemical, and Kidney Abnormalities in McKittrick-Wheelock Syndrome: An Individual-Patient Systematic Review of Published Cases. J Clin Med. 2026;15(21):8374. doi:10.3390/jcm15218374',
  'Löhr JM, Dominguez-Munoz E, Rosendahl J, Besselink M, Mayerle J, Lerch MM, et al. United European Gastroenterology evidence-based guidelines for the diagnosis and therapy of chronic pancreatitis (HaPanEU). United European Gastroenterol J. 2017;5(2):153-199. doi:10.1177/2050640616684695',
  'Chen S, Xu B, Lu M. Metformin-Associated Gastrointestinal Intolerance: A Narrative Review of Mechanisms and Clinical Management. Clin Med Insights Endocrinol Diabetes. 2026;19:11795514261453485. doi:10.1177/11795514261453485'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede ser funcional',
      tituloB: 'Busca una causa orgánica',
      compensada: 'Lleva meses o años, va y viene, y solo ocurre de día. Hay dolor que cambia al evacuar. El peso, la hemoglobina y la albúmina son normales.',
      descompensada: 'Empezó hace menos de 3 meses, despierta por la noche o es continua. Hay pérdida de peso, sangre, anemia o heces con grasa. También si hay cirugía intestinal, radioterapia, o un familiar con enfermedad celiaca, enfermedad inflamatoria o cáncer de colon.'
    },
    laboratorio: [
      { prueba: 'Biometría, ferritina, B12 y folato', utilidad: 'La anemia sin causa puede ser el único dato de malabsorción. B12 baja con folato alto sugiere sobrecrecimiento bacteriano.' },
      { prueba: 'Anticuerpos contra transglutaminasa IgA, con IgA total', utilidad: 'A todos. La persona debe estar comiendo gluten.' },
      { prueba: 'Tirotropina (TSH)', utilidad: 'Busca hipertiroidismo.' },
      { prueba: 'Electrolitos, calcio, albúmina y función hepática', utilidad: 'Miden la gravedad y las carencias.' },
      { prueba: '<em>Giardia</em> (antígeno o PCR) y parásitos', utilidad: 'En zona de riesgo, como México, buscar también amebas. Tres muestras detectan de 60 a 90 %.' },
      { prueba: '<em>C. difficile</em> y VIH', utilidad: 'El primero, tras antibióticos o en el hospital. El segundo, si hay riesgo o inmunosupresión.' }
    ],
    no_invasivos: [
      { metodo: 'Calprotectina fecal', interpretacion: 'Alta: buscar inflamación con colonoscopia. Normal: no descarta colitis microscópica ni enfermedad celiaca.', cutoff: 'Más de 50 µg/g' },
      { metodo: 'Elastasa fecal', interpretacion: 'Baja: el páncreas no da enzimas. Las heces muy líquidas la bajan sin que haya enfermedad.', cutoff: 'Menos de 200 µg/g. Grave: menos de 100' },
      { metodo: 'Gammagrama SeHCAT', interpretacion: 'Mide cuánto ácido biliar queda a los 7 días. Es la prueba de elección donde existe.', cutoff: 'Menos de 15 %' },
      { metodo: 'C4 en sangre', interpretacion: 'Se eleva en la diarrea por ácidos biliares. Normal: la hace poco probable.', cutoff: 'Más de 47 a 48 ng/mL' },
      { metodo: 'Prueba de aliento', interpretacion: 'Para lactosa funciona bien. Para sobrecrecimiento las guías no se ponen de acuerdo.', cutoff: 'Hidrógeno: sube 20 ppm o más' }
    ],
    imagen: [
      { modalidad: 'Colonoscopia con íleon y biopsias', hallazgos: 'Biopsias del lado derecho y del izquierdo <strong>aunque la mucosa se vea normal</strong>: es la única forma de ver la colitis microscópica.' },
      { modalidad: 'Endoscopia alta con biopsias de duodeno', hallazgos: 'Si la prueba celiaca es positiva, o si es negativa pero hay malabsorción clara. Al menos 4 fragmentos de la segunda porción.' },
      { modalidad: 'Resonancia del intestino delgado o cápsula', hallazgos: 'Si se sospecha daño del intestino delgado. El estudio con bario ya no se recomienda.' },
      { modalidad: 'Tomografía o resonancia de páncreas', hallazgos: 'Si hay heces con grasa y elastasa baja: buscar pancreatitis crónica o cáncer.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas ordenan el problema. <strong>¿Cómo son las heces?</strong> Acuosas, con grasa o con sangre. <strong>¿Hay alarma?</strong> Entonces se hace colonoscopia con biopsias. <strong>¿Qué toma?</strong> Hasta 4 % son por fármacos. <strong>¿Ya se buscaron las causas escondidas?</strong> Enfermedad celiaca, colitis microscópica y ácidos biliares pasan años con el nombre de «colitis nerviosa».',
    escalas: [
      { nombre: 'Enfermedad celiaca: cómo leer las pruebas (calculadora disponible)', componentes: 'Gluten en la dieta · anticuerpos · IgA total · biopsia · HLA', formula: 'Anticuerpos positivos con atrofia o criptas crecidas: confirmada.', interpretacion: 'Si ya no come gluten, una prueba negativa no vale.' },
      { nombre: 'Celiaca que no mejora (calculadora disponible)', componentes: 'Diagnóstico firme · meses de dieta · anticuerpos · dietista · biopsia', formula: 'Primero el gluten escondido, después la biopsia.', interpretacion: 'Refractaria: 12 meses de dieta estricta, atrofia que sigue y nada más que la explique.' },
      { nombre: 'Diarrea por ácidos biliares (calculadora disponible)', componentes: 'SeHCAT · C4 · ácidos biliares en heces', formula: 'SeHCAT menor de 15 %: se trata. Menor de 5 %: grave.', interpretacion: 'Entre menos retiene, mejor responde al secuestrador.' },
      { nombre: 'Prueba de aliento (calculadora disponible)', componentes: 'Azúcar usado · valor basal · valor máximo · síntomas', formula: 'Hidrógeno 20 ppm o más sobre el basal, o metano 10 ppm o más.', interpretacion: 'Lactosa: sin síntomas no hay intolerancia, aunque la curva suba.' },
      { nombre: 'Brecha osmolar de las heces (calculadora disponible)', componentes: 'Sodio y potasio de las heces', formula: '290 menos 2 × (sodio + potasio).', interpretacion: 'Menos de 50: secretora. Más de 125: osmótica. En medio: no decide.' },
      { nombre: 'Intestino corto: tipo y pronóstico (calculadora disponible)', componentes: 'Centímetros de intestino delgado · tipo de unión · tiempo', formula: 'Casi todos dependen de nutrición por vena con menos de 90 cm (yeyunostomía), 60 cm (unión al colon) o 30 cm (válvula y colon completos).', interpretacion: 'La longitud debe quedar escrita en la nota de la cirugía.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Diarrea crónica: el primer estudio',
      color: '#4a6a3a',
      figura: 'heces-pistas',
      definicion: 'Más de 4 semanas de heces blandas o líquidas. El primer estudio separa a quien necesita colonoscopia de quien no.',
      fisiopatologia: 'Hay tres caminos: el intestino absorbe mal, secreta de más o se inflama. A menudo se combinan.',
      epidemiologia: 'Afecta a cerca de 5 de cada 100 personas. La causa más común es el intestino irritable.',
      factores_riesgo: ['Fármaco nuevo', 'Quitar la vesícula', 'Cirugía del intestino', 'Radioterapia de pelvis', 'Diabetes', 'Familiar con enfermedad celiaca o inflamatoria'],
      clinica: 'Preguntar desde cuándo, si despierta por la noche, si flota o mancha con grasa, si hay sangre, qué toma y qué le han operado. Preguntar también por escapes: mucha gente dice «diarrea» cuando es incontinencia.',
      criterios_dx: 'Orientan a causa orgánica: menos de 3 meses, diarrea nocturna o continua y pérdida de peso. Los criterios de intestino irritable fallan solos: su especificidad es de 52 a 74 %. Por eso se acompañan de pruebas.',
      laboratorio: 'Biometría, ferritina, prueba celiaca con IgA total, TSH y calprotectina. Agregar <em>Giardia</em> y parásitos, B12, folato, calcio, electrolitos y función hepática.',
      imagen: 'Alarma o calprotectina alta: colonoscopia con íleon y biopsias de ambos lados. En menores de 40 años con calprotectina normal puede bastar la sigmoidoscopia con biopsias.',
      dx_diferencial: 'Incontinencia, diarrea por rebosamiento en el estreñimiento, exceso de café, alcohol o endulzantes, y laxantes tomados a escondidas.',
      tx_medico: 'Quitar lo que sobra antes de pedir estudios caros: sorbitol, xilitol, bebidas con fructosa, café, y el fármaco sospechoso.',
      tx_farmacologico: 'Loperamida como primer fármaco para el síntoma. No darla si hay sangre o fiebre. Calmar la diarrea no cancela el estudio.',
      criterios_uci: 'Deshidratación, potasio muy bajo, daño renal o acidosis.',
      criterios_tips: 'No etiquetar como «funcional» sin haber pedido la prueba celiaca. Si todo sale normal y la diarrea sigue, faltan dos: ácidos biliares y biopsias del colon.',
      criterios_trasplante: 'Citar con resultados. Reabrir el diagnóstico si baja de peso o aparece anemia.',
      pronostico: 'La colonoscopia con biopsias explica de 15 a 20 % de los casos.',
      algoritmo: ['Aspecto de las heces, alarma y fármacos', 'Sangre, prueba celiaca, TSH y calprotectina', 'Alarma o calprotectina alta: colonoscopia con biopsias', 'Todo normal: ácidos biliares y lactosa', 'Sigue sin causa: intestino delgado y páncreas']
    },
    {
      nombre: 'Diarrea acuosa: ¿osmótica o secretora?',
      color: '#3d5a73',
      definicion: 'La osmótica jala agua porque algo quedó sin absorber. En la secretora, el intestino bota sal y agua por sí mismo.',
      fisiopatologia: 'Si algo no absorbido ocupa el agua de las heces, el sodio y el potasio no alcanzan a explicar su osmolaridad: queda una brecha. En la secretora, los electrolitos la explican casi toda.',
      epidemiologia: 'En la consulta casi nunca hace falta medirla. Sirve en la diarrea abundante sin causa.',
      factores_riesgo: ['Osmótica: lactosa, magnesio, lactulosa, endulzantes, enfermedad celiaca', 'Secretora: ácidos biliares, colitis microscópica, metformina, hipertiroidismo, tumores'],
      clinica: 'La osmótica mejora con el ayuno. La secretora sigue, incluso de noche. Más de un litro al día orienta a secretora.',
      criterios_dx: 'Brecha = 290 menos 2 × (sodio + potasio de las heces). Menos de 50 mOsm/kg: secretora. Más de 125: osmótica. Entre 50 y 125 no decide.',
      laboratorio: 'Sodio y potasio en el agua de las heces. En sangre: potasio, bicarbonato y creatinina.',
      imagen: 'No se necesita para esta pregunta. Si es secretora y abundante, tomografía y colonoscopia completa.',
      dx_diferencial: 'Orina o agua mezclada con la muestra, laxantes a escondidas e incontinencia.',
      tx_medico: 'Reponer agua, sal y potasio. Quitar el azúcar o el fármaco que la causa.',
      tx_farmacologico: 'Osmótica: retirar la causa basta. Secretora: tratar la causa (secuestrador de ácidos biliares, budesonida) y loperamida como apoyo.',
      criterios_uci: 'Más de un litro al día con potasio bajo o creatinina alta.',
      criterios_tips: 'El ayuno de prueba es útil y barato: si la diarrea se detiene, piensa en algo que come.',
      criterios_trasplante: 'Si la brecha dice secretora y no hay causa común, buscar tumores.',
      pronostico: 'Depende de la causa.',
      algoritmo: ['Descartar fármacos y endulzantes', 'Medir sodio y potasio de las heces', 'Menos de 50: ácidos biliares, biopsias del colon, tumores', 'Más de 125: lactosa, magnesio, enfermedad celiaca', 'En medio: guiarse por la clínica']
    },
    {
      nombre: 'Malabsorción y carencias',
      color: '#7a5a2e',
      definicion: 'El intestino no toma grasa, proteínas, hierro, vitaminas o calcio. A veces no hay diarrea.',
      fisiopatologia: 'Falla uno de tres pasos: digerir (páncreas, bilis), pasar por la mucosa (enfermedad celiaca, Crohn) o tener intestino suficiente (resecciones).',
      epidemiologia: 'En la enfermedad celiaca recién diagnosticada, la falta de hierro va de 7 a 80 % según la serie.',
      factores_riesgo: ['Enfermedad celiaca', 'Pancreatitis crónica o cáncer de páncreas', 'Cirugía bariátrica o resección intestinal', 'Crohn del íleon', 'Sobrecrecimiento bacteriano', '<em>Giardia</em>'],
      clinica: 'Heces pálidas, con grasa y difíciles de limpiar del inodoro. Pérdida de peso. Fracturas o calambres (vitamina D y calcio), ceguera nocturna (A), sangrado fácil (K), hormigueo (B12 o cobre), edema (albúmina).',
      criterios_dx: 'Se sospecha por la historia más dos o más carencias juntas. Las heces con más de 13 g de grasa al día apuntan al páncreas. Con prueba celiaca negativa y malabsorción clara, tomar biopsias de duodeno de todos modos.',
      laboratorio: 'Hierro, ferritina, B12, folato, calcio, fósforo, magnesio, vitamina D, tiempo de protrombina, zinc y albúmina. Elastasa fecal si hay grasa.',
      imagen: 'Endoscopia con biopsias de duodeno. Resonancia de intestino delgado o de páncreas según la sospecha.',
      dx_diferencial: 'Dieta pobre, vegetarianismo sin suplementos, sangrado menstrual, metformina (B12), enfermedad del hígado y anorexia nerviosa.',
      tx_medico: 'Tratar la causa. Valoración nutricional con peso, fuerza de la mano y dieta real. Remitir a Desnutrición y evaluación del estado nutricional.',
      tx_farmacologico: 'Reponer lo que falta y volver a medir. Hierro por vena si el oral no se absorbe. Vitamina D y calcio para cuidar el hueso.',
      criterios_uci: 'Calcio, magnesio o potasio muy bajos, o sangrado por falta de vitamina K.',
      criterios_tips: 'Anemia por falta de hierro que no responde a pastillas: pedir la prueba celiaca.',
      criterios_trasplante: 'Repetir las vitaminas y minerales a los 3 a 6 meses de corregir la causa.',
      pronostico: 'Las carencias se corrigen si se trata la causa. El daño neurológico por cobre o B12 puede quedar.',
      algoritmo: ['Buscar dos o más carencias', 'Prueba celiaca y elastasa', 'Biopsias de duodeno', 'Tratar la causa y reponer', 'Volver a medir']
    },
    {
      nombre: 'Diarrea por fármacos',
      color: '#a8562a',
      definicion: 'La causa más fácil de quitar y la que menos se pregunta.',
      fisiopatologia: 'Según el fármaco: jala agua (magnesio), inflama (antiinflamatorios), cambia la flora (antibióticos) o aplana las vellosidades (olmesartán).',
      epidemiologia: 'Explica hasta 4 % de las diarreas crónicas.',
      factores_riesgo: ['Metformina y gliptinas', 'Magnesio y antiácidos', 'Antibióticos, sobre todo macrólidos', 'Antiinflamatorios', 'Enalapril y similares; olmesartán', 'Quimioterapia e inmunoterapia', 'Furosemida'],
      clinica: 'Empieza semanas después del fármaco o de subir la dosis. El olmesartán es la excepción: puede tardar años.',
      criterios_dx: 'Relación en el tiempo y mejoría al suspender. No hay prueba de laboratorio que la confirme.',
      laboratorio: '<em>C. difficile</em> si hubo antibiótico. Con inmunoterapia y diarrea: calprotectina, estudio de infección y también anticuerpos de enfermedad celiaca.',
      imagen: 'Colonoscopia con biopsias si no mejora al suspender, o si recibe inmunoterapia.',
      dx_diferencial: 'La enfermedad para la que se dio el fármaco: hipertiroidismo, diabetes con daño de nervios, infección.',
      tx_medico: 'Leer la lista completa, con los de venta libre y los suplementos. Suspender uno a la vez.',
      tx_farmacologico: 'Metformina: antes de quitarla, bajar la dosis, darla con comida o pasar a liberación prolongada. Suspenderla si nada de eso basta. Los demás: suspender o cambiar de clase.',
      criterios_uci: 'Inmunoterapia con 7 evacuaciones o más sobre lo habitual, sangre o deshidratación.',
      criterios_tips: 'Los antiinflamatorios, omeprazol y similares, y los antidepresivos ISRS se asocian con colitis microscópica. Es asociación, no prueba de causa.',
      criterios_trasplante: 'Revisar a las 2 a 4 semanas de suspender. Dejar anotada la reacción.',
      pronostico: 'Suele quitarse en días o semanas.',
      algoritmo: ['Lista completa de fármacos', '¿Coincide el inicio?', 'Suspender o cambiar uno', '¿Mejoró? Anotar la reacción', 'No mejoró: seguir el estudio']
    },
    {
      nombre: 'Enfermedad celiaca: el diagnóstico',
      color: '#4a6a3a',
      figura: 'celiaca-vellosidades',
      definicion: 'Enfermedad autoinmune. El gluten del trigo, la cebada y el centeno daña el intestino delgado en personas con predisposición genética.',
      fisiopatologia: 'La transglutaminasa modifica el gluten. En quien tiene HLA-DQ2 o DQ8, los linfocitos lo atacan y destruyen las vellosidades.',
      epidemiologia: 'Entre los familiares de primer grado la tienen de 5 a 10 %. En la diabetes tipo 1, de 5 a 6 %.',
      factores_riesgo: ['Familiar de primer grado', 'Diabetes tipo 1', 'Tiroiditis autoinmune', 'Síndrome de Down, Turner o Williams', 'Deficiencia de IgA'],
      clinica: 'Diarrea, distensión y pérdida de peso, o nada de eso. Fuera del intestino: anemia, osteoporosis temprana, transaminasas altas, aftas, infertilidad, ataxia y vesículas con comezón en codos y rodillas (dermatitis herpetiforme).',
      criterios_dx: '<strong>Anticuerpos positivos más biopsia con criptas crecidas o atrofia (Marsh II o III).</strong> Sin biopsia, solo si se cumple todo: anticuerpos 10 veces o más el límite, menos de 45 años, segunda muestra positiva, sin alarma, valoración por gastroenterología y acuerdo con la persona.',
      laboratorio: 'Anticuerpos contra transglutaminasa IgA con IgA total, <strong>comiendo gluten</strong>. Si salen negativos, la enfermedad es poco probable (valor predictivo negativo 98 %). HLA no se pide de rutina.',
      imagen: 'Endoscopia: al menos 4 fragmentos de la segunda porción del duodeno y, si se puede, 2 del bulbo. La mucosa puede verse normal.',
      dx_diferencial: 'Intestino irritable, sensibilidad al trigo sin enfermedad celiaca, <em>Giardia</em>, Crohn, sobrecrecimiento y daño por olmesartán.',
      tx_medico: 'No quitar el gluten hasta terminar el estudio. Después, dieta sin gluten de por vida.',
      tx_farmacologico: 'Ningún fármaco sustituye la dieta. Reponer hierro, folato, B12 y vitamina D según lo medido.',
      criterios_uci: 'Diarrea intensa con acidosis, potasio bajo o edema: puede ser crisis celiaca.',
      criterios_tips: 'Mejorar al quitar el gluten <strong>no</strong> confirma el diagnóstico: también mejora el intestino irritable.',
      criterios_trasplante: 'Ofrecer la prueba a padres, hermanos e hijos.',
      pronostico: 'Bueno con la dieta. El riesgo de cáncer en la forma común es bajo y baja más con la dieta estricta.',
      algoritmo: ['¿Come gluten?', 'Transglutaminasa IgA e IgA total', 'Positiva: endoscopia con biopsias', 'Marsh II o III: confirmada', 'Dietista, carencias y familiares']
    },
    {
      nombre: 'Celiaca con pruebas que no cuadran',
      color: '#8a6a2e',
      definicion: 'Cuatro situaciones: falta IgA, ya no come gluten, anticuerpos positivos con biopsia normal (enfermedad potencial) y sensibilidad al trigo.',
      fisiopatologia: 'Sin IgA, los anticuerpos IgA salen negativos aunque haya enfermedad. Sin gluten, los anticuerpos y la mucosa se normalizan.',
      epidemiologia: 'En la enfermedad potencial, cerca de 33 % desarrolla atrofia con el tiempo.',
      factores_riesgo: ['Dieta sin gluten por cuenta propia', 'Deficiencia de IgA', 'Inmunosupresores', 'Pocas biopsias o mal orientadas'],
      clinica: 'Va desde nada hasta malabsorción clara. En la sensibilidad al trigo hay síntomas de intestino irritable que aparecen al comerlo, con pruebas negativas.',
      criterios_dx: '<strong>IgA menor de 7 mg/dL:</strong> pedir transglutaminasa o péptido de gliadina en IgG; con malabsorción, biopsia aunque salgan negativos. <strong>Ya sin gluten:</strong> HLA; si es negativo, queda descartada; si es positivo, volver a comer gluten y repetir. <strong>Potencial:</strong> anticuerpos positivos, biopsia normal o casi, y HLA positivo.',
      laboratorio: 'IgA total, anticuerpos IgG y HLA-DQ2 y DQ8. El HLA sirve para descartar: muchas personas sanas lo tienen positivo.',
      imagen: 'Repetir la endoscopia si las biopsias fueron pocas. Pedir segunda lectura por un patólogo con experiencia.',
      dx_diferencial: 'Anticuerpos falsos positivos, error de laboratorio e intestino irritable.',
      tx_medico: 'Prueba con gluten: 3 g o más al día por 6 semanas, solo con HLA positivo. Potencial con síntomas: repetir anticuerpos a los 3 a 6 meses comiendo gluten; si no lo tolera, dieta con dietista. Potencial sin síntomas: seguir comiendo gluten con vigilancia.',
      tx_farmacologico: 'Ninguno. Corregir las carencias que se encuentren.',
      criterios_uci: 'Suspender la prueba con gluten si aparece diarrea intensa o deshidratación.',
      criterios_tips: 'En la sensibilidad al trigo cuenta también la expectativa: esperar que haga daño puede dar síntomas. Antes de aceptarla, descartar enfermedad celiaca y alergia al trigo.',
      criterios_trasplante: 'Enfermedad potencial: consulta y endoscopia de control, porque una de cada tres avanza.',
      pronostico: 'La mayoría de las dudas se resuelve con HLA, gluten de verdad y buenas biopsias.',
      algoritmo: ['¿IgA normal?', '¿Come gluten?', 'HLA: negativo descarta', 'Positivo: 3 g al día por 6 semanas', 'Repetir anticuerpos y biopsia']
    },
    {
      nombre: 'Celiaca: dieta y seguimiento',
      color: '#3f6b52',
      definicion: 'La dieta sin gluten de por vida es el tratamiento. El seguimiento busca que se cumpla, que la mucosa sane y que no falte nada.',
      fisiopatologia: 'Al retirar el gluten bajan los anticuerpos y las vellosidades crecen de nuevo. La mucosa tarda más que los síntomas.',
      epidemiologia: 'Los síntomas mejoran entre 4 semanas y 5 meses. La mucosa se recupera en 50 a 83 % entre 1 y 5 años.',
      factores_riesgo: ['Sin acceso a dietista', 'Adolescencia', 'Comer fuera de casa', 'Productos sin etiqueta clara', 'Fármacos con almidón de trigo'],
      clinica: 'Preguntar por síntomas, peso, estreñimiento, ánimo y cuánto le cuesta la dieta.',
      criterios_dx: 'Buena respuesta: sin síntomas, transglutaminasa normal cerca del año y carencias corregidas. Una prueba normal no garantiza que la mucosa ya sanó.',
      laboratorio: 'Al diagnóstico: hierro, B12, folato, vitamina D, calcio, función hepática y TSH. Después: transglutaminasa a los 4 a 6, 12 y 24 meses; luego cada 1 a 2 años.',
      imagen: 'Densitometría al año de dieta si hay riesgo de fractura. Biopsia de control: no a todos, sí si sigue con síntomas.',
      dx_diferencial: 'Si reaparece la diarrea: gluten escondido, lactosa, intestino irritable y colitis microscópica.',
      tx_medico: 'Menos de 10 mg de gluten al día; un producto «sin gluten» tiene 20 ppm o menos. El maíz, el arroz y el frijol no tienen gluten. Avena: solo la certificada. Quitar la lactosa unos meses si da síntomas. Dietista desde el inicio.',
      tx_farmacologico: 'Vitamina D cerca de 1000 UI y calcio cerca de 1000 mg al día, de preferencia con alimentos. Vacuna de neumococo si hay bazo que no funciona, otra enfermedad autoinmune, enfermedad refractaria tipo 2 o más de 65 años. Dermatitis herpetiforme: dapsona por poco tiempo, con dermatología.',
      criterios_uci: 'Pérdida de peso, fiebre o dolor nuevos en alguien bien controlado: buscar linfoma.',
      criterios_tips: 'El bazo trabaja mal en 19 a 43 % de los adultos con enfermedad celiaca. En ellos el neumococo es más peligroso.',
      criterios_trasplante: 'Citas a los 4 a 6, 12 y 24 meses, y después cada 1 a 2 años.',
      pronostico: 'Vida normal con dieta estricta. No hace falta buscar cáncer más allá de lo que toca por edad.',
      algoritmo: ['Dietista y dieta sin gluten', 'Medir carencias, TSH y riesgo de fractura', 'Control a los 4 a 6 meses', 'Transglutaminasa normal al año', 'Cada 1 a 2 años de por vida']
    },
    {
      nombre: 'Celiaca que no mejora',
      color: '#a8562a',
      definicion: 'Síntomas o atrofia que siguen, o que regresan, pese a la dieta. A los 12 meses obliga a un estudio ordenado.',
      fisiopatologia: 'Casi siempre sigue entrando gluten sin saberlo. Lo demás son enfermedades que acompañan a la celiaca.',
      epidemiologia: 'El gluten escondido explica hasta 80 % de los casos.',
      factores_riesgo: ['Dieta sin apoyo de dietista', 'Diagnóstico sin biopsia ni anticuerpos', 'Más de 50 años al diagnóstico', 'Enfermedad extensa'],
      clinica: 'Diarrea, distensión o cansancio que no se van. La pérdida de peso, la fiebre o el dolor intenso cambian la prisa.',
      criterios_dx: 'Seguir el orden: 1) confirmar que el diagnóstico era correcto; 2) buscar gluten con dietista; 3) si la dieta es estricta, repetir biopsias; 4) sin atrofia, buscar otra causa; con atrofia, pensar en enfermedad refractaria.',
      laboratorio: 'Transglutaminasa: alta significa que hay gluten. <strong>Normal no lo descarta.</strong> Se puede medir gluten en orina o heces. Elastasa fecal.',
      imagen: 'Endoscopia con biopsias. Colonoscopia con biopsias si la diarrea es acuosa. Resonancia o tomografía si hay alarma.',
      dx_diferencial: 'Intestino irritable, lactosa, colitis microscópica, sobrecrecimiento, insuficiencia del páncreas (26 a 28 %), ácidos biliares y enfermedad refractaria.',
      tx_medico: 'Revisar salsas, embutidos, cerveza, hostias, fármacos y utensilios compartidos. Dieta baja en FODMAP solo cuando la mucosa ya sanó.',
      tx_farmacologico: 'El de la causa: enzimas pancreáticas, budesonida para la colitis microscópica o antibiótico para el sobrecrecimiento. No dar esteroide a ciegas.',
      criterios_uci: 'Obstrucción, sangrado, fiebre o pérdida rápida de peso: descartar linfoma.',
      criterios_tips: 'Antes de llamarla refractaria, revisa el diagnóstico original. A veces nunca fue enfermedad celiaca.',
      criterios_trasplante: 'Atrofia tras 12 meses de dieta estricta: enviar a un centro con experiencia.',
      pronostico: 'Bueno si se encuentra el gluten. La enfermedad refractaria es rara.',
      algoritmo: ['¿El diagnóstico es firme?', 'Dietista: buscar gluten', 'Repetir biopsias', 'Sin atrofia: otra causa', 'Con atrofia a los 12 meses: ¿refractaria?']
    },
    {
      nombre: 'Celiaca refractaria y linfoma',
      color: '#5a1f2e',
      definicion: 'Síntomas y atrofia que siguen tras al menos 12 meses de dieta estricta, sin otra causa. El tipo 2 ya es una lesión previa al linfoma.',
      fisiopatologia: 'En el tipo 2, un grupo de linfocitos anormales crece por su cuenta, sin necesitar gluten.',
      epidemiologia: 'De 0,3 a 2 % de los adultos con enfermedad celiaca.',
      factores_riesgo: ['Diagnóstico tardío', 'Dieta mal llevada por años', 'Mayor de 50 años'],
      clinica: 'Diarrea, desnutrición y albúmina baja. En el tipo 2 hay úlceras y estrecheces. Fiebre, dolor, obstrucción o sangrado: pensar en linfoma.',
      criterios_dx: 'Atrofia con 12 meses o más de dieta estricta y otras causas descartadas. <strong>Tipo 1:</strong> linfocitos normales. <strong>Tipo 2:</strong> 20 % o más de linfocitos anormales por citometría de flujo, con clonalidad.',
      laboratorio: 'Anticuerpos (suelen ser negativos), albúmina y citometría de flujo de las biopsias. Mandar muestras en formol y muestras frescas.',
      imagen: 'Cápsula y enteroscopia para ver úlceras. Tomografía, resonancia o PET para buscar linfoma <strong>antes</strong> de tratar.',
      dx_diferencial: 'Gluten escondido, olmesartán, enteropatía autoinmune, inmunodeficiencia común variable y linfoma ya presente.',
      tx_medico: 'Centro de referencia. Nutrición enteral o por vena si hace falta. Mantener la dieta.',
      tx_farmacologico: '<strong>Tipo 1 y tipo 2 leve:</strong> budesonida con cápsula abierta, 9 mg al día por 6 semanas, 6 mg por 6 semanas y después 3 mg. Sin respuesta en el tipo 1: prednisona 0,5 a 1 mg/kg y luego azatioprina. <strong>Tipo 2:</strong> cladribina, inhibidor de JAK o trasplante de médula en casos elegidos. No dar azatioprina en el tipo 2.',
      criterios_uci: 'Obstrucción, perforación o sangrado del intestino delgado.',
      criterios_tips: 'La cápsula se abre y se muele para que el fármaco actúe en el duodeno. Entera se libera más abajo, donde no hace falta.',
      criterios_trasplante: 'Tipo 1: repetir biopsias para confirmar la respuesta. Tipo 2: vigilancia estrecha con imagen y endoscopia.',
      pronostico: 'Supervivencia a 5 años: más de 90 % en el tipo 1 y de 44 a 58 % en el tipo 2. Hasta la mitad de los tipo 2 desarrolla linfoma.',
      algoritmo: ['Confirmar dieta estricta por 12 meses', 'Descartar otras causas', 'Citometría de flujo de la biopsia', 'Imagen: ¿linfoma?', 'Budesonida abierta en centro de referencia']
    },
    {
      nombre: 'Crisis celiaca',
      color: '#8c2e3a',
      definicion: 'Urgencia rara: malabsorción aguda y grave con deshidratación, electrolitos bajos y acidosis.',
      fisiopatologia: 'La mucosa dañada pierde agua, bicarbonato, potasio y proteínas de golpe.',
      epidemiologia: 'En una revisión de 42 adultos, 88 % debutó así: nadie sabía que tenían enfermedad celiaca. La mediana de edad fue de 50 años.',
      factores_riesgo: ['Cirugía, infección o traumatismo reciente (25 %)', 'Abandono de la dieta', 'Enfermedad refractaria tipo 2'],
      clinica: 'Diarrea muy abundante, debilidad, calambres, edema y pérdida rápida de peso.',
      criterios_dx: 'Malabsorción grave con acidosis metabólica, deshidratación, albúmina baja y anemia, en alguien con enfermedad celiaca o con anticuerpos positivos.',
      laboratorio: 'Potasio, magnesio, calcio, fósforo, gases, creatinina, albúmina y tiempo de protrombina. Anticuerpos y <em>C. difficile</em> desde el ingreso.',
      imagen: 'Endoscopia con biopsias en cuanto esté estable. Tomografía si hay dolor o fiebre.',
      dx_diferencial: 'Colitis infecciosa, crisis suprarrenal, VIPoma, daño por olmesartán y crisis tiroidea.',
      tx_medico: 'Hospitalizar. Líquidos por vena, corregir electrolitos y dieta sin gluten desde el primer día. Buscar qué la disparó.',
      tx_farmacologico: 'Electrolitos, hierro y vitaminas según lo medido. La guía no da una pauta de esteroide: se decide con gastroenterología.',
      criterios_uci: 'Choque, arritmia, tetania o acidosis grave.',
      criterios_tips: 'Al alimentar de nuevo a una persona muy desnutrida puede caer el fósforo. Empezar despacio y medirlo a diario.',
      criterios_trasplante: 'Al salir: dietista, control en semanas y descartar enfermedad refractaria si recae.',
      pronostico: 'Puede matar si no se reconoce. Con líquidos y dieta la mayoría se recupera.',
      algoritmo: ['Hospital y líquidos', 'Potasio, magnesio, calcio y fósforo', 'Mandar anticuerpos', 'Quitar el gluten ya', 'Endoscopia al estabilizar']
    },
    {
      nombre: 'Vellosidades planas sin anticuerpos',
      color: '#6a4a6a',
      definicion: 'La biopsia parece enfermedad celiaca, pero los anticuerpos son negativos. Hay que buscar otra causa antes de poner la etiqueta.',
      fisiopatologia: 'Muchas lesiones aplanan las vellosidades: fármacos, infecciones, defensas bajas y enfermedades autoinmunes.',
      epidemiologia: 'La enfermedad celiaca sin anticuerpos es solo de 2 a 5 % de los casos de enfermedad celiaca.',
      factores_riesgo: ['Olmesartán, losartán y otros «-sartanes»', 'Micofenolato, metotrexato, colchicina y antiinflamatorios', 'VIH o inmunodeficiencia común variable', 'Zona con <em>Giardia</em> o tuberculosis', 'Inmunoterapia contra el cáncer'],
      clinica: 'Con olmesartán: diarrea grave y pérdida de peso (mediana de 18 kg) meses o años después de empezarlo. Puede ingresar con daño renal agudo.',
      criterios_dx: 'Se confirma <strong>olmesartán</strong> si hay atrofia, anticuerpos negativos y mejoría al suspenderlo. Se acepta enfermedad celiaca sin anticuerpos solo si HLA es positivo, se descartó lo demás y hay mejoría clínica y de la biopsia con la dieta.',
      laboratorio: 'IgA, IgG e IgM totales, VIH, <em>Giardia</em> y HLA-DQ2 y DQ8. En la biopsia, buscar parásitos y la falta de células plasmáticas.',
      imagen: 'Resonancia o cápsula si se piensa en Crohn o linfoma.',
      dx_diferencial: '<em>Giardia</em>, tuberculosis, <em>Mycobacterium avium</em>, Whipple, esprúe tropical, Crohn, enteropatía autoinmune, amiloidosis, linfoma e injerto contra huésped.',
      tx_medico: 'Suspender el fármaco sospechoso. En el caso del olmesartán, no volver a darlo.',
      tx_farmacologico: 'Cambiar el antihipertensivo a <strong>otra clase</strong>: hay casos con irbesartán y valsartán. Tratar <em>Giardia</em> si aparece.',
      criterios_uci: 'Deshidratación con daño renal o potasio muy bajo.',
      criterios_tips: 'El error común es repetir la dieta sin gluten por meses mientras la persona sigue tomando su olmesartán.',
      criterios_trasplante: 'Repetir la biopsia al mejorar. Sin causa clara: centro de referencia.',
      pronostico: 'Con olmesartán, los síntomas ceden al suspenderlo y la mucosa se recupera.',
      algoritmo: ['Confirmar que comía gluten y que la IgA es normal', 'Revisar fármacos: ¿sartán?', '<em>Giardia</em>, VIH e inmunoglobulinas', 'HLA: negativo descarta celiaca', 'Positivo y sin otra causa: dieta y biopsia de control']
    },
    {
      nombre: 'Colitis microscópica',
      color: '#2e5a5a',
      definicion: 'Diarrea acuosa crónica con colon de aspecto normal. Solo se ve en la biopsia. Hay dos formas: colágena y linfocítica.',
      fisiopatologia: 'Inflamación superficial con exceso de linfocitos, con o sin una banda gruesa de colágena bajo el epitelio.',
      epidemiologia: 'Cerca de 119 casos por cada 100 000 personas. Explica 12,8 % de las diarreas acuosas sin causa aparente.',
      factores_riesgo: ['Mujer', 'Más de 60 años', 'Tabaco', 'Antiinflamatorios, omeprazol y similares, ISRS', 'Otra enfermedad autoinmune'],
      clinica: 'Diarrea acuosa sin sangre, con urgencia, escapes y evacuaciones nocturnas. Puede bajar algo de peso.',
      criterios_dx: '<strong>Colágena:</strong> banda de 10 micras o más. <strong>Linfocítica:</strong> 20 linfocitos o más por cada 100 células del epitelio. Está activa con 3 evacuaciones o más al día, o 1 acuosa o más, en promedio de una semana.',
      laboratorio: 'Prueba de enfermedad celiaca a todos. La calprotectina <strong>no</strong> sirve para descartarla ni para vigilarla.',
      imagen: 'Colonoscopia con biopsias del lado derecho y del izquierdo, en frascos separados. No bastan las del recto.',
      dx_diferencial: 'Intestino irritable con diarrea, enfermedad celiaca, ácidos biliares e hipertiroidismo.',
      tx_medico: 'Dejar de fumar. Suspender el fármaco si la diarrea empezó con él.',
      tx_farmacologico: '<strong>Budesonida 9 mg al día por 6 a 8 semanas:</strong> responde 81 %, contra 36 % con placebo. Si recae: repetir y mantener con la dosis más baja que funcione (se estudió 6 mg al día, y 3 mg alternados con 6 mg). Leve: loperamida. No se recomiendan mesalazina, prednisolona, bismuto ni probióticos.',
      criterios_uci: 'Rara vez. Deshidratación o potasio bajo en personas mayores.',
      criterios_tips: 'Pide las biopsias por escrito: «descartar colitis microscópica». Si el endoscopista ve un colon normal, puede no tomarlas.',
      criterios_trasplante: 'Hasta 70 % recae al suspender. Si no responde: buscar ácidos biliares y enfermedad celiaca; después, azatioprina, anti-TNF o vedolizumab con gastroenterología.',
      pronostico: 'No aumenta el riesgo de cáncer de colon. No hace falta repetir biopsias.',
      algoritmo: ['Diarrea acuosa y colon normal: biopsias', 'Prueba celiaca', 'Quitar tabaco y fármaco sospechoso', 'Budesonida 9 mg por 6 a 8 semanas', 'Recae: mantener con dosis baja']
    },
    {
      nombre: 'Diarrea por ácidos biliares',
      color: '#7a6a1e',
      definicion: 'Los ácidos biliares que no se recuperan en el íleon llegan al colon y lo hacen secretar.',
      fisiopatologia: 'Tres vías: íleon enfermo u operado; producción excesiva por falta de la señal FGF19; y otras causas, como quitar la vesícula.',
      epidemiologia: 'Hasta 30 % de quienes tienen «intestino irritable con diarrea». Más de la mitad tras radioterapia de pelvis.',
      factores_riesgo: ['Resección del íleon o Crohn', 'Vesícula extirpada (hasta 10 % queda con diarrea)', 'Radioterapia de pelvis', 'Sobrecrecimiento, enfermedad celiaca o pancreatitis'],
      clinica: 'Diarrea acuosa con urgencia, a menudo después de comer y de noche. Hay escapes. No hay sangre.',
      criterios_dx: 'SeHCAT a los 7 días: 10 a 15 % leve, 5 a 10 % moderada, menos de 5 % grave. Donde no existe: C4 alto o más de 2300 µmol de ácidos biliares en heces de 48 horas.',
      laboratorio: 'C4 mayor de 47 a 48 ng/mL. Si es normal, es poco probable. Tomarlo en ayunas y por la mañana; los triglicéridos altos y el alcohol lo suben.',
      imagen: 'Colonoscopia con íleon y biopsias, para descartar Crohn y colitis microscópica.',
      dx_diferencial: 'Intestino irritable, colitis microscópica, sobrecrecimiento y grasa por resección larga del íleon.',
      tx_medico: 'Dieta baja en grasa. Explicar que no es «nervios».',
      tx_farmacologico: 'Secuestrador de ácidos biliares: <strong>colestiramina</strong> primero; colesevelam si no la tolera o no responde. Empezar con poco y subir. <strong>Separarla de los demás fármacos</strong>, porque los atrapa. Loperamida como apoyo.',
      criterios_uci: 'No suele serlo.',
      criterios_tips: 'Responde 96 % si SeHCAT es menor de 5 %, 80 % si es menor de 10 % y 70 % si es menor de 15 %. Sin prueba disponible se acepta probar el fármaco. Donde sí la hay, primero la prueba: no responder a la colestiramina no descarta el diagnóstico.',
      criterios_trasplante: 'Vigilar vitaminas A, D, E y K y los triglicéridos con uso prolongado. Volver a pensar el diagnóstico si no responde.',
      pronostico: 'Crónica, pero controlable. Cerca de 44 % no responde a la colestiramina; la mitad de ellos mejora con colesevelam.',
      algoritmo: ['Diarrea acuosa con urgencia: ¿vesícula, íleon, radiación?', 'Excluir celiaca y colitis microscópica', 'SeHCAT o C4', 'Colestiramina, separada de otros fármacos', 'No responde: colesevelam']
    },
    {
      nombre: 'Intolerancia a la lactosa',
      color: '#4a6a7a',
      definicion: '<strong>Malabsorción:</strong> la lactosa llega al colon. <strong>Intolerancia:</strong> además, da síntomas. No son lo mismo.',
      fisiopatologia: 'La lactasa baja con la edad en la mayoría de la humanidad. La lactosa sin digerir jala agua y las bacterias hacen gas.',
      epidemiologia: 'Más de la mitad de la población mundial pierde lactasa. Es frecuente en América Latina.',
      factores_riesgo: ['Origen indígena, africano o asiático', 'Daño de la mucosa: enfermedad celiaca, <em>Giardia</em>, gastroenteritis', 'Sobrecrecimiento bacteriano', 'Resección intestinal'],
      clinica: 'Gas, distensión, dolor y diarrea en las horas que siguen a la leche. No causa sangre, fiebre ni pérdida de peso.',
      criterios_dx: 'Síntomas al tomar lactosa <strong>más</strong> una prueba que muestre malabsorción. En la práctica: 2 semanas sin lactosa y volver a probar. Si mejora y recae, es suficiente.',
      laboratorio: 'Aliento con 25 g de lactosa: sube 20 ppm o más de hidrógeno (sensibilidad 78 %, especificidad 98 %). Curva de tolerancia: la glucosa sube menos de 20 mg/dL. Anotar los síntomas durante la prueba.',
      imagen: 'No se necesita. Endoscopia si se sospecha daño de la mucosa.',
      dx_diferencial: 'Intestino irritable, enfermedad celiaca, alergia a la proteína de la leche y sobrecrecimiento.',
      tx_medico: 'Reducir, no prohibir. La mayoría tolera de 12 a 15 g al día (un vaso de leche), mejor con comida y repartidos. Yogur y quesos maduros caen mejor.',
      tx_farmacologico: 'Lactasa: 6000 UI, de 5 a 30 minutos antes de los lácteos. Calcio y vitamina D si come pocos lácteos.',
      criterios_uci: 'Ninguno.',
      criterios_tips: 'Si aparece de pronto en un adulto, busca qué dañó la mucosa: puede ser enfermedad celiaca o <em>Giardia</em>.',
      criterios_trasplante: 'Reintroducir lácteos poco a poco hasta hallar la cantidad que tolera.',
      pronostico: 'Molesta, no daña. La forma secundaria se quita al sanar la mucosa.',
      algoritmo: ['¿Síntomas con la leche?', 'Dos semanas sin lactosa y volver a probar', 'Duda: prueba de aliento con síntomas', 'Buscar daño de la mucosa si es reciente', 'Ajustar la cantidad y dar lactasa']
    },
    {
      nombre: 'Sobrecrecimiento bacteriano',
      color: '#5a6a2e',
      definicion: 'Demasiadas bacterias en el intestino delgado, que consumen los nutrientes y hacen gas.',
      fisiopatologia: 'Falla una defensa: el ácido, el movimiento o la anatomía. Las bacterias gastan la B12, producen folato y desarman las sales biliares.',
      epidemiologia: 'Se diagnostica de más con pruebas imperfectas. Es más creíble cuando hay una causa clara.',
      factores_riesgo: ['Asa ciega, derivación gástrica o estrechez', 'Resección de la válvula ileocecal', 'Divertículos del intestino delgado', 'Esclerosis sistémica o diabetes con mal vaciamiento', 'Opioides', 'Omeprazol y similares por mucho tiempo'],
      clinica: 'Distensión, gas y diarrea. En casos graves, heces con grasa, pérdida de peso y anemia por falta de B12.',
      criterios_dx: 'Cultivo del aspirado de yeyuno: 100 000 colonias por mL o más. En la práctica se usa la <strong>prueba de aliento</strong> con glucosa o lactulosa: hidrógeno 20 ppm o más sobre el basal en 90 minutos, o metano 10 ppm o más.',
      laboratorio: 'B12 baja con folato normal o alto. Prueba de aliento: 4 semanas sin antibióticos y 8 horas de ayuno o más.',
      imagen: 'Resonancia o tomografía del intestino delgado si no se conoce la causa: buscar estrechez, asa ciega o divertículos.',
      dx_diferencial: 'Intestino irritable, lactosa, enfermedad celiaca, insuficiencia del páncreas y ácidos biliares.',
      tx_medico: 'Corregir la causa: suspender el inhibidor de bomba si no hace falta, tratar el estreñimiento y operar la estrechez. Dieta baja en FODMAP por poco tiempo: no más de 6 semanas en su fase estricta.',
      tx_farmacologico: '<strong>Rifaximina 550 mg cada 8 horas por 14 días.</strong> Si no hay: ciprofloxacino o metronidazol por 10 a 14 días. Asa ciega: suele hacer falta un antibiótico que se absorba. Reponer B12. Los probióticos no se recomiendan de rutina.',
      criterios_uci: 'Confusión con acidosis en alguien con intestino corto: acidosis por D-láctico.',
      criterios_tips: 'Las guías no coinciden: Brasil e Israel piden la prueba de aliento antes de tratar; la británica no la recomienda y acepta un ensayo de antibiótico si la sospecha es alta. Sin causa que lo explique, duda del diagnóstico.',
      criterios_trasplante: 'Recae mucho: 13 % a los 3 meses y 44 % a los 9. Repetir la prueba antes de repetir el antibiótico.',
      pronostico: 'Bueno si se corrige la causa. Si no, vuelve.',
      algoritmo: ['¿Hay una causa que lo explique?', 'Descartar enfermedad celiaca y lactosa', 'Prueba de aliento donde exista', 'Rifaximina por 14 días', 'Corregir la causa y medir B12']
    },
    {
      nombre: 'Insuficiencia del páncreas exocrino',
      color: '#8a4a5e',
      definicion: 'Faltan enzimas para digerir, sobre todo la grasa.',
      fisiopatologia: 'El páncreas está destruido, su conducto está tapado, o las enzimas llegan a destiempo tras una cirugía.',
      epidemiologia: 'En la pancreatitis crónica: 10 a 30 % de las leves y 85 % de las graves. En el cáncer de páncreas, cerca de 72 %.',
      factores_riesgo: ['Alcohol y tabaco', 'Pancreatitis crónica o necrosante', 'Cáncer de páncreas', 'Cirugía de páncreas o de estómago', 'Diabetes', 'Fibrosis quística'],
      clinica: 'Heces con grasa y mal olor, gas y pérdida de peso. Quien come poca grasa puede no tener diarrea.',
      criterios_dx: 'Síntomas, carencias y elastasa baja, juntos. Con cáncer de la cabeza del páncreas, pancreatitis avanzada o cirugía, se puede tratar sin prueba.',
      laboratorio: 'Elastasa fecal: menos de 200 µg/g es baja; menos de 100, grave. Falla en los casos leves, y sale baja sin motivo si las heces son líquidas. Medir vitaminas A, D, E y K, magnesio y albúmina.',
      imagen: 'Tomografía de páncreas en toda elastasa baja sin causa conocida: puede ser un cáncer.',
      dx_diferencial: 'Enfermedad celiaca, sobrecrecimiento, intestino irritable y <em>Giardia</em>.',
      tx_medico: 'Dejar alcohol y tabaco. No restringir la grasa sin necesidad: empeora la desnutrición. Dietista.',
      tx_farmacologico: 'Enzimas pancreáticas con cada comida: al menos 40 000 a 50 000 unidades de lipasa en las principales y la mitad en las colaciones. Qué hacer si no bastan está en <strong>Pancreatitis aguda y crónica</strong>.',
      criterios_uci: 'No suele serlo. La ictericia sin dolor o la diabetes nueva con pérdida de peso piden tomografía pronto.',
      criterios_tips: 'De 5 a 6 % de quienes cumplen criterios de intestino irritable con diarrea tienen elastasa baja. Algunos son falsos positivos: repetir en heces formadas.',
      criterios_trasplante: 'Peso, vitaminas y densitometría: la osteoporosis y las fracturas son frecuentes.',
      pronostico: 'Con enzimas mejoran el peso y las heces. Manda la enfermedad del páncreas.',
      algoritmo: ['Grasa en heces y factor de riesgo', 'Elastasa en heces formadas', 'Tomografía de páncreas', 'Enzimas con las comidas', 'Vitaminas y hueso']
    },
    {
      nombre: 'Intestino corto',
      color: '#5a4a7a',
      figura: 'intestino-corto-tipos',
      definicion: 'Quedan menos de 200 cm de intestino delgado y no alcanza para agua o nutrientes.',
      fisiopatologia: 'Primero hay semanas de pérdidas enormes. Después, 1 a 2 años de adaptación. El íleon se adapta mejor que el yeyuno, y el colon recupera agua y energía.',
      epidemiologia: 'Raro. Causas: isquemia mesentérica, Crohn, radiación y cirugías repetidas.',
      factores_riesgo: ['Yeyunostomía terminal', 'Sin colon', 'Sin válvula ileocecal', 'Intestino restante enfermo'],
      clinica: 'Diarrea o estoma de alto gasto, sed, calambres y pérdida de peso.',
      criterios_dx: 'Menos de 200 cm desde el ángulo de Treitz. <strong>Tipo 1:</strong> termina en estoma. <strong>Tipo 2:</strong> yeyuno unido al colon. <strong>Tipo 3:</strong> válvula y colon completos. Casi todos necesitan apoyo por vena con menos de 90, 60 y 30 cm.',
      laboratorio: 'Estable, cada 3 meses: biometría, electrolitos, riñón, hígado, albúmina, vitamina D y sodio en orina. Cada 6 meses: B12, folato, hierro y gases. Magnesio con frecuencia.',
      imagen: 'Tomografía o resonancia para medir el intestino si la nota de la cirugía no lo dice.',
      dx_diferencial: 'Estoma de alto gasto por infección, obstrucción parcial, sobrecrecimiento o abandono de la loperamida.',
      tx_medico: 'Suero oral a sorbos, <strong>no agua sola ni jugos</strong>: arrastran sodio y aumentan el gasto. Beber entre comidas. Meta: orinar más de 1000 mL al día. Con colon: poca grasa y pocos oxalatos.',
      tx_farmacologico: 'Loperamida en dosis altas, hasta 32 mg al día, con vigilancia del QT. Inhibidor de bomba solo al inicio. Enzimas pancreáticas con las comidas. Colestiramina solo si hay colon. Octreótida, poco tiempo. Teduglutida en centro experto si sigue dependiendo de la vena.',
      tx_intervencionista: 'Reconectar el colon cuando se pueda: es lo que más cambia el pronóstico. Trasplante intestinal solo en casos extremos.',
      criterios_uci: 'Estoma de más de 2 litros al día, daño renal, o fiebre con catéter central: es sepsis hasta demostrar lo contrario.',
      criterios_tips: 'Teduglutida: no darla con cáncer activo ni con cáncer digestivo en los últimos 5 años. Colonoscopia antes, al año y cada 3 a 5 años.',
      criterios_trasplante: 'Complicaciones a vigilar: infección y trombosis del catéter, daño del hígado (15 a 40 % con nutrición por vena), cálculos biliares, cálculos de oxalato y osteoporosis.',
      pronostico: 'Quien sigue dependiendo de la vena a los 2 años, casi siempre seguirá: 94 %.',
      algoritmo: ['Escribir los centímetros y la anatomía', 'Reponer agua, sodio y magnesio', 'Loperamida y suero oral', 'Nutrición por vena si no alcanza', 'Reconectar el colon y valorar teduglutida']
    },
    {
      nombre: 'Enfermedad de Whipple',
      color: '#6a5a3a',
      definicion: 'Infección crónica y rara por <em>Tropheryma whipplei</em>. Afecta articulaciones, intestino, corazón y cerebro.',
      fisiopatologia: 'La bacteria llena los macrófagos de la mucosa y tapa la absorción.',
      epidemiologia: 'Muy rara. Se piensa en ella después de descartar lo común.',
      factores_riesgo: ['Hombre de edad media', 'Artritis tratada con inmunosupresores o anti-TNF'],
      clinica: 'Dolor articular que va y viene por años, y después diarrea, dolor abdominal y pérdida de peso. Puede haber piel oscura, ganglios y daño neurológico.',
      criterios_dx: 'Biopsia de duodeno con macrófagos llenos de material PAS positivo, y PCR de la bacteria.',
      laboratorio: 'Biopsia con tinción de PAS y PCR en tejido. Suele haber anemia, albúmina baja y proteína C reactiva alta. Con síntomas neurológicos: también líquido cefalorraquídeo.',
      imagen: 'Endoscopia con biopsias de duodeno. Resonancia de cráneo si hay síntomas neurológicos.',
      dx_diferencial: 'Artritis reumatoide sin anticuerpos, sarcoidosis, enfermedad celiaca, tuberculosis, linfoma y <em>Mycobacterium avium</em> en VIH.',
      tx_medico: 'Con infectología. Reponer las carencias. No subir la inmunosupresión.',
      tx_farmacologico: 'Ceftriaxona 2 g al día por vena por 14 días. Después, trimetoprima con sulfametoxazol 160/800 mg cada 12 horas por un año. No hay guía: es la pauta de los casos publicados.',
      criterios_uci: 'Alteración de la conciencia o endocarditis.',
      criterios_tips: 'Artritis «seronegativa» que empeora con un anti-TNF y luego da diarrea: piensa en Whipple.',
      criterios_trasplante: 'Seguimiento por años: puede recaer. Los macrófagos teñidos con PAS pueden quedar mucho tiempo sin que haya enfermedad activa.',
      pronostico: 'Mortal sin antibiótico. El daño neurológico puede quedar.',
      algoritmo: ['Artralgias, diarrea y pérdida de peso', 'Descartar lo común', 'Biopsia de duodeno con PAS y PCR', 'Ceftriaxona 14 días', 'Trimetoprima con sulfametoxazol un año']
    },
    {
      nombre: 'Tumores que causan diarrea',
      color: '#5a3a4a',
      definicion: 'Raros, pero muy peligrosos por la pérdida de agua y potasio. Los principales: VIPoma, carcinoide, gastrinoma y adenoma velloso gigante del recto.',
      fisiopatologia: 'El tumor libera hormonas que hacen secretar al intestino. El adenoma velloso del recto secreta por sí mismo (síndrome de McKittrick-Wheelock).',
      epidemiologia: 'VIPoma: cerca de 1 caso por cada 10 millones de personas al año. De 60 a 80 % ya tiene metástasis al diagnóstico.',
      factores_riesgo: ['Neoplasia endocrina múltiple tipo 1', 'Tumor neuroendocrino previo', 'Adenoma del recto de más de 5 cm'],
      clinica: 'VIPoma: diarrea acuosa de más de un litro que sigue en ayuno, con debilidad. Adenoma velloso: moco abundante por el recto durante meses y daño renal que se repite.',
      criterios_dx: 'Buscar tumores hormonales <strong>solo</strong> después de excluir lo común. VIPoma: brecha osmolar menor de 50, VIP elevado y tumor en la imagen.',
      laboratorio: 'Potasio y bicarbonato. En McKittrick-Wheelock: sodio bajo en 91 %, potasio bajo en 90 % y creatinina alta en 91 %. VIP y gastrina según el cuadro.',
      imagen: 'Tomografía de abdomen y PET con galio-68. Para el recto, <strong>un tacto rectal</strong> y colonoscopia: 68 % está a menos de 10 cm del ano.',
      dx_diferencial: 'Laxantes a escondidas, ácidos biliares, colitis microscópica y crisis celiaca.',
      tx_medico: 'Reponer agua, potasio y bicarbonato antes de cualquier procedimiento.',
      tx_farmacologico: 'VIPoma: octreótida, que suele frenar la diarrea en un día o dos. En el adenoma velloso, los antiinflamatorios redujeron el gasto en pocos casos, pero pueden empeorar el riñón: no son rutina.',
      tx_intervencionista: 'Quitar el tumor cuando se pueda. El adenoma velloso se cura al extirparlo.',
      criterios_uci: 'Potasio menor de 2,5 mmol/L, cambios en el electrocardiograma o daño renal agudo.',
      criterios_tips: 'Daño renal agudo con potasio bajo que se repite y «diarrea de moco»: haz tacto rectal.',
      criterios_trasplante: 'Tumor neuroendocrino: oncología. Remitir a Neoplasia endocrina múltiple.',
      pronostico: 'El adenoma velloso es curable. El VIPoma depende de las metástasis.',
      algoritmo: ['Diarrea de más de un litro que sigue en ayuno', 'Corregir potasio y agua', 'Tacto rectal y colonoscopia', 'Brecha osmolar menor de 50: VIP e imagen', 'Octreótida y cirugía']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital la diarrea crónica se vigila por lo que se pierde: agua, sodio, potasio, magnesio y peso. En la consulta, por la causa.',
    parametros: [
      'Peso diario y balance de líquidos si hay más de un litro al día',
      'Potasio, magnesio, calcio, fósforo y creatinina',
      'Fósforo a diario al empezar a alimentar a una persona muy desnutrida',
      'Enfermedad celiaca: anticuerpos a los 4 a 6, 12 y 24 meses',
      'Colitis microscópica: evacuaciones por semana, no biopsias',
      'Colestiramina prolongada: vitaminas A, D, E y K y triglicéridos',
      'Intestino corto: orina de 24 horas y sodio urinario'
    ],
    criterios_uci_general: 'Deshidratación con daño renal, potasio o magnesio muy bajos, acidosis, estoma de más de 2 litros al día, o fiebre con catéter central.',
    criterios_tips_general: 'Antes de repetir estudios, revisar tres cosas: la lista de fármacos, si comía gluten cuando se hizo la prueba, y si se tomaron biopsias del colon.',
    criterios_trasplante_general: 'Gastroenterología: enfermedad celiaca que no mejora al año, atrofia sin anticuerpos, colitis microscópica que recae, intestino corto o diarrea de más de un litro.',
    prevencion: 'No quitar el gluten por cuenta propia. No dejar omeprazol, antiinflamatorios ni magnesio sin motivo. Vacuna de neumococo cuando el bazo no funciona. Dejar escritos los centímetros de intestino en toda resección.'
  }
};

export const compCites = {
  'Diarrea crónica: el primer estudio': { definicion: [1, 13], epidemiologia: [12], criterios_dx: [1], laboratorio: [1, 11], imagen: [1], dx_diferencial: [1], tx_medico: [1, 13], tx_farmacologico: [13], pronostico: [1], algoritmo: [1, 12] },
  'Diarrea acuosa: ¿osmótica o secretora?': { factores_riesgo: [1, 12], clinica: [12, 16], criterios_dx: [16, 17], laboratorio: [16, 17], tx_farmacologico: [4, 5, 13], algoritmo: [17] },
  'Malabsorción y carencias': { epidemiologia: [3], clinica: [3, 12], criterios_dx: [1, 2], laboratorio: [1, 3], imagen: [1], tx_medico: [3], tx_farmacologico: [3], pronostico: [3] },
  'Diarrea por fármacos': { epidemiologia: [1], factores_riesgo: [1], clinica: [14], criterios_dx: [14, 19], laboratorio: [1, 3], tx_farmacologico: [19], criterios_tips: [4] },
  'Enfermedad celiaca: el diagnóstico': { epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_medico: [2, 3], tx_farmacologico: [3], criterios_tips: [2], criterios_trasplante: [2], pronostico: [3], algoritmo: [2] },
  'Celiaca con pruebas que no cuadran': { definicion: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [3], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [2] },
  'Celiaca: dieta y seguimiento': { epidemiologia: [3], criterios_dx: [3], laboratorio: [3], imagen: [3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3], pronostico: [3], algoritmo: [3] },
  'Celiaca que no mejora': { definicion: [3], epidemiologia: [3], criterios_dx: [3], laboratorio: [3], imagen: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_trasplante: [3], algoritmo: [3] },
  'Celiaca refractaria y linfoma': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], imagen: [3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], pronostico: [3], algoritmo: [3] },
  'Crisis celiaca': { definicion: [3], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], algoritmo: [3] },
  'Vellosidades planas sin anticuerpos': { epidemiologia: [2], factores_riesgo: [2, 14], clinica: [14], criterios_dx: [2, 14], laboratorio: [2], dx_diferencial: [2, 14], tx_medico: [14], tx_farmacologico: [14], criterios_trasplante: [2], pronostico: [14], algoritmo: [2] },
  'Colitis microscópica': { definicion: [4], epidemiologia: [4], factores_riesgo: [4], criterios_dx: [4], laboratorio: [4], imagen: [4], tx_farmacologico: [4], criterios_trasplante: [1, 4], pronostico: [4], algoritmo: [4] },
  'Diarrea por ácidos biliares': { fisiopatologia: [5], epidemiologia: [1, 5], factores_riesgo: [1, 5], criterios_dx: [1, 5], laboratorio: [1, 5], tx_medico: [5], tx_farmacologico: [1, 5], criterios_tips: [1, 11], pronostico: [1], algoritmo: [1, 5] },
  'Intolerancia a la lactosa': { definicion: [7, 9], epidemiologia: [9], criterios_dx: [7, 9], laboratorio: [7, 9], tx_medico: [7, 9], tx_farmacologico: [7], algoritmo: [7, 9] },
  'Sobrecrecimiento bacteriano': { factores_riesgo: [1, 6, 9], clinica: [6, 9], criterios_dx: [6, 9], laboratorio: [6, 9], tx_medico: [6], tx_farmacologico: [6, 10], criterios_tips: [1, 6, 10], criterios_trasplante: [6], algoritmo: [6, 10] },
  'Insuficiencia del páncreas exocrino': { epidemiologia: [12], factores_riesgo: [12], clinica: [12], criterios_dx: [12], laboratorio: [1, 12], imagen: [12], tx_farmacologico: [18], criterios_tips: [12], criterios_trasplante: [12] },
  'Intestino corto': { definicion: [8], fisiopatologia: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [8], criterios_uci: [8], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8], algoritmo: [8] },
  'Enfermedad de Whipple': { definicion: [15], clinica: [15], criterios_dx: [15], laboratorio: [15], tx_farmacologico: [15], criterios_trasplante: [15], algoritmo: [15] },
  'Tumores que causan diarrea': { fisiopatologia: [16, 17], epidemiologia: [16], factores_riesgo: [16, 17], clinica: [16, 17], criterios_dx: [1, 16], laboratorio: [16, 17], imagen: [16, 17], tx_farmacologico: [16, 17], tx_intervencionista: [16, 17], algoritmo: [16, 17] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Vesículas con mucha comezón en codos, rodillas y glúteos', p: 'Dermatitis herpetiforme', desc: 'Es enfermedad celiaca en la piel. Pedir anticuerpos aunque no haya diarrea.' },
  { s: 'Anemia por falta de hierro que no responde a pastillas', p: 'Enfermedad celiaca', desc: 'Transglutaminasa IgA e IgA total.' },
  { s: 'Mujer mayor de 60 años con diarrea acuosa y colon normal', p: 'Colitis microscópica', desc: 'Biopsias del lado derecho y del izquierdo.' },
  { s: 'Diarrea con urgencia desde que le quitaron la vesícula', p: 'Ácidos biliares', desc: 'C4 o SeHCAT, y colestiramina.' },
  { s: 'Hipertensión tratada con olmesartán y 15 kg menos', p: 'Daño del intestino por olmesartán', desc: 'Suspenderlo y no volver a darlo.' },
  { s: 'Potasio bajo, creatinina alta y moco por el recto', p: 'Adenoma velloso gigante', desc: 'Tacto rectal hoy mismo.' }
];

export const escalaRefs = {
  'Enfermedad celiaca: cómo leer las pruebas (calculadora disponible)': [2],
  'Celiaca que no mejora (calculadora disponible)': [3],
  'Diarrea por ácidos biliares (calculadora disponible)': [1, 5],
  'Prueba de aliento (calculadora disponible)': [6, 7, 9],
  'Brecha osmolar de las heces (calculadora disponible)': [17],
  'Intestino corto: tipo y pronóstico (calculadora disponible)': [8]
};
export const escalaCalc = {
  'Enfermedad celiaca: cómo leer las pruebas (calculadora disponible)': 'dcmCeliacaPruebas',
  'Celiaca que no mejora (calculadora disponible)': 'dcmCeliacaNoMejora',
  'Diarrea por ácidos biliares (calculadora disponible)': 'dcmAcidosBiliares',
  'Prueba de aliento (calculadora disponible)': 'dcmAliento',
  'Brecha osmolar de las heces (calculadora disponible)': 'dcmBrecha',
  'Intestino corto: tipo y pronóstico (calculadora disponible)': 'dcmIntestinoCorto'
};

export const compGroups = [
  { title: 'Los primeros pasos', items: ['Diarrea crónica: el primer estudio', 'Diarrea acuosa: ¿osmótica o secretora?', 'Malabsorción y carencias', 'Diarrea por fármacos'] },
  { title: 'Enfermedad celiaca', items: ['Enfermedad celiaca: el diagnóstico', 'Celiaca con pruebas que no cuadran', 'Celiaca: dieta y seguimiento', 'Celiaca que no mejora', 'Celiaca refractaria y linfoma', 'Crisis celiaca', 'Vellosidades planas sin anticuerpos'] },
  { title: 'Las que se confunden con intestino irritable', items: ['Colitis microscópica', 'Diarrea por ácidos biliares', 'Intolerancia a la lactosa', 'Sobrecrecimiento bacteriano'] },
  { title: 'Páncreas, cirugía y causas raras', items: ['Insuficiencia del páncreas exocrino', 'Intestino corto', 'Enfermedad de Whipple', 'Tumores que causan diarrea'] }
];

export const complicacionesIntro = 'Diecinueve fichas en cuatro grupos: los primeros pasos, la enfermedad celiaca, las causas que se confunden con intestino irritable, y el páncreas, la cirugía y las causas raras.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Empieza por el aspecto de las heces, la alarma y los fármacos. La prueba de enfermedad celiaca va en todos, y solo vale si la persona come gluten. Un colon de aspecto normal no descarta nada si no hay biopsias.';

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
  root: { title: 'Diarrea de más de 4 semanas', color: '#4a6a3a', target: 'definicion' },
  branches: [
    { title: 'Acuosa', sub: 'Sin sangre ni grasa', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Colon normal', sub: 'Biopsias de ambos lados', color: '#2e5a5a', target: 'complicaciones' },
      { title: 'Sin vesícula o íleon', sub: 'Ácidos biliares', color: '#7a6a1e', target: 'clasificacion' },
      { title: 'Con leche', sub: 'Lactosa', color: '#4a6a7a', target: 'complicaciones' }
    ] },
    { title: 'Con grasa', sub: 'Malabsorción', color: '#7a5a2e', target: 'complicaciones', leaves: [
      { title: 'Celiaca', sub: 'Anticuerpos y biopsia', color: '#4a6a3a', target: 'clasificacion' },
      { title: 'Páncreas', sub: 'Elastasa y tomografía', color: '#8a4a5e', target: 'complicaciones' }
    ] },
    { title: 'Con sangre', sub: 'Inflamación o infección', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Colonoscopia', sub: 'Con íleon y biopsias', color: '#8c2e3a', target: 'diagnostico' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 12], laboratorio: [1, 6, 11], no_invasivos: [1, 4, 5, 6, 7], imagen: [1, 2, 4] };
export const clasificacionCite = [1, 12];
export const seguimientoCite = [3, 4, 8];
export const figurasDefinicion = ['heces-pistas'];
export const figurasClasificacion = ['celiaca-vellosidades'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a4a7a';
const banda = (y, color, titulo, causas1, causas2, prueba) => `
  <rect x="6" y="${y}" width="468" height="92" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="9" height="92" rx="4" fill="${color}"/>
  <text x="28" y="${y + 24}" font-size="16" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="28" y="${y + 45}" font-size="13.5" fill="var(--ink)">${causas1}</text>
  <text x="28" y="${y + 63}" font-size="13.5" fill="var(--ink)">${causas2}</text>
  <text x="28" y="${y + 82}" font-size="13" fill="var(--ink-dim)">${prueba}</text>`;

// Vellosidades: alto de cada dedo y profundidad de la cripta, desde la línea de la mucosa.
const mucosa = (x, alto, cripta, color) => {
  let d = '';
  for (let i = 0; i < 4; i++) {
    const a = x + i * 30;
    d += `M${a} 150 V${150 - alto} Q${a + 9} ${150 - alto - 14} ${a + 18} ${150 - alto} V150 `;
    if (i < 3) d += `M${a + 18} 150 V${150 + cripta} Q${a + 24} ${150 + cripta + 8} ${a + 30} ${150 + cripta} V150 `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const puntos = (x, ys, color) => ys.map(([dx, y]) => `<circle cx="${x + dx}" cy="${y}" r="3.2" fill="${color}"/>`).join('');

// Intestino corto: trazo del intestino delgado que queda (azul) y del colon (ámbar).
const DELGADO = { 1: 'M30 60 H92 Q110 60 110 78 Q110 96 92 96 H48', 2: 'M30 60 H92 Q110 60 110 78 V100', 3: 'M30 60 H84 Q100 60 100 76 Q100 92 84 92 H46 V122' };
const tipo = (x, n, t1, t2, cm, colonD) => `<g transform="translate(${x} 0)">
  <text x="74" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Tipo ${n}</text>
  ${colonD ? `<path d="${colonD}" fill="none" stroke="${AMBAR}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>` : `<circle cx="42" cy="96" r="9" fill="none" stroke="${ROJO}" stroke-width="4"/>`}
  <path d="${DELGADO[n]}" fill="none" stroke="${AZUL}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="74" y="218" text-anchor="middle" font-size="13.5" fill="var(--ink)">${t1}</text>
  <text x="74" y="236" text-anchor="middle" font-size="13.5" fill="var(--ink)">${t2}</text>
  <text x="74" y="266" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">menos de ${cm} cm</text></g>`;

export const figuras = {
  'heces-pistas': {
    titulo: 'Lo que dicen las heces',
    fuente: 'Arasaradnam et al. BSG 2018; Brenner y Domínguez-Muñoz 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 312" role="img" aria-labelledby="hp-title hp-desc">
      <title id="hp-title">Causas de diarrea crónica según el aspecto de las heces</title>
      <desc id="hp-desc">Acuosa: ácidos biliares, colitis microscópica, lactosa, fármacos e intestino irritable; pedir celiaca, C4 y biopsias del colon. Con grasa: enfermedad celiaca, páncreas, sobrecrecimiento y Giardia; pedir celiaca, elastasa y biopsia de duodeno. Con sangre o pus: enfermedad inflamatoria, infección, isquemia y cáncer; pedir infección y colonoscopia.</desc>
      ${banda(4, AZUL, 'Acuosa', 'Ácidos biliares, colitis microscópica, lactosa,', 'fármacos, intestino irritable', 'Pide: celiaca, C4 y biopsias del colon')}
      ${banda(108, AMBAR, 'Con grasa', 'Enfermedad celiaca, páncreas,', 'sobrecrecimiento, Giardia', 'Pide: celiaca, elastasa y biopsia de duodeno')}
      ${banda(212, ROJO, 'Con sangre o pus', 'Colitis ulcerosa, Crohn, infección,', 'isquemia, cáncer de colon', 'Pide: estudio de infección y colonoscopia')}
    </svg>`
  },
  'celiaca-vellosidades': {
    titulo: 'La mucosa en la enfermedad celiaca',
    fuente: 'Al-Toma et al. ESsCD 2025, clasificación de Marsh (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="cv-title cv-desc">
      <title id="cv-title">Vellosidades normales, Marsh I a II y Marsh III</title>
      <desc id="cv-desc">Normal: vellosidades altas y criptas cortas. Marsh I tiene más linfocitos con vellosidades altas, y Marsh II agrega criptas crecidas. Marsh III: vellosidades cortas o planas con criptas profundas. Con anticuerpos positivos, Marsh II o III confirman la enfermedad.</desc>
      <text x="76" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Normal</text>
      <text x="236" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Marsh II</text>
      <text x="396" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Marsh III</text>
      <line x1="156" y1="10" x2="156" y2="226" stroke="var(--line)"/><line x1="316" y1="10" x2="316" y2="226" stroke="var(--line)"/>
      ${mucosa(22, 92, 14, VERDE)}
      ${mucosa(182, 84, 36, AMBAR)}
      ${mucosa(342, 14, 40, ROJO)}
      ${puntos(182, [[9, 80], [9, 108], [39, 92], [39, 124], [69, 82], [69, 112], [99, 96], [99, 128]], MORADO)}
      ${puntos(342, [[9, 143], [39, 143], [69, 143], [99, 143], [24, 176], [54, 176], [84, 176]], MORADO)}
      <text x="76" y="214" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Altas, cripta corta</text>
      <text x="236" y="214" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Cripta crecida</text>
      <text x="396" y="214" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Cortas o planas</text>
      <circle cx="16" cy="243" r="4" fill="${MORADO}"/>
      <text x="28" y="248" font-size="13.5" fill="var(--ink)">Linfocitos. En Marsh I es lo único que cambia.</text>
      <text x="10" y="276" font-size="14" font-weight="700" fill="var(--ink)">Anticuerpos positivos + Marsh II o III = confirmada</text>
    </svg>`
  },
  'intestino-corto-tipos': {
    titulo: 'Los tres tipos de intestino corto',
    fuente: 'Dabsch et al. Z Gastroenterol 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 316" role="img" aria-labelledby="ic-title ic-desc">
      <title id="ic-title">Tipos de intestino corto y longitud con la que casi todos dependen de nutrición por vena</title>
      <desc id="ic-desc">Tipo 1: el yeyuno termina en un estoma, menos de 90 centímetros. Tipo 2: el yeyuno se une al colon, menos de 60 centímetros. Tipo 3: conserva la válvula ileocecal y todo el colon, menos de 30 centímetros.</desc>
      <line x1="158" y1="10" x2="158" y2="276" stroke="var(--line)"/><line x1="322" y1="10" x2="322" y2="276" stroke="var(--line)"/>
      ${tipo(4, 1, 'Termina en', 'un estoma', 90, '')}
      ${tipo(166, 2, 'Yeyuno unido', 'al colon', 60, 'M110 106 H124 V178 Q124 190 110 190 H96')}
      ${tipo(328, 3, 'Válvula y', 'colon completos', 30, 'M42 158 V130 Q42 118 56 118 H112 Q126 118 126 132 V176 Q126 190 112 190 H92')}
      <text x="240" y="304" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Con esa longitud, casi todos necesitan nutrición por vena</text>
    </svg>`
  }
};
