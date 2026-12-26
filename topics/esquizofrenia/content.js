// topics/esquizofrenia/content.js - Esquizofrenia para el internista.
// Fuentes (los números son los de bibliografia[]):
//   [1] Guía de Australia y Nueva Zelanda 2026, leída (algoritmo en tabla 13, efectos en 14, vigilancia en 15).
//   [2] Guía japonesa 2022 de fármacos, leída por preguntas clínicas.   [3] Catatonia y síndrome neuroléptico maligno, BAP 2023, leída.
//   [4] Miocarditis por clozapina, consenso 2026, leído; su adenda (doi 10.1192/bjp.2025.10372) solo añade un archivo.
//   [5] y [6] Agitación, Brasil 2019, partes 1 y 2, leídas (dosis en las tablas 1 y 2 de la parte 2).
//   [7] McCutcheon 2020, leída.   [8] y [9] Conducta suicida, Brasil 2021, las mismas de `sueno-adicciones-suicidio`.
// Decisiones:
//   - Dosis: solo las que traen las fuentes. No hay dosis de inicio de aripiprazol, risperidona de mantenimiento, metformina, propranolol,
//     mirtazapina, biperideno, bromocriptina ni dantroleno, y el texto lo dice.
//   - Las guías discrepan en metformina, en antidepresivos, en aripiprazol añadido, en anticolinérgicos durante el síndrome maligno y en
//     cuánto esperar para reiniciar (5 días en [2], 2 semanas en [3]). Se cuentan las dos y se toma la espera más larga.
//   - Titulación de clozapina: 50 mg el día 7 y 100 a 125 mg el día 14 fueron lo preferido por 65 y 67 % de los expertos, menos del 75 %
//     que el consenso pedía. El texto dice «la mayoría», no «consenso».
//   - Neutrófilos: los cortes son los del programa japonés.
//   - Sin cita, por criterio clínico: glucosa a la cabecera y los avisos de «Cuándo es urgente» que lo digan.
// Encefalitis autoinmune, demencias, neutropenia y miocarditis tienen su propio tema; aquí solo lo que cambia en esquizofrenia.

export const meta = {
  id: 'esquizofrenia',
  titulo: 'Esquizofrenia',
  accent: '#4a5f7a'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Esquizofrenia</strong> es un trastorno con delirios, alucinaciones o pensamiento desorganizado, junto con apatía, aislamiento y fallas de memoria y atención. Dura al menos <strong>6 meses</strong> y cambia la vida de la persona.</p>
<p style="margin:0 0 14px;">Afecta a cerca de 1 de cada 100 personas y casi siempre empieza en la juventud. Quienes la tienen <strong>mueren unos 15 años antes</strong>, sobre todo por el corazón y el metabolismo. Ahí entras tú.</p>
<p style="margin:0;">Tu trabajo como internista: <strong>no confundirla</strong> con una enfermedad del cerebro o del cuerpo, reconocer a tiempo los daños de los fármacos y cuidar su salud física tanto como la de cualquiera.</p>`;
export const definicionCite = [1, 7];

export const bibliografia = [
  'Suetani S, Dark F, Every-Palmer S, Galletly C, O’Donoghue B, Halstead S, et al. Australian and New Zealand Journal of Psychiatry Grading of Recommendations, Assessment, Development and Evaluations (GRADE) guidelines for the management of schizophrenia. Aust N Z J Psychiatry. 2026;60(4):367-404. doi:10.1177/00048674251406058',
  'Japanese Society of Neuropsychopharmacology; Japanese Society of Clinical Neuropsychopharmacology. Guideline for pharmacological treatment of schizophrenia 2022. Neuropsychopharmacol Rep. 2025;45(1):e12497. doi:10.1002/npr2.12497',
  'Rogers JP, Oldham MA, Fricchione G, Northoff G, Ellen Wilson J, Mann SC, et al. Evidence-based consensus guidelines for the management of catatonia: recommendations from the British Association for Psychopharmacology. J Psychopharmacol. 2023;37(4):327-369. doi:10.1177/02698811231158232',
  'Wagner E, Korman N, Solmi M, Mortazavi M, Aminifarsani Z, Dubrovin Leão D, et al. Multidisciplinary consensus on prevention, screening and monitoring of clozapine-associated myocarditis and clozapine rechallenge after myocarditis. Br J Psychiatry. 2026;228(4):348-356. doi:10.1192/bjp.2025.89',
  'Baldaçara L, Ismael F, Leite V, Pereira LA, Dos Santos RM, Gomes Júnior VP, et al. Brazilian guidelines for the management of psychomotor agitation. Part 1. Non-pharmacological approach. Braz J Psychiatry. 2019;41(2):153-167. doi:10.1590/1516-4446-2018-0163',
  'Baldaçara L, Diaz AP, Leite V, Pereira LA, Dos Santos RM, Gomes Júnior VP, et al. Brazilian guidelines for the management of psychomotor agitation. Part 2. Pharmacological approach. Braz J Psychiatry. 2019;41(4):324-335. doi:10.1590/1516-4446-2018-0177',
  'McCutcheon RA, Reis Marques T, Howes OD. Schizophrenia: an overview. JAMA Psychiatry. 2020;77(2):201-210. doi:10.1001/jamapsychiatry.2019.3360',
  'Baldaçara L, Rocha GA, Leite VDS, Porto DM, Grudtner RR, Diaz AP, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 1. Risk factors, protective factors, and assessment. Braz J Psychiatry. 2021;43(5):525-537. doi:10.1590/1516-4446-2020-0994',
  'Baldaçara L, Grudtner RR, Leite VDS, Porto DM, Robis KP, Fidalgo TM, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 2. Screening, intervention, and prevention. Braz J Psychiatry. 2021;43(5):538-549. doi:10.1590/1516-4446-2020-1108'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que orienta a esquizofrenia',
      tituloB: 'Lo que obliga a buscar otra causa',
      compensada: 'Joven que oye voces, se siente perseguido o habla sin hilo. Antes hubo meses de aislamiento, peor escuela o trabajo y descuido personal. Está orientado y sus signos vitales son normales.',
      descompensada: 'Más de 40 años, inicio en días, síntomas que van y vienen, confusión, alucinaciones visuales, fiebre, crisis convulsivas, déficit neurológico, catatonia, rigidez con dosis bajas de antipsicótico.'
    },
    laboratorio: [
      { prueba: 'Sangre inicial', utilidad: 'Biometría, electrolitos, función renal y hepática, prolactina, HbA1c y lípidos. Sirven para buscar otra enfermedad y como punto de partida antes del fármaco.' },
      { prueba: 'Drogas en orina', utilidad: 'En todo primer episodio. Un resultado positivo no descarta esquizofrenia.' },
      { prueba: 'Prueba de embarazo', utilidad: 'Considerarla en toda mujer que pueda estar embarazada.' },
      { prueba: 'Tiroides', utilidad: 'Solo si la historia o la exploración lo sugieren.' },
      { prueba: 'VIH, sífilis, hepatitis B y C', utilidad: 'Conducta sexual de riesgo, drogas inyectadas o datos de enfermedad del hígado.' },
      { prueba: 'Anticuerpos neuronales', utilidad: 'Psicosis atípica: inicio rápido, fluctúa, catatonia, signos neurológicos. En suero y, si hay punción, también en líquido.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'Antes del antipsicótico y al llegar a la dosis de tratamiento.', cutoff: 'QTc de 500 ms o más: cardiología de inmediato' },
      { metodo: 'Peso, IMC y presión de pie', interpretacion: 'Punto de partida para vigilar el fármaco.', cutoff: 'Repetir peso en las primeras 4 semanas' },
      { metodo: 'Electroencefalograma', interpretacion: 'Psicosis atípica, sospecha de crisis o de encefalitis. No es de rutina.', cutoff: 'Continuo, si se puede, cuando hay catatonia y sospecha de crisis' }
    ],
    imagen: [
      { modalidad: 'Resonancia de encéfalo', hallazgos: 'Indicada si hay cefalea, vómito, crisis, menos de 12 o más de 40 años, inicio rápido, fluctuación, deterioro cognitivo, catatonia o signos neurológicos.' },
      { modalidad: 'Primer episodio típico', hallazgos: 'La imagen es menos clara: solo en 0.4 % se halla una lesión que explique la psicosis. Se decide con la persona y su familia.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas ordenan el caso. <strong>¿Hay otra causa?</strong> Primero lo médico y las sustancias. <strong>¿Cuánto ha respondido?</strong> Primer episodio, en mantenimiento o <strong>resistente</strong>: dos antipsicóticos bien tomados, a buena dosis y con tiempo suficiente, sin mejorar. A quien es resistente se le ofrece clozapina, no un tercer intento igual.',
    escalas: [
      { nombre: 'Primera psicosis: ¿qué estudiar? (calculadora disponible)', componentes: 'Edad · inicio · signos neurológicos · fiebre · drogas', formula: 'Estudios básicos para todos. Cada dato de alarma añade los suyos.', interpretacion: 'Resume la tabla de estudio de la guía de Australia y Nueva Zelanda.' },
      { nombre: 'No mejora: ¿cuál es el siguiente paso? (calculadora disponible)', componentes: 'Apego · dosis · semanas · fármacos ya probados', formula: 'Sin respuesta a las 2 semanas, o parcial de 2 a 4 semanas a dosis máxima: cambiar. Dos fracasos: clozapina.', interpretacion: 'Lo primero siempre es saber si lo está tomando.' },
      { nombre: 'Alarma con clozapina (calculadora disponible)', componentes: 'Neutrófilos · leucocitos · temperatura · corazón · intestino', formula: 'Leucocitos menores de 3000 o neutrófilos menores de 1500: suspender.', interpretacion: 'Cortes del programa japonés. El de tu hospital puede ser distinto.' },
      { nombre: 'Gravedad del síndrome neuroléptico maligno (calculadora disponible)', componentes: 'Temperatura · frecuencia cardiaca · rigidez y conciencia', formula: 'Leve: menos de 38 °C y menos de 100 latidos. Moderado: 38 a 40 °C y 100 a 120. Grave: más de 40 °C y más de 120.', interpretacion: 'Si los datos no coinciden, manda el peor.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Reconocer la psicosis', color: '#4a5f7a',
      definicion: 'Psicosis es perder el contacto con la realidad: creer, oír o ver lo que los demás no. Es un síntoma, no un diagnóstico. La esquizofrenia es una de sus causas.',
      fisiopatologia: 'Hay <strong>demasiada dopamina en el estriado</strong>, y el cerebro da importancia a cosas que no la tienen: la placa de un coche parece un mensaje. Los síntomas negativos y cognitivos vienen de la corteza; por eso el antipsicótico casi no los mejora.',
      epidemiologia: 'Cerca de 1 % de la población a lo largo de la vida. Es rara antes de los 16 años.',
      factores_riesgo: ['Herencia: explica cerca de 80 % de la variación', 'Cannabis: se asocia a 5 veces más riesgo', 'Trauma en la infancia: casi 3 veces', 'Vivir en ciudad o migrar: 2 veces', 'Complicaciones del parto', 'Deleción 22q11.2: 30 a 40 % la desarrolla'],
      clinica: '<strong>Positivos</strong>: delirios, voces, habla desorganizada. <strong>Negativos</strong>: poca emoción, apatía, aislamiento. <strong>Cognitivos</strong>: memoria de trabajo, planeación, rapidez. Los negativos y cognitivos suelen empezar antes de la primera crisis.',
      criterios_dx: '<strong>Dos o más síntomas durante 1 mes</strong>, y al menos uno debe ser delirio, alucinación o habla desorganizada. Los otros son conducta muy desorganizada o catatónica y síntomas negativos. Además: <strong>6 meses</strong> de enfermedad en total, caída en trabajo, relaciones o cuidado personal, y ninguna sustancia, enfermedad médica o trastorno del ánimo que lo explique mejor. La CIE-11 pide solo 1 mes.',
      laboratorio: 'Ningún análisis, imagen o prueba cognitiva la confirma. Los estudios buscan otras causas.',
      dx_diferencial: 'Delirium, drogas, encefalitis autoinmune, epilepsia, depresión o manía con psicosis, trastorno esquizoafectivo, demencia.',
      tx_medico: 'Hablar con calma, sin discutir el delirio ni darle la razón: «entiendo que lo vive así y que da miedo». Pedir permiso para hablar con la familia.',
      tx_farmacologico: 'Un antipsicótico mejora los <strong>síntomas positivos</strong>. En el primer episodio, 81 % mejora.',
      criterios_uci: 'Ideas de suicidio, voces que ordenan hacer daño, no come o no bebe, fiebre o confusión.',
      criterios_tips: 'Pregunta directo: «¿ha oído voces cuando no hay nadie?», «¿siente que alguien quiere hacerle daño?». Preguntar no las provoca.',
      criterios_trasplante: 'Enviar pronto a psiquiatría y seguir tú con la salud física.',
      pronostico: 'Los positivos suelen responder. Los negativos y cognitivos son los que más limitan a largo plazo.',
      algoritmo: ['¿Orientado y con signos vitales normales?', 'Positivos, negativos, cognitivos', '¿Desde cuándo?', '¿Drogas o fármacos?', '¿Ánimo muy alto o muy bajo?', '¿Riesgo de suicidio?', 'Estudios y psiquiatría']
    },
    {
      nombre: 'Primer episodio: qué estudiar', color: '#3d5a73',
      definicion: 'La primera vez es cuando más importa buscar otra causa y dejar registrados el peso, la glucosa y el corazón.',
      epidemiologia: 'En cerca de <strong>5 %</strong> hay una enfermedad médica detrás.',
      clinica: 'Preguntar por desarrollo en la infancia, familia, crisis convulsivas, movimientos anormales, cefalea, fiebre reciente, cambio de peso, drogas y embarazo.',
      criterios_dx: 'Exploración completa: signos vitales con presión de pie, neurológico, corazón, ojos, peso e IMC. Una psicosis es <strong>atípica</strong> si hay catatonia, inicio rápido, fluctuación, deterioro cognitivo, signos neurológicos, enfermedad sistémica o rigidez temprana e intensa con el fármaco.',
      laboratorio: '<strong>Para todos</strong>: biometría, electrolitos, función renal y hepática, prolactina, HbA1c, lípidos, drogas en orina y electrocardiograma. <strong>Atípica</strong>: resonancia, electroencefalograma, anticuerpos neuronales y considerar punción lumbar. <strong>Según riesgo</strong>: VIH, sífilis, hepatitis, tiroides, metales pesados por el trabajo.',
      dx_diferencial: 'En mayores o con deterioro previo: demencia y delirium. En niños o con retraso del desarrollo: causas genéticas y metabólicas.',
      tx_medico: 'No retrasar el tratamiento por esperar todos los resultados. Vincularlo pronto con psiquiatría, con la persona y su familia en las decisiones.',
      tx_farmacologico: '<strong>Empezar bajo y subir despacio</strong>, cada 1 a 2 semanas si tolera. En un primer episodio son más sensibles al fármaco y a sus efectos.',
      criterios_uci: 'Fiebre, rigidez, crisis, conciencia alterada o déficit neurológico: se estudia hoy, en el hospital.',
      criterios_tips: 'La función tiroidea se pide de más. Si no hay síntomas ni signos, casi nunca aclara nada.',
      criterios_trasplante: 'Ver el estado mental cada semana al iniciar el fármaco.',
      pronostico: 'Quien se estabiliza debe seguir el tratamiento al menos 2 años.',
      algoritmo: ['Signos vitales y glucosa', 'Exploración neurológica', 'Estudios básicos y electrocardiograma', '¿Atípica? Resonancia y anticuerpos', 'Peso e IMC', 'Fármaco a dosis baja', 'Cita semanal']
    },
    {
      nombre: 'Psicosis por enfermedad o drogas', color: '#8c2e3a',
      definicion: 'Delirios o alucinaciones causados por una enfermedad del cuerpo, un fármaco o una sustancia. Se trata la causa.',
      fisiopatologia: 'Inflamación, tóxicos o una lesión alteran los mismos circuitos. Las anfetaminas, que liberan dopamina, causan psicosis incluso en personas sanas.',
      factores_riesgo: ['Más de 40 a 45 años sin antecedente psiquiátrico', 'Cáncer, lupus, VIH o epilepsia', 'Corticosteroides u otro fármaco nuevo', 'Alcohol: consumo o abstinencia', 'Traumatismo de cráneo reciente'],
      clinica: '<strong>Pistas</strong>: inicio en horas o días, alucinaciones visuales, olfatorias o táctiles, desorientación, sudor, temblor, palidez, cefalea intensa, pérdida de peso, signos vitales alterados.',
      criterios_dx: 'Primero descarta <strong>delirium</strong>: atención que falla y conciencia que sube y baja en el día. En la esquizofrenia la persona suele estar despierta y orientada. Después busca una causa que coincida en el tiempo con los síntomas.',
      laboratorio: 'Glucosa capilar y oxigenación al llegar. Según la sospecha: electrolitos, amonio, B12, tiroides, VIH, sífilis, cultivos, tóxicos, anticuerpos neuronales, líquido cefalorraquídeo.',
      dx_diferencial: 'Hipoglucemia, hipoxia, meningitis, encefalitis por anticuerpos contra NMDA, sepsis, hemorragia subaracnoidea, estado epiléptico, tumor, tiroides, lupus, porfiria, demencia por cuerpos de Lewy.',
      tx_medico: 'Corregir la causa. Ningún sedante sustituye a la glucosa, el oxígeno o el antibiótico.',
      tx_farmacologico: 'En delirium con agitación peligrosa: <strong>antipsicótico a dosis baja</strong>. Evitar benzodiazepinas, porque lo empeoran, <strong>salvo en la abstinencia de alcohol o de benzodiazepinas</strong>, donde son la primera opción.',
      criterios_uci: 'Vía aérea en riesgo, crisis que no ceden, fiebre con rigidez, inestabilidad.',
      criterios_tips: 'Que tenga esquizofrenia no lo protege de una sepsis. Si «está distinto a sus crisis de siempre», busca una causa médica.',
      criterios_trasplante: 'Tratada la causa, revalorar: si la psicosis sigue, estudiar de nuevo y consultar a psiquiatría.',
      pronostico: 'Depende de la causa y de la rapidez. En delirium, sedar sin tratar la causa puede matar.',
      algoritmo: ['Glucosa, oxígeno, temperatura', '¿Atención que falla? Delirium', 'Fármacos y drogas', 'Exploración neurológica', 'Estudios dirigidos', 'Tratar la causa', 'Revalorar']
    },
    {
      nombre: 'Elegir el antipsicótico', color: '#3f6b52',
      figura: 'ventana-d2',
      definicion: 'Casi todos quitan los síntomas positivos de forma parecida. Lo que cambia es el daño. Por eso se elige por sus efectos adversos y por lo que la persona prefiera.',
      fisiopatologia: 'Todos bloquean el <strong>receptor D2</strong>. Hace falta ocupar más de 60 % para que funcionen; arriba de 80 % aparecen los efectos motores. Más dosis no siempre es mejor. La clozapina ocupa menos y los agonistas parciales, más.',
      clinica: 'Antes de elegir: peso, glucosa, corazón, embarazo, movimientos anormales, qué tomó antes y cómo le fue.',
      criterios_dx: 'Primera línea en Australia y Nueva Zelanda: <strong>aripiprazol, brexpiprazol, cariprazina o lurasidona</strong>, por vía oral, porque suben menos el peso, la glucosa y la prolactina. La guía japonesa no prefiere uno.',
      laboratorio: 'Antes: electrocardiograma, HbA1c, lípidos, prolactina, peso. Repetir electrocardiograma al llegar a la dosis de tratamiento.',
      dx_diferencial: 'Inquietud después de subir la dosis: puede ser acatisia, no psicosis. Subirla más la empeora.',
      tx_medico: 'Decidir con la persona: qué efecto no aceptaría y qué le importa recuperar.',
      tx_farmacologico: '<strong>Un solo antipsicótico</strong>, a la menor dosis que funcione. Peso y glucosa: más riesgo con <strong>clozapina y olanzapina</strong>. Prolactina: más con <strong>risperidona y paliperidona</strong>. Rigidez: más con <strong>haloperidol</strong>. Las guías leídas no dan dosis de inicio de cada uno; consultar la ficha del fármaco.',
      criterios_uci: 'Fiebre con rigidez, síncope, espasmo de laringe, movimientos nuevos que no lo dejan comer.',
      criterios_tips: 'Mezclar dos antipsicóticos suma daños y pocas veces beneficio. Si se añade algo, se retira si no ayudó en 3 meses.',
      criterios_trasplante: 'Peso en las primeras 4 semanas. A los 3 meses, glucosa y lípidos.',
      pronostico: 'Más de 75 % de quienes los toman refiere algún efecto adverso. Preguntar por ellos evita que los dejen.',
      algoritmo: ['Qué tomó y cómo le fue', 'Peso, glucosa, QT, embarazo', 'Qué efecto no aceptaría', 'Un solo fármaco', 'Dosis baja', 'Subir cada 1 a 2 semanas', 'Preguntar por efectos']
    },
    {
      nombre: 'No mejora: qué revisar', color: '#a8562a',
      figura: 'escalera',
      definicion: 'La falta de respuesta más común no es resistencia. Es que no lo toma, toma poco o consume drogas.',
      epidemiologia: 'Cerca de 30 % llega a ser resistente de verdad. De ellos, cerca de 40 % responde a clozapina.',
      factores_riesgo: ['Olvidos o efectos que no contó', 'Dosis baja', 'Alcohol, cannabis o estimulantes', 'Depresión sin tratar', 'Otro diagnóstico'],
      clinica: 'Preguntar sin juicio: «¿cuántas se le olvidaron esta semana?». Tomar menos de 80 % ya se considera mal apego.',
      criterios_dx: '<strong>Resistente</strong>: sin buena respuesta y con limitación importante después de <strong>dos antipsicóticos distintos</strong>, cada uno con dosis, tiempo y apego comprobados. En la guía japonesa: al menos 4 semanas con el equivalente a 600 mg al día de clorpromazina.',
      laboratorio: 'Niveles del fármaco en sangre, si hay. Drogas en orina.',
      dx_diferencial: 'Síntomas negativos que parecen falta de respuesta: pueden ser depresión, rigidez por el fármaco o sedación.',
      tx_medico: 'Resolver lo que impide tomarlo: costo, efectos, horarios, no creer que está enfermo. Ofrecer inyectable.',
      tx_farmacologico: '<strong>Cambiar</strong> si no hay nada de respuesta a las 2 semanas con buena dosis y apego, si es parcial tras 2 a 4 semanas a dosis máxima, o si no lo tolera. Escoger uno con <strong>otro mecanismo</strong>. Tras dos fracasos, <strong>clozapina</strong>. No pasar la dosis máxima ni sumar litio, valproato o benzodiazepinas para que «agarre».',
      criterios_uci: 'Agitación peligrosa, no come, ideas de suicidio.',
      criterios_tips: 'Retrasar la clozapina con un tercer y cuarto intento cuesta meses de enfermedad.',
      criterios_trasplante: 'Si no puede usar clozapina, la terapia electroconvulsiva añadida al antipsicótico es una opción.',
      pronostico: 'Subir por encima de la dosis máxima no mejora la respuesta y sí los daños.',
      algoritmo: ['¿Lo toma?', '¿Dosis suficiente?', '¿Drogas o alcohol?', '¿Cuántas semanas?', 'Cambiar de mecanismo', 'Dos fracasos: clozapina', 'Sin respuesta: psiquiatría especializada']
    },
    {
      nombre: 'Clozapina: iniciar y vigilar', color: '#6a5a86',
      definicion: 'El fármaco más eficaz cuando otros dos fallaron. Exige subir despacio y pedir estudios cada semana.',
      fisiopatologia: 'Bloquea poco el receptor D2, así que casi no da rigidez. Pero puede dañar neutrófilos, corazón e intestino.',
      epidemiologia: 'La mitad de las neutropenias aparece en las primeras 18 semanas, con un pico en las primeras 12. La miocarditis se concentra en las primeras 4.',
      factores_riesgo: ['Subir la dosis rápido', 'Valproato al mismo tiempo', 'Fluvoxamina o estrógenos: suben el nivel', 'Obesidad o consumo de alcohol', 'Infección reciente', 'Ascendencia asiática o indígena americana: puede subir más el nivel'],
      clinica: 'Lo común: saliva abundante de noche, sueño, taquicardia, mareo, estreñimiento.',
      criterios_dx: 'Indicada en esquizofrenia <strong>resistente</strong>. También se considera en catatonia crónica leve dentro de la esquizofrenia y cuando la discinesia o distonía tardía acompaña a una esquizofrenia resistente.',
      laboratorio: '<strong>Antes</strong>: biometría, troponina ultrasensible, proteína C reactiva, signos vitales y electrocardiograma. <strong>Semanas 1 a 4</strong>: biometría, troponina y proteína C reactiva cada semana; electrocardiograma cada 2 semanas; pulso y temperatura 2 veces por semana. Los neutrófilos siguen después, según el programa local.',
      dx_diferencial: 'Taquicardia al subir la dosis: suele ser pasajera, pero con fiebre, dolor de pecho o disnea hay que buscar miocarditis.',
      tx_medico: 'Explicar qué síntomas obligan a llamar: fiebre, dolor de pecho, falta de aire, no evacuar.',
      tx_farmacologico: 'Empezar con <strong>12.5 mg al día</strong>. La mayoría de los expertos prefiere llegar a <strong>50 mg el día 7</strong> y a <strong>100 a 125 mg el día 14</strong>. Más lento si toma valproato o fluvoxamina, o si tiene obesidad, enfermedad cardiaca o infección crónica. Si se añade una benzodiazepina, despacio y con signos vitales: hay casos raros de paro.',
      criterios_uci: 'Fiebre, dolor de pecho, disnea, síncope, convulsión, abdomen distendido.',
      criterios_tips: 'Tras una infección, esperar 2 a 3 semanas sin fiebre antes de iniciarla; tras una vacuna de ARN mensajero, al menos 4 semanas.',
      criterios_trasplante: 'Iniciar metformina junto con la clozapina para frenar el aumento de peso, si no hay contraindicación.',
      pronostico: 'Dejarla de golpe puede causar catatonia. Si eso pasa, se reinicia cuando se pueda.',
      algoritmo: ['Dos fracasos comprobados', 'Electrocardiograma, troponina, biometría', '12.5 mg', 'Subir despacio', 'Estudios cada semana', 'Preguntar si evacúa', 'Metformina desde el inicio']
    },
    {
      nombre: 'Clozapina con fiebre o dolor de pecho', color: '#9a3a3a',
      definicion: 'Fiebre en quien toma clozapina son tres preguntas a la vez: ¿neutrófilos?, ¿corazón?, ¿síndrome neuroléptico maligno?',
      epidemiologia: 'Miocarditis: 0.7 % en un metaanálisis y hasta 8.5 % donde se busca en todos. Muere de 21 a 50 % de los casos reportados.',
      factores_riesgo: ['Primeras 4 semanas', 'Subida rápida', 'Valproato', 'Infección previa'],
      clinica: '<strong>Miocarditis</strong>: fiebre, dolor de pecho o disnea y malestar como de gripe. <strong>Neutropenia grave</strong>: fiebre, a veces sin nada más.',
      criterios_dx: 'Miocarditis: <strong>troponina que sube</strong> más una resonancia cardiaca diagnóstica, o más <strong>dos datos menores</strong>: síntomas, arritmia ventricular o bloqueo nuevo, caída de la función del ventrículo, resonancia sugestiva o strain anormal. Antes se descarta un síndrome coronario y una miocarditis infecciosa. Pide al menos un estudio de imagen del corazón.',
      laboratorio: 'Biometría, troponina, proteína C reactiva, CK y electrocardiograma <strong>el mismo día</strong>. Ecocardiograma o resonancia si la troponina sube. <strong>Neutrófilos</strong>: menos de 1500, o leucocitos menores de 3000: suspender. Menos de 500: aislamiento protector.',
      dx_diferencial: 'Infección común, fiebre benigna por clozapina, embolia pulmonar, infarto. La troponina también sube en sepsis y en daño renal.',
      tx_medico: 'Suspender clozapina ante miocarditis probable o neutropenia por debajo del corte, y avisar a psiquiatría: la psicosis puede regresar. Cardiología o hematología de inmediato.',
      tx_farmacologico: 'Fiebre con neutrófilos menores de 500: <strong>antibiótico de amplio espectro ya</strong>. Hematología valora el factor estimulante de colonias. No reiniciar por tu cuenta.',
      criterios_uci: 'Choque, arritmia ventricular, bloqueo, caída de la fracción de expulsión o sepsis. Se suspende sin esperar resultados.',
      criterios_tips: 'La proteína C reactiva suele subir días antes que la troponina. Sube por muchas cosas, pero es un buen aviso.',
      criterios_trasplante: 'Tras una miocarditis resuelta se puede valorar reiniciar: esperar 8 semanas, fracción de expulsión de 50 % o más, y 6.25 mg el primer día. No, si hubo choque o arritmia ventricular.',
      pronostico: 'Encontrarla temprano cambia el resultado. En una serie británica solo 11 % de las sospechas se confirmó: suspender de más también daña.',
      algoritmo: ['Temperatura, pulso, presión', 'Biometría ya', 'Troponina, proteína C, CK', 'Electrocardiograma', '¿Corte rebasado? Suspender', 'Eco si sube la troponina', 'Avisar a psiquiatría']
    },
    {
      nombre: 'Recaídas e inyectables', color: '#56704a',
      definicion: 'Recaída es que los síntomas vuelven. La causa más común que puedes cambiar es dejar el tratamiento.',
      epidemiologia: 'Un año después de un primer episodio, recayó <strong>54 %</strong> de quienes dejaron el fármaco y <strong>24 %</strong> de quienes siguieron.',
      factores_riesgo: ['Dejar el fármaco', 'Drogas', 'Estrés', 'Críticas y hostilidad en casa', 'Efectos adversos que nadie preguntó'],
      clinica: 'Señales tempranas, propias de cada quien: duerme menos, se aísla, desconfía, deja de bañarse. La familia suele verlas primero.',
      criterios_dx: 'Antes de llamarlo recaída: ¿lo toma?, ¿consume algo?, ¿tiene fiebre, dolor o una enfermedad nueva?',
      laboratorio: 'Drogas en orina, electrolitos y los estudios que pida la exploración.',
      dx_diferencial: 'Delirium, acatisia, abstinencia, catatonia.',
      tx_medico: 'Plan escrito: mis señales, qué hago, a quién llamo. Educar a la persona y a la familia reduce recaídas.',
      tx_farmacologico: 'Mantener el antipsicótico: <strong>al menos 2 años</strong> tras un primer episodio, y continuo en la esquizofrenia establecida. Ofrecer <strong>inyectable de acción prolongada</strong> en mantenimiento, sobre todo si hay olvidos o si lo prefiere. Aripiprazol y paliperidona están entre las opciones. Si decide dejarlo, bajar poco a poco en <strong>3 a 6 meses</strong>.',
      criterios_uci: 'Riesgo para sí o para otros, no come ni bebe, catatonia.',
      criterios_tips: 'En el hospital, pregunta cuándo fue su última inyección. Muchos ingresos la olvidan y el paciente parece «sin tratamiento».',
      criterios_trasplante: 'Si lo suspende, seguimiento 6 a 12 meses más, con regreso rápido si aparece una señal.',
      pronostico: 'De quienes lo dejaron, 46 % no recayó en un año. No sabemos predecir quién será; por eso se decide juntos.',
      algoritmo: ['¿Lo toma?', '¿Drogas?', '¿Enfermedad nueva?', 'Reiniciar o ajustar', 'Ofrecer inyectable', 'Plan de señales', 'Familia, con permiso']
    },
    {
      nombre: 'Agitación: calmar sin dañar', color: '#b5654f',
      definicion: 'Inquietud extrema con riesgo de lastimarse o lastimar. La meta es que esté tranquilo y despierto, no dormido.',
      fisiopatologia: 'Es una señal, como la fiebre. Detrás puede haber miedo, voces, dolor, drogas, hipoxia o hipoglucemia.',
      factores_riesgo: ['Ruido, espera larga, sentirse encerrado', 'Alcohol u otras drogas', 'Violencia previa', 'Ingreso forzado', 'Acatisia'],
      clinica: 'Aviso de que escala: puños cerrados, voz alta, camina sin parar, mirada fija, exige y amenaza.',
      criterios_dx: 'Cuatro preguntas: <strong>¿qué pasa?, ¿desde cuándo?, ¿por qué hoy?, ¿qué lo explica?</strong> Buscar causa médica si tiene 45 años o más, signos vitales alterados, déficit neurológico, golpe en la cabeza, conciencia baja, alucinaciones visuales o es su primera psicosis.',
      laboratorio: 'Glucosa capilar, oxigenación y temperatura en cuanto se pueda. El resto, según la sospecha. Electrocardiograma si va a recibir un inyectable y tiene riesgo cardiaco o no se conoce.',
      dx_diferencial: 'Delirium, abstinencia de alcohol, intoxicación, acatisia, dolor, retención de orina.',
      tx_medico: '<strong>Primero, hablar</strong>: una sola persona, a distancia, frases cortas, sin amenazar, con salida libre para los dos. Ofrecer agua, un lugar tranquilo y opciones reales. <strong>Sujeción</strong>: último recurso, el menor tiempo, en principio no más de 2 horas, con vigilancia cada 15 minutos la primera hora y después cada 30.',
      tx_farmacologico: '<strong>Oral primero</strong>: risperidona 2 a 3 mg u olanzapina 10 mg. <strong>Intramuscular si no acepta</strong>: olanzapina 2.5 a 10 mg; haloperidol 2.5 a 10 mg con prometazina 25 a 50 mg; o midazolam, hasta 15 mg. <strong>No combinar olanzapina intramuscular con benzodiazepinas</strong>: hipotensión y paro respiratorio. Evitar la vía intravenosa.',
      criterios_uci: 'No responde, respira mal, satura bajo, QTc de 500 ms o más.',
      criterios_tips: 'Haloperidol solo da más rigidez. Con alcohol en sangre, evita benzodiazepinas; en la <strong>abstinencia</strong> de alcohol, son lo indicado.',
      criterios_trasplante: 'Signos vitales después de cada dosis. Al calmarse: explorarlo completo y hablar de lo que pasó.',
      pronostico: 'Oral e intramuscular calman de forma parecida. Hablar bien evita muchas inyecciones.',
      algoritmo: ['Lugar seguro y salida libre', 'Una voz, frases cortas', 'Glucosa, oxígeno, temperatura', '¿Delirium o abstinencia?', 'Ofrecer vía oral', 'Intramuscular', 'Sujeción: último recurso']
    },
    {
      nombre: 'Catatonia: el paciente que no se mueve', color: '#5a6480',
      definicion: 'La persona deja de moverse, hablar o comer, adopta posturas, repite o resiste sin motivo. No es solo de la esquizofrenia y <strong>tiene tratamiento</strong>.',
      fisiopatologia: 'Falla el circuito que inicia y detiene el movimiento, con menos efecto del GABA. Por eso mejora con lorazepam.',
      epidemiologia: 'Cerca de 9 % de las personas en servicios de salud mental tiene datos. En hospitales generales, <strong>más de la mitad tiene una enfermedad médica</strong> asociada; en adultos mayores, casi 80 %.',
      factores_riesgo: ['Encefalitis, sobre todo contra NMDA', 'Dejar de golpe clozapina o benzodiazepinas', 'Antipsicótico reciente', 'Depresión o manía grave', 'Lupus, epilepsia, hiponatremia'],
      clinica: 'Mutismo, mirada fija, posturas que sostiene contra la gravedad, flexibilidad como cera, negativismo, repetir palabras o gestos. A veces agitación sin propósito.',
      criterios_dx: '<strong>Tres o más signos</strong>. Si hay duda, <strong>prueba con lorazepam</strong>: 1 a 2 mg intravenoso o intramuscular, o 2 mg por boca. Volver a contar los signos a los 5, 15 o 30 minutos según la vía. Mejorar 50 % apoya el diagnóstico.',
      laboratorio: 'CK, electrolitos, función renal, hierro, drogas en orina. En el primer episodio: resonancia o tomografía, electroencefalograma si puede haber crisis, y considerar anticuerpos contra NMDA en suero y líquido.',
      dx_diferencial: 'Estado epiléptico no convulsivo (puede verse idéntico), Parkinson, delirium hipoactivo, síndrome de enclaustramiento, afasia, síndrome neuroléptico maligno.',
      tx_medico: 'Hablarle como si entendiera todo: muchas veces entiende. Líquidos, nutrición, prevenir trombosis, úlceras, contracturas y broncoaspiración. Tratar la causa.',
      tx_farmacologico: '<strong>Lorazepam</strong>: subir según respuesta. Antes de decir que falló, puede hacer falta llegar a 16 mg al día, vigilando la respiración. Si no basta, <strong>terapia electroconvulsiva</strong>. Suspender o reducir el antipsicótico si pudo causarla. Retirar el lorazepam poco a poco.',
      criterios_uci: '<strong>Catatonia maligna</strong>: fiebre, taquicardia, presión inestable. Suspender todo antagonista de dopamina. Lorazepam desde 8 mg al día y terapia electroconvulsiva si no cede en 48 a 72 horas.',
      criterios_tips: 'Si dejó clozapina, se reinicia y el lorazepam ayuda menos. Si dejó una benzodiazepina, se reinicia.',
      criterios_trasplante: 'Revisar cada día si come, bebe, orina, y cómo están las piernas y la piel.',
      pronostico: 'Responde mejor cuanto antes se trata. La forma maligna mataba a 3 de cada 4; hoy, a cerca de 1 de cada 10.',
      algoritmo: ['¿Tres signos?', 'Temperatura, pulso, CK', '¿Qué dejó o qué empezó?', 'Prueba con lorazepam', 'Buscar causa médica', 'Prevenir trombosis y úlceras', 'Terapia electroconvulsiva si no cede']
    },
    {
      nombre: 'Síndrome neuroléptico maligno', color: '#8c2e3a',
      figura: 'fiebre-rigidez',
      definicion: 'Reacción rara y grave a bloquear la dopamina: <strong>rigidez, fiebre, confusión y signos vitales inestables</strong>.',
      fisiopatologia: 'Falta el efecto de la dopamina de forma brusca. El músculo rígido produce calor y el cuerpo no lo pierde. El músculo se rompe y daña el riñón.',
      epidemiologia: 'De 2 a 3 por cada 10 000 en reportes recientes. Dos tercios aparecen en las primeras 1 a 2 semanas de iniciar el fármaco.',
      factores_riesgo: ['Subir rápido o dar dosis altas', 'Vía parenteral', 'Haloperidol y otros potentes', 'Deshidratación, agitación, sujeción', 'Catatonia previa', 'Suspender de golpe un antiparkinsoniano'],
      clinica: 'Rigidez generalizada, fiebre, sudor, taquicardia, presión que sube y baja, mutismo o confusión. Con los atípicos puede haber poca rigidez o poca fiebre. También lo causa la <strong>metoclopramida</strong>.',
      criterios_dx: 'Es clínico y <strong>de exclusión</strong>: antagonista de dopamina reciente más rigidez, fiebre, conciencia alterada e inestabilidad autonómica. <strong>Leve</strong>: menos de 38 °C y pulso menor de 100. <strong>Moderado</strong>: 38 a 40 °C y 100 a 120. <strong>Grave</strong>: más de 40 °C y más de 120.',
      laboratorio: 'CK, creatinina, potasio, biometría, función hepática, hierro sérico y orina. Lo esperado: CK alta, leucocitosis y hierro bajo; ninguno es específico. Buscar infección siempre: cultivos y punción lumbar si hay duda.',
      dx_diferencial: 'Síndrome serotoninérgico (sacudidas musculares, reflejos vivos, diarrea), sepsis, meningitis, catatonia maligna, golpe de calor, hipertermia maligna, abstinencia.',
      tx_medico: '<strong>Suspender el antipsicótico y todo antagonista de dopamina</strong>. Líquidos intravenosos, enfriar, vigilar potasio, riñón, vía aérea y deglución, y prevenir trombosis. Con esto, la mayoría se recupera en 7 a 10 días.',
      tx_farmacologico: '<strong>Leve</strong>: probar lorazepam. <strong>Moderado</strong>: lorazepam y considerar bromocriptina o amantadina. <strong>Grave</strong>: añadir dantroleno. Dantroleno <strong>no</strong> se junta con verapamilo ni diltiazem: colapso e hiperpotasemia. Si no cede en 2 a 3 días, terapia electroconvulsiva. La guía británica pide suspender anticolinérgicos; la japonesa avisa que retirarlos puede empeorar el cuadro: decidirlo con psiquiatría.',
      criterios_uci: 'Todo caso moderado o grave, CK muy alta, falla renal, hiperpotasemia o dificultad para respirar.',
      criterios_tips: 'Lo más peligroso es dar más haloperidol porque «sigue agitado y rígido». Evitar succinilcolina si hay rabdomiólisis.',
      criterios_trasplante: 'Esperar <strong>al menos 2 semanas</strong> tras resolverse para reiniciar, con otro atípico, dosis baja y subida lenta. No usar inyectable de acción prolongada.',
      pronostico: 'Muere menos de 10 %. Al reiniciar, cerca de 30 % puede repetirlo.',
      algoritmo: ['¿Antagonista de dopamina?', 'Suspenderlo', 'CK, potasio, creatinina', 'Líquidos y enfriar', 'Buscar infección', 'Lorazepam; según gravedad, más', 'Reiniciar tras 2 semanas']
    },
    {
      nombre: 'Efectos motores: de días a meses', color: '#7a5a3a',
      figura: 'efectos-motores',
      definicion: 'Cuatro cuadros por bloquear la dopamina: distonía aguda, acatisia, parkinsonismo y discinesia tardía. Cada uno se trata distinto.',
      epidemiologia: 'Discinesia tardía: 6.5 % por año con los antiguos y 2.6 % con los atípicos. Acatisia con haloperidol: cerca de 40 %.',
      factores_riesgo: ['Hombre joven: distonía', 'Adulto mayor: parkinsonismo', 'Dosis alta', 'Antipsicóticos antiguos', 'Parkinsonismo previo: discinesia tardía'],
      clinica: '<strong>Distonía</strong>: en los primeros 3 días, cuello torcido u ojos hacia arriba, con dolor. <strong>Acatisia</strong>: no puede estar quieto. <strong>Parkinsonismo</strong>: en semanas, rígido, lento, de los dos lados. <strong>Discinesia tardía</strong>: tras meses, movimientos de boca, lengua y manos.',
      criterios_dx: 'Se diagnostican viendo a la persona. En cada visita: que extienda los brazos, camine, abra la boca y se siente dos minutos. En la acatisia, preguntar <strong>«¿siente que no puede quedarse quieto?»</strong>.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Agitación por psicosis, ansiedad, Parkinson, enfermedad de Wilson, crisis epiléptica, convulsión focal, síndrome neuroléptico maligno.',
      tx_medico: '<strong>Bajar la dosis o cambiar a uno con menos riesgo</strong> es el primer paso en los cuatro. En la distonía aguda, además, tratar ya.',
      tx_farmacologico: '<strong>Distonía</strong>: anticolinérgico (biperideno) o prometazina, intramuscular u oral. <strong>Acatisia</strong>: propranolol o mirtazapina a dosis baja; los anticolinérgicos no han mostrado utilidad. <strong>Parkinsonismo</strong>: anticolinérgico solo si no hay otra salida y por poco tiempo. <strong>Discinesia tardía</strong>: valbenazina o deutetrabenazina. Las guías leídas no dan dosis.',
      criterios_uci: 'Distonía de laringe: estridor o voz ahogada. Vía aérea y anticolinérgico de inmediato.',
      criterios_tips: 'La acatisia aumenta el riesgo de suicidio. Se confunde con ansiedad, se sube el antipsicótico y empeora.',
      criterios_trasplante: 'No dejar anticolinérgicos para siempre: dan confusión, estreñimiento y peor memoria.',
      pronostico: 'Los tres primeros suelen ceder. La discinesia tardía puede ser <strong>irreversible</strong>: hay que buscarla pronto.',
      algoritmo: ['¿Cuándo empezó el fármaco?', '¿Días, semanas o meses?', 'Mirar boca, manos y marcha', '¿Fiebre? CK', 'Bajar o cambiar', 'Fármaco específico', 'Revisar en días']
    },
    {
      nombre: 'Peso, glucosa y prolactina', color: '#8a6a2e',
      definicion: 'Los daños que más años de vida quitan. Son previsibles, y vigilarlos es tarea del internista.',
      fisiopatologia: 'El bloqueo de receptores de histamina y serotonina aumenta el hambre. El bloqueo de dopamina en la hipófisis sube la prolactina.',
      epidemiologia: 'La diferencia de vida con la población general es de 15 a 20 años; la mayor parte se debe a enfermedad cardiometabólica.',
      factores_riesgo: ['Clozapina y olanzapina: peso y glucosa', 'Risperidona y paliperidona: prolactina', 'Joven o primer antipsicótico', 'Tabaco, sedentarismo, mala dieta'],
      clinica: 'Hambre que no para, ropa que ya no queda. Prolactina alta: sin menstruación, secreción por el pezón, menos deseo, disfunción eréctil. Casi nadie lo cuenta si no preguntas.',
      criterios_dx: 'Comparar siempre con el valor de antes del fármaco. Prolactina alta sin síntomas no obliga a cambiar; con síntomas o por mucho tiempo, sí se trata, porque baja la masa ósea.',
      laboratorio: '<strong>Antes</strong>: peso, IMC, HbA1c, lípidos, prolactina. <strong>Primeras 4 semanas</strong>: peso. <strong>3 meses</strong>: glucosa, lípidos y prolactina. <strong>Después</strong>: cada 6 a 12 meses. Prolactina cada año si el fármaco la sube.',
      dx_diferencial: 'Prolactina alta: embarazo, hipotiroidismo, prolactinoma, metoclopramida.',
      tx_medico: 'Dieta, ejercicio y apoyo <strong>desde el primer día</strong>, no cuando ya subió 10 kilos. Combinados funcionan mejor que por separado. Ayudar a dejar de fumar.',
      tx_farmacologico: '<strong>Metformina</strong> al iniciar clozapina u olanzapina, o pronto si sube de peso con otro. No, si hay daño renal que la contraindique; vigilar B12. Se puede valorar un agonista de GLP-1. Cambiar a un fármaco más neutro, como aripiprazol, puede bajar peso y colesterol. Prolactina con síntomas: cambiar, o añadir aripiprazol si no se puede cambiar.',
      criterios_uci: 'Sed, orina abundante, vómito o somnolencia: glucosa de inmediato. Puede debutar con cetoacidosis.',
      criterios_tips: 'Bajar la dosis no baja el peso. La guía japonesa no recomienda metformina ni aripiprazol añadido para esto; la de 2026 sí.',
      criterios_trasplante: 'Vacunas, tamizajes de cáncer y dentista: reciben menos de lo que les toca.',
      pronostico: 'Prevenir es más fácil que revertir: la baja de peso con dieta y ejercicio suele ser modesta.',
      algoritmo: ['Peso y HbA1c antes', 'Fármaco de menor riesgo', 'Dieta y ejercicio desde el inicio', 'Metformina con clozapina u olanzapina', 'Peso a las 4 semanas', 'Laboratorio a los 3 meses', 'Preguntar por menstruación y sexo']
    },
    {
      nombre: 'QT, estreñimiento y sodio bajo', color: '#3f6b7a',
      definicion: 'Tres problemas que pasan desapercibidos y pueden matar: arritmia, íleo e intoxicación por agua.',
      fisiopatologia: 'El efecto anticolinérgico frena el intestino hasta dilatarlo. Beber litros de agua diluye el sodio.',
      epidemiologia: 'Estreñimiento con clozapina: cerca de 30 %. En hospitales psiquiátricos, 10 a 20 % bebe de más y 3 a 4 % llega a intoxicarse con agua.',
      factores_riesgo: ['QT: mujer, edad, potasio o magnesio bajos, cardiopatía, varios fármacos, vía intravenosa', 'Intestino: clozapina y anticolinérgicos juntos', 'Agua: bebe todo el día, a escondidas o del grifo'],
      clinica: 'QT: síncope o palpitaciones, o nada. Íleo: distensión, vómito, dolor que a veces no refiere. Agua: náusea, confusión, crisis convulsiva; sube varios kilos en el día.',
      criterios_dx: '<strong>QTc de 500 ms o más</strong>: cardiología de inmediato. Preguntar en cada visita cuántos días lleva sin evacuar. Pensar en intoxicación por agua ante sodio bajo con confusión o convulsión.',
      laboratorio: 'Electrocardiograma antes, con dosis de tratamiento y al menos una vez al año. Potasio y magnesio. Sodio y osmolaridad ante confusión o convulsión. Radiografía o tomografía si hay distensión.',
      dx_diferencial: 'Sodio bajo por antidepresivo, tiazida o secreción inadecuada. Estreñimiento por cáncer de colon o hipotiroidismo.',
      tx_medico: 'Quitar lo que suma: otro fármaco que alargue el QT, anticolinérgicos que sobran. Caminar, líquidos y fibra.',
      tx_farmacologico: '<strong>QT</strong>: bajar o cambiar el antipsicótico, corregir potasio y magnesio. <strong>Estreñimiento</strong>: polietilenglicol, lactulosa o picosulfato. <strong>Exceso de agua</strong>: mantener un atípico; si es resistente, clozapina. Ningún otro fármaco tiene respaldo.',
      criterios_uci: 'Síncope, QTc de 500 ms o más, abdomen distendido con vómito, convulsión con sodio bajo.',
      criterios_tips: 'Toda clozapina lleva un plan contra el estreñimiento. El íleo puede terminar en sepsis.',
      criterios_trasplante: 'Revisar la lista completa de fármacos en cada ingreso. En quien bebe de más, vigilar el agua y el peso durante el día.',
      pronostico: 'Se previenen casi siempre si alguien pregunta y pide el electrocardiograma.',
      algoritmo: ['Lista de fármacos', 'Electrocardiograma', 'Potasio y magnesio', '¿Cuándo evacuó?', '¿Cuánta agua bebe?', 'Sodio si está confuso', 'Quitar lo que sobra']
    },
    {
      nombre: 'Suicidio, depresión y sustancias', color: '#7a4a5a',
      definicion: 'Lo que acompaña a la psicosis y muchas veces nadie pregunta, porque «es parte de la esquizofrenia».',
      epidemiologia: 'De <strong>5 a 10 %</strong> muere por suicidio. Más de 30 % tiene depresión mayor, casi 40 % un trastorno de ansiedad y un tercio, consumo problemático de sustancias.',
      factores_riesgo: ['Intentos previos', 'Depresión', 'Acatisia', 'Alcohol y otras drogas', 'Enfermedad física', 'Suicidio en la familia'],
      clinica: 'Depresión: tristeza, culpa, desesperanza, insomnio. Síntoma negativo: indiferencia, sin tristeza. Preguntar por alcohol, cannabis, cristal y tabaco.',
      criterios_dx: 'Preguntar directo por <strong>ideas, plan, intención y acceso a medios</strong>. En quien tiene psicosis, las ideas de suicidio inclinan a hospitalizar. Preguntar también qué le dicen las voces.',
      laboratorio: 'Ningún factor ni análisis predice por sí solo quién se suicidará. Tras una sobredosis: electrocardiograma y paracetamol.',
      dx_diferencial: 'Síntomas negativos, rigidez por el fármaco, sedación, hipotiroidismo, anemia, duelo.',
      tx_medico: 'No dejarlo solo si hay plan o intención. Plan de seguridad por escrito, casa sin medios y cita en días. En México, <strong>Línea de la Vida: 800 911 2000</strong>, las 24 horas.',
      tx_farmacologico: 'Primero, tratar bien la psicosis y quitar la acatisia. <strong>Depresión</strong>: la guía de 2026 recomienda ofrecer un antidepresivo; la japonesa no. El beneficio es pequeño, sin uno mejor que otro. <strong>Tabaco</strong>: vareniclina, bupropión o nicotina, más apoyo; vareniclina no empeoró lo psiquiátrico. <strong>Resistente con riesgo de suicidio</strong>: con clozapina hubo menos hospitalizaciones por ese riesgo que con olanzapina.',
      criterios_uci: 'Plan, intención, intento reciente o voces que ordenan matarse: psiquiatría hoy.',
      criterios_tips: 'Si deja de fumar, puede subir el nivel de clozapina: avisar a psiquiatría antes.',
      criterios_trasplante: 'Contacto en los primeros días tras el alta y cita en menos de 1 semana.',
      pronostico: 'Mejorar la psicosis, la depresión y el consumo reduce el riesgo. Los días después del alta son los más peligrosos.',
      algoritmo: ['Preguntar por suicidio', '¿Voces que ordenan?', '¿Acatisia?', '¿Depresión o negativos?', '¿Qué consume?', 'Plan de seguridad', 'Cita en días']
    },
    {
      nombre: 'Terapia, familia y vida diaria', color: '#5b7a5a',
      definicion: 'Lo que el fármaco no arregla: estudiar, trabajar, tener amigos, entender lo que pasa.',
      epidemiologia: 'En Australia, quien cuida a un familiar con enfermedad mental dedica unas 40 horas por semana.',
      clinica: 'Preguntar qué quiere recuperar. Suele ser trabajo, pareja o vivir solo, no «que se quiten las voces».',
      criterios_dx: 'Para todos: <strong>psicoeducación, terapia cognitivo-conductual para psicosis y plan contra recaídas</strong>. Si hay fallas de memoria o atención: rehabilitación cognitiva. Si los síntomas persisten: terapia metacognitiva.',
      dx_diferencial: 'La sedación, la depresión o demasiados anticolinérgicos pueden parecer «falta de ganas».',
      tx_medico: '<strong>Ejercicio supervisado</strong>, moderado o intenso: mejora síntomas negativos, cognición y calidad de vida. Terapia para el insomnio. Incluir a la familia <strong>con permiso de la persona</strong>: reduce recaídas y desgasta menos a quien cuida.',
      tx_farmacologico: 'Ningún fármaco trata bien la cognición. Revisar si sobran anticolinérgicos o benzodiazepinas, que no ayudan y la pueden empeorar.',
      criterios_uci: 'Violencia en casa, abandono o cuidador rebasado: trabajo social hoy.',
      criterios_tips: 'Si no autoriza hablar con su familia, aún puedes <strong>escucharla</strong> y darle información general.',
      criterios_trasplante: 'Repartir tareas: quién ve el corazón, quién la psicosis, quién la receta.',
      pronostico: 'El efecto de cada terapia es pequeño o moderado. Juntas, y desde el inicio, suman.',
      algoritmo: ['¿Qué quiere recuperar?', 'Explicar la enfermedad', 'Terapia para psicosis', 'Ejercicio', 'Familia, con permiso', 'Trabajo o escuela', 'Revisar cada visita']
    },
    {
      nombre: 'Embarazo y lactancia', color: '#8a5a7a',
      definicion: 'Suspender por miedo suele ser lo más riesgoso: una recaída daña a la madre y al bebé.',
      epidemiologia: 'En los estudios revisados, el antipsicótico al inicio del embarazo no aumentó las malformaciones mayores.',
      factores_riesgo: ['Olanzapina o quetiapina: diabetes gestacional', 'Varios psicofármacos a la vez', 'Dejar el tratamiento de golpe', 'Primeras semanas tras el parto'],
      clinica: 'Preguntar por planes de embarazo y anticoncepción a toda mujer en edad fértil. Al cambiar de un fármaco que sube la prolactina, puede volver la fertilidad.',
      criterios_dx: 'Prueba de embarazo antes de iniciar. Sin menstruación no es siempre la prolactina: descartar embarazo.',
      laboratorio: 'Buscar <strong>diabetes gestacional</strong>, sobre todo con olanzapina o quetiapina. Vigilar peso y presión.',
      dx_diferencial: 'Confusión o psicosis de inicio brusco: también eclampsia, trombosis venosa cerebral, encefalitis.',
      tx_medico: 'Plan escrito con obstetricia, psiquiatría y pediatría. Avisar al hospital del parto qué toma.',
      tx_farmacologico: '<strong>Continuar el antipsicótico que le funciona</strong>. La guía japonesa apoya mantenerlo también en la lactancia. Agitación: primero hablar; si hace falta, haloperidol solo.',
      criterios_uci: 'Psicosis después del parto: urgencia por riesgo para la madre y el bebé.',
      criterios_tips: 'El recién nacido puede tener temblor, somnolencia o problemas para comer. Suele ceder con cuidados.',
      criterios_trasplante: 'Cita en la primera semana tras el parto. Si también toma valproato, planear el cambio antes del embarazo.',
      pronostico: 'Con tratamiento y seguimiento, hay menos recaídas y hospitalizaciones.',
      algoritmo: ['Anticoncepción o plan', 'Prueba de embarazo', 'No suspender de golpe', 'Un solo fármaco', 'Glucosa', 'Avisar al hospital', 'Cita temprana tras el parto']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una persona con esquizofrenia ingresada por neumonía necesita lo mismo que cualquiera, más esta lista.',
    parametros: [
      'Qué antipsicótico toma, a qué dosis y última inyección',
      'Clozapina: cuándo fue la última toma; si pasó tiempo sin ella, hablar con psiquiatría antes de darla',
      'Temperatura, pulso y rigidez cada día',
      'Electrocardiograma, potasio y magnesio',
      'Días sin evacuar',
      'Peso, glucosa y lípidos',
      'Sodio y cuánta agua bebe',
      'Inquietud, movimientos de boca y manos',
      'Ánimo e ideas de suicidio'
    ],
    criterios_uci_general: 'Fiebre con rigidez, neutrófilos bajos, dolor de pecho con clozapina, QTc de 500 ms o más, íleo, convulsión, agitación que no cede.',
    criterios_tips_general: 'Llamar a psiquiatría: primer episodio, resistencia, catatonia, riesgo de suicidio, o antes de suspender o cambiar un antipsicótico.',
    criterios_trasplante_general: 'Al alta: misma receta de antipsicótico o cambio explicado, cita con fecha, próxima inyección anotada y un médico responsable de lo físico.',
    prevencion: '<strong>No suspender el antipsicótico al ingreso</strong> sin una razón. <strong>Evitar metoclopramida</strong>. <strong>Peso y glucosa desde el primer día</strong>. <strong>Preguntar por tabaco, vacunas y tamizajes</strong>: es donde más años de vida se ganan.'
  }
};

export const compCites = {
  'Reconocer la psicosis': { fisiopatologia: [7], epidemiologia: [1, 7], factores_riesgo: [7], clinica: [1, 7], criterios_dx: [1, 7], laboratorio: [1], tx_farmacologico: [2, 7], pronostico: [7] },
  'Primer episodio: qué estudiar': { epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [2] },
  'Psicosis por enfermedad o drogas': { fisiopatologia: [7], factores_riesgo: [1, 5], clinica: [5], criterios_dx: [5], laboratorio: [1, 5], dx_diferencial: [3, 5], tx_medico: [6], tx_farmacologico: [6], pronostico: [6] },
  'Elegir el antipsicótico': { definicion: [1], fisiopatologia: [7], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 2], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'No mejora: qué revisar': { epidemiologia: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1, 2], criterios_trasplante: [1, 2], pronostico: [1] },
  'Clozapina: iniciar y vigilar': { fisiopatologia: [2, 7], epidemiologia: [2, 4], factores_riesgo: [4], clinica: [2], criterios_dx: [1, 2, 3], laboratorio: [4], dx_diferencial: [4], tx_farmacologico: [2, 3, 4], criterios_tips: [4], criterios_trasplante: [1], pronostico: [3] },
  'Clozapina con fiebre o dolor de pecho': { definicion: [2], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [2, 4], dx_diferencial: [2, 4], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [4] },
  'Recaídas e inyectables': { epidemiologia: [2], factores_riesgo: [7], tx_medico: [1], tx_farmacologico: [1, 2], criterios_dx: [1], laboratorio: [1], criterios_trasplante: [1], pronostico: [2] },
  'Agitación: calmar sin dañar': { factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5, 6], dx_diferencial: [5], tx_medico: [5], tx_farmacologico: [2, 6], criterios_tips: [2, 6], criterios_trasplante: [6], pronostico: [2] },
  'Catatonia: el paciente que no se mueve': { fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [2, 3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], pronostico: [3] },
  'Síndrome neuroléptico maligno': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [2, 3], clinica: [2, 3], criterios_dx: [2, 3], laboratorio: [2, 3], dx_diferencial: [3], tx_medico: [2, 3], tx_farmacologico: [2, 3], criterios_tips: [3], criterios_trasplante: [2, 3], pronostico: [3] },
  'Efectos motores: de días a meses': { epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [1, 2], criterios_tips: [2], criterios_trasplante: [1, 2], pronostico: [2] },
  'Peso, glucosa y prolactina': { fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [2], criterios_trasplante: [1], pronostico: [1] },
  'QT, estreñimiento y sodio bajo': { fisiopatologia: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2] },
  'Suicidio, depresión y sustancias': { epidemiologia: [1, 7], factores_riesgo: [2, 8], criterios_dx: [8, 9], laboratorio: [8], tx_medico: [9], tx_farmacologico: [1, 2, 9] },
  'Terapia, familia y vida diaria': { epidemiologia: [1], criterios_dx: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 2], pronostico: [1] },
  'Embarazo y lactancia': { epidemiologia: [2], factores_riesgo: [2], criterios_dx: [1], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2, 6], criterios_tips: [2], pronostico: [2] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Rígido, con fiebre y CK alta, después de haloperidol', p: 'Síndrome neuroléptico maligno', desc: 'Suspender ya. No dar otra dosis porque «sigue agitado».' },
  { s: 'Sacudidas, reflejos muy vivos y diarrea con un antidepresivo', p: 'Síndrome serotoninérgico', desc: 'En el neuroléptico maligno domina la rigidez pareja.' },
  { s: 'Cuello torcido y ojos hacia arriba al segundo día', p: 'Distonía aguda', desc: 'Anticolinérgico. Si hay estridor, vía aérea primero.' },
  { s: 'Camina sin parar y dice que no aguanta estar sentado', p: 'Acatisia', desc: 'Más antipsicótico la empeora. Aumenta el riesgo de suicidio.' },
  { s: 'Mueve la lengua y los labios sin darse cuenta', p: 'Discinesia tardía', desc: 'Después de meses de tratamiento. Puede ser irreversible.' },
  { s: 'Mudo, mantiene el brazo donde lo dejas', p: 'Catatonia', desc: 'Buscar causa médica y probar con lorazepam.' },
  { s: 'Voces, fiebre y crisis convulsiva en dos semanas', p: 'Encefalitis autoinmune', desc: 'Anticuerpos contra NMDA en suero y líquido.' },
  { s: 'Clozapina, abdomen distendido y vómito', p: 'Íleo', desc: 'Puede doler poco y terminar en sepsis.' }
];

export const escalaRefs = {
  'Primera psicosis: ¿qué estudiar? (calculadora disponible)': [1, 5],
  'No mejora: ¿cuál es el siguiente paso? (calculadora disponible)': [1, 2],
  'Alarma con clozapina (calculadora disponible)': [2, 4],
  'Gravedad del síndrome neuroléptico maligno (calculadora disponible)': [3]
};
export const escalaCalc = {
  'Primera psicosis: ¿qué estudiar? (calculadora disponible)': 'psicosisEstudio',
  'No mejora: ¿cuál es el siguiente paso? (calculadora disponible)': 'antipsicoticoPaso',
  'Alarma con clozapina (calculadora disponible)': 'clozapinaAlarma',
  'Gravedad del síndrome neuroléptico maligno (calculadora disponible)': 'snmGravedad'
};

export const compGroups = [
  { title: 'Reconocer', items: ['Reconocer la psicosis', 'Primer episodio: qué estudiar', 'Psicosis por enfermedad o drogas'] },
  { title: 'Tratar', items: ['Elegir el antipsicótico', 'No mejora: qué revisar', 'Clozapina: iniciar y vigilar', 'Recaídas e inyectables', 'Terapia, familia y vida diaria'] },
  { title: 'Urgencias', items: ['Agitación: calmar sin dañar', 'Catatonia: el paciente que no se mueve', 'Síndrome neuroléptico maligno', 'Clozapina con fiebre o dolor de pecho', 'Suicidio, depresión y sustancias'] },
  { title: 'Cuidar el cuerpo', items: ['Efectos motores: de días a meses', 'Peso, glucosa y prolactina', 'QT, estreñimiento y sodio bajo', 'Embarazo y lactancia'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cuatro grupos: reconocer, tratar, urgencias y cuidar el cuerpo. Si solo hay tiempo para una, «Síndrome neuroléptico maligno».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Se diagnostica con la historia y el tiempo. Los estudios buscan otra causa y dejan el punto de partida para vigilar el fármaco.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Etapas y gravedad' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Delirios o alucinaciones', color: '#4a5f7a', target: 'definicion' },
  branches: [
    { title: '¿Hay otra causa?', sub: 'Fiebre, confusión, drogas', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Sí', sub: 'Tratar la causa', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Estudios básicos', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: 'Tratar', sub: 'Un solo antipsicótico', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Responde', sub: 'Al menos 2 años', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Dos fracasos', sub: 'Clozapina', color: '#6a5a86', target: 'clasificacion' }
    ] },
    { title: 'Vigilar el daño', sub: 'En cada visita', color: '#8a6a2e', target: 'seguimiento', leaves: [
      { title: 'Hoy', sub: 'Fiebre, rigidez, QT', color: '#b5654f', target: 'complicaciones' },
      { title: 'A largo plazo', sub: 'Peso, glucosa, tabaco', color: '#8a6a2e', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 5], laboratorio: [1], no_invasivos: [1, 2, 3], imagen: [1] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const caja = (x, y, w, h, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>` : ''}`;
const flecha = (x1, y1, x2, y2, c = 'var(--ink-dim)', w = 1.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
};
const fila = (i, dato, izq, der) => {
  const y = 50 + i * 40;
  return `
  ${i % 2 ? '' : `<rect x="4" y="${y}" width="472" height="40" fill="var(--line)" opacity="0.35"/>`}
  <text x="12" y="${y + 25}" font-size="13" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="222" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${izq}</text>
  <text x="392" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${der}</text>`;
};
const motor = (i, cuando, nombre, ve, hace, color) => {
  const y = 8 + i * 82;
  return `
  <rect x="6" y="${y}" width="112" height="70" rx="8" fill="${color}" opacity="0.28" stroke="${color}" stroke-width="2"/>
  <text x="62" y="${y + 40}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${cuando}</text>
  <text x="132" y="${y + 20}" font-size="15" font-weight="700" fill="var(--ink)">${nombre}</text>
  <text x="132" y="${y + 41}" font-size="13" fill="var(--ink)">${ve}</text>
  <text x="132" y="${y + 61}" font-size="13" fill="var(--ink-dim)">${hace}</text>`;
};

export const figuras = {
  'ventana-d2': {
    titulo: 'La dosis correcta: ni poco ni de más',
    fuente: 'McCutcheon y colaboradores, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="vd-title vd-desc">
      <title id="vd-title">Ocupación del receptor D2 y efecto del antipsicótico</title>
      <desc id="vd-desc">Curva que sube con la dosis. Por debajo de 60 por ciento de ocupación el efecto es insuficiente; entre 60 y 80 por ciento está la ventana útil; por arriba de 80 por ciento aumentan los efectos motores. La clozapina y los agonistas parciales son la excepción.</desc>
      <rect x="62" y="20" width="406" height="46" fill="${ROJO}" opacity="0.28"/>
      <rect x="62" y="66" width="406" height="46" fill="${VERDE}" opacity="0.32"/>
      <rect x="62" y="112" width="406" height="138" fill="var(--line)" opacity="0.3"/>
      <path d="M62 250 C120 118 190 72 468 32" fill="none" stroke="${AZUL}" stroke-width="4"/>
      <line x1="62" y1="16" x2="62" y2="250" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <line x1="62" y1="250" x2="470" y2="250" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <text x="54" y="71" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">80 %</text>
      <text x="54" y="117" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">60 %</text>
      <text x="72" y="48" font-size="13.5" font-weight="700" fill="var(--ink)">Rigidez y acatisia</text>
      <text x="458" y="95" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Ventana útil</text>
      <text x="458" y="180" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Efecto insuficiente</text>
      <text x="266" y="270" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Dosis, de menor a mayor</text>
      <text x="240" y="292" text-anchor="middle" font-size="13" fill="var(--ink)">Receptores D2 ocupados. Excepción: clozapina</text>
    </svg>`
  },
  'escalera': {
    titulo: 'No mejora: el siguiente paso',
    fuente: 'Guía de Australia y Nueva Zelanda, 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 344" role="img" aria-labelledby="es-title es-desc">
      <title id="es-title">Pasos cuando el antipsicótico no funciona</title>
      <desc id="es-desc">Primer antipsicótico. Antes de cambiar, comprobar que lo toma, la dosis y las drogas. Sin respuesta a las 2 semanas o parcial a las 2 a 4 semanas con dosis máxima, pasar a un segundo con otro mecanismo. Si también falla, clozapina. Si no basta, terapia electroconvulsiva u otro añadido, con psiquiatría especializada.</desc>
      ${caja(110, 6, 260, 52, 'Primer antipsicótico', 'dosis baja, subir despacio', VERDE)}
      ${flecha(240, 60, 240, 92)}
      <text x="252" y="82" font-size="13" fill="var(--ink)">nada en 2 semanas</text>
      <rect x="60" y="96" width="360" height="52" rx="8" fill="${AMBAR}" opacity="0.28" stroke="${AMBAR}" stroke-width="2"/>
      <text x="240" y="117" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">¿Lo toma? ¿Dosis? ¿Drogas?</text>
      <text x="240" y="138" text-anchor="middle" font-size="13" fill="var(--ink)">Resolver esto antes de cambiar</text>
      ${flecha(240, 150, 240, 176)}
      ${caja(110, 180, 260, 52, 'Segundo, otro mecanismo', 'u ofrecer inyectable', AZUL)}
      ${flecha(240, 234, 240, 264)}
      <text x="252" y="255" font-size="13" fill="var(--ink)">dos fracasos</text>
      <rect x="110" y="268" width="260" height="40" rx="8" fill="${ROJO}" opacity="0.3" stroke="${ROJO}" stroke-width="2"/>
      <text x="240" y="294" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--ink)">Clozapina</text>
      <text x="240" y="332" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Un tercer intento igual solo pierde tiempo</text>
    </svg>`
  },
  'fiebre-rigidez': {
    titulo: 'Fiebre y rigidez: ¿neuroléptico o serotonina?',
    fuente: 'Rogers y colaboradores, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 340" role="img" aria-labelledby="fr-title fr-desc">
      <title id="fr-title">Síndrome neuroléptico maligno comparado con síndrome serotoninérgico</title>
      <desc id="fr-desc">Neuroléptico maligno: antipsicótico o metoclopramida, rigidez pareja. Serotoninérgico: antidepresivo o litio, sacudidas musculares, reflejos muy vivos y diarrea. En los dos: suspender el fármaco, enfriar, dar líquidos y buscar infección.</desc>
      <rect x="138" y="6" width="168" height="38" rx="8" fill="${ROJO}" opacity="0.3" stroke="${ROJO}" stroke-width="2"/>
      <text x="222" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Neuroléptico</text>
      <rect x="312" y="6" width="164" height="38" rx="8" fill="${AZUL}" opacity="0.3" stroke="${AZUL}" stroke-width="2"/>
      <text x="394" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Serotoninérgico</text>
      ${fila(0, 'Causa', 'antipsicótico', 'antidepresivo')}
      ${fila(1, 'También', 'metoclopramida', 'litio')}
      ${fila(2, 'Músculo', 'rigidez pareja', 'sacudidas')}
      ${fila(3, 'Reflejos', 'no es lo típico', 'muy vivos')}
      ${fila(4, 'Intestino', 'no es lo típico', 'diarrea')}
      <text x="240" y="278" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">En los dos: suspender la causa</text>
      <text x="240" y="302" text-anchor="middle" font-size="13.5" fill="var(--ink)">Enfriar, líquidos, CK, potasio y riñón</text>
      <text x="240" y="326" text-anchor="middle" font-size="13.5" fill="var(--ink)">Buscar sepsis y meningitis siempre</text>
    </svg>`
  },
  'efectos-motores': {
    titulo: 'Efectos motores: cuándo aparecen y qué hacer',
    fuente: 'Guías japonesa, 2022, y de Australia y Nueva Zelanda, 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 360" role="img" aria-labelledby="em-title em-desc">
      <title id="em-title">Los cuatro efectos motores de los antipsicóticos</title>
      <desc id="em-desc">Distonía aguda, en los primeros 3 días: cuello torcido, ojos arriba; anticolinérgico. Acatisia, al iniciar o subir la dosis: no puede estar quieto; bajar la dosis o propranolol. Parkinsonismo, en semanas: rígido y lento de los dos lados; bajar o cambiar. Discinesia tardía, en meses: movimientos de boca y lengua; bajar o cambiar, valbenazina.</desc>
      ${motor(0, '3 días', 'Distonía aguda', 'Cuello torcido, ojos hacia arriba, dolor', 'Anticolinérgico hoy. Estridor: vía aérea', ROJO)}
      ${motor(1, 'Al subir', 'Acatisia', 'No aguanta estar sentado', 'Bajar o cambiar. Propranolol', AMBAR)}
      ${motor(2, 'Semanas', 'Parkinsonismo', 'Rígido y lento, de los dos lados', 'Bajar o cambiar el fármaco', AZUL)}
      ${motor(3, 'Meses', 'Discinesia tardía', 'Movimientos de lengua, labios y manos', 'Bajar o cambiar. Valbenazina si hay', VERDE)}
      <text x="240" y="350" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Primer paso en los cuatro: revisar la dosis</text>
    </svg>`
  }
};
