// topics/infecciones-tracto-urinario/content.js - Infecciones del tracto urinario (módulo 125, Infectología,
// "Infecciones frecuentes por sistema"); cubre el ítem del temario "Infecciones del tracto urinario".
//
// Fuentes, leídas antes de escribir. [1], [2] y [3] gradúan sus recomendaciones; [4] es una revisión de guías;
// [5] es una guía de prevención de la que se leyó el texto entero; [6] es una revisión Cochrane de la que solo se
// leyó el resumen.
//   [1] Gupta 2011, guía IDSA/ESCMID de la cistitis y la pielonefritis no complicadas en la mujer (Clin Infect Dis),
//       en el repo, leída entera. Alcance declarado: mujeres premenopáusicas no embarazadas sin anomalías urológicas
//       ni comorbilidades; no trata el diagnóstico, la recurrencia, el embarazo ni la prevención. Pasajes:
//         - Figura 1: cistitis no complicada es la "Absence of fever, flank pain, or other suspicion for
//           pyelonephritis"; nitrofurantoína 100 mg c/12 h 5 días, TMP-SMX 160/800 mg c/12 h 3 días "(avoid if
//           resistance prevalence is known to exceed 20 or if used for UTI in previous 3 months)", fosfomicina 3 g y
//           pivmecilinam "(lower efficacy than some other recommended agents; avoid if early pyelonephritis
//           suspected)". La recomendación escrita da al pivmecilinam 3 a 7 días; la figura, 5.
//         - Placebo: "clinical cure can be achieved in 25%-42% of women who are not treated", y "the 1 woman out of
//           38 women treated with placebo" que progresó a pielonefritis: "these data do not justify withholding
//           antimicrobial therapy".
//         - Predictores de resistencia a TMP-SMX: su uso y los viajes fuera del país "in the preceding 3-6 months".
//         - Tabla 4, eficacia clínica y microbiológica esperada de cada esquema.
//         - Pielonefritis: ciprofloxacino 7 días donde la resistencia a quinolonas no pasa de 10 % (A-I); si la pasa,
//           una dosis IV de ceftriaxona 1 g o de aminoglucósido (B-III); TMP-SMX 14 días si es sensible (A-I);
//           betalactámicos orales 10 a 14 días, menos eficaces (B-III).
//   [2] Kang 2018, guía coreana de la ITU comunitaria del adulto (Infect Chemother; PMC5895837), leída entera.
//       Excluye la ITU nosocomial, la asociada a sonda y la del inmunodeprimido. Gradúa con GRADE (fuerte/débil).
//       Cubre la bacteriuria asintomática, la cistitis, la pielonefritis no complicada, la pielonefritis obstructiva
//       (con la enfisematosa) y la prostatitis bacteriana aguda. Sus cifras de resistencia son de Corea y se dicen
//       como tales. En la clínica de la cistitis escribe "polyuria, dysuria, and urinary urgency"; por el contexto
//       (frecuencia miccional) se traduce como polaquiuria.
//   [3] Tamma 2024, guía IDSA de los gramnegativos resistentes (Clin Infect Dis; versión del 31/12/2023), en el repo,
//       leídas la definición de ITU complicada, la sección general y las preguntas 1.1 a 1.4, 2.4, 3.1-3.2 y 4.3-4.4.
//         - "the term cUTI refers to UTIs occurring in association with a structural or functional abnormality of
//           the genitourinary tract, or any UTI in an adolescent or adult male"; tras controlar la fuente ("removal of
//           a Foley catheter") sin estasis ni material, fármacos y duración de cistitis, "with day 1 of therapy being
//           the day source control occurred".
//         - "non-susceptibility to ceftriaxone (i.e., ceftriaxone minimum inhibitory concentrations [MICs] >=2
//           µg/mL), is often used as a proxy for ESBL production".
//         - Cistitis BLEE: "Nitrofurantoin and TMP-SMX are preferred"; fosfomicina solo para E. coli, con fracaso
//           clínico al día 14 de 50 % frente a 22 % con nitrofurantoína; no amoxicilina-clavulánico ni doxiciclina.
//         - Pielonefritis o ITU complicada BLEE: "TMP-SMX, ciprofloxacin, or levofloxacin are preferred"; carbapenémicos
//           si no se pueden; "Fosfomycin is not suggested ... given its limited renal parenchymal concentrations";
//           "Nitrofurantoin does not achieve adequate concentrations in the renal parenchyma"; "7 days is generally
//           sufficient for the treatment of pyelonephritis".
//   [4] Kwok 2022, guía de guías de la ITU recurrente en la mujer (BJU Int; PMC9790742), leída entera: compara nueve
//       guías. Ninguna trata la ITU complicada recurrente.
//   [5] Ling 2023, guía APSIC de la ITU asociada a sonda (Antimicrob Resist Infect Control; PMC10227961), leída
//       entera: definición, toma de la muestra, criterio microbiológico, factores de riesgo y programa de prevención.
//       No trata el tratamiento antibiótico.
//   [6] Smaill 2019, revisión Cochrane de la bacteriuria asintomática en el embarazo: solo el resumen.
//
// Excluidas por una cláusula que prohíbe la minería de texto o el uso con inteligencia artificial, con el mismo
// criterio que en Cardio: la guía IDSA 2025 de la ITU complicada, la guía IDSA 2019 de la bacteriuria asintomática
// y la guía AUA 2026 de litiasis. Fuera, y declarado: el fármaco y la duración en la embarazada (ninguna fuente
// abierta los fija), las dosis de la profilaxis de la ITU recurrente, la ITU en el niño, la candiduria (va en el
// tema de candidosis) y la prostatitis crónica.

export const meta = {
  id: 'infecciones-tracto-urinario',
  titulo: 'Infecciones del tracto urinario',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#8a6d1f'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>infecciones del tracto urinario</strong> (ITU) van de la bacteriuria asintomática al choque séptico. Se dividen por el sitio, en <strong>bajas</strong> (cistitis, prostatitis) y <strong>altas</strong> (pielonefritis), y por el terreno, en <strong>no complicadas</strong> y <strong>complicadas</strong>. No complicada es la de la mujer sana, no embarazada y sin anomalías de la vía urinaria; complicada es la que se asocia con una anomalía estructural o funcional del tracto genitourinario, y para la IDSA también cualquier ITU en el varón. <strong>Escherichia coli</strong> causa la mayoría. La elección empírica se decide con dos datos: dónde está la infección (los fármacos que no llegan al parénquima renal no sirven para una pielonefritis) y qué resistencia es probable, que depende de la resistencia local, del antibiótico recibido en los meses previos y de los cultivos anteriores del paciente. El otro error frecuente es tratar la <strong>bacteriuria asintomática</strong>, que en casi todos los grupos no se busca ni se trata.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 1 (no complicada), y 3, p. 7 (complicada: anomalía estructural o funcional, o cualquier ITU en el varón).
export const definicionCite = [1, 3];
export const bibliografia = [
  'Gupta K, Hooton TM, Naber KG, Wullt B, Colgan R, Miller LG, et al. International clinical practice guidelines for the treatment of acute uncomplicated cystitis and pyelonephritis in women: a 2010 update by the Infectious Diseases Society of America and the European Society for Microbiology and Infectious Diseases. Clin Infect Dis. 2011;52(5):e103-e120. doi:10.1093/cid/ciq257',
  'Kang CI, Kim J, Park DW, Kim BN, Ha US, Lee SJ, et al. Clinical practice guidelines for the antibiotic treatment of community-acquired urinary tract infections. Infect Chemother. 2018;50(1):67-100. doi:10.3947/ic.2018.50.1.67',
  'Tamma PD, Heil EL, Justo JA, Mathers AJ, Satlin MJ, Bonomo RA. Infectious Diseases Society of America 2024 guidance on the treatment of antimicrobial-resistant gram-negative infections. Clin Infect Dis. 2024. doi:10.1093/cid/ciae403',
  'Kwok M, McGeorge S, Mayer-Coverdale J, Graves B, Paterson DL, Harris PNA, et al. Guideline of guidelines: management of recurrent urinary tract infections in women. BJU Int. 2022;130 Suppl 3:11-22. doi:10.1111/bju.15756',
  'Ling ML, Ching P, Apisarnthanarak A, Jaggi N, Harrington G, Fong SM. APSIC guide for prevention of catheter associated urinary tract infections (CAUTIs). Antimicrob Resist Infect Control. 2023;12(1):52. doi:10.1186/s13756-023-01254-8',
  'Smaill FM, Vazquez JC. Antibiotics for asymptomatic bacteriuria in pregnancy. Cochrane Database Syst Rev. 2019;2019(11):CD000490. doi:10.1002/14651858.CD000490.pub4'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una cistitis',
      tituloB: 'Lo que hace pensar en una infección alta o complicada',
      compensada: 'Disuria, urgencia y polaquiuria de inicio reciente, sin flujo ni molestia vaginal: con las tres, el valor predictivo positivo para cistitis es de 90 %. Puede haber hematuria e incontinencia. Sin fiebre ni dolor lumbar. En el adulto mayor con deterioro cognitivo los síntomas pueden no referirse o presentarse como dolor abdominal bajo o síntomas sistémicos.',
      descompensada: 'Fiebre, escalofríos, dolor lumbar, náusea y vómito: pielonefritis. En un varón con fiebre, dolor perineal, rectal o genital y una próstata caliente y muy dolorosa al tacto: prostatitis aguda. Retención urinaria, incontinencia por rebosamiento, litiasis o hidronefrosis: pielonefritis obstructiva, que necesita descompresión. Masa en el flanco o crepitación en un diabético séptico: pielonefritis enfisematosa. Fiebre, alteración mental o letargia en un paciente con sonda: ITU asociada a sonda.'
    },
    laboratorio: [
      { prueba: 'Examen general de orina o tira reactiva', utilidad: 'Piuria: 10 o más leucocitos por campo de gran aumento en orina no centrifugada. La mujer con síntomas típicos de cistitis puede tratarse sin laboratorio.' },
      { prueba: 'Urocultivo en la cistitis', utilidad: 'En la mujer sintomática con piuria, 10³ UFC/mL de orina de chorro medio ya tiene significado. Pedirlo si se sospecha pielonefritis, si los síntomas son atípicos, en la embarazada, en el varón y si los síntomas no mejoran en 2 a 4 semanas o recurren.' },
      { prueba: 'Urocultivo en la pielonefritis', utilidad: 'Siempre, con antibiograma y antes del antibiótico. El umbral de 10⁵ UFC/mL es muy específico y poco sensible: con 10⁴ UFC/mL la sensibilidad llega a 90 a 95 %. Un "sin desarrollo" en una mujer con síntomas se interpreta con cautela, porque muchos laboratorios no cuantifican por debajo de 10⁴.' },
      { prueba: 'Hemocultivos', utilidad: 'No son indispensables en la pielonefritis no complicada, pero ayudan. Se toman antes del antibiótico en la pielonefritis obstructiva y en la prostatitis aguda.' },
      { prueba: 'Urocultivo para bacteriuria asintomática', utilidad: '10⁵ UFC/mL de la misma especie en dos muestras de chorro medio en la mujer; en el varón basta una. En la muestra tomada por sonda, 10² UFC/mL puede ser significativo.' },
      { prueba: 'Urocultivo en el paciente sondado', utilidad: 'De chorro medio tras retirar la sonda; si no puede retirarse, cambiarla y tomar la muestra de la nueva, o del puerto de la sonda desinfectado con alcohol de 70 % y seco 30 segundos. Nunca de la bolsa. Criterio: no más de 2 especies, al menos una con más de 10⁵ UFC/mL.' },
      { prueba: 'Antibiograma y BLEE', utilidad: 'La mayoría de los laboratorios no busca la BLEE: la falta de sensibilidad a ceftriaxona (CIM de 2 µg/mL o más) se usa como marcador, con especificidad limitada.' },
      { prueba: 'Antígeno prostático específico', utilidad: 'Se eleva en la prostatitis aguda y baja con el tratamiento antibiótico.' }
    ],
    no_invasivos: [
      { metodo: 'Orina residual posmiccional', interpretacion: 'Se mide cuando se sospecha retención. Un volumen alto sugiere obstrucción significativa de la vía urinaria baja.', cutoff: 'Más de 100 mL' },
      { metodo: 'Tacto rectal en la sospecha de prostatitis', interpretacion: 'Próstata caliente, blanda, tumefacta, tensa y muy dolorosa. El masaje prostático está contraindicado: duele mucho y puede causar bacteriemia.', cutoff: 'Tacto suave, sin masaje' }
    ],
    imagen: [
      { modalidad: 'Tomografía de abdomen', hallazgos: 'No se pide en la pielonefritis no complicada; sí si no hay respuesta al antibiótico a las 72 horas. Es la más útil para diagnosticar la pielonefritis enfisematosa y ver su extensión: separa el gas de la litiasis y del gas intestinal con una exactitud de 100 %.' },
      { modalidad: 'Ecografía renal y vesical', hallazgos: 'Hidronefrosis y obstrucción de la vía urinaria alta; orina residual. En la pielonefritis enfisematosa su lectura varía mucho entre examinadores.' },
      { modalidad: 'Radiografía simple de abdomen (riñón, uréter y vejiga)', hallazgos: 'Litiasis y gas; exactitud de 65 a 69 % para la pielonefritis enfisematosa.' },
      { modalidad: 'Ecografía transrectal o tomografía', hallazgos: 'Absceso prostático, sospechado cuando una prostatitis no mejora con el antibiótico adecuado.' },
      { modalidad: 'Cistoscopia e imagen del tracto superior en la ITU recurrente', hallazgos: 'No de rutina en la mujer sin factores de riesgo; sí con hematuria o con un microorganismo distinto de E. coli que persiste.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Por el sitio: ITU baja (cistitis, prostatitis) y alta (pielonefritis). Por el terreno: no complicada, la de la mujer sana premenopáusica no embarazada y sin anomalías estructurales ni funcionales de la vía urinaria, y complicada, la asociada con una anomalía estructural o funcional del tracto genitourinario; para la guía IDSA de resistencias, también cualquier ITU en el varón adolescente o adulto. Bacteriuria asintomática: bacterias en número significativo sin síntomas ni signos de ITU. ITU recurrente: 2 o más episodios sintomáticos en 6 meses, o 3 o más en 12 meses. ITU asociada a sonda: bacteriuria con síntomas o signos compatibles en un paciente sondado o al que se retiró la sonda en las 48 horas previas.',
    escalas: [
      { nombre: 'Cistitis: antibiótico empírico (calculadora disponible)', componentes: 'Si de verdad es no complicada, sospecha de pielonefritis temprana, resistencia local a TMP-SMX, su uso en los 3 meses previos, BLEE previa, alergias y disponibilidad.', formula: 'Primera línea: nitrofurantoína 100 mg c/12 h 5 días; TMP-SMX 160/800 mg c/12 h 3 días si la resistencia local no pasa de 20 % y no se usó en los 3 meses previos; fosfomicina 3 g en dosis única; pivmecilinam 400 mg c/12 h 3 a 7 días. Si no se puede: fluoroquinolona 3 días o betalactámico 3 a 7 días.', interpretacion: 'Con sospecha de pielonefritis temprana (fiebre referida, más de 5 a 7 días de síntomas, dolor lumbar vago), ni nitrofurantoína, ni fosfomicina, ni pivmecilinam. Varón, embarazo, sonda o anomalía de la vía urinaria: no es una cistitis no complicada.' },
      { nombre: 'Pielonefritis: dónde tratar y con qué (calculadora disponible)', componentes: 'Gravedad, vómito, deshidratación, respuesta al tratamiento, resistencia local a quinolonas y sensibilidad del urocultivo.', formula: 'Ambulatoria con resistencia a quinolonas de 10 % o menos: ciprofloxacino 500 mg c/12 h 7 días (o levofloxacino 750 mg al día 5 días). Si pasa de 10 %: primero una dosis IV de ceftriaxona 1 g o de aminoglucósido. Hospitalizada: fluoroquinolona IV, aminoglucósido con o sin ampicilina, cefalosporina de espectro extendido o carbapenémico según la resistencia local. Sepsis grave o choque: piperacilina-tazobactam o carbapenémico.', interpretacion: 'Urocultivo siempre antes del antibiótico, y ajustar al antibiograma. TMP-SMX 14 días solo si el germen es sensible; betalactámico oral 10 a 14 días. Sin respuesta a las 72 horas: tomografía.' },
      { nombre: 'Bacteriuria asintomática: ¿buscarla y tratarla? (calculadora disponible)', componentes: 'Grupo de paciente, síntomas y procedimiento urológico previsto.', formula: 'Buscar y tratar: embarazo temprano y antes de un procedimiento urológico con sangrado de la mucosa (resección transuretral de próstata). No buscar ni tratar: mujer no embarazada, residente de un asilo, diabética, lesión medular y sonda permanente.', interpretacion: 'Tratarla fuera de esas dos situaciones no reduce las ITU sintomáticas y sí aumenta los efectos adversos y la resistencia.' },
      { nombre: 'Eficacia esperada de los antibióticos en la cistitis', componentes: 'Curación clínica y microbiológica cerca de 5 a 9 días después del tratamiento, en los ensayos posteriores a 1999.', formula: 'Nitrofurantoína 5 a 7 días: clínica 93 %, microbiológica 88 %. TMP-SMX 3 días: 93 % y 94 %. Fosfomicina dosis única: 91 % y 80 %. Pivmecilinam 3 a 7 días: 73 % y 79 %. Fluoroquinolonas 3 días: 90 % y 91 %. Betalactámicos 3 a 5 días: 89 % y 82 %.', interpretacion: 'Las cifras no se comparan directamente entre fármacos, porque los ensayos difieren en diseño y definiciones. Las fluoroquinolonas son muy eficaces, pero se reservan por el daño colateral.' },
      { nombre: 'Gramnegativos resistentes en la orina: fármacos preferidos', componentes: 'Microorganismo, mecanismo de resistencia y sitio: cistitis o pielonefritis e ITU complicada.', formula: 'BLEE, cistitis: nitrofurantoína o TMP-SMX. BLEE, pielonefritis o ITU complicada: TMP-SMX, ciprofloxacino o levofloxacino; carbapenémico si no se pueden. Enterobacterales resistentes a carbapenémicos, pielonefritis: TMP-SMX o quinolona si son sensibles, o ceftazidima-avibactam, meropenem-vaborbactam, imipenem-relebactam o cefiderocol. P. aeruginosa de difícil tratamiento: ceftolozano-tazobactam, ceftazidima-avibactam, imipenem-relebactam o cefiderocol.', interpretacion: 'Fosfomicina solo para la cistitis por E. coli. Ni fosfomicina ni nitrofurantoína para la pielonefritis. La duración no cambia por ser resistente.' },
      { nombre: 'ITU recurrente en la mujer', componentes: 'Número de episodios, urocultivos, exploración pélvica y factores de riesgo para estudio urológico.', formula: 'Recurrente: 2 o más episodios sintomáticos en 6 meses, o 3 o más en 12. Profilaxis antibiótica continua o poscoital (todas las guías); autotratamiento iniciado por la paciente; estrógeno vaginal en la posmenopáusica; metenamina.', interpretacion: 'Cistoscopia e imagen solo con hematuria o con un germen distinto de E. coli que persiste. Arándano, D-manosa y vacuna OM-89 tienen recomendaciones variables entre guías.' },
      { nombre: 'Pielonefritis enfisematosa según la tomografía', componentes: 'Dónde está el gas y cuánto se extiende.', formula: 'Gas limitado a la pelvis renal, sin invasión del parénquima: antibiótico. Gas en el parénquima: drenaje percutáneo o cirugía además del antibiótico. Gas extendido por el riñón sin mejoría tras el drenaje: nefrectomía.', interpretacion: 'En una serie de 48 pacientes murió 6 % con el gas localizado, 21 % con el gas extendido y 50 % con la forma bilateral.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cistitis aguda no complicada',
      color: '#a8862a',
      definicion: 'Infección de la vejiga en una mujer sin anomalías estructurales ni neurológicas de la vía urinaria, sin fiebre, sin dolor lumbar y sin otra sospecha de pielonefritis. La guía IDSA/ESCMID la limita a la mujer premenopáusica no embarazada y sin comorbilidades.',
      epidemiologia: 'Alrededor de 10 % de las mujeres tiene una ITU no complicada cada año y 60 % al menos una en la vida. E. coli uropatógena causa 75 a 95 %; le siguen Proteus mirabilis, Klebsiella pneumoniae y Staphylococcus saprophyticus. En Estados Unidos y Europa, cerca de 15 % de los antibióticos de consulta externa se recetan por una ITU.',
      factores_riesgo: [
        'Resistencia a TMP-SMX: haberlo usado en los 3 a 6 meses previos',
        'Resistencia a TMP-SMX: viaje fuera del país en los 3 a 6 meses previos',
        'Resistencia en general: microorganismo resistente aislado en los últimos 12 meses o antibiótico en los últimos 3 meses'
      ],
      clinica: 'Disuria, urgencia y polaquiuria de inicio reciente; puede haber hematuria e incontinencia. Sin flujo ni molestia vaginal, las tres juntas tienen un valor predictivo positivo de 90 %. En el adulto mayor con deterioro cognitivo los síntomas pueden faltar o presentarse como dolor abdominal bajo o síntomas sistémicos.',
      criterios_dx: 'Síntomas de cistitis con piuria. La mujer con síntomas típicos puede diagnosticarse y tratarse sin laboratorio. Es no complicada solo si no hay fiebre, dolor lumbar ni otra sospecha de pielonefritis.',
      laboratorio: 'Piuria: 10 o más leucocitos por campo de gran aumento en orina no centrifugada, por tira reactiva o microscopía. En la sintomática con piuria, 10³ UFC/mL en el urocultivo ya es significativo. Urocultivo si se sospecha pielonefritis, si los síntomas son atípicos, en la embarazada, en el varón y si no mejora en 2 a 4 semanas o recurre; la guía coreana lo pide en toda cistitis en Corea, por su resistencia local.',
      dx_diferencial: 'El flujo o el dolor vaginal bajan la probabilidad de cistitis. La pielonefritis temprana se sospecha con fiebre referida pero no comprobada, síntomas de más de 5 a 7 días o dolor lumbar vago.',
      tx_farmacologico: 'Primera línea (A-I): nitrofurantoína 100 mg c/12 h 5 días; TMP-SMX 160/800 mg c/12 h 3 días si la resistencia local no pasa de 20 % y no se usó para una ITU en los 3 meses previos; fosfomicina 3 g en dosis única, algo menos eficaz; pivmecilinam 400 mg c/12 h 3 a 7 días, menos eficaz. Fluoroquinolonas 3 días: muy eficaces, pero se reservan como alternativa por el daño colateral (A-III). Betalactámicos (amoxicilina-clavulánico, cefdinir, cefaclor, cefpodoxima) 3 a 7 días cuando no se pueden los anteriores: menos eficaces y con más efectos adversos (B-I). Amoxicilina o ampicilina solas, no como empíricos (A-III). Tres a cinco días bastan: de 5 a 10 erradican algo mejor, pero con más efectos adversos.',
      criterios_tips: 'Con sospecha de pielonefritis temprana, ni nitrofurantoína, ni fosfomicina, ni pivmecilinam. Si el urocultivo muestra que el empírico no era activo pero la paciente mejoró, no hace falta repetir el cultivo, cambiar el antibiótico ni alargar el curso.',
      pronostico: 'Sin tratamiento, 25 a 42 % se cura sola, pero los síntomas duran más y hay un riesgo pequeño de pielonefritis (1 de 38 con placebo en un ensayo): no justifica dejarla sin antibiótico. Rara vez progresa con tratamiento.',
      algoritmo: [
        'Disuria, urgencia y polaquiuria sin flujo vaginal',
        'Descartar fiebre, dolor lumbar, embarazo, varón y sonda',
        'Sin datos de pielonefritis: tratar sin laboratorio',
        'Nitrofurantoína 5 días, TMP-SMX 3 días, fosfomicina o pivmecilinam',
        'Urocultivo si no mejora o recurre'
      ]
    },
    {
      nombre: 'Pielonefritis aguda no complicada',
      color: '#b86a2a',
      definicion: 'Infección del riñón (ITU alta) en una mujer sana premenopáusica sin anomalías estructurales ni funcionales de la vía urinaria. Se manifiesta con disuria, fiebre, escalofríos, dolor lumbar, náusea y vómito.',
      fisiopatologia: 'Casi siempre se produce cuando las bacterias suben por el uréter e invaden el riñón, o cuando se diseminan por la sangre.',
      epidemiologia: 'Incidencia de 27,6 por 10 000 personas en Estados Unidos y de 35,7 en Corea, mayor en verano. Las hospitalizaciones son cinco veces más frecuentes en la mujer que en el varón, aunque solo 7 % de las mujeres con pielonefritis necesitó ingreso en un estudio reciente. E. coli causa 56 a 85 %; también Enterococcus faecalis, K. pneumoniae y P. mirabilis.',
      clinica: 'Fiebre, escalofríos, dolor lumbar, náusea y vómito, con o sin síntomas de cistitis.',
      criterios_dx: 'Síntomas de ITU alta con piuria. Tinción de Gram y urocultivo en toda sospecha. No necesita imagen salvo que sea complicada o que no responda al antibiótico en 72 horas.',
      laboratorio: 'Urocultivo con antibiograma en todas, antes del antibiótico. Con 10⁴ UFC/mL de chorro medio como umbral, la sensibilidad llega a 90 a 95 %: de las pielonefritis con bacteriemia, 80 % tiene más de 10⁵ y 10 a 15 % entre 10⁴ y 10⁵. Hemocultivos útiles, no indispensables.',
      imagen: 'Tomografía de abdomen si no hay respuesta al antibiótico a las 72 horas.',
      tx_farmacologico: 'Ajustar siempre al antibiograma. Ambulatoria, donde la resistencia a quinolonas no pasa de 10 %: ciprofloxacino 500 mg c/12 h 7 días, con o sin una dosis inicial IV de 400 mg (A-I); o ciprofloxacino de liberación prolongada 1000 mg al día 7 días o levofloxacino 750 mg al día 5 días (B-II). Si la resistencia a quinolonas pasa de 10 %: antes, una dosis IV de ceftriaxona 1 g o una dosis de 24 horas de aminoglucósido (B-III). TMP-SMX 160/800 mg c/12 h 14 días si el germen es sensible (A-I), con ceftriaxona IV inicial si aún no se sabe (B-II). Betalactámico oral 10 a 14 días, menos eficaz, con una dosis IV inicial (B-III). Hospitalizada: fluoroquinolona IV, aminoglucósido con o sin ampicilina, cefalosporina o penicilina de espectro extendido con o sin aminoglucósido, o carbapenémico, según la resistencia local (B-III); pasar a vía oral al ceder la fiebre. Ciprofloxacino 7 días no fue inferior a 14 (97 % y 96 % de curación).',
      criterios_uci: 'Sepsis grave o choque séptico con ingreso a la UCI: piperacilina-tazobactam o carbapenémico según la resistencia local; donde abundan las BLEE, carbapenémico temprano hasta tener el antibiograma.',
      criterios_tips: 'Hospitalizar con vómito persistente, deshidratación, sospecha de progresión o de sepsis, o sin mejoría con el tratamiento ambulatorio inicial. Nitrofurantoína y fosfomicina no sirven: no alcanzan concentraciones adecuadas en el parénquima renal.',
      pronostico: 'Sin un tratamiento adecuado puede progresar a absceso, choque séptico y lesión renal aguda.',
      algoritmo: [
        'Fiebre, escalofríos y dolor lumbar con piuria',
        'Urocultivo con antibiograma antes del antibiótico',
        '¿Vómito, deshidratación o sepsis? Hospitalizar',
        'Ciprofloxacino 7 días; si resistencia mayor de 10 %, ceftriaxona IV antes',
        'Ajustar al antibiograma; tomografía si no responde a las 72 horas'
      ]
    },
    {
      nombre: 'Pielonefritis obstructiva',
      color: '#8a4a1f',
      definicion: 'Pielonefritis asociada a una obstrucción de la vía urinaria, una forma de ITU complicada: la que ocurre con una anomalía estructural o funcional del tracto genitourinario.',
      fisiopatologia: 'La orina que no drena favorece la entrada y la persistencia de bacterias; un cuerpo extraño como un cálculo forma una biopelícula y mantiene la bacteriuria. El daño renal es proporcional al tiempo de obstrucción: la capacidad de concentrar la orina se recupera si dura una semana o menos y puede perderse para siempre a las 4 semanas. Las bacterias productoras de ureasa (Proteus, Morganella, Providencia, y también Klebsiella, Pseudomonas, Serratia y Staphylococcus) forman los cálculos de estruvita y coraliformes: 82 % de los coraliformes tiene una de ellas.',
      epidemiologia: 'Las causas más frecuentes son la hiperplasia prostática, la vejiga neurógena y la litiasis: la litiasis en el adulto joven; la hiperplasia y el cáncer de próstata y las masas abdominales en el mayor. En la vejiga neurógena pesan más Enterococcus y Pseudomonas que en otras ITU. En una serie japonesa de pielonefritis obstructiva por litiasis la mortalidad fue de 2,3 %.',
      factores_riesgo: [
        'Litiasis urinaria',
        'Hiperplasia o cáncer de próstata',
        'Vejiga neurógena: lesión medular, enfermedad de Parkinson, neuropatía diabética, infarto cerebral',
        'Masa abdominal o enfermedad pélvica que comprime la vía urinaria'
      ],
      clinica: 'Pielonefritis con datos de obstrucción: retención urinaria en la obstrucción baja; incontinencia por rebosamiento, ITU recurrentes o una enfermedad neurológica obligan a pensar en obstrucción o vejiga neurógena.',
      criterios_dx: 'Pielonefritis con obstrucción demostrada: por imagen en la vía alta, o por una orina residual de más de 100 mL en la baja.',
      laboratorio: 'Urocultivo y hemocultivos antes del antibiótico, y ajustar el tratamiento al cultivo.',
      imagen: 'Radiografía simple (riñón, uréter y vejiga) con o sin urografía, ecografía y tomografía para la obstrucción alta.',
      tx_farmacologico: 'Empírico como en la pielonefritis no complicada; si es grave, como en la ITU grave con sepsis (fuerte). Al inicio: fluoroquinolona, betalactámico con inhibidor de betalactamasa, cefalosporina de amplio espectro, aminoglucósido o carbapenémico. Con sepsis o recurrencia: piperacilina-tazobactam, cefalosporina de tercera o cuarta generación o carbapenémico, y si el riesgo de resistencia es alto, betalactámico de amplio espectro con amikacina (débil). Evitar los nefrotóxicos. Con germen y sensibilidad conocidos, monoterapia (fuerte). Duración: 7 a 14 días si se corrige la obstrucción y no hay otro foco; más de 21 si la respuesta o la desobstrucción son insuficientes.',
      tx_intervencionista: 'Antibiótico y descompresión, las dos (evidencia alta, fuerte), cuanto antes: retrasar el drenaje alarga la estancia. Litiasis con hidronefrosis: nefrostomía percutánea o catéter ureteral, sin diferencias en resultados ni complicaciones. Hiperplasia prostática: sonda vesical; un alfabloqueador al inicio aumenta el éxito al retirarla, y si la sonda pasa de 14 días, considerar la suprapúbica. Primero los métodos mínimamente invasivos; la nefrectomía, como último recurso.',
      criterios_uci: 'Riesgo de muerte: 80 años o más, sepsis grave, alteración de la conciencia y riñón único.',
      pronostico: 'Depende de que se resuelva la obstrucción durante el tratamiento, de la comorbilidad y del daño de la vía urinaria. Si los cálculos no se extraen del todo, se considera un tratamiento antibiótico largo.',
      algoritmo: [
        'Pielonefritis con litiasis, retención o vejiga neurógena',
        'Urocultivo y hemocultivos; ecografía o tomografía',
        'Antibiótico empírico; si hay sepsis, de amplio espectro',
        'Descompresión urgente: nefrostomía, catéter ureteral o sonda',
        '7 a 14 días si se corrige la obstrucción'
      ]
    },
    {
      nombre: 'Pielonefritis enfisematosa',
      color: '#6b2e1f',
      definicion: 'Infección grave del riñón con gas alrededor de la pelvis renal, en el parénquima o alrededor del riñón. Su equivalente en la vejiga es la cistitis enfisematosa, con gas en la pared vesical.',
      epidemiologia: 'Más frecuente en los diabéticos. Los gérmenes más comunes son E. coli y K. pneumoniae; en los diabéticos con pielonefritis o pielonefritis enfisematosa, K. pneumoniae es más frecuente que E. coli. En una serie de 28 casos tratados con antibiótico y drenaje, 60 % eran diabéticos.',
      factores_riesgo: [
        'Diabetes mellitus'
      ],
      clinica: 'Sepsis grave, a veces con una masa en el flanco o crepitación al palpar. La cistitis enfisematosa puede dar hematuria o neumaturia visibles.',
      criterios_dx: 'Gas en la pelvis renal, en el parénquima o alrededor del riñón en la imagen. La sospecha obliga a una tomografía, que hace el diagnóstico y mide la extensión.',
      laboratorio: 'Urocultivo y hemocultivos antes del antibiótico, como en toda pielonefritis complicada; elegir el empírico según la resistencia del hospital a E. coli y K. pneumoniae.',
      imagen: 'Tomografía: separa el gas de la litiasis y del gas intestinal con 100 % de exactitud. La radiografía simple acierta en 65 a 69 % y la ecografía varía mucho entre examinadores.',
      tx_farmacologico: 'Empírico como en la pielonefritis no complicada; si el cuadro es grave, como en la ITU grave con sepsis (fuerte). Evitar los antibióticos nefrotóxicos.',
      tx_intervencionista: 'Gas solo en la pelvis renal, sin invasión del parénquima: antibiótico. Parénquima invadido: drenaje percutáneo o cirugía además del antibiótico. Gas extendido por el riñón sin mejoría tras el drenaje percutáneo: nefrectomía.',
      criterios_uci: 'Se presenta como sepsis grave: tratarla como ITU grave con sepsis desde el inicio.',
      pronostico: 'En una serie de 48 pacientes murió 6 % con el gas localizado y antibiótico solo, 21 % con el gas extendido y 50 % con la forma bilateral; sobrevivió 88 % de los drenados por empeoramiento, y murieron todos los que no se operaron. En otra de 28 tratados con antibiótico y drenaje percutáneo murió uno.',
      algoritmo: [
        'Diabético séptico con dolor lumbar, masa o crepitación',
        'Tomografía: dónde está el gas',
        'Antibiótico de ITU grave con sepsis, sin nefrotóxicos',
        'Gas en el parénquima: drenaje percutáneo o cirugía',
        'Sin mejoría tras el drenaje: nefrectomía'
      ]
    },
    {
      nombre: 'Prostatitis bacteriana aguda',
      color: '#3a5a7a',
      definicion: 'Infección bacteriana aguda de la próstata, categoría I de los Institutos Nacionales de Salud de Estados Unidos. Es una enfermedad sistémica grave. Como toda ITU en el varón, es una ITU complicada.',
      epidemiologia: 'Cerca de 10 % de los varones tiene síntomas de prostatitis y 50 % los tendrá alguna vez, pero solo 7 % es bacteriana. E. coli causa la mayoría; P. aeruginosa y los enterococos son frecuentes en la asociada a la atención sanitaria. El absceso prostático aparece en 2 a 18 %, sobre todo tras una manipulación urogenital.',
      factores_riesgo: [
        'Manipulación urinaria, como el sondaje',
        'Hiperplasia prostática benigna'
      ],
      clinica: 'Síntomas de ITU (disuria, polaquiuria, urgencia), de prostatitis (dolor perineal, genital y rectal) y de bacteriemia (fiebre, escalofríos, artralgias y mialgias).',
      criterios_dx: 'Tacto rectal con una próstata caliente, blanda, tumefacta, tensa y muy dolorosa, y germen identificado en la orina de chorro medio. El masaje prostático está contraindicado.',
      laboratorio: 'Urocultivo de chorro medio y hemocultivos antes del antibiótico. El antígeno prostático específico sube y baja con el tratamiento antibiótico.',
      imagen: 'Ecografía transrectal o tomografía para buscar un absceso, sobre todo si no mejora con el antibiótico adecuado.',
      tx_medico: 'Hidratación suficiente, reposo y un antiinflamatorio no esteroideo si hace falta. Alfabloqueador si queda orina residual o hay síntomas urinarios (fuerte).',
      tx_farmacologico: 'Hospitalizar y empezar el antibiótico IV de inmediato, tras tomar los cultivos (fuerte). Empírico: cefalosporina de tercera generación, betalactámico de amplio espectro con inhibidor de betalactamasa o carbapenémico (fuerte; la guía coreana lo prefiere a la quinolona por la resistencia local); ajustarlo al antibiograma. Con sepsis o recurrencia, combinación de betalactámico con aminoglucósido, de preferencia amikacina (débil). Al mejorar, pasar a la vía oral y completar 2 a 4 semanas. Por E. coli BLEE, la fosfomicina es una alternativa cuando no se toleran o no son activos los preferidos (carbapenémico, TMP-SMX o quinolona).',
      tx_intervencionista: 'Obstrucción aguda o residuo creciente: sonda suprapúbica, que no atraviesa la próstata (fuerte); la sonda uretral sin obstrucción puede aumentar el riesgo de prostatitis crónica (débil). Absceso que no responde al antibiótico: aspiración o drenaje guiados por ecografía transrectal, drenaje perineal o resección transuretral del absceso.',
      pronostico: 'Complicaciones: obstrucción urinaria aguda, epididimitis, absceso prostático, sepsis y prostatitis bacteriana crónica; el tratamiento adecuado evita la sepsis y la cronicidad.',
      algoritmo: [
        'Varón con fiebre, disuria y dolor perineal',
        'Tacto rectal suave, sin masaje',
        'Urocultivo y hemocultivos; hospitalizar',
        'Cefalosporina de tercera generación, betalactámico con inhibidor o carbapenémico IV',
        'Vía oral al mejorar, 2 a 4 semanas; buscar absceso si no mejora'
      ]
    },
    {
      nombre: 'ITU por gramnegativos resistentes',
      color: '#7a2e4a',
      definicion: 'ITU por Enterobacterales productoras de betalactamasa de espectro extendido (BLEE) o de AmpC, por Enterobacterales resistentes a carbapenémicos o por Pseudomonas aeruginosa de difícil tratamiento. Como la mayoría de los laboratorios no busca la BLEE, la falta de sensibilidad a ceftriaxona (CIM de 2 µg/mL o más) se usa como marcador.',
      epidemiologia: 'En Corea, alrededor de 24,6 % de los E. coli que causan ITU comunitaria produce BLEE. Las especies con riesgo moderado de AmpC inducible clínicamente importante son Enterobacter cloacae, Klebsiella aerogenes y Citrobacter freundii.',
      factores_riesgo: [
        'Microorganismo resistente aislado en los últimos 12 meses',
        'Antibiótico en los últimos 3 meses',
        'Resistencia alta en el antibiograma local'
      ],
      clinica: 'La misma de la cistitis, la pielonefritis o la ITU complicada: la resistencia no cambia la clínica. La sospecha nace de los antecedentes y la confirma el antibiograma.',
      criterios_dx: 'Urocultivo con antibiograma que muestra el fenotipo resistente; para la BLEE, el aislamiento no sensible a ceftriaxona.',
      laboratorio: 'Urocultivo con antibiograma. Fosfomicina: solo hay puntos de corte para E. coli, y la mayoría de los laboratorios no la prueba; K. pneumoniae y otros gramnegativos suelen llevar genes fosA que la inactivan.',
      tx_farmacologico: 'BLEE, cistitis: nitrofurantoína o TMP-SMX. Ciprofloxacino, levofloxacino y carbapenémicos funcionan, pero se desaconsejan si los dos primeros son activos; aminoglucósido en dosis única y fosfomicina (solo E. coli) son alternativas. La fosfomicina en dosis única fracasó más que 5 días de nitrofurantoína (50 % frente a 22 % al día 14 en E. coli). Ni amoxicilina-clavulánico ni doxiciclina. BLEE, pielonefritis o ITU complicada: TMP-SMX, ciprofloxacino o levofloxacino si son sensibles; carbapenémico (ertapenem, meropenem, imipenem) si no se pueden o si el paciente está grave, y pasar a la vía oral cuando la sensibilidad lo permita; aminoglucósido como alternativa, por la nefrotoxicidad. Ni fosfomicina ni nitrofurantoína, que no alcanzan el parénquima renal. AmpC: ceftriaxona razonable en la cistitis si es sensible, no en la infección invasiva. Resistentes a carbapenémicos en la pielonefritis: TMP-SMX o quinolona si son sensibles, o ceftazidima-avibactam, meropenem-vaborbactam, imipenem-relebactam o cefiderocol. P. aeruginosa de difícil tratamiento: ceftolozano-tazobactam, ceftazidima-avibactam, imipenem-relebactam o cefiderocol; tobramicina o amikacina como alternativa.',
      criterios_tips: 'Si se empezó piperacilina-tazobactam por una cistitis BLEE y la paciente mejoró, no hace falta cambiarla; en la pielonefritis o la ITU complicada se prefieren TMP-SMX, quinolona o carbapenémico. Dosis en la cistitis: nitrofurantoína 100 mg c/12 h, TMP-SMX 160 mg de trimetoprima c/12 h, fosfomicina 3 g en dosis única, gentamicina o tobramicina 5 mg/kg en dosis única.',
      criterios_trasplante: 'La duración no cambia por ser resistente. Si el antibiograma muestra que el empírico no era activo: en la cistitis que mejoró, seguir igual; en cualquier otra infección, cambiar a un fármaco activo y contar el curso completo desde ese día. Pasar a la vía oral con sensibilidad demostrada a un oral adecuado, estabilidad hemodinámica, control del foco y sin problemas de absorción.',
      algoritmo: [
        'Antecedente de germen resistente o antibiótico reciente',
        'Urocultivo con antibiograma',
        'Cistitis BLEE: nitrofurantoína o TMP-SMX',
        'Pielonefritis BLEE: TMP-SMX o quinolona; si no, carbapenémico',
        'Misma duración que para un germen sensible'
      ]
    },
    {
      nombre: 'Bacteriuria asintomática',
      color: '#5a6b2e',
      definicion: 'Bacterias en número significativo en la orina sin síntomas ni signos de ITU: 10⁵ UFC/mL de la misma especie en dos muestras de chorro medio en la mujer, una sola en el varón, y 10² UFC/mL en la muestra tomada por sonda.',
      epidemiologia: 'Aumenta con la edad en la mujer: 20 % de las de 80 años o más la tiene; es rara en el varón menor de 70. En el embarazo aparece en 2 a 15 %, y sin tratamiento hasta 30 % de esas mujeres desarrolla una pielonefritis. E. coli es la causa más frecuente en la mujer de la comunidad; en la UCI se aíslan enterococos resistentes, K. pneumoniae, P. aeruginosa y Candida.',
      criterios_dx: 'El recuento significativo sin síntomas ni signos de ITU, con el umbral del sexo y del tipo de muestra.',
      laboratorio: 'Urocultivo cuantitativo, solo donde el resultado cambia la conducta: el embarazo temprano y antes de un procedimiento urológico con sangrado de la mucosa. En el paciente sondado no se busca de rutina.',
      tx_farmacologico: 'No buscarla ni tratarla en la mujer no embarazada (evidencia alta, fuerte), la residente de un asilo (alta, fuerte), la diabética (alta, fuerte), la lesión medular (baja, fuerte) ni el paciente con sonda permanente (baja, fuerte). Buscarla y tratarla en el embarazo temprano (baja, fuerte): el antibiótico redujo la pielonefritis (RR 0,24), el parto pretérmino (RR 0,34) y el bajo peso al nacer (RR 0,64), con certeza baja. Buscarla y tratarla antes de una resección transuretral de próstata u otro procedimiento urológico con sangrado de la mucosa (alta, fuerte): empezar la noche previa o justo antes y terminar al acabar el procedimiento.',
      criterios_tips: 'Tratarla sin indicación hace daño: en 673 mujeres jóvenes, la recurrencia de bacteriuria a los 6 meses fue de 29,7 % con tratamiento frente a 7,6 % sin él, y los gérmenes aislados después fueron más resistentes. En las diabéticas, el tratamiento quintuplicó los días de antibiótico y aumentó los efectos adversos sin evitar ITU.',
      pronostico: 'No aumenta la insuficiencia renal, la hipertensión ni la mortalidad, y no empeora el pronóstico a largo plazo.',
      algoritmo: [
        'Urocultivo positivo sin síntomas ni signos de ITU',
        '¿Embarazo o procedimiento urológico con sangrado de la mucosa?',
        'Sí: tratar, con el antibiograma del urocultivo',
        'No: no tratar, aunque sea anciana, diabética o tenga sonda',
        'No pedir urocultivos de control sin síntomas'
      ]
    },
    {
      nombre: 'ITU asociada a sonda urinaria',
      color: '#2e5a6b',
      definicion: 'Bacteriuria con síntomas o signos compatibles con ITU en un paciente con sonda urinaria o al que se le retiró en las 48 horas previas.',
      epidemiologia: '75 % de las ITU adquiridas en el hospital se asocian a una sonda, y más de 25 % de los hospitalizados lleva una en algún momento. Es la infección asociada a la atención sanitaria más frecuente en Estados Unidos y la segunda en el Sudeste Asiático; 4,1 por 1000 días de sonda en los países de ingresos altos y 8,8 en los de ingresos bajos.',
      factores_riesgo: [
        'Sondaje y su duración',
        'Sonda colocada fuera del quirófano',
        'Sexo femenino y edad avanzada',
        'Enfermedad de base',
        'Colonización de la bolsa, de la sonda y del segmento periuretral'
      ],
      clinica: 'Fiebre nueva o que empeora, escalofríos, alteración mental, malestar o letargia; dolor lumbar, puñopercusión positiva, hematuria aguda o molestia pélvica. Si ya se retiró la sonda: disuria, urgencia, polaquiuria o dolor suprapúbico.',
      criterios_dx: 'Bacteriuria con síntomas o signos compatibles. Urocultivo con no más de 2 especies, al menos una con más de 10⁵ UFC/mL.',
      laboratorio: 'Muestra con técnica aséptica: de chorro medio tras retirar la sonda; si no puede retirarse, cambiarla y tomar la orina de la nueva, o del puerto desinfectado con alcohol de 70 % y seco 30 segundos. Nunca de la bolsa.',
      tx_medico: 'Lo primero es la sonda: retirar la que ya no hace falta. Los programas de prevención buscan menos sondas innecesarias y menos días de sonda, con paquetes de inserción y de mantenimiento, sistema cerrado y registro diario de la necesidad de la sonda.',
      tx_farmacologico: 'Es una ITU complicada: los mismos fármacos y la misma duración que en la pielonefritis. Si se retiró la sonda y no queda estasis ni material en la vía urinaria, basta con los fármacos y la duración de una cistitis, contando el día 1 desde la retirada. El empírico se elige con los gérmenes y antibiogramas del paciente en los últimos 12 meses, los antibióticos de los últimos 3 meses y el antibiograma local, y se ajusta al cultivo.',
      criterios_tips: 'No buscar ni tratar la bacteriuria asintomática en el paciente sondado: no reduce las ITU sintomáticas.',
      algoritmo: [
        'Fiebre o alteración mental en un paciente sondado',
        'Retirar o cambiar la sonda y tomar el urocultivo de la nueva',
        'Más de 10⁵ UFC/mL con 2 especies o menos',
        'Tratar como ITU complicada y ajustar al cultivo',
        'Sin sonda ni estasis: duración de cistitis'
      ]
    },
    {
      nombre: 'ITU recurrente en la mujer',
      color: '#6b3a6b',
      definicion: 'Dos o más episodios sintomáticos de ITU en 6 meses, o tres o más en 12 meses, con la misma definición en todas las guías. Las guías se limitan a la mujer sana no embarazada con cistitis no complicada; ninguna trata la ITU complicada recurrente.',
      epidemiologia: 'Las ITU no complicadas recurren en alrededor de 5 % de las mujeres, y 44 % de las que recurren lo hace en el primer año.',
      clinica: 'Episodios de cistitis repetidos. La exploración pélvica busca atrofia vaginal o prolapso.',
      criterios_dx: 'El número de episodios sintomáticos en el tiempo de la definición, confirmados con urocultivo, que casi todas las guías piden.',
      laboratorio: 'Urocultivo para confirmar los episodios y guiar el antibiótico.',
      imagen: 'Ni cistoscopia ni imagen del tracto superior de rutina en la mujer sin factores de riesgo; sí con hematuria o con un germen distinto de E. coli que persiste.',
      tx_farmacologico: 'Episodio agudo: cursos cortos, de menos de 7 días. Profilaxis antibiótica continua o poscoital, apoyada por todas las guías. Autotratamiento iniciado por la propia paciente ante los síntomas: recomendación moderada a fuerte en varias guías. Estrógeno vaginal en la posmenopáusica (fuerte en la guía europea): en la revisión Cochrane, RR de recurrencia de 0,25 con la crema y de 0,64 con el anillo. Metenamina: en el ensayo ALTAR no fue inferior a la profilaxis antibiótica diaria.',
      tx_medico: 'Aumentar la ingesta de líquidos redujo las recurrencias (RR 0,46). Arándano y D-manosa: recomendaciones variables, y la revisión Cochrane de 2012 no encontró un beneficio significativo del arándano. Vacuna oral OM-89: reducción media de 39 %, con recomendación variable.',
      algoritmo: [
        'Dos episodios en 6 meses o tres en 12',
        'Urocultivo y exploración pélvica',
        'Cistoscopia o imagen solo con hematuria o germen no E. coli persistente',
        'Líquidos, estrógeno vaginal en la posmenopáusica, metenamina',
        'Profilaxis continua o poscoital, o autotratamiento'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La cistitis y casi todas las pielonefritis no complicadas se tratan en casa. Se hospitalizan la pielonefritis con vómito persistente, deshidratación, sospecha de sepsis o sin respuesta al tratamiento ambulatorio, la prostatitis aguda y la pielonefritis obstructiva o enfisematosa.',
    parametros: [
      'Fiebre y respuesta clínica a las 48 a 72 horas',
      'Urocultivo y hemocultivos: ajustar y reducir el espectro con el antibiograma',
      'Orina residual y diuresis cuando hay obstrucción',
      'Función renal con aminoglucósidos y en la obstrucción',
      'Necesidad diaria de la sonda urinaria'
    ],
    criterios_uci_general: 'Sepsis grave o choque séptico: piperacilina-tazobactam o carbapenémico según la resistencia local. Pielonefritis enfisematosa o pielonefritis obstructiva con sepsis, que además necesitan drenaje urgente.',
    criterios_tips_general: 'En la embarazada se busca y se trata la bacteriuria asintomática. En el varón, toda ITU es complicada. Con un germen resistente previo o antibiótico reciente, el empírico se elige mirando esos cultivos.',
    criterios_trasplante_general: 'Pielonefritis sin respuesta a las 72 horas: tomografía para buscar obstrucción o absceso. Prostatitis que no mejora: buscar un absceso. Empírico inactivo según el antibiograma: cambiarlo, salvo en la cistitis que ya mejoró.',
    prevencion: 'No pedir urocultivos ni tratar la bacteriuria asintomática fuera del embarazo y de los procedimientos urológicos con sangrado de la mucosa. Sondas solo cuando hacen falta, retiradas cuanto antes, colocadas por personal entrenado con técnica aséptica y con sistema cerrado: un programa de prevención con vigilancia y paquetes de inserción y de mantenimiento. En la ITU recurrente, líquidos, estrógeno vaginal en la posmenopáusica, metenamina o profilaxis antibiótica.'
  }
};

export const compCites = {
  'Cistitis aguda no complicada': {
    definicion: [1, 2], epidemiologia: [1, 2], clinica: [2], criterios_dx: [1, 2], laboratorio: [2], dx_diferencial: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [1, 3], pronostico: [1, 2]
  },
  'Pielonefritis aguda no complicada': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [1, 2], imagen: [2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [1, 2, 3], pronostico: [2]
  },
  'Pielonefritis obstructiva': {
    definicion: [2, 3], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_uci: [2], pronostico: [2]
  },
  'Pielonefritis enfisematosa': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_uci: [2], pronostico: [2]
  },
  'Prostatitis bacteriana aguda': {
    definicion: [2, 3], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [2, 3], tx_intervencionista: [2], pronostico: [2]
  },
  'ITU por gramnegativos resistentes': {
    definicion: [3], epidemiologia: [2, 3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3]
  },
  'Bacteriuria asintomática': {
    definicion: [2], epidemiologia: [2, 6], criterios_dx: [2], laboratorio: [2, 5], tx_farmacologico: [2, 6], criterios_tips: [2], pronostico: [2]
  },
  'ITU asociada a sonda urinaria': {
    definicion: [5], epidemiologia: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [3], criterios_tips: [2, 5]
  },
  'ITU recurrente en la mujer': {
    definicion: [4], epidemiologia: [2], clinica: [4], criterios_dx: [4], laboratorio: [4], imagen: [4], tx_farmacologico: [4], tx_medico: [4]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Disuria, urgencia y polaquiuria sin flujo vaginal ni fiebre', p: 'Cistitis no complicada', desc: 'Tratar sin laboratorio: nitrofurantoína 5 días, TMP-SMX 3 días, fosfomicina o pivmecilinam.' },
  { s: 'Fiebre referida, 7 días de síntomas y dolor lumbar vago en una "cistitis"', p: 'Pielonefritis temprana', desc: 'Evitar nitrofurantoína, fosfomicina y pivmecilinam; urocultivo.' },
  { s: 'Fiebre, escalofríos y dolor lumbar con piuria', p: 'Pielonefritis', desc: 'Urocultivo antes del antibiótico; ciprofloxacino 7 días si la resistencia lo permite.' },
  { s: 'Pielonefritis que sigue febril a las 72 horas', p: 'Obstrucción o absceso', desc: 'Tomografía de abdomen.' },
  { s: 'Pielonefritis con litiasis e hidronefrosis', p: 'Pielonefritis obstructiva', desc: 'Antibiótico y descompresión urgente: nefrostomía o catéter ureteral.' },
  { s: 'Diabético séptico con crepitación en el flanco', p: 'Pielonefritis enfisematosa', desc: 'Tomografía y drenaje si el gas invade el parénquima.' },
  { s: 'Varón febril con próstata caliente y muy dolorosa al tacto', p: 'Prostatitis bacteriana aguda', desc: 'Sin masaje prostático; cultivos, hospitalización y antibiótico IV.' },
  { s: 'E. coli no sensible a ceftriaxona en el urocultivo', p: 'BLEE probable', desc: 'Cistitis: nitrofurantoína o TMP-SMX. Pielonefritis: TMP-SMX o quinolona; si no, carbapenémico.' },
  { s: 'Urocultivo positivo en una anciana sin síntomas', p: 'Bacteriuria asintomática', desc: 'No tratar.' },
  { s: 'Urocultivo positivo sin síntomas en la primera consulta prenatal', p: 'Bacteriuria del embarazo', desc: 'Tratar: reduce la pielonefritis.' },
  { s: 'Fiebre y confusión en un paciente con sonda', p: 'ITU asociada a sonda', desc: 'Cambiar la sonda y cultivar la orina de la nueva, nunca de la bolsa.' },
  { s: 'Tres cistitis en un año en una posmenopáusica', p: 'ITU recurrente', desc: 'Exploración pélvica; estrógeno vaginal, metenamina o profilaxis.' }
];

export const escalaRefs = {
  'Cistitis: antibiótico empírico (calculadora disponible)': [1, 3],
  'Pielonefritis: dónde tratar y con qué (calculadora disponible)': [1, 2],
  'Bacteriuria asintomática: ¿buscarla y tratarla? (calculadora disponible)': [2, 6],
  'Eficacia esperada de los antibióticos en la cistitis': [1],
  'Gramnegativos resistentes en la orina: fármacos preferidos': [3],
  'ITU recurrente en la mujer': [4],
  'Pielonefritis enfisematosa según la tomografía': [2]
};

export const escalaCalc = {
  'Cistitis: antibiótico empírico (calculadora disponible)': 'cistitisEmpirica',
  'Pielonefritis: dónde tratar y con qué (calculadora disponible)': 'pielonefritisItu',
  'Bacteriuria asintomática: ¿buscarla y tratarla? (calculadora disponible)': 'bacteriuriaAsintomatica'
};

export const compGroups = [
  { title: 'ITU no complicada', items: ['Cistitis aguda no complicada', 'Pielonefritis aguda no complicada'] },
  { title: 'ITU complicada', items: ['Pielonefritis obstructiva', 'Pielonefritis enfisematosa', 'Prostatitis bacteriana aguda', 'ITU por gramnegativos resistentes'] },
  { title: 'Bacteriuria, sonda y recurrencias', items: ['Bacteriuria asintomática', 'ITU asociada a sonda urinaria', 'ITU recurrente en la mujer'] }
];

export const complicacionesIntro = 'Nueve fichas en tres grupos. ITU no complicada: la cistitis y la pielonefritis de la mujer sana. ITU complicada: la pielonefritis obstructiva, la enfisematosa, la prostatitis aguda y la infección por gramnegativos resistentes. Bacteriuria, sonda y recurrencias: la bacteriuria asintomática, la ITU asociada a sonda y la ITU recurrente en la mujer.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La cistitis de la mujer sana se diagnostica con la clínica y se trata sin laboratorio. Todo lo demás lleva urocultivo con antibiograma antes del antibiótico: la pielonefritis, la sospecha de pielonefritis temprana, la embarazada, el varón, la ITU que no mejora o recurre y la del paciente sondado. La imagen se reserva para la ITU complicada y para la pielonefritis que no responde en 72 horas. Y un urocultivo positivo sin síntomas casi nunca se trata.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ITU', color: '#8a6d1f', target: 'definicion' },
  branches: [
    { title: 'No complicada', sub: 'Mujer sana no embarazada', color: '#a8862a', target: 'complicaciones', leaves: [
      { title: 'Cistitis', sub: 'Sin laboratorio, curso corto', color: '#a8862a', target: 'complicaciones' },
      { title: 'Pielonefritis', sub: 'Urocultivo y 5 a 14 días', color: '#b86a2a', target: 'complicaciones' }
    ] },
    { title: 'Complicada', sub: 'Anomalía de la vía urinaria o varón', color: '#8a4a1f', target: 'complicaciones', leaves: [
      { title: 'Obstructiva', sub: 'Antibiótico y descompresión', color: '#8a4a1f', target: 'complicaciones' },
      { title: 'Prostatitis aguda', sub: 'IV y luego 2 a 4 semanas', color: '#3a5a7a', target: 'complicaciones' }
    ] },
    { title: 'Resistencia', sub: 'BLEE y otros gramnegativos', color: '#7a2e4a', target: 'clasificacion', leaves: [
      { title: 'Cistitis BLEE', sub: 'Nitrofurantoína o TMP-SMX', color: '#7a2e4a', target: 'complicaciones' },
      { title: 'Pielonefritis BLEE', sub: 'TMP-SMX, quinolona o carbapenémico', color: '#7a2e4a', target: 'complicaciones' }
    ] },
    { title: 'No tratar', sub: 'Bacteriuria asintomática', color: '#5a6b2e', target: 'seguimiento', leaves: [
      { title: 'Sí tratar', sub: 'Embarazo y cirugía urológica', color: '#5a6b2e', target: 'complicaciones' },
      { title: 'Sonda', sub: 'Retirarla cuanto antes', color: '#2e5a6b', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3, 5], no_invasivos: [2], imagen: [2, 4] };
export const clasificacionCite = [2, 3, 4, 5];
export const seguimientoCite = [2, 3, 4, 5];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
