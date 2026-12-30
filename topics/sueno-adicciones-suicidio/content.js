// topics/sueno-adicciones-suicidio/content.js - Trastornos del sueño, adicciones y riesgo suicida.
// Fuentes (los números son los de bibliografia[]):
//   [1] AASM 2021, terapia conductual, leída.   [2] AASM 2026, tratamiento combinado, leída.   [3] Retirar hipnóticos 2023, leída.
//   [4] AASM 2017 de fármacos y [5] AASM 2025 de piernas inquietas: solo el resumen. [4] además se cita dentro de [2].
//   [6] Alcohol, Canadá 2023, leída.   [7] Opioides, Canadá 2024, leída (no trae dosis).   [8] Sobredosis de opioides, NEJM 2012, leída, con la figura 3.
//   [9] Estimulantes, ASAM/AAAP 2024, leída por secciones.   [10] Tabaco, ATS 2020, y [11] tabaco, Corea 2024: leídas por secciones.
//   [12] Vareniclina o citisina, solo el resumen: de ahí sale la dosis de vareniclina.
//   [13] Suicidio en urgencias 2020, leída.   [14] y [15] Guía brasileña de conducta suicida, partes 1 y 2, leídas.   [16] Plan de seguridad 2018, solo el resumen.   [17] Paracetamol 2020, solo la recomendación de medirlo.
// Decisiones:
//   - ISRS y alcohol: la guía canadiense pide no INICIARLOS en quien tiene un trastorno por consumo de alcohol, aunque haya depresión o ansiedad,
//     y permite seguirlos si ya ayudan. Se dice así, con la guía por delante.
//   - Retiro de benzodiacepinas: [3] baja de 10 a 25 % cada semana o dos. Se usa la guía conjunta de 2025 [18], que baja de 5 a 10 % cada 2 a 4 semanas.
//     Se sigue la más lenta y reciente, y se enlaza su calculadora.
//   - Llamadas tras el alta: [15] no halla efecto en las tarjetas o llamadas solas; [16] sí, con un plan de seguridad y dos llamadas o más. Se dicen juntas.
//   - No hay dosis de buprenorfina, metadona, parche de nicotina ni bupropión para fumar: ninguna fuente leída las trae.
// La abstinencia alcohólica está en `supresion-alcoholica`, la apnea en `apnea-sueno` y la depresión en `depresion-ansiedad` y `depresion-adulto-mayor`.
// El número de la Línea de la Vida se confirmó en páginas de gob.mx (Conasama) el 23/12/2026. No lleva cita numerada porque no es una referencia clínica.

export const meta = {
  id: 'sueno-adicciones-suicidio',
  titulo: 'Sueño, adicciones y riesgo suicida',
  accent: '#3f5f73'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Insomnio crónico</strong>: dificultad para dormir o para seguir dormido, con malestar durante el día, por 3 meses o más. <strong>Trastorno por consumo</strong>: la persona pierde el control sobre una sustancia y la sigue usando aunque le hace daño. <strong>Conducta suicida</strong>: ideas, planes o actos para quitarse la vida.</p>
<p style="margin:0 0 14px;">Van juntos porque se alimentan entre sí. Quien duerme mal bebe para dormir. El alcohol empeora el sueño y el ánimo, y <strong>beber y dormir mal aumentan el riesgo de suicidio</strong>.</p>
<p style="margin:0;">Los tres se preguntan poco, y los tres tienen tratamiento. Una pastilla para dormir, recetada sin preguntar por alcohol ni por ideas de muerte, puede ser la que falte para una sobredosis.</p>`;
export const definicionCite = [1, 3, 6, 14];

export const bibliografia = [
  'Edinger JD, Arnedt JT, Bertisch SM, Carney CE, Harrington JJ, Lichstein KL, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2021;17(2):255-262. doi:10.5664/jcsm.8986',
  'Buysse DJ, Arnedt JT, Buenaver L, Chang JL, Fernandez-Mendoza J, Patel SI, et al. Combination treatment for chronic insomnia disorder in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2026;22(1). doi:10.1007/s44470-025-00038-8',
  'Watson NF, Benca RM, Krystal AD, McCall WV, Neubauer DN. Alliance for Sleep clinical practice guideline on switching or deprescribing hypnotic medications for insomnia. J Clin Med. 2023;12(7):2493. doi:10.3390/jcm12072493',
  'Sateia MJ, Buysse DJ, Krystal AD, Neubauer DN, Heald JL. Clinical practice guideline for the pharmacologic treatment of chronic insomnia in adults: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2017;13(2):307-349. doi:10.5664/jcsm.6470',
  'Winkelman JW, Berkowski JA, DelRosso LM, Koo BB, Scharf MT, Sharon D, et al. Treatment of restless legs syndrome and periodic limb movement disorder: an American Academy of Sleep Medicine clinical practice guideline. J Clin Sleep Med. 2025;21(1):137-152. doi:10.5664/jcsm.11390',
  'Wood E, Bright J, Hsu K, Goel N, Ross JWG, Hanson A, et al. Canadian guideline for the clinical management of high-risk drinking and alcohol use disorder. CMAJ. 2023;195(40):E1364-E1379. doi:10.1503/cmaj.230715',
  'Yakovenko I, Mukaneza Y, Germé K, Belliveau J, Fraleigh R, Bach P, et al. Management of opioid use disorder: 2024 update to the national clinical practice guideline. CMAJ. 2024;196(38):E1280-E1290. doi:10.1503/cmaj.241173',
  'Boyer EW. Management of opioid analgesic overdose. N Engl J Med. 2012;367(2):146-155. doi:10.1056/NEJMra1202561',
  'Clinical Guideline Committee (CGC) Members; ASAM Team; AAAP Team; IRETA Team. The ASAM/AAAP clinical practice guideline on the management of stimulant use disorder. J Addict Med. 2024;18(1S Suppl 1):1-56. doi:10.1097/ADM.0000000000001299',
  'Leone FT, Zhang Y, Evers-Casey S, Evins AE, Eakin MN, Fathi J, et al. Initiating pharmacologic treatment in tobacco-dependent adults. An official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2020;202(2):e5-e31. doi:10.1164/rccm.202005-1982ST',
  'Seo YB, Lee H, Paek YJ, Lee HJ, Lee CM, Lee ES, et al. Korean clinical practice guideline of Korean Society for Research on Nicotine and Tobacco (KSRNT) and National Evidence-based Healthcare Collaborating Agency (NECA) on treatment of tobacco use 2024. J Korean Med Sci. 2025;40(39):e299. doi:10.3346/jkms.2025.40.e299',
  'Courtney RJ, McRobbie H, Tutka P, Weaver NA, Petrie D, Mendelsohn CP, et al. Effect of cytisine vs varenicline on smoking cessation: a randomized clinical trial. JAMA. 2021;326(1):56-64. doi:10.1001/jama.2021.7621',
  'Brenner JM, Marco CA, Kluesner NH, Schears RM, Martin DR. Assessing psychiatric safety in suicidal emergency department patients. J Am Coll Emerg Physicians Open. 2020;1(1):30-37. doi:10.1002/emp2.12017',
  'Baldaçara L, Rocha GA, Leite VDS, Porto DM, Grudtner RR, Diaz AP, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 1. Risk factors, protective factors, and assessment. Braz J Psychiatry. 2021;43(5):525-537. doi:10.1590/1516-4446-2020-0994',
  'Baldaçara L, Grudtner RR, Leite VDS, Porto DM, Robis KP, Fidalgo TM, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 2. Screening, intervention, and prevention. Braz J Psychiatry. 2021;43(5):538-549. doi:10.1590/1516-4446-2020-1108',
  'Stanley B, Brown GK, Brenner LA, Galfalvy HC, Currier GW, Knox KL, et al. Comparison of the safety planning intervention with follow-up vs usual care of suicidal patients treated in the emergency department. JAMA Psychiatry. 2018;75(9):894-900. doi:10.1001/jamapsychiatry.2018.1776',
  'Chiew AL, Reith D, Pomerleau A, Wong A, Isoardi KZ, Soderstrom J, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand. Med J Aust. 2020;212(4):175-183. doi:10.5694/mja2.50428',
  'Brunner E, Chen CA, Klein T, Maust D, Mazer-Amirshahi M, Mecca M, et al. Joint clinical practice guideline on benzodiazepine tapering: considerations when risks outweigh benefits. J Gen Intern Med. 2025;40(12):2814-2859. doi:10.1007/s11606-025-09499-2'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele contar',
      tituloB: 'Lo que hay que preguntar',
      compensada: '«Deme algo para dormir.» Cansancio, irritabilidad, caídas, gastritis, presión que no baja, faltas al trabajo. Pocas veces dice de entrada que bebe, que usa otra sustancia o que ha pensado en morir.',
      descompensada: '¿Desde cuándo duerme mal y cómo le afecta de día? ¿Ronca, mueve las piernas? ¿Cuántas veces en el último año bebió 5 copas o más en un día (4 si es mujer)? ¿Fuma? ¿Usa otra sustancia o pastillas que no le recetaron? ¿Ha pensado en quitarse la vida?'
    },
    laboratorio: [
      { prueba: 'Enzimas hepáticas y función hepática', utilidad: 'En quien bebe. La hepatitis aguda y la falla hepática contraindican la naltrexona.' },
      { prueba: 'Creatinina', utilidad: 'Antes del acamprosato: el daño renal grave lo contraindica.' },
      { prueba: 'Ferritina y saturación de transferrina', utilidad: 'Piernas inquietas. En ayuno de hierro de 24 horas y por la mañana.' },
      { prueba: 'VIH, hepatitis B y C, sífilis', utilidad: 'En quien usa estimulantes o se inyecta.' },
      { prueba: 'Troponina, CK y electrocardiograma', utilidad: 'Cocaína o metanfetamina con dolor torácico, agitación o fiebre.' },
      { prueba: 'Paracetamol en sangre', utilidad: 'En toda sobredosis de opioides: muchos vienen combinados.' }
    ],
    no_invasivos: [
      { metodo: 'Pregunta única de alcohol', interpretacion: 'Veces en el último año con 5 copas o más en un día (hombre) o 4 o más (mujer).', cutoff: '1 vez o más' },
      { metodo: 'AUDIT y AUDIT-C', interpretacion: 'Cuestionarios de alcohol, de 10 y de 3 preguntas.', cutoff: 'AUDIT 8. AUDIT-C: 4 en hombres, 3 en mujeres' },
      { metodo: 'Diario de sueño', interpretacion: 'Hora de acostarse, de dormirse, de despertar y siestas. Muestra cuánto duerme de verdad.', cutoff: 'De 1 a 2 semanas' },
      { metodo: 'Escalas de suicidio', interpretacion: 'Complementan la entrevista. Ninguna predice bien quién lo intentará.', cutoff: 'Sin punto de corte útil' }
    ],
    imagen: [
      { modalidad: 'Polisomnografía', hallazgos: 'No sirve para diagnosticar el insomnio. Sí cuando se sospecha apnea u otro trastorno del sueño.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Un <strong>trastorno por consumo</strong> se define igual para el alcohol, los opioides y los estimulantes: 2 o más de 11 criterios en un año. La gravedad es el número de criterios. En el <strong>suicidio</strong>, el nivel de riesgo organiza lo que se hace hoy, pero no predice el futuro: cerca de la mitad de las muertes ocurre en personas clasificadas como de bajo riesgo.',
    escalas: [
      { nombre: 'Trastorno por consumo: los 11 criterios', componentes: 'Control: usa más de lo planeado, no logra bajar, le dedica mucho tiempo, siente deseo intenso. Vida: falla en sus deberes, tiene conflictos, deja actividades. Riesgo: situaciones peligrosas, sigue pese al daño. Cuerpo: tolerancia, abstinencia.', formula: 'Contar los que se cumplieron en los últimos 12 meses.', interpretacion: '2 o 3: leve. 4 o 5: moderado. 6 o más: grave.' },
      { nombre: 'Alcohol: riesgo y gravedad (calculadora disponible)', componentes: 'Pregunta única o AUDIT · número de criterios · riesgo de abstinencia', formula: 'Tamizaje positivo: contar los 11 criterios. Con trastorno: PAWSS antes de dejar de beber.', interpretacion: 'PAWSS de 4 o más: dejarlo hospitalizado.' },
      { nombre: 'Elegir el fármaco para el alcohol (calculadora disponible)', componentes: 'Meta · opioides · hígado · riñón · embarazo o lactancia', formula: 'Naltrexona o acamprosato primero. Topiramato o gabapentina después.', interpretacion: 'Desde el trastorno moderado, 6 meses o más.' },
      { nombre: 'Plan para el insomnio (calculadora disponible)', componentes: 'Duración · daño de día · otra causa · riesgos de la restricción de sueño', formula: '3 meses o más con daño durante el día: terapia cognitivo-conductual.', interpretacion: 'El fármaco es la segunda opción, o un apoyo corto.' },
      { nombre: 'Riesgo de suicidio: qué hacer hoy (calculadora disponible)', componentes: 'Ideas, plan, intención · intento reciente · psicosis · factores que suman', formula: 'Intención, intento reciente o psicosis con ideas: alto.', interpretacion: 'Ordena la conducta. No sustituye la entrevista ni baja la guardia si sale «bajo».' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Insomnio crónico', color: '#3d5a73',
      definicion: 'Le cuesta dormirse, se despierta en la noche o demasiado temprano, y eso le afecta de día. Dura 3 meses o más.',
      fisiopatologia: 'Algo lo inicia: estrés, dolor, un turno. Después se queda por lo que la persona hace para compensar: acostarse antes, dormir siesta, mirar el reloj. La cama se vuelve un lugar de alerta.',
      epidemiologia: 'Lo tiene de 10 a 15 % de los adultos.',
      factores_riesgo: ['Ansiedad o depresión', 'Dolor', 'Turnos nocturnos', 'Cafeína y alcohol', 'Siestas y mucho tiempo en la cama', 'Corticoides, estimulantes, antidepresivos activadores'],
      clinica: 'Cansancio, irritabilidad, mala concentración y preocupación por no dormir. Suele estar cansado, pero sin quedarse dormido de día: si se duerme sentado, pensar en apnea.',
      criterios_dx: 'Es clínico: dificultad para iniciar o mantener el sueño, o despertar temprano, con daño durante el día y con oportunidad de dormir, por <strong>3 meses o más</strong>. No necesita polisomnografía, salvo sospecha de otro trastorno del sueño.',
      laboratorio: 'Ninguno de rutina. Según la historia: TSH, o ferritina si hay piernas inquietas.',
      dx_diferencial: 'Apnea, piernas inquietas, horario de sueño atrasado, trabajo por turnos, depresión, manía (duerme poco y no está cansado), abstinencia, dormir pocas horas sin malestar.',
      tx_medico: '<strong>Terapia cognitivo-conductual para el insomnio</strong>: es la primera opción, también si hay depresión, dolor u otra enfermedad. La higiene del sueño sola no basta.',
      tx_farmacologico: 'No es el primer paso. Si no hay terapia, no funcionó o urge dormir más: un hipnótico, por poco tiempo y con fecha de revisión. Terapia sola es mejor que combinada, y combinada es mejor que el fármaco solo.',
      criterios_uci: 'Días sin dormir con energía de sobra o ideas extrañas: pensar en manía. Insomnio con ideas de suicidio.',
      criterios_tips: 'Preguntar siempre «¿qué toma para dormir?». Incluir alcohol, antihistamínicos y pastillas de un familiar.',
      criterios_trasplante: 'Diario de sueño y cita en 4 semanas.',
      pronostico: 'Con la terapia, la mejoría se mantiene después de terminarla. Con el fármaco solo, suele volver al dejarlo.',
      algoritmo: ['¿Le afecta de día?', '¿Ronca o mueve las piernas?', '¿Alcohol, café, fármacos?', '¿Ánimo, manía, suicidio?', 'Diario de sueño', 'Terapia cognitivo-conductual', 'Fármaco solo si hace falta']
    },
    {
      nombre: 'Terapia para el insomnio, paso a paso', color: '#3f6b52',
      figura: 'cama-solo-sueno',
      definicion: 'Conjunto corto de cambios de conducta y de ideas sobre el sueño. Dura de 4 a 8 sesiones, y hay versiones de 1 a 4.',
      fisiopatologia: 'Dos ideas: juntar cansancio suficiente y volver a unir la cama con el sueño.',
      epidemiologia: 'Es el único tratamiento para el insomnio con recomendación fuerte de la academia estadounidense de sueño. Sirve en persona, en grupo o por internet.',
      factores_riesgo: ['Precaución con la restricción de sueño: conductores y quien opera maquinaria', 'Antecedente de manía o hipomanía', 'Epilepsia mal controlada'],
      clinica: 'Los primeros días duerme menos y está más cansado. Avisarlo antes evita que abandone.',
      criterios_dx: '<strong>Control de estímulos</strong>: acostarse solo con sueño; si no puede dormir, levantarse; la cama solo para dormir y para el sexo; despertar siempre a la misma hora; sin siestas. <strong>Restricción de sueño</strong>: limitar el tiempo en cama a lo que de verdad duerme según su diario, y ampliarlo al mejorar.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'No es lo mismo que «higiene del sueño»: los consejos sobre café, luz o pantallas, solos, no se recomiendan como tratamiento.',
      tx_medico: 'Si no hay un terapeuta: control de estímulos, restricción de sueño o relajación, cada uno por separado, también sirven. Relajación: respiración con el abdomen, relajar músculo por músculo, imágenes tranquilas.',
      tx_farmacologico: 'Se puede añadir un hipnótico si urge aliviar o dormir más horas. Si ya lo toma, la terapia facilita retirarlo.',
      criterios_uci: 'Suspender la restricción si aparece euforia con poco sueño, una convulsión o somnolencia al volante.',
      criterios_tips: 'Empezar por una sola instrucción clara: despertar a la misma hora todos los días, también el domingo.',
      criterios_trasplante: 'Revisar el diario cada 1 o 2 semanas y ajustar el tiempo en cama.',
      pronostico: 'Mejora tardar en dormirse, despertar de noche y la calidad del sueño. El efecto dura más que el de una pastilla.',
      algoritmo: ['Diario por 1 o 2 semanas', 'Hora fija para despertar', 'Cama solo con sueño', '¿Despierto? Levantarse', 'Tiempo en cama = lo que duerme', 'Ampliar al mejorar']
    },
    {
      nombre: 'Hipnóticos: elegir y retirar', color: '#7a5a2e',
      definicion: 'Fármacos para dormir. Ayudan poco y por poco tiempo. Algunos crean dependencia.',
      fisiopatologia: 'Las benzodiacepinas y los fármacos «Z» (zolpidem, eszopiclona, zaleplón) potencian al GABA. Los antagonistas de orexina quitan la señal que mantiene despierto. La doxepina a dosis baja bloquea la histamina.',
      epidemiologia: 'Todas las recomendaciones de 2017 a favor de un hipnótico son débiles: las pruebas son de calidad baja.',
      factores_riesgo: ['65 años o más: caídas y confusión', 'Alcohol u opioides', 'Apnea sin tratar', 'Uso por más de 4 semanas', 'Dosis mayores que las aprobadas'],
      clinica: 'Al suspender: insomnio de rebote, por lo general 1 o 2 noches con zolpidem o eszopiclona. Con benzodiacepinas: ansiedad y temblor. Con dosis altas, convulsiones.',
      criterios_dx: 'Ofrecer retirarlas a <strong>todos los mayores de 65 años</strong> y, desde los 18, a quien las usa más de <strong>4 semanas</strong>. Se elige según la queja. <strong>Le cuesta dormirse</strong>: zaleplón, ramelteón. <strong>Se despierta</strong>: suvorexant, doxepina. <strong>Las dos</strong>: eszopiclona, zolpidem.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Rebote (pocas noches, peor que antes), regreso del insomnio (igual que antes), abstinencia (síntomas nuevos: temblor, sudor, ansiedad).',
      tx_medico: 'Terapia cognitivo-conductual durante el retiro. Explicar que puede dormir mal unas noches y que pasa.',
      tx_farmacologico: '<strong>No usar para el insomnio</strong>: trazodona, difenhidramina, melatonina, valeriana. <strong>Benzodiacepinas</strong>: bajar poco a poco; la guía de 2025 propone de 5 a 10 % cada 2 a 4 semanas (calculadora «Retiro de benzodiacepinas» en Depresión y ansiedad). <strong>Zolpidem o eszopiclona en dosis altas</strong>: bajar 25 % por semana. <strong>Sin reducción gradual</strong>: antagonistas de orexina, ramelteón y doxepina de 3 a 6 mg.',
      criterios_uci: 'Convulsión, confusión o alucinaciones al suspender. Somnolencia profunda con alcohol u opioides.',
      criterios_tips: 'En los estudios se usó zolpidem de 10 mg y eszopiclona de 2 a 3 mg. En adultos mayores conviene menos o ninguno. Trazodona, mirtazapina y quetiapina también se retiran poco a poco.',
      criterios_trasplante: 'Escribir en la receta la fecha de revisión. Preguntar por caminar o conducir dormido: si pasó, suspender y no repetir.',
      pronostico: 'Con un plan y terapia, muchos los dejan y duermen igual o mejor.',
      algoritmo: ['¿Qué toma, cuánto y desde cuándo?', '¿Alcohol, opioides, apnea?', 'Iniciar terapia', '¿Benzodiacepina? 5 a 10 % cada 2 a 4 semanas', '¿Zolpidem alto? 25 % por semana', 'Avisar del rebote', 'Cita antes de cada paso']
    },
    {
      nombre: 'Cuando no es insomnio', color: '#5a4e7c',
      definicion: 'Otros trastornos que se quejan de «dormir mal» y se tratan de otro modo. Los más frecuentes en la consulta: apnea y piernas inquietas.',
      fisiopatologia: 'En la apnea, la vía aérea se cierra al dormir. En las piernas inquietas falta hierro en el cerebro y cambia la señal de dopamina.',
      epidemiologia: 'Las piernas inquietas son frecuentes en el embarazo, la falta de hierro y la enfermedad renal.',
      factores_riesgo: ['Falta de hierro', 'Embarazo', 'Alcohol y cafeína', 'Antihistamínicos', 'Antidepresivos serotoninérgicos', 'Antieméticos y antipsicóticos', 'Obesidad y cuello ancho (apnea)'],
      clinica: '<strong>Piernas inquietas</strong>: necesidad de moverlas, que aparece en reposo, empeora por la noche y se alivia al caminar. <strong>Apnea</strong>: ronquido, pausas, somnolencia de día.',
      criterios_dx: 'Los dos se sospechan en la entrevista. El estudio de sueño se pide si se piensa en <strong>apnea</strong> u otro trastorno que lo necesite; no para el insomnio ni para las piernas inquietas típicas.',
      laboratorio: 'Piernas inquietas: ferritina y saturación de transferrina, por la mañana y sin hierro en las 24 horas previas. Dar hierro con <strong>ferritina de 75 ng/mL o menos, o saturación menor de 20 %</strong>. Es un corte más alto que el de la anemia.',
      dx_diferencial: 'Calambres, neuropatía, insuficiencia venosa, inquietud por antipsicóticos (de todo el cuerpo y todo el día).',
      tx_medico: 'Piernas inquietas: primero quitar lo que las empeora (alcohol, café, antihistamínicos, algunos antidepresivos) y tratar la apnea. Apnea: ver el tema «Apnea del sueño».',
      tx_farmacologico: 'Piernas inquietas: hierro si falta (oral o intravenoso; entre 75 y 100 ng/mL, solo intravenoso). Fármacos recomendados: <strong>gabapentina o pregabalina</strong>.',
      criterios_uci: 'Quedarse dormido al conducir.',
      criterios_tips: 'La difenhidramina «para dormir» empeora las piernas inquietas. Un hipnótico en una apnea sin tratar es riesgoso.',
      criterios_trasplante: 'Repetir los estudios de hierro después de reponerlo.',
      pronostico: 'Bueno si se corrige la causa.',
      algoritmo: ['¿Ronca o hace pausas? Apnea', '¿Mueve las piernas de noche?', 'Ferritina y saturación', 'Quitar lo que empeora', 'Hierro si falta', 'Gabapentina o pregabalina']
    },
    {
      nombre: 'Consumo de riesgo de alcohol', color: '#8a6a2e',
      definicion: 'Bebe en una cantidad que ya puede dañarlo, aunque no tenga un trastorno.',
      fisiopatologia: 'El daño crece con la dosis: presión alta, arritmias, hígado, cánceres, accidentes y peor sueño.',
      epidemiologia: 'En Canadá, cerca de 18 % de las personas tendrá un trastorno por consumo de alcohol en su vida. Menos de 2 % de quienes podrían usar un fármaco lo recibe.',
      factores_riesgo: ['Depresión o ansiedad', 'Beber para dormir', 'Familiar con el problema', 'Otra sustancia', 'Duelo o desempleo', 'Atracones de fin de semana'],
      clinica: 'Casi nunca lo dice. Pistas: presión que no baja, triglicéridos altos, volumen corpuscular alto, caídas, faltas los lunes, insomnio de madrugada.',
      criterios_dx: 'Preguntar a todos los adultos <strong>cada año</strong>. Positivo: 1 vez o más en el año con 5 copas en un día (hombre) o 4 (mujer), <strong>AUDIT de 8 o más</strong>, o AUDIT-C de 4 (hombre) o 3 (mujer). Con tamizaje positivo, contar los 11 criterios: con 2 o más ya es un trastorno.',
      laboratorio: 'No sirve para el tamizaje: se pregunta. Con consumo alto, enzimas hepáticas y biometría para buscar daño.',
      dx_diferencial: 'Trastorno por consumo de alcohol, consumo bajo, uso de alcohol como somnífero.',
      tx_medico: '<strong>Intervención breve</strong>, de unos 5 minutos: decir lo encontrado, unirlo a lo que a la persona le importa y acordar una meta. Baja el consumo cerca de 20 g por semana al año.',
      tx_farmacologico: 'Sin trastorno, no hace falta un fármaco.',
      criterios_uci: 'Temblor, confusión, alucinaciones o convulsión al dejar de beber: ver «Supresión alcohólica».',
      criterios_tips: 'Pedir permiso funciona mejor que regañar: «¿Le molesta si hablamos de lo que bebe?».',
      criterios_trasplante: 'Repetir la pregunta en la siguiente cita, no hasta el año.',
      pronostico: 'Bajar la cantidad ya mejora la salud, aunque no la deje del todo.',
      algoritmo: ['Una pregunta a todos, cada año', '¿Positiva? Contar criterios', '0 o 1: intervención breve', '2 o más: es un trastorno', 'Acordar una meta', 'Volver a preguntar']
    },
    {
      nombre: 'Trastorno por consumo de alcohol', color: '#a8562a',
      figura: 'farmaco-alcohol',
      definicion: 'Dos o más de 11 criterios en un año, con daño en la vida de la persona. Es una enfermedad crónica y tratable, no falta de voluntad.',
      fisiopatologia: 'El alcohol refuerza el circuito de recompensa y el cerebro se adapta. Sin él aparecen ansiedad, insomnio y deseo de beber.',
      epidemiologia: 'Con naltrexona o acamprosato se tratan cerca de 12 personas para evitar una recaída.',
      factores_riesgo: ['Inicio temprano', 'Familiar con el problema', 'Depresión, ansiedad o trauma', 'Otra sustancia', 'Poco apoyo'],
      clinica: 'No logra beber lo que se propuso. Deja actividades. Sigue pese a los conflictos o al daño. Necesita más para sentir lo mismo.',
      criterios_dx: '<strong>2 o 3 criterios</strong>: leve. <strong>4 o 5</strong>: moderado. <strong>6 o más</strong>: grave. Antes de suspender, calcular el PAWSS: <strong>4 o más</strong>, o convulsión o delirium previos por abstinencia, es riesgo alto y se deja de beber en el hospital.',
      laboratorio: 'Función hepática antes de la naltrexona. Creatinina antes del acamprosato.',
      dx_diferencial: 'Consumo de riesgo, trastorno bipolar, depresión, uso para calmar dolor o ansiedad.',
      tx_medico: 'Preguntar su meta: dejarlo o beber menos. Las dos valen. Ofrecer apoyo psicosocial y grupos de ayuda mutua. Desintoxicar sin un plan después no sirve: siempre hay tratamiento de seguimiento.',
      tx_farmacologico: 'Desde el trastorno moderado. <strong>Naltrexona</strong> (dejarlo o reducir): 25 mg al día por 3 días y subir a 50 mg en 2 semanas. No si usa opioides, ni con hepatitis aguda o falla hepática. <strong>Acamprosato</strong> (dejarlo): 666 mg cada 8 horas. No con daño renal grave ni en la lactancia. Segunda línea: <strong>topiramato</strong>, hasta 100 mg cada 12 horas; <strong>gabapentina</strong>, de 100 a 300 mg cada 8 horas, máximo 1800 mg al día. Tiamina oral, 200 mg al día. Al menos 6 meses.',
      criterios_uci: 'Convulsión, delirium, sospecha de encefalopatía de Wernicke, o ideas de suicidio.',
      criterios_tips: 'La guía canadiense pide <strong>no iniciar</strong> un antipsicótico ni un ISRS para tratar el alcohol, tampoco un ISRS si además hay depresión o ansiedad. Si ya lo toma y le ha ayudado, se puede seguir con vigilancia. Las benzodiacepinas son solo para la abstinencia.',
      criterios_trasplante: 'Cita en 2 semanas y luego cada mes. Preguntar cuánto bebió, sin castigar la recaída. Volver a medir el ánimo tras unas semanas sin beber.',
      pronostico: 'La recaída es parte de la enfermedad. Se ajusta el plan, no se da de alta.',
      algoritmo: ['Contar criterios', '¿Dejarlo o reducir?', 'PAWSS antes de suspender', 'Opioides, hígado, riñón', 'Naltrexona o acamprosato', 'Tiamina y apoyo', '6 meses o más']
    },
    {
      nombre: 'Trastorno por consumo de opioides', color: '#7e4a6a',
      definicion: 'Pérdida de control sobre opioides recetados o ilegales, como la heroína y el fentanilo.',
      fisiopatologia: 'El receptor mu se adapta: hace falta más para el mismo efecto. La tolerancia a la depresión respiratoria crece más lento que la tolerancia al efecto. Por eso una persona con experiencia también muere.',
      epidemiologia: 'Con metadona o buprenorfina, la mortalidad baja a la mitad.',
      factores_riesgo: ['Dolor crónico con dosis altas', 'Depresión o ansiedad', 'Otra sustancia', 'Benzodiacepinas', 'Sobredosis previa', 'Volver a usar tras un periodo sin consumo'],
      clinica: 'Pupilas pequeñas, sueño, estreñimiento, recetas que se acaban antes. Abstinencia: bostezos, lagrimeo, piel de gallina, sudor, dolor muscular, vómito, diarrea. Molesta mucho, pero no suele matar.',
      criterios_dx: 'Los mismos 11 criterios: 2 o 3, leve; 4 o 5, moderado; 6 o más, grave. En quien toma opioides recetados y como se le indicó, la tolerancia y la abstinencia solas no bastan.',
      laboratorio: 'VIH, hepatitis B y C si se inyecta. La toxicología de rutina a menudo no detecta fentanilo ni metadona.',
      dx_diferencial: 'Dolor mal tratado, dependencia física sin trastorno, uso de otra sustancia.',
      tx_medico: '<strong>No ofrecer la desintoxicación sola</strong>: aumenta la recaída y la muerte, porque se pierde la tolerancia. La psicoterapia se ofrece, pero no es requisito para dar el fármaco. Reducir daños: material estéril, no usar a solas y naloxona en casa.',
      tx_farmacologico: '<strong>Buprenorfina</strong> (sola o con naloxona) o <strong>metadona</strong>: las dos son primera línea. Metadona: más riesgo de sobredosis en el primer mes. Buprenorfina: más abandono después. Segunda opción: morfina oral de liberación lenta. Naltrexona oral: solo si no quiere ninguna y ya pasó la abstinencia. Las inicia un equipo con experiencia.',
      criterios_uci: 'Respiración lenta o somnolencia profunda: ver «Sobredosis de opioides».',
      criterios_tips: 'No dar naltrexona a quien usa opioides: provoca una abstinencia intensa. <strong>Embarazo</strong>: buprenorfina o metadona, cuanto antes. No suspender de golpe.',
      criterios_trasplante: 'Contacto frecuente el primer mes. Si quiere dejar el tratamiento, bajar despacio y a su ritmo.',
      pronostico: 'El tratamiento largo protege. Lo más peligroso es salir de una clínica, un hospital o la cárcel sin tratamiento.',
      algoritmo: ['Confirmar el trastorno', 'Naloxona en casa hoy', 'Buprenorfina o metadona', 'No desintoxicar y soltar', 'VIH y hepatitis', 'Seguir sin fecha de fin']
    },
    {
      nombre: 'Sobredosis de opioides', color: '#8c2e3a',
      figura: 'naloxona-escalera',
      definicion: 'Depresión respiratoria por un opioide. Primero se ventila, después se da el antídoto.',
      fisiopatologia: 'El receptor mu en el tronco cerebral apaga la respuesta al dióxido de carbono y a la falta de oxígeno.',
      epidemiologia: 'Las benzodiacepinas y otros sedantes se asocian mucho con la muerte por opioides.',
      factores_riesgo: ['Dosis alta o liberación prolongada', 'Parches de fentanilo', 'Alcohol o benzodiacepinas', 'Volver a usar tras dejarlo', 'Cocaína o pastillas con fentanilo'],
      clinica: 'Respiración lenta, estupor y pupilas pequeñas. No siempre están las tres. Con tramadol o meperidina, las pupilas pueden ser normales.',
      criterios_dx: '<strong>12 respiraciones por minuto o menos</strong> en alguien que no está simplemente dormido, sobre todo con estupor o miosis. Las pupilas pequeñas solas no bastan. No esperar la toxicología.',
      laboratorio: 'Paracetamol en todos. CK si estuvo inmóvil. Transaminasas y creatinina. La toxicología en orina casi no cambia la conducta.',
      dx_diferencial: 'Alcohol, benzodiacepinas (casi sin depresión respiratoria si van solas), antipsicóticos, hipoglucemia, evento vascular del tronco.',
      tx_medico: '<strong>Bolsa y mascarilla antes de la naloxona.</strong> Desvestir y buscar parches de fentanilo, también en axilas, periné, escroto y boca. Palpar los músculos por síndrome compartimental.',
      tx_farmacologico: '<strong>Naloxona intravenosa</strong>, empezando con <strong>0.04 mg</strong>. Si no respira mejor en 2 a 3 minutos: 0.5, 2, 4, 10 y 15 mg. Si no responde a 15 mg, es poco probable que sea un opioide. Dura de 20 a 90 minutos: el opioide suele durar más.',
      criterios_uci: 'Opioide de acción larga, recaída respiratoria, infusión de naloxona o intubación.',
      criterios_tips: 'La meta es que respire, no que despierte de golpe. Hipoxemia que sigue tras la naloxona: edema pulmonar.',
      criterios_trasplante: 'Observar de <strong>4 a 6 horas</strong> después de la naloxona. Al alta: naloxona para la casa, preguntar si fue un intento de suicidio y ofrecer tratamiento.',
      pronostico: 'Bueno si se ventila a tiempo. Una sobredosis avisa de otra.',
      algoritmo: ['Ventilar', 'Naloxona 0.04 mg', 'Subir cada 2 a 3 minutos', 'Buscar parches', 'Paracetamol y CK', 'Observar 4 a 6 horas', '¿Fue a propósito?']
    },
    {
      nombre: 'Intoxicación por cocaína o metanfetamina', color: '#8c2e3a',
      definicion: 'Exceso de adrenalina y dopamina por un estimulante. Mata por calor, arritmia, infarto o hemorragia.',
      fisiopatologia: 'Bloquean o invierten la recaptura de dopamina y noradrenalina. La cocaína además bloquea los canales de sodio y ensancha el QRS.',
      epidemiologia: 'En Estados Unidos participan en una parte grande de las muertes por sobredosis, a menudo mezclados con fentanilo.',
      factores_riesgo: ['Dosis alta o repetida', 'Paquetes en el cuerpo', 'Calor y ejercicio', 'Cardiopatía', 'Fentanilo oculto en la droga'],
      clinica: 'Agitación, pupilas grandes, sudor, taquicardia, presión alta, dolor torácico. Grave: fiebre alta, convulsión, delirium, psicosis.',
      criterios_dx: 'Es clínico, con historia, exploración y signos vitales que incluyan la <strong>temperatura</strong>. Una orina positiva dice que la usó, no que explique el cuadro. Buscar otras causas de agitación: infección, hipoglucemia, trauma, abstinencia.',
      laboratorio: 'Biometría, electrolitos, creatinina, función hepática, CK. Troponina y electrocardiograma si hay dolor torácico o QRS ancho. Con cocaína, revisar neutrófilos: el levamisol que le mezclan los baja. Sodio si usó éxtasis.',
      dx_diferencial: 'Abstinencia de alcohol, tirotoxicosis, exceso de serotonina, anticolinérgicos, sepsis, golpe de calor, manía.',
      tx_medico: 'Lugar tranquilo, líquidos y vigilar la temperatura. Con más de <strong>40.5 °C</strong>, inmersión en agua fría. Si hay que sujetarlo, sedarlo también.',
      tx_farmacologico: '<strong>Benzodiacepina primero</strong>: trata la agitación, la presión, la taquicardia y el dolor torácico. Si sigue hipertenso ya sedado: algo de acción corta, como fentolamina, nitroprusiato o un calcioantagonista dihidropiridínico. Con isquemia, nitroglicerina. <strong>Betabloqueador</strong>: si se usa, uno con efecto alfa, como labetalol o carvedilol. QRS ancho por cocaína: 2 ampolletas de bicarbonato en bolo.',
      criterios_uci: 'Temperatura alta, convulsión, QRS ancho, isquemia, acidosis grave o paquetes en el cuerpo.',
      criterios_tips: 'Si respira lento tras «cocaína», hay un opioide: naloxona. El dolor torácico que no cede al calmarse se estudia como cualquier otro.',
      criterios_trasplante: 'Vigilar el ánimo cuando baja el efecto: ahí aumenta el riesgo de suicidio.',
      pronostico: 'Depende de la temperatura y de cuánto tarda en controlarse.',
      algoritmo: ['Signos vitales con temperatura', 'Benzodiacepina', 'Enfriar', 'Electrocardiograma y CK', '¿Sigue hipertenso? Vasodilatador', '¿QRS ancho? Bicarbonato', 'Vigilar al bajar el efecto']
    },
    {
      nombre: 'Trastorno por estimulantes y abstinencia', color: '#8a4a2e',
      definicion: 'Uso de cocaína o metanfetamina que la persona ya no controla. No tiene un fármaco aprobado, pero sí un tratamiento eficaz.',
      fisiopatologia: 'Al dejarla cae la dopamina: sueño, tristeza y falta de placer.',
      epidemiologia: 'El manejo de contingencias es lo que mejor funciona de todo lo estudiado.',
      factores_riesgo: ['Depresión', 'Déficit de atención', 'Trauma', 'Alcohol y tabaco', 'Uso para trabajar de noche', 'Uso con relaciones sexuales'],
      clinica: '<strong>Abstinencia</strong>: de 12 a 24 horas de sueño e irritabilidad. Después, tristeza, ansiedad, insomnio y desconfianza durante semanas o meses.',
      criterios_dx: '2 o 3 de los 11 criterios: leve. 4 o 5: moderado. 6 o más: grave. Buscar a la vez depresión, psicosis, déficit de atención y otra sustancia.',
      laboratorio: 'Biometría, química, función hepática, VIH, hepatitis, sífilis, clamidia y gonorrea. Electrocardiograma y CK con un umbral bajo.',
      dx_diferencial: 'Depresión mayor, trastorno bipolar, psicosis primaria, narcolepsia.',
      tx_medico: '<strong>Manejo de contingencias</strong>: un premio pequeño y seguro por cada prueba negativa o cada asistencia. Se puede sumar terapia cognitivo-conductual. En la abstinencia: dormir, comer, hidratarse y vigilar el ánimo.',
      tx_farmacologico: 'Todos son de uso fuera de etiqueta y con beneficio modesto. <strong>Cocaína</strong>: topiramato. <strong>Metanfetamina</strong>: bupropión con naltrexona, mirtazapina o topiramato. Elegir el que trate otra cosa a la vez: bupropión si fuma, naltrexona si bebe, mirtazapina si está deprimido.',
      criterios_uci: 'Ideas de suicidio durante la abstinencia. Psicosis que no cede.',
      criterios_tips: 'Ofrecer <strong>naloxona</strong> aunque diga que no usa opioides: el fentanilo aparece mezclado. Profilaxis preexposición para el VIH si hay riesgo.',
      criterios_trasplante: 'Citas cortas y frecuentes. Revisar dientes, peso, presión y corazón.',
      pronostico: 'Usar menos ya reduce daños. La tristeza de la abstinencia suele mejorar en semanas; si no, se trata como depresión.',
      algoritmo: ['Contar criterios', '¿Suicidio o psicosis?', 'Manejo de contingencias', 'Naloxona en casa', 'VIH, hepatitis, sífilis', 'Fármaco según lo que más tenga']
    },
    {
      nombre: 'Tabaquismo', color: '#4f5f7a',
      definicion: 'Dependencia de la nicotina. Se trata a toda persona que fuma, esté lista o no para dejarlo.',
      fisiopatologia: 'La nicotina estimula receptores que liberan dopamina en segundos. La vareniclina los activa a medias: quita la abstinencia y el premio de fumar.',
      epidemiologia: 'En un ensayo con vareniclina, 13 de cada 100 seguían sin fumar a los 6 meses. Hacen falta varios intentos.',
      factores_riesgo: ['Primer cigarro al despertar', 'Vivir con fumadores', 'Alcohol', 'Depresión o psicosis', 'Estrés'],
      clinica: 'Al dejarlo: irritabilidad, ansiedad, hambre, insomnio y mala concentración. Lo peor es la primera semana.',
      criterios_dx: 'Preguntar en cada consulta. <strong>Consejo muy breve</strong>: de 30 segundos a 3 minutos para decirle que lo deje y ofrecer ayuda. No hay que esperar a que «esté listo» para iniciar el fármaco.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Ansiedad o depresión que ya existían, abstinencia de otra sustancia.',
      tx_medico: 'Consejo más seguimiento: en persona, en grupo o por teléfono. Entre más intenso, mejor. En el embarazo es la primera opción, y los incentivos económicos ayudan.',
      tx_farmacologico: '<strong>Vareniclina</strong>: empezar con 0.5 mg y subir a <strong>1 mg cada 12 horas, 12 semanas</strong>. Se prefiere al parche y al bupropión. Mejor aún con parche de nicotina. También con enfermedad psiquiátrica. Seguir más de 12 semanas reduce recaídas. Si no hay: <strong>dos formas de nicotina juntas</strong> (parche más chicle o tableta) o <strong>bupropión</strong>, que no se da si ha convulsionado.',
      criterios_uci: 'Cambio brusco del ánimo o ideas de suicidio al dejar de fumar.',
      criterios_tips: 'No se recomienda el cigarro electrónico en lugar de la vareniclina. El aviso de riesgo psiquiátrico de la vareniclina se retiró tras un ensayo grande. Al dejar de fumar suben los niveles de clozapina, olanzapina y teofilina.',
      criterios_trasplante: 'Contacto en la primera semana y al mes. Recaer es lo común: volver a empezar.',
      pronostico: 'Dejarlo sirve a cualquier edad, y más entre antes.',
      algoritmo: ['Preguntar siempre', 'Consejo de 30 segundos', 'Ofrecer vareniclina hoy', 'Sumar parche', '12 semanas o más', 'Llamar la primera semana']
    },
    {
      nombre: 'Alcohol, ánimo y sueño a la vez', color: '#5a4e7c',
      definicion: 'La combinación más frecuente: bebe, está triste y no duerme. Hay que decidir qué va primero sin dejar nada para «después».',
      fisiopatologia: 'El alcohol duerme rápido, pero despierta en la segunda mitad de la noche. Al dejarlo, el insomnio y la ansiedad duran semanas y empujan a recaer.',
      epidemiologia: 'En una muestra citada por la guía brasileña, 1 de cada 5 personas con un trastorno por alcohol había tenido ideas de suicidio y 1 de cada 8, un intento.',
      factores_riesgo: ['Vivir solo', 'Desempleo', 'Dolor crónico', 'Benzodiacepinas en casa', 'Intento previo'],
      clinica: '«Bebo para dormir.» Tristeza que empeora los días que bebe. Ansiedad por la mañana, que cede con la primera copa: eso es abstinencia.',
      criterios_dx: 'Contar los 11 criterios de alcohol, y buscar depresión, manía e ideas de suicidio en la misma visita. Preguntar qué empezó antes y cómo estuvo en periodos sin beber.',
      laboratorio: 'Función hepática y creatinina para elegir el fármaco.',
      dx_diferencial: 'Depresión inducida por alcohol, depresión mayor, trastorno bipolar, apnea.',
      tx_medico: 'Tratar el alcohol y el riesgo de suicidio desde el primer día. Terapia para el insomnio y para la depresión: funcionan y no interactúan con el alcohol.',
      tx_farmacologico: 'Naltrexona o acamprosato. <strong>Trazodona</strong>: en un ensayo aumentó el consumo. <strong>Benzodiacepinas</strong>: no, fuera de la abstinencia. <strong>ISRS</strong>: la guía canadiense pide no iniciarlo en este caso; si ya lo toma y ayuda, seguir. La gabapentina es segunda línea para el alcohol, con cuidado si toma opioides.',
      criterios_uci: 'Ideas de suicidio en una persona que ha bebido: no se da de alta hasta que esté sobria y se valore otra vez.',
      criterios_tips: 'No esperar «un mes sin beber» para preguntar por el ánimo. Sí volver a medirlo tras unas semanas sin alcohol: muchas veces mejora solo.',
      criterios_trasplante: 'Cita en 1 o 2 semanas. PHQ-9 y consumo en cada visita. Si la depresión es grave o sigue sin alcohol, psiquiatría.',
      pronostico: 'Mejor cuando un solo equipo trata las dos cosas.',
      algoritmo: ['Suicidio: preguntar hoy', '¿Riesgo de abstinencia? PAWSS', 'Naltrexona o acamprosato', 'Terapia para insomnio y ánimo', 'Sin benzodiacepinas', 'Repetir PHQ-9 en semanas']
    },
    {
      nombre: 'Valorar el riesgo de suicidio', color: '#8c2e3a',
      figura: 'suicidio-niveles',
      definicion: 'Entrevista directa para decidir qué necesita hoy la persona. Preguntar no provoca el suicidio.',
      fisiopatologia: 'Suele coincidir un dolor emocional que parece sin salida, algo que lo desinhibe (como el alcohol) y un medio a la mano.',
      epidemiologia: 'Cerca de 8 % de los adultos en urgencias ha tenido ideas de suicidio recientes, aunque consulte por otra cosa.',
      factores_riesgo: ['<strong>Intento previo</strong>, sobre todo reciente: el más fuerte', 'Trastorno psiquiátrico', 'Alcohol u otra sustancia', 'Desesperanza', 'Insomnio', 'Dolor o enfermedad física', 'Maltrato en la infancia', 'Suicidio en la familia', 'Desempleo', 'Vivir solo'],
      clinica: 'A veces lo dice. Otras: despedidas, regalar cosas, «ya no voy a molestar». En cerca de la mitad de los casos solo lo contó en privado: por eso se habla también con la familia.',
      criterios_dx: 'Preguntar por ideas, <strong>plan, intención</strong>, intento previo, salud mental, sustancias y agitación. <strong>Alto</strong>: intención, intento reciente, o psicosis con ideas. <strong>Moderado</strong>: plan sin intención, o varios factores. <strong>Bajo</strong>: ideas de muerte sin plan ni intención, con apoyo. Anotar los factores que protegen. Ninguna escala sustituye esto.',
      laboratorio: 'Ninguno para medir el riesgo. Si pudo tomar algo: paracetamol, glucosa, electrocardiograma y alcohol.',
      dx_diferencial: 'Autolesión sin intención de morir, que también se valora. Delirium. Intoxicación.',
      tx_medico: '<strong>Alto</strong>: no dejarlo solo, lugar sin objetos peligrosos, psiquiatría hoy y casi siempre hospitalizar. <strong>Moderado</strong>: puede necesitar ingreso; si no, plan de crisis y cita en días. <strong>Bajo</strong>: consulta externa, plan de seguridad y teléfono de crisis.',
      tx_farmacologico: 'Ningún fármaco reemplaza la vigilancia. Se trata la causa: antidepresivo en la depresión (con vigilancia estrecha los primeros 30 días), litio en el trastorno del ánimo, clozapina en la esquizofrenia. Terapia electroconvulsiva en la depresión grave. Sin benzodiacepinas de rutina en casa.',
      criterios_uci: 'Intento reciente, intención, psicosis, manía, agitación, o nadie que lo acompañe.',
      criterios_tips: 'Si está intoxicado, observarlo y <strong>valorarlo otra vez sobrio</strong>. La confidencialidad tiene un límite: con peligro para la vida se puede hablar con la familia.',
      criterios_trasplante: 'Revisar el riesgo en cada visita: cambia en horas.',
      pronostico: 'Cerca de 95 % de los clasificados como de alto riesgo no muere por suicidio, y cerca de la mitad de las muertes ocurre en los de «bajo riesgo». La etiqueta no predice.',
      algoritmo: ['A solas y directo', 'Descartar intoxicación o trauma', 'Ideas, plan, intención, intento', 'Factores que suman y que protegen', '¿Alto? No dejarlo solo', 'Hablar con la familia', 'Escribir la decisión']
    },
    {
      nombre: 'Después de un intento de suicidio', color: '#8a3e5a',
      definicion: 'La atención de quien acaba de lastimarse con intención de morir. Empieza como cualquier urgencia médica.',
      fisiopatologia: 'El riesgo de repetir es mayor en las semanas siguientes, sobre todo al salir del hospital.',
      epidemiologia: 'Hasta la mitad de los atendidos en urgencias no va o abandona el seguimiento.',
      factores_riesgo: ['Intentos frecuentes', 'Alta sin cita', 'Sigue bebiendo', 'Lamenta haber sobrevivido', 'Vive solo'],
      clinica: 'Puede minimizarlo: «fue una tontería». Preguntar qué esperaba que pasara, si lo planeó, si evitó que lo encontraran y cómo se siente por estar vivo.',
      criterios_dx: 'Primero la <strong>parte médica</strong>: intoxicación, trauma y lo que no dijo que tomó. No dejar que lo emocional tape una urgencia física. Después, la valoración psiquiátrica, ya despierto y sobrio.',
      laboratorio: 'Si tomó algo: nivel de <strong>paracetamol</strong>, sin confiar en la dosis que cuenta; glucosa, gasometría, electrolitos, función renal y hepática, electrocardiograma. Prueba de embarazo si puede estarlo.',
      dx_diferencial: 'Sobredosis accidental, autolesión sin intención de morir, delirium.',
      tx_medico: 'Acompañante las 24 horas. Habitación sin cuerdas, objetos cortantes ni puertas con seguro. Trato respetuoso, sin sermones. Avisar a la familia. Psiquiatría antes del alta.',
      tx_farmacologico: 'El antídoto que corresponda a lo que tomó. Iniciar o ajustar el tratamiento del trastorno de fondo. La ketamina no es de rutina para el riesgo de suicidio.',
      criterios_uci: 'Los criterios de la intoxicación o la lesión. Hospital psiquiátrico: intención que sigue, psicosis, intentos repetidos o sin apoyo en casa.',
      criterios_tips: 'Nunca «alta y que pida cita». La cita, con día y nombre, se da antes de salir.',
      criterios_trasplante: 'Contacto en la primera semana y luego cada 1 o 2 semanas al inicio. Revisar el plan de seguridad cada vez.',
      pronostico: 'La mayoría no muere por suicidio. Un plan de seguridad con llamadas de seguimiento redujo casi a la mitad la conducta suicida en 6 meses.',
      algoritmo: ['Vía aérea, antídoto, trauma', 'Acompañante siempre', 'Paracetamol y electrocardiograma', 'Valorar despierto y sobrio', 'Psiquiatría', 'Plan de seguridad', 'Cita con día y nombre']
    },
    {
      nombre: 'Plan de seguridad y alta', color: '#3f6b52',
      definicion: 'Una hoja corta, escrita con la persona, que dice qué hacer cuando vuelvan las ideas. No es un «contrato de no suicidio».',
      fisiopatologia: 'Las crisis suben y bajan. Si se gana tiempo y no hay un medio a la mano, la mayoría pasa.',
      epidemiologia: 'En un estudio de 1640 personas, el plan con al menos 2 llamadas bajó la conducta suicida de 5.3 a 3 % en 6 meses, y más personas fueron a su cita.',
      factores_riesgo: ['Armas o plaguicidas en casa', 'Medicinas acumuladas', 'Alcohol', 'Sin acompañante', 'Sin cita'],
      clinica: 'Puede ir a casa si no tiene intención ni plan, está sobrio, sin psicosis, acepta el plan, tiene quien lo acompañe y una cita cercana.',
      criterios_dx: 'Hospitalizar si falta apoyo y se suman factores, si el intento fue reciente o los ha repetido, si cuenta un plan, o si las ideas vienen con abuso de sustancias, psicosis o manía. Si duda, no lo mande a casa.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Decir «ya estoy bien» para irse. Contrastarlo con la familia.',
      tx_medico: 'Seis pasos por escrito: <strong>1)</strong> mis señales de alerta; <strong>2)</strong> lo que me calma a solas; <strong>3)</strong> con quién o adónde ir para distraerme; <strong>4)</strong> a quién pedir ayuda; <strong>5)</strong> qué profesional o línea llamar; <strong>6)</strong> cómo hacer segura mi casa. En México, <strong>Línea de la Vida: 800 911 2000</strong>, las 24 horas.',
      tx_farmacologico: 'Recetar pocas dosis y que las guarde otra persona. Evitar en casa lo más tóxico en sobredosis: tricíclicos y cajas grandes de paracetamol.',
      criterios_uci: 'Regresa la intención, suspende el tratamiento o vuelve a beber.',
      criterios_tips: '<strong>Alejar los medios</strong> se asocia con menos suicidios: sacar armas y plaguicidas de la casa y guardar las medicinas bajo llave. Se pide a la familia, con el permiso de la persona.',
      criterios_trasplante: 'Llamada en los primeros días y otra después. Cita en menos de 1 semana. Las llamadas o tarjetas solas, sin plan ni tratamiento, no han mostrado efecto.',
      pronostico: 'El plan funciona si se usa: que lo lleve en el teléfono y lo conozca su familia.',
      algoritmo: ['Escribir los seis pasos', 'Hacer segura la casa', 'Familiar presente', 'Pocas dosis', 'Cita antes de 1 semana', 'Dos llamadas o más']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas en cada visita: ¿cómo durmió?, ¿cuánto bebió o usó?, ¿ha pensado en morir?',
    parametros: [
      'Diario de sueño y tiempo en cama',
      'Días de consumo y cantidad, sin juzgar',
      'Ideas, plan e intención de suicidio, aunque la visita anterior fuera tranquila',
      'Hipnóticos y benzodiacepinas: dosis y fecha para retirarlos',
      'Función hepática con naltrexona y creatinina con acamprosato',
      'Que haya naloxona en casa si hay opioides o estimulantes',
      'Quién guarda las medicinas y si siguen las armas en casa'
    ],
    criterios_uci_general: 'Respiración lenta, convulsión, delirium, temperatura alta con un estimulante, o intención de suicidio.',
    criterios_tips_general: 'Referir: opioides (equipo con experiencia), riesgo de suicidio moderado o alto, psicosis o manía, dos intentos de tratamiento sin respuesta, embarazo con consumo de una sustancia.',
    criterios_trasplante_general: 'Una recaída no es motivo de alta. Se pregunta qué pasó, se ajusta el plan y se acerca la siguiente cita.',
    prevencion: '<strong>Alcohol</strong>: una pregunta al año a todos los adultos. <strong>Tabaco</strong>: en cada consulta. <strong>Hipnóticos</strong>: receta con fecha de fin. <strong>Opioides</strong>: la dosis menor por el menor tiempo, sin benzodiacepinas. <strong>Naloxona</strong>: a quien usa opioides o estimulantes y a su familia. <strong>Suicidio</strong>: preguntar cuando hay depresión, sustancias, dolor o insomnio, y alejar los medios.'
  }
};

export const compCites = {
  'Insomnio crónico': { definicion: [3], epidemiologia: [2], criterios_dx: [1, 3], laboratorio: [3], tx_medico: [1], tx_farmacologico: [2, 4], pronostico: [2] },
  'Terapia para el insomnio, paso a paso': { definicion: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [2, 3], pronostico: [1, 2] },
  'Hipnóticos: elegir y retirar': { epidemiologia: [4], clinica: [3], criterios_dx: [3, 4], tx_medico: [3], tx_farmacologico: [3, 4, 18], criterios_uci: [3], criterios_tips: [3] },
  'Cuando no es insomnio': { factores_riesgo: [5], criterios_dx: [3], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5] },
  'Consumo de riesgo de alcohol': { epidemiologia: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6] },
  'Trastorno por consumo de alcohol': { definicion: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6] },
  'Trastorno por consumo de opioides': { fisiopatologia: [8], epidemiologia: [7], clinica: [8], criterios_dx: [9], laboratorio: [8, 9], tx_medico: [7], tx_farmacologico: [7], criterios_tips: [6, 7], criterios_trasplante: [7] },
  'Sobredosis de opioides': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [8], criterios_uci: [8], criterios_tips: [8], criterios_trasplante: [8] },
  'Intoxicación por cocaína o metanfetamina': { fisiopatologia: [9], epidemiologia: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], criterios_uci: [9], criterios_trasplante: [9] },
  'Trastorno por estimulantes y abstinencia': { epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], criterios_tips: [9] },
  'Tabaquismo': { definicion: [10], epidemiologia: [12], criterios_dx: [10, 11], tx_medico: [11], tx_farmacologico: [10, 11, 12], criterios_tips: [10] },
  'Alcohol, ánimo y sueño a la vez': { epidemiologia: [15], criterios_dx: [6, 13], laboratorio: [6], tx_farmacologico: [6], criterios_uci: [13, 14] },
  'Valorar el riesgo de suicidio': { definicion: [13], epidemiologia: [13], factores_riesgo: [13, 14], clinica: [15], criterios_dx: [13, 14], laboratorio: [14], tx_medico: [13, 15], tx_farmacologico: [15], criterios_tips: [13], pronostico: [14, 15] },
  'Después de un intento de suicidio': { epidemiologia: [14], criterios_dx: [13, 14], laboratorio: [17], tx_medico: [15], tx_farmacologico: [15], criterios_uci: [15], pronostico: [16] },
  'Plan de seguridad y alta': { epidemiologia: [16], clinica: [13], criterios_dx: [13, 15], tx_medico: [15, 16], tx_farmacologico: [15], criterios_tips: [15], criterios_trasplante: [15, 16] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Duerme 3 horas, no está cansado y tiene mil proyectos', p: 'Manía', desc: 'No es insomnio. Ni hipnótico ni antidepresivo solo.' },
  { s: 'Se duerme en la sala de espera', p: 'Apnea del sueño', desc: 'El insomnio cansa, pero rara vez duerme de día.' },
  { s: 'Bosteza, lagrimea y tiene piel de gallina', p: 'Abstinencia de opioides', desc: 'Molesta mucho, casi nunca mata.' },
  { s: 'Respira 8 veces por minuto, pupilas de punta de alfiler', p: 'Sobredosis de opioides', desc: 'Ventilar primero. Después, naloxona.' },
  { s: 'Agitado, pupilas grandes, sudando y a 40 °C', p: 'Estimulantes', desc: 'Benzodiacepina y enfriar.' },
  { s: 'Temblor por la mañana que se quita con una copa', p: 'Abstinencia alcohólica', desc: 'PAWSS antes de pedirle que deje de beber.' },
  { s: 'Regala su perro y ordena sus papeles', p: 'Riesgo de suicidio', desc: 'Preguntar hoy, a solas y con esas palabras.' }
];

export const escalaRefs = {
  'Trastorno por consumo: los 11 criterios': [6, 9],
  'Alcohol: riesgo y gravedad (calculadora disponible)': [6],
  'Elegir el fármaco para el alcohol (calculadora disponible)': [6],
  'Plan para el insomnio (calculadora disponible)': [1, 2, 3],
  'Riesgo de suicidio: qué hacer hoy (calculadora disponible)': [13, 14, 15]
};
export const escalaCalc = {
  'Alcohol: riesgo y gravedad (calculadora disponible)': 'alcoholRiesgo',
  'Elegir el fármaco para el alcohol (calculadora disponible)': 'alcoholFarmaco',
  'Plan para el insomnio (calculadora disponible)': 'insomnioPlan',
  'Riesgo de suicidio: qué hacer hoy (calculadora disponible)': 'suicidioNivel'
};

export const compGroups = [
  { title: 'Dormir mal', items: ['Insomnio crónico', 'Terapia para el insomnio, paso a paso', 'Hipnóticos: elegir y retirar', 'Cuando no es insomnio'] },
  { title: 'Adicciones', items: ['Consumo de riesgo de alcohol', 'Trastorno por consumo de alcohol', 'Trastorno por consumo de opioides', 'Sobredosis de opioides', 'Intoxicación por cocaína o metanfetamina', 'Trastorno por estimulantes y abstinencia', 'Tabaquismo'] },
  { title: 'Riesgo de suicidio', items: ['Alcohol, ánimo y sueño a la vez', 'Valorar el riesgo de suicidio', 'Después de un intento de suicidio', 'Plan de seguridad y alta'] }
];

export const complicacionesIntro = 'Quince fichas en tres grupos: dormir mal, adicciones y riesgo de suicidio. La primera del tercer grupo une los tres problemas, porque así llegan a la consulta.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Casi todo se diagnostica preguntando. Las preguntas van directas y sin juicio: quien se siente regañado responde lo que el médico quiere oír.';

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
  root: { title: '«No puedo dormir»', color: '#3f5f73', target: 'definicion' },
  branches: [
    { title: '¿Ha pensado en morir?', sub: 'Se pregunta siempre', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Con intención', sub: 'No dejarlo solo', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Sin plan ni intención', sub: 'Plan de seguridad', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿Bebe o usa algo?', sub: 'Una pregunta basta', color: '#a8562a', target: 'clasificacion', leaves: [
      { title: '2 criterios o más', sub: 'Es un trastorno', color: '#a8562a', target: 'clasificacion' },
      { title: 'Consumo de riesgo', sub: 'Intervención breve', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: '¿Es insomnio?', sub: '3 meses, daño de día', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Sí', sub: 'Terapia primero', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Ronca o mueve piernas', sub: 'Otra causa', color: '#5a4e7c', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [5, 6, 8, 9], no_invasivos: [1, 6, 14], imagen: [3] };
export const clasificacionCite = [6, 9, 15];
export const seguimientoCite = [6, 7, 9, 13, 15];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const caja = (x, y, w, h, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>` : ''}`;
const baja = (x, y) => `<path d="M${x} ${y} v16 m-5 -6 l5 6 l5 -6" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>`;
const farm = (y, nombre, dosis, para, no, color) => `
  <rect x="6" y="${y}" width="468" height="68" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="1.8"/>
  <text x="18" y="${y + 28}" font-size="15" font-weight="700" fill="var(--ink)">${nombre}</text>
  <text x="18" y="${y + 50}" font-size="13" fill="var(--ink-dim)">${dosis}</text>
  <text x="204" y="${y + 28}" font-size="13.5" fill="var(--ink)">Para: ${para}</text>
  <text x="204" y="${y + 50}" font-size="13.5" fill="var(--ink)">${no}</text>`;
const NALO = [0.04, 0.5, 2, 4, 10, 15];
const escalones = NALO.map((d, i) => `
  <rect x="${8 + i * 78}" y="${178 - i * 22}" width="72" height="${30 + i * 22}" rx="5" fill="${i ? AMBAR : VERDE}" opacity="0.32" stroke="${i ? AMBAR : VERDE}" stroke-width="1.6"/>
  <text x="${44 + i * 78}" y="${199 - i * 22}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${d} mg</text>`).join('');
const nivel = (y, t, a, b, color) => `
  <rect x="6" y="${y}" width="104" height="74" rx="8" fill="${color}" opacity="0.28" stroke="${color}" stroke-width="2"/>
  <text x="58" y="${y + 43}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <rect x="116" y="${y}" width="358" height="74" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <text x="130" y="${y + 31}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="130" y="${y + 55}" font-size="13.5" font-weight="700" fill="var(--ink)">${b}</text>`;

export const figuras = {
  'cama-solo-sueno': {
    titulo: 'Control de estímulos: la cama, solo con sueño',
    fuente: 'Guía de la academia estadounidense de sueño, 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="cs-title cs-desc">
      <title id="cs-title">Pasos del control de estímulos para el insomnio</title>
      <desc id="cs-desc">Acostarse solo con sueño. Si se duerme, despertar a la misma hora de siempre. Si no se duerme, levantarse, hacer algo tranquilo con poca luz y volver a la cama cuando regrese el sueño. Sin siestas.</desc>
      ${caja(130, 6, 220, 44, 'Acostarse solo con sueño', '', AZUL)}
      ${baja(240, 53)}
      ${caja(130, 74, 220, 40, '¿Se duerme?', '', AZUL)}
      <text x="112" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Sí</text>
      <text x="368" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">No</text>
      <path d="M180 116 L130 146 M300 116 L350 146" stroke="var(--ink-dim)" stroke-width="1.8"/>
      ${caja(6, 150, 222, 66, 'Despertar a la misma hora', 'También el domingo', VERDE)}
      ${caja(252, 150, 222, 66, 'Levantarse', 'Algo tranquilo, con poca luz', AMBAR)}
      <path d="M462 148 V28 H356 m7 -5 l-7 5 l7 5" fill="none" stroke="${AMBAR}" stroke-width="1.8"/>
      <text x="408" y="21" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Con sueño</text>
      <text x="240" y="250" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Sin siestas. Sin teléfono, tele ni trabajo en la cama</text>
      <text x="240" y="276" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Los primeros días se duerme menos. Es lo esperado</text>
    </svg>`
  },
  'farmaco-alcohol': {
    titulo: 'Fármacos para el trastorno por consumo de alcohol',
    fuente: 'Guía canadiense, 2023 (dibujo propio). Verde: primera línea. Ámbar: segunda.',
    html: `<svg viewBox="0 0 480 326" role="img" aria-labelledby="fa-title fa-desc">
      <title id="fa-title">Comparación de los cuatro fármacos para el alcohol</title>
      <desc id="fa-desc">Naltrexona, 50 mg al día, para dejarlo o reducir; no con opioides, hepatitis aguda o falla hepática. Acamprosato, 666 mg cada 8 horas, para dejarlo; no con daño renal grave ni en lactancia. Topiramato, hasta 100 mg cada 12 horas; no en embarazo, glaucoma de ángulo cerrado o cálculos renales. Gabapentina, hasta 1800 mg al día; cuidado con opioides.</desc>
      ${farm(4, 'Naltrexona', '50 mg al día', 'dejarlo o reducir', 'No: opioides, falla del hígado', VERDE)}
      ${farm(80, 'Acamprosato', '666 mg cada 8 horas', 'dejarlo', 'No: daño renal grave, lactancia', VERDE)}
      ${farm(156, 'Topiramato', 'Hasta 100 mg cada 12 horas', 'si lo anterior no sirve', 'No: embarazo, glaucoma, cálculos', AMBAR)}
      ${farm(232, 'Gabapentina', 'Hasta 1800 mg al día', 'si lo anterior no sirve', 'Cuidado: si toma opioides', AMBAR)}
      <text x="240" y="319" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Uno a la vez, 6 meses o más</text>
    </svg>`
  },
  'naloxona-escalera': {
    titulo: 'Naloxona intravenosa en el adulto: empezar con poco y subir',
    fuente: 'Boyer, New England Journal of Medicine, 2012, figura 3 (dibujo propio).',
    html: `<svg viewBox="0 0 480 276" role="img" aria-labelledby="ne-title ne-desc">
      <title id="ne-title">Escalera de dosis de naloxona</title>
      <desc id="ne-desc">Primero ventilar con bolsa y mascarilla. Después, naloxona: 0.04, 0.5, 2, 4, 10 y 15 miligramos, esperando de 2 a 3 minutos entre dosis. Parar en cuanto respira mejor.</desc>
      ${caja(8, 6, 250, 50, 'Primero: ventilar', 'Bolsa y mascarilla', ROJO)}
      ${escalones}
      <text x="240" y="234" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">2 a 3 minutos entre dosis. Parar cuando respire mejor</text>
      <text x="240" y="260" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">¿Nada con 15 mg? Buscar otra causa</text>
    </svg>`
  },
  'suicidio-niveles': {
    titulo: 'Riesgo de suicidio: qué hacer hoy',
    fuente: 'Brenner, 2020, y guía brasileña, 2021 (dibujo propio). El nivel ordena la conducta: no predice.',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="sn-title sn-desc">
      <title id="sn-title">Conducta según el nivel de riesgo de suicidio</title>
      <desc id="sn-desc">Alto: intención, intento reciente o psicosis con ideas; no dejarlo solo, psiquiatría hoy, ingreso casi siempre. Moderado: plan sin intención o varios factores; ingreso o plan de crisis con cita en días. Bajo: ideas de muerte sin plan ni intención, con apoyo; plan de seguridad y cita.</desc>
      ${nivel(4, 'Alto', 'Intención, intento reciente, o psicosis con ideas', 'No dejarlo solo. Psiquiatría hoy', ROJO)}
      ${nivel(86, 'Moderado', 'Plan sin intención, o varios factores', '¿Ingreso? Si no, plan y cita en días', AMBAR)}
      ${nivel(168, 'Bajo', 'Ideas de muerte sin plan, con apoyo', 'Plan de seguridad y cita', VERDE)}
      <text x="240" y="268" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">En los tres: alejar armas, plaguicidas y medicinas</text>
      <text x="240" y="289" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">¿Bebió? Valorarlo otra vez, ya sobrio</text>
    </svg>`
  }
};
