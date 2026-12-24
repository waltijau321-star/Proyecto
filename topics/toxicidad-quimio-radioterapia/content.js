// topics/toxicidad-quimio-radioterapia/content.js - Efectos adversos de la quimioterapia y la radioterapia que el internista reconoce, previene o trata.
// La neutropenia febril está en `infecciones-neutropenico-trasplantado`; la lisis tumoral, en `urgencias-oncologicas`; el daño hepático, en `hepatotoxicidad-farmacos`.
// La toxicidad por bleomicina y las segundas neoplasias están en la ficha "Complicaciones del tratamiento" de `linfomas`.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo abierto: [1] [2] [3] [4] [5] [6] [7] [8] [9] [10] [11] [13] [15] [17] [18] [19] [20] [24] [25] [26].
//   SOLO EL RESUMEN: [12] ASCO neuropatía, [14] ONS/ASCO extravasación (derechos reservados), [16] MASCC dermatitis, [21] riesgo moderado, [22] riesgo bajo, [23] recursos limitados.
// Avisos sobre las fuentes:
//   - [5] es un consenso canadiense de 2007, con apoyo de la industria y basado en opinión. Es la única guía abierta de diarrea por quimioterapia que se encontró.
//   - [6] es de 2017. La reducción a la mitad en el metabolizador intermedio se toma del límite prudente que da para el puntaje 1,5.
//   - [26] es pediátrica: se usa para los primeros pasos y la temperatura, que no dependen de la edad. La dosis de dexrazoxano es la de adultos, de [13].
//   - [18] La cámara hiperbárica tiene ensayos a favor (HORTIS-IV) y en contra (HOT2) en el intestino.
//   - [9] y [8] no dan una sola dosis segura de antraciclina: 250 mg/m² marca dosis alta, no el inicio del riesgo.

export const meta = {
  id: 'toxicidad-quimio-radioterapia',
  titulo: 'Complicaciones de quimioterapia y radioterapia',
  accent: '#5a3d7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La quimioterapia daña a las células que se dividen rápido: las del tumor, y también las de la boca, el intestino y la médula ósea. La radioterapia daña solo lo que queda dentro de su campo. Por eso, la primera pregunta es <strong>qué recibió, cuánto, dónde y cuándo</strong>.</p>
<p style="margin:0 0 14px;">El tiempo ayuda a ordenar las causas. <strong>Horas o días:</strong> vómito y extravasación. <strong>Una o dos semanas:</strong> mucositis, diarrea y neutrófilos bajos. <strong>De uno a tres meses:</strong> neumonitis por radiación. <strong>Años:</strong> corazón, arterias, recto y vejiga.</p>
<p style="margin:0;">Fiebre en estos pacientes es neutropenia febril hasta demostrar lo contrario. Tiene su propio tema y va primero que todo lo de aquí.</p>`;
export const definicionCite = [5, 10, 15, 17];

export const bibliografia = [
  'Herrstedt J, Celio L, Hesketh PJ, Zhang L, Navari R, Chan A, et al. 2023 updated MASCC/ESMO consensus recommendations: prevention of nausea and vomiting following high-emetic-risk antineoplastic agents. Support Care Cancer. 2023;32(1):47. doi:10.1007/s00520-023-08221-4',
  'Ruhlmann CH, Jordan K, Jahn F, Maranzano E, Molassiotis A, Dennis K. 2023 updated MASCC/ESMO consensus recommendations: prevention of radiotherapy- and chemoradiotherapy-induced nausea and vomiting. Support Care Cancer. 2023;32(1):26. doi:10.1007/s00520-023-08226-z',
  'Jordan K, Chan A, Gralla RJ, Jahn F, Rapoport B, Ruhlmann CH, et al. Emetic risk classification and evaluation of the emetogenicity of antineoplastic agents: updated MASCC/ESMO consensus recommendation. Support Care Cancer. 2023;32(1):53. doi:10.1007/s00520-023-08220-5',
  'Elad S, Cheng KKF, Lalla RV, Yarom N, Hong C, Logan RM, et al. MASCC/ISOO clinical practice guidelines for the management of mucositis secondary to cancer therapy. Cancer. 2020;126(19):4423-4431. doi:10.1002/cncr.33100',
  'Maroun JA, Anthony LB, Blais N, Burkes R, Dowden SD, Dranitsaris G, et al. Prevention and management of chemotherapy-induced diarrhea in patients with colorectal cancer: a consensus statement by the Canadian Working Group on Chemotherapy-Induced Diarrhea. Curr Oncol. 2007;14(1):13-20. doi:10.3747/co.2007.96',
  'Amstutz U, Henricks LM, Offer SM, Barbarino J, Schellens JHM, Swen JJ, et al. Clinical Pharmacogenetics Implementation Consortium (CPIC) guideline for dihydropyrimidine dehydrogenase genotype and fluoropyrimidine dosing: 2017 update. Clin Pharmacol Ther. 2018;103(2):210-216. doi:10.1002/cpt.911',
  'Sikking C, Niggebrugge-Mentink KL, van der Sman ASE, Smit RHP, Bouman-Wammes EW, Beex-Oosterhuis MM, et al. Hydration methods for cisplatin containing chemotherapy: a systematic review. Oncologist. 2024;29(2):e173-e186. doi:10.1093/oncolo/oyad297',
  'Camilli M, Cipolla CM, Dent S, Minotti G, Cardinale DM. Anthracycline cardiotoxicity in adult cancer patients: JACC: CardioOncology state-of-the-art review. JACC CardioOncol. 2024;6(5):655-677. doi:10.1016/j.jaccao.2024.07.016',
  'Hajjar LA, Costa IBSDSD, Lopes MACQ, Hoff PMG, Diz MDPE, Fonseca SMR, et al. Brazilian Cardio-oncology Guideline - 2020. Arq Bras Cardiol. 2020;115(5):1006-1043. doi:10.36660/abc.20201006',
  'Mitchell JD, Cehic DA, Morgia M, Bergom C, Toohey J, Guerrero PA, et al. Cardiovascular manifestations from therapeutic radiation: a multidisciplinary expert consensus statement from the International Cardio-Oncology Society. JACC CardioOncol. 2021;3(3):360-380. doi:10.1016/j.jaccao.2021.06.003',
  'Burgess J, Ferdousi M, Gosal D, Boon C, Matsumoto K, Marshall A, et al. Chemotherapy-induced peripheral neuropathy: epidemiology, pathomechanisms and treatment. Oncol Ther. 2021;9(2):385-450. doi:10.1007/s40487-021-00168-y',
  'Loprinzi CL, Lacchetti C, Bleeker J, Cavaletti G, Chauhan C, Hertz DL, et al. Prevention and management of chemotherapy-induced peripheral neuropathy in survivors of adult cancers: ASCO guideline update. J Clin Oncol. 2020;38(28):3325-3348. doi:10.1200/JCO.20.01399',
  'Jordan K, Behlendorf T, Mueller F, Schmoll HJ. Anthracycline extravasation injuries: management with dexrazoxane. Ther Clin Risk Manag. 2009;5(2):361-366. doi:10.2147/tcrm.s3694',
  'Thomas T, Clark C, Backler C, Bohlke K, Centofanti D, Jotwani AC, et al. ONS/ASCO guideline on the management of antineoplastic extravasation. Clin J Oncol Nurs. 2025;29(5):384-399. doi:10.1188/25.CJON.384-399',
  'Arroyo-Hernández M, Maldonado F, Lozano-Ruiz F, Muñoz-Montaño W, Nuñez-Baez M, Arrieta O. Radiation-induced lung injury: current evidence. BMC Pulm Med. 2021;21(1):9. doi:10.1186/s12890-020-01376-4',
  'Behroozian T, Bonomo P, Patel P, Kanee L, Finkelstein S, van den Hurk C, et al. Multinational Association of Supportive Care in Cancer (MASCC) clinical practice guidelines for the prevention and management of acute radiation dermatitis: international Delphi consensus-based recommendations. Lancet Oncol. 2023;24(4):e172-e185. doi:10.1016/S1470-2045(23)00067-0',
  'Dahiya DS, Kichloo A, Tuma F, Albosta M, Wani F. Radiation proctitis and management strategies. Clin Endosc. 2022;55(1):22-32. doi:10.5946/ce.2020.288',
  'Dejonckheere CS, Käsmann L, Schmeel LC, Walter S, Anzböck T, Dreyer S, et al. Hyperbaric oxygen therapy for chronic radiotherapy-related adverse effects: a clinically focused review. CA Cancer J Clin. 2026;76(1):e70058. doi:10.3322/caac.70058',
  'Gu JH, Samarneh M. Urotoxicity of cyclophosphamide: a comparison across neoplastic, autoimmune, and transplant indications. Cureus. 2024;16(12):e75180. doi:10.7759/cureus.75180',
  'Brahmer JR, Abu-Sbeih H, Ascierto PA, Brufsky J, Cappelli LC, Cortazar FB, et al. Society for Immunotherapy of Cancer (SITC) clinical practice guideline on immune checkpoint inhibitor-related adverse events. J Immunother Cancer. 2021;9(6):e002435. doi:10.1136/jitc-2021-002435',
  'Scotté F, Schwartzberg L, Iihara H, Aapro M, Gralla R, Hesketh PJ, et al. 2023 updated MASCC/ESMO consensus recommendations: prevention of nausea and vomiting following moderately emetic risk antineoplastic agents. Support Care Cancer. 2023;32(1):45. doi:10.1007/s00520-023-08222-3',
  'Olver I, Clark-Snow R, Ruhlmann CH, Garcia-Del-Barrio MA, Schwartzberg L, Rapoport BL, et al. 2023 updated MASCC/ESMO consensus recommendations: controlling nausea and vomiting with chemotherapy of low or minimal emetic potential. Support Care Cancer. 2023;32(1):37. doi:10.1007/s00520-023-08223-2',
  'Bosnjak SM, Zilic A, Radhakrishnan V, Ostwal V, Aapro M, Iihara H, et al. MASCC antiemetic consensus recommendations: resource-limited settings. Support Care Cancer. 2025;33(3):181. doi:10.1007/s00520-025-09211-4',
  'Rapoport BL, Herrstedt J, Snow RC, Radhakrishnan V, Saito M, Navari RM, et al. 2023 updated MASCC/ESMO consensus recommendations: prevention of nausea and vomiting following multiple-day chemotherapy, high-dose chemotherapy, and breakthrough nausea and vomiting. Support Care Cancer. 2023;32(1):36. doi:10.1007/s00520-023-08224-1',
  'Behroozian T, Goldshtein D, Ryan Wolf J, van den Hurk C, Finkelstein S, Lam H, et al. MASCC clinical practice guidelines for the prevention and management of acute radiation dermatitis: part 1) systematic review. EClinicalMedicine. 2023;58:101886. doi:10.1016/j.eclinm.2023.101886',
  'Sosnowska-Sienkiewicz P, Lohynowicz A, Januszkiewicz-Lewandowska D. Clinical guidelines for the management of cytostatic extravasation in children. Contemp Oncol (Pozn). 2026;30(2):103-109. doi:10.5114/wo.2026.163773'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuatro preguntas para todos',
      tituloB: 'Señales de que no puede esperar',
      compensada: 'Qué fármacos recibió y en qué fecha. Qué dosis suma, sobre todo de antraciclinas. Qué parte del cuerpo se radió. Qué recibe además: inmunoterapia, corticoides o anticoagulantes.',
      descompensada: 'Fiebre. Siete o más evacuaciones al día sobre lo habitual, o no poder beber. Boca que no permite comer. Falta de aire nueva. Dolor o ardor en la vena durante la infusión. Sangrado rectal o en la orina con mareo.'
    },
    laboratorio: [
      { prueba: 'Biometría con diferencial', utilidad: 'En todo paciente con quimioterapia que se siente mal. Neutropenia con diarrea o mucositis obliga a hospitalizar con facilidad.' },
      { prueba: 'Creatinina, potasio y magnesio', utilidad: 'Antes y después de cisplatino, y en toda diarrea o vómito intensos.' },
      { prueba: 'Troponina y péptido natriurético', utilidad: 'Antes de antraciclinas y durante el tratamiento. Suben antes de que caiga la fracción de expulsión.' },
      { prueba: 'Genotipo de DPYD', utilidad: 'Antes de fluorouracilo o capecitabina, si está disponible.' },
      { prueba: 'Estudio de heces', utilidad: 'En diarrea que persiste: buscar <i>Clostridioides difficile</i> y otras bacterias.' }
    ],
    no_invasivos: [
      { metodo: 'Riesgo de vómito (calculadora disponible)', interpretacion: 'Lo marca el fármaco de mayor riesgo del esquema, no la suma.', cutoff: 'Alto >90 %, moderado 30 a 90 %, bajo 10 a 30 %, mínimo <10 %' },
      { metodo: 'Dosis acumulada de antraciclina (calculadora disponible)', interpretacion: 'Se convierte cada fármaco a su equivalente en doxorrubicina.', cutoff: 'Dosis alta: 250 mg/m² o más' },
      { metodo: 'Gravedad de la diarrea (calculadora disponible)', interpretacion: 'Se cuentan las evacuaciones por encima de lo habitual.', cutoff: 'Grado 3: 7 o más, o incontinencia' },
      { metodo: 'Dosis de dexrazoxano (calculadora disponible)', interpretacion: 'Para extravasación de antraciclina.', cutoff: 'Primeras 6 horas' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma con deformación longitudinal', hallazgos: 'Una caída relativa mayor de 15 % avisa del daño antes de que baje la fracción de expulsión.' },
      { modalidad: 'Tomografía de tórax', hallazgos: 'Neumonitis por radiación: vidrio despulido que respeta los límites del campo radiado.' },
      { modalidad: 'Rectosigmoidoscopia', hallazgos: 'Proctitis crónica: mucosa pálida, telangiectasias y sangrado fácil.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas ordenan el tema. <strong>¿Es agudo o tardío?</strong> Lo agudo suele curar al terminar el tratamiento; lo tardío aparece meses o años después y tiende a quedarse. <strong>¿Está dentro del campo radiado?</strong> Si la lesión no respeta ese campo, hay que buscar otra causa.',
    escalas: [
      { nombre: 'Riesgo de vómito (calculadora disponible)', componentes: 'Fármaco · dosis · sitio de radioterapia', formula: 'Alto: cisplatino, antraciclina con ciclofosfamida, dacarbazina, carmustina, ciclofosfamida ≥1500 mg/m². Moderado: carboplatino, oxaliplatino, irinotecán, antraciclina sola.', interpretacion: 'Porcentaje que vomita en 24 horas sin prevención.' },
      { nombre: 'Diarrea por quimioterapia (calculadora disponible)', componentes: 'Evacuaciones sobre lo habitual · repercusión', formula: 'Grado 1: menos de 4. Grado 2: de 4 a 6. Grado 3: 7 o más, incontinencia u hospital. Grado 4: amenaza la vida.', interpretacion: 'Grados 3 y 4: hospital.' },
      { nombre: 'Dosis acumulada de antraciclina (calculadora disponible)', componentes: 'Dosis de cada fármaco · factor', formula: 'Doxorrubicina × 1 + daunorrubicina × 0,833 + epirrubicina × 0,67 + idarrubicina × 5.', interpretacion: 'Desde 250 mg/m² es dosis alta. El riesgo existe con cualquier dosis.' },
      { nombre: 'Puntaje de actividad de DPYD (calculadora disponible)', componentes: 'Dos variantes del gen', formula: '2: normal. 1 a 1,5: intermedio. 0 a 0,5: pobre.', interpretacion: 'Intermedio: iniciar con dosis menor. Pobre: evitar fluorouracilo y capecitabina.' },
      { nombre: 'Daño cardiaco por el tratamiento, ESC 2022', componentes: 'Fracción de expulsión · deformación · marcadores', formula: 'Leve: 50 % o más, con caída de la deformación >15 % o marcadores altos. Moderado: baja a 40 a 49 %. Grave: menor de 40 %.', interpretacion: 'Con síntomas, lo define la insuficiencia cardiaca.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Náusea y vómito', color: '#6b5a2e',
      figura: 'vomito',
      definicion: 'Agudo: primeras 24 horas. Tardío: de 24 a 120 horas. Se previene antes de la infusión; tratarlo después funciona peor.',
      epidemiologia: 'Con riesgo alto vomita más de 90 % si no hay prevención. Las mujeres y los más jóvenes tienen más riesgo.',
      clinica: 'Preguntar por separado por náusea y por vómito. La náusea tardía, en casa, es la que menos se reporta.',
      criterios_dx: 'Riesgo alto: cisplatino, antraciclina con ciclofosfamida, dacarbazina, carmustina o ciclofosfamida ≥1500 mg/m². Moderado: carboplatino, oxaliplatino, irinotecán o antraciclina sola. En radioterapia, alto: cuerpo entero; moderado: abdomen superior y cráneo con columna.',
      tx_farmacologico: 'Riesgo alto: cuatro fármacos antes de la infusión: antagonista 5-HT3 (ondansetrón), antagonista NK1 (aprepitant), dexametasona y olanzapina 10 mg. Días 2 a 4: olanzapina, y dexametasona si no fue antraciclina con ciclofosfamida. Moderado: 5-HT3 y dexametasona solo el día 1; añadir NK1 con carboplatino de área 5 o más, o con oxaliplatino en mujeres menores de 50 años. Bajo: un solo fármaco. Mínimo: ninguno.',
      dx_diferencial: 'Si vomita a pesar de una buena prevención: obstrucción intestinal, calcio alto, sodio bajo, metástasis cerebral, opioides o gastroparesia.',
      tx_medico: 'Sin antagonista NK1 disponible: 5-HT3, dexametasona y olanzapina. Es la alternativa que propone MASCC para riesgo alto. Olanzapina 5 mg si da mucho sueño o en personas mayores; no se sabe si protege igual.',
      tx_intervencionista: 'Radioterapia de abdomen superior: 5-HT3 preventivo, con o sin dexametasona. Radioterapia con cisplatino semanal: 5-HT3, dexametasona y NK1.',
      pronostico: 'Si aparece vómito a pesar de todo: olanzapina una vez al día por 3 días, si no la recibía. En el ciclo siguiente se usa el esquema del nivel superior.',
      algoritmo: ['Fármaco de mayor riesgo del esquema', 'Prevención completa antes de la infusión', 'Dar por escrito los días 2 a 4', '¿Vomita? Buscar otra causa', 'Rescate con un fármaco de otra clase', 'Subir de nivel en el ciclo siguiente']
    },
    {
      nombre: 'Mucositis oral', color: '#8c4a3a',
      definicion: 'La mucosa de la boca se inflama y se ulcera. Duele, impide comer y abre la puerta a infecciones de la sangre.',
      epidemiologia: 'Más frecuente con radioterapia de cabeza y cuello, con dosis altas antes de un trasplante y con fluorouracilo en bolo.',
      clinica: 'Ardor, enrojecimiento y úlceras, a menudo 1 a 2 semanas después de la quimioterapia. Preguntar si puede tragar líquidos.',
      criterios_dx: 'Es clínico: úlceras en una persona que recibió quimioterapia o radioterapia en la boca. Placas blancas que se desprenden, vesículas agrupadas o fiebre piden buscar infección.',
      dx_diferencial: 'Candidosis, herpes simple y úlceras por otros fármacos. Pueden coexistir: tomar muestra si hay duda.',
      tx_medico: 'Revisión dental antes de empezar. Cepillo suave y enjuagues con agua, sal o bicarbonato: no curan, pero limpian y alivian. No usar clorhexidina para prevenirla en radioterapia de cabeza y cuello.',
      tx_farmacologico: 'Enjuague de bencidamina para prevenirla en radioterapia de cabeza y cuello, sobre todo con menos de 50 Gy. Enjuague de morfina al 0,2 % para el dolor si recibe radioterapia con quimioterapia. Si no basta, opioide por vía general.',
      tx_intervencionista: 'Hielo en la boca durante 30 minutos con el fluorouracilo en bolo, y con melfalán en dosis altas. Láser de baja intensidad, donde exista, en trasplante y en radioterapia de cabeza y cuello.',
      criterios_uci: 'Ingresar si no puede beber, si hay fiebre o neutropenia, o si el dolor necesita opioide intravenoso.',
      criterios_tips: 'El sucralfato no sirve para prevenir ni para tratar su dolor.',
      algoritmo: ['Revisión dental antes del tratamiento', 'Higiene suave cada día', 'Hielo si recibe fluorouracilo en bolo o melfalán', '¿Placas o vesículas? Buscar infección', 'Dolor: enjuague y opioide', 'Asegurar agua y calorías']
    },
    {
      nombre: 'Diarrea por quimioterapia', color: '#6b4a2e',
      definicion: 'Daño del intestino por fluorouracilo, capecitabina o irinotecán. Puede matar por deshidratación y sepsis.',
      epidemiologia: 'Hasta 82 % tiene diarrea con fluorouracilo en bolo e irinotecán, y hasta un tercio es grave. En algunos ensayos murió 3,5 %.',
      clinica: 'Contar evacuaciones sobre lo habitual, no el total. Buscar fiebre, sangre, dolor, mareo y orina escasa.',
      criterios_dx: 'Grado 1: menos de 4 evacuaciones sobre lo habitual. Grado 2: de 4 a 6. Grado 3: 7 o más, incontinencia o necesidad de hospital. Grado 4: choque o amenaza a la vida.',
      laboratorio: 'Biometría para ver neutrófilos, electrolitos y creatinina. Si persiste, heces: <i>Clostridioides difficile</i>, <i>Salmonella</i>, <i>Shigella</i> y parásitos.',
      dx_diferencial: 'Colitis por inmunoterapia, que necesita corticoide; <i>C. difficile</i>; enterocolitis del neutropénico, con dolor y fiebre; y obstrucción con diarrea por rebosamiento.',
      tx_medico: 'Suspender la quimioterapia mientras dure. Líquidos con sales. Evitar lácteos, grasa, alcohol y cafeína. Bajar la dosis del siguiente ciclo si fue grado 3 o 4.',
      tx_farmacologico: 'Loperamida 4 mg y después 2 mg con cada evacuación, máximo 16 mg al día. Con irinotecán: 2 mg cada 2 horas, hasta 24 mg al día. Suspenderla 12 horas después de la última evacuación líquida. Si no cede en 24 horas, o si es grado 3 o 4: octreótida 100 a 150 µg bajo la piel cada 8 horas, y se puede subir a 500 µg.',
      criterios_uci: 'Hospital: grado 3 o 4, grado 2 que no cede en 24 horas, fiebre, neutropenia, deshidratación o vómito. Líquidos intravenosos y antibiótico.',
      criterios_tips: 'No dar loperamida con fiebre, sangre, vientre distendido o sospecha de <i>C. difficile</i> hasta revisar a la persona.',
      pronostico: 'Las recomendaciones vienen de un consenso de expertos de 2007, no de ensayos grandes. Diarrea muy grave en el primer ciclo de fluorouracilo obliga a pensar en deficiencia de DPD.',
      algoritmo: ['Contar evacuaciones sobre lo habitual', '¿Fiebre, sangre, vómito o neutropenia? Hospital', 'Sin alarma: loperamida y líquidos', 'Revisar a las 24 horas', 'No cede: octreótida y hospital', 'Bajar la dosis del siguiente ciclo']
    },
    {
      nombre: 'Fluorouracilo, capecitabina y DPD', color: '#8c2e3a',
      definicion: 'La enzima DPD elimina el fluorouracilo. Si falta, una dosis normal se vuelve una sobredosis.',
      fisiopatologia: 'El gen DPYD tiene variantes que reducen o anulan la enzima. Capecitabina y tegafur se convierten en fluorouracilo y tienen el mismo problema.',
      epidemiologia: 'Entre quienes tuvieron toxicidad grave por fluorouracilo, de 39 a 61 % tenía baja actividad de la enzima.',
      clinica: 'Diarrea intensa, mucositis y neutropenia juntas, temprano y en el primer ciclo.',
      criterios_dx: 'Genotipo con puntaje de actividad. 2: normal. 1 a 1,5: intermedio. 0 a 0,5: pobre. Un genotipo normal no descarta por completo la deficiencia: solo busca las variantes conocidas.',
      laboratorio: 'Genotipo de DPYD antes de la primera dosis. Con puntaje de 0,5, además, medir la actividad de la enzima.',
      tx_farmacologico: 'Normal: dosis habitual. Puntaje 1: iniciar con la mitad. Puntaje 1,5: iniciar con 50 a 75 %. Subir después de dos ciclos si se tolera. Puntaje 0,5 o 0: evitar fluorouracilo, capecitabina y tegafur.',
      tx_medico: 'Toxicidad grave y temprana: suspender el fármaco, hospitalizar y pedir la prueba. Preguntar a oncología y a un centro de toxicología por el antídoto, la uridina, que debe darse muy pronto.',
      criterios_tips: 'No repetir la misma dosis en el segundo ciclo «para ver si la tolera».',
      pronostico: 'Con la mitad de la dosis, los portadores tuvieron una toxicidad grave parecida a la de quienes no tienen la variante.',
      algoritmo: ['¿Va a recibir fluorouracilo o capecitabina?', 'Pedir genotipo DPYD', 'Puntaje 1 a 1,5: dosis inicial menor', 'Puntaje menor de 1: otro fármaco', 'Toxicidad temprana y grave: suspender y estudiar']
    },
    {
      nombre: 'Cisplatino y riñón', color: '#2e5a6b',
      definicion: 'El cisplatino daña el túbulo del riñón. También hace perder magnesio y potasio por la orina.',
      epidemiologia: 'Afecta a 20 a 30 %, incluso después de una sola dosis.',
      clinica: 'Suele no dar síntomas. Calambres, debilidad o arritmia hacen pensar en magnesio bajo.',
      criterios_dx: 'Creatinina que sube en los días que siguen a la infusión, sin otra causa. Comparar siempre con la del ciclo anterior.',
      laboratorio: 'Creatinina y magnesio antes de cada ciclo y después de él. El magnesio bajo es frecuente. Medir también el potasio.',
      dx_diferencial: 'Vómito y deshidratación, obstrucción por el tumor, contraste, antiinflamatorios y lisis tumoral.',
      tx_medico: 'Suspender antiinflamatorios y otros tóxicos del riñón. Controlar el vómito, porque la deshidratación suma daño. Si el filtrado baja, hablar con oncología sobre carboplatino u otro esquema.',
      tx_farmacologico: 'Hidratación corta y de poco volumen con solución salina, más magnesio. Las series cortas causaron menos daño que las largas en los seis estudios comparados. El manitol ayudó en cuatro de siete. No se conoce la mejor dosis de magnesio.',
      criterios_tips: 'No dar furosemida de rutina: no se ha demostrado que supere al manitol.',
      pronostico: 'La hidratación por la boca, en personas que pueden beber, no causó más daño en tres estudios pequeños. Oído y nervios también se dañan con cisplatino.',
      algoritmo: ['Creatinina y magnesio basales', 'Quitar tóxicos del riñón', 'Hidratación corta con magnesio', 'Prevención completa del vómito', 'Repetir creatinina y magnesio', 'Si suben: ajustar o cambiar de fármaco']
    },
    {
      nombre: 'Corazón: antraciclinas', color: '#8c2e3a',
      figura: 'corazon',
      definicion: 'Doxorrubicina, epirrubicina, daunorrubicina e idarrubicina dañan el músculo del corazón. El daño se suma dosis a dosis.',
      epidemiologia: 'En 2625 pacientes seguidos 5 años, 9 % tuvo disfunción; casi todos en el primer año y sin síntomas. Con doxorrubicina, la insuficiencia cardiaca llega a 5 % con 400 mg/m² y a cerca de 50 % por encima de 700.',
      factores_riesgo: ['Dosis acumulada de 250 mg/m² o más', 'Cardiopatía previa o fracción de expulsión baja', 'Radioterapia en el tórax', 'Hipertensión, diabetes, tabaco u obesidad', 'Infusión rápida', 'Trastuzumab u otro fármaco contra HER2'],
      clinica: 'Al inicio, nada. Después, cansancio, falta de aire y edema. Preguntar por antraciclinas a toda persona con insuficiencia cardiaca sin causa clara.',
      criterios_dx: 'Leve: fracción de expulsión de 50 % o más, con caída de la deformación mayor de 15 % o marcadores altos. Moderado: baja a 40 a 49 %. Grave: menor de 40 %, o insuficiencia cardiaca con síntomas.',
      laboratorio: 'Troponina y péptido natriurético antes de iniciar y durante el tratamiento.',
      imagen: 'Ecocardiograma con deformación longitudinal antes de iniciar, durante, y cada 3 meses en el primer año si el riesgo es alto o hay cambios.',
      dx_diferencial: 'Isquemia, miocarditis por inmunoterapia, sepsis, anemia y taquiarritmia.',
      tx_medico: 'Controlar presión, glucosa y lípidos; ejercicio y dejar de fumar. Un cambio aislado en la deformación o en los marcadores no obliga a suspender la quimioterapia: se comenta con cardiología.',
      tx_farmacologico: 'Fracción de expulsión menor de 50 %: inhibidor de la enzima convertidora o antagonista de angiotensina, más betabloqueador, como en cualquier insuficiencia cardiaca. Prevención con dexrazoxano: en dosis altas planeadas, sobre todo en cáncer de mama metastásico o sarcoma.',
      criterios_tips: 'No esperar a los síntomas. Con fracción de 40 % o menos no se inicia antraciclina, salvo que no haya otra opción.',
      pronostico: 'Tratada en los primeros 2 meses, 64 % recuperó su función; tratada después de los 6 meses, casi nadie. Las estatinas dieron resultados opuestos en los ensayos.',
      algoritmo: ['Sumar la dosis acumulada', 'Ecocardiograma y marcadores basales', 'Tratar presión y otros riesgos', 'Repetir durante el tratamiento y al terminar', 'Fracción menor de 50 %: tratar ya', 'Decidir con oncología si se sigue']
    },
    {
      nombre: 'Corazón y arterias tras radioterapia', color: '#7a3d4a',
      definicion: 'Años después de radiar el tórax o el cuello aparecen lesiones en coronarias, válvulas, pericardio, músculo y carótidas.',
      epidemiologia: 'En cáncer de mama, el riesgo coronario sube 7 % por cada gray al corazón. Tras radiar cabeza y cuello, 12 % tuvo un infarto cerebral en 15 años. No hay una dosis segura conocida.',
      factores_riesgo: ['30 Gy o más en mediastino', 'Dosis menor, si además recibió antraciclina', 'Radioterapia antes de los 50 años', 'Fracciones mayores de 2 Gy', 'Más años desde el tratamiento', 'Hipertensión, diabetes, tabaco o cardiopatía'],
      clinica: 'Angina o falta de aire en una persona joven con linfoma o cáncer de mama tratados. Soplo nuevo. Diferencia de presión entre los brazos.',
      criterios_dx: 'Enfermedad en un sitio que estuvo dentro del campo radiado, años después. El antecedente es la clave: el paciente puede no mencionarlo.',
      laboratorio: 'Lípidos y glucosa. El péptido natriurético cada 5 años puede ser útil para detectar daño del corazón.',
      imagen: 'Ecocardiograma dentro de los primeros 5 años y después cada 5 años, por válvulas y pericardio. Con riesgo alto, desde los 6 a 12 meses. Prueba de coronarias, según el riesgo, con el mismo intervalo.',
      tx_medico: 'Presión en ambos brazos una vez al año si se radió la subclavia. Tratar todos los factores de riesgo con más empeño que en la población general.',
      criterios_tips: 'No atribuir a la edad una angina en alguien radiado de joven.',
      pronostico: 'El intervalo de 5 años viene de estudios retrospectivos; no hay ensayos que lo prueben.',
      algoritmo: ['¿Se radió tórax o cuello?', 'Fecha, dosis y edad al recibirla', 'Tratar presión, lípidos y tabaco', 'Ecocardiograma antes de los 5 años', 'Síntomas: estudiar sin esperar el tamizaje']
    },
    {
      nombre: 'Neuropatía por quimioterapia', color: '#3d5a73',
      definicion: 'Daño de los nervios por platinos, taxanos, vincristina, bortezomib o talidomida.',
      clinica: 'Hormigueo y adormecimiento en guante y calcetín. <strong>Oxaliplatino:</strong> el frío lo dispara en los primeros días, en manos y garganta. <strong>Vincristina:</strong> pie caído, estreñimiento o íleo.',
      epidemiologia: 'Con oxaliplatino, 71 % siente dolor u hormigueo con el frío. A los 25 meses, 84 % aún tenía algún síntoma.',
      criterios_dx: 'Es clínico: síntomas simétricos, en los pies antes que en las manos, que coinciden con el fármaco. Preguntar por botones, llaves y caídas.',
      dx_diferencial: 'Diabetes, vitamina B12 baja, alcohol, hipotiroidismo y compresión medular. Debilidad asimétrica, nivel sensitivo o retención de orina no son neuropatía por quimioterapia.',
      tx_medico: 'Avisar a oncología pronto: puede retrasar, bajar o cambiar el fármaco. Con oxaliplatino, evitar bebidas y objetos fríos los primeros días. Cuidado de los pies y prevención de caídas.',
      tx_farmacologico: 'Duloxetina: es el único fármaco con evidencia para el dolor ya establecido, y su beneficio es limitado. Ningún fármaco la previene.',
      criterios_tips: 'No dar acetil-L-carnitina: la guía de ASCO la desaconseja.',
      pronostico: 'Puede empeorar durante meses después de suspender el fármaco. No significa que el cáncer avance.',
      algoritmo: ['Qué fármaco y cuántas dosis', 'Marcha, sensibilidad y reflejos', 'Descartar otras causas y compresión medular', 'Avisar a oncología', 'Dolor: duloxetina', 'Prevenir caídas']
    },
    {
      nombre: 'Extravasación', color: '#8c2e3a',
      figura: 'extravasacion',
      definicion: 'El fármaco sale de la vena al tejido. Si es vesicante, puede causar necrosis en días o semanas.',
      clinica: 'Ardor, dolor, hinchazón o enrojecimiento durante la infusión, o falta de retorno de sangre. Al inicio puede verse poco daño.',
      criterios_dx: 'Se trata por sospecha. Vesicantes: antraciclinas, vincristina y otros alcaloides de la vinca, mitomicina, paclitaxel y cisplatino.',
      laboratorio: 'Creatinina antes del dexrazoxano: con depuración menor de 40 mL/min se da la mitad. Biometría después, porque baja los leucocitos.',
      tx_medico: 'Parar la infusión. No retirar la aguja todavía: aspirar de 1 a 5 mL sin presionar ni lavar la vía. Marcar el borde, tomar foto y elevar el brazo de 24 a 48 horas. Llamar a oncología y a farmacia.',
      tx_farmacologico: 'Antraciclina: dexrazoxano intravenoso en el otro brazo, dentro de las primeras 6 horas. Días 1 y 2: 1000 mg/m², máximo 2000 mg. Día 3: 500 mg/m², máximo 1000 mg. Quitar el frío 15 minutos antes. Vincristina y otros alcaloides de la vinca: calor seco e hialuronidasa local, no frío.',
      tx_intervencionista: 'Cirugía plástica temprana si hay ampollas, necrosis o dolor que no cede. Si ocurrió por un catéter central, especialista el mismo día: el fármaco puede llegar al mediastino.',
      dx_diferencial: 'Flebitis y reacción alérgica local: siguen el trayecto de la vena y hay retorno de sangre.',
      criterios_tips: 'No combinar dexrazoxano con dimetilsulfóxido: en ratones empeoró las heridas. No poner frío en la extravasación de vincristina.',
      pronostico: 'Con dexrazoxano, 53 de 54 personas evitaron la cirugía. Los demás antídotos tienen evidencia más débil.',
      algoritmo: ['Parar la infusión', 'Aspirar por la misma aguja', 'Marcar, foto y elevar', '¿Antraciclina? Dexrazoxano antes de 6 horas', 'Avisar a cirugía si hay daño', 'Revisar cada día la primera semana']
    },
    {
      nombre: 'Neumonitis por radiación', color: '#3d5a8c',
      definicion: 'Inflamación del pulmón radiado. Puede sanar o dejar fibrosis después de 6 meses.',
      epidemiologia: 'Aparece de 4 a 12 semanas después de la radioterapia. La frecuencia va de 5 a 58 %, según cómo se defina.',
      clinica: 'Falta de aire y tos seca; a veces, fiebre baja y dolor en el pecho. Hay casos sin síntomas, solo en la imagen.',
      criterios_dx: 'Tres datos juntos: radioterapia de tórax en los meses previos, opacidades dentro del campo radiado y otra causa descartada.',
      imagen: 'Tomografía: vidrio despulido o consolidación con bordes que siguen el campo, no los lóbulos.',
      dx_diferencial: 'Neumonía, embolia pulmonar, progresión del tumor, insuficiencia cardiaca y neumonitis por inmunoterapia, que no respeta el campo.',
      tx_medico: 'Sin síntomas: vigilar. Con síntomas: oxígeno si lo necesita, y descartar infección antes o al mismo tiempo que se inicia el corticoide.',
      tx_farmacologico: 'Con síntomas (grado 2 o más): prednisona 1 a 2 mg/kg al día y bajar en 3 a 12 semanas. Grados 3 y 4: metilprednisolona intravenosa, 2 a 4 mg/kg al día, y bajar en 6 semanas. Prevenir <i>Pneumocystis</i> con dosis altas o factores de riesgo.',
      criterios_uci: 'Hospital si necesita oxígeno. Terapia intensiva si hay fatiga o el oxígeno sube rápido.',
      criterios_tips: 'El corticoide no ayuda en la fibrosis ya formada.',
      pronostico: 'Algunos fármacos nuevos pueden reactivar la inflamación en el pulmón radiado, horas o años después.',
      algoritmo: ['¿Radioterapia de tórax en los últimos meses?', 'Tomografía: ¿sigue el campo?', 'Descartar infección y embolia', 'Con síntomas: prednisona', 'Bajar despacio y vigilar recaída']
    },
    {
      nombre: 'Dermatitis por radiación', color: '#a0522d',
      definicion: 'Reacción de la piel dentro del campo radiado, durante el tratamiento o poco después.',
      epidemiologia: 'Afecta hasta a 95 % de las personas con radioterapia externa. Es más intensa en mama, y en cabeza y cuello.',
      clinica: 'Primero, piel roja y seca. Después, puede descamar húmeda, sobre todo en pliegues. Los bordes son rectos.',
      criterios_dx: 'Es clínico: la lesión tiene la forma del campo. Pus, dolor que aumenta o fiebre hacen pensar en infección.',
      dx_diferencial: 'Celulitis, alergia al adhesivo, candidosis de pliegues y recurrencia del tumor en la piel.',
      tx_medico: 'Lavar la piel es seguro, y el desodorante no la empeora. Apósito de silicón en la descamación.',
      tx_farmacologico: 'Prevención: mometasona o betametasona en crema desde el inicio. El consenso de MASCC también acepta aceite de oliva y películas protectoras; en mama, láser de baja intensidad.',
      criterios_tips: 'No suspender la radioterapia sin hablar con el radioterapeuta: las pausas pueden restar eficacia.',
      pronostico: 'La mayoría sana en pocas semanas. Un fármaco nuevo puede inflamar de nuevo la piel radiada.',
      algoritmo: ['¿Tiene la forma del campo?', 'Corticoide tópico desde el inicio', 'Lavado suave y diario', 'Descamación húmeda: apósito de silicón', 'Pus o fiebre: tratar infección']
    },
    {
      nombre: 'Recto e intestino radiados', color: '#7a4a2e',
      definicion: 'Aguda: en los primeros 3 meses, solo la mucosa. Crónica: por lo general de 9 a 14 meses después, y hasta 30 años; daña los vasos y deja fibrosis.',
      clinica: 'Aguda: diarrea, urgencia y pujo. Crónica: sangre roja al evacuar, urgencia, estreñimiento o fístula.',
      criterios_dx: 'Radioterapia de pelvis más mucosa pálida con telangiectasias en la endoscopia. Todo sangrado rectal necesita descartar cáncer.',
      dx_diferencial: 'Cáncer colorrectal, recurrencia del tumor, enfermedad inflamatoria intestinal, infección y hemorroides. Si el sangrado es crónico, pedir biometría y ferritina.',
      tx_medico: 'Aguda: hidratación y loperamida; suele ceder sola. Crónica con sangrado leve: evitar el estreñimiento y dar hierro.',
      tx_farmacologico: 'Crónica con sangrado: enemas de sucralfato. La mesalazina y el metronidazol no se recomiendan, por falta de estudios adecuados.',
      tx_intervencionista: 'Coagulación con argón: controla el sangrado en 79 a 100 %, con unas dos sesiones. Formalina aplicada en el recto: otra opción. Cámara hiperbárica en casos resistentes.',
      criterios_tips: 'No tomar biopsia en la fase aguda: puede sangrar o abrir una fístula. En la crónica, solo si se sospecha cáncer.',
      pronostico: 'La cámara hiperbárica ayudó en un ensayo de proctitis resistente (1 de cada 3 tratados) y no ayudó en otro de disfunción intestinal crónica.',
      algoritmo: ['¿Radioterapia de pelvis? Fecha', 'Endoscopia si sangra', 'Descartar cáncer', 'Hierro y evitar estreñimiento', 'Sucralfato en enema', 'Argón si persiste']
    },
    {
      nombre: 'Vejiga: cistitis hemorrágica', color: '#a03d4a',
      definicion: 'Sangrado de la vejiga por ciclofosfamida o ifosfamida, en días, o por radioterapia de pelvis, años después.',
      fisiopatologia: 'Ambos fármacos producen acroleína, que se concentra en la orina y quema la vejiga. La radiación cierra los vasos de la pared.',
      clinica: 'Sangre en la orina, ardor y urgencia. Coágulos, vejiga llena o no poder orinar son una urgencia.',
      criterios_dx: 'Hematuria en quien recibió estos fármacos o radioterapia de pelvis, sin infección que la explique. Si dura o aparece años después, cistoscopia: puede ser cáncer.',
      dx_diferencial: 'Infección, cáncer de vejiga, piedras, plaquetas bajas y virus BK después de un trasplante. Pedir urocultivo, biometría, creatinina y coagulación.',
      tx_medico: 'Prevención: beber mucho y orinar seguido. Si hay sangrado: suspender el fármaco, hidratar y corregir plaquetas.',
      tx_farmacologico: 'Mesna con ifosfamida, siempre. Con ciclofosfamida, su beneficio es menos claro: se usa con dosis altas, según el protocolo.',
      tx_intervencionista: 'Coágulos: sonda de tres vías, lavado y urología el mismo día. Cistitis crónica por radiación: cámara hiperbárica, con alivio sostenido por 5 años en un ensayo.',
      criterios_tips: 'El mesna previene. No trata una hemorragia ya presente.',
      pronostico: 'La ciclofosfamida aumenta el riesgo de cáncer de vejiga a largo plazo: hematuria sin explicación pide cistoscopia.',
      algoritmo: ['¿Ciclofosfamida, ifosfamida o radioterapia?', 'Urocultivo y biometría', '¿Coágulos o retención? Lavado y urología', 'Hidratar y suspender el fármaco', 'Persistente o tardía: cistoscopia']
    },
    {
      nombre: 'Cuando recibe inmunoterapia', color: '#2e6b5a',
      definicion: 'Pembrolizumab, nivolumab e ipilimumab no son quimioterapia. Dañan porque sueltan el freno de la inmunidad, y se tratan con corticoide.',
      epidemiologia: 'La diarrea o colitis suele aparecer entre 5 y 10 semanas; la miocarditis, con una mediana de 34 días. Hay casos meses después de suspenderla.',
      clinica: 'Cualquier órgano: diarrea, exantema, tos, hepatitis, cansancio extremo o debilidad. Párpados caídos con debilidad y dolor en el pecho pueden venir juntos: miastenia, miositis y miocarditis.',
      criterios_dx: 'Síntoma nuevo en quien recibe o recibió inmunoterapia, después de buscar infección y progresión del tumor.',
      laboratorio: 'Antes de iniciar: biometría, química con hígado, hormona estimulante de tiroides y tiroxina libre. Si hay sospecha de miocarditis: troponina y electrocardiograma ese mismo día.',
      dx_diferencial: 'La misma diarrea por quimioterapia se trata con loperamida, y por inmunoterapia, con corticoide. Preguntar siempre qué recibió.',
      tx_medico: 'Grado 1: vigilar de cerca. Grado 2: detener la inmunoterapia y avisar a oncología. Grado 3 o 4: hospital. Una falla de tiroides con reemplazo no obliga a suspenderla.',
      tx_farmacologico: 'Hepatitis, como ejemplo: grado 2, prednisona 0,5 a 1 mg/kg al día; grados 3 y 4, metilprednisolona 1 a 2 mg/kg al día; bajar en 4 a 6 semanas. En miocarditis, corticoide en dosis altas en las primeras 24 horas.',
      criterios_uci: 'Miocarditis, crisis suprarrenal, debilidad respiratoria o colitis con perforación.',
      criterios_tips: 'No usar infliximab en la hepatitis por inmunoterapia: puede dañar el hígado.',
      pronostico: 'Cansancio, náusea, debilidad y cefalea hacen pensar en hipofisitis, y necesita hidrocortisona. Si falta también hormona tiroidea, la hidrocortisona va primero. El detalle del hígado está en el tema de hepatotoxicidad.',
      algoritmo: ['¿Recibe o recibió inmunoterapia?', 'Descartar infección y progresión', 'Graduar', 'Grado 2 o más: detener y corticoide', 'Dolor en el pecho o debilidad: troponina hoy', 'Avisar a oncología']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Cada tratamiento tiene un calendario previsible. Anotar la fecha del último ciclo permite anticipar lo que viene.',
    parametros: [
      'Temperatura y neutrófilos en todo ingreso con quimioterapia reciente',
      'Evacuaciones, líquidos que entran y salen, y peso cada día',
      'Creatinina, potasio y magnesio después de cisplatino',
      'Boca y sitio del catéter en cada visita',
      'Dosis acumulada de antraciclina escrita en la nota',
      'Fecha, sitio y dosis de la radioterapia'
    ],
    criterios_uci_general: 'Choque, insuficiencia respiratoria, miocarditis, arritmia o hemorragia que no cede.',
    criterios_tips_general: 'Quien sobrevive al cáncer cambia de médico y olvida detalles. Pedir el resumen del tratamiento: fármacos, dosis, sitio radiado y fechas.',
    criterios_trasplante_general: 'Oncología decide si se baja, retrasa o cambia el tratamiento. Avisar el mismo día de toda toxicidad grado 3 o 4.',
    prevencion: '<strong>Antes del primer ciclo:</strong> dientes, corazón, riñón y genotipo DPYD según el fármaco. <strong>Antiemético completo</strong> desde el día 1. <strong>Loperamida en casa</strong> con instrucciones si recibe irinotecán. <strong>Catéter seguro</strong> para los vesicantes. <strong>Un teléfono</strong> para llamar con fiebre, diarrea o falta de aire.'
  }
};

export const compCites = {
  'Náusea y vómito': { definicion: [1], epidemiologia: [1, 3], criterios_dx: [1, 2, 3], tx_farmacologico: [1, 21, 22], tx_medico: [1, 23], tx_intervencionista: [2], pronostico: [22, 24] },
  'Mucositis oral': { definicion: [4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4], criterios_dx: [4] },
  'Diarrea por quimioterapia': { definicion: [5], epidemiologia: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], criterios_uci: [5], pronostico: [5, 6] },
  'Fluorouracilo, capecitabina y DPD': { definicion: [6], fisiopatologia: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], pronostico: [6] },
  'Cisplatino y riñón': { definicion: [7], epidemiologia: [7], criterios_dx: [7], laboratorio: [7], tx_farmacologico: [7], criterios_tips: [7], pronostico: [7, 11] },
  'Corazón: antraciclinas': { definicion: [8], epidemiologia: [8, 9], factores_riesgo: [8, 9], criterios_dx: [8], laboratorio: [8, 9], imagen: [8, 9], tx_medico: [9], tx_farmacologico: [8, 9], criterios_tips: [9], pronostico: [8] },
  'Corazón y arterias tras radioterapia': { definicion: [10], epidemiologia: [10], factores_riesgo: [10], criterios_dx: [9, 10], laboratorio: [10], imagen: [10], tx_medico: [10], pronostico: [10] },
  'Neuropatía por quimioterapia': { definicion: [11], clinica: [11], epidemiologia: [11], criterios_dx: [11], tx_medico: [12], tx_farmacologico: [12], criterios_tips: [12], pronostico: [11] },
  'Extravasación': { definicion: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], tx_medico: [26], tx_farmacologico: [13, 26], tx_intervencionista: [14, 26], criterios_tips: [13, 26], pronostico: [13] },
  'Neumonitis por radiación': { definicion: [15], epidemiologia: [15], clinica: [15], criterios_dx: [15], imagen: [15], tx_farmacologico: [15], criterios_tips: [15], pronostico: [15] },
  'Dermatitis por radiación': { epidemiologia: [25], criterios_dx: [25], tx_medico: [16, 25], tx_farmacologico: [16] },
  'Recto e intestino radiados': { definicion: [17], criterios_dx: [17], tx_farmacologico: [17], tx_intervencionista: [17, 18], criterios_tips: [17], pronostico: [18] },
  'Vejiga: cistitis hemorrágica': { fisiopatologia: [19], criterios_dx: [19], tx_medico: [19], tx_farmacologico: [19], tx_intervencionista: [18], pronostico: [19] },
  'Cuando recibe inmunoterapia': { definicion: [20], epidemiologia: [20], clinica: [20], criterios_dx: [20], laboratorio: [20], tx_farmacologico: [20], criterios_tips: [20], pronostico: [20] }
};

export const estigmasTitulo = 'Frases que orientan la causa';
export const estigmas = [
  { s: '«Me arde donde está la aguja»', p: 'Extravasación', desc: 'Parar la infusión en ese momento. No esperar a ver la piel roja.' },
  { s: '«El agua fría me cierra la garganta»', p: 'Oxaliplatino', desc: 'Es efecto del fármaco sobre los nervios. Evitar el frío unos días.' },
  { s: '«Voy al baño diez veces»', p: 'Diarrea grado 3', desc: 'Si su costumbre es una vez al día: hospital, biometría y líquidos.' },
  { s: '«De joven me dieron cobalto en el pecho»', p: 'Riesgo coronario y valvular', desc: 'Una angina en esta persona es real aunque sea joven.' },
  { s: '«No puedo ni tragar saliva»', p: 'Mucositis grave', desc: 'Dolor, agua y calorías. Buscar <i>Candida</i> y herpes.' },
  { s: '«La tos empezó dos meses después de la radiación»', p: 'Neumonitis por radiación', desc: 'Tomografía. Descartar infección y embolia.' }
];

export const escalaRefs = {
  'Riesgo de vómito (calculadora disponible)': [1, 3],
  'Diarrea por quimioterapia (calculadora disponible)': [5],
  'Dosis acumulada de antraciclina (calculadora disponible)': [8],
  'Puntaje de actividad de DPYD (calculadora disponible)': [6],
  'Daño cardiaco por el tratamiento, ESC 2022': [8]
};
export const escalaCalc = {
  'Riesgo de vómito (calculadora disponible)': 'riesgoVomito',
  'Diarrea por quimioterapia (calculadora disponible)': 'diarreaQuimio',
  'Dosis acumulada de antraciclina (calculadora disponible)': 'antraciclinaAcumulada',
  'Puntaje de actividad de DPYD (calculadora disponible)': 'dosisDpyd'
};

export const compGroups = [
  { title: 'Boca, estómago e intestino', items: ['Náusea y vómito', 'Mucositis oral', 'Diarrea por quimioterapia', 'Fluorouracilo, capecitabina y DPD'] },
  { title: 'Riñón, corazón, nervios y piel', items: ['Cisplatino y riñón', 'Corazón: antraciclinas', 'Neuropatía por quimioterapia', 'Extravasación'] },
  { title: 'Daño por radioterapia', items: ['Neumonitis por radiación', 'Dermatitis por radiación', 'Recto e intestino radiados', 'Vejiga: cistitis hemorrágica', 'Corazón y arterias tras radioterapia'] },
  { title: 'No es quimioterapia', items: ['Cuando recibe inmunoterapia'] }
];

export const complicacionesIntro = 'Catorce fichas por órgano. La neutropenia febril, la lisis tumoral y el daño hepático tienen su propio tema. La toxicidad por bleomicina y las segundas neoplasias están en linfomas.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  fisiopatologia: 'Por qué ocurre',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué buscar',
  criterios_dx: 'Cómo se reconoce o a quién se aplica',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Dónde atenderlo',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Pronóstico y detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Casi todo se reconoce con cuatro datos: qué recibió, cuánto, dónde y cuándo. Los estudios sirven para medir la gravedad y descartar infección o avance del tumor.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Grados y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Toxicidad del tratamiento', color: '#5a3d7a', target: 'definicion' },
  branches: [
    { title: 'Horas a semanas', sub: 'Quimioterapia', color: '#8c4a3a', target: 'complicaciones', leaves: [
      { title: 'Vómito', sub: 'Prevenir antes de infundir', color: '#6b5a2e', target: 'clasificacion' },
      { title: 'Diarrea y boca', sub: 'Agua, dolor e infección', color: '#6b4a2e', target: 'complicaciones' },
      { title: 'Extravasación', sub: 'Seis horas', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Se suma por dosis', sub: 'Quimioterapia', color: '#2e5a6b', target: 'complicaciones', leaves: [
      { title: 'Corazón', sub: 'Antraciclinas', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Riñón', sub: 'Cisplatino', color: '#2e5a6b', target: 'complicaciones' },
      { title: 'Nervios', sub: 'Platinos, taxanos, vincristina', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Meses a años', sub: 'Radioterapia', color: '#7a4a2e', target: 'complicaciones', leaves: [
      { title: 'Pulmón', sub: 'De 4 a 12 semanas', color: '#3d5a8c', target: 'complicaciones' },
      { title: 'Recto y vejiga', sub: 'Sangrado tardío', color: '#a03d4a', target: 'complicaciones' },
      { title: 'Coronarias y válvulas', sub: 'Ecocardiograma periódico', color: '#7a3d4a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [5, 8, 15], laboratorio: [5, 6, 7, 8], no_invasivos: [3, 5, 8, 13], imagen: [8, 15, 17] };
export const clasificacionCite = [3, 5, 8, 15];
export const seguimientoCite = [5, 7, 8, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const FARM = ['5-HT3', 'Dexa', 'NK1', 'Olanz.'];
const filaV = (y, nivel, pct, on, color) => `
  <text x="8" y="${y + 20}" font-size="15" font-weight="700" fill="var(--ink)">${nivel}</text>
  <text x="8" y="${y + 38}" font-size="13" fill="var(--ink-dim)">${pct}</text>
  ${FARM.map((f, i) => on[i]
    ? `<rect x="${132 + i * 86}" y="${y + 4}" width="80" height="36" rx="6" fill="${on[i] === 2 ? 'none' : color}" stroke="${color}" stroke-width="2" ${on[i] === 2 ? 'stroke-dasharray="4 4"' : ''}/><text x="${172 + i * 86}" y="${y + 27}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${on[i] === 2 ? 'var(--ink)' : '#fff'}">${f}</text>`
    : `<rect x="${132 + i * 86}" y="${y + 4}" width="80" height="36" rx="6" fill="none" stroke="var(--line)"/>`).join('')}`;
const barra = (x, h, color, valor, pie1, pie2) => `
  <rect x="${x}" y="${190 - h}" width="84" height="${h}" rx="4" fill="${color}"/>
  <text x="${x + 42}" y="${182 - h}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${valor}</text>
  <text x="${x + 42}" y="210" text-anchor="middle" font-size="13.5" fill="var(--ink)">${pie1}</text>
  <text x="${x + 42}" y="228" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">${pie2}</text>`;

export const figuras = {
  'vomito': {
    titulo: 'Qué dar antes de la infusión, según el riesgo de vómito',
    fuente: 'MASCC/ESMO 2023, cuatro documentos de la serie (dibujo propio).',
    html: `<svg viewBox="0 0 480 256" role="img" aria-labelledby="vo-title vo-desc">
      <title id="vo-title">Prevención del vómito por nivel de riesgo</title>
      <desc id="vo-desc">Riesgo alto, más de 90 por ciento: antagonista 5-HT3, dexametasona, antagonista NK1 y olanzapina. Moderado, de 30 a 90 por ciento: 5-HT3 y dexametasona; NK1 en casos seleccionados. Bajo, de 10 a 30 por ciento: un solo fármaco. Mínimo, menos de 10 por ciento: ninguno.</desc>
      ${filaV(4, 'Alto', 'más de 90 %', [1, 1, 1, 1], ROJO)}
      ${filaV(56, 'Moderado', '30 a 90 %', [1, 1, 2, 0], AMBAR)}
      ${filaV(108, 'Bajo', '10 a 30 %', [2, 2, 0, 0], VERDE)}
      ${filaV(160, 'Mínimo', 'menos de 10 %', [0, 0, 0, 0], VERDE)}
      <text x="8" y="226" font-size="13.5" fill="var(--ink)">Punteado: NK1 con carboplatino de área 5 o más, u oxaliplatino</text>
      <text x="8" y="245" font-size="13.5" fill="var(--ink)">en menor de 50 años. En riesgo bajo, uno solo de los dos.</text>
    </svg>`
  },
  'corazon': {
    titulo: 'Tratar pronto recupera el corazón',
    fuente: 'Recuperación completa de la fracción de expulsión según cuándo se inició el tratamiento. En Camilli 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="co-title co-desc">
      <title id="co-title">Recuperación según el momento del tratamiento</title>
      <desc id="co-desc">Con tratamiento en los primeros 2 meses tras la quimioterapia se recupera 64 por ciento. Si se inicia a los 6 meses, ninguno se recupera por completo. A los 12 meses, tampoco.</desc>
      <line x1="30" y1="190" x2="450" y2="190" stroke="var(--line)" stroke-width="2"/>
      ${barra(60, 141, VERDE, '64 %', 'Antes de', '2 meses')}
      ${barra(198, 3, AMBAR, '0 %', 'A los', '6 meses')}
      ${barra(336, 3, ROJO, '0 %', 'A los', '12 meses')}
    </svg>`
  },
  'extravasacion': {
    titulo: 'Extravasación: los primeros minutos',
    fuente: 'Sosnowska-Sienkiewicz 2026 y Jordan 2009 (dibujo propio).',
    html: `<svg viewBox="0 0 480 322" role="img" aria-labelledby="ex-title ex-desc">
      <title id="ex-title">Pasos ante una extravasación</title>
      <desc id="ex-desc">Uno, parar la infusión sin retirar la aguja. Dos, aspirar por la misma aguja. Tres, marcar el borde, tomar foto y elevar el brazo. Cuatro, si es antraciclina, dexrazoxano en el otro brazo antes de 6 horas; si es un alcaloide de la vinca, calor. Cinco, revisar cada día y llamar a cirugía si hay ampollas o necrosis.</desc>
      ${caja(6, 56, '1. Parar la infusión', 'No retirar la aguja todavía', ROJO)}
      ${caja(70, 56, '2. Aspirar por la misma aguja', 'Sin presionar la zona', ROJO)}
      ${caja(134, 56, '3. Marcar el borde, foto y elevar', 'Llamar a oncología y a farmacia', AMBAR)}
      ${caja(198, 56, '4. ¿Antraciclina? Dexrazoxano', 'En el otro brazo, antes de 6 horas. Vinca: calor', AZUL)}
      ${caja(262, 56, '5. Revisar cada día', 'Ampollas, necrosis o mucho dolor: cirugía', VERDE)}
    </svg>`
  }
};
