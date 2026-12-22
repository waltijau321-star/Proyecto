// topics/esclerosis-sistemica/content.js - Esclerosis sistémica y fenómeno de Raynaud (módulo 112,
// Reumatología).
//
// Fuentes, leídas de punta a punta antes de escribir:
//   [1] Del Galdo 2025, recomendaciones EULAR de tratamiento de la esclerosis sistémica, "2023 update"
//       (12 páginas): tabla 1 (22 recomendaciones con nivel de evidencia y grado), figuras 1 a 4 (leídas
//       en la página renderizada: el resumen por dominio, el flujo del Raynaud y las úlceras, el de la
//       hipertensión arterial pulmonar y el de la enfermedad pulmonar intersticial) y el texto.
//   [2] Wigley y Flavahan 2016, revisión del fenómeno de Raynaud en el N Engl J Med (10 páginas):
//       diagnóstico, primario frente a secundario, capilaroscopia, figura 2 (las tres preguntas de
//       cribado, el diagnóstico diferencial y las medidas no farmacológicas), figura 3 (escalones de
//       tratamiento) y tabla 1 (dosis).
//   [3] van den Hoogen 2013, criterios de clasificación ACR/EULAR 2013 de la esclerosis sistémica,
//       leídos en PubMed Central (PMC3930146): tablas 1 y 2, con las definiciones de cada ítem.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [3] Tabla 1: engrosamiento de la piel de los dedos de ambas manos proximal a las MCF, 9 (criterio
//     suficiente); dedos tumefactos 2 o esclerodactilia distal a las MCF 4; úlceras digitales 2 o
//     cicatrices puntiformes 3; telangiectasias 2; capilares del lecho ungueal anormales 2; HAP o EPI 2;
//     Raynaud 3; anticuerpos (anticentrómero, anti-topoisomerasa I, anti-ARN polimerasa III) 3. "Patients
//     having a total score of 9 or more are being classified as having definite systemic sclerosis".
//   - [1] Tabla 1: "Dihydropyridine-type calcium antagonists, usually oral nifedipine, should be used as
//     first-line therapy for SSc-RP" (1a/A); "ACE inhibitors should be used immediately at diagnosis of
//     scleroderma renal crisis" (4/C); "The use of anticoagulants (warfarin) for the treatment of
//     SSc-PAH is not recommended" (2a/C).
//   - [1] Crisis renal: "the recommendation for the use of ACEi was not extended to a preventive
//     recommendation". La figura 1 rotula "No ACE inhibitors for prevention"; el texto dice que la guía
//     evitó una recomendación negativa. Aquí se escribe lo que dice el texto: el IECA es para el
//     tratamiento, y la guía no lo extiende a la prevención.
//   - [2] "if capillaroscopy reveals normal nailfold capillaries and if all tests for scleroderma-specific
//     antibodies are negative, then the chance that scleroderma will develop is less than 2%".
// Lo que NO se escribe por falta de fuente: los criterios y el tratamiento de la enfermedad mixta del
// tejido conectivo y de la conectivopatía indiferenciada (solo aparecen como diagnóstico diferencial
// del Raynaud y como controles de los criterios); la definición y el diagnóstico de la crisis renal
// esclerodérmica; el cribado de la hipertensión pulmonar (ecocardiograma, DLCO, NT-proBNP); la
// epidemiología. La EULAR no trae el tratamiento no farmacológico (tiene su propia guía, que no está en
// el repo). La hipertensión pulmonar y la enfermedad intersticial tienen sus propios temas, que van al
// diagnóstico y a la clasificación hemodinámica: aquí solo lo propio de la esclerosis sistémica.

export const meta = {
  id: 'esclerosis-sistemica',
  titulo: 'Esclerosis sistémica y fenómeno de Raynaud',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#5a5e7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>esclerosis sistémica</strong> es una conectivopatía rara que une rasgos autoinmunes con manifestaciones vasculares y termina en fibrosis de la piel, de los vasos y de los órganos internos. Tiene tres sellos: la <strong>vasculopatía</strong> de pequeño vaso, los <strong>autoanticuerpos</strong> y la <strong>fibrosis</strong>. Es la enfermedad reumática con más morbilidad y mortalidad, y su pronóstico lo decide la afectación visceral (pulmón, corazón, riñón, tubo digestivo) más que la piel. Los subtipos aceptados dependen de la extensión cutánea: limitada, difusa y sin afectación de la piel.</p>
<p style="margin:0;">El <strong>fenómeno de Raynaud</strong> es un vasoespasmo episódico de los dedos (y de los ortejos, la nariz y las orejas) ante el frío o la emoción, con al menos dos fases de color: palidez y cianosis. Afecta a 3 a 5% de la población. Es <strong>primario</strong> cuando no se encuentra ninguna enfermedad detrás, y <strong>secundario</strong> cuando la hay, sobre todo una conectivopatía: es la puerta de entrada de la esclerosis sistémica, y la capilaroscopia y los anticuerpos dicen quién la desarrollará.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 2 (conectivopatía rara, autoinmune, vascular y fibrosante), y 3 (los tres sellos).
export const definicionCite = [1, 3];
export const bibliografia = [
  'Del Galdo F, Lescoat A, Conaghan PG, Bertoldo E, Colic J, Santiago T, et al. EULAR recommendations for the treatment of systemic sclerosis: 2023 update. Ann Rheum Dis. 2025;84(1):29-40. doi:10.1136/ard-2024-226430',
  'Wigley FM, Flavahan NA. Raynaud\'s Phenomenon. N Engl J Med. 2016;375(6):556-65. doi:10.1056/NEJMra1507638',
  'van den Hoogen F, Khanna D, Fransen J, Johnson SR, Baron M, Tyndall A, et al. 2013 classification criteria for systemic sclerosis: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Arthritis Rheum. 2013;65(11):2737-47. doi:10.1002/art.38098'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pensar en estas enfermedades',
      tituloB: 'Qué decide el tratamiento',
      compensada: 'Raynaud: dedos inusualmente sensibles al frío que cambian de color, a blanco, a azul o a los dos. Esclerosis sistémica: un Raynaud que empieza cerca de los 40 años, con ataques intensos y frecuentes, dedos tumefactos, piel engrosada de los dedos, úlceras o cicatrices en la punta de los dedos, telangiectasias en las manos, los labios o la boca, disnea con crepitantes tipo velcro en las bases, reflujo o disfagia.',
      descompensada: 'Raynaud: si es primario o secundario (capilaroscopia y anticuerpos), y si hay daño isquémico del dedo. Esclerosis sistémica: el órgano afectado decide el fármaco, en dos continuos terapéuticos. Uno vascular, del Raynaud a las úlceras digitales y a la hipertensión arterial pulmonar, con los mismos grupos de vasodilatadores. Otro inmunosupresor y antifibrótico, de la piel al pulmón. Y la crisis renal, que pide un IECA de inmediato.'
    },
    laboratorio: [
      { prueba: 'Anticuerpo anticentrómero (o patrón centromérico en los ANA)', utilidad: 'Uno de los tres anticuerpos específicos de los criterios de 2013 (3 puntos, con los otros dos). Con un Raynaud, anuncia una conectivopatía.' },
      { prueba: 'Anti-topoisomerasa I (anti-Scl-70)', utilidad: 'Anticuerpo específico de la esclerosis sistémica. Los subtipos se definen por la extensión de la piel y se apoyan en los anticuerpos específicos.' },
      { prueba: 'Anti-ARN polimerasa III', utilidad: 'El tercer anticuerpo específico de los criterios. Ninguno suma más de 3 puntos aunque haya varios.' },
      { prueba: 'ANA en el Raynaud', utilidad: 'En el Raynaud primario pueden ser negativos o estar a título bajo (1:40 o menos por inmunofluorescencia indirecta). Ya no hace falta una VSG normal para llamarlo primario.' }
    ],
    no_invasivos: [
      { metodo: 'Capilaroscopia del lecho ungueal', interpretacion: 'Distingue el Raynaud primario (capilares normales) de la conectivopatía (asas agrandadas, pérdida de capilares, hemorragias). Basta un oftalmoscopio o un dermatoscopio para separar normal de anormal. Capilares anormales suman 2 puntos en los criterios.', cutoff: 'Capilares normales y anticuerpos específicos negativos: menos de 2% de riesgo de esclerosis sistémica a 4 años' },
      { metodo: 'Tres preguntas de cribado del Raynaud', interpretacion: '¿Sus dedos son inusualmente sensibles al frío? ¿Cambian de color con el frío? ¿Se ponen blancos, azules o las dos cosas?', cutoff: 'Positivo si responde que sí a las tres' },
      { metodo: 'Escala de Rodnan modificada (mRSS)', interpretacion: 'Mide el engrosamiento de la piel; es el objetivo principal de los ensayos de fibrosis cutánea.', cutoff: 'Los ensayos del tocilizumab exigieron más de 10 o más de 15; el del rituximab, 10 o más' }
    ],
    imagen: [
      { modalidad: 'Tomografía de alta resolución del tórax', hallazgos: 'Fibrosis pulmonar de predominio basal: define la enfermedad pulmonar intersticial de los criterios (2 puntos, igual que la HAP). También vale la radiografía o los crepitantes tipo velcro sin otra causa como la insuficiencia cardíaca.' },
      { modalidad: 'Cateterismo cardíaco derecho', hallazgos: 'Es la única forma de confirmar la hipertensión arterial pulmonar, según las definiciones vigentes. Los criterios de 2013 solo la puntúan si está probada así.' },
      { modalidad: 'Prueba de aliento', hallazgos: 'Confirma el sobrecrecimiento bacteriano del intestino delgado antes de los antibióticos rotatorios.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Es un Raynaud y es primario?</strong>: las tres preguntas, la capilaroscopia y los anticuerpos. <strong>¿Se clasifica como esclerosis sistémica?</strong>: los criterios ACR/EULAR 2013. <strong>¿Cómo trato el Raynaud y las úlceras?</strong>: el flujo de la EULAR y las dosis. <strong>¿Y el pulmón?</strong>: la enfermedad intersticial y la hipertensión arterial pulmonar. <strong>¿Qué tan firme es cada recomendación?</strong>: la tabla de grados de la EULAR.',
    escalas: [
      { nombre: 'Criterios de clasificación ACR/EULAR 2013 de la esclerosis sistémica (calculadora disponible)', componentes: 'Tablas 1 y 2 de van den Hoogen 2013.', formula: 'Criterio suficiente: engrosamiento de la piel de los dedos de ambas manos que se extiende proximal a las metacarpofalángicas (9). Si no: dedos tumefactos (2) o esclerodactilia distal a las MCF pero proximal a las IFP (4); úlceras en la punta de los dedos (2) o cicatrices puntiformes (3); telangiectasias (2); capilares anormales del lecho ungueal (2); HAP y/o enfermedad pulmonar intersticial (2 como máximo); Raynaud (3); anticuerpos específicos (anticentrómero, anti-topoisomerasa I o anti-ARN polimerasa III, 3 como máximo). En cada dominio cuenta solo el valor más alto.', interpretacion: 'Se clasifica con 9 puntos o más (máximo 19). No se aplican a quien tiene un engrosamiento de la piel que respeta los dedos ni a quien tiene otro cuadro que lo explica mejor (fibrosis sistémica nefrogénica, morfea generalizada, fascitis eosinofílica, escleredema diabético, escleromixedema, eritromelalgia, porfiria, liquen escleroso, injerto contra huésped, queiroartropatía diabética). Sensibilidad de 91% y especificidad de 92% en la validación. Son para estudios, no para diagnosticar: un Raynaud con anticuerpos y capilares anormales suma 8 y no se clasifica, aunque puede evolucionar.' },
      { nombre: 'Raynaud y úlceras digitales en la esclerosis sistémica (calculadora disponible)', componentes: 'Recomendaciones del Raynaud y de las úlceras digitales y figura 2 de la EULAR 2023.', formula: 'Raynaud: antagonista del calcio dihidropiridínico, casi siempre nifedipino de liberación modificada (1a/A). Sin control, con efectos adversos o con úlceras: inhibidor de la fosfodiesterasa 5, solo o combinado (1a/A). Sin control: iloprost intravenoso (1a/A). Úlceras: inhibidor de la PDE5 y/o iloprost intravenoso para curarlas (1a/A); bosentán (1a/A) y/o inhibidor de la PDE5 para prevenir nuevas.', interpretacion: 'El control lo informa el paciente. La recomendación del bosentán no se extiende a su clase: el macitentán fue negativo en dos ensayos de más de 400 pacientes. La fluoxetina y los antagonistas de la endotelina no reciben recomendación para el Raynaud.' },
      { nombre: 'Tratamiento escalonado del Raynaud y dosis', componentes: 'Figura 3 y tabla 1 de Wigley y Flavahan 2016: práctica actual, sin la fuerza de una guía.', formula: 'Primero, para ataques leves o moderados: antagonista del calcio dihidropiridínico de liberación sostenida en monoterapia, a dosis baja que se sube (nifedipino de liberación sostenida 30 a 120 mg/día; amlodipino 5 a 20 mg/día). Con efectos adversos: cambiar a inhibidor de la PDE5, nitrato tópico, losartán o un ISRS. Segundo, ataques graves o lesiones isquémicas: añadir inhibidor de la PDE5 (sildenafilo 20 mg 3 veces al día o 50 mg 2 veces; tadalafilo 20 mg en días alternos) o nitrato tópico, y aspirina 81 mg. Tercero, recurrentes: prostanoide intravenoso o toxina botulínica; bosentán en la esclerosis sistémica con úlceras recurrentes. Cuarto, gangrena que amenaza el dedo: simpatectomía digital.', interpretacion: 'El diltiazem es menos eficaz que los dihidropiridínicos. Los IECA no ayudan en el Raynaud de la esclerodermia. La simpatectomía es digital, no torácica proximal. La anticoagulación prolongada sin un estado de hipercoagulabilidad no se recomienda.' },
      { nombre: 'Enfermedad pulmonar intersticial en la esclerosis sistémica (calculadora disponible)', componentes: 'Recomendaciones de la EPI y figura 4 de la EULAR 2023.', formula: 'Sin inmunosupresor: micofenolato, rituximab y/o ciclofosfamida (los tres 1a/A). Enfermedad temprana e inflamatoria: tocilizumab (1b/B). Ya con micofenolato: nintedanib con o sin micofenolato (1a/A). A los 6 meses, si es fibrosante progresiva: nintedanib; si ya lo llevaba, rituximab.', interpretacion: 'El micofenolato se toleró mejor que la ciclofosfamida oral (menos leucopenia y trombocitopenia). El nintedanib frenó la caída de la capacidad vital forzada (−52 frente a −93 ml al año) y su efecto adverso principal fue la diarrea (76%).' },
      { nombre: 'Hipertensión arterial pulmonar en la esclerosis sistémica', componentes: 'Recomendaciones de la HAP y figura 3 de la EULAR 2023.', formula: 'Al diagnóstico y sin tratamiento previo: combinación de inicio de antagonista de los receptores de la endotelina e inhibidor de la PDE5 (1a/A). Si ya toma inhibidor de la PDE5 y/o bosentán por las úlceras: añadir o cambiar a riociguat (1b/B), o añadir un análogo o agonista de la prostaciclina (selexipag, 1b/B). Control a los 3 a 6 meses.', interpretacion: 'Clase funcional II de la OMS o riesgo ERS bajo/intermedio: seguir. Clase III o IV o riesgo ERS intermedio/alto: escalar y, si persiste, epoprostenol intravenoso (1a/A). La anticoagulación (warfarina) no se recomienda en la HAP de la esclerosis sistémica (2a/C): un metaanálisis la asoció a más mortalidad.' },
      { nombre: 'Recomendaciones EULAR 2023 por órgano y su fuerza', componentes: 'Tabla 1 y figura 1 de la EULAR 2023: 22 recomendaciones en 8 dominios.', formula: 'Grado A: nifedipino, inhibidores de la PDE5 e iloprost (Raynaud y úlceras); bosentán (úlceras nuevas); antagonista de la endotelina con inhibidor de la PDE5 y epoprostenol (HAP); metotrexato y rituximab (piel); micofenolato, ciclofosfamida, rituximab y nintedanib (pulmón); trasplante autólogo (pronóstico grave). Grado B: selexipag y riociguat (HAP), micofenolato (piel), tocilizumab (pulmón), IBP (reflujo). Grado C: IECA (crisis renal), control de la presión con glucocorticoide, procinéticos, tocilizumab (piel), no a la warfarina en la HAP. Grado D: antibióticos rotatorios (sobrecrecimiento), metotrexato (articular).', interpretacion: 'Los dominios con evidencia más débil (digestivo y musculoesquelético) son prioridad de investigación. Ningún esquema sirve a todos: cuentan la duración de la enfermedad, las comorbilidades, las preferencias, la disponibilidad y el costo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Esclerosis sistémica',
      color: '#5a5e7a',
      definicion: 'Conectivopatía rara que asocia rasgos autoinmunes y manifestaciones vasculares, y culmina en fibrosis de la piel y de los órganos internos, con una evolución muy variable. Se prefiere el término esclerosis sistémica a esclerodermia, porque esclerodermia nombra solo la piel y el pronóstico lo deciden las vísceras. Los subtipos aceptados son la forma cutánea limitada, la difusa y la que no afecta la piel.',
      fisiopatologia: 'Tres sellos: vasculopatía de pequeño vaso, producción de autoanticuerpos y disfunción de los fibroblastos con más depósito de matriz extracelular. De ahí los dos continuos terapéuticos: uno vascular (Raynaud, úlceras, hipertensión arterial pulmonar) y otro inmunosupresor y antifibrótico (piel y pulmón).',
      factores_riesgo: [
        'Raynaud que empieza cerca de los 40 años, con ataques intensos y frecuentes',
        'Capilares anormales en el lecho ungueal',
        'Anticuerpos específicos: anticentrómero, anti-topoisomerasa I, anti-ARN polimerasa III'
      ],
      clinica: 'Engrosamiento de la piel de los dedos (dedos tumefactos, esclerodactilia), úlceras y cicatrices puntiformes en la punta de los dedos, telangiectasias, Raynaud, enfermedad pulmonar intersticial, hipertensión arterial pulmonar, crisis renal, reflujo y dismotilidad, y afectación musculoesquelética. Hay rasgos útiles en la clínica que no entraron en los criterios: la calcinosis, las contracturas en flexión de los dedos, los roces tendinosos y la disfagia.',
      criterios_dx: 'Criterios ACR/EULAR 2013: el engrosamiento de la piel de los dedos de ambas manos proximal a las metacarpofalángicas basta por sí solo (9 puntos). Si no lo hay, se suman siete dominios con pesos (dedos, punta de los dedos, telangiectasias, capilares, pulmón, Raynaud y anticuerpos) y se clasifica con 9 o más. No se aplican si la piel respeta los dedos o si otro cuadro lo explica mejor. Son de clasificación: el diagnóstico clínico puede apoyarse en rasgos que no están en ellos.',
      laboratorio: 'Anticuerpos específicos: anticentrómero (o patrón centromérico en los ANA), anti-topoisomerasa I (anti-Scl-70) y anti-ARN polimerasa III, positivos según el laboratorio local. Apoyan los subtipos, que se definen por la extensión de la piel.',
      complementarios: 'Capilaroscopia del lecho ungueal; tomografía de tórax para la enfermedad intersticial; cateterismo derecho para confirmar la hipertensión arterial pulmonar.',
      dx_diferencial: 'Cuadros que imitan la esclerosis sistémica y la excluyen de los criterios: fibrosis sistémica nefrogénica, morfea generalizada, fascitis eosinofílica, escleredema diabético, escleromixedema, eritromelalgia, porfiria, liquen escleroso, enfermedad injerto contra huésped y queiroartropatía diabética. Los criterios permiten clasificar a la vez otra enfermedad reumática, como un lupus o una artritis reumatoide.',
      tx_medico: 'El órgano afectado decide el tratamiento. Ningún esquema sirve a todos: pesan la duración de la enfermedad, las comorbilidades, las preferencias del paciente, la disponibilidad y el costo.',
      tx_farmacologico: 'Vascular: antagonista del calcio, inhibidores de la PDE5, iloprost, bosentán y, en la HAP, combinación de inicio de antagonista de la endotelina e inhibidor de la PDE5. Fibrosis: metotrexato, micofenolato y rituximab para la piel; micofenolato, ciclofosfamida, rituximab, nintedanib y tocilizumab para el pulmón. Crisis renal: IECA de inmediato. Digestivo: IBP y procinéticos. Articular: metotrexato.',
      seguimiento_ambulatorio: 'Presión arterial con regularidad en quien recibe glucocorticoide, para detectar la crisis renal. La enfermedad intersticial se revisa a los 6 meses y la HAP a los 3 a 6 meses de cada cambio de tratamiento.',
      pronostico: 'Es la enfermedad reumática con más morbilidad y mortalidad, aunque la supervivencia ha mejorado. El tipo y la gravedad de la afectación de los órganos deciden el pronóstico.',
      algoritmo: [
        'Raynaud, dedos tumefactos o piel engrosada',
        'Anticuerpos específicos y capilaroscopia',
        'Criterios ACR/EULAR 2013: 9 puntos o más',
        'Buscar órgano por órgano: pulmón, HAP, riñón, digestivo',
        'Continuo vascular: vasodilatadores',
        'Continuo fibrótico: inmunosupresor y antifibrótico'
      ]
    },
    {
      nombre: 'Fibrosis cutánea',
      color: '#6b5c3b',
      definicion: 'Engrosamiento o endurecimiento de la piel que no se debe a una cicatriz. Su extensión define los subtipos de la enfermedad, y la escala de Rodnan modificada (mRSS) lo mide.',
      fisiopatologia: 'Comparte con la fibrosis pulmonar el continuo inmunosupresor: los mismos fármacos sirven para la piel y para el pulmón.',
      clinica: 'Dedos tumefactos (aumento difuso, casi siempre sin fóvea, de las partes blandas que borra el contorno de los dedos), esclerodactilia y engrosamiento que avanza en sentido proximal.',
      criterios_dx: 'En los criterios de 2013 cuenta el valor más alto: piel engrosada proximal a las metacarpofalángicas en ambas manos, 9 (suficiente); esclerodactilia distal a las MCF pero proximal a las IFP, 4; dedos tumefactos, 2. Un engrosamiento que respeta los dedos no se clasifica como esclerosis sistémica.',
      laboratorio: 'Anticuerpos específicos (anticentrómero, anti-topoisomerasa I, anti-ARN polimerasa III), que apoyan el subtipo definido por la extensión de la piel.',
      tx_farmacologico: 'Metotrexato (1b), micofenolato (1b) y/o rituximab (1a) (grado A/B). El rituximab del ensayo japonés fue de 375 mg/m² semanal 4 semanas, no la dosis habitual de otras enfermedades reumáticas, y mejoró la mRSS 8,4 puntos frente a placebo. Tocilizumab puede considerarse en la forma difusa temprana e inflamatoria (1b/C): sus dos ensayos no alcanzaron el objetivo principal, con una tendencia favorable y buen perfil de seguridad. La inmunoglobulina IV necesita más estudios.',
      tx_intervencionista: 'Inmunosupresión de alta intensidad (casi siempre con ciclofosfamida) seguida de trasplante autólogo de progenitores hematopoyéticos: ver la ficha del pronóstico grave.',
      pronostico: 'En un estudio observacional de 326 pacientes con forma difusa temprana, la mRSS mejoró de forma modesta a los 12 meses con metotrexato, micofenolato, ciclofosfamida o sin inmunosupresor, sin diferencias entre ellos.',
      algoritmo: [
        'Medir la extensión: limitada o difusa; mRSS',
        'Metotrexato, micofenolato y/o rituximab',
        'Difusa temprana e inflamatoria: tocilizumab a considerar',
        'Grave y de mal pronóstico: valorar trasplante autólogo'
      ]
    },
    {
      nombre: 'Pronóstico grave y trasplante autólogo',
      color: '#8c3a34',
      definicion: 'Pacientes seleccionados con esclerosis sistémica cutánea difusa temprana y grave, de mal pronóstico, en quienes puede considerarse la inmunosupresión de alta intensidad seguida de trasplante autólogo de progenitores hematopoyéticos.',
      criterios_dx: 'Forma cutánea difusa temprana con mal pronóstico, sin afectación cardiorrespiratoria avanzada. La mortalidad del procedimiento pesa sobre todo con una función cardíaca subóptima.',
      tx_farmacologico: 'Inmunosupresión de alta intensidad, casi siempre con ciclofosfamida, seguida del trasplante autólogo (1a/A, puede considerarse). En el ensayo SCOT, ciclofosfamida a dosis alta (120 mg/kg) con globulina antitimocítica e irradiación corporal total, frente a 12 meses de ciclofosfamida de 500 a 750 mg/m².',
      tx_intervencionista: 'Movilización de médula ósea y leucaféresis, acondicionamiento y reinfusión de progenitores (mediana de 5,6 millones de células CD34+ por kg en el SCOT).',
      pronostico: 'En el SCOT, la puntuación compuesta favoreció al trasplante en 67% frente a 33%, y a 72 meses seguían sin eventos 74% frente a 47%. El trasplante nunca se ha comparado con otras inmunosupresiones ni con terapias dirigidas. La terapia CAR-T anti-CD19 es una vía en estudio.',
      algoritmo: [
        '¿Difusa temprana, grave y de mal pronóstico?',
        '¿Afectación cardiorrespiratoria avanzada? Entonces no',
        'Valorar la función cardíaca y la mortalidad del procedimiento',
        'Inmunosupresión de alta intensidad y trasplante autólogo'
      ]
    },
    {
      nombre: 'Enfermedad pulmonar intersticial en la esclerosis sistémica',
      color: '#3d6470',
      definicion: 'Fibrosis pulmonar de la esclerosis sistémica, uno de los dominios donde más ha cambiado el tratamiento. Junto con la HAP suma 2 puntos en los criterios de clasificación.',
      fisiopatologia: 'Comparte con la fibrosis de la piel el continuo inmunosupresor y antifibrótico.',
      clinica: 'Disnea y crepitantes tipo velcro en las bases. Puede evolucionar como enfermedad intersticial fibrosante progresiva.',
      criterios_dx: 'Fibrosis pulmonar en la tomografía de alta resolución o en la radiografía, de predominio en las bases, o crepitantes tipo velcro no debidos a otra causa como la insuficiencia cardíaca. Su progresión se revisa a los 6 meses del tratamiento para decidir si es fibrosante progresiva.',
      complementarios: 'Capacidad vital forzada, el objetivo de los ensayos. El diagnóstico y la clasificación de las enfermedades intersticiales están en el tema de enfermedad pulmonar intersticial.',
      tx_farmacologico: 'Sin inmunosupresor previo: micofenolato (1a), ciclofosfamida (1a) y/o rituximab (1a), grado A. Temprana e inflamatoria: tocilizumab (1b/B). Nintedanib solo o con micofenolato (1a/A). Si a los 6 meses es fibrosante progresiva: nintedanib; si ya lo llevaba con micofenolato, rituximab.',
      seguimiento_ambulatorio: 'Control a los 6 meses de cada escalón: sin progresión, seguir; fibrosante progresiva, escalar.',
      pronostico: 'En el SLS II, el micofenolato 24 meses y la ciclofosfamida oral 12 meses mejoraron la capacidad vital forzada (2,2% y 2,9%), y el micofenolato se toleró mejor. En el SENSCIS, el nintedanib redujo la caída anual a −52 frente a −93 ml, con diarrea en 76%. En el ensayo de fase 3, el tocilizumab dio −0,4 frente a −4,6 puntos porcentuales a 48 semanas.',
      algoritmo: [
        'Tomografía: fibrosis de predominio basal',
        'Sin tratamiento: micofenolato, rituximab o ciclofosfamida',
        'Temprana e inflamatoria: tocilizumab',
        'Ya con micofenolato: añadir nintedanib',
        '6 meses: ¿fibrosante progresiva? Escalar'
      ]
    },
    {
      nombre: 'Hipertensión arterial pulmonar en la esclerosis sistémica',
      color: '#7a3b5c',
      definicion: 'Hipertensión arterial pulmonar de la esclerosis sistémica, el extremo del continuo vascular que empieza en el Raynaud y sigue en las úlceras digitales, con los mismos grupos de fármacos.',
      fisiopatologia: 'Los mismos mecanismos vasculares del Raynaud y de las úlceras digitales: por eso responde a vasodilatadores y antirremodelado de las mismas clases.',
      criterios_dx: 'Se confirma por cateterismo cardíaco derecho según las definiciones vigentes. Solo así suma 2 puntos en los criterios de clasificación. El riesgo se gradúa con la clase funcional de la OMS y las categorías de riesgo de la ERS.',
      complementarios: 'El cribado, el estudio hemodinámico y la clasificación de la hipertensión pulmonar están en su propio tema.',
      tx_farmacologico: 'Al diagnóstico: combinación de inicio de antagonista de los receptores de la endotelina e inhibidor de la PDE5 (1a/A), por los análisis del AMBITION (ambrisentán con tadalafilo; 53,7% menos riesgo de fallo clínico). Ya con inhibidor de la PDE5 o bosentán por las úlceras: añadir o cambiar a riociguat (1b/B) o añadir selexipag u otro análogo de la prostaciclina (1b/B). Clase III o IV: epoprostenol intravenoso (1a/A). No anticoagular con warfarina (2a/C).',
      seguimiento_ambulatorio: 'Revisión a los 3 a 6 meses: clase II de la OMS o riesgo ERS bajo/intermedio, seguir; clase III o IV o riesgo ERS intermedio/alto, escalar hasta los prostanoides intravenosos.',
      pronostico: 'En un metaanálisis de 4 estudios con 392 pacientes, la anticoagulación se asoció a más mortalidad en la HAP de la esclerosis sistémica (HR 1,58).',
      algoritmo: [
        'Confirmar por cateterismo derecho',
        'Sin tratamiento: antagonista de la endotelina e inhibidor de la PDE5',
        'Ya con PDE5 o bosentán: riociguat o prostanoide',
        '3 a 6 meses: clase OMS y riesgo ERS',
        'Clase III o IV: epoprostenol intravenoso',
        'Sin warfarina'
      ]
    },
    {
      nombre: 'Crisis renal esclerodérmica',
      color: '#8a6a2e',
      definicion: 'Complicación renal de la esclerosis sistémica. Es un indicador fuerte de la enfermedad, aunque por su rareza no entró en los criterios de clasificación.',
      factores_riesgo: [
        'Tratamiento con glucocorticoide'
      ],
      tx_farmacologico: 'IECA de inmediato al diagnóstico (4/C). La guía no lo extiende a la prevención: un metaanálisis describió peor pronóstico de la crisis en quien ya tomaba IECA, sin analizar otros factores. Sobre los ARA II no hay estudios para recomendar; podrían tener un efecto parecido.',
      seguimiento_ambulatorio: 'Presión arterial con regularidad en todo paciente que recibe glucocorticoide (3/C).',
      pronostico: 'La mortalidad mejoró de forma sustancial desde que se usan los IECA, aunque no hay ensayos aleatorizados.',
      algoritmo: [
        '¿Glucocorticoide? Medir la presión con regularidad',
        'Crisis renal: IECA de inmediato',
        'IECA como prevención: la guía no lo recomienda'
      ]
    },
    {
      nombre: 'Afectación digestiva en la esclerosis sistémica',
      color: '#5c7a3b',
      definicion: 'Reflujo gastroesofágico, dismotilidad digestiva y sobrecrecimiento bacteriano del intestino delgado. Es uno de los dominios que más pesan para los pacientes y con menos evidencia.',
      clinica: 'Reflujo y disfagia, con riesgo de úlceras y estenosis del esófago; síntomas de dismotilidad, como el estreñimiento; y sobrecrecimiento bacteriano.',
      criterios_dx: 'El sobrecrecimiento bacteriano se confirma con pruebas de aliento antes de los antibióticos, como en los estudios que sostienen la recomendación.',
      tx_farmacologico: 'Reflujo: IBP para controlar los síntomas y prevenir las úlceras y las estenosis del esófago (3/B), aunque solo controlan en parte la esofagitis y la exposición ácida, y su seguridad a largo plazo no está estudiada. Dismotilidad sintomática: procinéticos (1b/C); la domperidona y el ácido algínico dieron una mejoría parecida añadidos al IBP, y la prucaloprida ayudó en el estreñimiento. Sobrecrecimiento bacteriano: antibióticos rotatorios (2b/D).',
      pronostico: 'Hay una necesidad sustancial no cubierta: la guía pone el tubo digestivo como prioridad de investigación, incluido el papel de los probióticos.',
      algoritmo: [
        'Reflujo: IBP',
        'Dismotilidad sintomática: procinético',
        'Sospecha de sobrecrecimiento: prueba de aliento',
        'Confirmado: antibióticos rotatorios'
      ]
    },
    {
      nombre: 'Afectación musculoesquelética en la esclerosis sistémica',
      color: '#6b4f7a',
      definicion: 'Afectación articular y musculoesquelética, frecuente y de las que más pesan para los pacientes.',
      clinica: 'Afectación articular, contracturas en flexión de los dedos y roces tendinosos o de las bolsas.',
      tx_farmacologico: 'Metotrexato (2b/D). No hay evidencia de buena calidad para el glucocorticoide, el tocilizumab ni el rituximab en las articulaciones; el abatacept no mejoró los recuentos articulares en su ensayo de fase 2 (sí el HAQ-DI), y el tofacitinib no mostró beneficio.',
      pronostico: 'Es una prioridad de investigación: los pacientes piden evidencia de alto nivel para este dominio.',
      algoritmo: [
        'Afectación articular: metotrexato',
        'Sin evidencia sólida para glucocorticoide ni biológicos'
      ]
    },
    {
      nombre: 'Fenómeno de Raynaud',
      color: '#3b6b7a',
      definicion: 'Vasoespasmo episódico de las zonas de la piel especializadas en la termorregulación (dedos de las manos y de los pies, punta de la nariz y orejas) ante el frío o la emoción, con al menos dos fases de color: palidez y cianosis. Es primario si no se encuentra ninguna enfermedad asociada y secundario si la hay.',
      fisiopatologia: 'La vasoconstricción simpática refleja ante el frío, mediada por los receptores α2-adrenérgicos del músculo liso, se amplifica en intensidad y en extensión. En el primario la protección del flujo nutricio capilar se altera poco; en la esclerodermia, la disfunción endotelial (menos óxido nítrico y prostaciclina, más endotelina 1) y el daño estructural interrumpen ese flujo, y de ahí las úlceras.',
      epidemiologia: 'Prevalencia de 3 a 5% en la población general. De 30 a 50% de los pacientes con Raynaud primario tienen un familiar de primer grado afectado. En una serie, 37,2% de 3029 personas que parecían tener un Raynaud primario desarrollaron después una conectivopatía.',
      factores_riesgo: [
        'Tabaquismo',
        'Simpaticomiméticos, fármacos para el TDAH y para la migraña (agonistas serotoninérgicos), descongestionantes',
        'Exposición a vibración',
        'Quimioterápicos (cisplatino, bleomicina, gemcitabina), interferones, cocaína, cloruro de polivinilo'
      ],
      clinica: 'Dedos blancos, insensibles y fríos que luego se ponen azules, y a veces rojos al recuperarse. El ataque típico dura 15 a 20 minutos tras recalentarse. Primario: empieza entre los 15 y los 30 años, respeta el pulgar, sin lesiones isquémicas ni enfermedad vascular. Hacen sospechar una conectivopatía: el inicio cerca de los 40 años, los ataques intensos y frecuentes y los capilares anormales.',
      criterios_dx: 'Diagnóstico clínico, por la historia o la observación directa: al menos dos fases de color (palidez y cianosis). Cribado con tres preguntas, positivo si responde que sí a las tres. Primario: sin causa secundaria, sin enfermedad vascular periférica, sin lesiones isquémicas y con capilares normales; ya no se exige una VSG normal, y admite ANA negativos o a título bajo (1:40 o menos). En los criterios de esclerosis sistémica suma 3 puntos.',
      laboratorio: 'ANA (en el primario, negativos o de 1:40 o menos) y anticuerpos específicos de esclerodermia. Con capilares normales y anticuerpos específicos negativos, el riesgo de desarrollar esclerodermia fue de menos de 2% a 4 años.',
      complementarios: 'Capilaroscopia del lecho ungueal: asas tortuosas o agrandadas, hemorragias o pérdida de capilares orientan a una conectivopatía (esclerodermia, dermatomiositis, lupus, Sjögren, enfermedad mixta o indiferenciada del tejido conectivo).',
      dx_diferencial: 'Reumáticas: esclerodermia, lupus, dermatomiositis, Sjögren, enfermedad mixta y conectivopatía indiferenciada. Hematológicas: crioglobulinas, criofibrinógeno, aglutininas frías paraneoplásicas. Endocrinas (hipotiroidismo), vasculares (enfermedad obstructiva), neurológicas (túnel del carpo), ambientales (vibración, congelación) y fármacos o tóxicos. La vasculitis puede imitarlo con isquemia crítica.',
      tx_medico: 'Evitar el frío es el tratamiento más eficaz en cualquier Raynaud: mantener caliente todo el cuerpo con ropa en capas, guantes y gorro, evitar los cambios bruscos de temperatura y las corrientes de aire frío, y calentar las manos. Reducir el estrés, dejar de fumar y evitar los fármacos que lo agravan. Esto basta en la mayoría de los primarios. Hay poca evidencia para la biorretroalimentación, la acupuntura, el láser o las hierbas.',
      tx_farmacologico: 'Cuando lo no farmacológico no basta: antagonista del calcio dihidropiridínico de liberación sostenida (nifedipino, amlodipino o felodipino) en monoterapia, empezando a dosis baja. Sin respuesta o con efectos adversos: inhibidor de la PDE5 o nitrato tópico, solos o con el antagonista del calcio; también losartán o un ISRS. Graves con lesiones isquémicas: añadir aspirina; recurrentes, prostanoide intravenoso o toxina botulínica. Los IECA no ayudan.',
      tx_intervencionista: 'Simpatectomía digital, no torácica proximal, cuando la isquemia crítica amenaza un dedo pese a un tratamiento médico intensivo. Rara vez la necesita el primario.',
      pronostico: 'Muchos no consultan porque los ataques son leves y mejoran con el tiempo. La calidad de vida se afecta más en el secundario. Ningún fármaco vence del todo la respuesta al frío: el calor sigue siendo la base.',
      algoritmo: [
        'Tres preguntas: ¿sensible al frío, cambia de color, blanco o azul?',
        'Primario o secundario: edad, pulgar, lesiones, capilaroscopia, anticuerpos',
        'Para todos: calor, sin tabaco, sin fármacos que lo agraven',
        'Antagonista del calcio dihidropiridínico',
        'Sin respuesta: inhibidor de la PDE5 o nitrato tópico',
        'Isquemia crítica: prostanoide, simpatectomía digital'
      ]
    },
    {
      nombre: 'Raynaud y úlceras digitales en la esclerosis sistémica',
      color: '#7a3b6b',
      definicion: 'El Raynaud de la esclerosis sistémica y su complicación isquémica, las úlceras digitales: el inicio del continuo vascular que termina en la hipertensión arterial pulmonar.',
      fisiopatologia: 'La disfunción endotelial y el daño estructural de la microcirculación comprometen el flujo nutricio, sobre todo con el frío, y dan lesión isquémica. La endotelina 1 participa en el flujo nutricio de la esclerodermia, no en el Raynaud primario: el bosentán no redujo los ataques, pero sí las úlceras nuevas.',
      clinica: 'Raynaud con úlceras o cicatrices puntiformes (zonas deprimidas por isquemia) en la punta de los dedos o en las interfalángicas proximales, no debidas a un traumatismo.',
      criterios_dx: 'Raynaud: referido por el paciente o el médico, con al menos dos fases de color en los dedos ante el frío o la emoción, casi siempre con palidez (3 puntos en los criterios). Úlceras o cicatrices puntiformes: distales o a la altura de las interfalángicas proximales, no traumáticas (2 o 3 puntos, cuenta el más alto).',
      tx_farmacologico: 'Raynaud: antagonista del calcio dihidropiridínico, casi siempre nifedipino de liberación modificada, de primera línea (1a/A). Sin control, con efectos adversos o con úlceras: inhibidor de la PDE5, solo o combinado (1a/A). Grave y sin respuesta al tratamiento oral: iloprost intravenoso (1a/A). Úlceras: inhibidor de la PDE5 y/o iloprost intravenoso para curarlas (1a/A); bosentán para reducir las nuevas (1a/A). El macitentán fue negativo, y el treprostinil oral no curó ni previno las úlceras.',
      tx_intervencionista: 'Simpatectomía digital ante una isquemia que amenaza el dedo, junto con el tratamiento médico.',
      seguimiento_ambulatorio: 'El control del Raynaud lo informa el paciente, y decide el paso siguiente.',
      pronostico: 'El metaanálisis de 6 ensayos de inhibidores de la PDE5 en el Raynaud de la esclerosis sistémica mostró menos ataques al día y 14,6 minutos menos de duración. En la esclerosis avanzada, un vasodilatador que baje la presión puede reducir aún más el flujo nutricio: se usa con cuidado.',
      algoritmo: [
        'Nifedipino de liberación modificada',
        'Sin control, efectos adversos o úlceras: inhibidor de la PDE5',
        'Sin control: iloprost intravenoso',
        'Úlcera activa: PDE5 y/o iloprost',
        'Úlceras recurrentes: bosentán y/o PDE5',
        'Isquemia que amenaza el dedo: simpatectomía digital'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La esclerosis sistémica llega al hospital por una crisis renal, una hipertensión arterial pulmonar avanzada, una enfermedad intersticial que progresa o una isquemia digital crítica. Las dos cosas que se previenen con más facilidad son la crisis renal no detectada (presión arterial con el glucocorticoide) y la pérdida de un dedo.',
    parametros: [
      'Presión arterial, sobre todo con glucocorticoide',
      'Capacidad vital forzada y tomografía del tórax',
      'Clase funcional de la OMS y riesgo ERS en la HAP',
      'Úlceras digitales e isquemia crítica',
      'Reflujo, disfagia y sobrecrecimiento bacteriano'
    ],
    criterios_uci_general: 'Crisis renal esclerodérmica (IECA de inmediato). Hipertensión arterial pulmonar en clase III o IV (epoprostenol intravenoso). Isquemia digital crítica que amenaza el dedo (prostanoide intravenoso y simpatectomía digital).',
    criterios_tips_general: 'Glucocorticoide en la esclerosis sistémica: medir la presión con regularidad. Vasodilatadores en la esclerosis avanzada: un descenso de la presión puede reducir el flujo nutricio. Anticoagulación: no en la HAP de la esclerosis sistémica, ni prolongada en el Raynaud sin un estado de hipercoagulabilidad.',
    criterios_trasplante_general: 'Trasplante autólogo de progenitores hematopoyéticos tras inmunosupresión de alta intensidad en la forma difusa temprana de mal pronóstico, sin afectación cardiorrespiratoria avanzada.',
    prevencion: 'Raynaud: calor, sin tabaco, sin vibración y sin los fármacos que lo agravan. Úlceras nuevas: bosentán y/o inhibidor de la PDE5. Crisis renal: control de la presión con el glucocorticoide. Esófago: IBP contra las úlceras y las estenosis.'
  }
};

export const compCites = {
  'Esclerosis sistémica': {
    definicion: [1], fisiopatologia: [3], factores_riesgo: [2, 3], clinica: [3], criterios_dx: [3], laboratorio: [1, 3],
    complementarios: [2, 3], dx_diferencial: [3], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'Fibrosis cutánea': {
    definicion: [1, 3], clinica: [3], criterios_dx: [3], laboratorio: [1, 3], tx_farmacologico: [1], pronostico: [1]
  },
  'Pronóstico grave y trasplante autólogo': {
    definicion: [1], criterios_dx: [1], tx_farmacologico: [1], tx_intervencionista: [1], pronostico: [1]
  },
  'Enfermedad pulmonar intersticial en la esclerosis sistémica': {
    definicion: [1, 3], criterios_dx: [1, 3], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Hipertensión arterial pulmonar en la esclerosis sistémica': {
    definicion: [1], fisiopatologia: [1], criterios_dx: [1, 3], tx_farmacologico: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'Crisis renal esclerodérmica': {
    definicion: [3], factores_riesgo: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Afectación digestiva en la esclerosis sistémica': {
    definicion: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Afectación musculoesquelética en la esclerosis sistémica': {
    definicion: [1], clinica: [3], tx_farmacologico: [1], pronostico: [1]
  },
  'Fenómeno de Raynaud': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2, 3],
    laboratorio: [2], complementarios: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], pronostico: [2]
  },
  'Raynaud y úlceras digitales en la esclerosis sistémica': {
    definicion: [1], fisiopatologia: [2], clinica: [3], criterios_dx: [3], tx_farmacologico: [1], tx_intervencionista: [2],
    seguimiento_ambulatorio: [1], pronostico: [1, 2]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante un Raynaud o una posible esclerosis sistémica';
export const estigmas = [
  { s: 'Dedos que se ponen blancos y azules con el frío', p: 'Fenómeno de Raynaud', desc: 'Las tres preguntas de cribado; luego, primario o secundario.' },
  { s: 'Raynaud que empieza cerca de los 40 años, intenso y frecuente', p: 'Raynaud secundario', desc: 'Capilaroscopia y anticuerpos específicos de esclerodermia.' },
  { s: 'Asas capilares agrandadas o pérdida de capilares en el lecho ungueal', p: 'Conectivopatía', desc: 'Con capilares normales y anticuerpos negativos, el riesgo de esclerodermia es de menos de 2%.' },
  { s: 'Dedos tumefactos o piel engrosada de los dedos', p: 'Esclerosis sistémica', desc: 'Proximal a las metacarpofalángicas en ambas manos: criterio suficiente.' },
  { s: 'Cicatrices puntiformes o úlceras en la punta de los dedos', p: 'Úlceras digitales isquémicas', desc: 'Inhibidor de la PDE5 y/o iloprost para curarlas; bosentán para prevenir nuevas.' },
  { s: 'Telangiectasias redondas en las manos, los labios o la boca', p: 'Esclerosis sistémica', desc: '2 puntos en los criterios de 2013.' },
  { s: 'Crepitantes tipo velcro en las bases', p: 'Enfermedad pulmonar intersticial', desc: 'Tomografía de alta resolución y capacidad vital forzada.' },
  { s: 'Hipertensión arterial en un paciente con esclerosis sistémica y glucocorticoide', p: 'Crisis renal esclerodérmica', desc: 'IECA de inmediato.' }
];

export const escalaRefs = {
  'Criterios de clasificación ACR/EULAR 2013 de la esclerosis sistémica (calculadora disponible)': [3],
  'Raynaud y úlceras digitales en la esclerosis sistémica (calculadora disponible)': [1],
  'Tratamiento escalonado del Raynaud y dosis': [2],
  'Enfermedad pulmonar intersticial en la esclerosis sistémica (calculadora disponible)': [1],
  'Hipertensión arterial pulmonar en la esclerosis sistémica': [1],
  'Recomendaciones EULAR 2023 por órgano y su fuerza': [1]
};

export const escalaCalc = {
  'Criterios de clasificación ACR/EULAR 2013 de la esclerosis sistémica (calculadora disponible)': 'criteriosEsclerosis',
  'Raynaud y úlceras digitales en la esclerosis sistémica (calculadora disponible)': 'raynaudUlcerasEs',
  'Enfermedad pulmonar intersticial en la esclerosis sistémica (calculadora disponible)': 'epiEsclerosis'
};

export const compGroups = [
  { title: 'Esclerosis sistémica', items: ['Esclerosis sistémica', 'Fibrosis cutánea', 'Pronóstico grave y trasplante autólogo'] },
  { title: 'Pulmón y riñón', items: ['Enfermedad pulmonar intersticial en la esclerosis sistémica', 'Hipertensión arterial pulmonar en la esclerosis sistémica', 'Crisis renal esclerodérmica'] },
  { title: 'Tubo digestivo y aparato locomotor', items: ['Afectación digestiva en la esclerosis sistémica', 'Afectación musculoesquelética en la esclerosis sistémica'] },
  { title: 'Fenómeno de Raynaud', items: ['Fenómeno de Raynaud', 'Raynaud y úlceras digitales en la esclerosis sistémica'] }
];

export const complicacionesIntro = 'Las ocho primeras fichas son de la esclerosis sistémica: la enfermedad, la piel, el pronóstico grave y cada órgano (pulmón, hipertensión arterial pulmonar, riñón, tubo digestivo y aparato locomotor). Las dos últimas, del fenómeno de Raynaud: el Raynaud en general, primario o secundario, y el Raynaud con úlceras de la esclerosis sistémica. La enfermedad mixta y la conectivopatía indiferenciada solo aparecen como diagnóstico diferencial: ninguna fuente del tema trae sus criterios ni su tratamiento. El estudio de la hipertensión pulmonar y de la enfermedad intersticial está en sus propios temas.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Urgencias y manifestaciones graves',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El Raynaud se diagnostica por la clínica, y la pregunta que importa es si es primario: capilares normales y anticuerpos específicos negativos dejan el riesgo de esclerodermia por debajo de 2%. La esclerosis sistémica se clasifica con los criterios ACR/EULAR 2013, que suman piel, punta de los dedos, telangiectasias, capilares, pulmón, Raynaud y anticuerpos; y luego se busca órgano por órgano, porque el órgano decide el tratamiento.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Enfermedades y complicaciones' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ESCLEROSIS SISTÉMICA Y RAYNAUD', color: '#5a5e7a', target: 'definicion' },
  branches: [
    { title: 'Fenómeno de Raynaud', sub: 'Primario o secundario: capilaroscopia y anticuerpos', color: '#3b6b7a', target: 'complicaciones', leaves: [
      { title: 'Úlceras digitales', sub: 'PDE5 e iloprost; bosentán para las nuevas', color: '#7a3b6b', target: 'clasificacion' }
    ] },
    { title: 'Continuo vascular', sub: 'Raynaud, úlceras, HAP', color: '#7a3b5c', target: 'complicaciones', leaves: [
      { title: 'HAP', sub: 'Antagonista de la endotelina con PDE5 de inicio', color: '#7a3b5c', target: 'clasificacion' },
      { title: 'Crisis renal', sub: 'IECA de inmediato', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Continuo fibrótico', sub: 'Piel y pulmón', color: '#3d6470', target: 'complicaciones', leaves: [
      { title: 'Piel', sub: 'Metotrexato, micofenolato, rituximab', color: '#6b5c3b', target: 'complicaciones' },
      { title: 'Pulmón', sub: 'Micofenolato, ciclofosfamida, rituximab, nintedanib', color: '#3d6470', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3], no_invasivos: [1, 2, 3], imagen: [1, 3] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
