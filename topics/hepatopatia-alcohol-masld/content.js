// topics/hepatopatia-alcohol-masld/content.js - Hígado graso metabólico (MASLD), daño hepático por alcohol y hepatitis por alcohol.
// Fuentes, leídas en su página o en su texto completo (los números son los de bibliografia[]):
//   [1] Crabb 2020, guía AASLD de hepatopatía por alcohol: figuras 2 y 3 (criterios y tratamiento de la hepatitis por alcohol), tabla 2
//       (biomarcadores), tabla 4 (riesgo) y dosis de los fármacos para el consumo.
//   [2] Jophlin 2024, ACG, hepatopatía por alcohol. [3] Rinella 2023, guía AASLD de hígado graso (usa todavía NAFLD/NASH).
//   [4] EASL-EASD-EASO 2024, MASLD: tabla 3 (factores cardiometabólicos), tabla 6 (cortes) y resmetirom. [5] Consenso Delphi 2023, nombres.
//   [6] AASLD 2025, semaglutida en MASH: SOLO EL RESUMEN es accesible. De ahí salen los cortes y los resultados del ensayo.
//   [7] van Kleef 2026, revisión de resmetirom: recoge lo que dicen la AASLD y otras tres guías, cuyo texto no es accesible.
//   [8] Vettor 2026, revisión. [9] Singal 2023, carcinoma hepatocelular. [10] Papastergiou 2014: fórmulas de MELD, Maddrey y Lille.
//   [11] Protocolo NCT02854631: Lille en mg/dL y definición de falla renal (creatinina >1,3 mg/dL). [12] EASL 2023, ACLF. [13] Ficha técnica de la FDA del resmetirom (openFDA, 29 jul 2026):
//       dosis por peso, reducción con clopidogrel y topes de estatina.
// Discrepancias que el tema dice en voz alta:
//   - Consumo para la hepatitis por alcohol: >40 g (mujer) y >60 g (varón) en [1]; >50 g en ambos en [2]. Aquí se usa [1].
//   - Hepatitis por alcohol grave: Maddrey >=32 (o quizá MELD >20) en [1]; MELD >20 en [2].
//   - N-acetilcisteína: "con o sin" en [1]; recomendada como adyuvante en [2]. La supervivencia a 6 meses no mejoró.
//   - Vitamina E: se puede valorar en [3]; no se recomienda en [4].
//   - Resmetirom por elastografía: desde 8 kPa en la AASLD, desde 10 kPa en [4] y en el panel de expertos (los dos, según [7]).
//   - Repetir el FIB-4 bajo: 1 a 2 años o 2 a 3 en [3]; 1 a 3 años en [4].

export const meta = {
  id: 'hepatopatia-alcohol-masld',
  titulo: 'Hepatopatía por alcohol y MASLD',
  accent: '#7a5c2e'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>hígado graso</strong> (enfermedad hepática esteatósica) es la acumulación de grasa en el hígado, vista en una imagen o en una biopsia. Sus dos grandes causas son la <strong>disfunción metabólica</strong> y el <strong>alcohol</strong>, y muchas veces van juntas.</p>
<p style="margin:0 0 14px;">El nombre depende de cuánto alcohol se bebe y de si hay algún factor cardiometabólico. <strong>MASLD</strong> (antes NAFLD) es la forma metabólica con poco o nada de alcohol. <strong>MetALD</strong> es la metabólica con un consumo intermedio. <strong>ALD</strong> es la hepatopatía por alcohol. Cuando la grasa se acompaña de inflamación y daño del hepatocito se habla de <strong>MASH</strong> (antes NASH).</p>
<p style="margin:0;">Tres preguntas ordenan el caso: ¿<strong>cuánto bebe</strong>?, ¿<strong>cuánta fibrosis</strong> hay? y ¿tiene una <strong>ictericia reciente</strong>? La fibrosis marca el pronóstico, más que la grasa o las enzimas. La ictericia reciente en quien bebe mucho es una hepatitis por alcohol hasta demostrar lo contrario, y puede matar en semanas.</p>`;
export const definicionCite = [1, 3, 4, 5];

export const bibliografia = [
  'Crabb DW, Im GY, Szabo G, Mellinger JL, Lucey MR. Diagnosis and treatment of alcohol-associated liver diseases: 2019 practice guidance from the American Association for the Study of Liver Diseases. Hepatology. 2020;71(1):306-333. doi:10.1002/hep.30866',
  'Jophlin LL, Singal AK, Bataller R, Wong RJ, Sauer BG, Terrault NA, et al. ACG clinical guideline: alcohol-associated liver disease. Am J Gastroenterol. 2024;119(1):30-54. doi:10.14309/ajg.0000000000002572',
  'Rinella ME, Neuschwander-Tetri BA, Siddiqui MS, Abdelmalek MF, Caldwell S, Barb D, et al. AASLD practice guidance on the clinical assessment and management of nonalcoholic fatty liver disease. Hepatology. 2023;77(5):1797-1835. doi:10.1097/HEP.0000000000000323',
  'European Association for the Study of the Liver, European Association for the Study of Diabetes, European Association for the Study of Obesity. EASL-EASD-EASO clinical practice guidelines on the management of metabolic dysfunction-associated steatotic liver disease (MASLD). Obes Facts. 2024;17(4):374-444. doi:10.1159/000539371',
  'Rinella ME, Lazarus JV, Ratziu V, Francque SM, Sanyal AJ, Kanwal F, et al. A multisociety Delphi consensus statement on new fatty liver disease nomenclature. Hepatology. 2023;78(6):1966-1986. doi:10.1097/HEP.0000000000000520',
  'Bansal MB, Patton H, Morgan TR, Carr RM, Dranoff JA, Allen AM. Semaglutide therapy for metabolic dysfunction-associated steatohepatitis: November 2025 updates to AASLD practice guidance. Hepatology. 2026;83(5):1326-1340. doi:10.1097/HEP.0000000000001608',
  'van Kleef LA, Michel M, Alkhouri N, Brouwer WP, Schattenberg JM. Resmetirom: an update on therapy for metabolic dysfunction-associated steatohepatitis (MASH). Drug Des Devel Ther. 2026;20:559331. doi:10.2147/DDDT.S559331',
  'Vettor R, Petroni ML, Dotan I, Lalazar G, Haluzík M, Spearman CW, et al. Overcoming the barriers in the screening, diagnosis, and follow-up of patients with metabolic dysfunction-associated steatotic liver disease (MASLD) and metabolic dysfunction-associated steatohepatitis (MASH). Rev Endocr Metab Disord. 2026;27(2):213-235. doi:10.1007/s11154-026-10027-8',
  'Singal AG, Llovet JM, Yarchoan M, Mehta N, Heimbach JK, Dawson LA, et al. AASLD practice guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology. 2023;78(6):1922-1965. doi:10.1097/HEP.0000000000000466',
  'Papastergiou V, Tsochatzis EA, Pieri G, Thalassinos E, Dhar A, Bruno S, et al. Nine scoring models for short-term mortality in alcoholic hepatitis: cross-validation in a biopsy-proven cohort. Aliment Pharmacol Ther. 2014;39(7):721-732. doi:10.1111/apt.12654',
  'Gilead Sciences. Selonsertib in combination with prednisolone versus prednisolone alone in participants with severe alcoholic hepatitis: statistical analysis plan. ClinicalTrials.gov NCT02854631',
  'European Association for the Study of the Liver. EASL Clinical Practice Guidelines on acute-on-chronic liver failure. J Hepatol. 2023. doi:10.1016/j.jhep.2023.04.021',
  'Madrigal Pharmaceuticals. Rezdiffra (resmetirom) tablets: prescribing information. Food and Drug Administration; 2026'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sin síntomas: lo habitual',
      tituloB: 'Con ictericia o descompensación',
      compensada: 'El hígado graso casi nunca da síntomas. Se descubre por una enzima elevada o por un ultrasonido pedido por otra causa. Puede haber hepatomegalia. Preguntar cuánto bebe, medir peso, cintura y presión, y buscar diabetes, dislipidemia y apnea del sueño.',
      descompensada: 'Ictericia de menos de 8 semanas en quien bebe mucho: pensar en hepatitis por alcohol. Ascitis, encefalopatía o hemorragia variceal: ya hay cirrosis. La mayoría de quienes tienen una hepatitis por alcohol ya tiene cirrosis cuando llega.'
    },
    laboratorio: [
      { prueba: 'ALT y AST', utilidad: 'El límite normal real de la ALT es de 29 a 33 U/L en el varón y de 19 a 25 U/L en la mujer. Unas enzimas normales no descartan fibrosis.' },
      { prueba: 'Cociente AST/ALT', utilidad: 'Mayor de 1,5, con las dos por debajo de 400 U/L, apoya la hepatitis por alcohol. Por encima de 400 hay que buscar otra causa.' },
      { prueba: 'Biometría, bilirrubinas, albúmina e INR', utilidad: 'Las plaquetas entran en el FIB-4. La bilirrubina, el INR y la creatinina miden la gravedad de la hepatitis por alcohol.' },
      { prueba: 'Glucosa, HbA1c y lípidos', utilidad: 'Buscan los factores cardiometabólicos. La diabetes tipo 2 es lo que más acelera la fibrosis.' },
      { prueba: 'Fosfatidiletanol (PEth) en sangre', utilidad: 'Detecta el consumo de las últimas 2 a 3 semanas. La enfermedad del hígado no lo altera.' },
      { prueba: 'Etilglucurónido (EtG) en orina', utilidad: 'Detecta el consumo de unos 3 días. Dura más si hay falla renal.' },
      { prueba: 'GGT y volumen corpuscular', utilidad: 'Hacen sospechar el consumo, pero no bastan para afirmarlo.' },
      { prueba: 'HBsAg, anti-VHC, ferritina con saturación de transferrina y autoanticuerpos', utilidad: 'Descartan otra hepatopatía o una que se suma. En jóvenes, ceruloplasmina.' }
    ],
    no_invasivos: [
      { metodo: 'FIB-4', interpretacion: 'Es el primer paso. Sirve para descartar fibrosis avanzada, no para confirmarla. Es poco fiable antes de los 35 años y no se usa en el paciente agudo.', cutoff: '<1,3 bajo (<2,0 después de los 65 años); >2,67 alto' },
      { metodo: 'Elastografía transitoria', interpretacion: 'El segundo paso cuando el FIB-4 es de 1,3 o más. Sobrestima la fibrosis si la AST o la bilirrubina están muy altas.', cutoff: '<8 kPa bajo; 8 a 12 intermedio; >12 alto; ≥20 cirrosis' },
      { metodo: 'ELF', interpretacion: 'Prueba de sangre, alternativa a la elastografía.', cutoff: '≥9,8 fibrosis avanzada; ≥11,3 cirrosis' },
      { metodo: 'Elastografía por resonancia', interpretacion: 'La más precisa, para casos dudosos en hepatología.', cutoff: '≥3,63 kPa fibrosis avanzada; ≥5 kPa cirrosis' },
      { metodo: 'Elastografía en hepatopatía por alcohol', interpretacion: 'Repetirla después de un tiempo sin beber: la inflamación aguda la eleva.', cutoff: 'F3 a F4: 12,1 kPa' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido abdominal', hallazgos: 'Hígado brillante. Pasa por alto la esteatosis leve. Descarta obstrucción biliar y busca nodularidad, esplenomegalia, ascitis y lesiones focales.' },
      { modalidad: 'Ultrasonido con Doppler', hallazgos: 'En la hepatitis por alcohol, antes de dar corticoides: descarta obstrucción biliar, trombosis y carcinoma hepatocelular.' },
      { modalidad: 'Parámetro de atenuación controlada (CAP)', hallazgos: 'Se mide en la misma elastografía. Un valor de 288 dB/m o más indica esteatosis.' },
      { modalidad: 'Resonancia con fracción de grasa (PDFF)', hallazgos: 'La que mejor cuantifica la grasa: 5 % o más es esteatosis.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Hay dos clasificaciones y se usan las dos. La <strong>causa</strong> se nombra con el consumo de alcohol y los factores cardiometabólicos. El <strong>estadio de fibrosis</strong>, de F0 a F4, decide el pronóstico, quién va a hepatología y quién puede recibir un fármaco para la MASH. F2 o más es fibrosis significativa, F3 es avanzada y F4 es cirrosis.',
    escalas: [
      { nombre: 'Qué nombre lleva el hígado graso (calculadora disponible)', componentes: 'Consumo de alcohol · factores cardiometabólicos · otras causas', formula: 'Con al menos un factor cardiometabólico: MASLD con menos de 20 g al día en la mujer o de 30 g en el varón. MetALD con 20 a 50 g (mujer) o 30 a 60 g (varón). ALD por encima de esas cifras.', interpretacion: 'Sin factores y sin otra causa es criptogénica. Una bebida estándar tiene 14 g de alcohol en Estados Unidos y 10 g en Europa.' },
      { nombre: 'Los cinco factores cardiometabólicos', componentes: 'Peso · glucosa · presión · triglicéridos · HDL', formula: 'IMC de 25 o más, o cintura de 94 cm o más (varón) u 80 cm o más (mujer). Glucosa en ayuno de 100 mg/dL o más, HbA1c de 5,7 % o más, o diabetes. Presión de 130/85 o más. Triglicéridos de 150 mg/dL o más. HDL de 39 mg/dL o menos (varón) o 50 o menos (mujer).', interpretacion: 'Basta uno. También cuenta estar en tratamiento por ese factor. Los cortes de cintura son para población europea y cambian según el origen.' },
      { nombre: 'Fibrosis en el hígado graso: el siguiente paso (calculadora disponible)', componentes: 'Edad · AST · ALT · plaquetas · elastografía', formula: 'FIB-4 = edad × AST ÷ (plaquetas × √ALT).', interpretacion: 'Menor de 1,3: control en primer nivel. De 1,3 a 2,67: elastografía o ELF. Mayor de 2,67: a hepatología.' },
      { nombre: 'Hepatitis por alcohol: diagnóstico (calculadora disponible)', componentes: 'Ictericia · consumo · bilirrubina · AST y ALT · confusores', formula: 'Ictericia en las últimas 8 semanas; más de 40 g al día (mujer) o 60 g (varón) por 6 meses o más, con menos de 60 días sin beber; bilirrubina >3 mg/dL; AST >50 U/L; AST/ALT >1,5; ambas <400 U/L.', interpretacion: 'Probable: cumple todo y sin confusores. Posible: hay un confusor, y se valora la biopsia. Definitiva: confirmada por biopsia.' },
      { nombre: 'Hepatitis por alcohol: gravedad y corticoide (calculadora disponible)', componentes: 'Maddrey · MELD · contraindicaciones', formula: 'Maddrey = 4,6 × (TP del paciente − TP control) + bilirrubina en mg/dL. MELD con bilirrubina, INR y creatinina.', interpretacion: 'Grave: Maddrey de 32 o más, o MELD mayor de 20. El corticoide rinde más con un MELD de 25 a 39.' },
      { nombre: 'Lille: ¿sirvió el corticoide? (calculadora disponible)', componentes: 'Edad · albúmina · TP · creatinina · bilirrubina del día 0 y del día 7', formula: 'Se calcula al día 7. El día 4 también sirve.', interpretacion: 'Menor de 0,45: completar 28 días. De 0,45 o más: suspender y valorar el trasplante.' },
      { nombre: 'Fármacos para la MASH: quién es candidato (calculadora disponible)', componentes: 'Fibrosis F2 a F3 · sin cirrosis · peso · interacciones', formula: 'Elastografía de 8 a 15 kPa: candidato. De 15 a menos de 20: individualizar tras descartar cirrosis. Con 20 o más se maneja como cirrosis y no se dan.', interpretacion: 'Resmetirom por vía oral, 80 o 100 mg según el peso. Semaglutida subcutánea, 2,4 mg por semana.' },
      { nombre: 'AUDIT-C', componentes: 'Tres preguntas: frecuencia, cantidad y consumo intenso', formula: 'De 0 a 12 puntos.', interpretacion: 'Con 4 o más, seguir con el AUDIT completo: más de 8 indica consumo de riesgo y más de 20, dependencia. Una sola pregunta también sirve: ¿ha tomado 5 o más bebidas en un día (4 o más en la mujer)?' }
    ]
  },
  complicaciones: [
    {
      nombre: 'MASLD: hígado graso metabólico', color: '#7a5c2e',
      figura: 'ruta-fibrosis',
      definicion: 'Esteatosis hepática con al menos un factor cardiometabólico, consumo bajo de alcohol y ninguna otra causa. Lo que importa al encontrarla es la fibrosis.',
      fisiopatologia: 'Llega al hígado más energía de la que puede usar o exportar. El exceso de azúcares se convierte en grasa y la resistencia a la insulina suma ácidos grasos del tejido adiposo. En algunas personas esos lípidos dañan al hepatocito, activan macrófagos y células estrelladas, y aparece la fibrosis. Variantes de genes como PNPLA3 y TM6SF2 explican parte de las diferencias.',
      epidemiologia: 'Afecta a cerca de 25 a 30 % de los adultos. En la diabetes tipo 2, de 30 a 75 %, con fibrosis avanzada en 6 a 19 %. La fibrosis avanza un estadio cada 14 años con esteatosis simple y cada 7 con MASH.',
      factores_riesgo: ['Diabetes tipo 2: la que más pesa en la fibrosis', 'Obesidad, sobre todo abdominal', 'Dislipidemia e hipertensión', 'Apnea obstructiva del sueño', 'Familiar de primer grado con cirrosis por hígado graso', 'Alcohol, aunque sea poco, si ya hay fibrosis'],
      clinica: 'Casi siempre sin síntomas. Se buscan obesidad abdominal, hepatomegalia y estigmas de cirrosis. También existe con peso normal.',
      criterios_dx: 'Esteatosis en imagen o biopsia, más al menos un factor cardiometabólico, menos de 20 g de alcohol al día en la mujer o de 30 g en el varón, y sin otra causa. En la cirrosis la grasa puede haber desaparecido.',
      laboratorio: 'ALT, AST, biometría, bilirrubinas, albúmina, HbA1c, lípidos y creatinina. Descartar hepatitis C, y según el caso hepatitis B, hemocromatosis, hepatitis autoinmune, Wilson, enfermedad celiaca y tiroides. Calcular el FIB-4. La ALT puede ser normal con fibrosis avanzada.',
      imagen: 'El ultrasonido basta para ver la grasa, aunque pasa por alto la leve. La elastografía mide la fibrosis.',
      dx_diferencial: 'Alcohol, hepatitis C (genotipo 3), fármacos (amiodarona, metotrexato, tamoxifeno, corticoides, valproato), Wilson, enfermedad celiaca, desnutrición y pérdida rápida de peso.',
      tx_medico: 'Bajar de peso: 5 % o más reduce la grasa, 7 a 10 % la inflamación y 10 % o más la fibrosis. Dieta mediterránea, sin bebidas azucaradas ni ultraprocesados. Ejercicio de 150 minutos por semana, que ayuda aunque el peso no baje. No fumar y evitar el alcohol; con fibrosis F2 o más, nada de alcohol. El café, 3 tazas o más al día, se asocia a menos daño.',
      tx_farmacologico: 'Sin fibrosis F2 a F3 no se da un fármaco para el hígado: se tratan los factores cardiometabólicos. Estatina si la indica el riesgo cardiovascular, porque es segura. En la diabetes o la obesidad, preferir un agonista de GLP-1. La metformina, el ácido ursodesoxicólico y la silimarina no tratan la MASH.',
      tx_intervencionista: 'Cirugía bariátrica cuando está indicada por la obesidad: mejora el hígado. Contraindicada en la cirrosis descompensada.',
      criterios_uci: 'No es una urgencia. Se envía a hepatología con FIB-4 mayor de 2,67, elastografía de 8 kPa o más, o enzimas elevadas por más de 6 meses.',
      criterios_tips: 'Antes de los 35 años el FIB-4 es poco fiable. Después de los 65 se usa el corte de 2,0. Con peso normal, buscar factores cardiometabólicos y otras causas.',
      criterios_trasplante: 'FIB-4 menor de 1,3: repetirlo cada 1 a 2 años si hay prediabetes, diabetes o dos o más factores; cada 2 a 3 años en los demás.',
      pronostico: 'La primera causa de muerte es cardiovascular, seguida del cáncer fuera del hígado. La muerte por el hígado aparece con la fibrosis avanzada.',
      algoritmo: ['Esteatosis: preguntar por el alcohol y contar los factores cardiometabólicos', 'Descartar otras causas', 'Calcular el FIB-4', 'Bajo: tratar los factores y repetirlo', 'De 1,3 a 2,67: elastografía o ELF', 'Mayor de 2,67, o elastografía de 8 kPa o más: hepatología']
    },
    {
      nombre: 'MASH con fibrosis F2 a F3', color: '#8a5a1a',
      definicion: 'Esteatohepatitis metabólica con fibrosis significativa o avanzada, pero sin cirrosis. Es la etapa en la que un fármaco dirigido al hígado puede cambiar el curso.',
      fisiopatologia: 'A la grasa se suman la inflamación y el daño del hepatocito, que activan las células estrelladas. Desde F2 empieza a subir el riesgo de complicaciones hepáticas.',
      epidemiologia: 'Una minoría de las personas con MASLD. Se concentra en quienes tienen diabetes tipo 2 y varios factores cardiometabólicos.',
      factores_riesgo: ['Diabetes tipo 2', 'Obesidad', 'Edad mayor de 50 años', 'Consumo de alcohol', 'Variante PNPLA3'],
      clinica: 'Sin síntomas en la mayoría. No hay ascitis, varices ni encefalopatía: si las hay, es cirrosis.',
      criterios_dx: 'La biopsia es la referencia, pero hoy el fármaco se decide con pruebas no invasivas. Apuntan a F2 a F3: elastografía de 8 a 15 kPa, resonancia de 3,1 a 4,4 kPa o ELF de 9,2 a 10,5. Entre 15 y 20 kPa hay que descartar cirrosis con otra prueba. La biopsia queda para resultados discordantes o dudas sobre la causa.',
      laboratorio: 'Antes del fármaco: ALT, AST, bilirrubinas, albúmina, INR, plaquetas, lípidos, HbA1c y TSH. Con plaquetas menores de 140 000, INR alto o albúmina baja, pensar en cirrosis.',
      imagen: 'Ultrasonido para descartar nodularidad, esplenomegalia, ascitis y lesiones focales. Elastografía basal, con el mismo equipo que se usará en el control.',
      dx_diferencial: 'Cirrosis compensada sin diagnosticar, hepatopatía por alcohol, hepatitis autoinmune y congestión hepática, que eleva la rigidez.',
      tx_medico: 'Los cambios de estilo de vida siguen con el fármaco. Nada de alcohol. Tratar la diabetes, la obesidad y los lípidos.',
      tx_farmacologico: 'Dos opciones, sin comparación directa entre ellas. Resmetirom oral: 80 mg al día con menos de 100 kg y 100 mg con 100 kg o más; con clopidogrel baja a 60 y 80 mg, y no se da con gemfibrozilo. Con resmetirom, topes de estatina: 20 mg de rosuvastatina o simvastatina y 40 mg de atorvastatina o pravastatina. Semaglutida subcutánea: hasta 2,4 mg por semana, preferible si hay obesidad o diabetes. La vitamina E y la pioglitazona son discutidas: la guía AASLD de 2023 las valora en casos elegidos y la europea de 2024 no las recomienda para la MASH.',
      tx_intervencionista: 'Cirugía bariátrica si la obesidad la indica y no hay hipertensión portal.',
      criterios_uci: 'Suspender el resmetirom si la ALT o la AST pasan de 5 veces el límite normal con sospecha de daño por el fármaco. Con semaglutida, vigilar pancreatitis, vesícula, lesión renal por vómito y retinopatía.',
      criterios_tips: 'Ninguno de los dos está aprobado en la cirrosis. Corregir la función tiroidea antes del resmetirom. No iniciar los dos a la vez: falta un ensayo de la combinación. Quien ya toma un agonista de GLP-1 en dosis estable y conserva fibrosis F2 a F3 puede recibir resmetirom: cerca de 14 % de los participantes de su ensayo ya tomaba uno. La aprobación es condicionada: resmetirom en Estados Unidos y Europa, semaglutida para MASH en Estados Unidos. Revisar la disponibilidad local.',
      criterios_trasplante: 'Valorar la respuesta al año con la misma prueba. Apuntan a respuesta una ALT que baja 17 U/L o 20 %, y una elastografía que baja 30 %. Si empeora, se suspende.',
      pronostico: 'Resmetirom a 52 semanas: resolución de la MASH en 26 a 30 % (placebo 10 %) y mejoría de la fibrosis en 24 a 26 % (placebo 14 %). Semaglutida a 72 semanas: 63 % (placebo 34 %) y 37 % (placebo 22 %). Son ensayos distintos y no se comparan entre sí. Falta saber si evitan la cirrosis.',
      algoritmo: ['Elastografía de 8 a 15 kPa, o equivalente', 'Descartar cirrosis: plaquetas, INR, albúmina y ultrasonido', 'Confirmar consumo bajo de alcohol y función tiroidea', 'Revisar interacciones: clopidogrel, gemfibrozilo y estatina', 'Elegir: obesidad o diabetes orientan a semaglutida', 'Enzimas a los 3, 6 y 12 meses con resmetirom', 'Repetir la elastografía al año y decidir']
    },
    {
      nombre: 'MetALD: metabólico más alcohol', color: '#8a6a2e',
      definicion: 'Hígado graso con al menos un factor cardiometabólico y un consumo de 20 a 50 g de alcohol al día en la mujer, o de 30 a 60 g en el varón.',
      fisiopatologia: 'Las dos causas se potencian. La obesidad y la diabetes aceleran el daño por alcohol, y el alcohol acelera la fibrosis metabólica.',
      epidemiologia: 'Está infradiagnosticada: si no se pregunta por el alcohol, se etiqueta como MASLD.',
      factores_riesgo: ['Obesidad o diabetes con consumo diario', 'Consumo intenso en fin de semana', 'Tabaquismo', 'Sexo femenino: más daño con la misma dosis'],
      clinica: 'Como la MASLD. El consumo se calcula por semana: 140 a 350 g en la mujer y 210 a 420 g en el varón.',
      criterios_dx: 'Esteatosis, un factor cardiometabólico y consumo intermedio. Dentro del rango, el peso de cada causa varía: cerca del límite inferior domina lo metabólico y cerca del superior, el alcohol.',
      laboratorio: 'Las mismas pruebas que en la MASLD, más un biomarcador del alcohol si hay duda. El PEth refleja 2 a 3 semanas. Un cociente AST/ALT alto orienta al alcohol, o a una cirrosis.',
      imagen: 'Igual que en la MASLD: ultrasonido y, según el FIB-4, elastografía.',
      dx_diferencial: 'MASLD con consumo no declarado y hepatopatía por alcohol con obesidad.',
      tx_medico: 'Dejar el alcohol es lo primero: con enfermedad hepática no hay una cantidad segura. A la vez, bajar de peso y tratar los factores cardiometabólicos.',
      tx_farmacologico: 'Fármaco para el consumo si hay trastorno por alcohol. Tratamiento de la diabetes, la presión y los lípidos. El resmetirom y la semaglutida para la MASH se estudiaron en personas con consumo bajo: primero se corrige el consumo.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Ictericia reciente: valorar hepatitis por alcohol.',
      criterios_tips: 'El tamaño de la bebida engaña: 14 g de alcohol son unos 350 mL de cerveza, 150 mL de vino o 45 mL de destilado.',
      criterios_trasplante: 'Al dejar de beber, volver a clasificar y a medir la fibrosis.',
      pronostico: 'Entre el de la MASLD y el de la hepatopatía por alcohol. Mejora si se deja el alcohol.',
      algoritmo: ['Calcular los gramos por semana', 'Contar los factores cardiometabólicos', 'AUDIT-C, y PEth si hay duda', 'FIB-4 y elastografía', 'Tratar las dos causas a la vez']
    },
    {
      nombre: 'Trastorno por consumo de alcohol en la hepatopatía', color: '#6b4a8c',
      definicion: 'Patrón de consumo con pérdida de control y daño, definido por 2 o más de los 11 criterios del DSM-5. Tratarlo es el tratamiento del hígado: nada influye más en el pronóstico a largo plazo.',
      fisiopatologia: 'El consumo sostenido cambia los circuitos de recompensa y de estrés. Dejarlo de golpe descubre un sistema nervioso hiperexcitado: la abstinencia.',
      epidemiologia: 'Muy pocos pacientes con hepatopatía por alcohol reciben tratamiento para el consumo: 14 % en una cohorte.',
      factores_riesgo: ['Antecedente familiar', 'Depresión, ansiedad u otra enfermedad mental', 'Otras drogas y tabaco', 'Poco apoyo social', 'Cirugía bariátrica previa, sobre todo derivación gástrica'],
      clinica: 'La abstinencia empieza de 6 a 24 horas después de la última copa: temblor, sudor, taquicardia, ansiedad; después, convulsiones o delirio. En la cirrosis puede coincidir con encefalopatía hepática.',
      criterios_dx: 'DSM-5: leve con 2 a 3 criterios, moderado con 4 a 5 y grave con 6 o más. El tamizaje es el AUDIT-C, con corte de 4 puntos. Se pregunta sin juzgar y en cada consulta.',
      laboratorio: 'PEth en sangre (2 a 3 semanas) o EtG en orina (unos 3 días): la hepatopatía no los altera. Se piden con el conocimiento del paciente, para ayudarlo y no para castigarlo. Medir creatinina antes de la acamprosato.',
      imagen: 'No aplica',
      dx_diferencial: 'En el paciente confuso: encefalopatía hepática, abstinencia, encefalopatía de Wernicke, hipoglucemia, infección, hematoma subdural y sedantes.',
      tx_medico: 'Intervención breve en la consulta, terapia conductual y un equipo que atienda a la vez el hígado y el consumo: la atención integrada reduce las recaídas y la mortalidad. Tiamina si hay consumo reciente.',
      tx_farmacologico: 'Hepatopatía compensada: baclofeno, de 5 mg cada 8 horas a 15 mg cada 8 horas, evitándolo si hay encefalopatía; acamprosato 666 mg cada 8 horas, con ajuste entre 30 y 50 mL/min y contraindicado por debajo de 30; naltrexona 50 mg al día, que se evita en la descompensada. Alternativas: gabapentina y topiramato. El disulfiram está contraindicado. Abstinencia: benzodiacepina según síntomas; con mala función hepática, lorazepam u oxazepam.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Convulsiones, delirio por abstinencia o estado mental que empeora.',
      criterios_tips: 'Abstinencia y encefalopatía hepática juntas: se tratan las dos, con la menor dosis de benzodiacepina. Descartar siempre la encefalopatía de Wernicke y dar tiamina.',
      criterios_trasplante: 'La recaída no es un fracaso moral: se ajusta el plan. Tras un trasplante hepático, cerca de 30 % vuelve a beber, una vez o de forma sostenida, en los 2 años siguientes.',
      pronostico: 'La abstinencia mejora la supervivencia en cualquier etapa, también en la cirrosis.',
      algoritmo: ['AUDIT-C en todos', 'Contar los criterios del DSM-5', 'Vigilar la abstinencia en las primeras 24 horas', 'Tiamina', 'Elegir el fármaco según el hígado y el riñón', 'Terapia conductual y seguimiento conjunto', 'Biomarcador en el control']
    },
    {
      nombre: 'Esteatosis y fibrosis por alcohol', color: '#a8562a',
      definicion: 'Daño hepático por alcohol antes de la cirrosis. La esteatosis aparece pronto y es reversible; la fibrosis avanza en silencio.',
      fisiopatologia: 'El metabolismo del alcohol favorece la acumulación de grasa y la inflamación. Si el consumo sigue, se deposita colágeno alrededor de los hepatocitos.',
      epidemiologia: 'Solo 10 a 20 % de quienes beben mucho durante años llega a la cirrosis. El resto del riesgo lo ponen otros factores.',
      factores_riesgo: ['Dosis: 3 o más bebidas al día en el varón, 2 o más en la mujer', 'Beber a diario, en exceso episódico o en ayunas', 'Sexo femenino', 'Obesidad y diabetes', 'Tabaquismo', 'Hepatitis B, hepatitis C o hemocromatosis', 'Variantes PNPLA3 y TM6SF2'],
      clinica: 'Sin síntomas o con hepatomegalia. Buscar datos indirectos: hipertensión difícil de controlar, caídas, insomnio y ausencias laborales.',
      criterios_dx: 'Consumo dañino demostrado por la historia o por un biomarcador, datos de daño hepático y exclusión de otras causas. La biopsia rara vez hace falta.',
      laboratorio: 'AST y GGT elevadas, con la AST mayor que la ALT. FIB-4 para la fibrosis. Buscar hepatitis B y C.',
      imagen: 'Ultrasonido con esteatosis. La elastografía apoya F3 a F4 con unos 12,1 kPa; se repite sin alcohol si la AST pasa de 200 U/L o la bilirrubina está alta.',
      dx_diferencial: 'MASLD, MetALD, hepatitis C, hemocromatosis y fármacos.',
      tx_medico: 'Abstinencia. No fumar. Bajar de peso si hay obesidad. Vacunas contra hepatitis A y B, influenza y neumococo.',
      tx_farmacologico: 'No hay un fármaco para el hígado en esta etapa. Se trata el consumo con baclofeno, acamprosato o naltrexona.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Ictericia nueva: estudiarla como hepatitis por alcohol.',
      criterios_tips: 'Con hepatitis B o C, tratar el virus y el consumo a la vez: juntos multiplican el riesgo de cirrosis y de cáncer.',
      criterios_trasplante: 'Si persiste el consumo, repetir la valoración de la fibrosis cada año.',
      pronostico: 'La esteatosis desaparece al dejar de beber. La fibrosis puede mejorar.',
      algoritmo: ['Cuantificar el consumo', 'Descartar hepatitis B, hepatitis C y hemocromatosis', 'FIB-4 y elastografía', 'Tratar el consumo', 'Repetir cada año si sigue bebiendo']
    },
    {
      nombre: 'Hepatitis por alcohol', color: '#8c2e3a',
      figura: 'ruta-hepatitis-alcohol',
      definicion: 'Síndrome de ictericia reciente e insuficiencia hepática en una persona con consumo intenso y prolongado. No es lo mismo que «enzimas altas por alcohol».',
      fisiopatologia: 'Inflamación con neutrófilos, hepatocitos balonados, cuerpos de Mallory-Denk y fibrosis alrededor de las células, casi siempre sobre una cirrosis. La respuesta inflamatoria sistémica lleva a la falla de otros órganos.',
      epidemiologia: 'La forma grave tiene una mortalidad de 20 a 50 % al mes en las series, y más baja en los ensayos recientes. La moderada, de 10 a 20 % al año.',
      factores_riesgo: ['Más de 40 g al día en la mujer o 60 g en el varón por 6 meses o más', 'Sexo femenino', 'Obesidad', 'Cirugía de derivación gástrica: 2 a 3 veces más riesgo', 'Desnutrición'],
      clinica: 'Ictericia de menos de 8 semanas, malestar, hepatomegalia, ascitis y a veces encefalopatía. Puede haber fiebre y leucocitosis sin infección, pero la infección se busca siempre. El paciente pudo dejar de beber días o semanas antes.',
      criterios_dx: 'Probable, sin biopsia: ictericia en las últimas 8 semanas; consumo intenso por 6 meses o más, con menos de 60 días sin beber; bilirrubina mayor de 3 mg/dL; AST mayor de 50 U/L; AST/ALT mayor de 1,5, y ambas menores de 400. Con un confusor (choque o cocaína en los 7 días previos, fármaco sospechoso en 30 días, consumo dudoso, enzimas atípicas, ANA mayor de 1:160 o músculo liso mayor de 1:80) es posible, y se valora la biopsia.',
      laboratorio: 'Bilirrubinas, AST, ALT, TP e INR, albúmina, creatinina, sodio, biometría y glucosa. Para la gravedad, Maddrey y MELD. Hemocultivos, urocultivo y, si hay ascitis, paracentesis con cultivo. HBsAg, anti-VHC y VIH antes del corticoide.',
      imagen: 'Ultrasonido con Doppler: descarta obstrucción biliar, trombosis portal o suprahepática y carcinoma hepatocelular. Radiografía de tórax. Evitar el contraste intravenoso si no es indispensable.',
      dx_diferencial: 'Descompensación de la cirrosis por infección o sangrado, obstrucción biliar, hepatitis viral, daño por fármacos, hepatitis isquémica, hepatitis autoinmune, Wilson y síndrome de Budd-Chiari.',
      tx_medico: 'Ingreso si es grave. Abstinencia, tiamina y nutrición: 35 kcal/kg y 1,2 a 1,5 g/kg de proteína al día, por boca o por sonda. Vigilar la abstinencia. Evitar AINE, aminoglucósidos y contraste. Tratar cualquier infección.',
      tx_farmacologico: 'Grave y sin contraindicación: prednisolona 40 mg al día por vía oral, o metilprednisolona 32 mg al día intravenosa. Se calcula el Lille al día 7: menor de 0,45, completar 28 días; de 0,45 o más, suspender. La N-acetilcisteína intravenosa puede añadirse 5 días; en un ensayo bajó la mortalidad al mes, de 24 a 8 %, pero no a los 6 meses. No se recomiendan la pentoxifilina ni los antibióticos profilácticos.',
      tx_intervencionista: 'Biopsia, por vía transyugular si hay coagulopatía o ascitis, solo si el diagnóstico es dudoso y cambia el manejo.',
      criterios_uci: 'Maddrey de 32 o más, o MELD mayor de 20: es grave. Falla de otro órgano, choque, encefalopatía avanzada o lesión renal: terapia intensiva.',
      criterios_tips: 'No dar corticoide con infección sin controlar, sangrado digestivo activo, creatinina mayor de 2,5 mg/dL, hepatitis B sin tratar, choque o falla de varios órganos. Controlada la infección o el sangrado, se puede reconsiderar. Con ACLF grado 3 no se recomienda. Con MELD mayor de 50 no hay beneficio, y entre 40 y 50 es limitado.',
      criterios_trasplante: 'Valorar el trasplante temprano desde que se ve que no responde, sin esperar 6 meses de abstinencia.',
      pronostico: 'El corticoide mejora la supervivencia a 28 días, no a 90 días ni a un año. Después, lo que decide es la abstinencia.',
      algoritmo: ['Ictericia reciente y consumo intenso: revisar los criterios', 'Ultrasonido con Doppler y cultivos', 'Calcular Maddrey y MELD', 'Grave: buscar contraindicaciones', 'Prednisolona 40 mg, nutrición y tiamina', 'Lille al día 7', 'Responde: 28 días. No responde: suspender y trasplante', 'Tratar el consumo desde el ingreso']
    },
    {
      nombre: 'Hepatitis por alcohol sin respuesta al corticoide', color: '#6b2e4a',
      definicion: 'Lille de 0,45 o más al día 4 o 7 de tratamiento. Seguir con el corticoide ya no ayuda y aumenta el riesgo de infección.',
      fisiopatologia: 'La bilirrubina que no baja indica que el hígado no se recupera. El fármaco solo añade inmunosupresión.',
      epidemiologia: 'La mortalidad llega a 70 % a los 6 meses.',
      factores_riesgo: ['MELD muy alto al inicio', 'Infección', 'Lesión renal', 'Desnutrición'],
      clinica: 'Ictericia que persiste o aumenta, encefalopatía, ascitis y falla de otros órganos.',
      criterios_dx: 'Lille de 0,45 o más. Se calcula con la edad, la albúmina, el TP, la función renal y la bilirrubina del día 0 y del día 7. El cálculo al día 4 da casi la misma respuesta.',
      laboratorio: 'Bilirrubina del día 4 o 7, INR y creatinina. Repetir los cultivos: la falta de respuesta obliga a buscar una infección.',
      imagen: 'Radiografía de tórax y ultrasonido si aparece fiebre o empeora.',
      dx_diferencial: 'Infección bacteriana o fúngica, sangrado, obstrucción biliar, daño por fármacos o un diagnóstico equivocado.',
      tx_medico: 'Soporte: nutrición, tratamiento de infecciones y cuidado del riñón. Hablar pronto con el paciente y su familia sobre el pronóstico.',
      tx_farmacologico: 'Suspender la prednisolona. No hay un segundo fármaco: cambiar a pentoxifilina no ayuda. El factor estimulante de colonias y el trasplante de microbiota no tienen datos suficientes.',
      tx_intervencionista: 'Trasplante hepático temprano en casos seleccionados.',
      criterios_uci: 'Cuatro o más órganos en falla, sin respuesta y sin opción de trasplante: cuidados paliativos.',
      criterios_tips: 'La regla fija de 6 meses de abstinencia ya no debe excluir a nadie por sí sola: muchos morirían antes de cumplirla. Decide un equipo con psiquiatría y trabajo social.',
      criterios_trasplante: 'Mejor candidato: primer episodio de descompensación, sin otra enfermedad grave, con apoyo social y compromiso de no beber. La supervivencia a 6 meses fue de 77 % con trasplante y de 23 % sin él.',
      pronostico: 'Con trasplante temprano, 94 % de supervivencia a un año y 84 % a 3 años en una cohorte de Estados Unidos. La recaída tras el trasplante ronda 20 a 25 % a 5 años.',
      algoritmo: ['Lille de 0,45 o más', 'Suspender el corticoide', 'Buscar infección otra vez', 'Llamar al centro de trasplante ese día', 'Valoración psicosocial', 'Sin opción de trasplante y con falla múltiple: cuidados paliativos']
    },
    {
      nombre: 'Infección y lesión renal en la hepatitis por alcohol', color: '#8c3a34',
      definicion: 'Las dos complicaciones que más pesan durante el ingreso. Se buscan el primer día y se vuelven a buscar cada vez que el paciente empeora.',
      fisiopatologia: 'La inflamación sistémica y la hipertensión portal reducen el flujo al riñón, que queda cerca del síndrome hepatorrenal. La inmunidad está deprimida, y el corticoide la deprime más.',
      epidemiologia: 'Entre 12 y 26 % ya tiene una infección al ingreso. Otra cuarta parte se infecta durante el tratamiento en un ensayo de 1 092 pacientes; la guía AASLD habla de hasta la mitad en algún momento con corticoide.',
      factores_riesgo: ['Corticoide sin respuesta', 'Desnutrición: menos de 21,5 kcal/kg al día', 'Contraste, aminoglucósidos y AINE', 'Exceso de diuréticos', 'Respuesta inflamatoria sistémica al ingreso'],
      clinica: 'Fiebre, o solo encefalopatía, hipotensión o empeoramiento sin explicación. La orina disminuye. La respuesta inflamatoria sistémica al ingreso, con o sin infección, anuncia falla de órganos.',
      criterios_dx: 'Infección: cultivos, paracentesis si hay ascitis y radiografía de tórax. La leucocitosis y la fiebre pueden deberse a la propia hepatitis: no confirman ni descartan. Riñón: aumento de la creatinina sobre su valor basal.',
      laboratorio: 'Creatinina diaria, electrolitos, hemocultivos, urocultivo y líquido de ascitis. La procalcitonina y la proteína C reactiva orientan.',
      imagen: 'Radiografía de tórax. Evitar la tomografía con contraste si otra prueba responde la pregunta.',
      dx_diferencial: 'Lesión renal por deshidratación, por fármacos, necrosis tubular y síndrome hepatorrenal.',
      tx_medico: 'Suspender diuréticos y nefrotóxicos y corregir el volumen. Tratar la infección antes de iniciar el corticoide.',
      tx_farmacologico: 'Antibiótico dirigido al foco en cuanto se sospecha una infección; no se da profilaxis a todos. En la lesión renal, albúmina y, si es síndrome hepatorrenal, vasoconstrictor, como en el tema de cirrosis.',
      tx_intervencionista: 'Paracentesis diagnóstica al ingreso si hay ascitis.',
      criterios_uci: 'Choque, vasopresor, lactato alto o creatinina que sube a pesar del tratamiento.',
      criterios_tips: 'Fiebre que persiste con antibiótico en quien recibe corticoide: buscar hongos.',
      criterios_trasplante: 'Creatinina mayor de 2,5 mg/dL: contraindica empezar el corticoide.',
      pronostico: 'Una infección durante el corticoide multiplica por 2,5 la mortalidad a 90 días.',
      algoritmo: ['Cultivos, paracentesis y radiografía el primer día', 'Suspender AINE, aminoglucósidos y diuréticos', 'Creatinina diaria', 'Infección: antibiótico primero, corticoide después', 'Empeora: repetir los cultivos y buscar hongos']
    },
    {
      nombre: 'Desnutrición en la hepatopatía por alcohol', color: '#5c6b2e',
      definicion: 'Déficit de energía, proteína y micronutrientes, muy frecuente en la hepatopatía por alcohol y casi constante en la hepatitis grave.',
      fisiopatologia: 'El alcohol desplaza a la comida, reduce la absorción y aumenta el gasto. En la cirrosis, unas horas de ayuno ya consumen músculo.',
      epidemiologia: 'En un estudio, 85 % de los pacientes con hepatitis por alcohol tenía déficit de zinc.',
      factores_riesgo: ['Consumo intenso reciente', 'Ascitis con saciedad precoz', 'Ayunos por estudios', 'Cirugía bariátrica'],
      clinica: 'Pérdida de músculo en las sienes, los hombros y los muslos, a veces oculta por la ascitis o la obesidad.',
      criterios_dx: 'Valoración nutricional en todo paciente, con la valoración global subjetiva. Registrar lo que come de verdad: menos de 21 kcal/kg al día obliga a dar soporte.',
      laboratorio: 'Tiamina, vitamina B12 y zinc. Medir fósforo, potasio y magnesio al reiniciar la alimentación. La albúmina mide la función del hígado y la inflamación, no la nutrición.',
      imagen: 'No aplica',
      dx_diferencial: 'Cáncer, malabsorción, pancreatitis crónica y trastornos de la conducta alimentaria.',
      tx_medico: '35 kcal/kg y 1,2 a 1,5 g/kg de proteína al día, repartidos en varias comidas y con colación nocturna. No restringir la proteína por la encefalopatía. Primero suplementos por boca; si no alcanza, sonda. Unas varices que no sangran no la impiden.',
      tx_farmacologico: 'Tiamina siempre. Reponer vitamina B12 y zinc si faltan. Los aminoácidos ramificados no mejoraron la supervivencia en la hepatitis por alcohol.',
      tx_intervencionista: 'Sonda nasoenteral si no cubre la meta por boca.',
      criterios_uci: 'Confusión, oftalmoplejia o ataxia: encefalopatía de Wernicke. Tiamina parenteral de inmediato.',
      criterios_tips: 'La nutrición parenteral se reserva para cuando el intestino no puede usarse.',
      criterios_trasplante: 'La desnutrición empeora el resultado del trasplante y se corrige antes si hay tiempo.',
      pronostico: 'Con menos de 21,5 kcal/kg al día, la mortalidad a 6 meses fue de 66 %, frente a 33 % en quienes comían más.',
      algoritmo: ['Valorar la nutrición al ingreso', 'Tiamina', 'Meta: 35 kcal/kg y 1,2 a 1,5 g/kg de proteína', 'Contar lo que come', 'Menos de 21 kcal/kg: suplementos y después sonda']
    },
    {
      nombre: 'Cirrosis por alcohol', color: '#8c3a34',
      definicion: 'Estadio F4 por consumo de alcohol. Muchas veces se diagnostica cuando ya se descompensó.',
      fisiopatologia: 'La fibrosis cambia la arquitectura del hígado y aparece la hipertensión portal. La abstinencia frena el proceso y puede devolver al paciente a la forma compensada.',
      epidemiologia: 'El carcinoma hepatocelular aparece en alrededor de 2,5 a 2,9 % cada año.',
      factores_riesgo: ['Seguir bebiendo', 'Hepatitis B o C', 'Obesidad y diabetes', 'Tabaquismo'],
      clinica: 'Ascitis, encefalopatía, hemorragia variceal o ictericia. Arañas vasculares, eritema palmar, ginecomastia y contractura de Dupuytren.',
      criterios_dx: 'Clínica, imagen con hígado nodular o hipertensión portal, o elastografía alta, con historia de consumo y sin otra causa. Ante una descompensación reciente con ictericia, revisar si hay una hepatitis por alcohol encima.',
      laboratorio: 'Plaquetas, INR, albúmina, bilirrubina, creatinina y sodio, para Child-Pugh y MELD-Na. Buscar hepatitis B y C.',
      imagen: 'Ultrasonido cada 6 meses, con o sin alfafetoproteína. Endoscopia según la elastografía y las plaquetas.',
      dx_diferencial: 'Cirrosis por MASH, hepatitis C, hemocromatosis y hepatitis autoinmune.',
      tx_medico: 'Abstinencia completa. Nutrición, vacunas y manejo de cada complicación como en el tema de cirrosis.',
      tx_farmacologico: 'Para el consumo: baclofeno, o acamprosato si el riñón lo permite. En la descompensada, evitar naltrexona; evitar también el baclofeno si hay encefalopatía. Betabloqueador no selectivo si hay hipertensión portal clínicamente significativa.',
      tx_intervencionista: 'Los de la cirrosis: ligadura, paracentesis y TIPS.',
      criterios_uci: 'Hemorragia variceal, encefalopatía grave, choque o falla de varios órganos.',
      criterios_tips: 'Todo paciente con cirrosis e ictericia nueva: calcular Maddrey y MELD.',
      criterios_trasplante: 'Enviar a valoración si es Child-Pugh C o MELD-Na de 21 o más. No se exige un plazo fijo de abstinencia: se valora el riesgo de recaída.',
      pronostico: 'Lo decide la abstinencia. Quien deja de beber puede recompensarse.',
      algoritmo: ['Confirmar el consumo y descartar otras causas', '¿Ictericia nueva? Descartar hepatitis por alcohol', 'Tratar el consumo y la descompensación', 'Ultrasonido cada 6 meses', 'Child-Pugh C o MELD-Na de 21 o más: trasplante']
    },
    {
      nombre: 'Cirrosis por MASH', color: '#7a3a2e',
      definicion: 'Estadio F4 de la MASLD. La grasa y la inflamación pueden haber desaparecido, y por eso parte de las cirrosis «sin causa» son en realidad metabólicas.',
      fisiopatologia: 'Años de inflamación terminan en nódulos y fibrosis. La hipertensión portal puede aparecer con una rigidez menor de la esperada.',
      epidemiologia: 'Se descompensa de 3 a 20 % cada año.',
      factores_riesgo: ['Diabetes tipo 2 de larga evolución', 'Obesidad', 'Edad avanzada', 'Alcohol, en cualquier cantidad'],
      clinica: 'Compensada: sin síntomas, con plaquetas bajas o un bazo grande. Descompensada: ascitis, varices o encefalopatía.',
      criterios_dx: 'Elastografía de 20 kPa o más, resonancia de 5 kPa o más, ELF de 11,3 o más, o imagen con nodularidad o hipertensión portal, en una persona con factores cardiometabólicos. No hace falta biopsia si todo coincide.',
      laboratorio: 'Plaquetas, bilirrubina, albúmina, INR y creatinina. Elastografía de 15 kPa o menos con plaquetas de 150 000 o más descarta la hipertensión portal significativa.',
      imagen: 'Ultrasonido cada 6 meses, con o sin alfafetoproteína; resonancia si la obesidad impide ver bien. Endoscopia si la elastografía es de 20 kPa o más, o las plaquetas son menores de 150 000, salvo que ya tome betabloqueador.',
      dx_diferencial: 'Cirrosis por alcohol, por hepatitis C, autoinmune o por hemocromatosis.',
      tx_medico: 'Nada de alcohol. Dieta con proteína suficiente y colación nocturna. Si hay obesidad y está compensada, bajar de peso poco a poco y con ejercicio de fuerza.',
      tx_farmacologico: 'Ni resmetirom ni semaglutida están aprobados para la MASH con cirrosis. Diabetes: metformina si está compensada y con buena función renal, no en la descompensada; agonista de GLP-1 en Child-Pugh A; inhibidor de SGLT2 en Child-Pugh A y B; sin sulfonilureas en la descompensada. Estatina en la compensada; en Child-Pugh B y C, dosis baja y vigilancia. Betabloqueador no selectivo si hay hipertensión portal significativa.',
      tx_intervencionista: 'Cirugía bariátrica solo en la compensada sin hipertensión portal significativa y en un centro con experiencia. En la descompensada está contraindicada.',
      criterios_uci: 'Hemorragia variceal, encefalopatía grave o infección con falla de órganos.',
      criterios_tips: 'El corte de 25 kPa confirma la hipertensión portal significativa solo si el IMC es menor de 30.',
      criterios_trasplante: 'Descompensación o carcinoma hepatocelular dentro de criterios. Antes, valoración cardiovascular completa. La MASLD suele volver en el injerto.',
      pronostico: 'Es la etapa con más riesgo de muerte por el hígado. Las complicaciones cardiovasculares siguen contando.',
      algoritmo: ['Confirmar con dos datos que coincidan', 'Suspender el fármaco para la MASH si lo tomaba', 'Plaquetas y elastografía: ¿endoscopia o betabloqueador?', 'Ajustar los fármacos de la diabetes al Child-Pugh', 'Ultrasonido cada 6 meses', 'Descompensación: valoración de trasplante']
    },
    {
      nombre: 'Riesgo cardiovascular y renal en la MASLD', color: '#3d5a73',
      definicion: 'La MASLD es parte de una enfermedad de todo el cuerpo. El corazón mata a más pacientes que el hígado.',
      fisiopatologia: 'La resistencia a la insulina, la inflamación y los lípidos aterogénicos dañan a la vez las arterias, el riñón y el hígado.',
      epidemiologia: 'Frente a quien no tiene MASLD, hay 40 % más enfermedad cardiovascular no mortal, 50 % más insuficiencia cardiaca y unos 43 % más enfermedad renal crónica.',
      factores_riesgo: ['Diabetes tipo 2', 'Hipertensión', 'Dislipidemia', 'Tabaquismo', 'Fibrosis avanzada', 'Apnea del sueño'],
      clinica: 'Preguntar por angina, disnea, claudicación, ronquido y somnolencia. Medir la presión y la cintura en cada visita.',
      criterios_dx: 'Calcular el riesgo cardiovascular en todos. Tamizaje de diabetes, hipertensión, dislipidemia, enfermedad renal y apnea del sueño.',
      laboratorio: 'Lípidos, glucosa o HbA1c, creatinina con filtrado estimado y albúmina en orina.',
      imagen: 'Según los síntomas. La esteatosis no obliga por sí sola a buscar isquemia.',
      dx_diferencial: 'Congestión hepática por insuficiencia cardiaca: eleva las enzimas y la rigidez, y se confunde con fibrosis.',
      tx_medico: 'Dieta mediterránea, ejercicio, dejar de fumar y bajar de peso.',
      tx_farmacologico: 'Estatina según el riesgo: es segura en la MASLD y en la cirrosis compensada, y una ALT algo elevada no la contraindica. Triglicéridos mayores de 500 mg/dL: fibrato, para prevenir la pancreatitis; el gemfibrozilo no se combina con resmetirom. Diabetes u obesidad: agonista de GLP-1 o inhibidor de SGLT2 según el corazón y el riñón.',
      tx_intervencionista: 'Los de cada enfermedad.',
      criterios_uci: 'Síndrome coronario agudo o insuficiencia cardiaca descompensada.',
      criterios_tips: 'Error frecuente: suspender la estatina por una ALT de 60 U/L. Quitarla aumenta el riesgo que más mata.',
      criterios_trasplante: 'No aplica',
      pronostico: 'La enfermedad cardiovascular es la primera causa de muerte. Con cirrosis, pasa a pesar más el hígado.',
      algoritmo: ['Calcular el riesgo cardiovascular', 'Estatina si corresponde', 'Diabetes: elegir un fármaco con beneficio en el corazón y el riñón', 'Tamizaje de apnea y de enfermedad renal', 'Revisar cada año']
    },
    {
      nombre: 'Carcinoma hepatocelular: a quién vigilar', color: '#5a3a5a',
      definicion: 'Cáncer primario del hígado. Aquí solo se responde a quién se vigila cuando la causa es metabólica o el alcohol.',
      fisiopatologia: 'La cirrosis es el terreno habitual. En la MASLD puede aparecer sin cirrosis.',
      epidemiologia: 'Con cirrosis por alcohol, 2,5 a 2,9 % al año. Casi una cuarta parte de los relacionados con la MASLD ocurre sin cirrosis, pero el riesgo de cada persona sin cirrosis es muy bajo.',
      factores_riesgo: ['Cirrosis de cualquier causa', 'Alcohol con hepatitis B o C', 'Obesidad y diabetes', 'Tabaquismo', 'Edad avanzada y sexo masculino'],
      clinica: 'Sin síntomas mientras es curable. Descompensación sin causa clara, dolor o pérdida de peso: buscarlo.',
      criterios_dx: 'Lesión nueva en el ultrasonido o alfafetoproteína en ascenso: tomografía o resonancia multifásica. En la cirrosis, una imagen típica basta para el diagnóstico.',
      laboratorio: 'Alfafetoproteína junto con el ultrasonido, cada 6 meses. Función hepática para saber qué tratamiento tolera.',
      imagen: 'Ultrasonido cada 6 meses. Si la obesidad impide ver el hígado, resonancia.',
      dx_diferencial: 'Nódulo de regeneración, hemangioma, metástasis y colangiocarcinoma.',
      tx_medico: 'Abstinencia y control metabólico también después del diagnóstico.',
      tx_farmacologico: 'Lo define un equipo especializado según el estadio y la función hepática; no forma parte de este tema.',
      tx_intervencionista: 'Resección, ablación, trasplante o quimioembolización según el estadio.',
      criterios_uci: 'Rotura del tumor con hemoperitoneo: dolor súbito y choque.',
      criterios_tips: 'Con fibrosis F3 sin cirrosis, la vigilancia se decide caso por caso. Con F0 a F2 no se recomienda. En Child-Pugh C, solo si es candidato a trasplante.',
      criterios_trasplante: 'Tumor temprano con cirrosis: el trasplante trata las dos enfermedades.',
      pronostico: 'Depende de encontrarlo a tiempo: la vigilancia se asocia a más tratamientos curativos.',
      algoritmo: ['¿Cirrosis? Ultrasonido cada 6 meses, con o sin alfafetoproteína', '¿F3? Decisión individual', '¿F0 a F2? Sin vigilancia', 'No se ve bien: resonancia', 'Lesión nueva: imagen multifásica']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La MASLD se sigue en la consulta, con la fibrosis y los factores cardiometabólicos como guía. La hepatitis por alcohol grave se vigila cada día en el hospital, y el día 7 trae la decisión más importante.',
    parametros: [
      'MASLD con FIB-4 bajo: repetirlo cada 1 a 2 años con diabetes, prediabetes o dos factores o más; cada 2 a 3 en los demás',
      'MASLD con F2 o más: control anual con elastografía o ELF',
      'Resmetirom: enzimas a los 3, 6 y 12 meses; lípidos, y tiroides si había enfermedad previa. Respuesta al año',
      'Hepatitis por alcohol: bilirrubina, INR, creatinina, estado mental y calorías consumidas',
      'Hepatitis por alcohol con corticoide: glucosa, búsqueda diaria de infección y Lille al día 4 o 7',
      'Consumo de alcohol: preguntarlo en cada visita, con PEth si ayuda',
      'Cirrosis: ultrasonido cada 6 meses, con o sin alfafetoproteína'
    ],
    criterios_uci_general: 'Hepatitis por alcohol con falla de otro órgano, choque, encefalopatía avanzada, hemorragia variceal, convulsiones o delirio por abstinencia.',
    criterios_tips_general: 'Paciente con hepatopatía por alcohol y confusión: no asumir una sola causa. Encefalopatía hepática, abstinencia, Wernicke, infección, hipoglucemia y hematoma subdural pueden coincidir.',
    criterios_trasplante_general: 'Child-Pugh C, MELD-Na de 21 o más, descompensación que no cede al dejar de beber, o hepatitis por alcohol grave sin respuesta al corticoide.',
    prevencion: '<strong>Alcohol</strong>: AUDIT-C en todo adulto e intervención breve si es positivo. Con cualquier enfermedad hepática no hay un consumo seguro. <strong>Hígado graso</strong>: no se busca en toda la población, sino en la diabetes tipo 2, en la obesidad abdominal con otro factor y en quien tiene enzimas elevadas; el FIB-4 es el primer paso. <strong>Familia</strong>: los parientes de primer grado de quien tiene cirrosis por hígado graso tienen 12 veces más riesgo de fibrosis avanzada. <strong>Vacunas</strong>: hepatitis A, hepatitis B, influenza, neumococo, COVID, herpes zóster y tétanos con difteria y tos ferina, según la edad.'
  }
};

export const compCites = {
  'MASLD: hígado graso metabólico': { definicion: [4, 5], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3, 4], criterios_dx: [4, 5], laboratorio: [3, 4], imagen: [3, 4], dx_diferencial: [3, 4], tx_medico: [3, 4], tx_farmacologico: [3, 4], tx_intervencionista: [3, 4], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3], pronostico: [3], algoritmo: [3, 4] },
  'MASH con fibrosis F2 a F3': { definicion: [3, 4], fisiopatologia: [3, 4], factores_riesgo: [3, 4], criterios_dx: [3, 6, 7], laboratorio: [4, 7], tx_medico: [3, 4], tx_farmacologico: [3, 4, 6, 13], criterios_uci: [6, 7], criterios_tips: [4, 6, 7, 8], criterios_trasplante: [6, 7], pronostico: [6, 7], algoritmo: [6, 7, 8] },
  'MetALD: metabólico más alcohol': { definicion: [4, 5], factores_riesgo: [1], clinica: [5], criterios_dx: [4, 5], laboratorio: [1, 3], tx_medico: [1, 4], tx_farmacologico: [2, 7] },
  'Trastorno por consumo de alcohol en la hepatopatía': { definicion: [1, 2], epidemiologia: [2], clinica: [2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [1, 2] },
  'Esteatosis y fibrosis por alcohol': { definicion: [1], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1, 2], tx_medico: [1, 2], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [1] },
  'Hepatitis por alcohol': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [1, 2], criterios_tips: [1, 2, 12], criterios_trasplante: [1, 2], pronostico: [1, 2], algoritmo: [1, 2] },
  'Hepatitis por alcohol sin respuesta al corticoide': { definicion: [1, 2, 10], epidemiologia: [1], criterios_dx: [1, 2, 10], laboratorio: [1, 2, 10], tx_medico: [1, 2], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], criterios_uci: [2], criterios_tips: [1, 2], criterios_trasplante: [1], pronostico: [1], algoritmo: [1, 2] },
  'Infección y lesión renal en la hepatitis por alcohol': { fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [2], criterios_trasplante: [1], pronostico: [2] },
  'Desnutrición en la hepatopatía por alcohol': { definicion: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2, 4], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [1], algoritmo: [2] },
  'Cirrosis por alcohol': { definicion: [1], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [1], laboratorio: [1, 2], imagen: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2, 4], criterios_tips: [1], criterios_trasplante: [1, 2], pronostico: [1] },
  'Cirrosis por MASH': { definicion: [5], epidemiologia: [3], criterios_dx: [3, 6], laboratorio: [4], imagen: [4], tx_medico: [4], tx_farmacologico: [4, 6, 7], tx_intervencionista: [3, 4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [3] },
  'Riesgo cardiovascular y renal en la MASLD': { definicion: [3], epidemiologia: [4], criterios_dx: [3, 4], laboratorio: [3, 4], tx_farmacologico: [3, 4, 7], criterios_tips: [3], pronostico: [3] },
  'Carcinoma hepatocelular: a quién vigilar': { fisiopatologia: [4], epidemiologia: [2, 9], criterios_dx: [9], laboratorio: [9], tx_farmacologico: [9], imagen: [4, 9], criterios_tips: [4, 9], pronostico: [9] }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Ictericia de semanas en quien bebe a diario', p: 'Hepatitis por alcohol', desc: 'Bilirrubina, INR, Maddrey y MELD. Buscar infección el mismo día.' },
  { s: 'AST/ALT mayor de 1,5 con ambas menores de 400', p: 'Daño por alcohol', desc: 'En la MASLD sin cirrosis suele predominar la ALT.' },
  { s: 'AST o ALT mayores de 400', p: 'Otra causa', desc: 'Isquemia, fármacos como el paracetamol, virus o hepatitis autoinmune.' },
  { s: 'Plaquetas bajas con hígado graso', p: 'Cirrosis no diagnosticada', desc: 'Elastografía y ultrasonido antes de pensar en un fármaco.' },
  { s: 'Confusión y temblor al segundo día de ingreso', p: 'Abstinencia, encefalopatía o las dos', desc: 'Tiamina, buscar infección y la menor dosis útil de lorazepam.' },
  { s: 'Confusión, ataxia u oftalmoplejia', p: 'Encefalopatía de Wernicke', desc: 'Tiamina parenteral sin esperar estudios. Rara vez están los tres.' },
  { s: 'Hígado graso con peso normal', p: 'MASLD delgada u otra causa', desc: 'Buscar factores cardiometabólicos, alcohol, fármacos, enfermedad celiaca y Wilson.' }
];

export const escalaRefs = {
  'Qué nombre lleva el hígado graso (calculadora disponible)': [1, 4, 5],
  'Los cinco factores cardiometabólicos': [4, 5],
  'Fibrosis en el hígado graso: el siguiente paso (calculadora disponible)': [3, 4],
  'Hepatitis por alcohol: diagnóstico (calculadora disponible)': [1],
  'Hepatitis por alcohol: gravedad y corticoide (calculadora disponible)': [1, 2, 10],
  'Lille: ¿sirvió el corticoide? (calculadora disponible)': [1, 2, 10, 11],
  'Fármacos para la MASH: quién es candidato (calculadora disponible)': [4, 6, 7, 13],
  'AUDIT-C': [1]
};
export const escalaCalc = {
  'Qué nombre lleva el hígado graso (calculadora disponible)': 'nombreHigadoGraso',
  'Fibrosis en el hígado graso: el siguiente paso (calculadora disponible)': 'fibrosisHigadoGraso',
  'Hepatitis por alcohol: diagnóstico (calculadora disponible)': 'hepatitisAlcoholDx',
  'Hepatitis por alcohol: gravedad y corticoide (calculadora disponible)': 'hepatitisAlcoholGravedad',
  'Lille: ¿sirvió el corticoide? (calculadora disponible)': 'lille',
  'Fármacos para la MASH: quién es candidato (calculadora disponible)': 'farmacoMash'
};

export const compGroups = [
  { title: 'Hígado graso metabólico', items: ['MASLD: hígado graso metabólico', 'MASH con fibrosis F2 a F3', 'MetALD: metabólico más alcohol'] },
  { title: 'Alcohol', items: ['Trastorno por consumo de alcohol en la hepatopatía', 'Esteatosis y fibrosis por alcohol', 'Hepatitis por alcohol'] },
  { title: 'Complicaciones de la hepatitis por alcohol', items: ['Hepatitis por alcohol sin respuesta al corticoide', 'Infección y lesión renal en la hepatitis por alcohol', 'Desnutrición en la hepatopatía por alcohol'] },
  { title: 'Cirrosis y complicaciones a largo plazo', items: ['Cirrosis por alcohol', 'Cirrosis por MASH', 'Riesgo cardiovascular y renal en la MASLD', 'Carcinoma hepatocelular: a quién vigilar'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos. El hígado graso metabólico: MASLD, MASH con fibrosis y MetALD. El alcohol: el consumo, la esteatosis y la hepatitis. Las complicaciones de la hepatitis por alcohol: la falta de respuesta, la infección con lesión renal y la desnutrición. Y a largo plazo, las dos cirrosis, el riesgo cardiovascular y el cáncer.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante o cambio de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Ante un hígado graso, tres pasos: calcular el alcohol en gramos, contar los factores cardiometabólicos y estimar la fibrosis con el FIB-4. Ante una ictericia reciente en quien bebe, el orden cambia: confirmar los criterios de hepatitis por alcohol, buscar infección y calcular Maddrey y MELD el mismo día.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Hígado graso y alcohol', color: '#7a5c2e', target: 'definicion' },
  branches: [
    { title: 'Metabólico', sub: 'La fibrosis decide', color: '#7a5c2e', target: 'complicaciones', leaves: [
      { title: 'MASLD', sub: 'FIB-4 y estilo de vida', color: '#7a5c2e', target: 'complicaciones' },
      { title: 'MASH F2 a F3', sub: 'Resmetirom o semaglutida', color: '#8a5a1a', target: 'complicaciones' },
      { title: 'MetALD', sub: 'Dos causas a la vez', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: 'Alcohol', sub: 'Tratar el consumo', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Consumo', sub: 'AUDIT-C y fármaco', color: '#6b4a8c', target: 'complicaciones' },
      { title: 'Esteatosis', sub: 'Reversible al dejarlo', color: '#a8562a', target: 'complicaciones' },
      { title: 'Hepatitis por alcohol', sub: 'Maddrey, MELD y Lille', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'A largo plazo', sub: 'Lo que cambia el plan', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Cirrosis', sub: 'Ultrasonido cada 6 meses', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Corazón y riñón', sub: 'Primera causa de muerte', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Trasplante', sub: 'Sin plazo fijo', color: '#6b2e4a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3], laboratorio: [1, 2, 3, 4], no_invasivos: [2, 3, 4], imagen: [1, 3] };
export const clasificacionCite = [3, 4, 5];
export const seguimientoCite = [1, 2, 3, 4, 7];
export const figurasDefinicion = [];
export const figurasClasificacion = ['nombre-higado-graso'];

// Las tres figuras son dibujo propio. Cajas de una columna de 480 de ancho: a 390 px el texto sigue siendo legible.
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const flecha = y => `<path d="M240 ${y} v14 m-5 -5 l5 6 l5 -6" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>`;
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';

// Figura 1: una fila por sexo, eje común en gramos al día (0 a 80). x = 6 + g * 5.85
const gx = g => 6 + g * 5.85;
const barra = (y, a, b) => `
  <rect x="${gx(0)}" y="${y}" width="${gx(a) - gx(0)}" height="46" fill="${VERDE}"/>
  <rect x="${gx(a)}" y="${y}" width="${gx(b) - gx(a)}" height="46" fill="${AMBAR}"/>
  <rect x="${gx(b)}" y="${y}" width="${gx(80) - gx(b)}" height="46" fill="${ROJO}"/>
  <text x="${(gx(0) + gx(a)) / 2}" y="${y + 29}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">MASLD</text>
  <text x="${(gx(a) + gx(b)) / 2}" y="${y + 29}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">MetALD</text>
  <text x="${(gx(b) + gx(80)) / 2}" y="${y + 29}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">ALD</text>
  <text x="${gx(a)}" y="${y + 64}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${a} g</text>
  <text x="${gx(b)}" y="${y + 64}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${b} g</text>`;

export const figuras = {
  'nombre-higado-graso': {
    titulo: 'El nombre cambia con los gramos de alcohol al día',
    fuente: 'Rinella et al. Consenso Delphi 2023 y guía EASL-EASD-EASO 2024 (dibujo propio). Vale para quien tiene esteatosis y al menos un factor cardiometabólico.',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="nhg-title nhg-desc">
      <title id="nhg-title">Nombre del hígado graso según el alcohol</title>
      <desc id="nhg-desc">En la mujer: MASLD con menos de 20 gramos al día, MetALD de 20 a 50 y ALD por encima de 50. En el varón: MASLD con menos de 30, MetALD de 30 a 60 y ALD por encima de 60. Una bebida estándar tiene 14 gramos.</desc>
      <text x="6" y="20" font-size="15.5" font-weight="700" fill="var(--accent-fg)">Mujer</text>
      ${barra(30, 20, 50)}
      <text x="6" y="126" font-size="15.5" font-weight="700" fill="var(--accent-fg)">Varón</text>
      ${barra(136, 30, 60)}
      <text x="6" y="230" font-size="13.5" fill="var(--ink-dim)">Una bebida estándar = 14 g: 350 mL de cerveza, 150 mL de vino</text>
      <text x="6" y="250" font-size="13.5" fill="var(--ink-dim)">o 45 mL de destilado.</text>
    </svg>`
  },
  'ruta-fibrosis': {
    titulo: 'Del FIB-4 a la decisión',
    fuente: 'Rinella et al. AASLD 2023, figura 2 (dibujo propio). Después de los 65 años, el corte bajo es 2,0. No usar el FIB-4 en un paciente agudo.',
    html: `<svg viewBox="0 0 480 442" role="img" aria-labelledby="rfi-title rfi-desc">
      <title id="rfi-title">Ruta de la fibrosis en el hígado graso</title>
      <desc id="rfi-desc">FIB-4 menor de 1,3: control en primer nivel y repetir. FIB-4 de 1,3 a 2,67: elastografía o ELF. FIB-4 mayor de 2,67: hepatología. Con la elastografía: menos de 8 kPa, control en primer nivel; de 8 a 12, hepatología; más de 12, fibrosis avanzada probable; 20 o más, cirrosis.</desc>
      <text x="6" y="20" font-size="15.5" font-weight="700" fill="var(--accent-fg)">Paso 1: FIB-4</text>
      ${caja(30, 48, 'Menor de 1,3', 'Primer nivel: tratar los factores y repetirlo', VERDE)}
      ${caja(84, 48, 'De 1,3 a 2,67', 'Pasar al paso 2', AMBAR)}
      ${caja(138, 48, 'Mayor de 2,67', 'Enviar a hepatología', ROJO)}
      <text x="6" y="220" font-size="15.5" font-weight="700" fill="var(--accent-fg)">Paso 2: elastografía</text>
      ${caja(230, 48, 'Menor de 8 kPa', 'Primer nivel, igual que un FIB-4 bajo', VERDE)}
      ${caja(284, 48, 'De 8 a 12 kPa', 'Hepatología: puede ser F2 o F3', AMBAR)}
      ${caja(338, 48, 'Mayor de 12 kPa', 'Hepatología: fibrosis avanzada probable', ROJO)}
      ${caja(392, 48, '20 kPa o más', 'Tratar como cirrosis', ROJO)}
    </svg>`
  },
  'ruta-hepatitis-alcohol': {
    titulo: 'Hepatitis por alcohol: de la ictericia al día 7',
    fuente: 'Crabb et al. AASLD 2020, figura 3, y Jophlin et al. ACG 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 470" role="img" aria-labelledby="rha-title rha-desc">
      <title id="rha-title">Ruta de tratamiento de la hepatitis por alcohol</title>
      <desc id="rha-desc">Confirmar los criterios, buscar infección, medir la gravedad con Maddrey o MELD, revisar contraindicaciones, dar prednisolona 40 mg al día y calcular el Lille al día 7. Menor de 0,45: completar 28 días. De 0,45 o más: suspender y valorar trasplante.</desc>
      ${caja(6, 50, '1. ¿Es hepatitis por alcohol?', 'Ictericia de menos de 8 semanas, bilirrubina mayor de 3', AZUL)}
      ${flecha(58)}
      ${caja(76, 50, '2. Ultrasonido y búsqueda de infección', 'Cultivos, paracentesis y radiografía de tórax', AZUL)}
      ${flecha(128)}
      ${caja(146, 50, '3. ¿Es grave?', 'Maddrey de 32 o más, o MELD mayor de 20', AMBAR)}
      ${flecha(198)}
      ${caja(216, 50, '4. ¿Hay contraindicación?', 'Infección, sangrado, creatinina mayor de 2,5, choque', AMBAR)}
      ${flecha(268)}
      ${caja(286, 50, '5. Prednisolona 40 mg al día', 'Con nutrición, tiamina y abstinencia', AZUL)}
      ${flecha(338)}
      ${caja(356, 50, '6. Lille al día 7: menor de 0,45', 'Responde: completar 28 días', VERDE)}
      ${caja(412, 50, 'Lille de 0,45 o más', 'No responde: suspender y valorar trasplante', ROJO)}
    </svg>`
  }
};
