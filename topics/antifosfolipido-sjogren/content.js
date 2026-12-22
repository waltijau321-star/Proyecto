// topics/antifosfolipido-sjogren/content.js - Síndrome antifosfolípido y síndrome de Sjögren
// (módulo 114, Reumatología).
//
// Fuentes, leídas de punta a punta antes de escribir:
//   [1] Tektonidou 2019, recomendaciones EULAR de manejo del síndrome antifosfolípido en adultos
//       (9 páginas): recuadro 1 (títulos y perfiles de riesgo), principios generales, tabla 1 y el
//       texto de las 12 recomendaciones.
//   [2] Ramos-Casals 2020, recomendaciones EULAR de manejo del síndrome de Sjögren con tratamientos
//       tópicos y sistémicos (16 páginas): tabla 1 (recomendaciones), tabla 2 (glosario y
//       definiciones), figura 1 (algoritmo de la boca seca, leída en la página renderizada), figura 3
//       (algoritmos por órgano y dosis) y el texto.
//   [3] Shiboski 2017, criterios de clasificación ACR/EULAR 2016 del síndrome de Sjögren primario,
//       leídos en PubMed Central (PMC5650478): tabla 3, con los criterios de inclusión y exclusión.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "Definite APS, fulfilling at least one clinical and one laboratory criteria of the updated
//     Sapporo classification criteria"; "The presence of aPL in asymptomatic individuals or patients
//     with SLE does not confirm the diagnosis of APS".
//   - [1] Recuadro 1: perfil de alto riesgo = anticoagulante lúpico, positividad doble o triple, o
//     títulos altos persistentes, en 2 o más ocasiones separadas al menos 12 semanas.
//   - [1] 4B y 6C: "Rivaroxaban should not be used in patients with triple aPL positivity"; "we do not
//     recommend use of DOACs in patients with definite APS and arterial events".
//   - [2] Figura 1: flujo no estimulado de menos de 0,1 ml/min, luego estimulado: más de 0,7 leve, 0,1
//     a 0,7 moderada, menos de 0,1 grave.
//   - [3] Tabla 3: puntuación de 4 o más con biopsia (3), anti-SSA/Ro (3), tinción ocular (1),
//     Schirmer (1) y flujo no estimulado (1).
// Lo que NO se escribe por falta de fuente: la tabla de los criterios de Sapporo actualizados (Miyakis
// 2006) y los criterios ACR/EULAR 2023 del SAF (ninguno está en PubMed Central ni en Bibliografia/; la
// EULAR solo resume la regla de "un criterio clínico y uno de laboratorio"); criterios del SAF
// catastrófico; la tabla completa del ESSDAI; la epidemiología del SAF. El SAF dentro del lupus está en
// `lupus-eritematoso-sistemico`, y la trombofilia como estudio de laboratorio, en
// `coagulacion-trombofilias`.

export const meta = {
  id: 'antifosfolipido-sjogren',
  titulo: 'Síndrome antifosfolípido y síndrome de Sjögren',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#3d6470'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>síndrome antifosfolípido</strong> (SAF) es una enfermedad autoinmune sistémica con manifestaciones <strong>vasculares</strong> (trombosis venosa y arterial) y <strong>obstétricas</strong>, mediadas por los anticuerpos antifosfolípido: el anticoagulante lúpico, la anticardiolipina y la anti-β2-glicoproteína I. Puede ser primario o asociado a otra enfermedad autoinmune, sobre todo el lupus. Lo que decide la intensidad del tratamiento es el <strong>perfil de anticuerpos</strong>: tipo, número, título y persistencia.</p>
<p style="margin:0;">El <strong>síndrome de Sjögren</strong> es una enfermedad autoinmune sistémica con infiltración linfocítica focal de las glándulas exocrinas. Lo domina la tríada de <strong>sequedad, fatiga y dolor</strong>, pero su pronóstico lo deciden la <strong>afectación sistémica</strong> y el <strong>linfoma</strong>, que aparece en 2 a 5% de los pacientes. La sequedad se trata con medidas tópicas; los fármacos sistémicos se reservan para la enfermedad sistémica activa.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 (enfermedad autoinmune sistémica, trombosis y morbilidad obstétrica, perfil de anticuerpos).
export const definicionCite = [1];
export const bibliografia = [
  'Tektonidou MG, Andreoli L, Limper M, Amoura Z, Cervera R, Costedoat-Chalumeau N, et al. EULAR recommendations for the management of antiphospholipid syndrome in adults. Ann Rheum Dis. 2019;78(10):1296-1304. doi:10.1136/annrheumdis-2019-215213',
  'Ramos-Casals M, Brito-Zerón P, Bombardieri S, Bootsma H, De Vita S, Dörner T, et al. EULAR recommendations for the management of Sjögren\'s syndrome with topical and systemic therapies. Ann Rheum Dis. 2020;79(1):3-18. doi:10.1136/annrheumdis-2019-216114',
  'Shiboski CH, Shiboski SC, Seror R, Criswell LA, Labetoulle M, Lietman TM, et al. 2016 American College of Rheumatology/European League Against Rheumatism Classification Criteria for Primary Sjögren\'s Syndrome: A Consensus and Data-Driven Methodology Involving Three International Patient Cohorts. Arthritis Rheumatol. 2017;69(1):35-45. doi:10.1002/art.39859'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pensar en estas enfermedades',
      tituloB: 'Qué decide el tratamiento',
      compensada: 'SAF: una trombosis venosa o arterial (sobre todo un ictus) sin otra explicación, abortos espontáneos precoces recurrentes, pérdidas fetales tardías o un parto prematuro por preeclampsia grave o insuficiencia placentaria; también un hallazgo de anticuerpos antifosfolípido en un lupus. Sjögren: sequedad de boca y de ojos de más de 3 meses, fatiga y dolor musculoesquelético en una mujer de mediana edad, o una manifestación sistémica (púrpura, neuropatía, enfermedad pulmonar intersticial, hipopotasemia) con anti-Ro positivos.',
      descompensada: 'SAF: primero, si hay un evento (trombosis venosa, arterial u obstétrica) o solo anticuerpos; segundo, el perfil de anticuerpos (alto o bajo riesgo, y si hay triple positividad); tercero, si la trombosis fue provocada o no. Sjögren: si el problema es la sequedad (y entonces cuánta función glandular queda), la fatiga y el dolor, o una afectación sistémica activa medida con el ESSDAI; y si hay linfoma.'
    },
    laboratorio: [
      { prueba: 'Anticoagulante lúpico (método de la ISTH)', utilidad: 'Es el anticuerpo antifosfolípido más ligado a la trombosis: su sola presencia persistente ya es un perfil de alto riesgo.' },
      { prueba: 'Anticardiolipina IgG e IgM', utilidad: 'Título medio o alto: más de 40 unidades GPL o MPL, o por encima del percentil 99, con un ELISA estandarizado. A título bajo o medio y aislada, sobre todo si es transitoria, es un perfil de bajo riesgo.' },
      { prueba: 'Anti-β2-glicoproteína I IgG e IgM', utilidad: 'Título medio o alto: por encima del percentil 99 con un ELISA estandarizado. Con anticoagulante lúpico y anticardiolipina forma la triple positividad, que contraindica el rivaroxabán.' },
      { prueba: 'Repetición de los antifosfolípidos a las 12 semanas', utilidad: 'El perfil de alto riesgo exige positividad en 2 o más ocasiones separadas al menos 12 semanas. Una positividad aislada y transitoria no confirma nada.' },
      { prueba: 'Anticuerpos anti-Ro/SSA', utilidad: 'El autoanticuerpo más específico del Sjögren y uno de los dos criterios de más peso (3 puntos). Los ANA son los más frecuentes. Los anti-La/SSB sin anti-Ro ya no cuentan en los criterios de 2016.' },
      { prueba: 'Crioglobulinas y complemento (C3 y C4)', utilidad: 'Los principales marcadores pronósticos del Sjögren. Las crioglobulinas orientan a la vasculitis crioglobulinémica, donde el rituximab tiene su mejor indicación.' }
    ],
    no_invasivos: [
      { metodo: 'Flujo salival total no estimulado', interpretacion: 'Se mide antes de tratar la boca seca, porque la sensación subjetiva no coincide con la función real. Es además un criterio de clasificación del Sjögren (1 punto).', cutoff: '0,1 ml/min o menos: criterio de clasificación; menos de 0,1 ml/min: medir el flujo estimulado' },
      { metodo: 'Flujo salival total estimulado', interpretacion: 'Gradúa la disfunción glandular cuando el no estimulado es bajo, y eso decide el tratamiento de la boca seca.', cutoff: 'Más de 0,7 ml/min leve; 0,1 a 0,7 moderada; menos de 0,1 grave' },
      { metodo: 'Prueba de Schirmer', interpretacion: 'Mide la secreción lagrimal. Criterio de clasificación del Sjögren (1 punto).', cutoff: '5 mm en 5 minutos o menos, en al menos un ojo' },
      { metodo: 'Puntuación de tinción ocular (OSS) o de van Bijsterveld', interpretacion: 'Mide el daño de la superficie ocular. Criterio de clasificación (1 punto) y, con el índice OSDI, la forma de graduar la sequedad ocular grave.', cutoff: 'OSS de 5 o más (o van Bijsterveld de 4 o más) en al menos un ojo' }
    ],
    imagen: [
      { modalidad: 'Biopsia de glándula salival menor labial', hallazgos: 'Sialoadenitis linfocítica focal con un índice de focos de 1 o más por 4 mm², leída por un patólogo con experiencia. Es, con los anti-Ro, el criterio de más peso del Sjögren (3 puntos).' },
      { modalidad: 'Gammagrafía salival', hallazgos: 'Puede considerarse para valorar la función glandular cuando la medición de los flujos no basta; no forma parte de los criterios de 2016.' },
      { modalidad: 'Ecografía articular en el Sjögren', hallazgos: 'Ante la duda entre artralgia y artritis, apoya el diagnóstico de inflamación articular objetiva, que cambia el tratamiento.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Este perfil de antifosfolípidos es de alto riesgo y qué hago con él?</strong>: el perfil y la profilaxis, del portador a la trombosis arterial. <strong>¿Qué hago en el embarazo?</strong>: el SAF obstétrico. <strong>¿Se clasifica como Sjögren?</strong>: los criterios ACR/EULAR 2016. <strong>¿Cómo trato la boca seca?</strong>: la función salival. <strong>¿Está activa la enfermedad sistémica?</strong>: el ESSDAI.',
    escalas: [
      { nombre: 'Perfil de antifosfolípidos y tratamiento del SAF (calculadora disponible)', componentes: 'Recuadro 1 y recomendaciones 1 a 7 de la EULAR 2019 de SAF.', formula: 'Alto riesgo: anticoagulante lúpico, positividad doble o triple, o títulos altos persistentes (2 o más ocasiones, al menos 12 semanas). Bajo riesgo: anticardiolipina o anti-β2-glicoproteína I aisladas a título bajo o medio. Sin trombosis: aspirina a dosis baja según el perfil. Primera trombosis venosa: antivitamina K con INR de 2 a 3. Primera trombosis arterial: antivitamina K con INR de 2 a 3 o de 3 a 4, o de 2 a 3 con aspirina.', interpretacion: 'El rivaroxabán no se usa en la triple positividad, y ningún anticoagulante oral directo en la trombosis arterial. La duración tras una trombosis venosa depende de si fue provocada.' },
      { nombre: 'SAF y embarazo', componentes: 'Recomendaciones 8 a 11 de la EULAR 2019 de SAF.', formula: 'Perfil de alto riesgo sin antecedentes: aspirina. 3 o más abortos de menos de 10 semanas o una pérdida fetal de 10 semanas o más: aspirina con heparina profiláctica. Parto de menos de 34 semanas por preeclampsia grave, eclampsia o insuficiencia placentaria: aspirina sola o con heparina profiláctica. SAF trombótico: aspirina con heparina a dosis terapéutica.', interpretacion: 'La aspirina, mejor desde antes de la concepción; la heparina (preferible la de bajo peso), en cuanto se confirma el embarazo. Si se usó heparina profiláctica, se mantiene 6 semanas después del parto.' },
      { nombre: 'Criterios de clasificación ACR/EULAR 2016 del Sjögren (calculadora disponible)', componentes: 'Tabla 3 de Shiboski 2017.', formula: 'Entrada: un síntoma de sequedad ocular u oral (5 preguntas) o sospecha por un dominio del ESSDAI. Puntos: sialoadenitis linfocítica focal con índice de 1 o más, 3; anti-Ro/SSA, 3; OSS de 5 o más (o van Bijsterveld de 4 o más) en un ojo, 1; Schirmer de 5 mm en 5 minutos o menos en un ojo, 1; flujo no estimulado de 0,1 ml/min o menos, 1.', interpretacion: 'Se clasifica con 4 puntos o más y sin ninguna exclusión: radioterapia de cabeza y cuello, hepatitis C activa con PCR positiva, sida, sarcoidosis, amiloidosis, enfermedad injerto contra huésped y enfermedad relacionada con IgG4. Sensibilidad de 96% y especificidad de 95% en la validación. Son criterios para estudios, no para diagnosticar.' },
      { nombre: 'Función salival y tratamiento de la boca seca (calculadora disponible)', componentes: 'Recomendaciones 1 y 2 y figura 1 de la EULAR 2020 del Sjögren.', formula: 'Flujo no estimulado; si es de menos de 0,1 ml/min, flujo estimulado. Más de 0,7 ml/min: disfunción normal o leve. 0,1 a 0,7: moderada. Menos de 0,1: grave.', interpretacion: 'Leve: estimulación no farmacológica (caramelos ácidos sin azúcar, xilitol, chicle sin azúcar). Moderada: estimulación farmacológica con pilocarpina o cevimelina. Grave: sustitutos de la saliva y gel de fluoruro sódico de pH neutro contra la caries. Sin respuesta: mucolíticos o coleréticos de rescate.' },
      { nombre: 'Actividad sistémica del Sjögren (ESSDAI)', componentes: 'Tabla 2 de la EULAR 2020 del Sjögren. La tabla completa del ESSDAI no está en las fuentes del tema.', formula: 'Enfermedad sistémica activa: clinESSDAI de 1 o más. Actividad baja: ESSDAI de 1 a 4; moderada: 5 a 13; alta: 14 o más. Grave: ESSDAI de más de 14 o actividad alta en un dominio que la tiene definida. Respuesta: un descenso de 3 puntos o más.', interpretacion: 'Los tratamientos sistémicos se consideran sobre todo con actividad al menos moderada en un dominio clínico o global (más de 5). Hay manifestaciones que el ESSDAI no recoge: el bloqueo cardíaco congénito por anti-Ro, el Raynaud, la hipertensión pulmonar, la pleuritis y la pericarditis.' },
      { nombre: 'Dosis de la EULAR del Sjögren', componentes: 'Texto y figura 3 de la EULAR 2020 del Sjögren.', formula: 'Hidroxicloroquina 200 mg/día. Glucocorticoide: pulsos de metilprednisolona y luego 0,5 mg/kg/día o menos en lo grave; menos de 0,5 mg/kg/día en lo moderado; objetivo de retirarlo o de 5 mg/día o menos. Rituximab 1 g cada 15 días, 2 dosis. Ciclofosfamida en pulsos de 0,5 g cada 15 días, hasta 6. Belimumab 10 mg/kg en las semanas 0, 2 y 4 y luego cada 4. Inmunoglobulina IV 0,4 a 2 g/kg en 5 días. AINE durante 7 a 10 días como máximo.', interpretacion: 'Ningún inmunosupresor ha mostrado ser mejor que otro: se eligen por el perfil de seguridad. El rituximab y el belimumab no tienen licencia para el Sjögren y su uso depende de cada país.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Síndrome antifosfolípido',
      color: '#3d6470',
      definicion: 'Enfermedad autoinmune sistémica con manifestaciones vasculares y obstétricas mediadas por los anticuerpos antifosfolípido: anticoagulante lúpico, anticardiolipina y anti-β2-glicoproteína I. El SAF definido cumple al menos un criterio clínico y uno de laboratorio de los criterios de Sapporo actualizados. Puede ser primario o asociado a otra enfermedad autoinmune, sobre todo el lupus.',
      fisiopatologia: 'Los anticuerpos antifosfolípido orquestan mecanismos trombóticos e inflamatorios que dan trombosis en cualquier lecho, venoso o arterial, y complicaciones del embarazo. El tipo de anticuerpo, la positividad doble o triple, el título y la persistencia forman el perfil que decide el riesgo de eventos.',
      factores_riesgo: [
        'Perfil de antifosfolípidos de alto riesgo: anticoagulante lúpico, positividad doble o triple, títulos altos persistentes',
        'Lupus u otra enfermedad autoinmune sistémica a la vez',
        'Antecedente de trombosis o de SAF obstétrico',
        'Factores de riesgo cardiovascular tradicionales'
      ],
      clinica: 'Las manifestaciones más comunes son la enfermedad tromboembólica venosa, el ictus, los abortos espontáneos precoces recurrentes y las pérdidas tardías del embarazo. Rara vez aparece una trombosis de varios órganos a la vez, potencialmente mortal: el SAF catastrófico. Hay manifestaciones fuera de los criterios, como la trombocitopenia, la valvulopatía y la nefropatía por antifosfolípidos.',
      criterios_dx: 'Se define con al menos un criterio clínico (vascular u obstétrico) y uno de laboratorio de los criterios de Sapporo actualizados. Los anticuerpos antifosfolípido en una persona asintomática o en un lupus no confirman el diagnóstico, aunque sí pueden aumentar el riesgo de trombosis o de complicaciones del embarazo. La tabla de los criterios de Sapporo y los criterios ACR/EULAR 2023 no se reproducen aquí: ninguna fuente abierta del tema los trae.',
      laboratorio: 'Anticoagulante lúpico según la ISTH; anticardiolipina IgG e IgM (título medio o alto: más de 40 GPL o MPL, o por encima del percentil 99) y anti-β2-glicoproteína I IgG e IgM (por encima del percentil 99), con ELISA estandarizado. Repetir a las 12 semanas como mínimo para confirmar la persistencia.',
      dx_diferencial: 'Ante una trombosis, y sobre todo ante una recurrencia pese al tratamiento, buscar otras causas: los factores de riesgo cardiovascular, el cáncer, otros estados trombofílicos y la falta de adherencia a la anticoagulación.',
      tx_medico: 'Para todos: control estricto de los factores de riesgo cardiovascular (dejar de fumar, hipertensión, dislipemia, diabetes, actividad física), cribado de los factores de riesgo de trombosis venosa y heparina de bajo peso en las situaciones de alto riesgo (cirugía, hospitalización, inmovilización prolongada, puerperio). Educación sobre la adherencia a la antivitamina K, el control del INR, el puenteo perioperatorio, los anticonceptivos, el embarazo y la terapia hormonal de la menopausia.',
      tx_farmacologico: 'Sin trombosis: aspirina a dosis baja (75 a 100 mg/día) según el perfil y el contexto. Tras una trombosis: antivitamina K, con INR de 2 a 3 en la venosa y de 2 a 3 o de 3 a 4 en la arterial. El rivaroxabán no se usa en la triple positividad y ningún anticoagulante oral directo en la trombosis arterial. En el embarazo: aspirina con heparina según el antecedente.',
      seguimiento_ambulatorio: 'Control estrecho del INR, sobre todo al empezar la antivitamina K o al puentear con heparina, con autocontrol si ayuda. Revisar la adherencia antes de considerar un fallo del tratamiento.',
      pronostico: 'El riesgo de trombosis y de complicaciones obstétricas depende del perfil de antifosfolípidos, de la coexistencia de un lupus, de los eventos previos y de los factores de riesgo cardiovascular. La evidencia de alta calidad es escasa y muchas recomendaciones descansan en estudios observacionales o en la opinión de expertos.',
      algoritmo: [
        '¿Evento trombótico u obstétrico, o solo anticuerpos?',
        'Anticoagulante lúpico, anticardiolipina y anti-β2-glicoproteína I',
        'Repetir a las 12 semanas: ¿persisten?',
        'Perfil de alto o bajo riesgo; ¿triple positividad?',
        'Sin trombosis: aspirina según el perfil',
        'Con trombosis: antivitamina K; nada de rivaroxabán si es triple positivo'
      ]
    },
    {
      nombre: 'Anticuerpos antifosfolípido sin trombosis',
      color: '#3b6b7a',
      definicion: 'Personas con anticuerpos antifosfolípido que no cumplen ningún criterio clínico vascular u obstétrico del SAF: el portador asintomático y el paciente con lupus sin trombosis ni complicaciones del embarazo. Por extensión, la mujer con antecedente solo de SAF obstétrico fuera del embarazo, en quien se trata de prevenir la primera trombosis.',
      fisiopatologia: 'La presencia de los anticuerpos no confirma el SAF, pero según su perfil aumenta el riesgo de una primera trombosis o de complicaciones del embarazo.',
      factores_riesgo: [
        'Anticoagulante lúpico persistente',
        'Positividad doble o triple',
        'Títulos altos persistentes',
        'Lupus u otra enfermedad autoinmune a la vez',
        'Factores de riesgo cardiovascular tradicionales'
      ],
      clinica: 'Por definición, sin trombosis. El hallazgo suele venir de un estudio por lupus, por un tiempo de coagulación prolongado o por un antecedente obstétrico.',
      criterios_dx: 'Anticuerpos antifosfolípido positivos sin ningún criterio clínico vascular u obstétrico del SAF. Lo que importa es clasificar el perfil: alto riesgo con anticoagulante lúpico, positividad doble o triple, o títulos altos persistentes, en 2 o más ocasiones separadas al menos 12 semanas; bajo riesgo con anticardiolipina o anti-β2-glicoproteína I aisladas a título bajo o medio, sobre todo si son transitorias.',
      laboratorio: 'Los tres anticuerpos, con la definición de título medio o alto de la EULAR (anticardiolipina de más de 40 GPL o MPL o por encima del percentil 99; anti-β2-glicoproteína I por encima del percentil 99), repetidos a las 12 semanas o más.',
      tx_medico: 'Control estricto de los factores de riesgo cardiovascular, sobre todo con perfil de alto riesgo, y heparina de bajo peso a dosis profiláctica en la cirugía, la hospitalización, la inmovilización prolongada y el puerperio.',
      tx_farmacologico: 'Portador asintomático con perfil de alto riesgo: aspirina a dosis baja, 75 a 100 mg/día (recomendada, 2a/B). Lupus sin trombosis ni complicaciones del embarazo: aspirina con perfil de alto riesgo (recomendada, 2a/B); con perfil de bajo riesgo, puede considerarse (2b/C). Antecedente solo de SAF obstétrico, fuera del embarazo: aspirina tras valorar el riesgo y el beneficio (2b/B). Embarazada con perfil de alto riesgo sin antecedentes: aspirina durante el embarazo (5/D).',
      pronostico: 'En un metaanálisis de estudios observacionales, la aspirina a dosis baja redujo a la mitad el riesgo de una primera trombosis en los portadores asintomáticos, la mayoría con perfil de alto riesgo. En el lupus con perfil de alto riesgo el efecto fue de magnitud parecida y sin hemorragias mayores.',
      algoritmo: [
        'Anticuerpos positivos sin evento clínico',
        'Repetir a las 12 semanas',
        '¿Perfil de alto riesgo?',
        'Alto riesgo: aspirina 75 a 100 mg/día',
        'Bajo riesgo con lupus: puede considerarse',
        'Heparina profiláctica en cirugía, inmovilización y puerperio'
      ]
    },
    {
      nombre: 'Trombosis venosa en el SAF',
      color: '#4a5f8a',
      definicion: 'Primera trombosis venosa, o su recurrencia, en un paciente con SAF definido. Es una de las manifestaciones más comunes del síndrome.',
      factores_riesgo: [
        'Perfil de antifosfolípidos de alto riesgo repetido',
        'Triple positividad',
        'Interrupciones de la anticoagulación o INR bajo',
        'Falta de adherencia a la antivitamina K'
      ],
      clinica: 'La de cualquier trombosis venosa profunda o embolia pulmonar. Lo que la distingue es el contexto: un SAF definido, y si el evento fue provocado o no, porque eso decide la duración.',
      criterios_dx: 'SAF definido (al menos un criterio clínico y uno de laboratorio de Sapporo actualizados) con una trombosis venosa. Se clasifica como provocada o no provocada, y en la recurrencia se comprueba si el INR estaba en rango.',
      laboratorio: 'El perfil de antifosfolípidos, sobre todo si hay triple positividad, porque cambia el anticoagulante. INR frecuente con la antivitamina K, objetivo de 2 a 3.',
      tx_medico: 'Educar sobre la adherencia a la antivitamina K y medir el INR con frecuencia. No cambiar a un anticoagulante oral directo por mala adherencia o por la carga de los controles del INR.',
      tx_farmacologico: 'Heparina no fraccionada o de bajo peso al principio, puente con antivitamina K y luego antivitamina K con INR de 2 a 3 (1b/B); un objetivo de 3 a 4 no añadió beneficio. Rivaroxabán no en la triple positividad (1b/B); un anticoagulante oral directo puede considerarse si no se alcanza el INR pese a buena adherencia o si la antivitamina K está contraindicada (5/D). No provocada: anticoagulación a largo plazo (2b/B). Provocada: la duración de quien no tiene SAF, más larga si el perfil es de alto riesgo repetido (5/D). Recurrencia con INR de 2 a 3 alcanzado: añadir aspirina, subir el INR a 3 a 4 o pasar a heparina de bajo peso (4 a 5/D).',
      seguimiento_ambulatorio: 'INR frecuente, con autocontrol si ayuda. Ante una recurrencia, revisar primero la adherencia y el INR antes de cambiar la estrategia.',
      pronostico: 'La anticoagulación prolongada se asoció a menos recurrencias venosas que la de 3 a 6 meses en dos estudios pequeños. Una anticoagulación más intensa se espera que sangre más.',
      algoritmo: [
        'Primera trombosis venosa con SAF definido',
        'Heparina y puente a antivitamina K',
        'INR de 2 a 3; nada de rivaroxabán si es triple positivo',
        '¿Provocada o no provocada?',
        'No provocada: a largo plazo',
        'Recurrencia en rango: aspirina, INR 3 a 4 o heparina de bajo peso'
      ]
    },
    {
      nombre: 'Trombosis arterial en el SAF',
      color: '#8c3a34',
      definicion: 'Primera trombosis arterial, o su recurrencia, en un paciente con SAF definido, sobre todo el ictus.',
      fisiopatologia: 'Tras un evento arterial, el riesgo de recurrencia es mayor que tras uno venoso, y las recurrencias tienden a repetirse en el mismo lecho vascular, arterial.',
      factores_riesgo: [
        'Triple positividad',
        'Factores de riesgo cardiovascular tradicionales',
        'Cáncer u otros estados trombofílicos',
        'Interrupciones de la anticoagulación'
      ],
      clinica: 'Sobre todo ictus. Las recurrencias tienden a darse en el mismo lecho arterial.',
      criterios_dx: 'SAF definido con una trombosis arterial. Un estudio antiguo en ictus de personas mayores no encontró diferencia entre aspirina y warfarina, pero medía los anticuerpos una sola vez y a título bajo: sus resultados no se aplican a quien cumple los criterios de laboratorio del SAF.',
      laboratorio: 'El perfil de antifosfolípidos, con la triple positividad en primer lugar, porque descarta el rivaroxabán. INR con la antivitamina K, en el objetivo elegido.',
      dx_diferencial: 'Ante una recurrencia arterial pese a la antivitamina K, evaluar antes otras causas: los factores de riesgo cardiovascular, el cáncer, otros estados trombofílicos y la adherencia.',
      tx_farmacologico: 'Antivitamina K mejor que aspirina sola (2b/C). INR de 2 a 3 o de 3 a 4 según el riesgo individual de recurrencia y de hemorragia (1b/B); INR de 2 a 3 con aspirina puede considerarse (4/C). Rivaroxabán no en la triple positividad con eventos arteriales (1b/B), y ningún anticoagulante oral directo en el SAF con eventos arteriales (5/D). Recurrencia pese a la antivitamina K: subir el INR a 3 a 4, añadir aspirina o pasar a heparina de bajo peso (4 a 5/D); los antipalúdicos o las estatinas pueden considerarse como complemento.',
      seguimiento_ambulatorio: 'Control del INR y de los factores de riesgo cardiovascular, de forma más estricta que en la trombosis venosa.',
      pronostico: 'Mayor riesgo de recurrencia que la trombosis venosa. Un ensayo de rivaroxabán frente a warfarina en la triple positividad se detuvo antes de tiempo por exceso de eventos, sobre todo arteriales, en el grupo del rivaroxabán.',
      algoritmo: [
        'Primera trombosis arterial con SAF definido',
        'Antivitamina K mejor que aspirina sola',
        'INR 2 a 3 o 3 a 4, o 2 a 3 con aspirina',
        'Nunca un anticoagulante oral directo',
        'Recurrencia: descartar otras causas y la mala adherencia',
        'INR 3 a 4, aspirina o heparina de bajo peso'
      ]
    },
    {
      nombre: 'SAF obstétrico',
      color: '#7a3b6b',
      definicion: 'SAF con manifestaciones obstétricas de los criterios: 3 o más abortos espontáneos recurrentes antes de la semana 10, una pérdida fetal en la semana 10 o después, o un parto antes de la semana 34 por eclampsia, preeclampsia grave o signos de insuficiencia placentaria. Las formas fuera de los criterios son 2 abortos antes de la semana 10 o un parto en la semana 34 o después por preeclampsia grave o eclampsia.',
      factores_riesgo: [
        'Perfil de antifosfolípidos de alto riesgo',
        'Lupus a la vez',
        'Antecedente de trombosis',
        'Complicaciones obstétricas previas pese al tratamiento'
      ],
      clinica: 'Pérdidas del embarazo precoces y tardías, preeclampsia grave e insuficiencia placentaria. Durante el embarazo y el puerperio aumenta además el riesgo de trombosis materna.',
      criterios_dx: 'El antecedente obstétrico decide el grupo: los abortos precoces recurrentes (3 o más antes de la semana 10), la pérdida fetal (semana 10 o después) y el parto prematuro (antes de la semana 34) por preeclampsia grave, eclampsia o insuficiencia placentaria son criterios; 2 abortos precoces o la preeclampsia grave en la semana 34 o después son formas fuera de los criterios. Todo, con anticuerpos antifosfolípido persistentes.',
      laboratorio: 'Los tres anticuerpos antifosfolípido y su perfil, porque un perfil de alto riesgo sin antecedentes ya pide aspirina en el embarazo, y el perfil individual guía la elección entre aspirina sola o con heparina.',
      tx_medico: 'Planificar el embarazo y asesorar a toda mujer con SAF sobre los anticonceptivos, el embarazo y la terapia hormonal. La aspirina se empieza preferiblemente antes de la concepción.',
      tx_farmacologico: 'Abortos precoces recurrentes o pérdida fetal: aspirina a dosis baja con heparina profiláctica (2b/B), la heparina en cuanto se confirma el embarazo y preferible la de bajo peso. Parto de menos de 34 semanas por preeclampsia o insuficiencia placentaria: aspirina sola o con heparina profiláctica según el riesgo (2b/B). Formas fuera de los criterios: aspirina sola o con heparina (4/D). Heparina profiláctica 6 semanas tras el parto (4/C). Recurrencia pese a aspirina con heparina profiláctica: heparina a dosis terapéutica (5/D), hidroxicloroquina (4/D) o prednisolona a dosis baja en el primer trimestre (4/D); inmunoglobulina IV en casos muy seleccionados (5/D). SAF trombótico embarazada: aspirina con heparina a dosis terapéutica (4/C).',
      seguimiento_ambulatorio: 'Fuera del embarazo, la mujer con SAF obstétrico solo recibe aspirina a dosis baja para prevenir la primera trombosis, tras valorar el riesgo y el beneficio.',
      pronostico: 'Con aspirina y heparina profiláctica hubo más nacidos vivos que con aspirina sola tras abortos precoces o pérdidas fetales. En el parto prematuro por preeclampsia, la heparina añadida no cambió los nacidos vivos en dos estudios.',
      algoritmo: [
        'Antecedente obstétrico y anticuerpos persistentes',
        'Aspirina desde antes de concebir',
        'Abortos recurrentes o pérdida fetal: añadir heparina profiláctica',
        'SAF trombótico: heparina a dosis terapéutica',
        'Heparina 6 semanas tras el parto',
        'Fuera del embarazo: aspirina'
      ]
    },
    {
      nombre: 'SAF catastrófico',
      color: '#8c3a34',
      definicion: 'Forma rara y potencialmente mortal del SAF, con trombosis de varios órganos a la vez.',
      factores_riesgo: [
        'Suspensión de la anticoagulación en un SAF conocido',
        'Infecciones',
        'Cirugía, sobre todo con interrupción de la anticoagulación',
        'INR bajo',
        'Gangrena o neoplasia'
      ],
      clinica: 'Fallo de varios órganos por trombosis simultáneas en un paciente con antifosfolípidos, a menudo tras un desencadenante.',
      criterios_dx: 'La guía EULAR no da criterios diagnósticos y ninguna fuente del tema los reproduce. Se piensa en él ante una trombosis de varios órganos en un paciente con anticuerpos antifosfolípido, sobre todo tras una infección, una cirugía o la retirada de la anticoagulación.',
      laboratorio: 'Los anticuerpos antifosfolípido, el INR y la búsqueda de un desencadenante, sobre todo infeccioso.',
      tx_medico: 'Tratar el desencadenante (infección, gangrena, neoplasia). Prevenirlo: tratar pronto las infecciones en todo paciente con antifosfolípidos y evitar interrumpir la anticoagulación o dejar el INR bajo, sobre todo alrededor de una cirugía (4/D).',
      tx_farmacologico: 'Primera línea: glucocorticoide, heparina y recambio plasmático o inmunoglobulina IV, combinados mejor que por separado (5/D). Refractario: depleción de linfocitos B (rituximab) o inhibición del complemento (eculizumab) (4/D).',
      criterios_uci: 'Es una urgencia vital: el tratamiento combinado se empieza sin esperar y se trata el desencadenante a la vez.',
      algoritmo: [
        'Trombosis de varios órganos con antifosfolípidos',
        'Buscar el desencadenante: infección, cirugía, retirada del anticoagulante',
        'Glucocorticoide más heparina',
        'Más recambio plasmático o inmunoglobulina IV',
        'Refractario: rituximab o eculizumab'
      ]
    },
    {
      nombre: 'Síndrome de Sjögren',
      color: '#5c7a3b',
      definicion: 'Enfermedad autoinmune sistémica con infiltración linfocítica focal de las glándulas exocrinas, que se manifiesta por sequedad, fatiga y dolor, por afectación sistémica de órganos internos y por linfoma. Se llama primario cuando aparece en una persona sana y asociado cuando coexiste con otra enfermedad autoinmune sistémica.',
      fisiopatologia: 'La lesión característica es la infiltración focal de las glándulas exocrinas por linfocitos, que causa la hipofunción salival y lagrimal. La activación de los linfocitos B explica los autoanticuerpos, la afectación sistémica y el linfoma, casi siempre de células B.',
      epidemiologia: 'Afecta de 1 a 23 personas por cada 10 000 habitantes en los países europeos, sobre todo a mujeres de mediana edad.',
      factores_riesgo: [
        'Mujer de mediana edad',
        'Otra enfermedad autoinmune sistémica: el Sjögren asociado'
      ],
      clinica: 'Más de 95% de los pacientes tiene sequedad, con gran impacto en la calidad de vida. La acompañan la fatiga y el dolor musculoesquelético. Una parte importante tiene afectación sistémica: articular, cutánea, pulmonar, renal, muscular, neurológica y hematológica.',
      criterios_dx: 'Criterios ACR/EULAR 2016: en quien tiene un síntoma de sequedad o una sospecha por un dominio del ESSDAI, y sin exclusiones, se clasifica como Sjögren con 4 puntos o más: biopsia labial con sialoadenitis linfocítica focal e índice de 1 o más (3), anti-Ro/SSA (3), OSS de 5 o más o van Bijsterveld de 4 o más (1), Schirmer de 5 mm en 5 minutos o menos (1) y flujo no estimulado de 0,1 ml/min o menos (1). Sensibilidad de 96% y especificidad de 95%.',
      laboratorio: 'ANA (los más frecuentes) y anti-Ro/SSA (los más específicos); los anti-La/SSB sin anti-Ro no cuentan. Crioglobulinas y complemento, que son los principales marcadores pronósticos.',
      complementarios: 'Biopsia de glándula salival menor labial con índice de focos, flujo salival no estimulado, prueba de Schirmer y tinción ocular. Los anticolinérgicos se suspenden el tiempo suficiente antes de medir la sequedad.',
      dx_diferencial: 'Excluyen el diagnóstico: radioterapia de cabeza y cuello, hepatitis C activa con PCR positiva, sida, sarcoidosis, amiloidosis, enfermedad injerto contra huésped y enfermedad relacionada con IgG4. Ante la boca seca, descartar también la candidiasis y el síndrome de boca ardiente.',
      tx_medico: 'Manejo en centros con experiencia o en estrecha colaboración con ellos, con varias especialidades y con el médico de atención primaria. La sequedad se trata primero con medidas tópicas.',
      tx_farmacologico: 'Tópicos para la sequedad (estimulantes, sustitutos de saliva, lágrimas artificiales); pilocarpina o cevimelina en la disfunción salival moderada. Los fármacos sistémicos (glucocorticoide, antipalúdicos, inmunosupresores, inmunoglobulina IV, biológicos) solo en la enfermedad sistémica activa y tras valorar cada órgano. La hidroxicloroquina, los inmunosupresores y el rituximab no se usan para la sequedad.',
      seguimiento_ambulatorio: 'Valoraciones frecuentes, hasta mensuales, con actividad sistémica alta; cada 6 a 12 meses con actividad baja. Medir la actividad con el ESSDAI y los síntomas con el ESSPRI.',
      pronostico: 'La afectación sistémica y el linfoma deciden el pronóstico y la supervivencia. El linfoma B aparece en 2 a 5% de los pacientes. La disfunción glandular puede quedar estable durante años, y ningún tratamiento ha demostrado revertirla.',
      algoritmo: [
        'Sequedad de más de 3 meses o manifestación sistémica',
        'Anti-Ro, ANA, crioglobulinas y complemento',
        'Schirmer, tinción ocular y flujo no estimulado',
        'Biopsia labial si hace falta: ¿4 puntos o más?',
        'Sequedad: tratamiento tópico según la función',
        'Sistémica activa: según el ESSDAI y el órgano'
      ]
    },
    {
      nombre: 'Sequedad oral y ocular en el Sjögren',
      color: '#7a6b3b',
      definicion: 'Hipofunción salival y lagrimal por la afectación glandular del Sjögren. Es el síntoma central de la enfermedad y casi universal.',
      fisiopatologia: 'La función glandular, salvo en las fases iniciales, puede quedar estable durante años con un curso crónico; ningún tratamiento ha demostrado revertir la disfunción, así que el objetivo es aliviar el síntoma.',
      clinica: 'Boca seca, necesidad de beber para tragar, caries, sensación de arena en los ojos y uso frecuente de lágrimas artificiales. La sensación subjetiva de sequedad depende de factores ambientales y personales y a menudo no coincide con la función medida.',
      criterios_dx: 'Oral: medir el flujo no estimulado antes de tratar; si es de menos de 0,1 ml/min, medir el estimulado: más de 0,7 ml/min es disfunción leve, de 0,1 a 0,7 moderada y de menos de 0,1 grave. Ocular: la gravedad la define el oftalmólogo con la tinción ocular (OSS) y el índice OSDI; es refractaria cuando no mejora con el máximo de lágrimas artificiales y pomadas, descartadas otras causas como la blefaritis.',
      laboratorio: 'No aplica.',
      tx_medico: 'Medidas tópicas desde que se confirma objetivamente la disfunción glandular. La sequedad ocular refractaria o grave la lleva un oftalmólogo con experiencia en enfermedad corneal.',
      tx_farmacologico: 'Boca, disfunción leve: estimulación no farmacológica (caramelos ácidos y pastillas sin azúcar, xilitol, chicle sin azúcar). Moderada: pilocarpina o cevimelina (1b/B), subiendo la dosis poco a poco hasta 15 a 20 mg/día para reducir la sudoración; sin respuesta, N-acetilcisteína, bromhexina o anetoltritiona de rescate. Grave: sustitutos de la saliva de pH neutro, con gel de fluoruro sódico de pH neutro contra la caries. Ojos: lágrimas artificiales con metilcelulosa o hialuronato al menos 2 veces al día y hasta cada hora, sin conservantes si se usan 4 o más veces al día, y pomada por la noche. Refractaria o grave: AINE o glucocorticoide tópicos 2 a 4 semanas como máximo, ciclosporina tópica y suero autólogo. Ni hidroxicloroquina, ni glucocorticoide oral, ni inmunosupresores, ni rituximab para la sequedad.',
      tx_intervencionista: 'Los tapones lagrimales tienen una evidencia muy limitada y resultados no concluyentes.',
      seguimiento_ambulatorio: 'Revisión oftalmológica más intensiva en la sequedad ocular refractaria o grave. Tras la pomada nocturna, higiene de los párpados por la mañana para prevenir la blefaritis.',
      algoritmo: [
        'Descartar otras causas: candidiasis, boca ardiente',
        'Flujo no estimulado; si es bajo, el estimulado',
        'Leve: estimulación no farmacológica',
        'Moderada: pilocarpina o cevimelina',
        'Grave: sustitutos de la saliva y flúor',
        'Ojos: lágrimas artificiales; si no basta, al oftalmólogo'
      ]
    },
    {
      nombre: 'Fatiga y dolor en el Sjögren',
      color: '#6b5c3b',
      definicion: 'Síntomas generales muy frecuentes en el Sjögren, con más impacto en la calidad de vida que la propia sequedad. El dolor musculoesquelético puede ser artralgia sin inflamación o una artritis.',
      clinica: 'Fatiga, dolor muscular y articular no inflamatorio. La artralgia de manos, muñecas, tobillos y pies con rigidez matutina de más de 30 minutos es actividad articular baja en el ESSDAI; la artritis tiene inflamación objetiva.',
      criterios_dx: 'Primero distinguir la artralgia de la artritis: la artritis exige inflamación objetiva de 1 o más articulaciones (calor, rubor, tumefacción), con ecografía si hay dudas, y el ESSDAI la gradúa por el número de articulaciones. Buscar enfermedades concomitantes, incluidas la fibromialgia y la fatiga crónica, que se solapan con el Sjögren en la misma población. Medir la intensidad con los dominios del ESSPRI, el Profile of Fatigue y el Brief Pain Inventory.',
      laboratorio: 'Buscar las causas concomitantes que imitan estos síntomas (hipotiroidismo, hipocortisolismo, déficits vitamínicos) y las complicaciones del propio Sjögren que los producen (anemia, hipopotasemia, osteomalacia, linfoma).',
      dx_diferencial: 'Artrosis, hipotiroidismo, hipocortisolismo, déficits vitamínicos, depresión, neoplasia, fibromialgia y fatiga crónica; y complicaciones del Sjögren como la artritis, la anemia, la hipopotasemia, la osteomalacia, el linfoma y la neuropatía de fibra fina.',
      tx_medico: 'En el dolor crónico no inflamatorio, priorizar lo no farmacológico: actividad física y ejercicio aeróbico, que pueden reducir el dolor y mejorar la función con pocos efectos adversos.',
      tx_farmacologico: 'Dolor agudo: paracetamol o AINE, nunca más de 7 a 10 días seguidos a dosis plena. Episodios frecuentes de dolor articular: puede considerarse la hidroxicloroquina. Dolor crónico no inflamatorio: antidepresivos o anticonvulsivantes, sin repetir AINE ni glucocorticoide; el dolor neuropático puede pedir gabapentina, pregabalina o amitriptilina, vigilando que no empeore la sequedad. Los opioides no deben usarse, y los biológicos no están justificados solo para el dolor.',
      algoritmo: [
        '¿Artralgia o artritis? Ecografía si hay dudas',
        'Buscar causas concomitantes',
        'Medir con ESSPRI, ProFAD y BPI',
        'Agudo: paracetamol o AINE 7 a 10 días',
        'Recurrente: considerar hidroxicloroquina',
        'Crónico: ejercicio, antidepresivo o anticonvulsivante; nunca opioides'
      ]
    },
    {
      nombre: 'Afectación sistémica del Sjögren',
      color: '#5c3d73',
      definicion: 'Afectación, actual o pasada, de cualquiera de los órganos o sistemas que recoge el clinESSDAI. Es activa con un clinESSDAI de 1 o más, grave con un ESSDAI de más de 14 o con actividad alta en un dominio que la tiene definida, y refractaria cuando no responde al tratamiento de primera línea de esa manifestación.',
      fisiopatologia: 'Es disfunción de órganos mediada por la autoinmunidad, que puede llegar a ser irreversible si no se controla: de ahí que sea un determinante clave del pronóstico.',
      clinica: 'Dominios del ESSDAI: ganglionar y linfoma, articular, cutáneo, pulmonar, renal, muscular, neurológico central y periférico, y hematológico. El ESSDAI no recoge el bloqueo cardíaco congénito por anti-Ro, el Raynaud, la hipertensión pulmonar, la pleuritis, la pericarditis, la disautonomía, la cistitis intersticial ni la hipoacusia neurosensorial, que se manejan caso por caso.',
      criterios_dx: 'Actividad por ESSDAI: baja de 1 a 4 (si no es solo por el dominio biológico), moderada de 5 a 13 y alta de 14 o más. La respuesta al tratamiento es un descenso de 3 puntos o más en el ESSDAI global. Antes de tratar, valorar órgano por órgano la gravedad y el daño crónico.',
      laboratorio: 'Las crioglobulinas y el complemento bajo (marcadores pronósticos y del dominio biológico), el hemograma para las citopenias autoinmunes y la función renal con el potasio por la afectación renal.',
      tx_medico: 'Los tratamientos sistémicos se reservan para la enfermedad sistémica activa y no todo paciente activo los necesita. Se consideran sobre todo con actividad al menos moderada en un dominio clínico o un ESSDAI global de más de 5.',
      tx_farmacologico: 'Glucocorticoide a la dosis y durante el tiempo mínimos: pulsos de metilprednisolona y luego 0,5 mg/kg/día o menos en las formas graves, menos de 0,5 mg/kg/día en las moderadas, y retirarlo o bajar a 5 mg/día o menos. Inmunosupresores (leflunomida, metotrexato, azatioprina, micofenolato, ciclofosfamida) sobre todo como ahorradores de glucocorticoide, sin que uno sea mejor que otro. Rituximab (1 g cada 15 días, 2 dosis) en la enfermedad grave y refractaria, con su mejor indicación en la vasculitis crioglobulinémica; belimumab de rescate. Como regla, secuencia de glucocorticoide, inmunosupresor y biológico.',
      criterios_uci: 'Manifestaciones potencialmente mortales: vasculitis cutánea difusa con úlceras; enfermedad pulmonar intersticial en clase III o IV de la NYHA; insuficiencia renal, glomerulonefritis rápidamente progresiva o parálisis hipopotasémica; debilidad muscular grave; neuropatía con déficit motor grave o ataxia, o multineuritis crioglobulinémica; enfermedad desmielinizante, vasculitis cerebral, mielitis o meningoencefalitis; anemia hemolítica grave o trombocitopenia autoinmune de menos de 50 000/mm³.',
      seguimiento_ambulatorio: 'Control frecuente, hasta mensual, con actividad alta; cada 6 a 12 meses con actividad baja. Medir el ESSDAI en cada valoración.',
      pronostico: 'La afectación sistémica es un determinante clave del pronóstico y de la supervivencia. Los ensayos han sido pequeños y casi todos negativos en su objetivo principal, así que muchas decisiones descansan en estudios retrospectivos y en la experiencia.',
      algoritmo: [
        '¿Qué dominio y con qué actividad en el ESSDAI?',
        'Valorar gravedad y daño, órgano por órgano',
        'Primera línea: glucocorticoide a dosis mínima',
        'Ahorrador: cualquier inmunosupresor',
        'Grave y refractaria: rituximab; belimumab de rescate',
        'Respuesta: ESSDAI 3 puntos menos'
      ]
    },
    {
      nombre: 'Linfoma en el Sjögren',
      color: '#8c3a34',
      definicion: 'Una de las peores complicaciones del Sjögren. Casi todos son linfomas B: el linfoma MALT, otros linfomas de la zona marginal y el difuso de células grandes B suman más de 90% de los casos.',
      fisiopatologia: 'Aunque la mayoría de las células que infiltran las glándulas son linfocitos T, los linfomas son B en una proporción de 15 a 1. Los de bajo grado son la etapa final de la activación autoinmune de los linfocitos B y pueden progresar a formas más agresivas.',
      epidemiologia: 'Aparece en 2 a 5% de los pacientes. La razón de incidencia estandarizada es de 7 a 9 en los estudios poblacionales y de 16 a 48 en los hospitalarios.',
      factores_riesgo: [
        'Crioglobulinas',
        'Complemento bajo',
        'Actividad sistémica de la enfermedad',
        'Biomarcadores de activación B'
      ],
      clinica: 'Puede limitarse a las glándulas exocrinas o diseminarse; los síntomas constitucionales y las manifestaciones sistémicas pesan en la decisión de tratar.',
      criterios_dx: 'Diagnóstico histológico, con el subtipo definido por la clasificación de la OMS de 2016 y el estadio, porque los dos deciden el tratamiento.',
      laboratorio: 'Crioglobulinas, complemento y biomarcadores de activación B, que pesan al decidir entre vigilar y tratar un linfoma de bajo grado.',
      tx_medico: 'Tratamiento individualizado según el subtipo y el estadio, dirigido por hematología u oncología. La decisión de tratar un linfoma de bajo grado se discute en un comité multidisciplinar.',
      tx_farmacologico: 'Bajo grado limitado a las glándulas exocrinas, sin síntomas constitucionales, manifestaciones sistémicas ni biomarcadores de activación B: algunos proponen vigilancia expectante. MALT diseminado o con actividad alta de la enfermedad: quimioterapia caso por caso. Zona marginal, linfoma linfocítico de células pequeñas o linfoplasmocítico en estadio temprano (I o II no voluminoso): radioterapia con o sin quimioterapia, o vigilancia. Grado moderado o alto: quimioterapia con rituximab; rituximab con fludarabina o con bendamustina es la primera línea en la zona marginal, el linfocítico de células pequeñas y el linfoplasmocítico.',
      pronostico: 'Es una de las causas del exceso de mortalidad del Sjögren. En una serie pequeña de linfoma de la zona marginal, la bendamustina con rituximab fue eficaz en los 13 casos y mejoró también las manifestaciones no linfomatosas.',
      algoritmo: [
        'Sospecha: crioglobulinas, complemento bajo, actividad sistémica',
        'Biopsia: subtipo OMS 2016 y estadio',
        'Bajo grado glandular y sin síntomas: comité, quizá vigilar',
        'Estadio temprano de zona marginal: radioterapia o vigilancia',
        'Moderado o alto grado: quimioterapia con rituximab'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El SAF llega al hospital por una trombosis, una complicación del embarazo o, rara vez, un SAF catastrófico; el Sjögren, por una afectación sistémica grave o un linfoma. Lo que se previene en los dos es la recurrencia del daño.',
    parametros: [
      'Perfil de antifosfolípidos y triple positividad',
      'INR con la antivitamina K y adherencia',
      'Desencadenantes del SAF catastrófico: infección, cirugía',
      'ESSDAI y dominio afectado en el Sjögren',
      'Crioglobulinas, complemento y signos de linfoma',
      'Potasio y función renal en el Sjögren renal'
    ],
    criterios_uci_general: 'SAF catastrófico (glucocorticoide, heparina y recambio plasmático o inmunoglobulina IV a la vez). En el Sjögren: enfermedad pulmonar intersticial grave, glomerulonefritis rápidamente progresiva, parálisis hipopotasémica, mielitis, meningoencefalitis, vasculitis cerebral, citopenias graves.',
    criterios_tips_general: 'Cirugía en el SAF: puenteo con heparina de bajo peso y no dejar el INR bajo, porque la interrupción de la anticoagulación desencadena el SAF catastrófico. Embarazo en el SAF: aspirina desde antes de concebir y heparina al confirmarlo. Bloqueo cardíaco congénito: se asocia a los anti-Ro y no lo recoge el ESSDAI.',
    criterios_trasplante_general: 'No aplica.',
    prevencion: 'SAF: control de los factores de riesgo cardiovascular, heparina de bajo peso en las situaciones de alto riesgo, aspirina en el perfil de alto riesgo, tratar pronto las infecciones y no interrumpir la anticoagulación. Sjögren: flúor contra la caries en la disfunción salival grave, higiene palpebral, glucocorticoide a la dosis mínima y vigilancia del linfoma.'
  }
};

export const compCites = {
  'Síndrome antifosfolípido': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1],
    dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Anticuerpos antifosfolípido sin trombosis': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1],
    tx_farmacologico: [1], pronostico: [1]
  },
  'Trombosis venosa en el SAF': {
    factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Trombosis arterial en el SAF': {
    fisiopatologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1],
    tx_farmacologico: [1], pronostico: [1]
  },
  'SAF obstétrico': {
    definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'SAF catastrófico': {
    definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1]
  },
  'Síndrome de Sjögren': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [3], laboratorio: [2, 3],
    complementarios: [3], dx_diferencial: [2, 3], tx_medico: [2], tx_farmacologico: [2], seguimiento_ambulatorio: [2],
    pronostico: [2]
  },
  'Sequedad oral y ocular en el Sjögren': {
    fisiopatologia: [2], clinica: [2, 3], criterios_dx: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], seguimiento_ambulatorio: [2]
  },
  'Fatiga y dolor en el Sjögren': {
    definicion: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2],
    tx_farmacologico: [2]
  },
  'Afectación sistémica del Sjögren': {
    definicion: [2], fisiopatologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2],
    tx_farmacologico: [2], criterios_uci: [2], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Linfoma en el Sjögren': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2],
    tx_medico: [2], tx_farmacologico: [2], pronostico: [2]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante un posible SAF o Sjögren';
export const estigmas = [
  { s: 'Ictus o trombosis venosa sin otra explicación', p: 'Síndrome antifosfolípido', desc: 'Anticoagulante lúpico, anticardiolipina y anti-β2-glicoproteína I, repetidos a las 12 semanas.' },
  { s: '3 o más abortos precoces o una pérdida fetal de 10 semanas o más', p: 'SAF obstétrico', desc: 'Antifosfolípidos; en el próximo embarazo, aspirina desde antes de concebir y heparina profiláctica.' },
  { s: 'Antifosfolípidos positivos en un lupus sin trombosis', p: 'Antifosfolípidos sin trombosis', desc: 'Definir el perfil: con alto riesgo, aspirina a dosis baja.' },
  { s: 'Fallo de varios órganos tras suspender la warfarina o con una infección', p: 'SAF catastrófico', desc: 'Glucocorticoide, heparina y recambio plasmático o inmunoglobulina IV, y tratar el desencadenante.' },
  { s: 'Boca y ojos secos de más de 3 meses con caries', p: 'Síndrome de Sjögren', desc: 'Anti-Ro, Schirmer, tinción ocular, flujo salival y, si hace falta, biopsia labial.' },
  { s: 'Púrpura palpable con crioglobulinas en un Sjögren', p: 'Vasculitis crioglobulinémica', desc: 'Afectación sistémica: glucocorticoide y, si es grave y refractaria, rituximab.' },
  { s: 'Debilidad con hipopotasemia grave en una mujer con sequedad', p: 'Afectación renal del Sjögren', desc: 'Parálisis hipopotasémica: manifestación potencialmente mortal.' },
  { s: 'Adenopatías persistentes con crioglobulinas y complemento bajo', p: 'Linfoma en el Sjögren', desc: 'Biopsia con subtipo OMS 2016 y estadio; decisión en comité.' }
];

export const escalaRefs = {
  'Perfil de antifosfolípidos y tratamiento del SAF (calculadora disponible)': [1],
  'SAF y embarazo': [1],
  'Criterios de clasificación ACR/EULAR 2016 del Sjögren (calculadora disponible)': [3],
  'Función salival y tratamiento de la boca seca (calculadora disponible)': [2],
  'Actividad sistémica del Sjögren (ESSDAI)': [2],
  'Dosis de la EULAR del Sjögren': [2]
};

export const escalaCalc = {
  'Perfil de antifosfolípidos y tratamiento del SAF (calculadora disponible)': 'tratamientoSaf',
  'Criterios de clasificación ACR/EULAR 2016 del Sjögren (calculadora disponible)': 'criteriosSjogren',
  'Función salival y tratamiento de la boca seca (calculadora disponible)': 'bocaSecaSjogren'
};

export const compGroups = [
  { title: 'Síndrome antifosfolípido', items: ['Síndrome antifosfolípido', 'Anticuerpos antifosfolípido sin trombosis'] },
  { title: 'Trombosis y embarazo en el SAF', items: ['Trombosis venosa en el SAF', 'Trombosis arterial en el SAF', 'SAF obstétrico', 'SAF catastrófico'] },
  { title: 'Síndrome de Sjögren', items: ['Síndrome de Sjögren', 'Sequedad oral y ocular en el Sjögren', 'Fatiga y dolor en el Sjögren'] },
  { title: 'Complicaciones del Sjögren', items: ['Afectación sistémica del Sjögren', 'Linfoma en el Sjögren'] }
];

export const complicacionesIntro = 'Dos enfermedades en un tema, como en el temario. Las seis primeras fichas son del síndrome antifosfolípido: la enfermedad, los anticuerpos sin trombosis, la trombosis venosa, la arterial, el embarazo y la forma catastrófica. Las cinco siguientes, del Sjögren: la enfermedad, la sequedad, la fatiga y el dolor, la afectación sistémica y el linfoma. Los criterios de Sapporo y los ACR/EULAR 2023 del SAF no se reproducen: ninguna fuente abierta los trae. El SAF dentro del lupus está en el tema de lupus, y el estudio de laboratorio de la trombofilia, en el de coagulación y trombofilias.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Urgencias y manifestaciones graves',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'En el SAF, los anticuerpos solos no hacen el diagnóstico: hace falta un evento clínico y que persistan a las 12 semanas, y su perfil decide el tratamiento. En el Sjögren, los criterios de 2016 suman puntos de pruebas objetivas (biopsia labial, anti-Ro, tinción ocular, Schirmer y flujo salival) en quien tiene síntomas, y la función salival medida, no la sensación de sequedad, decide cómo tratar la boca.';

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
  root: { title: 'SAF Y SJÖGREN', color: '#3d6470', target: 'definicion' },
  branches: [
    { title: 'Síndrome antifosfolípido', sub: 'Evento clínico más anticuerpos persistentes', color: '#3b6b7a', target: 'complicaciones', leaves: [
      { title: 'Sin trombosis', sub: 'Aspirina si el perfil es de alto riesgo', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Con trombosis', sub: 'Antivitamina K; nada de rivaroxabán si es triple positivo', color: '#8c3a34', target: 'clasificacion' },
      { title: 'Embarazo', sub: 'Aspirina y heparina según el antecedente', color: '#7a3b6b', target: 'clasificacion' }
    ] },
    { title: 'Síndrome de Sjögren', sub: 'Criterios ACR/EULAR 2016: 4 puntos o más', color: '#5c7a3b', target: 'complicaciones', leaves: [
      { title: 'Sequedad', sub: 'Tópico según la función salival', color: '#7a6b3b', target: 'clasificacion' },
      { title: 'Sistémica activa', sub: 'Según el ESSDAI y el órgano', color: '#5c3d73', target: 'complicaciones' }
    ] },
    { title: 'Linfoma B', sub: 'Crioglobulinas y complemento bajo', color: '#8c3a34', target: 'complicaciones' }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3], no_invasivos: [2, 3], imagen: [2, 3] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
