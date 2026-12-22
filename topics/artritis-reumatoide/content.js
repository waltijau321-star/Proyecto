// topics/artritis-reumatoide/content.js - Artritis reumatoide (módulo 107, Reumatología, "Artropatías
// inflamatorias"); cubre el ítem del temario "Artritis reumatoide".
//
// Fuentes, leídas antes de escribir:
//   [1] Smolen 2023, recomendaciones EULAR, "2022 update" (Ann Rheum Dis 2023;82:3-18), en el repo, leídas
//       las 11 recomendaciones, los 5 principios, el glosario (tabla 1) y la discusión de cada una.
//   [2] Fraenkel 2021, guía del ACR (Arthritis Care Res 2021;73:924-39), en el repo, leídas las tablas 1 a 6
//       y su justificación. Las dos guías difieren en los glucocorticoides, y el tema lo dice.
//   [3] Aletaha 2010, criterios de clasificación ACR/EULAR: solo el resumen (PubMed), que da el corte de 6
//       sobre 10 y el rango de puntos de cada dominio. El artículo completo no está abierto.
//   [4] Neogi 2010, informe metodológico de la fase 2 de esos criterios, leído entero en PubMed Central
//       (PMC3077961): criterios obligatorios, articulaciones excluidas, umbrales de la serología, qué hacer
//       si falta un estudio, por qué no entran la rigidez matutina ni la simetría.
//   [5] Sakellariou 2013, metaanálisis del rendimiento de los criterios, leído entero en PubMed Central
//       (PMC3577909). Su tabla 1 reproduce la puntuación final (0 a 5, 0 a 3, 0 a 1, 0 a 1), que es de
//       donde salen los puntos de cada categoría articular.
//   [6] Biliavska 2013, cohorte SAVE de artritis muy temprana, leída entera en PubMed Central (PMC3711367).
//   [7] Kennish 2012, los criterios en la consulta habitual, leído entero en PubMed Central (PMC3488748).
//   [8] Nordberg 2018, ensayo ARCTIC, seronegativa frente a seropositiva: solo el resumen (PubMed).
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "Therapy with DMARDs should be started as soon as the diagnosis of RA is made"; "MTX should be part
//     of the first treatment strategy"; "Short-term glucocorticoids should be considered when initiating or
//     changing csDMARDs ... but should be tapered and discontinued as rapidly as clinically feasible".
//   - [2] "Initiation of a csDMARD without short-term (<3 months) glucocorticoids is conditionally
//     recommended over initiation of a csDMARD with short-term glucocorticoids"; "The toxicity associated
//     with glucocorticoids was judged to outweigh potential benefits."
//   - [4] "normal = less than or equal to the ULN; low-level positive = higher than the ULN but <=3 times the
//     ULN; and high-level positive = >3 times the ULN".
//   - [5] "the 2010 criteria should not be used as a guide to start specific treatments for RA".
// Lo que NO se escribe por falta de fuente: la fisiopatología, las manifestaciones extraarticulares fuera de
// lo que trae la guía del ACR (nódulos, neumopatía), los índices de actividad (DAS28, CDAI, SDAI) con sus
// fórmulas y cortes, el embarazo, las vacunas y las dosis de los biológicos salvo las dos que da [1].

export const meta = {
  id: 'artritis-reumatoide',
  titulo: 'Artritis reumatoide',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#7a3b4f'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>artritis reumatoide</strong> es una artritis inflamatoria crónica que afecta a cerca de 1% de la población y que, sin tratamiento temprano, lleva a destrucción articular progresiva y discapacidad. Los criterios ACR/EULAR de 2010 se hicieron para reconocerla <strong>en sus etapas iniciales</strong>, antes de que haya erosiones: se aplican a quien tiene sinovitis en al menos una articulación sin otra enfermedad que la explique mejor, y clasifican como artritis reumatoide a partir de <strong>6 de 10 puntos</strong> sumando el número y tipo de articulaciones, la serología, los reactantes de fase aguda y la duración.</p>
<p style="margin:0;">El tratamiento empieza en cuanto se hace el diagnóstico, con <strong>metotrexato</strong> como base, y sigue una estrategia de <strong>tratar hasta el objetivo</strong>: remisión o baja actividad, revisando cada 1 a 3 meses y cambiando si no hay mejoría a los 3 meses o no se llega al objetivo a los 6. Las guías de la EULAR (2022, publicada en 2023) y del ACR (2021) coinciden en casi todo y difieren en los glucocorticoides: la EULAR los recomienda como puente corto y la ACR prefiere no darlos. Con factores de mal pronóstico, si el primer fármaco falla se añade un biológico o, valorando el riesgo cardiovascular, de cáncer y de trombosis, un inhibidor de JAK.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: resumen (los criterios de 2010: sinovitis en al menos una articulación, sin otra explicación, 6 de 10 puntos, para la enfermedad temprana). Sin cubrir: la prevalencia cercana a 1%.
export const definicionCite = [3];
export const bibliografia = [
  'Smolen JS, Landewé RBM, Bergstra SA, Kerschbaumer A, Sepriano A, Aletaha D, et al. EULAR recommendations for the management of rheumatoid arthritis with synthetic and biological disease-modifying antirheumatic drugs: 2022 update. Ann Rheum Dis. 2023;82(1):3-18. doi:10.1136/ard-2022-223356',
  'Fraenkel L, Bathon JM, England BR, St Clair EW, Arayssi T, Carandang K, et al. 2021 American College of Rheumatology Guideline for the Treatment of Rheumatoid Arthritis. Arthritis Care Res (Hoboken). 2021;73(7):924-39. doi:10.1002/acr.24596',
  'Aletaha D, Neogi T, Silman AJ, Funovits J, Felson DT, Bingham CO 3rd, et al. 2010 Rheumatoid arthritis classification criteria: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Arthritis Rheum. 2010;62(9):2569-81. doi:10.1002/art.27584',
  'Neogi T, Aletaha D, Silman AJ, Naden RL, Felson DT, Aggarwal R, et al. The 2010 American College of Rheumatology/European League Against Rheumatism classification criteria for rheumatoid arthritis: Phase 2 methodological report. Arthritis Rheum. 2010;62(9):2582-91. doi:10.1002/art.27580',
  'Sakellariou G, Scirè CA, Zambon A, Caporali R, Montecucco C. Performance of the 2010 classification criteria for rheumatoid arthritis: a systematic literature review and a meta-analysis. PLoS One. 2013;8(2):e56528. doi:10.1371/journal.pone.0056528',
  'Biliavska I, Stamm TA, Martinez-Avila J, Huizinga TW, Landewé RB, Steiner G, et al. Application of the 2010 ACR/EULAR classification criteria in patients with very early inflammatory arthritis: analysis of sensitivity, specificity and predictive values in the SAVE study cohort. Ann Rheum Dis. 2013;72(8):1335-41. doi:10.1136/annrheumdis-2012-201909',
  'Kennish L, Labitigan M, Budoff S, Filopoulos MT, McCracken WA, Swearingen CJ, et al. Utility of the new rheumatoid arthritis 2010 ACR/EULAR classification criteria in routine clinical care. BMJ Open. 2012;2(5):e001117. doi:10.1136/bmjopen-2012-001117',
  'Nordberg LB, Lillegraven S, Aga AB, Sexton J, Olsen IC, Lie E, et al. Comparing the disease course of patients with seronegative and seropositive rheumatoid arthritis fulfilling the 2010 ACR/EULAR classification criteria in a treat-to-target setting: 2-year data from the ARCTIC trial. RMD Open. 2018;4(2):e000752. doi:10.1136/rmdopen-2018-000752'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que cuenta para clasificar',
      tituloB: 'Lo que no puntúa',
      compensada: 'Sinovitis (tumefacción articular) en al menos una articulación, determinada por un explorador experto, sin otra enfermedad que la explique mejor. Luego cuentan las articulaciones afectadas, dolorosas o tumefactas: las pequeñas (metacarpofalángicas, interfalángicas proximales, metatarsofalángicas de la segunda a la quinta y muñecas) pesan más que las medianas y grandes (hombro, codo, cadera, rodilla y tobillo).',
      descompensada: 'No cuentan las interfalángicas distales, la primera metatarsofalángica ni la primera carpometacarpiana, que son las típicas de la osteoartritis. La rigidez matutina tampoco entra: en los datos de origen, más o menos de 1 hora no distinguía a quién se daría metotrexato, y no separa unas artritis inflamatorias de otras. La simetría tampoco suma una vez contados el número de articulaciones y la serología.'
    },
    laboratorio: [
      { prueba: 'Factor reumatoide y anticuerpos antipéptido citrulinado (anti-CCP)', utilidad: 'Forman un solo dominio, porque su valor pronóstico apenas difiere. Normal: hasta el límite superior del laboratorio; positivo bajo: por encima del límite y hasta 3 veces; positivo alto: más de 3 veces. Si un resultado no está disponible se toma como negativo, pero para puntuar hace falta al menos uno de los dos.' },
      { prueba: 'Velocidad de sedimentación globular y proteína C reactiva', utilidad: 'Un solo punto si cualquiera de las dos está elevada según el laboratorio local. Si falta, se toma como normal, pero hace falta al menos una para puntuar.' }
    ],
    no_invasivos: [
      { metodo: 'Recuento articular', interpretacion: 'Se cuentan las articulaciones dolorosas o tumefactas en la exploración, excluidas las interfalángicas distales, la primera metatarsofalángica y la primera carpometacarpiana. Si el paciente cumple varias categorías, puntúa la más alta.', cutoff: 'Más de 10 articulaciones con al menos una pequeña: 5 puntos' },
      { metodo: 'Duración de los síntomas', interpretacion: 'Lo que el paciente refiere de dolor, tumefacción o sensibilidad de las articulaciones afectadas en el momento de la exploración.', cutoff: '6 semanas o más: 1 punto' }
    ],
    imagen: [
      { modalidad: 'Radiografía', hallazgos: 'Las erosiones típicas permiten clasificar la artritis reumatoide sea cual sea la puntuación. No forman parte de la suma porque el objetivo de los criterios es clasificar y tratar antes de que haya daño.' },
      { modalidad: 'Ecografía y resonancia', hallazgos: 'Pueden confirmar lo que se encuentra en la exploración, pero el valor predictivo de la sinovitis vista solo en la imagen, sin tumefacción clínica, no está claro: la sinovitis que exige el criterio es la de la exploración.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Se puede clasificar como artritis reumatoide?</strong>: los criterios ACR/EULAR de 2010 y lo que rinden. <strong>¿Cuánto riesgo tiene?</strong>: los factores de mal pronóstico de la EULAR, que deciden qué se añade si falla el primer fármaco. <strong>¿Está en el objetivo?</strong>: la remisión booleana y los plazos del tratamiento hasta el objetivo. Y, para leer las dos guías juntas, dónde difieren la EULAR y el ACR.',
    escalas: [
      { nombre: 'Criterios de clasificación ACR/EULAR 2010 (calculadora disponible)', componentes: 'Requisitos: sinovitis clínica en al menos una articulación y ninguna enfermedad que la explique mejor. Cuatro dominios: articulaciones afectadas (0 a 5), serología (0 a 3), reactantes de fase aguda (0 a 1) y duración (0 a 1).', formula: 'Articulaciones: 1 grande, 0; 2 a 10 grandes, 1; 1 a 3 pequeñas, 2; 4 a 10 pequeñas, 3; más de 10 con al menos una pequeña, 5. Serología: factor reumatoide y anti-CCP negativos, 0; alguno positivo bajo (hasta 3 veces el límite), 2; alguno positivo alto (más de 3 veces), 3. Reactantes: VSG y PCR normales, 0; alguna anormal, 1. Duración: menos de 6 semanas, 0; 6 o más, 1.', interpretacion: '6 puntos o más sobre 10: artritis reumatoide definida. Las erosiones típicas clasifican sea cual sea la puntuación. Son criterios de clasificación, no de diagnóstico: un paciente puede tener artritis reumatoide sin cumplirlos, y no deben usarse para decidir el tratamiento.' },
      { nombre: 'Remisión booleana y plazos del tratamiento hasta el objetivo (calculadora disponible)', componentes: 'Articulaciones tumefactas, articulaciones dolorosas, PCR y valoración global del paciente en una escala de 10 cm; tiempo de tratamiento y mejoría de la actividad.', formula: 'Remisión ACR/EULAR (definición actualizada): articulaciones tumefactas 1 o menos, dolorosas 1 o menos, PCR 1 mg/dL o menos y valoración global del paciente 2 cm o menos (antes 1 cm). Remisión sostenida: 6 meses o más. Plazos de la EULAR: revisar cada 1 a 3 meses con la enfermedad activa; mejoría de al menos 50% a los 3 meses y objetivo alcanzado hacia los 6.', interpretacion: 'Sin mejoría a los 3 meses, o sin objetivo a los 6, se ajusta el tratamiento. La remisión es el objetivo principal en la enfermedad temprana y la baja actividad en la de larga evolución; el ACR propone la baja actividad como objetivo inicial mínimo. La fibromialgia acompañante puede subir las articulaciones dolorosas y la valoración global sin que la artritis esté activa.' },
      { nombre: 'Factores de mal pronóstico de la EULAR', componentes: 'Glosario de las recomendaciones EULAR 2022.', formula: 'Actividad moderada o alta persistente pese al FAME sintético convencional; reactantes de fase aguda altos; muchas articulaciones tumefactas; factor reumatoide o anti-CCP positivos, sobre todo a títulos altos; erosiones tempranas; fracaso de 2 o más FAME sintéticos convencionales.', interpretacion: 'Si falla la primera estrategia con FAME convencional: sin factores de mal pronóstico se prueba otro FAME convencional; con ellos se añade un biológico, o un inhibidor de JAK valorando antes sus factores de riesgo.' },
      { nombre: 'Rendimiento de los criterios de 2010', componentes: 'Metaanálisis de Sakellariou 2013, cohorte SAVE de artritis de menos de 16 semanas y estudio de Kennish en consulta habitual.', formula: 'Con el inicio de metotrexato como referencia: sensibilidad 0,80 y especificidad 0,61. En la cohorte SAVE, para el diagnóstico de artritis reumatoide: sensibilidad 0,85 y especificidad 0,64, frente a 0,65 de sensibilidad de los criterios de 1987. En consulta habitual, sin descartar antes otras enfermedades: sensibilidad 97% y especificidad 55%.', interpretacion: 'Más sensibles y menos específicos que los de 1987. Los falsos negativos son sobre todo seronegativos con menos de 10 articulaciones; los falsos positivos, poliartritis de más de 10 articulaciones. Sin descartar otras enfermedades, cumplieron los criterios 66,7% de los lupus, 50% de las osteoartritis y 37,5% de las artritis psoriásicas.' },
      { nombre: 'EULAR 2022 frente a ACR 2021: dónde difieren', componentes: 'Las dos guías vigentes de tratamiento.', formula: 'Coinciden: empezar pronto, metotrexato como base, tratar hasta el objetivo, combinar el biológico con un FAME convencional, no suspender todos los FAME en remisión. Difieren: glucocorticoides (EULAR: puente corto al iniciar o cambiar un FAME convencional, retirado en 3 meses; ACR: mejor sin ellos, condicional para el corto plazo y fuerte contra 3 meses o más). Leve actividad sin tratamiento previo: el ACR prefiere hidroxicloroquina; la EULAR la considera un FAME débil. Objetivo inicial: la EULAR pone primero la remisión; el ACR, la baja actividad como mínimo.', interpretacion: 'La guía del ACR se escribió antes de publicarse el ensayo de seguridad del tofacitinib y advierte que podría cambiar; la EULAR ya incorporó sus resultados.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Criterios de clasificación ACR/EULAR 2010',
      color: '#7a3b4f',
      definicion: 'Criterios que clasifican la artritis reumatoide en sus etapas iniciales, en el paciente con artritis inflamatoria indiferenciada, buscando a quien tiene alto riesgo de enfermedad persistente o erosiva. Sustituyeron a los de 1987, poco sensibles en la enfermedad temprana.',
      epidemiologia: 'La artritis reumatoide afecta a cerca de 1% de la población.',
      clinica: 'Se aplican a quien tiene tumefacción, es decir, sinovitis, en al menos una articulación. Las articulaciones pequeñas de manos y pies y las muñecas pesan más que las grandes, y más de 10 articulaciones afectadas suman por sí solas 5 puntos.',
      criterios_dx: 'Dos requisitos: sinovitis clínica en al menos una articulación y ninguna enfermedad que la explique mejor. Después se suman cuatro dominios: articulaciones (0 a 5), serología (0 a 3), reactantes de fase aguda (0 a 1) y duración de 6 semanas o más (0 a 1). Con 6 o más sobre 10 se clasifica como artritis reumatoide definida; las erosiones típicas clasifican sea cual sea la puntuación.',
      laboratorio: 'Factor reumatoide y anti-CCP: positivo bajo por encima del límite superior y hasta 3 veces (2 puntos), alto por encima de 3 veces (3 puntos). VSG o PCR elevadas: 1 punto. Un estudio que falta cuenta como normal, pero hace falta al menos uno de cada dominio para puntuar.',
      dx_diferencial: 'El paciente cuya artritis puede explicarse por más de una enfermedad inflamatoria no se clasifica hasta completar el estudio. No hace falta pedir pruebas concretas para descartar cada alternativa: basta con que, a juicio del médico, ninguna lo explique mejor.',
      algoritmo: [
        '¿Sinovitis clínica en al menos una articulación?',
        '¿Otra enfermedad lo explica mejor? Entonces no aplicar',
        'Sumar articulaciones, serología, reactantes y duración',
        '6 o más sobre 10: artritis reumatoide definida'
      ]
    },
    {
      nombre: 'Rendimiento de los criterios y enfermedades que los cumplen',
      color: '#5a4a6b',
      definicion: 'Lo que rinden los criterios de 2010 frente a la decisión de tratar o al diagnóstico del reumatólogo, y qué enfermedades los cumplen sin ser artritis reumatoide.',
      criterios_dx: 'Con el inicio de metotrexato como referencia, sensibilidad 0,80 y especificidad 0,61 (razón de verosimilitud positiva 2,11 y negativa 0,31). En artritis de menos de 16 semanas, sensibilidad 0,85 y especificidad 0,64 para el diagnóstico, con el mejor acuerdo justo en el corte de 6. En consulta habitual, aplicados sin descartar antes otras enfermedades, especificidad de 55% y valor predictivo positivo de 44%.',
      dx_diferencial: 'Cumplieron los criterios 66,7% de los lupus, 50% de las osteoartritis y 37,5% de las artritis psoriásicas en consulta habitual. Los falsos positivos son sobre todo poliartritis de más de 10 articulaciones, a las que les basta un punto más; los falsos negativos, artritis seronegativas con menos de 10 articulaciones.',
      pronostico: 'La mayoría de los mal clasificados quedan a un punto del corte: los falsos positivos tienen una mediana de 7 y los falsos negativos de 5. En la cohorte de artritis muy temprana, cerca de 18% remitió de forma espontánea.',
      algoritmo: [
        'Descartar antes otras artritis',
        'Poliartritis seronegativa: pensar en imitadores',
        'Oligoartritis seronegativa: puede no cumplirlos',
        'Clasificar no es diagnosticar'
      ]
    },
    {
      nombre: 'Artritis reumatoide seronegativa',
      color: '#4a5a6b',
      definicion: 'Artritis reumatoide con factor reumatoide y anti-CCP negativos. Como la serología puntúa hasta 3 de los 6 puntos necesarios, la seronegativa con pocas articulaciones es la que más a menudo queda sin clasificar.',
      epidemiologia: 'En el ensayo ARCTIC, 15% de los pacientes clasificados con los criterios de 2010 eran seronegativos. En la cohorte SAVE, 81,8% de los falsos negativos de los criterios eran seronegativos.',
      criterios_dx: 'Sin serología positiva hacen falta más articulaciones para llegar a 6: por ejemplo, más de 10 articulaciones (5) más reactantes elevados o 6 semanas de evolución. El diagnóstico de artritis reumatoide puede hacerse aunque no se cumplan los criterios de clasificación.',
      pronostico: 'En el ensayo ARCTIC, con tratamiento hasta el objetivo, la actividad, la progresión radiográfica y la remisión a 24 meses fueron parecidas a las de la seropositiva, aunque la respuesta fue más lenta y la inflamación inicial mayor. Los autores concluyen que no es una forma leve y requiere el mismo tratamiento intensivo.',
      algoritmo: [
        'Serología negativa: contar bien las articulaciones',
        'Descartar otras artritis',
        'Tratar igual que la seropositiva'
      ]
    },
    {
      nombre: 'Factores de mal pronóstico',
      color: '#8c3a34',
      definicion: 'Datos que, según la EULAR, señalan al paciente que se beneficia de añadir un biológico o un inhibidor de JAK cuando falla el primer FAME sintético convencional.',
      factores_riesgo: [
        'Actividad moderada o alta persistente pese al FAME convencional',
        'Reactantes de fase aguda altos',
        'Muchas articulaciones tumefactas',
        'Factor reumatoide o anti-CCP positivos, sobre todo a títulos altos',
        'Erosiones tempranas',
        'Fracaso de 2 o más FAME convencionales'
      ],
      tx_farmacologico: 'Si no se alcanza el objetivo con la primera estrategia: sin factores de mal pronóstico, otro FAME sintético convencional (recomendación basada en opinión de expertos); con factores de mal pronóstico, añadir un biológico (evidencia alta) o considerar un inhibidor de JAK tras valorar el riesgo cardiovascular, de cáncer y de trombosis.',
      algoritmo: [
        'Falla el primer FAME convencional',
        '¿Factores de mal pronóstico?',
        'No: otro FAME convencional',
        'Sí: biológico (o JAK valorando riesgos)'
      ]
    },
    {
      nombre: 'Metotrexato: el primer FAME',
      color: '#3f6b52',
      definicion: 'El fármaco antirreumático modificador de la enfermedad (FAME) sintético convencional que ambas guías ponen como base del tratamiento inicial y como ancla de las combinaciones.',
      tx_farmacologico: 'Empezar en cuanto se hace el diagnóstico. EULAR: el metotrexato forma parte de la primera estrategia; con suplemento de ácido fólico puede subirse rápido hasta unos 25 mg una vez a la semana (0,3 mg/kg en una persona de 80 kg; dosis menores en Asia). ACR: en monoterapia es preferible a la hidroxicloroquina, la sulfasalazina, la leflunomida, las combinaciones de FAME convencionales y el biológico o inhibidor de JAK solo; oral mejor que subcutáneo al empezar, y al menos 15 mg a la semana en 4 a 6 semanas. Si no se tolera por vía oral: dividir la dosis en 24 horas, pasar a subcutáneo o subir el ácido fólico o folínico antes de cambiar de fármaco. Si no llega al objetivo por vía oral, pasar a subcutáneo antes de añadir o cambiar.',
      tx_medico: 'Neumopatía leve y estable o hallazgo incidental en la imagen: el ACR mantiene el metotrexato, informando antes del mayor riesgo de neumonitis. Hígado graso con enzimas y función hepática normales y sin fibrosis avanzada: también metotrexato. Nódulos subcutáneos: metotrexato, salvo que progresen con él, en cuyo caso se cambia.',
      complementarios: 'Contraindicado, entre otras situaciones, en la insuficiencia renal importante.',
      algoritmo: [
        'Diagnóstico: empezar ya',
        'Metotrexato oral con ácido fólico',
        'Subir a 15 mg o más en 4 a 6 semanas (hasta unos 25)',
        'Intolerancia o sin objetivo: subcutáneo antes de cambiar'
      ]
    },
    {
      nombre: 'Alternativas al metotrexato: leflunomida, sulfasalazina e hidroxicloroquina',
      color: '#5a6b3e',
      definicion: 'Los FAME sintéticos convencionales para quien no puede tomar metotrexato, y la hidroxicloroquina, que las dos guías tratan de forma distinta.',
      tx_farmacologico: 'Contraindicación o intolerancia temprana al metotrexato: leflunomida (20 mg al día sin dosis de carga) o sulfasalazina (3000 mg al día) como primera estrategia (EULAR). El ACR prefiere el metotrexato a la leflunomida por su flexibilidad de dosis, su menor costo y su papel de ancla. Hidroxicloroquina: la EULAR la considera un FAME débil, porque en un ensayo la sulfasalazina frenó mucho más el daño articular, y la reserva para la enfermedad temprana leve sin factores de mal pronóstico cuando los otros tres no se pueden usar. El ACR, en cambio, la prefiere en el paciente sin tratamiento previo con baja actividad, por su mejor tolerancia. La triple terapia (metotrexato, sulfasalazina e hidroxicloroquina) de inicio no aportó beneficio y sí más efectos adversos según la EULAR; el ACR prefiere el metotrexato solo.',
      algoritmo: [
        'Sin metotrexato: leflunomida o sulfasalazina',
        'Baja actividad sin tratamiento previo (ACR): hidroxicloroquina',
        'La hidroxicloroquina no sustituye al metotrexato',
        'Triple terapia de inicio: no aporta'
      ]
    },
    {
      nombre: 'Glucocorticoides: puente corto y retiro',
      color: '#8a6a2e',
      definicion: 'El uso de glucocorticoides mientras el FAME empieza a hacer efecto. Es el punto en que más difieren las dos guías. Dosis baja: menos de 7,5 mg al día de prednisona; corto plazo: hasta 3 meses.',
      tx_farmacologico: 'EULAR: considerar glucocorticoides a corto plazo al iniciar o cambiar un FAME sintético convencional, en distintas dosis y vías, y reducirlos y suspenderlos tan rápido como se pueda: una dosis única parenteral (como metilprednisolona intramuscular) o una pauta oral con fecha de retiro fijada desde el inicio, dentro de 3 meses. No añadirlos al iniciar un biológico o un inhibidor de JAK. ACR: preferible iniciar el FAME sin glucocorticoides de corto plazo (recomendación condicional) y sin glucocorticoides de 3 meses o más (fuerte), porque su toxicidad supera el beneficio; reconoce que a menudo hacen falta para aliviar los síntomas al principio.',
      tx_medico: 'Brote de una o pocas articulaciones: la infiltración local de glucocorticoide puede bastar. Brote poliarticular persistente: reevaluar el FAME; los glucocorticoides no sustituyen al escalamiento. Si el paciente sigue los glucocorticoides para mantenerse en el objetivo, ambas guías prefieren añadir o cambiar el FAME.',
      pronostico: 'En los ensayos con pauta de retiro fijada, 90% dejó los glucocorticoides; en los registros, cerca de la mitad los sigue tomando de forma crónica. Depender de ellos más de 4 meses es, para la EULAR, fracaso del FAME en curso.',
      algoritmo: [
        'EULAR: puente corto al iniciar un FAME convencional',
        'Retiro planeado en 3 meses o dosis única IM',
        'ACR: mejor sin ellos',
        'Si no se pueden retirar: cambiar el FAME'
      ]
    },
    {
      nombre: 'Tratar hasta el objetivo: metas y vigilancia',
      color: '#3d6470',
      definicion: 'Estrategia de vigilar la actividad con instrumentos validados que incluyan el recuento de articulaciones tumefactas y ajustar el tratamiento hasta llegar a una meta fijada: remisión o baja actividad sostenidas.',
      criterios_dx: 'Remisión ACR/EULAR booleana: articulaciones tumefactas 1 o menos, dolorosas 1 o menos, PCR 1 mg/dL o menos y valoración global del paciente 2 cm o menos sobre 10. Sostenida: 6 meses o más. La baja actividad se define con índices compuestos validados que incluyen el recuento articular.',
      tx_medico: 'Con la enfermedad activa, revisar cada 1 a 3 meses. Ajustar el tratamiento si no hay mejoría a los 3 meses o no se alcanza el objetivo a los 6; se busca una mejoría de al menos 50% de la actividad a los 3 meses. No cambiar de fármaco antes de esos plazos por brotes aislados y pasajeros, salvo por seguridad. El ACR recomienda tratar hasta el objetivo (fuerte en quien no ha recibido biológicos) y propone la baja actividad como objetivo inicial mínimo.',
      tx_farmacologico: 'Con cada revisión sin objetivo se escala según el algoritmo: subir o pasar a subcutáneo el metotrexato, otro FAME convencional o añadir un biológico o un inhibidor de JAK según los factores de mal pronóstico.',
      pronostico: 'Remisión en la enfermedad temprana y baja actividad en la de larga evolución. La fibromialgia acompañante puede impedir la remisión al subir las articulaciones dolorosas y la valoración global: se mira cada componente antes de cambiar.',
      algoritmo: [
        'Fijar el objetivo: remisión o baja actividad',
        'Revisar cada 1 a 3 meses',
        '3 meses sin mejoría o 6 sin objetivo: ajustar',
        'Revisar cada componente antes de cambiar'
      ]
    },
    {
      nombre: 'Fracaso del primer FAME convencional: biológico o inhibidor de JAK',
      color: '#5a4a6b',
      definicion: 'Lo que se hace cuando la primera estrategia no llega al objetivo. Los biológicos son los inhibidores del TNF (adalimumab, certolizumab, etanercept, golimumab, infliximab y sus biosimilares), del receptor de IL-6 (tocilizumab, sarilumab), el abatacept y el rituximab; los inhibidores de JAK, tofacitinib, baricitinib, filgotinib y upadacitinib.',
      tx_farmacologico: 'Con factores de mal pronóstico, añadir un biológico; puede considerarse un inhibidor de JAK valorando sus factores de riesgo. Combinar el biológico o el inhibidor de JAK con un FAME convencional; si no se puede, los inhibidores de la vía de la IL-6 y los de JAK tienen alguna ventaja en monoterapia. Si falla un biológico o un inhibidor de JAK, otro biológico o inhibidor de JAK; tras fallar un inhibidor del TNF o del receptor de IL-6 puede usarse otro mecanismo o un segundo del mismo. El ACR prefiere añadir un biológico o un inhibidor de JAK a pasar a triple terapia, y cambiar de clase a quedarse en la misma. Si dos fármacos son igual de adecuados, el más barato (biosimilar, metotrexato oral).',
      tx_medico: 'Dosis que da la EULAR: tocilizumab intravenoso desde 8 mg/kg en vez de 4, y rituximab 2 × 500 mg o 1 × 1000 mg en vez de 2 × 1000. El rituximab solo tras fallar un inhibidor del TNF, salvo antecedente de linfoma (ACR).',
      pronostico: 'En el ensayo NORD-STAR, el FAME convencional con glucocorticoides no fue inferior al certolizumab o al tocilizumab con metotrexato, y más de 40% de todos los grupos alcanzó la remisión estricta a las 24 semanas.',
      algoritmo: [
        'Sin objetivo con el primer FAME convencional',
        'Con mal pronóstico: añadir biológico (o JAK)',
        'Combinar con FAME convencional',
        'Falla: otro biológico o JAK, mejor de otra clase'
      ]
    },
    {
      nombre: 'Inhibidores de JAK: riesgo cardiovascular, de cáncer y de trombosis',
      color: '#8c3a34',
      definicion: 'Los inhibidores de las cinasas Janus (FAME sintéticos dirigidos). En el ensayo ORAL Surveillance, con pacientes de más de 50 años y factores de riesgo cardiovascular, el tofacitinib tuvo más eventos cardiovasculares mayores y más cánceres que los inhibidores del TNF.',
      factores_riesgo: [
        'Edad de más de 65 años',
        'Tabaquismo actual o previo',
        'Otros factores de riesgo cardiovascular (diabetes, obesidad, hipertensión)',
        'Cáncer actual o previo, salvo cáncer de piel no melanoma tratado',
        'Riesgo de trombosis: infarto o insuficiencia cardiaca, cáncer, trombofilia o trombosis previa, anticonceptivos hormonales combinados o terapia hormonal, cirugía mayor o inmovilidad'
      ],
      tx_farmacologico: 'Pueden usarse tras fallar el primer FAME convencional con factores de mal pronóstico, o tras fallar un biológico, pero antes hay que tener en cuenta estos factores de riesgo, tomados de la Agencia Europea de Medicamentos. Como con los biológicos, vigilar la reactivación de tuberculosis y el herpes zóster; en un subestudio del mismo ensayo hubo además más infecciones que con el inhibidor del TNF.',
      algoritmo: [
        'Antes de un JAK: edad, tabaco, riesgo cardiovascular',
        'Cáncer previo y riesgo de trombosis',
        'Con factores de riesgo: preferir biológico',
        'Vigilar tuberculosis, zóster e infecciones'
      ]
    },
    {
      nombre: 'Desescalar en remisión sostenida',
      color: '#3f6b52',
      definicion: 'Reducir la dosis o espaciar los FAME en el paciente que se mantiene en el objetivo. Las dos guías piden mantener al menos un FAME.',
      tx_farmacologico: 'EULAR: una vez suspendidos los glucocorticoides y con remisión sostenida, puede considerarse reducir la dosis o alargar el intervalo de los FAME; suspenderlos por completo no se aconseja, porque la mayoría acaba con un brote. ACR, con el objetivo mantenido al menos 6 meses: mejor seguir con las dosis actuales que reducir, mejor reducir que retirar de forma gradual, y mejor retirar de forma gradual que de golpe. En triple terapia se retira primero la sulfasalazina; con metotrexato más biológico o inhibidor de JAK, primero el metotrexato, aunque algunos anticuerpos monoclonales necesitan el metotrexato para evitar anticuerpos contra el fármaco.',
      pronostico: 'La mayoría de los que tienen un brote tras reducir la dosis vuelven a un buen control al recuperar la dosis original.',
      algoritmo: [
        'Glucocorticoides ya suspendidos',
        'Remisión sostenida 6 meses o más',
        'Reducir o espaciar, no suspender todo',
        'Brote: volver a la dosis previa'
      ]
    },
    {
      nombre: 'Comorbilidades que cambian la elección del fármaco',
      color: '#6b5a3e',
      definicion: 'Situaciones en que la guía del ACR recomienda un fármaco concreto o evitar otro. Todas son recomendaciones condicionales con evidencia muy baja, salvo las de hepatitis B, que son fuertes.',
      tx_farmacologico: 'Hepatitis B: antiviral profiláctico al iniciar rituximab con anti-HBc positivo (sea cual sea el HBsAg), y al iniciar cualquier biológico o inhibidor de JAK con anti-HBc y HBsAg positivos; con anti-HBc positivo y HBsAg negativo, sin rituximab, basta vigilar carga viral y enzimas. Insuficiencia cardiaca en clase III o IV de la NYHA: biológico distinto de un inhibidor del TNF, o cambiarlo si la insuficiencia aparece con él. Linfoma previo para el que el rituximab está aprobado: rituximab. Infección grave en los 12 meses previos: añadir FAME convencionales antes que un biológico o un inhibidor de JAK, y no subir los glucocorticoides. Micobacterias no tuberculosas pulmonares: glucocorticoide a la dosis más baja posible, FAME convencionales y, si hace falta un biológico, abatacept. Hipogammaglobulinemia persistente sin infección con rituximab en el objetivo: seguir con él.',
      complementarios: 'Antes de un biológico o un inhibidor de JAK, conocer el estado frente a la hepatitis B (anti-HBc y HBsAg); el paciente en riesgo de reactivación se lleva junto con hepatología.',
      algoritmo: [
        'Hepatitis B: anti-HBc y HBsAg antes de empezar',
        'Insuficiencia cardiaca III-IV: sin anti-TNF',
        'Linfoma previo: rituximab',
        'Infección grave reciente: FAME convencional'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La artritis reumatoide se sigue en consulta, idealmente por reumatología, con revisiones cada 1 a 3 meses mientras está activa y con un objetivo explícito. Las decisiones se comparten con el paciente y tienen en cuenta la actividad, la seguridad, las comorbilidades, el daño estructural y el costo.',
    parametros: [
      'Articulaciones tumefactas y dolorosas',
      'PCR o VSG',
      'Valoración global del paciente',
      'Mejoría a los 3 meses y objetivo a los 6',
      'Dosis y fecha de retiro de los glucocorticoides',
      'Factores de riesgo antes de un inhibidor de JAK'
    ],
    criterios_uci_general: 'Infección grave en un paciente con biológico, inhibidor de JAK o glucocorticoides: el ACR define infección grave como la que requiere antibiótico intravenoso u hospitalización, y en los 12 meses siguientes prefiere los FAME convencionales.',
    criterios_tips_general: 'Hepatitis B: estudiar anti-HBc y HBsAg antes de un biológico o un inhibidor de JAK. Insuficiencia cardiaca avanzada: evitar los inhibidores del TNF. Fibromialgia acompañante: puede subir las articulaciones dolorosas y la valoración global sin que la artritis esté activa. Neumopatía leve y estable: el metotrexato sigue siendo una opción, informando del riesgo de neumonitis.',
    criterios_trasplante_general: 'Cambio de estrategia: sin mejoría a los 3 meses, sin objetivo a los 6, o glucocorticoides que no se pueden retirar más allá de 4 meses.',
    prevencion: 'Empezar el FAME en cuanto se diagnostica, retirar pronto los glucocorticoides y no suspender todos los FAME en remisión: la retirada completa lleva al brote en la mayoría.'
  }
};

export const compCites = {
  'Criterios de clasificación ACR/EULAR 2010': {
    definicion: [3, 4], epidemiologia: [7], clinica: [4, 5], criterios_dx: [3, 4, 5], laboratorio: [4, 5], dx_diferencial: [4]
  },
  'Rendimiento de los criterios y enfermedades que los cumplen': {
    definicion: [5], criterios_dx: [5, 6, 7], dx_diferencial: [6, 7], pronostico: [6]
  },
  'Artritis reumatoide seronegativa': {
    definicion: [5], epidemiologia: [6, 8], criterios_dx: [5, 6], pronostico: [8]
  },
  'Factores de mal pronóstico': {
    definicion: [1], factores_riesgo: [1], tx_farmacologico: [1]
  },
  'Metotrexato: el primer FAME': {
    definicion: [1, 2], tx_farmacologico: [1, 2], tx_medico: [2], complementarios: [1]
  },
  'Alternativas al metotrexato: leflunomida, sulfasalazina e hidroxicloroquina': {
    definicion: [1, 2], tx_farmacologico: [1, 2]
  },
  'Glucocorticoides: puente corto y retiro': {
    definicion: [1], tx_farmacologico: [1, 2], tx_medico: [1, 2], pronostico: [1]
  },
  'Tratar hasta el objetivo: metas y vigilancia': {
    definicion: [1, 2], criterios_dx: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2], pronostico: [1]
  },
  'Fracaso del primer FAME convencional: biológico o inhibidor de JAK': {
    definicion: [1, 2], tx_farmacologico: [1, 2], tx_medico: [1, 2], pronostico: [1]
  },
  'Inhibidores de JAK: riesgo cardiovascular, de cáncer y de trombosis': {
    definicion: [1], factores_riesgo: [1], tx_farmacologico: [1]
  },
  'Desescalar en remisión sostenida': {
    definicion: [1, 2], tx_farmacologico: [1, 2], pronostico: [1]
  },
  'Comorbilidades que cambian la elección del fármaco': {
    definicion: [2], tx_farmacologico: [2], complementarios: [2]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan ante una artritis inflamatoria';
export const estigmas = [
  { s: 'Tumefacción de metacarpofalángicas, interfalángicas proximales o muñecas', p: 'Afectación de articulaciones pequeñas', desc: 'Pesan más que las grandes en los criterios de 2010.' },
  { s: 'Más de 10 articulaciones afectadas', p: 'Poliartritis', desc: 'Suma 5 puntos por sí sola; también es la causa más frecuente de falsos positivos.' },
  { s: 'Factor reumatoide o anti-CCP más de 3 veces el límite', p: 'Serología positiva alta', desc: '3 puntos y factor de mal pronóstico.' },
  { s: 'Erosiones típicas en la radiografía', p: 'Artritis reumatoide establecida', desc: 'Clasifican sea cual sea la puntuación.' },
  { s: 'Afectación de interfalángicas distales o de la base del pulgar', p: 'Osteoartritis', desc: 'Esas articulaciones no cuentan en los criterios.' },
  { s: 'Nódulos subcutáneos', p: 'Artritis reumatoide con nódulos', desc: 'Si progresan con metotrexato, el ACR propone cambiarlo.' },
  { s: 'Rigidez matutina prolongada', p: 'Inflamación articular', desc: 'No distingue entre artritis inflamatorias y no entra en los criterios.' },
  { s: 'Artritis en un paciente con lupus o psoriasis', p: 'Imitador que puede cumplir los criterios', desc: 'En consulta habitual los cumplieron 66,7% de los lupus y 37,5% de las artritis psoriásicas.' }
];

export const escalaRefs = {
  'Criterios de clasificación ACR/EULAR 2010 (calculadora disponible)': [3, 4, 5],
  'Remisión booleana y plazos del tratamiento hasta el objetivo (calculadora disponible)': [1, 2],
  'Factores de mal pronóstico de la EULAR': [1],
  'Rendimiento de los criterios de 2010': [5, 6, 7],
  'EULAR 2022 frente a ACR 2021: dónde difieren': [1, 2]
};

export const escalaCalc = {
  'Criterios de clasificación ACR/EULAR 2010 (calculadora disponible)': 'acrEular2010',
  'Remisión booleana y plazos del tratamiento hasta el objetivo (calculadora disponible)': 'remisionArBooleana'
};

export const compGroups = [
  { title: 'Diagnóstico y clasificación', items: ['Criterios de clasificación ACR/EULAR 2010', 'Rendimiento de los criterios y enfermedades que los cumplen', 'Artritis reumatoide seronegativa', 'Factores de mal pronóstico'] },
  { title: 'Tratamiento inicial', items: ['Metotrexato: el primer FAME', 'Alternativas al metotrexato: leflunomida, sulfasalazina e hidroxicloroquina', 'Glucocorticoides: puente corto y retiro', 'Tratar hasta el objetivo: metas y vigilancia'] },
  { title: 'Escalamiento y situaciones especiales', items: ['Fracaso del primer FAME convencional: biológico o inhibidor de JAK', 'Inhibidores de JAK: riesgo cardiovascular, de cáncer y de trombosis', 'Desescalar en remisión sostenida', 'Comorbilidades que cambian la elección del fármaco'] }
];

export const complicacionesIntro = 'Las cuatro primeras fichas son el diagnóstico: los criterios de 2010, lo que rinden, la artritis seronegativa y los factores de mal pronóstico. Las cuatro siguientes, el tratamiento inicial: metotrexato, sus alternativas, los glucocorticoides y el tratamiento hasta el objetivo. Las cuatro últimas, el escalamiento: biológicos e inhibidores de JAK, el riesgo de estos últimos, la desescalada y las comorbilidades que cambian la elección. FAME: fármaco antirreumático modificador de la enfermedad.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo preocuparse',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención del daño'
};

export const diagnosticoIntro = 'La artritis reumatoide se sospecha ante una artritis inflamatoria con tumefacción de articulaciones pequeñas, y se clasifica con los criterios ACR/EULAR de 2010 una vez descartada otra enfermedad que la explique mejor. Son criterios de clasificación: rinden mejor que los de 1987 en la enfermedad temprana, pero no sustituyen el juicio clínico.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ARTRITIS REUMATOIDE', color: '#7a3b4f', target: 'definicion' },
  branches: [
    { title: 'Clasificar', sub: 'Criterios ACR/EULAR 2010', color: '#7a3b4f', target: 'diagnostico', leaves: [
      { title: '6 o más sobre 10', sub: 'Artritis reumatoide definida', color: '#7a3b4f', target: 'clasificacion' },
      { title: 'Seronegativa', sub: 'Puede no cumplirlos', color: '#4a5a6b', target: 'complicaciones' }
    ] },
    { title: 'Empezar', sub: 'Metotrexato en cuanto se diagnostica', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Glucocorticoides', sub: 'EULAR: puente corto; ACR: mejor sin', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Objetivo', sub: '3 meses mejoría; 6 meses meta', color: '#3d6470', target: 'clasificacion' }
    ] },
    { title: 'Escalar', sub: 'Según factores de mal pronóstico', color: '#5a4a6b', target: 'complicaciones', leaves: [
      { title: 'Biológico', sub: 'Con FAME convencional', color: '#5a4a6b', target: 'complicaciones' },
      { title: 'Inhibidor de JAK', sub: 'Valorar riesgos antes', color: '#8c3a34', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [4, 5], no_invasivos: [4, 5], imagen: [4, 5] };
export const clasificacionCite = [1, 2, 3, 4, 5];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
