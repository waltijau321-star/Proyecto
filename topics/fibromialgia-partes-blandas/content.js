// topics/fibromialgia-partes-blandas/content.js - Fibromialgia, bursitis y tendinitis (módulo 117, Reumatología,
// "Reumatismos de partes blandas y síndromes regionales"); cubre los ítems del temario "Fibromialgia" y
// "Bursitis y tendinitis".
//
// Fuentes, leídas antes de escribir:
//   [1] Macfarlane 2017, recomendaciones EULAR revisadas para la fibromialgia (Ann Rheum Dis 2017;76:318-28), en el
//       repo, leídas enteras: evaluación de cada tratamiento, tablas 1 a 3 y principios generales.
//   [2] Wolfe 2019, fibromialgia primaria y secundaria (J Rheumatol 2019;46:204-12), leído entero en PubMed Central
//       (PMC12320112): texto de los criterios de 2016, composición del WPI, la SSS y la escala PSD.
//   [3] Wolfe y Rasker 2021, evolución de la fibromialgia y sus criterios (Cureus 2021;13:e20010), leído entero en
//       PubMed Central (PMC8716007): por qué se abandonaron los puntos dolorosos, diagnóstico en atención primaria.
//   [4] Fitzcharles 2012, validación del cuestionario de criterios de 2010 (BMC Musculoskelet Disord 2012;13:179),
//       leído entero en PubMed Central (PMC3489797): las 19 áreas del WPI y las preguntas de la SSS.
//   [5] Pianka 2021, síndrome doloroso del trocánter mayor (SAGE Open Med 2021;9), leído entero en PubMed Central
//       (PMC8182177).
//   [6] Challoumas 2020, avances en tendinopatía (Fac Rev 2020;9:16), leído entero en PubMed Central (PMC7886058).
//   [7] Beyde 2022, bursitis olecraniana séptica sin aspiración (Acad Emerg Med 2022;29:6-14), leído entero en
//       PubMed Central (PMC8766900). Es un estudio retrospectivo de un solo centro, y el tema lo dice.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "the only 'strong for' therapy-based recommendation in the guidelines was exercise"; "Pharmacological
//     therapies (all 'weak for') should be considered for those with severe pain (duloxetine, pregabalin,
//     tramadol) or sleep disturbance (amitriptyline, cyclobenzaprine, pregabalin)"; "'strong against' evaluation
//     to growth hormone, sodium oxybate, strong opioids and corticosteroids".
//   - [2] "(1) WPI >= 7 and SSS score >= 5, or WPI 4-6 and SSS score >= 9; (2) generalized pain, defined as pain in
//     at least 4 of 5 regions ... (jaw, chest, and abdominal pain are not included in generalized pain
//     definition; (3) symptoms have been generally present for at least 3 months; and (4) a diagnosis of FM is
//     valid irrespective of other diagnoses."
//   - [3] "no valid scientific data have emerged to support such tools for clinical diagnosis" (laboratorio y
//     neurofisiología).
//   - [6] "loading therapy (with or without adjuncts) is recommended for at least 12 months before surgery is
//     considered".
//   - [7] "physical examination is not reliable for establishing the diagnosis of septic versus nonseptic bursitis".
// Lo que NO se escribe por falta de fuente: las cinco regiones del dolor generalizado una por una (la calculadora
// pregunta si hay dolor en 4 de 5 regiones), la epicondilitis, el hombro doloroso y la tenosinovitis de De Quervain
// como fichas propias, la bursitis prepatelar, las dosis y la duración del antibiótico de la bursitis séptica, la
// fisiopatología de la fibromialgia más allá de lo que dicen [1] y [3].

export const meta = {
  id: 'fibromialgia-partes-blandas',
  titulo: 'Fibromialgia, bursitis y tendinitis',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#6b5a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>fibromialgia</strong> es dolor musculoesquelético generalizado y crónico acompañado de fatiga, sueño no reparador, dificultades cognitivas y otros síntomas. La EULAR la describe como una condición compleja y heterogénea con un procesamiento anormal del dolor. Afecta a cerca del 2% de la población; no tiene prueba de laboratorio ni de imagen, se reconoce con criterios basados en síntomas y puede coexistir con cualquier otra enfermedad. Su tratamiento empieza por la educación y el ejercicio.</p>
<p style="margin:0 0 14px;">Los <strong>reumatismos de partes blandas</strong> son el dolor que nace de tendones y bolsas serosas, no de la articulación. Aquí se tratan tres: la <strong>tendinopatía</strong> en general, el <strong>síndrome doloroso del trocánter mayor</strong> (lo que antes se llamaba bursitis trocantérea) y la <strong>bursitis olecraniana séptica</strong>, que es la que obliga a decidir sobre antibióticos.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 y 8 (2% de la población, condición compleja y heterogénea, procesamiento anormal del dolor).
export const definicionCite = [1];
export const bibliografia = [
  'Macfarlane GJ, Kronisch C, Dean LE, Atzeni F, Häuser W, Fluß E, et al. EULAR revised recommendations for the management of fibromyalgia. Ann Rheum Dis. 2017;76(2):318-28. doi:10.1136/annrheumdis-2016-209724',
  'Wolfe F, Walitt B, Rasker JJ, Häuser W. Primary and Secondary Fibromyalgia Are The Same: The Universality of Polysymptomatic Distress. J Rheumatol. 2019;46(2):204-12. doi:10.3899/jrheum.180083',
  'Wolfe F, Rasker JJ. The Evolution of Fibromyalgia, Its Concepts, and Criteria. Cureus. 2021;13(11):e20010. doi:10.7759/cureus.20010',
  'Fitzcharles MA, Ste-Marie PA, Panopalis P, Ménard H, Shir Y, Wolfe F. The 2010 American college of rheumatology fibromyalgia survey diagnostic criteria and symptom severity scale is a valid and reliable tool in a French speaking fibromyalgia cohort. BMC Musculoskelet Disord. 2012;13:179. doi:10.1186/1471-2474-13-179',
  'Pianka MA, Serino J, DeFroda SF, Bodendorfer BM. Greater trochanteric pain syndrome: Evaluation and management of a wide spectrum of pathology. SAGE Open Med. 2021;9:20503121211022582. doi:10.1177/20503121211022582',
  'Challoumas D, Biddle M, Millar NL. Recent advances in tendinopathy. Fac Rev. 2020;9:16. doi:10.12703/b/9-16',
  'Beyde A, Thomas AL, Colbenson KM, Sandefur BJ, Kisirwan I, Mullan AF, et al. Efficacy of empiric antibiotic management of septic olecranon bursitis without bursal aspiration in emergency department patients. Acad Emerg Med. 2022;29(1):6-14. doi:10.1111/acem.14406'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en fibromialgia',
      tituloB: 'Lo que hace pensar en partes blandas',
      compensada: 'Dolor en muchas zonas del cuerpo durante 3 meses o más, con fatiga, despertar cansado y problemas para pensar o recordar, y se pregunta por cefalea, dolor abdominal bajo y depresión. El dolor domina, pero los demás síntomas pesan mucho en la calidad de vida. El diagnóstico suele tardar más de 2 años y pasar por varias consultas.',
      descompensada: 'Dolor localizado que nace de un tendón o una bolsa: en la tendinopatía, dolor con la actividad que a menudo empeora al día siguiente y rigidez matutina; en el trocánter, dolor lateral de cadera al acostarse sobre ese lado, subir escaleras o cruzar la pierna; en el codo, una bolsa tumefacta detrás del olécranon, con o sin enrojecimiento.'
    },
    laboratorio: [
      { prueba: 'Laboratorio en la fibromialgia', utilidad: 'No hay prueba de laboratorio ni neurofisiológica validada para diagnosticarla: los criterios se basan en síntomas referidos por el paciente. El laboratorio sirve para buscar otras enfermedades, que no excluyen la fibromialgia.' },
      { prueba: 'Aspirado de la bolsa olecraniana', utilidad: 'El cultivo confirma la bursitis séptica (en la cohorte de urgencias crecieron S. aureus sensible y resistente a meticilina y Streptococcus del grupo C). Hacerlo de rutina se discute por el riesgo de fístula.' }
    ],
    no_invasivos: [
      { metodo: 'Cuestionario de criterios de fibromialgia', interpretacion: 'Lo contesta el paciente: 19 áreas de dolor en la última semana y la escala de gravedad de síntomas. Se completa en unos 2 minutos y se puntúa en 1.', cutoff: 'WPI de 7 o más con SSS de 5 o más, o WPI de 4 a 6 con SSS de 9 o más' },
      { metodo: 'Exploración del trocánter mayor', interpretacion: 'La palpación del trocánter es sensible pero poco específica; las maniobras con abducción activa son más específicas.', cutoff: 'Palpación: sensibilidad 80%, especificidad 47%. Apoyo monopodal 30 segundos: 38% y 100%' }
    ],
    imagen: [
      { modalidad: 'Ecografía o resonancia de un tendón', hallazgos: 'Muestran el cambio estructural, pero no siempre corresponden a la presencia ni a la intensidad de los síntomas: hay que leerlas con la clínica.' },
      { modalidad: 'Resonancia de la cadera lateral', hallazgos: 'Es la referencia para las roturas de los glúteos (precisión de 91%), pero el líquido y el edema peritrocantéreos aparecen en 65% a 88% de las caderas asintomáticas. La radiografía sirve para descartar la artrosis y otras causas.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La fibromialgia se reconoce con los criterios de 2016 (una revisión de los de 2010 del ACR), que suman un índice de dolor generalizado y una escala de gravedad de síntomas; la suma de los dos, la escala de malestar polisintomático, mide la gravedad. El tratamiento sigue la fuerza de las recomendaciones EULAR 2017. En partes blandas no hay criterios formales: el diagnóstico es clínico y la exploración tiene rendimientos conocidos.',
    escalas: [
      { nombre: 'Criterios de fibromialgia de 2016 (calculadora disponible)', componentes: 'Índice de dolor generalizado (WPI, 0 a 19): áreas con dolor en la última semana. Escala de gravedad de síntomas (SSS, 0 a 12): fatiga, despertar cansado y síntomas cognitivos de 0 a 3 cada uno, más 1 punto por cefalea, dolor o cólico abdominal bajo y depresión en los últimos 6 meses. Dolor generalizado: en al menos 4 de 5 regiones, sin contar mandíbula, tórax ni abdomen.', formula: 'Se cumplen con WPI de 7 o más y SSS de 5 o más, o WPI de 4 a 6 y SSS de 9 o más; más dolor generalizado y síntomas de al menos 3 meses.', interpretacion: 'El diagnóstico es válido aunque haya otras enfermedades, y no excluye ninguna.' },
      { nombre: 'Escala de malestar polisintomático (PSD)', componentes: 'Suma del WPI y la SSS.', formula: 'De 0 a 31.', interpretacion: 'Mide la gravedad dentro y fuera de los criterios: cuanto más alta, peor el estado clínico. Un PSD de 15 o más fue el corte que mejor separó a quienes cumplían los criterios de 2016 (91,7% bien clasificados).' },
      { nombre: 'Fuerza de las recomendaciones EULAR 2017', componentes: 'Fuerte a favor: ejercicio aeróbico y de fortalecimiento. Débil a favor: terapia cognitivo-conductual, terapia multicomponente, acupuntura, hidroterapia, movimiento meditativo, mindfulness, amitriptilina a dosis baja, duloxetina o milnaciprán, tramadol, pregabalina y ciclobenzaprina.', formula: 'Débil en contra: AINE, IMAO, ISRS, biorretroalimentación, capsaicina, hipnoterapia, masaje. Fuerte en contra: hormona del crecimiento, oxibato sódico, opioides potentes, glucocorticoides, quiropraxia.', interpretacion: 'Empezar por lo no farmacológico; añadir según lo que predomine: ánimo, dolor intenso, sueño o discapacidad.' },
      { nombre: 'Maniobras del síndrome doloroso del trocánter mayor', componentes: 'Palpación del trocánter, abducción contra resistencia, rotación interna contra resistencia, apoyo monopodal de 30 segundos, Trendelenburg y FABER.', formula: 'Abducción contra resistencia: sensibilidad 38%, especificidad 93%. Rotación interna contra resistencia: 44% y 93%. Trendelenburg para rotura del glúteo medio: 73% y 77%.', interpretacion: 'Dolor lateral con FABER separa el síndrome de la artrosis de cadera con sensibilidad de 81% y especificidad de 82%.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Fibromialgia: qué es y cómo se presenta',
      color: '#6b5a7a',
      definicion: 'Dolor musculoesquelético generalizado y crónico con síntomas no dolorosos (fatiga, sueño no reparador, alteración del ánimo y de la cognición). La EULAR la reconoce como una condición compleja y heterogénea con un procesamiento anormal del dolor.',
      epidemiologia: 'Prevalencia de cerca de 2% en la población general. El diagnóstico suele tardar más de 2 años, con una media de 3,7 consultas a distintos médicos, y el uso de recursos sanitarios es alto hasta 10 años antes de diagnosticarla.',
      clinica: 'El dolor es el síntoma dominante; la fatiga, el sueño no reparador, la alteración del ánimo y la dificultad cognitiva son frecuentes pero no universales, y pesan mucho en la calidad de vida.',
      dx_diferencial: 'Se discute si es sobre todo un dolor nociplástico por sensibilización central o un trastorno somático funcional; la CIE-11 la clasifica como dolor generalizado crónico. Sus rasgos aparecen, en grado menor, en muchas otras enfermedades con dolor.',
      algoritmo: [
        'Dolor en muchas zonas por 3 meses o más',
        'Preguntar fatiga, sueño y cognición',
        'Aplicar los criterios de 2016',
        'Buscar también otras enfermedades'
      ]
    },
    {
      nombre: 'Criterios de fibromialgia de 2016',
      color: '#3d6470',
      definicion: 'La revisión de 2016 de los criterios de 2010 del ACR: el diagnóstico se apoya en la extensión del dolor y en la gravedad de los síntomas no dolorosos, referidos por el paciente.',
      criterios_dx: 'Tres condiciones: WPI de 7 o más y SSS de 5 o más, o WPI de 4 a 6 y SSS de 9 o más; dolor generalizado en al menos 4 de 5 regiones (mandíbula, tórax y abdomen no cuentan); y síntomas presentes en general durante al menos 3 meses. El diagnóstico es válido aunque haya otras enfermedades.',
      laboratorio: 'No hay prueba de laboratorio ni neurofisiológica validada para el diagnóstico. Los criterios no tienen exclusiones por otros diagnósticos.',
      dx_diferencial: 'Los criterios de 2010 y 2011 aceptaban dolor no generalizado si la SSS era muy alta; 2016 lo quitó porque así se clasificaban síndromes de dolor regional. Los criterios AAPT de 2019 dieron una prevalencia 73% mayor en la misma población.',
      algoritmo: [
        'WPI 7 o más y SSS 5 o más',
        'O WPI 4 a 6 y SSS 9 o más',
        'Dolor en 4 de 5 regiones',
        'Al menos 3 meses'
      ]
    },
    {
      nombre: 'Índice de dolor generalizado y escala de gravedad de síntomas',
      color: '#5a4a6b',
      definicion: 'Las dos piezas de los criterios, que el paciente puede contestar solo, y su suma, la escala de malestar polisintomático (PSD), que mide la gravedad.',
      criterios_dx: 'WPI (0 a 19): dolor en la última semana en cintura escapular, brazo, antebrazo, cadera, muslo, pierna y mandíbula de cada lado, más tórax, abdomen, espalda alta, espalda baja y cuello. SSS (0 a 12): fatiga, despertar cansado y dificultad para pensar o recordar en la última semana, de 0 a 3 cada uno, más 1 punto por cefalea, dolor o cólico abdominal bajo y depresión en los últimos 6 meses. PSD = WPI + SSS (0 a 31).',
      pronostico: 'Cuanto más alto el PSD, peor el dolor, la valoración global, la calidad de vida y la función, tanto si se cumplen los criterios como si no. Un PSD de 15 o más fue el corte que mejor predijo los criterios de 2016.',
      algoritmo: [
        'Contar las 19 áreas: WPI',
        'Sumar los 6 síntomas: SSS',
        'WPI + SSS = PSD',
        'Seguir la gravedad con el PSD'
      ]
    },
    {
      nombre: 'Fibromialgia junto a otra enfermedad',
      color: '#7a3b4f',
      definicion: 'La fibromialgia que aparece en un paciente con otra enfermedad dolorosa importante, como la artritis reumatoide, antes llamada secundaria.',
      criterios_dx: 'Se aplican los mismos criterios: el diagnóstico de fibromialgia es válido aunque haya otras enfermedades, y no quiere decir que sea el único diagnóstico ni el más importante. En una cohorte de artritis reumatoide, 22,3% cumplía los criterios de 2016.',
      dx_diferencial: 'A igual PSD, la fibromialgia primaria y la que acompaña a la artritis reumatoide tuvieron el mismo dolor, valoración global y calidad de vida; la discapacidad y el número de articulaciones fueron algo mayores en la artritis reumatoide por el daño articular.',
      pronostico: 'Saber que un paciente cumple los criterios ayuda a manejar su otra enfermedad: el estado de fibromialgia y el PSD predicen peores resultados de la cirugía.',
      algoritmo: [
        'Enfermedad inflamatoria con dolor desproporcionado',
        'Aplicar los mismos criterios',
        'Separar inflamación de malestar polisintomático',
        'Tratar las dos, cada una con lo suyo'
      ]
    },
    {
      nombre: 'Diagnóstico en la práctica y sus errores',
      color: '#8a6a2e',
      definicion: 'La distancia entre la fibromialgia de los criterios y la que se diagnostica en consulta, y por qué los puntos dolorosos dejaron de usarse.',
      epidemiologia: 'En 3276 pacientes de atención primaria, de 199 con diagnóstico de fibromialgia solo 35,4% cumplía los criterios de 2016, y muchos que los cumplían no tenían el diagnóstico (concordancia kappa 0,296). Las mujeres eran 84% de los diagnosticados frente a 59,6% de quienes cumplen los criterios en población general.',
      dx_diferencial: 'El recuento de puntos dolorosos de 1990 se abandonó: era difícil para el no experto, poco fiable, influible por médico y paciente, y medía más el malestar psicológico que un umbral bajo de dolor. Los diagnosticados sin cumplir criterios suelen tener muchos síntomas pero poco dolor extendido.',
      pronostico: 'No hay criterios de remisión. En un estudio con seguimiento cuidadoso, 24,3% estaba en remisión 2 años después del diagnóstico.',
      algoritmo: [
        'No diagnosticar por impresión',
        'Aplicar el cuestionario de criterios',
        'Cuidado con el sesgo por sexo y por ánimo',
        'Sin puntos dolorosos'
      ]
    },
    {
      nombre: 'Principios del tratamiento: enfoque escalonado',
      color: '#3f6b52',
      definicion: 'El marco de la EULAR 2017: diagnóstico pronto, información al paciente y un enfoque escalonado que busca mejorar la calidad de vida.',
      tx_medico: 'Diagnóstico pronto y educación con material escrito; evaluación completa del dolor, la función y el contexto psicosocial. Empezar por lo no farmacológico. Si no basta, individualizar: terapia psicológica si hay trastorno del ánimo o estrategias de afrontamiento poco útiles; fármacos si hay dolor intenso o alteración del sueño; rehabilitación multimodal si hay discapacidad grave. Decisiones compartidas con el paciente.',
      pronostico: 'Con el respaldo de metaanálisis, el tamaño del efecto de la mayoría de los tratamientos es modesto.',
      algoritmo: [
        'Diagnóstico pronto y educación',
        'Ejercicio desde el inicio',
        'Sin respuesta: según lo que predomine',
        'Ánimo, dolor, sueño o discapacidad'
      ]
    },
    {
      nombre: 'Ejercicio y terapias no farmacológicas',
      color: '#3f6b52',
      definicion: 'El primer escalón del tratamiento, con el ejercicio como única recomendación fuerte a favor de toda la guía.',
      tx_medico: 'Ejercicio aeróbico y de fortalecimiento (fuerte a favor): no se demostró que uno supere al otro, y en tierra o en agua rinden igual. En los ensayos, aeróbico de 20 minutos o más 2 a 3 días por semana, y fuerza con 8 o más repeticiones 2 a 3 veces por semana. Débil a favor: terapia cognitivo-conductual, terapia multicomponente, acupuntura, hidroterapia, movimiento meditativo (qigong, yoga, tai chi) y mindfulness.',
      dx_diferencial: 'Débil en contra por falta de eficacia o baja calidad: biorretroalimentación, capsaicina, hipnoterapia, masaje y S-adenosil metionina. Fuerte en contra: quiropraxia, por seguridad, y homeopatía e imaginería guiada.',
      pronostico: 'Al empezar el ejercicio los síntomas pueden empeorar; es seguro, sobre todo supervisado. La terapia cognitivo-conductual dio reducciones modestas y duraderas del dolor y la discapacidad; la multicomponente, efectos que no duraron.',
      algoritmo: [
        'Ejercicio aeróbico o de fuerza',
        'Avisar que al inicio puede doler más',
        'Ánimo o afrontamiento: terapia cognitivo-conductual',
        'Sin quiropraxia'
      ]
    },
    {
      nombre: 'Fármacos recomendados',
      color: '#7a3b4f',
      definicion: 'Los cinco fármacos con recomendación débil a favor, que se añaden según el síntoma dominante cuando lo no farmacológico no basta.',
      tx_farmacologico: 'Dolor intenso: duloxetina, pregabalina o tramadol. Alteración del sueño: amitriptilina, ciclobenzaprina o pregabalina. Amitriptilina a dosis baja: 25 mg al día mejoró dolor, sueño y fatiga a las 6 a 8 semanas, no a las 12; 50 mg no fue eficaz. Duloxetina: sin efecto a 20 a 30 mg y sin diferencia entre 60 y 120 mg. El milnaciprán tiene la misma recomendación que la duloxetina. Tramadol, estudiado con paracetamol.',
      pronostico: 'Número necesario a tratar para reducir el dolor 30%: amitriptilina 3,5; duloxetina 60 mg, 6; pregabalina 9. La pregabalina hizo abandonar por efectos adversos a 1 de cada 12. Con ciclobenzaprina, 85% tuvo efectos adversos.',
      algoritmo: [
        'Dolor intenso: duloxetina, pregabalina, tramadol',
        'Sueño: amitriptilina baja, ciclobenzaprina',
        'Amitriptilina: 25 mg, no 50',
        'Duloxetina: 60 mg, no más'
      ]
    },
    {
      nombre: 'Fármacos que no se recomiendan',
      color: '#8c3a34',
      definicion: 'Los fármacos que la EULAR 2017 desaconseja, por falta de eficacia o por riesgo.',
      tx_farmacologico: 'Débil en contra: AINE (dos ensayos pequeños sin beneficio), IMAO (interacciones con riesgo vital) e ISRS. Fuerte en contra: hormona del crecimiento, oxibato sódico, opioides potentes y glucocorticoides, por falta de eficacia y alto riesgo de efectos adversos o adicción. La gabapentina quedó solo para investigación.',
      dx_diferencial: 'El oxibato sódico fue rechazado para la fibromialgia por la EMA y la FDA por seguridad. La hormona del crecimiento se asocia a apnea del sueño y síndrome del túnel del carpo.',
      algoritmo: [
        'Sin AINE',
        'Sin opioides potentes',
        'Sin glucocorticoides',
        'Sin IMAO ni ISRS como tratamiento del dolor'
      ]
    },
    {
      nombre: 'Tendinopatía: diagnóstico y tratamiento',
      color: '#3d6470',
      definicion: 'Dolor en un tendón o alrededor de él por sobrecarga, con pérdida de función. Afecta sobre todo al manguito rotador, el codo lateral, la muñeca, el Aquiles, el rotuliano y los glúteos.',
      criterios_dx: 'Diagnóstico clínico: dolor localizado en el tendón provocado por la actividad, que a menudo cede y empeora al día siguiente, con rigidez matutina. En los tendones superficiales la palpación ayuda; en los profundos hacen falta maniobras de provocación. La imagen muestra el cambio estructural, pero no siempre corresponde a los síntomas.',
      factores_riesgo: [
        'Edad, sexo, actividad física y ocupación con carga repetitiva',
        'Diabetes, dislipidemia, obesidad y tabaquismo',
        'Fluoroquinolonas, estatinas y exceso de glucocorticoides',
        'Cambio brusco de la carga o lesión previa'
      ],
      tx_farmacologico: 'La infiltración de glucocorticoide da alivio a corto plazo, pero su papel se discute: algunos estudios no muestran beneficio y puede dañar el tendón y favorecer la rotura. La nitroglicerina tópica mejoró el dolor frente a placebo hasta 6 meses, con más cefalea. El plasma rico en plaquetas no tiene evidencia de calidad.',
      tx_medico: 'La base es la rehabilitación con ejercicios de carga, sobre todo excéntricos, que funcionan en el Aquiles, el rotuliano, el codo lateral y el hombro. Las ondas de choque rinden más en la tendinopatía calcificante. La cirugía no supera a la fisioterapia a medio y largo plazo: probar la carga al menos 12 meses antes de pensar en operar.',
      algoritmo: [
        'Diagnóstico clínico',
        'Buscar fármacos y factores metabólicos',
        'Ejercicio de carga como base',
        'Infiltración solo como puente, con cautela'
      ]
    },
    {
      nombre: 'Síndrome doloroso del trocánter mayor',
      color: '#5a4a6b',
      definicion: 'Dolor lateral de cadera por lesión del espacio peritrocantéreo: tendinopatía o rotura de los glúteos medio y menor, bursitis trocantérea y cadera en resorte externa. Es lo que antes se llamaba bursitis trocantérea.',
      epidemiologia: 'Incidencia de hasta 1,8 por 1000 adultos al año en atención primaria, sobre todo entre la cuarta y la sexta década de la vida, con predominio femenino de 2 a 3 por 1. En 877 ecografías, 49,9% tenía tendinopatía glútea y solo 8,1% bursitis aislada.',
      criterios_dx: 'Diagnóstico clínico: dolor lateral de cadera crónico que empeora al acostarse sobre ese lado, al subir escaleras o al cruzar la pierna, con dolor a la palpación posterolateral del trocánter. La palpación es sensible (80%) pero poco específica (47%); el apoyo monopodal de 30 segundos (especificidad 100%) y la abducción o la rotación interna contra resistencia (93%) son más específicos.',
      factores_riesgo: [
        'Edad y sexo femenino',
        'Obesidad',
        'Artrosis de rodilla o de cadera',
        'Lumbalgia y dismetría de miembros'
      ],
      dx_diferencial: 'Artrosis de cadera (a menudo coexiste; el FABER con dolor lateral los separa), necrosis avascular, estenosis lumbar (hasta 51% de los remitidos a columna tienen este síndrome) y meralgia parestésica.',
      tx_farmacologico: 'AINE e infiltración de glucocorticoide, junto con la modificación de la actividad y la fisioterapia, son la primera línea. La infiltración alivia más al principio: 55% frente a 34% muy mejorados o recuperados a los 3 meses, sin diferencia a los 12. En otro ensayo, la infiltración tuvo 75% de éxito al mes, pero a los 15 meses rindieron más las ondas de choque (74%) y el ejercicio en casa (80%) que la infiltración (48%).',
      criterios_trasplante: 'Cirugía si persisten los síntomas 6 a 12 meses pese al tratamiento conservador, con resonancia previa para orientar la técnica.',
      algoritmo: [
        'Dolor lateral al acostarse de ese lado',
        'Descartar artrosis y estenosis lumbar',
        'Actividad, fisioterapia, AINE, infiltración',
        'Refractario 6 a 12 meses: resonancia y cirugía'
      ]
    },
    {
      nombre: 'Bursitis olecraniana séptica',
      color: '#8c3a34',
      definicion: 'Infección de la bolsa superficial al olécranon. En urgencias, hasta la mitad de las bursitis olecranianas son sépticas.',
      criterios_dx: 'La exploración no separa con fiabilidad la bursitis séptica de la no séptica. Orientan a infección el eritema, el calor, la celulitis, la herida o abrasión y la fiebre: en la cohorte de urgencias, quienes se fueron sin antibiótico no tenían fiebre y tenían mucho menos eritema y calor. La artritis séptica se sospecha si duele todo el arco de movimiento, no solo la flexión máxima.',
      laboratorio: 'El cultivo del aspirado confirma la infección; en la cohorte crecieron S. aureus sensible y resistente a meticilina y Streptococcus del grupo C. La PCR fue más alta en los ingresados.',
      tx_farmacologico: 'En pacientes seleccionados (seguimiento asegurado, inmunocompetentes, que toleren la vía oral y con bajo riesgo de complicaciones del antibiótico), antibiótico empírico sin aspirar: 88% se resolvió sin aspiración, ingreso ni cirugía. Lo más usado fueron las cefalosporinas de primera o segunda generación; la cobertura contra S. aureus resistente se dio a 33% de los ambulatorios y a 77% de los ingresados, que tenían más fiebre, celulitis y PCR.',
      complementarios: 'La aspiración diagnóstica se recomienda en muchas guías, pero puede causar fístula crónica, infección y bursectomía: en una serie de pacientes remitidos a cirugía, 55% de los aspirados desarrolló una herida con drenaje crónico. La evidencia a favor de no aspirar viene de un estudio retrospectivo de un solo centro.',
      algoritmo: [
        'Bolsa olecraniana roja, caliente o con herida',
        'Duele todo el arco: pensar en artritis séptica',
        'Seleccionado y con seguimiento: antibiótico oral',
        'Fiebre o celulitis: ingreso y cubrir resistente'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La fibromialgia y los reumatismos de partes blandas se siguen en consulta. En la fibromialgia el objetivo es la calidad de vida, con decisiones compartidas y un enfoque escalonado; en las partes blandas, recuperar la función con carga progresiva antes de pensar en infiltrar o en operar.',
    parametros: [
      'PSD (WPI + SSS) en cada visita',
      'Dolor, fatiga, sueño y función',
      'Ánimo y estrategias de afrontamiento',
      'Adherencia al ejercicio',
      'Efectos adversos de los fármacos',
      'En la bursitis séptica: control temprano de la respuesta'
    ],
    criterios_uci_general: 'Bursitis olecraniana con fiebre, celulitis extensa o dolor en todo el arco de movimiento: valorar ingreso, antibiótico parenteral y artritis séptica. En la cohorte de urgencias, los reingresos ocurrieron a una mediana de 2 días.',
    criterios_tips_general: 'Fibromialgia con artritis reumatoide: el diagnóstico es válido y, a igual PSD, el dolor y la valoración global fueron iguales que en la fibromialgia primaria. Tendinopatía en tratamiento con fluoroquinolonas, estatinas o glucocorticoides: revisar el fármaco.',
    criterios_trasplante_general: 'Fibromialgia sin respuesta a lo no farmacológico: añadir según el síntoma dominante. Tendinopatía: al menos 12 meses de carga antes de operar. Trocánter: 6 a 12 meses de tratamiento conservador.',
    prevencion: 'Ejercicio regular en la fibromialgia. En las tendinopatías, identificar lo que aumenta el riesgo: cambios bruscos de carga, fluoroquinolonas, estatinas, glucocorticoides, diabetes, dislipidemia, obesidad y tabaco.'
  }
};

export const compCites = {
  'Fibromialgia: qué es y cómo se presenta': {
    definicion: [1], epidemiologia: [1], clinica: [1], dx_diferencial: [3]
  },
  'Criterios de fibromialgia de 2016': {
    definicion: [3], criterios_dx: [2], laboratorio: [3], dx_diferencial: [3]
  },
  'Índice de dolor generalizado y escala de gravedad de síntomas': {
    definicion: [2], criterios_dx: [4, 2], pronostico: [2]
  },
  'Fibromialgia junto a otra enfermedad': {
    definicion: [2], criterios_dx: [2, 3], dx_diferencial: [2], pronostico: [3]
  },
  'Diagnóstico en la práctica y sus errores': {
    definicion: [3], epidemiologia: [3], dx_diferencial: [3], pronostico: [3]
  },
  'Principios del tratamiento: enfoque escalonado': {
    definicion: [1], tx_medico: [1], pronostico: [1]
  },
  'Ejercicio y terapias no farmacológicas': {
    definicion: [1], tx_medico: [1], dx_diferencial: [1], pronostico: [1]
  },
  'Fármacos recomendados': {
    definicion: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Fármacos que no se recomiendan': {
    definicion: [1], tx_farmacologico: [1], dx_diferencial: [1]
  },
  'Tendinopatía: diagnóstico y tratamiento': {
    definicion: [6], criterios_dx: [6], factores_riesgo: [6], tx_farmacologico: [6], tx_medico: [6]
  },
  'Síndrome doloroso del trocánter mayor': {
    definicion: [5], epidemiologia: [5], criterios_dx: [5], factores_riesgo: [5], dx_diferencial: [5], tx_farmacologico: [5], criterios_trasplante: [5]
  },
  'Bursitis olecraniana séptica': {
    definicion: [7], criterios_dx: [7], laboratorio: [7], tx_farmacologico: [7], complementarios: [7]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Dolor en casi todo el cuerpo, con cansancio y sueño que no descansa', p: 'Fibromialgia', desc: 'Contar las áreas de dolor y los síntomas con el cuestionario de criterios.' },
  { s: 'Dificultad para concentrarse o recordar, sin otra causa', p: 'Síntoma cognitivo de la fibromialgia', desc: 'Suma de 0 a 3 en la escala de gravedad de síntomas.' },
  { s: 'Artritis reumatoide con dolor desproporcionado a la inflamación', p: 'Fibromialgia acompañante', desc: 'El diagnóstico es válido aunque haya otra enfermedad.' },
  { s: 'Dolor de un tendón que aparece con la actividad y empeora al día siguiente', p: 'Tendinopatía', desc: 'Diagnóstico clínico; la imagen no siempre corresponde a los síntomas.' },
  { s: 'Dolor de tendón tras empezar una fluoroquinolona', p: 'Tendinopatía por fármacos', desc: 'Las fluoroquinolonas, las estatinas y el exceso de glucocorticoides aumentan el riesgo.' },
  { s: 'Dolor lateral de cadera que no deja dormir sobre ese lado', p: 'Síndrome doloroso del trocánter mayor', desc: 'Dolor a la palpación posterolateral del trocánter.' },
  { s: 'Bolsa hinchada detrás del codo, roja y caliente, con una herida', p: 'Bursitis olecraniana séptica', desc: 'La exploración no la separa con fiabilidad de la no séptica.' },
  { s: 'Codo que duele en todo el arco de movimiento', p: 'Artritis séptica del codo', desc: 'La bursitis sola molesta sobre todo en la flexión máxima.' }
];

export const escalaRefs = {
  'Criterios de fibromialgia de 2016 (calculadora disponible)': [2, 4],
  'Escala de malestar polisintomático (PSD)': [2],
  'Fuerza de las recomendaciones EULAR 2017': [1],
  'Maniobras del síndrome doloroso del trocánter mayor': [5]
};

export const escalaCalc = {
  'Criterios de fibromialgia de 2016 (calculadora disponible)': 'fibromialgia2016'
};

export const compGroups = [
  { title: 'Fibromialgia: diagnóstico', items: ['Fibromialgia: qué es y cómo se presenta', 'Criterios de fibromialgia de 2016', 'Índice de dolor generalizado y escala de gravedad de síntomas', 'Fibromialgia junto a otra enfermedad', 'Diagnóstico en la práctica y sus errores'] },
  { title: 'Fibromialgia: tratamiento', items: ['Principios del tratamiento: enfoque escalonado', 'Ejercicio y terapias no farmacológicas', 'Fármacos recomendados', 'Fármacos que no se recomiendan'] },
  { title: 'Bursitis y tendinitis', items: ['Tendinopatía: diagnóstico y tratamiento', 'Síndrome doloroso del trocánter mayor', 'Bursitis olecraniana séptica'] }
];

export const complicacionesIntro = 'Las cinco primeras fichas son el diagnóstico de la fibromialgia: qué es, los criterios de 2016, cómo se cuentan el WPI y la SSS, la fibromialgia que acompaña a otra enfermedad y los errores de la práctica. Las cuatro siguientes, su tratamiento según la EULAR 2017. Las tres últimas, las partes blandas: la tendinopatía, el trocánter mayor y la bursitis olecraniana séptica. WPI: índice de dolor generalizado. SSS: escala de gravedad de síntomas. PSD: escala de malestar polisintomático.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo preocuparse',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La fibromialgia se reconoce con un cuestionario de síntomas, no con una prueba: dolor extendido, fatiga, sueño no reparador y síntomas cognitivos durante 3 meses o más, aunque haya otra enfermedad. Las tendinopatías y las bursitis son diagnósticos clínicos; la imagen ayuda a descartar otras causas, y en la bursitis olecraniana lo que importa es reconocer la infección.';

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
  root: { title: 'FIBROMIALGIA Y PARTES BLANDAS', color: '#6b5a7a', target: 'definicion' },
  branches: [
    { title: 'Fibromialgia', sub: 'Dolor extendido y síntomas', color: '#6b5a7a', target: 'diagnostico', leaves: [
      { title: 'Criterios 2016', sub: 'WPI y SSS', color: '#3d6470', target: 'clasificacion' },
      { title: 'Tratamiento', sub: 'Ejercicio primero', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Tendinopatía', sub: 'Dolor con la actividad', color: '#3d6470', target: 'complicaciones', leaves: [
      { title: 'Carga progresiva', sub: 'La base del tratamiento', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Trocánter mayor', sub: 'Dolor lateral de cadera', color: '#5a4a6b', target: 'complicaciones' }
    ] },
    { title: 'Bursitis séptica', sub: 'Olécranon', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Seleccionado', sub: 'Antibiótico oral', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Grave', sub: 'Ingreso y cubrir resistente', color: '#8c3a34', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [3, 7], no_invasivos: [4, 5], imagen: [6, 5] };
export const clasificacionCite = [1, 2, 4, 5];
export const seguimientoCite = [1, 6, 7];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
