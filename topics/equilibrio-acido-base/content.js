// topics/equilibrio-acido-base/content.js - Equilibrio acido-base y gasometria.
// Bloque IV (Nefrologia y trastornos hidroelectroliticos), item "Trastornos acido-base", y bloque de
// Interpretacion diagnostica, item "Gasometria arterial": los dos apuntan aqui. El tema viejo
// `sodio-potasio-acido-base` conserva su id (cambiarlo dejaria huerfanas sus notas) y sus dos fichas
// de acido-base; este tema las desarrolla enteras.
//
// FUENTES (indices de compCites, base 1):
//   [1] Berend 2018, NEJM, base excess. Bibliografia/IV. Nefrologia y Trastornos Hidroelectroliticos/
//       Equilibrio interno/. "For personal use only"; se cita y se resume, no se reproduce.
//   [2] Jung 2019, Ann Intensive Care, guia francesa (SRLF/SFMU) de acidosis metabolica. FUERA del
//       repo: PMC6695455, acceso abierto.
//   [3] Do, Vasquez, Soleimani 2022, AJKD Core Curriculum de alcalosis metabolica. FUERA del repo:
//       PMC10947768 (manuscrito de autor).
//   [4] Palmer, Kelepouris, Clegg 2021, Adv Ther, acidosis tubular renal. FUERA del repo: PMC7889554.
//   [5] Kraut y Mullins 2018, NEJM, alcoholes toxicos. Bibliografia/XIII. Farmacologia Clinica y
//       Toxicologia/Toxicologia/.
//   [6] Palmer y Clegg 2020, NEJM, intoxicacion por salicilatos. Misma carpeta.
//   [7] ADA/EASD 2024 de crisis hiperglucemicas (Umpierrez). Bibliografia/V. Endocrinologia y
//       Metabolismo/Diabetes mellitus/.
//   [8] Surviving Sepsis Campaign 2026 (Prescott). Bibliografia/II. Neumologia y Medicina Critica/
//       Choque, sepsis y soporte vital/.
//   [9] ERS/ATS 2017 de ventilacion no invasiva (Rochwerg). Bibliografia/II. .../Insuficiencia
//       respiratoria y ventilacion/.
//   [10] KDIGO 2024 de ERC. Bibliografia/IV. .../Funcion renal/.
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Berend, Fig. 1 y 2 (p1422-1423): "Acidemia (pH <7.38)", "Metabolic acidosis (SBE <-2
//     mmol/liter)", "Respiratory acidosis (PaCO2 >42 mm Hg)", "Alkalemia (pH >7.42)", "Respiratory
//     alkalosis: PaCO2<38 mm Hg"; anion gap "(reference value is analyzer-specific)"; "For every
//     1 g/dl albumin decrease, increase calculated AG by 2.5 mmol/liter"; "compare increase in AG
//     with decrease in bicarbonate"; en la alcalemia, "AG corrected for albumin >15-20 mmol/liter:
//     consider additional high-AG metabolic acidosis". Causas de alcalosis metabolica: "Most often
//     vomiting, diuretic use, hypokalemia, or increased aldosterone activity. Rare cases include
//     hypercalcemia, milk-alkali syndrome, Gitelman's syndrome and Bartters' syndrome".
//   - Berend, Tabla 1 (p1421): aguda, "Increase of 1 mmol/liter in HCO3- for each 10 mm Hg increase
//     in Paco2"; alcalosis aguda, "Decrease of 2"; cronicas, "4-5"; "Expected Paco2 = 1.5 x [HCO3-] +
//     8+-2"; "Expected Paco2 = 0.7 x ([HCO3-] - 24) + 40+-2"; "Mixed disturbances may be diagnosed if
//     the secondary response to the primary process is outside the expected range". Tabla 2: "SBE =
//     HCO3- act - 24.8 + [16.2 x (pH - 7.40)]", la ecuacion que usa la calculadora.
//   - Berend p1423: compensacion respiratoria "within hours"; metabolica "2 to 5 days"; "a pregnant
//     woman should have a chronic respiratory alkalosis"; "always rule out mixed metabolic acid-base
//     disturbances if the anion gap is increased". p1425: "A negative value below -6 mmol per liter
//     indicates severe metabolic acidosis". p1426: en la acidosis respiratoria cronica, con choque
//     "the standard base excess may become about 0"; "venous standard base excess generally
//     correlate[s] well with arterial values".
//   - Jung: R1.1 (opinion de expertos) gasometria arterial ante un bicarbonato bajo "so as to
//     eliminate respiratory alkalosis, confirm the diagnosis of metabolic acidosis, and test for mixed
//     acidosis"; pH venoso frente a arterial, diferencia media "-0.033"; PCO2, limites de concordancia
//     "-20.4 to 25.8 mmHg". R1.3 (2+): "Most authors consider that the pathological threshold is cAG
//     or AG > 12 mmol/L"; "cAG = AG + (40 - [albuminemia]) x 0.25"; "AG = 12 +- 4". R1.5: "the
//     respiratory compensation observed in acute metabolic acidosis cannot correct the pH value beyond
//     7.40". R1.6, R1.7 (anion gap y pH urinarios, solo sin aniones no medidos ni causa evidente).
//     R1.8 a R1.11 (lactato venoso, arterial, capilar; cetonas capilares 1+). R2.1 (2-), R2.2 (1+),
//     R2.3 (2+), R2.4. R3.1 a R3.14 (insulina, bicarbonato, depuracion, ventilador; objetivo "pH
//     greater than or equal to 7.15").
//   - Do 2022: cloro urinario "< 20 mmol/L" (contraccion de volumen) y "> 20 mmol/L and elevated
//     blood pressure"; "Rising urinary Cl- indicates adequate volume expansion"; acetazolamida
//     "partly blunted in patients with ECF volume contraction" y "relatively contraindicated" en la
//     insuficiencia renal; Box 1 de causas; sintomas "confusion to coma", "tingling", "arrythmia",
//     "weakness and twitching".
//   - Palmer 2021, Tabla 1: distal, pH urinario "> 5.3", K "< 3.5"; proximal, "< 5.5", excrecion
//     fraccional de HCO3 "> 15%"; tipo 4, K "5.5-6.5", "Urinary K+ < 40 mmol/L"; alcali 1-2
//     mmol/kg/dia (distal) y 10-15 (proximal). ERC: acidosis de anion gap normal con filtrado de
//     "30-40 mL/min/1.73 m2".
//   - Kraut: osmolalidad estimada "(2 x Na+) + (blood urea nitrogen ... / 2.8) + (glucose ... / 18)";
//     "A normal osmolal gap cannot be used to rule out toxic alcohol ingestion"; etanol "2.17 mOsm ...
//     per 10-mg-per-deciliter"; antidoto si la concentracion pasa de 20 mg/dL con ingesta documentada
//     o con sospecha y "an osmolal gap greater than 10 mOsm" o acidosis sin causa (AACT); fomepizol
//     15 mg/kg y 10 mg/kg cada 12 h, 15 mg/kg tras 48 h; dialisis (Fig. 2) "pH <7.3", metanol ">50
//     mg/dl", etilenglicol ">50" sin antidoto o ">300" tras el antidoto (practica del segundo autor),
//     lesion renal aguda; hasta "below 20 to 30 mg per deciliter".
//   - Palmer y Clegg 2020: "More than half of patients ... have a mixed respiratory alkalosis and
//     increased anion-gap metabolic acidosis"; terapeutico 15 a 30 mg/dL, grave 50 a 70, mas de 75
//     convulsiones y edema; bolo de 1 mmol/kg y 3 ampollas de 44 mmol en 1 L de glucosado al 5%, pH
//     urinario mayor de 7.5, "avoid raising the arterial pH above 7.5"; bicarbonato oral
//     "contraindicated"; 2 mmol/kg antes de intubar; dialisis con mas de 90 mg/dL, o mas de 80 con
//     funcion renal alterada, o signos graves.
//   - ADA/EASD 2024: criterios y gravedad de la cetoacidosis (Fig. 2 y Tabla 2); "mixed acid-base
//     disorders are present in about one-third"; acidosis hipercloremica tras el tratamiento;
//     bicarbonato "should be considered if the acidosis is severe (i.e., pH <7.0)", 100 mmol en
//     400 mL cada 2 h.
//   - SSC 2026: rec. 44, cristaloides balanceados frente a salino al 0.9%, cuyo uso "has been
//     associated with hyperchloremic acidosis and acute kidney injury"; rec. 51, lactato seriado;
//     rec. 95 y 96 (bicarbonato).
//   - Rochwerg: VNI binivel con "pH <=7.35" en la EPOC (fuerte, certeza alta); considerar con "PaCO2
//     is >45 mmHg and the respiratory rate is >20-24"; "no lower limit of pH"; no en la hipercapnia sin
//     acidosis (condicional); saturacion "88-92%".
//   - KDIGO 2024, Practice Points 3.10.1 y 3.10.2 (p107-108 del PDF).
//
// DISENO DE LA CALCULADORA DE LECTURA SISTEMATICA (declarado, no de una fuente):
//   - La comparacion de los deltas usa una tolerancia de +-4 mmol/L, la dispersion del anion gap
//     normal de Jung (12 +- 4). Ninguna fuente da un umbral numerico para el cociente delta; el viejo
//     0.4 a 2 del tema de sodio y potasio no tenia fuente y NO se reutiliza.
//   - La respuesta respiratoria cronica se lee con +-2, la misma tolerancia que Berend da a la aguda.
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE EN LA BIBLIOGRAFIA:
//   - Las causas de acidosis y alcalosis respiratoria mas alla de las que nombran las fuentes (EPOC,
//     ictus, embarazo, cirrosis, salicilatos). Los factores de riesgo de esas dos fichas que van mas
//     alla (opioides, enfermedad neuromuscular, ansiedad) quedan sin cita.
//   - Dosis de bicarbonato para corregir una acidosis "por formula de deficit": ninguna fuente la da.
//   - La mortalidad asociada a un pH de 7.55 o mas: aparece en el resumen de Do 2022 y no en el texto
//     completo que se leyo, asi que no se escribe.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las TRECE primeras son el
// abordaje general y los trastornos con sus causas; las DOS ultimas son complicaciones, y su
// `definicion` arranca diciendo de que ficha dependen.

export const meta = {
  id: 'equilibrio-acido-base',
  titulo: 'Equilibrio ácido-base y gasometría',
  subtitulo: 'Medicina Interna',
  accent: '#2d6b5c'
};

export const definicionText = `<p style="margin:0 0 14px;">Un trastorno ácido-base es un proceso que tiende a cambiar el pH de la sangre: <strong>metabólico</strong> si cambia primero el bicarbonato, <strong>respiratorio</strong> si cambia primero la PaCO<sub>2</sub>. Cada uno provoca una <strong>respuesta secundaria</strong> del otro sistema que amortigua el cambio de pH sin llegar a normalizarlo: el pulmón responde en horas, el riñón en 2 a 5 días.</p>
<p style="margin:0 0 14px;">La gasometría se lee siempre en el mismo orden: <strong>pH</strong>, <strong>trastorno primario</strong>, <strong>respuesta esperada</strong> (si no es la esperada, hay un trastorno mixto) y <strong>anión gap corregido por albúmina</strong>, que se calcula siempre, incluso con pH normal, porque destapa acidosis escondidas. El trastorno se diagnostica con la gasometría; la causa, con la historia.</p>
<p style="margin:0;">El tema sigue la revisión de <strong>Berend</strong> (NEJM 2018) para la lectura, la guía francesa de <strong>acidosis metabólica</strong> (Jung 2019), el <strong>Core Curriculum de alcalosis metabólica</strong> (Do 2022) y las fuentes propias de cada causa. El sodio y el potasio están en Sodio, Potasio y Equilibrio Ácido-Base; la cetoacidosis completa, en Cetoacidosis Diabética y Estado Hiperosmolar; la ventilación, en Ventilación Mecánica e Insuficiencia Respiratoria y SDRA.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 2 y 3 (respuestas secundarias de cada trastorno primario). Sin cubrir: los plazos de horas y de 2 a 5 días.
export const definicionCite = [1];
export const bibliografia = [
  'Berend K. Diagnostic use of base excess in acid-base disorders. N Engl J Med. 2018;378(15):1419-1428. doi:10.1056/NEJMra1711860.',
  'Jung B, Martinez M, Claessens YE, Darmon M, Klouche K, Lautrette A, et al. Diagnosis and management of metabolic acidosis: guidelines from a French expert panel. Ann Intensive Care. 2019;9(1):92. doi:10.1186/s13613-019-0563-2.',
  'Do C, Vasquez PC, Soleimani M. Metabolic alkalosis pathogenesis, diagnosis, and treatment: core curriculum 2022. Am J Kidney Dis. 2022;80(4):536-551. doi:10.1053/j.ajkd.2021.12.016.',
  'Palmer BF, Kelepouris E, Clegg DJ. Renal tubular acidosis and management strategies: a narrative review. Adv Ther. 2021;38(2):949-968. doi:10.1007/s12325-020-01587-5.',
  'Kraut JA, Mullins ME. Toxic alcohols. N Engl J Med. 2018;378(3):270-280. doi:10.1056/NEJMra1615295.',
  'Palmer BF, Clegg DJ. Salicylate toxicity. N Engl J Med. 2020;382(26):2544-2555. doi:10.1056/NEJMra2010852.',
  'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report by the American Diabetes Association and the European Association for the Study of Diabetes. Diabetes Care. 2024;47(8):1257-1275.',
  'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1.',
  'Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pedir una gasometría',
      tituloB: 'Arterial o venosa',
      compensada: 'Ante un bicarbonato bajo en la bioquímica, para saber si es una acidosis metabólica o la respuesta a una alcalosis respiratoria, y para buscar un trastorno mixto (Jung). Ante un bicarbonato alto, para separar la alcalosis metabólica de la compensación de una hipercapnia crónica. En todo paciente con choque, sepsis, insuficiencia respiratoria, cetoacidosis, insuficiencia renal o sospecha de intoxicación. Y siempre que el pH vaya a cambiar una decisión: la ventilación no invasiva en la EPOC se decide con un pH de 7.35 o menos.',
      descompensada: 'La venosa basta para el pH (difiere del arterial en una media de 0.03) y para el exceso de base estándar, que se correlaciona bien con el arterial. No sirve para la PCO<sub>2</sub>: los límites de concordancia van de -20 a +26 mmHg, de modo que para juzgar la respuesta respiratoria, para la hipercapnia y para la oxigenación hace falta la arterial (Jung, Berend). Con el lactato pasa algo parecido: un venoso normal descarta la hiperlactatemia, uno alto se confirma con el arterial.'
    },
    laboratorio: [
      { prueba: 'Gasometría: pH, PaCO₂, HCO₃⁻ y exceso de base estándar', utilidad: 'El trastorno primario y la respuesta. Referencias de Berend: pH 7.40, PaCO₂ 40 mmHg, exceso de base estándar 0 ± 2 mmol/L; acidemia por debajo de 7.38 y alcalemia por encima de 7.42. El exceso de base estándar no es el exceso de base de sangre: pueden diferir mucho en los trastornos graves.' },
      { prueba: 'Sodio, cloro y albúmina', utilidad: 'Anión gap = Na − (Cl + HCO₃), normal 12 ± 4 mmol/L, y su corrección por albúmina: + 0.25 por cada g/L que baja de 40, o + 2.5 por cada g/dL que baja de 4. Umbral patológico más usado: más de 12 (Jung). El valor de referencia depende del analizador (Berend).' },
      { prueba: 'Potasio', utilidad: 'Bajo en la acidosis tubular distal y proximal, en la diarrea y en casi toda alcalosis metabólica; alto en la acidosis tubular tipo 4. El bicarbonato IV lo baja.' },
      { prueba: 'Creatinina, urea y glucosa', utilidad: 'Insuficiencia renal, cetoacidosis; la urea y la glucosa entran en la osmolalidad calculada.' }
    ],
    etiologicos: [
      { prueba: 'Lactato', utilidad: 'Ante una acidosis de anión gap alto. Un venoso normal descarta la hiperlactatemia; uno alto se confirma con el arterial (2+); el capilar no sirve (1−).' },
      { prueba: 'β-hidroxibutirato capilar o sérico', utilidad: 'Mejor que la cetonuria (1+), que solo mide acetoacetato y persiste cuando ya no hay cetosis. Más de 3 mmol/L con hiperglucemia apoya la cetoacidosis diabética.' },
      { prueba: 'Osmolalidad medida y brecha osmolar', utilidad: 'Acidosis de anión gap alto sin causa evidente: alcoholes tóxicos. Una brecha normal no los descarta, y cae a medida que el alcohol se metaboliza.' },
      { prueba: 'Salicilemia', utilidad: 'Alcalosis respiratoria con acidosis de anión gap alto, acúfenos, vómitos o taquipnea sin explicación. Terapéutica 15 a 30 mg/dL; grave de 50 a 70.' },
      { prueba: 'Sodio, potasio y cloro urinarios', utilidad: 'Anión gap urinario en la acidosis de anión gap normal sin causa evidente (negativo: digestiva; cero o positivo: renal). Cloro urinario en la alcalosis metabólica: menos de 20 mmol/L, sensible al cloro.' },
      { prueba: 'pH urinario', utilidad: 'Solo con sospecha fundada de acidosis tubular renal: mayor de 5.3 en la distal pese a la acidosis; menor de 5.5 en la tipo 4.' }
    ],
    no_invasivos: [
      { metodo: 'Respuesta esperada (Berend, Tabla 1)', interpretacion: 'Acidosis metabólica: PaCO₂ = 1.5 × HCO₃ + 8 ± 2. Alcalosis metabólica: PaCO₂ = 0.7 × (HCO₃ − 24) + 40 ± 2. Respiratoria aguda: HCO₃ +1 (acidosis) o −2 (alcalosis) por cada 10 mmHg de cambio de la PaCO₂; crónica: ±4 a 5 por cada 10.', cutoff: 'Fuera del rango: trastorno mixto' },
      { metodo: 'Exceso de base estándar', interpretacion: 'Menos de −2: acidosis metabólica; más de 2: alcalosis metabólica. En la acidosis respiratoria crónica sube 0.4 por cada mmHg de PaCO₂ sobre 40.', cutoff: 'Menos de −6: acidosis metabólica grave' },
      { metodo: 'Comparación de los deltas', interpretacion: 'Aumento del anión gap corregido frente a caída del bicarbonato. Si el bicarbonato está más alto de lo que el anión gap predice, hay además alcalosis metabólica; si está más bajo, hay además acidosis de anión gap normal.', cutoff: 'Diferencia de más de 4 mmol/L (diseño del tema)' },
      { metodo: 'Brecha osmolar', interpretacion: 'Osmolalidad medida − (2 × Na + BUN/2.8 + glucosa/18); el etanol suma 2.17 por cada 10 mg/dL.', cutoff: 'Más de 10 con sospecha: antídoto' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas en orden. <strong>¿Qué trastorno hay y es simple o mixto?</strong>: la lectura sistemática con la respuesta esperada y el anión gap corregido. <strong>¿Por qué?</strong>: en la acidosis de anión gap alto, la brecha osmolar; en la de anión gap normal, el anión gap urinario y el potasio; en la alcalosis metabólica, el cloro urinario y la presión arterial. Y <strong>¿hay que intervenir sobre el pH?</strong>: casi nunca, salvo en las indicaciones concretas de bicarbonato y de depuración extrarrenal.',
    escalas: [
      { nombre: 'Lectura sistemática de la gasometría (calculadora disponible)', componentes: 'Figuras 1 y 2 y Tabla 1 de Berend 2018; R1.1 a R1.5 de Jung 2019.', formula: 'pH → trastorno primario (exceso de base estándar fuera de 0 ± 2 o PaCO₂ fuera de 38 a 42) → respuesta esperada → anión gap corregido por albúmina → comparación de los deltas.', interpretacion: 'Respuesta fuera del rango esperado: trastorno mixto. Un pH normal con PaCO₂ y bicarbonato anormales es un trastorno mixto, porque la compensación no lleva el pH más allá de 7.40. Anión gap corregido alto en cualquier pH: buscar una acidosis metabólica de anión gap alto.' },
      { nombre: 'Brecha osmolar y alcoholes tóxicos (calculadora disponible)', componentes: 'Kraut y Mullins 2018, Figura 2 y criterios de la AACT y de EXTRIP; R3.12 de Jung.', formula: 'Brecha = osmolalidad medida − (2 × Na + BUN/2.8 + glucosa/18 + etanol/4.6), todo en mg/dL.', interpretacion: 'Antídoto si la concentración pasa de 20 mg/dL con ingesta documentada, o con sospecha y brecha de más de 10 o acidosis sin causa. Diálisis con pH menor de 7.3, metanol o etilenglicol de más de 50 mg/dL, lesión renal aguda, alteración visual o deterioro pese al soporte; Jung añade un anión gap de más de 20.' },
      { nombre: 'Anión gap urinario y tipo de acidosis tubular (calculadora disponible)', componentes: 'R1.6 y R1.7 de Jung; Tabla 1 de Palmer 2021.', formula: 'Anión gap urinario = Na + K − Cl urinarios; potasio sérico; pH urinario; rasgos de Fanconi.', interpretacion: 'Negativo: pérdida digestiva. Cero o positivo: acidosis tubular o hipoaldosteronismo hiporreninémico. Potasio bajo con pH urinario de más de 5.3: distal (tipo 1). Potasio bajo con glucosuria normoglucémica, hipofosfatemia o hipouricemia: proximal (tipo 2). Potasio de 5.5 a 6.5 con pH urinario de menos de 5.5: tipo 4.' },
      { nombre: 'Alcalosis metabólica por el cloro urinario (calculadora disponible)', componentes: 'Box 1 y Figura 6 de Do 2022; Figura 2 de Berend.', formula: 'Cloro urinario y presión arterial (volemia).', interpretacion: 'Menos de 20 mmol/L: sensible al cloro (vómitos, sonda nasogástrica, diuréticos ya suspendidos, poshipercapnia): suero con cloro y potasio. Más de 20 con hipertensión: exceso de mineralocorticoides. Más de 20 sin hipertensión: diuréticos en uso, Bartter, Gitelman, hipopotasemia o hipomagnesemia graves.' },
      { nombre: 'Bicarbonato y depuración extrarrenal en la acidemia grave (calculadora disponible)', componentes: 'R3.5 a R3.13 de Jung; recomendaciones 95 y 96 de la SSC 2026; ADA/EASD 2024; Palmer y Clegg 2020.', formula: 'Causa de la acidosis, pH, PaCO₂, lesión renal y choque.', interpretacion: 'Bicarbonato: choque con pH de 7.20 o menos y lesión renal AKIN 2 o 3; pérdida de base mal tolerada; salicilatos, sea cual sea el pH; cetoacidosis solo con pH menor de 7.0. No para mejorar la hemodinámica en la acidosis láctica. Depuración: pH de 7.15 o menos con choque o lesión renal pese al tratamiento; metformina con disfunción de órgano; alcoholes tóxicos y salicilatos con sus criterios.' },
      { nombre: 'Gravedad de la cetoacidosis diabética', componentes: 'Tabla 2 de la ADA/EASD 2024.', formula: 'pH, bicarbonato, β-hidroxibutirato y estado mental.', interpretacion: 'Leve: pH de más de 7.25 a menos de 7.30 o bicarbonato de 15 a 18, alerta. Moderada: pH de 7.0 a 7.25 o bicarbonato de 10 a menos de 15, alerta o somnoliento. Grave: pH menor de 7.0 o bicarbonato menor de 10, β-hidroxibutirato de más de 6, estupor o coma: UCI.' },
      { nombre: 'Salicilemia y gravedad', componentes: 'Palmer y Clegg 2020.', formula: 'Concentración plasmática de salicilato y clínica.', interpretacion: 'Terapéutica, 15 a 30 mg/dL. Más de 40 o 50 a la hora o dos de la ingesta: acúfenos, vértigo, náuseas, vómitos, hiperpnea. 50 a 70: grave. Más de 75: alucinaciones, convulsiones, edema cerebral, edema pulmonar no cardiogénico, coma. En la intoxicación crónica los síntomas aparecen con niveles más bajos: el nivel solo es un apoyo de la clínica.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lectura sistemática de la gasometría',
      color: '#2d6b5c',
      figura: 'respuesta-esperada',
      definicion: 'Método en pasos para interpretar una gasometría: pH, trastorno primario, respuesta secundaria, anión gap corregido por albúmina y comparación de los deltas. Las referencias que usa Berend son pH 7.40, PaCO₂ 40 mmHg y exceso de base estándar de 0 ± 2 mmol/L, y pueden diferir en cada paciente.',
      fisiopatologia: 'El pH depende del cociente entre el bicarbonato y la PaCO₂. Un trastorno metabólico cambia el bicarbonato y el pulmón responde en horas cambiando la PaCO₂; un trastorno respiratorio cambia la PaCO₂ y el riñón responde en 2 a 5 días. Por eso la respuesta metabólica separa lo agudo de lo crónico. La compensación de una acidosis metabólica no lleva el pH más allá de 7.40: un pH normal con PaCO₂ y bicarbonato anormales es un trastorno mixto.',
      epidemiologia: 'Los trastornos mixtos son frecuentes (Berend): alrededor de un tercio de las cetoacidosis diabéticas tiene uno, por diuresis osmótica, vómitos y la propia hiperventilación (ADA/EASD).',
      factores_riesgo: [
        'Choque, sepsis o ventilación mecánica',
        'Vómitos, sonda nasogástrica o diarrea',
        'Diuréticos',
        'Diabetes descompensada',
        'Enfermedad renal aguda o crónica',
        'Intoxicaciones: alcoholes tóxicos, salicilatos, metformina',
        'Embarazo y cirrosis (alcalosis respiratoria crónica)'
      ],
      clinica: 'La gasometría se lee con la historia. La duración de un trastorno respiratorio, aguda o crónica, sale a menudo de la historia y no de los números: una embarazada tiene una alcalosis respiratoria crónica. Los síntomas son los de la causa.',
      criterios_dx: 'Paso 1, pH: acidemia por debajo de 7.38, alcalemia por encima de 7.42. Paso 2, trastorno primario: metabólico si el exceso de base estándar sale de 0 ± 2 (menos de −2, acidosis; más de 2, alcalosis); respiratorio si la PaCO₂ pasa de 42 (acidosis) o baja de 38 (alcalosis). Paso 3, respuesta esperada (Berend): acidosis metabólica, PaCO₂ = 1.5 × HCO₃ + 8 ± 2; alcalosis metabólica, 0.7 × (HCO₃ − 24) + 40 ± 2; respiratoria aguda, HCO₃ +1 por cada 10 mmHg de PaCO₂ sobre 40 (−2 en la alcalosis); crónica, ±4 a 5 por cada 10. Fuera del rango: trastorno mixto. Paso 4, anión gap corregido por albúmina, siempre: si está alto, hay una acidosis metabólica aunque el pH sea normal o alcalémico.',
      laboratorio: 'Gasometría con pH, PaCO₂, bicarbonato y exceso de base estándar; sodio, cloro y albúmina para el anión gap; lactato, glucosa, cetonas capilares y creatinina según el contexto. La gasometría venosa da un pH parecido al arterial pero una PCO₂ poco fiable: para juzgar la respuesta respiratoria hace falta la arterial (Jung). El exceso de base estándar venoso se correlaciona bien con el arterial (Berend).',
      imagen: 'La que pida la causa; el trastorno ácido-base se diagnostica con la gasometría.',
      complementarios: 'Brecha osmolar en la acidosis de anión gap alto sin causa evidente; anión gap y pH urinarios solo en la acidosis de anión gap normal sin causa evidente; cloro urinario en la alcalosis metabólica.',
      dx_diferencial: 'Errores de lectura más que diagnósticos: tomar una compensación por un trastorno primario; confundir el exceso de base de sangre con el estándar; no corregir el anión gap por albúmina, lo que esconde la acidosis del hipoalbuminémico; dar por bueno un exceso de base cercano a 0 en una acidosis respiratoria crónica que suma un choque.',
      tx_medico: 'Se trata la causa, no el número. La gasometría y el lactato se repiten para medir la respuesta al tratamiento en las primeras horas.',
      tx_farmacologico: 'Ninguno por el trastorno en sí. El bicarbonato tiene indicaciones concretas (ver Acidemia metabólica grave) y no se da de rutina en la cetoacidosis ni en la parada cardiaca; la alcalosis metabólica sensible al cloro se trata con suero con cloro y potasio.',
      tx_intervencionista: 'Ventilación no invasiva en la acidosis respiratoria de la EPOC con pH de 7.35 o menos; ajuste del ventilador en la acidosis metabólica del ventilado; depuración extrarrenal en indicaciones concretas. Ver sus fichas.',
      criterios_uci: 'El pH solo no identifica al paciente crítico (Jung, 2−); la hiperlactatemia, sea cual sea su valor, sí es un marcador de gravedad (1+). Acidemia de 7.20 o menos con choque o lesión renal, acidosis respiratoria que no mejora con ventilación no invasiva e intoxicaciones graves.',
      criterios_tips: 'Embarazo: alcalosis respiratoria crónica esperable. Cirrosis: alcalosis respiratoria crónica por la progesterona que el hígado no metaboliza. EPOC con hipercapnia basal: el bicarbonato alto es respuesta, no alcalosis primaria, y una acidosis indica una agudización sobre la hipercapnia crónica.',
      criterios_trasplante: 'Toxicología ante sospecha de alcoholes tóxicos o salicilatos: su manejo requiere experiencia (Jung). Nefrología ante una acidosis tubular renal o la acidosis de la ERC.',
      seguimiento_hospitalario: 'Repetir la gasometría según la causa: en las primeras horas de una acidosis láctica o una cetoacidosis, y 1 a 4 horas después de iniciar la ventilación no invasiva, que es cuando mejoran el pH y la frecuencia respiratoria de quien va a responder.',
      seguimiento_ambulatorio: 'Bicarbonato sérico en la ERC y en la acidosis tubular renal en tratamiento con álcali.',
      pronostico: 'El de la causa. En el trauma, la odds ratio de muerte hospitalaria sube 8 a 14% por cada unidad que baja el exceso de base estándar arterial, y un valor por debajo de −6 indica acidosis metabólica grave (Berend).',
      algoritmo: [
        'pH: acidemia (menos de 7.38) o alcalemia (más de 7.42)',
        'Trastorno primario: exceso de base estándar y PaCO₂',
        'Respuesta secundaria: ¿la esperada? Si no, trastorno mixto',
        'Anión gap corregido por albúmina, siempre',
        'Si está alto: comparar su aumento con la caída del bicarbonato',
        'Integrar con la historia y buscar la causa'
      ]
    },
    {
      nombre: 'Acidosis metabólica: abordaje y anión gap',
      color: '#8c3a34',
      figura: 'algoritmo-acidosis-metabolica',
      definicion: 'Descenso primario del bicarbonato plasmático por acumulación de ácidos no respiratorios o por pérdida de bicarbonato, con pH bajo. La guía francesa toma un bicarbonato de menos de 20 mmol/L como buen indicador y habla de acidemia grave con pH de 7.20 o menos.',
      fisiopatologia: 'Dos mecanismos. Una carga de ácido cuyo anión no es el cloro (lactato, acetoacetato, β-hidroxibutirato, oxalato, glicolato, formiato, salicilato, sulfato) consume bicarbonato y sube el anión gap. Una pérdida de bicarbonato, digestiva o renal, se acompaña de retención de cloro y deja el anión gap normal (acidosis hiperclorémica). El anión gap normal lo forman sobre todo la albúmina y el fosfato: la hipoalbuminemia lo baja y puede esconder un anión acumulado.',
      epidemiologia: 'Frecuente en el paciente crítico, donde suele ser multifactorial: hiperlactatemia e insuficiencia renal sobre todo, con o sin pérdida de bicarbonato asociada (Jung).',
      factores_riesgo: [
        'Choque, sepsis e hipoperfusión',
        'Diabetes con déficit de insulina, ayuno, alcohol',
        'Insuficiencia renal aguda o crónica',
        'Diarrea, fístulas o ileostomía',
        'Metformina, salicilatos, alcoholes tóxicos',
        'Grandes volúmenes de suero salino al 0.9%'
      ],
      clinica: 'La de la causa. La acidemia grave tiene efectos cardiovasculares, respiratorios y sobre el metabolismo energético celular. La respuesta ventilatoria aumenta sobre todo el volumen corriente, más que la frecuencia: respiración profunda.',
      criterios_dx: 'Gasometría arterial ante un bicarbonato bajo, para descartar una alcalosis respiratoria (pH de más de 7.42 con PaCO₂ de menos de 38), confirmar la acidosis (pH de menos de 7.38 con bicarbonato de menos de 20) y buscar una acidosis respiratoria añadida (PaCO₂ por encima de la esperada, 1.5 × HCO₃ + 8 ± 2) (Jung, opinión de expertos). Después, el anión gap corregido por albúmina (2+): AG = Na − (Cl + HCO₃), normal 12 ± 4; corregido = AG + 0.25 × (40 − albúmina en g/L). Umbral patológico más usado: más de 12. Berend suma 2.5 por cada g/dL que baja la albúmina y advierte que la referencia depende del analizador.',
      laboratorio: 'Gasometría, sodio, cloro, potasio, albúmina, glucosa, creatinina y urea. En la de anión gap alto: lactato (un venoso normal lo descarta; uno alto se confirma con el arterial; nunca capilar), cetonas capilares mejor que en orina (1+), osmolalidad medida para la brecha osmolar y salicilemia.',
      imagen: 'La de la causa: foco séptico, isquemia intestinal.',
      complementarios: 'Anión gap y pH urinarios, solo en la acidosis de anión gap normal sin aniones no medidos ni causa evidente, y el pH urinario solo si se sospecha de verdad una acidosis tubular (Jung). Brecha osmolar ante una acidosis de anión gap alto sin causa aparente.',
      dx_diferencial: 'El bicarbonato bajo de la alcalosis respiratoria crónica, que es respuesta y no acidosis. Anión gap alto: láctica, cetoacidosis, insuficiencia renal, alcoholes tóxicos, salicilatos. Anión gap normal: pérdidas digestivas, acidosis tubular renal, ERC moderada, suero salino. Trampas (Jung): el glicolato del etilenglicol se lee como lactato en algunos analizadores; la cetoacidosis puede ser hiperclorémica al ingreso o pocas horas después; los vómitos pueden convertir una acidosis láctica en un cuadro de alcalosis.',
      tx_medico: 'Tratar la causa: perfusión en la láctica, líquidos e insulina en la cetoacidosis, antídoto y diálisis en los tóxicos. En el paciente ventilado, subir la frecuencia hasta 35 por minuto o el volumen corriente hasta 8 mL/kg vigilando la presión meseta y sin crear PEEP intrínseca; el objetivo es un pH de 7.15 o más, no normalizarlo, y la compensación ventilatoria solo es sintomática y transitoria (Jung).',
      tx_farmacologico: 'Bicarbonato sódico solo en indicaciones concretas (Jung): pérdida digestiva o renal de base mal tolerada (opinión de expertos); acidemia grave en la UCI (pH de 7.20 o menos, PaCO₂ de menos de 45) con lesión renal moderada a grave (2+); intoxicación por salicilatos, sea cual sea el pH. No de rutina en la parada cardiaca, salvo hiperpotasemia previa o tóxicos estabilizadores de membrana (1−), ni en la cetoacidosis (2−). Riesgos: hipopotasemia, hipernatremia, hipocalcemia, alcalemia de rebote y sobrecarga de agua y sodio.',
      tx_intervencionista: 'Depuración extrarrenal si el pH es de 7.15 o menos con choque o lesión renal pese al tratamiento y sin acidosis respiratoria grave (Jung, opinión de expertos). Indicaciones propias en la acidosis láctica por metformina, los alcoholes tóxicos y los salicilatos.',
      criterios_uci: 'Acidemia de 7.20 o menos, hiperlactatemia con choque, cetoacidosis (Jung la quiere vigilada idealmente en la UCI) e intoxicaciones graves.',
      criterios_tips: 'Hipoalbuminemia (crítico, desnutrición, hepatopatía, inflamación crónica, pérdida urinaria de albúmina): usar siempre el anión gap corregido. Ventilación mecánica: la respuesta respiratoria la fija el ventilador, no el paciente.',
      criterios_trasplante: 'Toxicología en los alcoholes tóxicos y los salicilatos; nefrología si se sospecha acidosis tubular renal o hay ERC.',
      seguimiento_hospitalario: 'Gasometría, potasio y lactato seriados. En el choque séptico, un aclaramiento del lactato de 30% a las 6 horas es el mejor punto de corte pronóstico (Jung).',
      seguimiento_ambulatorio: 'Según la causa: bicarbonato sérico en la ERC y en la acidosis tubular renal.',
      pronostico: 'El de la causa. El pH solo no identifica al paciente grave (2−); la hiperlactatemia, sí (1+).',
      algoritmo: [
        'Gasometría: confirmar la acidosis y descartar la alcalosis respiratoria',
        'PaCO₂ esperada = 1.5 × HCO₃ + 8 ± 2',
        'Anión gap corregido por albúmina',
        'Alto: lactato, cetonas, creatinina, brecha osmolar, salicilatos',
        'Normal: pérdida digestiva o renal; anión gap urinario si no hay causa evidente',
        'Tratar la causa; bicarbonato solo en indicaciones concretas'
      ]
    },
    {
      nombre: 'Acidosis láctica',
      color: '#8c3a34',
      definicion: 'Acidosis metabólica de anión gap alto por acumulación de lactato, cuando su producción supera su aclaramiento. Tipo A, con hipoxia tisular; tipo B, sin ella: B1 por enfermedad de base, B2 por fármacos y tóxicos, B3 por errores congénitos del metabolismo. El mecanismo puede ser mixto (Jung). La SSC 2026 llama intermedia a una elevación de más de 2 y menos de 4 mmol/L.',
      fisiopatologia: 'Desequilibrio entre la producción y el aclaramiento del lactato. La división en A y B es clásica, pero el mecanismo puede ser mixto y la misma causa aparece en los dos grupos: la sepsis está en ambos.',
      epidemiologia: 'Una elevación intermedia del lactato es frecuente en la sepsis y se asocia con mayor mortalidad (SSC). La acidosis láctica por metformina es rara: 10 a 12 por 100 000, con una mortalidad de 30 a 50% en una revisión y de 16.2% en otra serie (Jung).',
      factores_riesgo: [
        'Choque séptico, hemorrágico o cardiogénico',
        'Anemia grave, intoxicación por monóxido de carbono, isquemia de un órgano',
        'Convulsiones y ejercicio intenso',
        'Cáncer y hemopatías, insuficiencia hepática, VIH, malaria grave',
        'Metformina, linezolid, propofol, isoniazida, valproato, inhibidores de la transcriptasa inversa nucleósidos',
        'Agonistas beta, cianuro, salicilatos, cocaína y anfetaminas',
        'Déficit de tiamina'
      ],
      clinica: 'La de la causa: hipoperfusión, oliguria y alteración del estado mental en el choque; la enfermedad o el fármaco en la tipo B. La hipotensión o el lactato alto identifican la hipoperfusión inducida por la sepsis (SSC).',
      criterios_dx: 'Lactato alto con acidosis de anión gap alto. Un lactato venoso normal descarta la hiperlactatemia (opinión de expertos); uno venoso alto se confirma con el arterial (2+); el capilar no sirve para diagnosticarla (1−) (Jung). Acidosis láctica por metformina: lactato arterial de más de 5 mmol/L y pH de menos de 7.35 durante el tratamiento. En la sepsis, más de 2 mmol/L es el umbral de la definición Sepsis-3 de choque séptico y de 2 a 4 es una elevación intermedia (SSC).',
      laboratorio: 'Lactato arterial y seriado, gasometría, anión gap corregido. Lo que pida la causa: hemocultivos en la sepsis, nivel de fármacos o tóxicos según la historia.',
      imagen: 'La que busque el foco infeccioso o la isquemia.',
      complementarios: 'Si no se encuentra causa, pensar en un error congénito del metabolismo (Jung). Si el lactato de cabecera y el del laboratorio no coinciden, pensar en etilenglicol: algunos analizadores leen el glicolato como lactato.',
      dx_diferencial: 'Otras acidosis de anión gap alto: cetoacidosis, insuficiencia renal, alcoholes tóxicos (con un lactato falsamente alto por el glicolato) y salicilatos, que también suben el lactato.',
      tx_medico: 'Tratar la causa. En la sepsis con hipoperfusión, al menos 30 mL/kg de cristaloides en la reanimación inicial, y considerarla también con una elevación intermedia del lactato; usar el lactato seriado para guiar la reanimación, individualizando los líquidos según su descenso en vez de seguir hasta normalizarlo (SSC, rec. 51).',
      tx_farmacologico: 'Bicarbonato: la SSC 2026 sugiere no darlo para mejorar la hemodinámica ni para reducir los vasopresores en la acidemia láctica por hipoperfusión del choque séptico (rec. 95), y sí darlo con choque séptico, pH de 7.2 o menos y lesión renal AKIN 2 o 3 (rec. 96, certeza muy baja). Retirar el fármaco causante.',
      tx_intervencionista: 'En la acidosis láctica que sugiere intoxicación por metformina, depuración extrarrenal precoz si hay disfunción de órgano o no mejora en las primeras horas (Jung, opinión de expertos): corrige el trastorno y elimina el fármaco, cuyo nivel no siempre está disponible.',
      criterios_uci: 'Hiperlactatemia con choque o disfunción de órgano. Lactato de más de 4 mmol/L en el choque séptico.',
      criterios_tips: 'Metformina: no esperar el nivel del fármaco para dializar. Etilenglicol: el lactato puede estar falsamente alto. Vómitos asociados: el pH puede ser normal o alto pese a la acidosis láctica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Lactato en las primeras horas (2+). En el choque séptico, un aclaramiento de 30% a las 6 horas; en el trauma, no bajar o bajar menos de 20% en 2 a 4 horas empeora el pronóstico (Jung).',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'La hiperlactatemia, sea cual sea su valor, marca gravedad (1+): más de 4 mmol/L en el choque séptico y más de 2 en el trauma se asocian con peor pronóstico. En la acidosis por metformina, un lactato de más de 20 mmol/L se asocia con mortalidad (Jung).',
      algoritmo: [
        'Acidosis de anión gap alto: medir lactato; venoso normal lo descarta',
        'Venoso alto: confirmar con arterial',
        '¿Hipoperfusión? Tipo A: reanimar y tratar la causa',
        '¿Sin hipoxia? Tipo B: fármacos, tóxicos, enfermedad de base',
        'Lactato seriado para guiar la reanimación',
        'Metformina con disfunción de órgano: depuración precoz'
      ]
    },
    {
      nombre: 'Cetoacidosis',
      color: '#8a4a2e',
      definicion: 'Acidosis metabólica de anión gap alto por acumulación de cetoácidos (β-hidroxibutirato y acetoacetato). La diabética se define (ADA/EASD 2024) por glucosa de 200 mg/dL o más o diabetes conocida, β-hidroxibutirato de 3.0 mmol/L o más o cetonuria de 2+, y pH de menos de 7.3 o bicarbonato de menos de 18 mmol/L. Las otras son la alcohólica y la del ayuno. Aquí va su lado ácido-base; el manejo completo está en Cetoacidosis Diabética y Estado Hiperosmolar.',
      fisiopatologia: 'Déficit de insulina con exceso de hormonas contrarreguladoras: lipólisis y cetogénesis. En el ayuno de menos de 500 kcal al día, la insulina baja produce cetosis. El bebedor crónico con un atracón que termina en vómitos y ayuno puede hacer una cetoacidosis con o sin hiperglucemia. Los vómitos de la hiperémesis gravídica favorecen la cetosis por exceso de hormonas contrarreguladoras.',
      epidemiologia: 'Alrededor de 10% de las cetoacidosis diabéticas son euglucémicas, con glucosa de menos de 200 mg/dL, y en los últimos años la mayoría de ellas se deben a los inhibidores de SGLT2. Alrededor de un tercio de las cetoacidosis tiene un trastorno mixto (ADA/EASD).',
      factores_riesgo: [
        'Diabetes tipo 1 y diabetes con déficit de insulina',
        'Inhibidores de SGLT2',
        'Embarazo e hiperémesis gravídica',
        'Consumo crónico de alcohol con atracón, vómitos y ayuno',
        'Ingesta de menos de 500 kcal al día',
        'Insuficiencia hepática (cetoacidosis euglucémica)'
      ],
      clinica: 'Se instaura en horas o días: poliuria, polidipsia, pérdida de peso y deshidratación; náuseas, vómitos y dolor abdominal; respiración de Kussmaul. Suele estar alerta, salvo en la grave (ADA/EASD).',
      criterios_dx: 'ADA/EASD 2024: glucosa de 200 mg/dL o más o diabetes conocida; β-hidroxibutirato de 3.0 mmol/L o más o cetonuria de 2+; pH de menos de 7.3 o bicarbonato de menos de 18 mmol/L. Gravedad: leve, pH de más de 7.25 a menos de 7.30 o bicarbonato de 15 a 18; moderada, pH de 7.0 a 7.25 o bicarbonato de 10 a menos de 15; grave, pH de menos de 7.0 o bicarbonato de menos de 10. Medir cetonas capilares mejor que urinarias (Jung, 1+).',
      laboratorio: 'Glucosa, β-hidroxibutirato capilar o sérico, gasometría venosa, sodio, potasio, cloro, creatinina y urea. El anión gap no se recomienda como criterio de primera línea porque un tercio tiene trastornos mixtos y la acidosis hiperclorémica es frecuente tras el tratamiento (ADA/EASD). La cetonuria solo mide acetoacetato y puede persistir sin cetonemia significativa (Jung).',
      imagen: 'La del factor desencadenante.',
      complementarios: 'Electrocardiograma: cambios de la repolarización por hiperpotasemia o isquemia (ADA/EASD).',
      dx_diferencial: 'Cetosis del ayuno, cetoacidosis alcohólica, cetosis del embarazo y de la hiperémesis (ADA/EASD). Otras acidosis de anión gap alto. Una cetoacidosis con vómitos puede tener un pH alto: Berend describe un diabético con pH de 7.53 y anión gap corregido de 26.5 (cetoalcalosis).',
      tx_medico: 'Líquidos IV, insulina y electrolitos, y tratar el desencadenante (ADA/EASD). Insulina IV continua (2+), sin bolo previo (2−), a dosis baja: 0.1 UI/kg/h sin pasar de 10 UI/h; subirla, si no hay hipopotasemia, cuando no se alcanza un descenso de las cetonas de 0.5 mmol/L/h, un ascenso del bicarbonato de 3 mmol/L/h y un descenso de la glucosa de 3 mmol/L/h (Jung).',
      tx_farmacologico: 'Bicarbonato no de rutina: líquidos e insulina suelen bastar (ADA/EASD; Jung, 2−). Considerarlo si el pH es menor de 7.0: 100 mmol de bicarbonato sódico al 8.4% en 400 mL de agua estéril cada 2 horas hasta un pH de más de 7.0 (ADA/EASD). Riesgos: hipopotasemia, menor captación tisular de oxígeno, edema cerebral y acidosis paradójica del sistema nervioso central.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Cetoacidosis grave (pH de menos de 7.0, bicarbonato de menos de 10, estupor o coma) en la UCI (ADA/EASD). Jung la quiere vigilada idealmente en la UCI por el riesgo de hipopotasemia, hipoglucemia, edema pulmonar y cerebral.',
      criterios_tips: 'Euglucémica: inhibidores de SGLT2, embarazo, alcohol, insuficiencia hepática; la glucosa normal no la descarta. Embarazo: la hiperémesis añade trastornos mixtos que complican el diagnóstico. Tras el tratamiento aparece a menudo una acidosis hiperclorémica que no debe confundirse con cetoacidosis persistente.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Glucosa capilar cada 1 a 2 horas; potasio, pH y cetonas. Resolución: cetonas de menos de 0.6 mmol/L con pH venoso de 7.3 o más o bicarbonato de 18 o más (ADA/EASD).',
      seguimiento_ambulatorio: 'Ver Cetoacidosis Diabética y Estado Hiperosmolar.',
      pronostico: 'Depende del desencadenante y de las complicaciones del tratamiento: hipopotasemia, hipoglucemia, edema pulmonar y edema cerebral (Jung).',
      algoritmo: [
        'Glucosa, β-hidroxibutirato y gasometría venosa',
        'Criterios: cetonemia de 3 o más con pH de menos de 7.3 o bicarbonato de menos de 18',
        'Gravedad por pH, bicarbonato y estado mental',
        'Líquidos, insulina IV a 0.1 UI/kg/h y potasio',
        'Bicarbonato solo con pH de menos de 7.0',
        'Resolución: cetonas de menos de 0.6 con pH de 7.3 o bicarbonato de 18'
      ]
    },
    {
      nombre: 'Intoxicación por metanol y etilenglicol',
      color: '#6b2f2a',
      definicion: 'Acidosis metabólica de anión gap alto con brecha osmolar elevada por la ingesta de un alcohol tóxico. La toxicidad no es del alcohol sino de sus metabolitos: ácido fórmico del metanol, ácidos glicólico y oxálico del etilenglicol.',
      fisiopatologia: 'La alcohol deshidrogenasa convierte el alcohol en sus metabolitos tóxicos. Al principio se acumula el alcohol sin ionizar y sube la brecha osmolar; a medida que se metaboliza, la brecha cae y sube el anión gap. El etanol ingerido a la vez compite por la enzima, retrasa el metabolismo y prolonga la brecha. El oxalato del etilenglicol precipita como cristales en pulmón, corazón y riñón.',
      epidemiologia: 'Se ingiere etanol a la vez en 10 a 60% de las intoxicaciones por metanol y etilenglicol (Kraut).',
      factores_riesgo: [
        'Anticongelante, refrigerante de motor, líquido de frenos (etilenglicol)',
        'Líquido limpiaparabrisas, combustibles, alcohol adulterado (metanol)',
        'Intento suicida (etilenglicol en el adulto)',
        'Bebidas adulteradas con etilenglicol o metanol en lugar de etanol'
      ],
      clinica: 'Primero depresión del sensorio, luego disfunción de órgano. Metanol: disminución de la visión en 29 a 72%, a veces ceguera, dolor abdominal, coma; los hallazgos evolucionan en 6 a 24 horas y pueden retrasarse 72 a 96 horas si se ingirió etanol. Etilenglicol: alteración neurológica en las primeras 12 horas, cardiopulmonar a las 12 a 24 horas y lesión renal aguda a las 48 a 72 horas (Kraut).',
      criterios_dx: 'Sospecha clínica con acidosis de anión gap alto y brecha osmolar elevada. Osmolalidad estimada = 2 × Na + BUN/2.8 + glucosa/18 (mg/dL); brecha = medida − estimada. Una brecha normal no descarta la intoxicación: la basal puede ser baja o negativa y la brecha cae con el tiempo. La confirmación es la concentración sérica del alcohol, que a menudo no se obtiene a tiempo (Kraut).',
      laboratorio: 'Gasometría, anión gap, osmolalidad medida por descenso del punto de congelación, sodio, urea, glucosa, etanol, creatinina, calcio (hipocalcemia en el etilenglicol), y concentración de metanol o etilenglicol si está disponible. Lactato: el glicolato puede dar una lectura falsamente alta (Kraut).',
      imagen: 'No aplica.',
      complementarios: 'Sedimento urinario: cristales de oxalato cálcico, dihidrato al principio y monohidrato después, en el etilenglicol. Fondo de ojo y valoración visual en el metanol.',
      dx_diferencial: 'Otras acidosis de anión gap alto: láctica, cetoacidosis, salicilatos. Isopropanol: brecha osmolar alta con acetonemia y cetonuria. Propilenglicol de infusiones prolongadas (lorazepam): brecha osmolar alta, casi siempre aislada, y a veces acidosis láctica (Kraut).',
      tx_medico: 'Soporte y antídoto precoz. El bicarbonato IV corrige la acidosis y aumenta la ionización del formiato, lo que facilita su excreción y reduce su paso al nervio óptico (Kraut).',
      tx_farmacologico: 'Antídoto si la concentración pasa de 20 mg/dL con ingesta documentada, o si hay sospecha fundada con brecha osmolar de más de 10 o acidosis sin causa (AACT). Fomepizol: 15 mg/kg de carga y 10 mg/kg cada 12 horas, 15 mg/kg cada 12 horas pasadas 48 horas, y otra dosis tras la diálisis. Alternativa: etanol IV con una concentración objetivo de 100 mg/dL. Metanol: ácido fólico 1 mg/kg cada 4 a 6 horas. Etilenglicol: piridoxina y tiamina (Kraut).',
      tx_intervencionista: 'Hemodiálisis intermitente, que elimina el alcohol más rápido que la terapia continua, con pH de menos de 7.3, metanol o etilenglicol de más de 50 mg/dL, etilenglicol de más de 300 tras el antídoto, lesión renal aguda, alteración visual o deterioro de los signos vitales pese al soporte (Kraut). Jung sugiere depurar si el anión gap pasa de 20, hay insuficiencia renal o alteración visual.',
      criterios_uci: 'Intoxicación grave, inestabilidad hemodinámica o tratamiento con etanol IV; con fomepizol y estabilidad puede manejarse fuera de la UCI (Kraut).',
      criterios_tips: 'Etanol ingerido a la vez: retrasa los síntomas y prolonga la brecha osmolar; suma 2.17 mOsm/kg por cada 10 mg/dL. Sin concentración del tóxico disponible, se estima por la brecha osmolar.',
      criterios_trasplante: 'Toxicología y nefrología desde el inicio: el manejo requiere experiencia y, a menudo, diálisis (Jung).',
      seguimiento_hospitalario: 'Gasometría, electrolitos, función renal y osmolalidad para valorar la respuesta. Mantener el tratamiento hasta que el metanol o el etilenglicol bajen de 20 a 30 mg/dL; la redistribución puede obligar a repetir la diálisis (Kraut).',
      seguimiento_ambulatorio: 'Secuelas neurológicas que pueden aparecer días o semanas después; valoración psiquiátrica si fue intencionada.',
      pronostico: 'El pH al ingreso se correlaciona con el pronóstico: menos de 7.0 predice la muerte y más de 7.22 se asocia con supervivencia; un anión gap de más de 24, o de más de 20 con inestabilidad hemodinámica, se correlaciona con el formiato y con el pronóstico (Jung).',
      algoritmo: [
        'Acidosis de anión gap alto sin causa evidente: brecha osmolar',
        'Sospecha con brecha de más de 10 o acidosis sin causa: fomepizol',
        'Indicación de diálisis: pH de menos de 7.3, más de 50 mg/dL, lesión renal, visión',
        'Ácido fólico (metanol); piridoxina y tiamina (etilenglicol)',
        'Mantener hasta menos de 20 a 30 mg/dL'
      ]
    },
    {
      nombre: 'Intoxicación por salicilatos',
      color: '#7a3d3d',
      definicion: 'Intoxicación por ácido acetilsalicílico u otros salicilatos, aguda (ingesta única, a menudo intencionada) o crónica (sobredosis inadvertida en quien los toma de forma terapéutica). Es la causa clásica de alcalosis respiratoria con acidosis metabólica de anión gap alto.',
      fisiopatologia: 'El salicilato estimula directamente el centro respiratorio (alcalosis respiratoria) y desacopla la fosforilación oxidativa, con acumulación de lactato y cetoácidos (acidosis de anión gap alto); el salicilato en sí aporta poco al anión gap. La acidemia lo protona y lo hace liposoluble, de modo que entra en el sistema nervioso central: por eso la acidemia, incluida la breve apnea de una intubación, empeora al paciente. Un pH urinario alto atrapa el salicilato ionizado en la luz tubular.',
      epidemiologia: 'Más de la mitad tiene alcalosis respiratoria con acidosis de anión gap alto; 20 a 22%, una alcalosis respiratoria pura. Con depresores del sistema nervioso ingeridos a la vez, 23% tiene acidosis respiratoria, frente a 2% con salicilatos solos (Palmer y Clegg).',
      factores_riesgo: [
        'Adulto joven con antecedente psiquiátrico o sobredosis previa (aguda)',
        'Anciano que toma ácido acetilsalicílico de forma crónica (crónica)',
        'Preparados de cubierta entérica o ingestas repetidas',
        'Ingesta simultánea de etanol u opioides'
      ],
      clinica: 'Aguda: en 1 a 2 horas, acúfenos, vértigo, náuseas, vómitos e hiperpnea. Con 50 a 70 mg/dL, fiebre, sudoración, apatía e incoordinación. Con más de 75 mg/dL, alucinaciones, convulsiones, edema cerebral, coma, edema pulmonar no cardiogénico y colapso cardiovascular. La crónica da síntomas con niveles más bajos y puede parecer una sepsis (Palmer y Clegg).',
      criterios_dx: 'Clínica con salicilemia por encima del rango terapéutico (15 a 30 mg/dL) y el trastorno ácido-base típico. El nivel se correlaciona poco con la gravedad, sobre todo en la crónica, y un nivel bajo o indetectable no permite relajarse si la clínica lo sugiere: se repite, porque la absorción puede retrasarse (Palmer y Clegg).',
      laboratorio: 'Salicilemia seriada, gasometría arterial, anión gap, potasio (la hipopotasemia es frecuente y empeora con la alcalinización), glucosa, calcio iónico, creatinina, lactato. Cloro: puede estar falsamente alto en algunos analizadores, y entonces el anión gap sale normal (Palmer y Clegg).',
      imagen: 'Radiografía de tórax si hay hipoxemia: edema pulmonar no cardiogénico.',
      complementarios: 'Pruebas de otros tóxicos ingeridos a la vez.',
      dx_diferencial: 'Sepsis (sobre todo en el anciano con intoxicación crónica), otras acidosis de anión gap alto, alcoholes tóxicos, cetoacidosis, encefalopatías metabólicas.',
      tx_medico: 'No hay antídoto. Soporte respiratorio y circulatorio y consulta precoz con toxicología. Líquidos (Ringer lactato o suero fisiológico) a 10 a 20 mL/kg/h las primeras 2 horas, ajustados después a una diuresis de 1 a 1.5 mL/kg/h, sin forzar la diuresis. Carbón activado si está alerta y colabora. La glucosa IV (0.5 a 1 g/kg) puede revertir el delirio: el cerebro puede estar hipoglucémico con glucemia normal (Palmer y Clegg).',
      tx_farmacologico: 'Bicarbonato sódico en todo paciente sintomático con salicilemia por encima del rango terapéutico, aunque predomine la alcalosis respiratoria: bolo de 1 mmol/kg y después 3 ampollas de 44 mmol en 1 L de glucosado al 5%, para un pH urinario de más de 7.5 sin subir el arterial de 7.5; añadir 40 mmol de cloruro potásico por litro si no hay lesión renal ni oliguria. El bicarbonato oral está contraindicado: acelera la disolución de las tabletas (Palmer y Clegg). Jung sugiere bicarbonato sea cual sea el pH.',
      tx_intervencionista: 'Hemodiálisis convencional con signos graves (edema cerebral, distrés respiratorio, lesión renal, alteraciones hidroelectrolíticas graves) sea cual sea el nivel, con salicilemia de más de 90 mg/dL aunque no haya síntomas, o de más de 80 con función renal alterada (Palmer y Clegg). Jung añade la afectación neurológica y un pH de 7.20 o menos. Intubar solo si hay hipoventilación, con 2 mmol/kg de bicarbonato antes y sin bajar la ventilación minuto.',
      criterios_uci: 'Alteración neurológica, edema pulmonar, acidemia, necesidad de diálisis o de intubación.',
      criterios_tips: 'Acidemia: es un signo de alarma, porque indica disfunción de órgano y aumenta la entrada del salicilato en el sistema nervioso. Intubación: la apnea de la inducción baja el pH y precipita el deterioro; la hace el más experto. Niño pequeño: el pH ácido es más frecuente.',
      criterios_trasplante: 'Toxicología desde el inicio (Jung, Palmer y Clegg).',
      seguimiento_hospitalario: 'Salicilemia y gasometría seriadas, pH urinario, potasio y calcio iónico (la alcalinización puede bajarlo y dar tetania). Suspender la alcalinización cuando el salicilato baje de 40 mg/dL, el pH se normalice, la acidosis se resuelva y el paciente esté asintomático (Palmer y Clegg).',
      seguimiento_ambulatorio: 'Valoración psiquiátrica en la intoxicación intencionada; revisar las dosis en la crónica.',
      pronostico: 'Con más de 90 mg/dL el riesgo de muerte es alto aun sin síntomas (Jung). En una serie retrospectiva de pacientes ventilados con salicilemia de más de 50 mg/dL, la mortalidad fue de 76%, no usar depuración se asoció con más mortalidad y nadie sobrevivió por encima de 80 mg/dL.',
      algoritmo: [
        'Sospecha: acúfenos, vómitos, hiperpnea, alcalosis respiratoria con anión gap alto',
        'Salicilemia seriada y gasometría arterial',
        'Líquidos sin forzar diuresis; glucosa si hay delirio',
        'Bicarbonato IV: pH urinario de más de 7.5, arterial de no más de 7.5',
        'Diálisis: signos graves, más de 90 mg/dL, o más de 80 con función renal alterada'
      ]
    },
    {
      nombre: 'Acidosis metabólica de anión gap normal',
      color: '#8c5a34',
      definicion: 'Acidosis metabólica con anión gap corregido normal: la pérdida de bicarbonato, digestiva o renal, se acompaña de retención de cloro (acidosis hiperclorémica). También la producen el suero salino abundante y la falta de excreción renal de ácido.',
      fisiopatologia: 'Cuando se pierde bicarbonato, el riñón retiene cloro para mantener la neutralidad eléctrica y el anión gap no cambia. En la pérdida digestiva el riñón responde excretando más amonio; en la acidosis tubular, no puede. El anión gap urinario estima la excreción de amonio: muy negativo cuando el riñón la aumenta (Jung).',
      epidemiologia: 'Los estudios en urgencias y UCI apenas han evaluado el anión gap urinario; un único estudio sugiere que la acidosis tubular es frecuente en la UCI, con un nivel de evidencia bajo (Jung).',
      factores_riesgo: [
        'Diarrea, fístulas pancreáticas o biliares, ileostomía de alto débito',
        'Acetazolamida y otros inhibidores de la anhidrasa carbónica',
        'Suero salino al 0.9% en grandes volúmenes',
        'ERC con filtrado de 30 a 40 mL/min/1.73 m²',
        'Acidosis tubular renal',
        'Fase de recuperación de una cetoacidosis'
      ],
      clinica: 'La de la causa: diarrea, deshidratación; debilidad muscular por hipopotasemia en la acidosis tubular distal.',
      criterios_dx: 'Acidosis metabólica con anión gap corregido de 12 o menos. Si la causa no es evidente, anión gap urinario = Na + K − Cl urinarios: negativo, pérdida digestiva; cero o positivo, acidosis tubular o hipoaldosteronismo hiporreninémico (Jung, opinión de expertos). En toda acidosis, el anión gap sérico es la primera prueba, y la de anión gap normal está presente en todos los tipos de acidosis tubular (Palmer).',
      laboratorio: 'Gasometría, sodio, potasio, cloro y albúmina; sodio, potasio y cloro urinarios para el anión gap urinario; creatinina y filtrado.',
      imagen: 'No aplica.',
      complementarios: 'pH urinario solo si hay sospecha fundada de acidosis tubular renal (Jung). Ver la ficha Acidosis tubular renal.',
      dx_diferencial: 'Diarrea frente a acidosis tubular: el anión gap urinario negativo apunta a la pérdida digestiva. Suero salino (antecedente de reanimación con mucho volumen). Una acidosis de anión gap alto con hipoalbuminemia, que parece de anión gap normal si no se corrige. Una cetoacidosis que se presenta hiperclorémica.',
      tx_medico: 'Tratar la causa: reponer las pérdidas digestivas, cambiar el suero salino por soluciones balanceadas, retirar la acetazolamida.',
      tx_farmacologico: 'Bicarbonato sódico para compensar la pérdida digestiva o renal de base cuando se tolera mal (Jung, opinión de expertos). En la acidosis tubular, álcali según el tipo (Palmer).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Acidemia grave con mala tolerancia clínica o hipopotasemia grave.',
      criterios_tips: 'Paciente crítico: el anión gap urinario está poco validado en urgencias y UCI y su correlación con el amonio es débil (Jung).',
      criterios_trasplante: 'Nefrología ante una acidosis tubular renal.',
      seguimiento_hospitalario: 'Gasometría y potasio durante la reposición.',
      seguimiento_ambulatorio: 'Según la causa.',
      pronostico: 'El de la causa.',
      algoritmo: [
        'Acidosis metabólica con anión gap corregido normal',
        '¿Causa evidente? Diarrea, salino, acetazolamida: tratarla',
        'Sin causa evidente: anión gap urinario',
        'Negativo: digestiva; cero o positivo: renal',
        'Renal: potasio, pH urinario y rasgos de Fanconi para el tipo'
      ]
    },
    {
      nombre: 'Acidosis tubular renal',
      color: '#5a4a6b',
      figura: 'tipos-acidosis-tubular',
      definicion: 'Acidosis metabólica de anión gap normal por un defecto tubular en la excreción de ácido o en la reabsorción de bicarbonato, con filtrado normal o poco reducido. Tipo 1 o distal (no acidifica la orina), tipo 2 o proximal (pierde bicarbonato) y tipo 4 o hiperpotasémica (déficit de aldosterona o resistencia a ella). La tipo 3, mixta, es rara (Palmer).',
      fisiopatologia: 'Distal: las células intercaladas no secretan H⁺; la orina no baja de pH 5.3 pese a la acidosis y se pierde potasio. Proximal: baja el umbral de reabsorción de bicarbonato (normal, unos 25 mmol/L); el bicarbonato se estabiliza en 16 a 20 y la orina se acidifica una vez por debajo del umbral. Tipo 4: menos secreción de H⁺ y de K⁺ en el colector cortical; la hiperpotasemia reduce la síntesis de amonio y empeora la acidosis.',
      epidemiologia: 'El mieloma múltiple es la causa más frecuente de acidosis tubular proximal en el adulto. La tipo 4 aparece sobre todo en la diabetes y la nefritis intersticial (Palmer).',
      factores_riesgo: [
        'Distal: Sjögren, lupus, anfotericina B, litio, ibuprofeno',
        'Proximal: mieloma múltiple, tenofovir, ifosfamida, valproato, topiramato',
        'Tipo 4: diabetes, AINE, IECA, trimetoprima, heparina, inhibidores de la calcineurina',
        'Nefrolitiasis o nefrocalcinosis (distal)'
      ],
      clinica: 'Distal: debilidad muscular por hipopotasemia, nefrolitiasis, nefrocalcinosis y enfermedad ósea; a veces la clínica del Sjögren (sequedad de ojos y boca). Proximal con Fanconi: glucosuria con glucemia normal, hipofosfatemia, hipouricemia y proteinuria. Tipo 4: hiperpotasemia, a menudo descubierta en un diabético o en una nefritis intersticial.',
      criterios_dx: 'Acidosis hiperclorémica de anión gap normal con anión gap urinario cero o positivo. Tabla 1 de Palmer: distal, pH urinario de más de 5.3, bicarbonato de 10 a 20, potasio de menos de 3.5, anión gap urinario positivo tras la sobrecarga de cloruro amónico; proximal, pH urinario de menos de 5.5, bicarbonato de 16 a 20, potasio bajo, excreción fraccional de bicarbonato de más de 15% o pH urinario de más de 7.5 tras la sobrecarga de bicarbonato, y rasgos de Fanconi; tipo 4, potasio de 5.5 a 6.5, pH urinario de menos de 5.5, potasio urinario de menos de 40 mmol/L o excreción fraccional de menos de 20%.',
      laboratorio: 'Gasometría, electrolitos séricos y urinarios, pH urinario en orina fresca, glucosuria, fosfato y ácido úrico séricos y urinarios, proteinuria y electroforesis de proteínas (mieloma), renina y aldosterona en la tipo 4.',
      imagen: 'Ecografía renal: nefrocalcinosis y litiasis en la distal.',
      complementarios: 'Distal: sobrecarga oral de cloruro amónico, 100 mg/kg; a las 6 horas el anión gap urinario es positivo. Da náuseas y vómitos, y la prueba de furosemida y fludrocortisona es una alternativa. Proximal: sobrecarga IV de bicarbonato (Palmer).',
      dx_diferencial: 'Diarrea (anión gap urinario negativo), ERC con filtrado de 30 a 40, uso de acetazolamida o topiramato, suero salino.',
      tx_medico: 'Tratar la causa y retirar los fármacos implicados. En la tipo 4, bajar el potasio a menudo corrige la acidosis, porque aumenta la síntesis de amonio; restringir el potasio de la dieta y retirar los fármacos no esenciales que lo suben. Una dieta con menos proteína animal y más frutas y verduras reduce la carga de ácido (Palmer).',
      tx_farmacologico: 'Distal: bicarbonato sódico o potásico, 1 a 2 mmol/kg/día, que también corrige la hipopotasemia; citrato potásico si hay litiasis o nefrocalcinosis. Proximal: álcali a dosis altas, 10 a 15 mmol/kg/día, como sal de potasio (citrato potásico) para no agravar la hipopotasemia, más vitamina D, fosfato e hidroclorotiazida. Tipo 4: fludrocortisona a dosis baja, diurético de asa si no se tolera, bicarbonato oral si el bicarbonato es de menos de 22 y quelantes de potasio (patirómero, ciclosilicato de sodio y zirconio) (Palmer).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Hipopotasemia grave con debilidad o arritmia en la distal; hiperpotasemia grave en la tipo 4.',
      criterios_tips: 'Litiasis renal: cribar acidosis tubular, y pensar en la forma incompleta, con bicarbonato normal. Proximal: la corrección completa suele ser imposible porque el álcali se pierde por la orina.',
      criterios_trasplante: 'Nefrología en todas; hematología si se sospecha mieloma.',
      seguimiento_hospitalario: 'Potasio durante el inicio del álcali.',
      seguimiento_ambulatorio: 'Bicarbonato y potasio séricos, calcio y citrato urinarios en la distal con litiasis, función renal.',
      pronostico: 'El de la causa. En la tipo 4, corregir el potasio suele corregir también la acidosis.',
      algoritmo: [
        'Acidosis de anión gap normal con anión gap urinario cero o positivo',
        'Potasio alto (5.5 a 6.5) y pH urinario de menos de 5.5: tipo 4',
        'Potasio bajo y pH urinario de más de 5.3: distal',
        'Potasio bajo con glucosuria normoglucémica, hipofosfatemia o hipouricemia: proximal',
        'Álcali según el tipo; en la tipo 4, bajar el potasio'
      ]
    },
    {
      nombre: 'Acidosis metabólica de la enfermedad renal crónica',
      color: '#4a5a6b',
      definicion: 'Acidosis metabólica por la pérdida progresiva de masa renal funcional, que impide excretar la carga diaria de ácido. Primero es de anión gap normal y, en la ERC avanzada, de anión gap alto (acidosis urémica).',
      fisiopatologia: 'Al principio, cada nefrona aumenta la síntesis de amonio y la secreción de ácido. Con un filtrado de 30 a 40 mL/min/1.73 m² esa adaptación ya no basta y aparece una acidosis de anión gap normal; con menos de 15 a 20 se retienen sulfato, fosfato y otros aniones y el anión gap sube (Palmer).',
      epidemiologia: 'El bicarbonato empieza a bajar de forma progresiva cuando el filtrado cae de 60, sobre todo en G4 y G5. La prevalencia ajustada de un bicarbonato de menos de 22 mmol/L va de 7.7% (con diabetes) y 6.7% (sin ella) en G3 A1 a 38.3% y 35.9% en G5 A3 (KDIGO 2024).',
      factores_riesgo: [
        'Filtrado glomerular de menos de 60 mL/min/1.73 m²',
        'Albuminuria A2 y A3',
        'Dieta rica en proteína animal'
      ],
      clinica: 'Casi siempre asintomática; se descubre en la bioquímica. En estudios observacionales se asocia con catabolismo proteico, pérdida de masa muscular, inflamación, peor función cardiaca y mortalidad, sin que se haya demostrado que la cause (KDIGO 2024).',
      criterios_dx: 'Bicarbonato sérico bajo en un paciente con ERC, sin otra causa. KDIGO 2024 propone tratar para evitar que baje de 18 mmol/L (Practice Point 3.10.1).',
      laboratorio: 'Bicarbonato sérico (en la bioquímica venosa basta), potasio, creatinina y filtrado, albuminuria. Gasometría si el bicarbonato es muy bajo o hay dudas sobre un trastorno mixto.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Acidosis tubular tipo 4 en el diabético con ERC leve e hiperpotasemia; pérdidas digestivas; una alcalosis respiratoria crónica que baje el bicarbonato.',
      tx_medico: 'Limitar los alimentos ricos en ácido y aumentar los alcalinizantes (menos proteína animal, más frutas y verduras) reduce la producción endógena neta de ácido (KDIGO 2024, Palmer).',
      tx_farmacologico: 'Considerar tratamiento farmacológico, con o sin intervención dietética, para evitar que el bicarbonato baje de 18 mmol/L (Practice Point 3.10.1); vigilar que no suba por encima de lo normal y que no empeoren la presión arterial, el potasio ni la volemia (Practice Point 3.10.2). Los ensayos con placebo no han demostrado que corregir el bicarbonato mejore desenlaces, y el BiCARB (G3 a G4, 60 años o más, bicarbonato de menos de 22) no mostró beneficio; KDIGO lo considera aun así adecuado para evitar una acidosis más grave (KDIGO 2024).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Sobrecarga de volumen o hipertensión difíciles: el bicarbonato sódico aporta sodio, y hay que vigilar la presión arterial y la volemia.',
      criterios_trasplante: 'Nefrología, según el estadio de la ERC.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Bicarbonato sérico con la periodicidad del estadio de la ERC; presión arterial, potasio y volemia si se trata.',
      pronostico: 'El de la ERC.',
      algoritmo: [
        'ERC con bicarbonato bajo',
        'Descartar otras causas y trastornos mixtos',
        'Dieta con menos ácido',
        'Tratar para que no baje de 18 mmol/L',
        'Vigilar presión arterial, potasio y volemia'
      ]
    },
    {
      nombre: 'Alcalosis metabólica',
      color: '#3d5a73',
      definicion: 'Elevación primaria del bicarbonato plasmático por pérdida de ácido (digestiva o renal) o ganancia de base, con pH alto. Berend la define por un exceso de base estándar de más de 2 mmol/L con alcalemia (pH de más de 7.42).',
      fisiopatologia: 'Tres fases (Do). Generación: pérdida de H⁺ y Cl⁻ por el tubo digestivo (vómitos) o el riñón (diuréticos), o aporte de álcali. Mantenimiento: el riñón, que normalmente elimina el exceso de bicarbonato con facilidad, deja de hacerlo por filtrado bajo, depleción de volumen y de cloro, hipopotasemia, aldosterona y PaCO₂ alta. Corrección: al reponer el volumen, el cloro y el potasio y tratar la causa. La falta de cloro en la luz bloquea la secreción de bicarbonato por la pendrina.',
      epidemiologia: 'Las causas más frecuentes son los vómitos, los diuréticos, la hipopotasemia y el exceso de aldosterona; las raras, la hipercalcemia, el síndrome de leche y alcalinos, Gitelman y Bartter (Berend).',
      factores_riesgo: [
        'Vómitos o sonda nasogástrica',
        'Diuréticos de asa o tiazidas',
        'Hiperaldosteronismo primario, estenosis de la arteria renal, Cushing',
        'Regaliz o carbenoxolona',
        'Hipopotasemia e hipomagnesemia',
        'Calcio con álcali (síndrome de calcio y álcali)',
        'Corrección rápida de una hipercapnia crónica',
        'Fibrosis quística'
      ],
      clinica: 'Sistema nervioso central (de la confusión al coma), parestesias, arritmias, debilidad y fasciculaciones; parte se debe a la hipopotasemia y la hipofosfatemia que acompañan (Do). Los de la causa: depleción de volumen en los vómitos y los diuréticos, hipertensión en el exceso de mineralocorticoides.',
      criterios_dx: 'pH alto con bicarbonato alto; gasometría arterial o al menos venosa. PaCO₂ esperada = 0.7 × (HCO₃ − 24) + 40 ± 2: si está por encima, hay además acidosis respiratoria; por debajo, alcalosis respiratoria (Berend). Un anión gap corregido de más de 15 a 20 revela una acidosis de anión gap alto añadida. La causa se orienta con el cloro urinario: menos de 20 mmol/L, contracción de volumen sensible al cloro; más de 20 con hipertensión, exceso de mineralocorticoides (Do).',
      laboratorio: 'Gasometría, sodio, potasio, cloro, magnesio, calcio, creatinina; cloro, sodio y potasio urinarios. Vómitos: sodio urinario de menos de 10 y cloro de menos de 20. Diuréticos en uso: electrolitos urinarios altos (Do). Renina y aldosterona si hay hipertensión.',
      imagen: 'La de la causa: TC suprarrenal tras confirmar un hiperaldosteronismo; eco-Doppler renal si se sospecha estenosis.',
      complementarios: 'Detección de diuréticos en orina si se sospecha su uso oculto; calcio y PTH si hay hipercalcemia (síndrome de calcio y álcali).',
      dx_diferencial: 'El bicarbonato alto de la acidosis respiratoria crónica, que es respuesta. Vómitos ocultos frente a diuréticos ocultos (el cloro urinario los separa, salvo con el diurético en uso). Bartter y Gitelman frente al uso de diuréticos. Fibrosis quística, que pierde cloro por la orina.',
      tx_medico: 'Sensible al cloro (cloro urinario de menos de 20): suero con cloro y reposición de potasio; un cloro urinario que sube indica que la expansión es suficiente. Resistente al cloro (más de 20 con hipertensión): quitar la fuente de mineralocorticoides, corregir el potasio, restringir el sodio y añadir potasio a la dieta (Do). Síndrome de calcio y álcali: primero expandir el volumen.',
      tx_farmacologico: 'Reponer potasio, oral o IV según la gravedad, en todas. Antagonista mineralocorticoide (espironolactona, eplerenona) o amilorida en el hiperaldosteronismo y los estados de exceso de mineralocorticoides. Acetazolamida para aumentar la excreción de bicarbonato: su efecto se atenúa con la contracción de volumen y está relativamente contraindicada en la insuficiencia renal (Do).',
      tx_intervencionista: 'Suprarrenalectomía en el adenoma productor de aldosterona; tratamiento del tumor en el Cushing (ver HTA secundaria).',
      criterios_uci: 'Alcalemia grave con arritmias, alteración del nivel de conciencia o hipopotasemia grave.',
      criterios_tips: 'EPOC con hipercapnia crónica ventilado: bajar la PaCO₂ demasiado rápido deja el bicarbonato alto sin compensar (alcalosis poshipercápnica). Fibrosis quística: alcalosis con depleción de volumen y cloro urinario alto (Do).',
      criterios_trasplante: 'Endocrinología si hay exceso de mineralocorticoides; nefrología ante sospecha de Bartter o Gitelman.',
      seguimiento_hospitalario: 'Potasio, cloro urinario y gasometría durante la reposición.',
      seguimiento_ambulatorio: 'Potasio y bicarbonato en el tratamiento con diuréticos y en las tubulopatías.',
      pronostico: 'Bueno si se corrige la causa y los factores de mantenimiento.',
      algoritmo: [
        'Alcalemia con bicarbonato alto: PaCO₂ esperada',
        'Anión gap corregido: ¿acidosis añadida?',
        'Cloro urinario de menos de 20: suero con cloro y potasio',
        'Más de 20 con hipertensión: exceso de mineralocorticoides',
        'Más de 20 sin hipertensión: diuréticos en uso, Bartter, Gitelman',
        'Corregir siempre el potasio'
      ]
    },
    {
      nombre: 'Acidosis respiratoria',
      color: '#4a3d73',
      definicion: 'Elevación primaria de la PaCO₂ por ventilación alveolar insuficiente, con pH bajo: PaCO₂ de más de 42 mmHg con acidemia (Berend). Aguda, cuando el bicarbonato todavía no ha subido; crónica, cuando el riñón ya lo ha subido en 2 a 5 días.',
      fisiopatologia: 'En la agudización de la EPOC, la carga supera la capacidad de los músculos respiratorios; aparece una respiración rápida y superficial con volúmenes corrientes pequeños que no ventila los alvéolos, y la PaCO₂ sube (Rochwerg). La respuesta renal sube el bicarbonato: 1 mmol/L por cada 10 mmHg de PaCO₂ sobre 40 en la aguda, 4 a 5 en la crónica (Berend).',
      epidemiologia: 'Alrededor de 20% de los pacientes hospitalizados por EPOC llega con insuficiencia respiratoria hipercápnica o la desarrolla, y es un marcador de mayor riesgo de muerte (Rochwerg).',
      factores_riesgo: [
        'Agudización de la EPOC',
        'Ictus u otra lesión del centro respiratorio',
        'Opioides, benzodiacepinas y otros sedantes',
        'Enfermedad neuromuscular y deformidad de la caja torácica',
        'Obesidad e hipoventilación',
        'Oxígeno sin control en el hipercápnico crónico'
      ],
      clinica: 'Disnea, taquipnea, uso de músculos accesorios; somnolencia, cefalea, confusión y, en la grave, coma hipercápnico. En la EPOC, observar la frecuencia respiratoria y el movimiento torácico y abdominal es clave en la valoración inicial (Rochwerg).',
      criterios_dx: 'Gasometría arterial: pH de menos de 7.38 con PaCO₂ de más de 42 (Berend). Aguda: bicarbonato +1 por cada 10 mmHg sobre 40 y exceso de base estándar de 0 ± 2. Crónica: bicarbonato +4 a 5 por cada 10 y exceso de base de 0.4 × (PaCO₂ − 40). Por encima de lo esperado: alcalosis metabólica añadida; por debajo, acidosis metabólica añadida. En la EPOC, la acidosis (pH de 7.35 o menos) indica insuficiencia hipercápnica aguda sobre crónica (Rochwerg).',
      laboratorio: 'Gasometría arterial (la venosa no sirve para la PCO₂), bicarbonato, electrolitos y anión gap para no pasar por alto una acidosis metabólica añadida.',
      imagen: 'Radiografía de tórax según la causa: neumonía, neumotórax, insuficiencia cardiaca.',
      complementarios: 'Espirometría fuera de la agudización; estudio del sueño si se sospecha hipoventilación por obesidad.',
      dx_diferencial: 'Hipercapnia crónica compensada sin acidemia. Acidosis mixta respiratoria y metabólica, como el choque en un EPOC. Un bicarbonato alto por alcalosis metabólica primaria con hipoventilación compensadora.',
      tx_medico: 'Tratar la causa y oxígeno controlado con saturación objetivo de 88 a 92% en la EPOC (Rochwerg). Retirar o revertir los sedantes.',
      tx_farmacologico: 'El de la causa: broncodilatadores y corticoides en la agudización de la EPOC, antídotos de los sedantes. El bicarbonato no trata la hipercapnia: Jung condiciona el bicarbonato de la acidemia grave a una PaCO₂ de menos de 45 mmHg.',
      tx_intervencionista: 'Ventilación no invasiva binivel en la insuficiencia respiratoria con acidosis respiratoria aguda o aguda sobre crónica (pH de 7.35 o menos) por agudización de la EPOC (recomendación fuerte, certeza alta), y prueba de ventilación no invasiva en quien parece necesitar intubación salvo que se deteriore de inmediato (fuerte, moderada). No en la hipercapnia sin acidosis (condicional). Considerarla con pH de 7.35 o menos, PaCO₂ de más de 45 y frecuencia de más de 20 a 24 pese al tratamiento; no hay pH mínimo, pero cuanto más bajo, más riesgo de fracaso (Rochwerg).',
      criterios_uci: 'Fracaso de la ventilación no invasiva, pH muy bajo, coma, inestabilidad: intubación y ventilación invasiva.',
      criterios_tips: 'EPOC con hipercapnia basal: el objetivo es su bicarbonato y su PaCO₂ habituales, no 40 mmHg. Bajar la PaCO₂ demasiado rápido en el ventilado deja una alcalosis poshipercápnica. Acidosis respiratoria crónica y choque: el exceso de base puede bajar a 0 y aparentar que no hay acidosis metabólica; el anión gap la descubre (Berend).',
      criterios_trasplante: 'Neumología para la ventilación domiciliaria en la hipercapnia crónica.',
      seguimiento_hospitalario: 'Gasometría 1 a 4 horas después de iniciar la ventilación no invasiva: la mejoría del pH, de la frecuencia respiratoria o de ambos predice el éxito (Rochwerg).',
      seguimiento_ambulatorio: 'Gasometría y bicarbonato basales del hipercápnico crónico, que sirven de referencia en la siguiente agudización.',
      pronostico: 'La insuficiencia hipercápnica en la EPOC indica mayor riesgo de muerte; la ventilación no invasiva reduce la mortalidad y la intubación (Rochwerg).',
      algoritmo: [
        'pH de menos de 7.38 con PaCO₂ de más de 42',
        '¿Aguda o crónica? Bicarbonato +1 o +4 a 5 por cada 10 mmHg',
        'Anión gap: ¿acidosis metabólica añadida?',
        'Oxígeno controlado (88 a 92% en la EPOC) y tratar la causa',
        'pH de 7.35 o menos en la EPOC: ventilación no invasiva',
        'Reevaluar en 1 a 4 horas; intubar si fracasa'
      ]
    },
    {
      nombre: 'Alcalosis respiratoria',
      color: '#3d6b73',
      definicion: 'Descenso primario de la PaCO₂ por hiperventilación, con pH alto: PaCO₂ de menos de 38 mmHg con alcalemia (Berend). Aguda, con el bicarbonato todavía casi normal; crónica, con el bicarbonato ya bajo por la respuesta renal.',
      fisiopatologia: 'La hiperventilación baja la PaCO₂. El riñón responde bajando el bicarbonato: 2 mmol/L por cada 10 mmHg de PaCO₂ bajo 40 en la aguda, 4 a 5 en la crónica (Berend). Ese bicarbonato bajo puede confundirse con una acidosis metabólica si no se mira la gasometría (Jung).',
      epidemiologia: 'Es la alteración pura en 20 a 22% de las intoxicaciones por salicilatos, y forma parte del trastorno mixto en más de la mitad (Palmer y Clegg).',
      factores_riesgo: [
        'Embarazo',
        'Cirrosis',
        'Intoxicación por salicilatos',
        'Sepsis, hipoxemia, dolor y ansiedad',
        'Ventilación mecánica con ventilación minuto excesiva'
      ],
      clinica: 'Parestesias periorales y distales, mareo, palpitaciones; la de la causa. En la cirrosis puede acompañarse de hipoxemia por un síndrome hepatopulmonar (platipnea y ortodeoxia).',
      criterios_dx: 'Gasometría arterial: pH de más de 7.42 con PaCO₂ de menos de 38 (Berend). Aguda: bicarbonato −2 por cada 10 mmHg bajo 40 y exceso de base de 0 ± 2. Crónica: bicarbonato −4 a 5 por cada 10 y exceso de base de 0.4 × (PaCO₂ − 40). Un exceso de base por debajo de lo esperado indica acidosis metabólica añadida; uno de más de 2, alcalosis metabólica añadida. Ante un bicarbonato bajo, la gasometría la separa de la acidosis metabólica (Jung).',
      laboratorio: 'Gasometría arterial, anión gap corregido (un anión gap alto destapa una acidosis metabólica añadida, como en los salicilatos), salicilemia si no hay causa evidente.',
      imagen: 'La de la causa: radiografía o angio-TC de tórax si hay hipoxemia.',
      complementarios: 'Prueba de embarazo en la mujer en edad fértil con alcalosis respiratoria crónica sin explicación.',
      dx_diferencial: 'Acidosis metabólica primaria con compensación (el pH la separa). Trastorno mixto con acidosis metabólica de anión gap alto: salicilatos, sepsis.',
      tx_medico: 'Tratar la causa. En el ventilado, reducir la ventilación minuto.',
      tx_farmacologico: 'El de la causa. En la intoxicación por salicilatos, la alcalosis respiratoria no contraindica el bicarbonato (Palmer y Clegg).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Los de la causa.',
      criterios_tips: 'Embarazo: alcalosis respiratoria crónica esperable. Cirrosis: alcalosis respiratoria crónica por progesterona no metabolizada; Berend describe un cirrótico con PaCO₂ de 30, exceso de base de −3.8 y anión gap corregido normal.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Gasometría según la causa.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'El de la causa.',
      algoritmo: [
        'pH de más de 7.42 con PaCO₂ de menos de 38',
        '¿Aguda o crónica? Bicarbonato −2 o −4 a 5 por cada 10 mmHg',
        'Anión gap corregido: ¿acidosis añadida? Pensar en salicilatos',
        'Buscar la causa: embarazo, cirrosis, sepsis, hipoxemia',
        'Tratar la causa'
      ]
    },
    {
      nombre: 'Trastornos mixtos',
      color: '#6b5a2e',
      definicion: 'Coexistencia de dos o más trastornos ácido-base primarios. Se diagnostican cuando la respuesta secundaria no es la esperada o cuando el anión gap revela una acidosis que el pH y el bicarbonato no muestran (Berend).',
      fisiopatologia: 'Dos procesos pueden empujar el pH en la misma dirección (acidosis metabólica y respiratoria: acidemia profunda) o en direcciones opuestas (acidosis metabólica y alcalosis metabólica, o metabólica y respiratoria opuestas: pH casi normal). Como la compensación no lleva el pH más allá de 7.40, un pH normal con PaCO₂ y bicarbonato anormales es siempre un trastorno mixto (Jung).',
      epidemiologia: 'Frecuentes (Berend). Alrededor de un tercio de las cetoacidosis diabéticas (ADA/EASD) y más de la mitad de las intoxicaciones por salicilatos (Palmer y Clegg).',
      factores_riesgo: [
        'Cetoacidosis con vómitos (cetoalcalosis)',
        'Intoxicación por salicilatos',
        'EPOC hipercápnico con choque o diuréticos',
        'Acidosis láctica con vómitos o con suero salino abundante',
        'Sepsis con hiperventilación'
      ],
      clinica: 'La de cada causa. La pista es una gasometría que no cuadra con la historia o con las fórmulas.',
      criterios_dx: 'Respuesta fuera del rango esperado (Berend, Tabla 1): en la acidosis metabólica, PaCO₂ por encima de 1.5 × HCO₃ + 8 ± 2 indica acidosis respiratoria añadida, y por debajo, alcalosis respiratoria añadida. Anión gap corregido alto con pH normal o alto: acidosis de anión gap alto escondida (en la alcalemia, más de 15 a 20). Comparar el aumento del anión gap con la caída del bicarbonato: si el bicarbonato está más alto de lo que el anión gap predice, hay además alcalosis metabólica; si está más bajo, acidosis de anión gap normal.',
      laboratorio: 'Gasometría arterial completa, sodio, cloro, albúmina, lactato, cetonas, creatinina, osmolalidad y salicilemia según la sospecha.',
      imagen: 'No aplica.',
      complementarios: 'El método de Stewart, que parte el exceso de base en efecto del agua, del cloro, de la albúmina y de los aniones no medidos, explica los trastornos por sodio y cloro y los casos complejos que el anión gap no aclara (Jung, Berend).',
      dx_diferencial: 'Un trastorno simple bien compensado mal leído; errores de muestra (venosa tomada como arterial, burbujas).',
      tx_medico: 'Tratar cada causa. No corregir un componente sin pensar en el otro: en la cetoacidosis con vómitos, la insulina corrige la cetosis y queda la alcalosis.',
      tx_farmacologico: 'El de cada componente. En la intoxicación por salicilatos con alcalosis respiratoria, el bicarbonato sigue indicado (Palmer y Clegg).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Los del componente más grave; la acidosis mixta metabólica y respiratoria baja el pH muy deprisa.',
      criterios_tips: 'Cetoalcalosis: Berend describe un diabético con vómitos, pH de 7.53, bicarbonato de 27 y anión gap corregido de 26.5. Acidosis respiratoria crónica con choque: el exceso de base puede rondar 0 y solo el anión gap muestra la acidosis láctica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Gasometría y anión gap seriados: un componente puede quedar al descubierto al tratar el otro.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'El de las causas.',
      algoritmo: [
        '¿La respuesta es la esperada? Si no, trastorno mixto',
        '¿pH normal con PaCO₂ y bicarbonato anormales? Mixto',
        'Anión gap corregido en todo pH',
        'Comparar el aumento del anión gap con la caída del bicarbonato',
        'Buscar la causa de cada componente'
      ]
    },
    {
      nombre: 'Acidemia metabólica grave',
      color: '#a03a2e',
      definicion: 'Complicación de cualquier acidosis metabólica (ver Acidosis metabólica: abordaje y anión gap): acidemia de pH de 7.20 o menos (Jung), o exceso de base estándar de menos de −6 (Berend). Es la situación en la que se plantean el bicarbonato y la depuración extrarrenal.',
      fisiopatologia: 'La acidemia grave tiene efectos deletéreos cardiovasculares, respiratorios y sobre el metabolismo energético celular, que el bicarbonato podría limitar; su efecto sobre el pH es transitorio. La recomendación de Jung y el ensayo BICAR-ICU exigen una PaCO₂ de menos de 45 mmHg: el bicarbonato genera CO₂ que el paciente tiene que poder eliminar.',
      epidemiologia: 'En el ensayo BICAR-ICU (400 pacientes con pH de 7.20 o menos, bicarbonato de 20 o menos y PaCO₂ de 45 o menos), el bicarbonato no cambió el objetivo compuesto global (p = 0.24), pero en el estrato con lesión renal AKIN 2 o 3 la supervivencia a 28 días fue de 63% frente a 46%, y se necesitó menos diálisis (Jung).',
      factores_riesgo: [
        'Choque séptico con lesión renal aguda',
        'Acidosis láctica por metformina',
        'Alcoholes tóxicos',
        'Cetoacidosis diabética grave',
        'Pérdidas digestivas masivas de bicarbonato'
      ],
      clinica: 'Hipotensión que responde mal a los vasopresores, arritmias, alteración del nivel de conciencia y la clínica de la causa.',
      criterios_dx: 'pH de 7.20 o menos con acidosis metabólica en la gasometría arterial (Jung); un exceso de base estándar de menos de −6 indica acidosis metabólica grave (Berend). El pH solo no identifica al paciente crítico: se valora con la clínica y el lactato (Jung, 2−).',
      laboratorio: 'Gasometría arterial seriada, lactato, potasio, calcio iónico (el bicarbonato baja ambos), sodio, creatinina, cetonas.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Acidosis mixta con componente respiratorio, en la que el bicarbonato no ayuda y lo que falta es ventilación.',
      tx_medico: 'Tratar la causa siempre. En el ventilado, compensar subiendo la frecuencia (hasta 35 por minuto) o el volumen corriente (hasta 8 mL/kg), con pH objetivo de 7.15 o más y sin normalizarlo (Jung).',
      tx_farmacologico: 'Bicarbonato sódico (Jung): en la UCI con pH de 7.20 o menos, PaCO₂ de menos de 45 y lesión renal moderada a grave (2+); pérdida digestiva o renal de base mal tolerada; salicilatos, sea cual sea el pH. No de rutina en la parada (1−) ni en la cetoacidosis (2−); en esta, solo con pH de menos de 7.0 (ADA/EASD). La SSC 2026 sugiere no darlo para mejorar la hemodinámica en la acidemia láctica (rec. 95) y sí con choque séptico, pH de 7.2 o menos y AKIN 2 o 3 (rec. 96). Vigilar la hipopotasemia, la hipernatremia, la hipocalcemia, la alcalemia de rebote y la sobrecarga.',
      tx_intervencionista: 'Depuración extrarrenal con pH de 7.15 o menos y choque o lesión renal pese al tratamiento, sin acidosis respiratoria grave; precoz en la acidosis láctica por metformina con disfunción de órgano; en los alcoholes tóxicos con anión gap de más de 20, insuficiencia renal o alteración visual; en los salicilatos con afectación neurológica, nivel de más de 90 mg/dL o pH de 7.20 o menos (Jung, opinión de expertos).',
      criterios_uci: 'Siempre.',
      criterios_tips: 'Ventilación mecánica: el bicarbonato sin ventilación suficiente sube la PaCO₂. Parada cardiaca: bicarbonato solo con hiperpotasemia previa o tóxicos estabilizadores de membrana.',
      criterios_trasplante: 'Nefrología para la depuración extrarrenal; toxicología en las intoxicaciones.',
      seguimiento_hospitalario: 'Gasometría, potasio y calcio iónico cada pocas horas mientras se da bicarbonato; lactato seriado.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'El de la causa. En los alcoholes tóxicos, un pH de menos de 7.0 predice la muerte (Jung).',
      algoritmo: [
        'pH de 7.20 o menos: tratar la causa',
        '¿PaCO₂ de 45 o más? Ventilar antes que alcalinizar',
        'Bicarbonato si hay lesión renal AKIN 2 o 3, pérdida de base o salicilatos',
        'No en la acidosis láctica para la hemodinámica; en la cetoacidosis solo con pH de menos de 7.0',
        'Depuración si el pH es de 7.15 o menos pese al tratamiento, o por tóxicos'
      ]
    },
    {
      nombre: 'Acidosis hiperclorémica por suero salino',
      color: '#8c6a34',
      definicion: 'Complicación de la reanimación con volumen (ver Acidosis metabólica de anión gap normal): acidosis metabólica de anión gap normal causada por grandes volúmenes de suero salino al 0.9%, rico en cloro.',
      fisiopatologia: 'El salino aporta mucho cloro en relación con el sodio y baja la diferencia de iones fuertes; el método de Stewart lo explica mejor que el de Henderson-Hasselbalch (Jung). Sobre una hiperlactatemia, la infusión abundante de líquidos ricos en cloro añade una acidosis hiperclorémica (Jung).',
      epidemiologia: 'El salino al 0.9% sigue siendo el cristaloide más usado, y su uso se asocia con acidosis hiperclorémica y lesión renal aguda (SSC 2026). Es frecuente tras el tratamiento de la cetoacidosis diabética (ADA/EASD).',
      factores_riesgo: [
        'Reanimación con grandes volúmenes de salino al 0.9%',
        'Sepsis y choque',
        'Cetoacidosis en tratamiento'
      ],
      clinica: 'Ninguna propia; se descubre en la gasometría.',
      criterios_dx: 'Acidosis de anión gap normal con cloro alto después de una reanimación con salino. Hay que separarla de la persistencia de la causa: en la cetoacidosis, confundirla con una cetoacidosis persistente retrasa el paso a la insulina subcutánea, y por eso el anión gap no es criterio de resolución (ADA/EASD).',
      laboratorio: 'Gasometría, cloro, sodio, anión gap corregido; cetonas en la cetoacidosis (la resolución se mide con ellas).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Acidosis de anión gap alto con hipoalbuminemia no corregida; persistencia de la cetoacidosis; pérdidas digestivas.',
      tx_medico: 'Prevenirla: en la reanimación inicial de la sepsis, la SSC 2026 sugiere cristaloides balanceados antes que salino al 0.9% (rec. 44, condicional, certeza moderada), salvo en el traumatismo craneoencefálico, donde sugiere salino. El beneficio de las soluciones balanceadas parece mayor si se usan durante toda la reanimación.',
      tx_farmacologico: 'Cambiar a una solución balanceada (Ringer lactato u otra), cuyo menor contenido en cloro es la razón de preferirlas (SSC 2026).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Traumatismo craneoencefálico: la SSC sugiere salino al 0.9%. Intoxicación por salicilatos: el Ringer lactato puede preferirse, porque el salino causa acidosis de anión gap normal y baja el pH (Palmer y Clegg).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Cloro y gasometría durante la reanimación con volumen.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'Las soluciones balanceadas probablemente reducen la mortalidad y la necesidad de diálisis frente al salino al 0.9% (SSC 2026).',
      algoritmo: [
        'Acidosis de anión gap normal tras reanimación con salino',
        'Descartar que persista la causa',
        'Cambiar a una solución balanceada',
        'En la sepsis, preferir balanceados desde el inicio'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital, la gasometría se repite para medir la respuesta: el lactato en las primeras horas del choque, las cetonas y el pH en la cetoacidosis, el pH y la frecuencia respiratoria 1 a 4 horas después de iniciar la ventilación no invasiva, y el potasio y el calcio iónico mientras se da bicarbonato.',
    parametros: [
      'Lactato seriado en las primeras horas del choque',
      'pH, bicarbonato y cetonas en la cetoacidosis, con glucosa cada 1 a 2 horas',
      'pH y frecuencia respiratoria a las 1 a 4 horas de la ventilación no invasiva',
      'Potasio y calcio iónico durante el bicarbonato IV',
      'Cloro y anión gap durante la reanimación con volumen',
      'Salicilemia, pH urinario y arterial durante la alcalinización'
    ],
    criterios_uci_general: 'Acidemia de 7.20 o menos con choque o lesión renal, hiperlactatemia con disfunción de órgano, cetoacidosis grave, acidosis respiratoria que no responde a la ventilación no invasiva e intoxicaciones por alcoholes tóxicos o salicilatos con criterios de gravedad.',
    criterios_tips_general: 'Embarazo y cirrosis: alcalosis respiratoria crónica esperable. EPOC hipercápnico: el bicarbonato alto es respuesta. Hipoalbuminemia: corregir siempre el anión gap. Ventilación mecánica: la respuesta respiratoria la fija el ventilador.',
    criterios_trasplante_general: 'Toxicología en los alcoholes tóxicos y los salicilatos; nefrología en la acidosis tubular, la ERC y la depuración extrarrenal; endocrinología en el exceso de mineralocorticoides.',
    prevencion: 'Cristaloides balanceados antes que salino al 0.9% en la reanimación de la sepsis; corregir el potasio y el cloro antes de que mantengan una alcalosis; no bajar de golpe la PaCO₂ de un hipercápnico crónico; vigilar el bicarbonato en la ERC; revisar los inhibidores de SGLT2 y la metformina en situaciones de riesgo; y medir la brecha osmolar ante una acidosis de anión gap alto sin causa.'
  }
};

export const compCites = {
  // Lectura sistematica. criterios_dx: Berend Fig. 1 y 2 y Tabla 1; Jung R1.5 ("cannot correct the
  // pH value beyond 7.40"). laboratorio: Jung R1.1 (pH venoso -0.033; PCO2 -20.4 a 25.8) y Berend
  // p1426 ("venous standard base excess generally correlate well"). tx_farmacologico: Jung R3.7 y
  // R3.8; Do, "Cl--based intravenous fluids" y "Repletion of K+".
  'Lectura sistemática de la gasometría': {
    definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 7], factores_riesgo: [1, 2],
    clinica: [1], criterios_dx: [1, 2], laboratorio: [2, 1], complementarios: [5, 2, 3],
    dx_diferencial: [1, 2], tx_medico: [2], tx_farmacologico: [2, 3], tx_intervencionista: [9, 2],
    criterios_uci: [2], criterios_tips: [1, 9], criterios_trasplante: [2],
    seguimiento_hospitalario: [9, 2], seguimiento_ambulatorio: [10, 4], pronostico: [1]
  },
  // Acidosis metabolica. criterios_dx: Jung R1.1 ("pH < 7.38, HCO3- < 20 mmol/L and measured PaCO2 >
  // expected") y R1.3 ("pathological threshold is cAG or AG > 12"); Berend Fig. 1. laboratorio: Jung
  // R1.8 a R1.11; Kraut (osmolalidad). tx_farmacologico: Jung R3.5 a R3.9.
  'Acidosis metabólica: abordaje y anión gap': {
    definicion: [2, 4], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2],
    clinica: [2], criterios_dx: [2, 1], laboratorio: [2, 5], complementarios: [2, 1],
    dx_diferencial: [2, 1], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2],
    criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2],
    seguimiento_hospitalario: [2], seguimiento_ambulatorio: [10, 4], pronostico: [2]
  },
  // Acidosis lactica. criterios_dx: Jung R1.8 a R1.10 y R3.11 ("arterial lactate above 5 mmol/L and pH
  // below 7.35"); SSC p8 ("intermediate lactate elevation (> 2 to < 4 mmol/L)", Sepsis-3 "> 2").
  // tx_farmacologico: SSC rec. 95 y 96, con su texto. laboratorio: Jung R1.9; SSC rec. 51.
  'Acidosis láctica': {
    definicion: [2, 8], fisiopatologia: [2], epidemiologia: [8, 2], factores_riesgo: [2],
    clinica: [8], criterios_dx: [2, 8], laboratorio: [2, 8], complementarios: [2, 5],
    dx_diferencial: [2, 5], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [2],
    criterios_uci: [2], criterios_tips: [2, 5], seguimiento_hospitalario: [2], pronostico: [2]
  },
  // Cetoacidosis. criterios_dx: ADA/EASD Fig. 2 y Tabla 2; Jung R1.11 (1+). laboratorio: ADA/EASD
  // ("the anion gap is not recommended as a first-line diagnostic or resolution criterion"); Jung
  // R1.11. tx_farmacologico: ADA/EASD p1266 ("should be considered if the acidosis is severe (i.e.,
  // pH <7.0)", "100 mmol ... in 400 mL"); Jung R3.8 (2-).
  'Cetoacidosis': {
    definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7],
    criterios_dx: [7, 2], laboratorio: [7, 2], complementarios: [7], dx_diferencial: [7, 1],
    tx_medico: [7, 2], tx_farmacologico: [7, 2], criterios_uci: [7, 2], criterios_tips: [7],
    seguimiento_hospitalario: [7], pronostico: [2]
  },
  // Alcoholes toxicos. criterios_dx y laboratorio: Kraut ("estimated serum osmolality = ...", "A normal
  // osmolal gap cannot be used to rule out"). tx_farmacologico: Kraut (AACT, fomepizol, folico,
  // piridoxina y tiamina). tx_intervencionista: Kraut Fig. 2 y texto; Jung R3.12.
  'Intoxicación por metanol y etilenglicol': {
    definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5],
    criterios_dx: [5], laboratorio: [5], complementarios: [5], dx_diferencial: [5],
    tx_medico: [5], tx_farmacologico: [5], tx_intervencionista: [5, 2], criterios_uci: [5],
    criterios_tips: [5], criterios_trasplante: [2], seguimiento_hospitalario: [5],
    seguimiento_ambulatorio: [5], pronostico: [2]
  },
  // Salicilatos. criterios_dx: Palmer y Clegg ("an undetectable or low salicylate level should not
  // lull the clinician"). laboratorio: idem (hipopotasemia; "false elevation in the plasma chloride").
  // tx_farmacologico: Tabla 2 ("Initial IV bolus of 1 mmol of HCO3-/kg ... 3 ampules ... urine pH
  // >7.5"; "avoid systemic pH >7.5"; oral "contraindicated"); Jung R3.9.
  'Intoxicación por salicilatos': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6],
    criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6],
    tx_farmacologico: [6, 2], tx_intervencionista: [6, 2], criterios_tips: [2, 6],
    criterios_trasplante: [2, 6], seguimiento_hospitalario: [6], pronostico: [2]
  },
  // Anion gap normal. criterios_dx: Jung R1.6 ("negative urinary anion gap" frente a "zero or
  // increased"); Palmer ("hyperchloremic metabolic acidosis with a normal anion gap is present in all
  // types of RTA"). laboratorio: Jung R1.6; Palmer. tx_farmacologico: Jung R3.5; Palmer Tabla 1.
  'Acidosis metabólica de anión gap normal': {
    definicion: [2, 4], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 3, 4, 8, 7],
    criterios_dx: [2, 4], laboratorio: [2, 4], complementarios: [2], dx_diferencial: [2, 4],
    tx_medico: [8], tx_farmacologico: [2, 4], criterios_tips: [2]
  },
  // ATR. criterios_dx y tx_farmacologico: Palmer Tabla 1 y texto.
  'Acidosis tubular renal': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4],
    criterios_dx: [4], laboratorio: [4], complementarios: [4], dx_diferencial: [4, 3],
    tx_medico: [4], tx_farmacologico: [4], criterios_tips: [4]
  },
  // ERC. criterios_dx y tx_farmacologico: KDIGO 2024, Practice Points 3.10.1 ("prevent serum
  // bicarbonate from falling below 18 mmol/l") y 3.10.2. fisiopatologia: Palmer ("GFR 30-40").
  'Acidosis metabólica de la enfermedad renal crónica': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [10], clinica: [10], criterios_dx: [10],
    laboratorio: [10], dx_diferencial: [4], tx_medico: [10, 4], tx_farmacologico: [10],
    criterios_tips: [10], seguimiento_ambulatorio: [10]
  },
  // Alcalosis metabolica. criterios_dx: Berend Tabla 1 y Fig. 2; Do (cloro urinario). laboratorio: Do
  // (caso 1, "urine Na+, <10 mEq/L; urine Cl-, <20"). tx_farmacologico: Do ("mineralocorticoid
  // receptor antagonists (eg, spironolactone, eplerenone) or via amiloride"; acetazolamida).
  'Alcalosis metabólica': {
    definicion: [3, 1], fisiopatologia: [3], epidemiologia: [1], factores_riesgo: [3, 1],
    clinica: [3], criterios_dx: [1, 3], laboratorio: [3], dx_diferencial: [3, 1], tx_medico: [3],
    tx_farmacologico: [3], criterios_tips: [3]
  },
  // Acidosis respiratoria. criterios_dx: Berend Tabla 1 y Fig. 1; Rochwerg ("acute or acute-on-chronic
  // respiratory acidosis (pH <=7.35)"). laboratorio: Jung (PCO2 venosa). tx_farmacologico: Jung R3.6
  // (PaCO2 < 45 como condicion del bicarbonato). tx_intervencionista: Rochwerg, recomendaciones de
  // las preguntas 1a y 1b e "Implementation considerations".
  'Acidosis respiratoria': {
    definicion: [1], fisiopatologia: [9, 1], epidemiologia: [9], clinica: [9], criterios_dx: [1, 9],
    laboratorio: [2, 1], dx_diferencial: [1], tx_medico: [9], tx_farmacologico: [2],
    tx_intervencionista: [9], criterios_tips: [1, 3], seguimiento_hospitalario: [9], pronostico: [9]
  },
  // Alcalosis respiratoria. criterios_dx: Berend Tabla 1 y Fig. 2; Jung R1.1. laboratorio: Berend;
  // Palmer y Clegg. tx_farmacologico: Palmer y Clegg ("respiratory alkalosis is not a
  // contraindication").
  'Alcalosis respiratoria': {
    definicion: [1], fisiopatologia: [1, 2], epidemiologia: [6], factores_riesgo: [1, 6],
    criterios_dx: [1, 2], laboratorio: [1, 6], dx_diferencial: [1, 6],
    tx_farmacologico: [6], criterios_tips: [1]
  },
  // Mixtos. criterios_dx: Berend Tabla 1, Fig. 1 y 2 y p1423 ("always rule out mixed metabolic acid-base
  // disturbances if the anion gap is increased"). laboratorio: Berend; Jung. tx_farmacologico: Palmer
  // y Clegg.
  'Trastornos mixtos': {
    definicion: [1], fisiopatologia: [2], epidemiologia: [1, 7, 6], factores_riesgo: [1, 2, 6],
    criterios_dx: [1], laboratorio: [1, 2], complementarios: [2, 1], tx_medico: [1],
    tx_farmacologico: [6], criterios_tips: [1]
  },
  // Acidemia grave. criterios_dx: Jung R3.6 y R2.1; Berend p1425 ("below -6"). laboratorio: Jung
  // (riesgos del bicarbonato). tx_farmacologico: Jung R3.5 a R3.9; ADA/EASD; SSC rec. 95 y 96.
  // tx_intervencionista: Jung R3.10 a R3.13.
  'Acidemia metabólica grave': {
    definicion: [2, 1], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 8],
    criterios_dx: [2, 1], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2, 7, 8],
    tx_intervencionista: [2], criterios_tips: [2], pronostico: [2]
  },
  // Salino. criterios_dx: ADA/EASD ("may delay transition back to subcutaneous insulin if mistaken for
  // persistent DKA"). laboratorio: ADA/EASD. tx_farmacologico: SSC rec. 44 y su texto ("lower
  // chloride content").
  'Acidosis hiperclorémica por suero salino': {
    definicion: [8], fisiopatologia: [2], epidemiologia: [8, 7], criterios_dx: [7],
    laboratorio: [7], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8, 6], pronostico: [8]
  }
};

export const estigmasTitulo = 'Gasometrías que hay que saber reconocer';
export const estigmas = [
  { s: 'pH 7.30, PaCO₂ 30, HCO₃ 14, anión gap corregido 26', p: 'Acidosis metabólica de anión gap alto simple', desc: 'PaCO₂ esperada 1.5 × 14 + 8 = 29 ± 2: la respuesta es la esperada. Buscar lactato, cetonas, creatinina y, si no hay causa, la brecha osmolar.' },
  { s: 'pH normal con PaCO₂ baja y bicarbonato bajo', p: 'Trastorno mixto: acidosis metabólica más alcalosis respiratoria', desc: 'La compensación no lleva el pH más allá de 7.40. Pensar en salicilatos y en sepsis.' },
  { s: 'Vómitos, pH 7.53, bicarbonato 27 y anión gap corregido de 26.5 en un diabético', p: 'Cetoalcalosis', desc: 'El pH alto esconde una cetoacidosis: el anión gap la delata (caso de Berend).' },
  { s: 'Acidosis de anión gap alto sin lactato ni cetonas, con brecha osmolar alta', p: 'Metanol o etilenglicol', desc: 'Fomepizol sin esperar el nivel si la brecha pasa de 10; diálisis con pH de menos de 7.3 o alteración visual.' },
  { s: 'Diarrea y acidosis de anión gap normal con anión gap urinario negativo', p: 'Pérdida digestiva de bicarbonato', desc: 'El riñón responde excretando amonio. Si el anión gap urinario fuera positivo, pensar en acidosis tubular.' },
  { s: 'Alcalosis metabólica con cloro urinario de menos de 20 mmol/L', p: 'Vómitos o sonda nasogástrica', desc: 'Sensible al cloro: suero con cloro y potasio. Con cloro urinario alto e hipertensión, exceso de mineralocorticoides.' },
  { s: 'EPOC con pH 7.30 y PaCO₂ 70', p: 'Acidosis respiratoria aguda sobre crónica', desc: 'pH de 7.35 o menos en la agudización: ventilación no invasiva binivel (fuerte). Oxígeno a 88 a 92%.' },
  { s: 'Embarazada con PaCO₂ 30 y bicarbonato 20', p: 'Alcalosis respiratoria crónica esperable', desc: 'No es una acidosis metabólica: es la respuesta renal a la hiperventilación del embarazo.' }
];

export const escalaRefs = {
  'Lectura sistemática de la gasometría (calculadora disponible)': [1, 2],
  'Brecha osmolar y alcoholes tóxicos (calculadora disponible)': [5, 2],
  'Anión gap urinario y tipo de acidosis tubular (calculadora disponible)': [2, 4],
  'Alcalosis metabólica por el cloro urinario (calculadora disponible)': [3, 1],
  'Bicarbonato y depuración extrarrenal en la acidemia grave (calculadora disponible)': [2, 8, 7, 6],
  'Gravedad de la cetoacidosis diabética': [7],
  'Salicilemia y gravedad': [6]
};

export const escalaCalc = {
  'Lectura sistemática de la gasometría (calculadora disponible)': 'gasometriaSistematica',
  'Brecha osmolar y alcoholes tóxicos (calculadora disponible)': 'alcoholesToxicos',
  'Anión gap urinario y tipo de acidosis tubular (calculadora disponible)': 'acidosisGapNormal',
  'Alcalosis metabólica por el cloro urinario (calculadora disponible)': 'alcalosisMetabolica',
  'Bicarbonato y depuración extrarrenal en la acidemia grave (calculadora disponible)': 'acidemiaGrave'
};

export const compGroups = [
  { title: 'Abordaje', items: ['Lectura sistemática de la gasometría'] },
  { title: 'Acidosis metabólica', items: ['Acidosis metabólica: abordaje y anión gap', 'Acidosis láctica', 'Cetoacidosis', 'Intoxicación por metanol y etilenglicol', 'Intoxicación por salicilatos', 'Acidosis metabólica de anión gap normal', 'Acidosis tubular renal', 'Acidosis metabólica de la enfermedad renal crónica'] },
  { title: 'Alcalosis metabólica', items: ['Alcalosis metabólica'] },
  { title: 'Trastornos respiratorios y mixtos', items: ['Acidosis respiratoria', 'Alcalosis respiratoria', 'Trastornos mixtos'] },
  { title: 'Complicaciones', items: ['Acidemia metabólica grave', 'Acidosis hiperclorémica por suero salino'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las TRECE primeras son el abordaje y los trastornos con sus causas, con los campos completos; la lectura sistemática y la acidosis metabólica se desarrollan enteras porque todo lo demás cuelga de ellas. Las DOS últimas son complicaciones: su definición dice de qué ficha dependen. La cetoacidosis completa está en Cetoacidosis Diabética y Estado Hiperosmolar; el sodio y el potasio, en Sodio, Potasio y Equilibrio Ácido-Base; la ventilación, en Ventilación Mecánica.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo derivar',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero la gasometría, que dice qué trastorno hay; después la bioquímica, que dice por qué. El anión gap corregido por albúmina se calcula siempre. Las pruebas dirigidas van según el trastorno: lactato, cetonas, brecha osmolar y salicilemia en la acidosis de anión gap alto; anión gap urinario en la de anión gap normal sin causa evidente; cloro urinario en la alcalosis metabólica. La imagen solo busca la causa.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Trastornos y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ÁCIDO-BASE', color: '#2d6b5c', target: 'definicion' },
  branches: [
    { title: 'Lectura', sub: 'pH, primario, respuesta, anión gap', color: '#2d6b5c', target: 'clasificacion' },
    { title: 'Acidosis metabólica', sub: 'Anión gap alto o normal', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Anión gap alto', sub: 'Láctica, cetoacidosis, tóxicos', color: '#a04a3a', target: 'complicaciones' },
      { title: 'Anión gap normal', sub: 'Digestiva, tubular, salino', color: '#8c5a34', target: 'complicaciones' },
      { title: 'Bicarbonato', sub: 'Solo en indicaciones concretas', color: '#a03a2e', target: 'complicaciones' }
    ] },
    { title: 'Alcalosis metabólica', sub: 'Cloro urinario', color: '#3d5a73', target: 'complicaciones' },
    { title: 'Respiratorios', sub: 'Agudo o crónico', color: '#4a3d73', target: 'complicaciones' },
    { title: 'Mixtos', sub: 'Respuesta fuera de lo esperado', color: '#6b5a2e', target: 'complicaciones' },
    { title: 'Prevención', sub: 'Balanceados, potasio, PaCO₂', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1, 2], etiologicos: [2, 5, 6, 3, 4], no_invasivos: [1, 5] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [2, 7, 9, 8];
export const figurasDefinicion = [];
export const figurasClasificacion = ['respuesta-esperada'];

export const figuras = {
  'respuesta-esperada': {
    titulo: 'Respuesta secundaria esperada en cada trastorno primario',
    fuente: 'Berend K. Diagnostic use of base excess in acid-base disorders. N Engl J Med 2018, Tabla 1 y Figuras 1 y 2.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Trastorno primario</th><th>Qué cambia primero</th><th>Respuesta esperada</th><th>Exceso de base estándar</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Acidosis metabólica</td><td>HCO₃ baja; pH menor de 7.38</td><td>PaCO₂ = 1.5 × HCO₃ + 8 ± 2</td><td>Menos de −2; la PaCO₂ baja tanto como el exceso de base</td></tr>
            <tr><td class="figure-org">Alcalosis metabólica</td><td>HCO₃ sube; pH mayor de 7.42</td><td>PaCO₂ = 0.7 × (HCO₃ − 24) + 40 ± 2</td><td>Más de 2; la PaCO₂ sube 0.6 × exceso de base</td></tr>
            <tr><td class="figure-org">Acidosis respiratoria aguda</td><td>PaCO₂ más de 42</td><td>HCO₃ +1 por cada 10 mmHg sobre 40</td><td>0 ± 2</td></tr>
            <tr><td class="figure-org">Acidosis respiratoria crónica<br><span class="figure-tag">2 a 5 días</span></td><td>PaCO₂ más de 42</td><td>HCO₃ +4 a 5 por cada 10 mmHg sobre 40</td><td>0.4 × (PaCO₂ − 40)</td></tr>
            <tr><td class="figure-org">Alcalosis respiratoria aguda</td><td>PaCO₂ menos de 38</td><td>HCO₃ −2 por cada 10 mmHg bajo 40</td><td>0 ± 2</td></tr>
            <tr><td class="figure-org">Alcalosis respiratoria crónica<br><span class="figure-tag">2 a 5 días</span></td><td>PaCO₂ menos de 38</td><td>HCO₃ −4 a 5 por cada 10 mmHg bajo 40</td><td>0.4 × (PaCO₂ − 40)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box"><strong>Si la respuesta no es la esperada, hay un trastorno mixto.</strong> La respuesta respiratoria llega en horas; la renal, en 2 a 5 días. Y la compensación nunca lleva el pH más allá de 7.40: un pH normal con PaCO₂ y bicarbonato anormales es siempre mixto.</div>`
  },
  'algoritmo-acidosis-metabolica': {
    titulo: 'Acidosis metabólica: del anión gap a la causa',
    fuente: 'Jung B, et al. Diagnosis and management of metabolic acidosis. Ann Intensive Care 2019, R1.1 a R1.11 y Tabla 3; Berend K. N Engl J Med 2018, Figura 1; Kraut JA, Mullins ME. Toxic alcohols. N Engl J Med 2018.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Paso</th><th>Qué se mira</th><th>Cómo se lee</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">1. Confirmar</td><td>Gasometría ante un HCO₃ bajo</td><td>pH menor de 7.38 y HCO₃ menor de 20; descartar la alcalosis respiratoria (pH mayor de 7.42 con PaCO₂ menor de 38)</td></tr>
            <tr><td class="figure-org">2. Respuesta</td><td>PaCO₂ esperada = 1.5 × HCO₃ + 8 ± 2</td><td>Más alta: acidosis respiratoria añadida; más baja: alcalosis respiratoria añadida</td></tr>
            <tr><td class="figure-org">3. Anión gap</td><td>Na − (Cl + HCO₃), + 0.25 × (40 − albúmina g/L)</td><td>Más de 12: anión gap alto. <span class="figure-tag dys">Sin corregir, la hipoalbuminemia lo esconde</span></td></tr>
            <tr><td class="figure-org">4a. Anión gap alto</td><td>Lactato, β-hidroxibutirato, creatinina, salicilemia, brecha osmolar</td><td>Láctica, cetoacidosis, insuficiencia renal, salicilatos; brecha de más de 10 sin otra causa: metanol o etilenglicol</td></tr>
            <tr><td class="figure-org">4b. Anión gap normal</td><td>Historia; si no hay causa, anión gap urinario</td><td>Negativo: digestiva. Cero o positivo: acidosis tubular o hipoaldosteronismo hiporreninémico</td></tr>
            <tr><td class="figure-org">5. Deltas</td><td>Aumento del anión gap frente a caída del HCO₃</td><td>HCO₃ más alto de lo previsto: alcalosis metabólica añadida; más bajo: acidosis de anión gap normal añadida</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Trampas de la guía francesa: el glicolato del etilenglicol se lee como lactato en algunos analizadores; la cetoacidosis puede llegar hiperclorémica; los vómitos esconden una acidosis láctica; y el suero salino abundante añade una acidosis hiperclorémica a la hiperlactatemia.</div>`
  },
  'tipos-acidosis-tubular': {
    titulo: 'Los tres tipos de acidosis tubular renal',
    fuente: 'Palmer BF, Kelepouris E, Clegg DJ. Renal tubular acidosis and management strategies: a narrative review. Adv Ther 2021, Tabla 1.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th></th><th>Distal (tipo 1)</th><th>Proximal (tipo 2)</th><th>Hiperpotasémica (tipo 4)</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">pH urinario</td><td>Más de 5.3</td><td>Menos de 5.5</td><td>Menos de 5.5</td></tr>
            <tr><td class="figure-org">Bicarbonato sérico</td><td>10 a 20</td><td>16 a 20</td><td>16 a 22</td></tr>
            <tr><td class="figure-org">Potasio sérico</td><td>Bajo (menos de 3.5)</td><td>Bajo (menos de 3.5)</td><td>Alto (5.5 a 6.5)</td></tr>
            <tr><td class="figure-org">Prueba que la confirma</td><td>Anión gap urinario positivo tras cloruro amónico</td><td>Excreción fraccional de HCO₃ de más de 15% o pH urinario de más de 7.5 tras bicarbonato; Fanconi</td><td>Potasio urinario de menos de 40 mmol/L o excreción fraccional de menos de 20%</td></tr>
            <tr><td class="figure-org">Causas</td><td>Sjögren, lupus, anfotericina, litio</td><td>Mieloma, tenofovir, ifosfamida, valproato, topiramato</td><td>Diabetes, AINE, IECA, trimetoprima, heparina, calcineurínicos</td></tr>
            <tr><td class="figure-org">Tratamiento</td><td>Bicarbonato sódico o potásico 1 a 2 mmol/kg/día; citrato potásico si hay litiasis</td><td>Citrato potásico 10 a 15 mmol/kg/día, vitamina D, fosfato, tiazida</td><td>Bajar el potasio; fludrocortisona a dosis baja, diurético de asa, quelantes de potasio</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Las tres son acidosis hiperclorémicas de <strong>anión gap normal</strong> con anión gap urinario cero o positivo. El potasio las separa primero: alto, tipo 4; bajo, distal o proximal, y el pH urinario y los rasgos de Fanconi deciden entre estas dos.</div>`
  }
};
