// topics/enfermedades-deposito-hepaticas/content.js - hierro (hemocromatosis e hiperferritinemia), cobre (Wilson) y amiloide en el hígado.
//
// Fuera: amiloidosis cardiaca y gammagrafía, en miocardiopatias; AL como enfermedad del clon, en mieloma-multiple; neuropatía por amiloide, en
// neuropatias-perifericas; cirrosis y sus complicaciones, en cirrosis-hepatica; ferritina muy alta con fiebre y citopenias, en hipertransaminasemia-critico.
//
// Avisos de lectura:
//   - Penicilamina: la tabla de [5] imprime «250-500 mg/kg/d» para iniciar. Es una errata: [4] empieza con 125 a 250 mg al día y los topes de las dos
//     (1000 a 1500 mg al día; máximo 2000 mg) solo cuadran con miligramos por día. Aquí va en mg al día.
//   - Trientina: [4] da 900 a 2700 mg al día; [5], 20 mg/kg al día con tope de 2000. Se usa [5], que es más nueva. Hay más de una sal: el producto manda.
//   - Índice pronóstico de Wilson: [4] recomienda trasplante con 11 o más; en el texto dice «mayor de 11». Se usa la recomendación.
//   - Ferritina meta: [1] baja a 50 y mantiene entre 50 y 100. Otras guías difieren (la británica induce hasta 20 a 30).
//   - Saturación: [1] pide más de 45 % en la mujer y más de 50 % en el varón y tras la menopausia; [2] usa más de 45 % en todos.
//   - Fosfatasa mayor de 1.5 veces como señal de amiloide: [7] avisa que la congestión del corazón también la sube a ese nivel.
//   - Fosfatasa/bilirrubina menor de 4 y AST/ALT mayor de 2.2: [4] recoge sensibilidad y especificidad de 100 % en una serie y que otros no lo confirmaron.
//   - Bilirrubina de más de 2 mg/dL como mal pronóstico: [6] y [7]. En [8] el corte que separó fue 0.4, en pacientes que ya habían respondido.
//   - Hay guía EASL-ERN de Wilson de 2025 (doi:10.1016/j.jhep.2024.11.007), sin texto abierto: solo se leyó el resumen. No se cita. Mantiene Leipzig, deja
//     solo quelantes en la hepatopatía importante y agrega el cobre intercambiable relativo, que aquí falta. Al conseguirla, revisar umbrales y dosis.
//   - AA: [10] atribuye parte de la fosfatasa alta a la inflamación, no al amiloide.
export const meta = {
  id: 'enfermedades-deposito-hepaticas',
  titulo: 'Enfermedades por depósito: hierro, cobre y amiloide',
  accent: '#9a5b2c'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres cosas se pueden acumular en el hígado: <strong>hierro, cobre y amiloide</strong>. Son poco comunes, pero dos tienen tratamiento sencillo si se llega a tiempo.</p>
<p style="margin:0 0 14px;"><strong>Hierro (hemocromatosis):</strong> se absorbe de más. Se quita con sangrías. <strong>Cobre (enfermedad de Wilson):</strong> no sale por la bilis. Se quita con fármacos de por vida. <strong>Amiloide:</strong> una proteína mal plegada. Se trata la fuente que la produce.</p>
<p style="margin:0;">Lo que más vas a ver no es ninguna de las tres: es una <strong>ferritina alta</strong> por alcohol, hígado graso o inflamación.</p>`;
export const definicionCite = [1, 5, 6];

export const bibliografia = [
  'European Association for the Study of the Liver. EASL Clinical Practice Guidelines on haemochromatosis. J Hepatol. 2022;77(2):479-502. doi:10.1016/j.jhep.2022.03.033',
  'Girelli D, Busti F, Brissot P, Cabantchik I, Muckenthaler MU, Porto G. Hemochromatosis classification: update and recommendations by the BIOIRON Society. Blood. 2022;139(20):3018-3029. doi:10.1182/blood.2021011338',
  'Valenti L, Corradini E, Adams LA, Aigner E, Alqahtani S, Arrese M, et al. Consensus Statement on the definition and classification of metabolic hyperferritinaemia. Nat Rev Endocrinol. 2023;19(5):299-310. doi:10.1038/s41574-023-00807-6',
  'European Association for the Study of the Liver. EASL Clinical Practice Guidelines: Wilson\'s disease. J Hepatol. 2012;56(3):671-685. doi:10.1016/j.jhep.2011.11.007',
  'Alkhouri N, Gonzalez-Peralta RP, Medici V. Wilson disease: a summary of the updated AASLD Practice Guidance. Hepatol Commun. 2023;7(6):e0150. doi:10.1097/HC9.0000000000000150',
  'Dahiya DS, Kichloo A, Singh J, Albosta M, Wani F. Gastrointestinal amyloidosis: A focused review. World J Gastrointest Endosc. 2021;13(1):1-12. doi:10.4253/wjge.v13.i1.1',
  'Xia Y, Yang T, Zhu H, Zhu Q, Han J, Wu R, et al. When AL amyloidosis meets the liver: integrating clinical insight and current understanding. Ann Hematol. 2026;105(9). doi:10.1007/s00277-026-07092-z',
  'Muchtar E, Palladini G, Schonland S, Geyer S, Dooley KE, Dispenzieri A, et al. Hepatic response criteria in light chain amyloidosis: a multicenter validation study. Haematologica. 2026;111(11):3721-3731. doi:10.3324/haematol.2025.289218',
  'Al Hamed R, Bazarbachi AH, Bazarbachi A, Malard F, Harousseau JL, Mohty M. Comprehensive Review of AL amyloidosis: some practical recommendations. Blood Cancer J. 2021;11(5):97. doi:10.1038/s41408-021-00486-4',
  'Mirioglu S, Uludag O, Hurdogan O, Kumru G, Berke I, Doumas SA, et al. AA Amyloidosis: A Contemporary View. Curr Rheumatol Rep. 2024;26(7):248-259. doi:10.1007/s11926-024-01147-8',
  'Casasnovas C, Lladó L, Borrachero C, Pérez-Santamaría PV, Muñoz-Beamud F, Losada-López IA, et al. A narrative review and expert recommendations on the assessment of the clinical manifestations, follow-up, and management of post-OLT patients with ATTRv amyloidosis. Ther Adv Neurol Disord. 2023;16:17562864231191590. doi:10.1177/17562864231191590'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede estudiarse con calma',
      tituloB: 'Actúa hoy',
      compensada: 'Ferritina alta sin síntomas, transaminasas altas que nadie explica, hígado grande con fosfatasa alta. Pide las pruebas de abajo y cita pronto.',
      descompensada: 'Joven con ictericia, anemia hemolítica con Coombs negativo e INR alargado: piensa en Wilson y llama a un centro de trasplante. Falla cardiaca con ferritina muy alta en menores de 30 años: hierro.'
    },
    laboratorio: [
      { prueba: 'Saturación de transferrina con ferritina', utilidad: 'Siempre juntas. La saturación dice si sobra hierro; la ferritina sola sube por muchas causas.' },
      { prueba: 'Gen HFE (variante C282Y)', utilidad: 'Solo si la saturación está alta, o si hay un familiar de primer grado afectado.' },
      { prueba: 'Ceruloplasmina', utilidad: 'En Wilson suele estar por debajo de 14 mg/dL. Normal no lo descarta.' },
      { prueba: 'Cobre en orina de 24 horas', utilidad: 'Más de 100 µg apoya Wilson con síntomas. Más de 40 µg ya obliga a seguir en quien no los tiene.' },
      { prueba: 'Fosfatasa alcalina', utilidad: 'En el amiloide sube mucho más que las transaminasas.' },
      { prueba: 'Cadenas ligeras libres e inmunofijación en suero y orina', utilidad: 'Ante hígado grande sin causa: buscan el clon que produce el amiloide.' }
    ],
    no_invasivos: [
      { metodo: 'Lámpara de hendidura', interpretacion: 'Busca el anillo de Kayser-Fleischer. Está en 90 % de quienes tienen síntomas neurológicos y falta en cerca de 60 % de los que solo tienen hígado.', cutoff: 'Presente o ausente' },
      { metodo: 'Elastografía en hemocromatosis', interpretacion: 'Baja: descarta fibrosis avanzada. Alta: la sugiere.', cutoff: '6.4 kPa o menos; más de 12 a 15 kPa' }
    ],
    imagen: [
      { modalidad: 'Resonancia con R2*', hallazgos: 'Mide el hierro del hígado sin biopsia. Sirve cuando el genotipo no alcanza para explicarlo.' },
      { modalidad: 'Resonancia de cerebro', hallazgos: 'En Wilson con síntomas neurológicos, antes de tratar. Se ven los ganglios basales y, pocas veces, la cara del panda.' },
      { modalidad: 'Ultrasonido de hígado', hallazgos: 'Cada 6 meses si hay cirrosis, para buscar carcinoma. En el amiloide solo se ve un hígado grande.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'En sobrecarga grave de hierro y en todo amiloide: el corazón decide el pronóstico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cinco cuentas para la consulta y la guardia. Dan el siguiente paso, no el diagnóstico final.',
    escalas: [
      { nombre: 'Ferritina alta: ¿qué sigue? (calculadora disponible)', componentes: 'Ferritina · saturación · sexo · genotipo HFE', formula: 'Umbrales EASL 2022.', interpretacion: 'Pedir el gen, medir hierro en resonancia, sangrar o buscar otra causa.' },
      { nombre: '¿Toca sangrar hoy? (calculadora disponible)', componentes: 'Fase · hemoglobina · ferritina', formula: 'EASL 2022.', interpretacion: 'Sangrar, espaciar o pausar, y cuándo repetir la ferritina.' },
      { nombre: 'Puntaje de Leipzig para Wilson (calculadora disponible)', componentes: 'Anillo · neurología · ceruloplasmina · hemólisis · cobre en hígado y orina · mutaciones', formula: 'Suma de puntos.', interpretacion: '4 o más: diagnóstico. 3: posible. 2 o menos: muy improbable.' },
      { nombre: 'Falla hepática aguda: ¿es Wilson? (calculadora disponible)', componentes: 'Fosfatasa · bilirrubina · AST · ALT · INR · leucocitos · albúmina', formula: 'Dos cocientes y el índice pronóstico revisado.', interpretacion: '11 puntos o más: trasplante.' },
      { nombre: 'Wilson: dosis y meta de cobre (calculadora disponible)', componentes: 'Fármaco · fase · peso · cobre en orina', formula: 'AASLD 2022.', interpretacion: 'Dosis del día y si el cobre en orina va corto o pasado.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Ferritina alta: la primera pregunta', color: '#9a5b2c', figura: 'hierro',
      definicion: 'La ferritina sube por muchas cosas. Lo que orienta es la <strong>saturación de transferrina</strong>.',
      criterios_dx: '<strong>Saturación de más de 45 %:</strong> puede sobrar hierro, pedir el gen HFE. <strong>De 45 % o menos:</strong> casi siempre es otra causa.',
      laboratorio: 'Pedir las dos juntas. Ferritina alta: más de 200 µg/L en la mujer y más de 300 en el varón. Agregar pruebas hepáticas, glucosa, proteína C reactiva y biometría.',
      dx_diferencial: 'La saturación también sube con <strong>cirrosis avanzada, falla hepática y alcohol</strong>. Y con anemias que sobrecargan de hierro: por eso la biometría.',
      criterios_tips: 'No pedir el gen HFE por una ferritina alta con saturación normal.',
      algoritmo: ['Ferritina y saturación', '¿Más de 45 %?', 'Sí: gen HFE', 'No: alcohol, hígado graso, inflamación']
    },
    {
      nombre: 'Ferritina alta con saturación normal', color: '#8a6a2e',
      definicion: 'Menos de 10 de cada 100 tienen de verdad <strong>hierro de más</strong>.',
      criterios_dx: 'Buscar en este orden: <strong>alcohol, hígado graso y síndrome metabólico, daño hepático agudo, inflamación y enfermedad de la sangre</strong>.',
      laboratorio: 'Glucosa, lípidos, transaminasas, proteína C reactiva y biometría. Si nada la explica, ceruloplasmina.',
      dx_diferencial: 'Causas raras: <strong>ferroportina</strong> (el hierro se queda en el bazo), falta de ceruloplasmina, e hiperferritinemia con <strong>cataratas</strong> tempranas en la familia.',
      criterios_tips: 'No sangrar por la ferritina sola. En la enfermedad de la ferroportina la sangría se tolera mal.',
      algoritmo: ['Alcohol', 'Peso, glucosa y lípidos', 'Inflamación', 'Si persiste sin causa: hepatología o hematología']
    },
    {
      nombre: 'Hiperferritinemia metabólica', color: '#8a6a2e',
      definicion: 'Ferritina alta en quien tiene <strong>hígado graso, diabetes u obesidad</strong>. Es la que más vas a ver.',
      criterios_dx: 'Más de 300 µg/L en el varón o 200 en la mujer, con hígado graso, diabetes tipo 2, obesidad, o dos datos de resistencia a la insulina. <strong>La descarta</strong> una saturación que sigue por arriba de 50 %.',
      laboratorio: 'Grado 1: menos de 550. Grado 2: de 550 a 1000. Grado 3: más de 1000. <strong>Repetirla tras 3 meses</strong> de cambios en el estilo de vida.',
      tx_medico: 'Bajar de peso, moverse, tomar menos alcohol y controlar presión, glucosa y lípidos.',
      tx_farmacologico: 'No hay fármaco para la ferritina. <strong>Las sangrías son experimentales aquí</strong>: no han mostrado un beneficio claro.',
      algoritmo: ['Descartar inflamación y alcohol', 'Hígado graso', 'Tres meses de cambios', 'Repetir', 'Más de 1000: medir hierro']
    },
    {
      nombre: 'Hemocromatosis: cuándo pensarla', color: '#9a5b2c',
      definicion: 'Falta <strong>hepcidina</strong>, el freno del hierro. El intestino absorbe de más toda la vida.',
      clinica: 'Cansancio y dolor articular. La «diabetes bronceada» con cirrosis ya casi no se ve.',
      criterios_dx: 'Pedir ferritina y saturación ante <strong>hepatopatía sin causa, artritis de 2.ª y 3.ª metacarpofalángicas</strong>, diabetes, hipogonadismo, miocardiopatía u osteoporosis sin explicación.',
      laboratorio: 'La saturación sube <strong>años antes</strong> que la ferritina. No hace falta medir hepcidina.',
      epidemiologia: 'Más de 80 % tiene dos copias de C282Y. Solo cerca de la mitad de esos llega a dañarse, y más los varones. La variante viene del norte de Europa.',
      pronostico: 'La fatiga puede mejorar con las sangrías. <strong>La artropatía, casi nunca.</strong>',
      algoritmo: ['Sospecha', 'Ferritina y saturación', 'Gen HFE', 'Medir el daño', 'Sangrar']
    },
    {
      nombre: 'Hemocromatosis: confirmarla', color: '#9a5b2c',
      definicion: 'Con el gen y dos números de sangre basta. <strong>Ya no hace falta biopsia.</strong>',
      criterios_dx: '<strong>Dos copias de C282Y</strong> más hierro alto: saturación de más de 45 % y ferritina de más de 200 en la mujer; de más de 50 % y más de 300 en el varón y tras la menopausia.',
      laboratorio: 'C282Y con H63D, o dos copias de H63D, <strong>no hacen el diagnóstico</strong>: buscar alcohol, hígado graso o diabetes, y demostrar el hierro.',
      imagen: 'Con otro genotipo, resonancia para medir hierro. En dos copias de C282Y no es obligatoria.',
      criterios_tips: 'No decir «tiene hemocromatosis» por una sola copia: es un portador.',
      algoritmo: ['Saturación alta confirmada', 'Dos C282Y: diagnóstico', 'Otro genotipo: resonancia', 'Con hierro: secuenciar']
    },
    {
      nombre: 'Hemocromatosis sin C282Y', color: '#8a4a2e',
      definicion: 'El cuadro es el mismo, <strong>el gen es otro</strong>. En la forma juvenil el daño llega antes de los 30 años.',
      criterios_dx: 'Saturación y ferritina altas, <strong>hierro en la resonancia</strong> y sin anemia, alcohol ni transfusiones que lo expliquen. Mandar a secuenciar HFE y los demás genes.',
      laboratorio: 'En personas sin ascendencia europea, C282Y es muy poco probable: se puede ir directo a la secuenciación.',
      clinica: '<strong>Juvenil:</strong> falla cardiaca, falta de pubertad o amenorrea en un joven. Se debe a hemojuvelina o hepcidina.',
      imagen: 'Resonancia de corazón en toda forma juvenil y si hay síntomas o arritmias.',
      tx_medico: 'Empezar a quitar hierro <strong>sin esperar la genética</strong>.',
      algoritmo: ['HFE no lo explica', 'Resonancia de hígado', 'Resonancia de corazón', 'Tratar', 'Secuenciar']
    },
    {
      nombre: 'Hemocromatosis: medir el daño', color: '#8a4a2e',
      definicion: 'Saber si hay <strong>cirrosis</strong> cambia todo: quién se vigila de por vida.',
      criterios_dx: 'Ferritina de menos de 1000, enzimas normales e hígado de tamaño normal: fibrosis avanzada <strong>muy improbable</strong>. Si falla alguna de las tres, elastografía o biopsia.',
      laboratorio: 'Transaminasas, glucosa, testosterona en el varón con síntomas y función tiroidea si se sospecha.',
      imagen: 'Elastografía: <strong>6.4 kPa o menos la descarta</strong>; más de 12 a 15 la sugiere. En medio, considerar biopsia.',
      complementarios: 'Sobrecarga grave: electrocardiograma y ecocardiograma. Si hay falla o arritmia, resonancia de corazón sin retrasar el tratamiento.',
      algoritmo: ['Ferritina y enzimas', 'Elastografía', 'Biopsia si hay duda', 'Corazón', 'Hormonas y huesos']
    },
    {
      nombre: 'Sangrías: quitar el hierro', color: '#8c2e3a', figura: 'sangria',
      definicion: 'La médula usa el hierro guardado para reponer la sangre que quitas. <strong>Es el tratamiento.</strong>',
      criterios_dx: 'Empezar en todo paciente con hemocromatosis y <strong>ferritina alta</strong>, aunque no tenga síntomas.',
      tx_intervencionista: '<strong>400 a 500 mL cada 1 o 2 semanas</strong>, según peso y tolerancia, hasta llegar a ferritina de 50 µg/L.',
      laboratorio: 'Hemoglobina antes de cada una: <strong>menos de 12 g/dL, espaciar; menos de 11, pausar</strong>. Ferritina cada mes o cada 4 sangrías; por debajo de 200, cada 1 o 2.',
      tx_farmacologico: 'Reponer <strong>folato y vitamina B12</strong> si faltan. Nada de hierro oral, aunque baje la hemoglobina: se espacia.',
      complementarios: 'La eritrocitaféresis saca más hierro por sesión. Es una opción donde exista.',
      algoritmo: ['Hemoglobina', 'Sangrar 400 a 500 mL', 'Repetir cada 1 o 2 semanas', 'Ferritina 50', 'Mantenimiento']
    },
    {
      nombre: 'Sangrías: mantenimiento', color: '#8c2e3a',
      definicion: 'Llegar a 50 no cura. Sin sangrías, <strong>el hierro regresa</strong>.',
      criterios_dx: 'Meta: ferritina entre <strong>50 y 100 µg/L</strong>. Se logra con 2 a 6 sangrías al año, según la persona.',
      laboratorio: 'Ferritina cada 6 meses. Sin tratamiento sube cerca de 100 por año.',
      dx_diferencial: 'Si aparece anemia o <strong>cada vez hacen falta menos sangrías</strong>, buscar otra causa: un sangrado, por ejemplo.',
      criterios_tips: 'No perseguir la saturación: suele seguir alta aunque ya no sobre hierro.',
      complementarios: 'Donar sangre puede servir de mantenimiento si no hay daño de órganos y el banco lo acepta.',
      algoritmo: ['Ferritina cada 6 meses', 'Más de 100: sangrar', 'Menos de 50: esperar', 'Revisar si cambia el ritmo']
    },
    {
      nombre: 'Si no se puede sangrar', color: '#5a4a7a',
      definicion: 'Por anemia, malas venas, corazón o rechazo. <strong>Los quelantes son la segunda opción</strong>.',
      criterios_dx: 'Primero confirmar que de verdad no se puede: probar menos volumen, más espacio o eritrocitaféresis.',
      tx_farmacologico: '<strong>Deferasirox oral</strong> es el que más datos tiene, y su uso aquí está fuera de la indicación autorizada. Lo inicia un especialista. <strong>No darlo con hepatopatía avanzada</strong> ni en el embarazo.',
      laboratorio: 'Con deferasirox: creatinina y pruebas hepáticas <strong>cada mes</strong>. Oído y vista antes de empezar y cada año.',
      complementarios: 'Un inhibidor de la bomba de protones reduce la absorción de hierro y el número de sangrías. Es una ayuda, no el tratamiento.',
      criterios_tips: 'La deferiprona puede quitar los neutrófilos: fiebre es biometría ese día.',
      algoritmo: ['¿De verdad no se puede?', 'Eritrocitaféresis', 'Deferasirox con especialista', 'Riñón e hígado cada mes']
    },
    {
      nombre: 'Vivir con hemocromatosis', color: '#3f6b52',
      definicion: 'La dieta <strong>no sustituye</strong> a las sangrías.',
      criterios_dx: 'Preguntar siempre por <strong>suplementos</strong>: hierro y vitamina C se venden sin receta.',
      laboratorio: 'Antes de un embarazo, que la ferritina no baje de 45 µg/L.',
      tx_medico: 'Evitar hierro y vitamina C en pastillas, moderar la carne roja y el alcohol. <strong>Con cirrosis, nada de alcohol.</strong>',
      prevencion: '<strong>Nada de mariscos crudos ni heridas en agua de mar.</strong> Vibrio vulnificus crece con el hierro y puede causar una sepsis mortal.',
      seguimiento_ambulatorio: 'Embarazo: casi siempre se pausan las sangrías, porque el embarazo gasta hierro. Antes, valorar si hay cirrosis.',
      algoritmo: ['Suplementos fuera', 'Alcohol', 'Mariscos cocidos', 'Planear el embarazo']
    },
    {
      nombre: 'Hemocromatosis: familia y cáncer', color: '#3d5a73',
      definicion: 'Dos pendientes que se olvidan: <strong>los hermanos y el ultrasonido</strong>.',
      criterios_dx: 'Hermanos, padres e hijos adultos: <strong>gen HFE, ferritina y saturación</strong>, con su consentimiento. Un hermano tiene 25 % de riesgo. No estudiar a menores de edad.',
      laboratorio: 'Alfafetoproteína opcional, junto al ultrasonido. Sola no sirve.',
      imagen: '<strong>Ultrasonido cada 6 meses</strong> con cirrosis, y puede ofrecerse en F3. Se sigue aunque la ferritina ya esté en meta y la fibrosis haya bajado.',
      pronostico: 'Un varón con dos copias de C282Y tiene 7 % de riesgo de cáncer de hígado a los 75 años; sin la variante, 0.6 %.',
      algoritmo: ['Avisar a la familia', 'Estudiar adultos', '¿Cirrosis o F3?', 'Ultrasonido cada 6 meses']
    },
    {
      nombre: 'Wilson: cuándo pensarlo', color: '#2f6f6a',
      definicion: 'Falla la proteína <strong>ATP7B</strong>, que tira el cobre a la bilis. Se acumula en hígado, cerebro y córnea.',
      criterios_dx: 'Pensarlo con <strong>hepatopatía sin causa a cualquier edad</strong>, y más si hay temblor, distonía o cambios de conducta; con falla hepática aguda más hemólisis; y con hemólisis que va y viene, Coombs negativo.',
      laboratorio: 'Las transaminasas pueden estar poco elevadas. Una <strong>«hepatitis autoinmune» que no responde</strong> al esteroide obliga a buscarlo.',
      epidemiologia: 'Cerca de 1 en 30,000. Suele dar la cara entre los 4 y los 40 años, pero hay casos después de los 70.',
      dx_diferencial: 'En la biopsia parece hígado graso o hepatitis autoinmune. Y puede convivir con ellos.',
      criterios_tips: 'No descartarlo por la edad.',
      algoritmo: ['Hígado sin causa', 'Ceruloplasmina', 'Cobre en orina', 'Lámpara de hendidura', 'Leipzig']
    },
    {
      nombre: 'Wilson: las pruebas', color: '#2f6f6a', figura: 'cobre',
      definicion: '<strong>Ninguna prueba sola alcanza.</strong> Se suman.',
      criterios_dx: '<strong>Anillo de Kayser-Fleischer con ceruloplasmina menor de 10 mg/dL</strong> casi siempre basta. Lo demás va al puntaje de Leipzig: 4 o más confirma.',
      laboratorio: '<strong>Ceruloplasmina:</strong> sube con inflamación, embarazo y estrógenos; baja con desnutrición, pérdida de proteína y cirrosis avanzada. <strong>Cobre en orina de 24 horas:</strong> más de 100 µg con síntomas, más de 40 sospechoso. No sirve en falla renal.',
      complementarios: '<strong>Cobre en biopsia:</strong> más de 250 µg por gramo de tejido seco. Falla por muestra pequeña y sube en la colestasis. <strong>Gen ATP7B:</strong> dos variantes confirman.',
      dx_diferencial: 'El anillo también aparece en enfermedades colestásicas crónicas. El cobre en orina sube en cualquier hepatitis grave.',
      criterios_tips: 'No usar la prueba de estímulo con penicilamina en adultos. Una tinción de cobre negativa no descarta.',
      algoritmo: ['Ceruloplasmina', 'Orina de 24 horas', 'Córnea', 'Sumar', 'Gen o biopsia si falta']
    },
    {
      nombre: 'Wilson en el sistema nervioso', color: '#3d5a73',
      definicion: 'Temblor, rigidez, <strong>mala articulación y babeo</strong> en un joven. O un cambio de conducta.',
      criterios_dx: 'Todo trastorno del movimiento o cuadro psiquiátrico raro <strong>con enzimas hepáticas alteradas</strong>. Cerca de un tercio empieza con síntomas psiquiátricos.',
      laboratorio: 'Las mismas pruebas. Aquí la ceruloplasmina casi siempre sale baja y el anillo está en 90 %.',
      imagen: 'Resonancia de cerebro <strong>antes de tratar</strong>: ganglios basales. La cara del panda es típica y rara.',
      tx_farmacologico: '<strong>El quelante puede empeorarlo al inicio</strong>, más la penicilamina. Subir despacio. La trientina o el zinc son opciones.',
      dx_diferencial: 'Con cirrosis, no confundirlo con encefalopatía. Ver Trastornos del Movimiento.',
      algoritmo: ['Joven con movimiento raro', 'Hígado y ceruloplasmina', 'Córnea y resonancia', 'Neurología', 'Subir despacio']
    },
    {
      nombre: 'Falla hepática aguda por Wilson', color: '#8c2e3a',
      definicion: 'Sin trasplante <strong>casi todos mueren</strong>. Los fármacos no alcanzan a actuar.',
      criterios_dx: 'Ictericia, INR alargado y encefalopatía con <strong>hemólisis de Coombs negativo</strong> y daño renal rápido. Apoyan: <strong>fosfatasa entre bilirrubina menor de 4</strong> y AST entre ALT mayor de 2.2.',
      laboratorio: 'Las transaminasas suben poco para lo grave que está. La fosfatasa sale baja. <strong>No esperar la ceruloplasmina</strong>: aquí orienta mal.',
      criterios_trasplante: 'Índice pronóstico revisado de <strong>11 o más: trasplante</strong>. Avisar al centro desde la sospecha.',
      tx_farmacologico: 'El quelante solo <strong>rara vez rescata</strong>. No retrasar el traslado por iniciarlo.',
      epidemiologia: 'Es la presentación en 3 a 5 %. Más en mujeres.',
      algoritmo: ['Hemólisis con Coombs negativo', 'Dos cocientes', 'Índice pronóstico', 'Llamar a trasplante', 'Estudiar hermanos']
    },
    {
      nombre: 'Wilson: empezar el quelante', color: '#2f6f6a',
      definicion: 'Quien tiene síntomas empieza con un fármaco que <strong>saque el cobre por la orina</strong>. Es para toda la vida.',
      criterios_dx: 'Síntomas de hígado o de cerebro: <strong>penicilamina o trientina</strong>. La trientina suele tolerarse mejor.',
      tx_farmacologico: '<strong>Penicilamina:</strong> 125 a 250 mg al día y subir 250 mg cada 4 a 7 días, hasta 1000 a 1500 mg al día en 2 a 4 tomas (máximo 2000). Con <strong>piridoxina 25 a 50 mg</strong> al día. <strong>Trientina:</strong> 20 mg/kg al día en 2 o 3 tomas (máximo 2000), también subiendo poco a poco. En ayuno las dos.',
      laboratorio: 'Biometría y examen de orina en las primeras semanas. <strong>Fiebre, exantema, citopenia o proteinuria</strong> entre la semana 1 y la 3: hipersensibilidad a la penicilamina.',
      criterios_tips: 'No darlo junto con hierro ni zinc. No suspenderlo de golpe: puede causar falla hepática en meses.',
      pronostico: 'El hígado mejora en 2 a 6 meses. Lo neurológico tarda hasta 3 años y puede quedar algo. Casi un tercio deja la penicilamina por efectos adversos.',
      algoritmo: ['Elegir quelante', 'Subir poco a poco', 'Ayuno', 'Sangre y orina', 'Cobre en orina']
    },
    {
      nombre: 'Wilson: zinc y mantenimiento', color: '#3f6b52',
      definicion: 'El zinc no saca cobre: <strong>impide que entre</strong> por el intestino.',
      criterios_dx: 'Primera opción en quien <strong>no tiene síntomas</strong>. También para mantener, tras más de 1 año estable con quelante.',
      tx_farmacologico: '<strong>Zinc elemental 150 mg al día</strong> en 3 tomas, media hora antes de comer. O quelante a menor dosis: penicilamina o trientina, <strong>10 a 15 mg/kg al día</strong>.',
      laboratorio: 'Al cambiar de fármaco, revisar enzimas y cobre en orina en los primeros 2 a 6 meses. <strong>Si suben las transaminasas con zinc, volver al quelante.</strong>',
      criterios_tips: 'No dejar solo con zinc a quien tiene enfermedad hepática con síntomas.',
      tx_medico: 'Evitar alimentos y agua con mucho cobre, sobre todo el primer año, con ayuda de nutrición. La dieta sola no trata.',
      algoritmo: ['¿Síntomas?', 'No: zinc', 'Estable más de 1 año: bajar', 'Vigilar 6 meses']
    },
    {
      nombre: 'Wilson: vigilar', color: '#3f6b52',
      definicion: 'La causa más común de recaída es <strong>dejar de tomarlo</strong>.',
      criterios_dx: 'Cobre en orina de 24 horas, ya estable: <strong>penicilamina 200 a 500 µg; trientina 150 a 500; zinc, menos de 100</strong>.',
      laboratorio: 'Cada 6 meses: pruebas hepáticas, INR, biometría, examen de orina, cobre y ceruloplasmina. Cobre en orina, al menos cada año.',
      dx_diferencial: '<strong>Se pasó la dosis:</strong> anemia, neutropenia, ferritina alta, o cobre de menos de 100 µg con quelante o de 20 o menos con zinc. <strong>No lo toma:</strong> cobre que sube y enzimas que empeoran.',
      tx_farmacologico: 'Si hay sobretratamiento, bajar la dosis o hacer una pausa corta. No suspenderlo por meses.',
      complementarios: 'Con cirrosis: buscar várices y cáncer de hígado, y poner vacunas de hepatitis A y B.',
      algoritmo: ['¿Lo toma?', 'Cobre en orina', 'Biometría y orina', 'Ajustar', 'Cirrosis: vigilar cáncer']
    },
    {
      nombre: 'Wilson: embarazo y familia', color: '#3d5a73',
      definicion: 'El tratamiento <strong>no se suspende</strong> en el embarazo.',
      criterios_dx: '<strong>Hermanos: estudiarlos a todos.</strong> Cada uno tiene 25 % de riesgo. Con las variantes del paciente, basta el gen. Los hijos, 0.5 %.',
      laboratorio: 'Sin genética: pruebas hepáticas, ceruloplasmina, cobre en orina y lámpara de hendidura.',
      tx_farmacologico: 'En el embarazo: seguir, y <strong>bajar la dosis del quelante</strong>. El zinc queda igual. Lactancia: no se recomienda con quelante.',
      pronostico: 'Aborto espontáneo en 26 % de los embarazos; bastante menos en quienes ya estaban en tratamiento.',
      criterios_tips: 'Con cirrosis descompensada, desaconsejar el embarazo. Evitar los dispositivos intrauterinos de cobre.',
      algoritmo: ['Hermanos', 'Gen o pruebas', 'Consejo antes del embarazo', 'Bajar quelante, no quitarlo']
    },
    {
      nombre: 'Hígado grande y fosfatasa alta', color: '#a8486a', figura: 'amiloide',
      definicion: 'El amiloide se mete entre las células y <strong>las aprieta sin matarlas</strong>.',
      criterios_dx: 'Hígado grande y duro con <strong>fosfatasa alta y transaminasas casi normales</strong>, sin causa. En amiloidosis ya probada, cuenta como hígado afectado una fosfatasa de más de 1.5 veces el límite.',
      laboratorio: 'Fosfatasa y GGT muy altas, bilirrubina normal al inicio. <strong>Proteinuria</strong> y NT-proBNP: el riñón y el corazón casi siempre participan.',
      clinica: 'Pérdida de peso y cansancio. Buscar <strong>lengua grande</strong>, edema y hormigueo en los pies.',
      dx_diferencial: '<strong>Hígado congestivo:</strong> el corazón con amiloide también sube la fosfatasa. También metástasis y colestasis.',
      pronostico: 'Bilirrubina de más de 2 mg/dL: enfermedad avanzada y mal pronóstico.',
      algoritmo: ['Hígado grande sin causa', '¿Proteinuria?', 'Cadenas ligeras', 'Biopsia de grasa', 'Tipificar']
    },
    {
      nombre: 'Amiloide: confirmar y tipificar', color: '#a8486a',
      definicion: 'Ver amiloide no basta. Hay que saber <strong>qué proteína es</strong>, porque el tratamiento es distinto.',
      criterios_dx: '<strong>Rojo Congo positivo</strong> con brillo verde manzana en luz polarizada. Después, tipificar: espectrometría de masas es el estándar.',
      laboratorio: '<strong>Cadenas ligeras libres e inmunofijación</strong> en suero y orina a todos. Encontrar un clon apoya AL, pero no reemplaza la tipificación.',
      tx_intervencionista: 'Empezar por <strong>grasa abdominal, médula o glándula salival</strong>. Si hay que biopsiar el hígado, por vía transyugular: sangra más.',
      epidemiologia: 'En una serie de 58 hígados con amiloide: AL 55 %, transtiretina 26 %, AA 7 % y apolipoproteína A1 7 %.',
      criterios_tips: 'Una biopsia de grasa negativa no lo descarta si la sospecha es alta: tomar del órgano afectado.',
      algoritmo: ['Buscar el clon', 'Grasa y médula', 'Rojo Congo', 'Tipificar', 'Corazón y riñón']
    },
    {
      nombre: 'Amiloidosis AL en el hígado', color: '#8c2e3a',
      definicion: 'Un clon pequeño de células plasmáticas fabrica la cadena ligera. <strong>Se trata el clon</strong>, no el hígado.',
      criterios_dx: 'El hígado participa en 10 a 20 %, y muy rara vez es el único. El pronóstico lo marca <strong>el corazón</strong>: troponina y NT-proBNP al diagnóstico.',
      laboratorio: '<strong>Responde el hígado</strong> cuando la fosfatasa baja más de la mitad o se normaliza. Tarda: la mediana fue de 13 meses.',
      tx_farmacologico: '<strong>Daratumumab con ciclofosfamida, bortezomib y dexametasona</strong> es el inicio habitual. Lo indica hematología, y pronto. Trasplante autólogo en cerca de 1 de cada 5.',
      criterios_trasplante: 'El trasplante de hígado casi no se usa en AL.',
      seguimiento_ambulatorio: 'Si a los 12 a 18 meses el hígado no responde y no hubo trasplante autólogo, <strong>revisar si el clon sigue activo</strong>.',
      algoritmo: ['Hematología esta semana', 'Estadificar corazón', 'Tratar el clon', 'Fosfatasa en serie']
    },
    {
      nombre: 'Amiloidosis AA', color: '#8a6a2e',
      definicion: 'Años de <strong>inflamación sin control</strong> terminan en depósito. El riñón es el más dañado.',
      criterios_dx: 'Inflamación crónica más <strong>proteinuria</strong>. Biopsia con amiloide AA. Hasta 20 % no tiene una causa clara.',
      laboratorio: 'Proteína en orina y creatinina: alteradas en más de 90 %. La fosfatasa sube en pocos y a veces es por la misma inflamación. <strong>La falla hepática es rara.</strong>',
      factores_riesgo: ['Artritis reumatoide y espondiloartritis', 'Tuberculosis, osteomielitis y bronquiectasias', 'Enfermedad de Crohn', 'Fiebre mediterránea familiar', 'Infecciones por drogas inyectadas'],
      tx_farmacologico: '<strong>Apagar la inflamación.</strong> Infección: antimicrobiano. Artritis: biológico; tocilizumab bajó más la proteína que los anti-TNF. Fiebre mediterránea familiar: colchicina. Con proteinuria, IECA o ARA II.',
      algoritmo: ['¿Qué inflama?', 'Proteinuria', 'Biopsia', 'Apagar la causa', 'Proteger el riñón']
    },
    {
      nombre: 'Transtiretina y el hígado', color: '#5a4a7a',
      definicion: 'El hígado <strong>fabrica</strong> la transtiretina que daña al nervio y al corazón. Él casi no se enferma.',
      criterios_dx: 'Neuropatía con disautonomía o corazón rígido, sobre todo si hay familia afectada. <strong>Primero descartar AL</strong>; después, tipificar y pedir el gen TTR.',
      laboratorio: 'Cadenas ligeras libres e inmunofijación negativas. Con un clon presente no se puede dar por hecho que sea transtiretina.',
      tx_farmacologico: 'En la hereditaria: <strong>estabilizadores</strong> (tafamidis, diflunisal) y <strong>silenciadores</strong> (patisirán, inotersén). Lo decide un centro con experiencia.',
      criterios_trasplante: 'El trasplante de hígado quita la fuente de la proteína mutada. Pero <strong>la enfermedad puede seguir</strong> en nervio y corazón con la proteína normal. Donde hay fármacos, hoy se usa poco.',
      dx_diferencial: 'Para el estudio del corazón, ver Miocardiopatías. Para el nervio, Neuropatías Periféricas.',
      algoritmo: ['Descartar AL', 'Gen TTR', 'Estabilizador o silenciador', 'Estudiar a la familia']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que más se escapa en el pase de visita.',
    parametros: [
      'Ferritina alta en un paciente grave: casi siempre es inflamación. Repetirla semanas después del alta, con saturación',
      'Joven con falla hepática y anemia: Coombs, fosfatasa entre bilirrubina, y llamar a trasplante',
      'Wilson hospitalizado: no suspender su quelante ni su zinc. Si está en ayuno, preguntar cómo darlo',
      'Penicilamina: revisar que tenga piridoxina',
      'Hemocromatosis con fiebre: preguntar por mariscos crudos y heridas en el mar',
      'Sospecha de Vibrio: es una urgencia. En la sepsis fulminante muere más de la mitad',
      'Hígado grande con proteinuria: pedir cadenas ligeras antes de la biopsia de hígado',
      'Alta con diagnóstico nuevo: dejar escrito quién va a estudiar a los hermanos'
    ],
    criterios_uci_general: 'Falla hepática aguda por Wilson, falla cardiaca o arritmia por hierro, y sepsis por Vibrio en quien tiene hierro de más. En las tres, el traslado o el tratamiento no esperan a la genética.'
  }
};

export const compCites = {
  'Ferritina alta: la primera pregunta': { criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [1, 2] },
  'Ferritina alta con saturación normal': { definicion: [2], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], criterios_tips: [2] },
  'Hiperferritinemia metabólica': { criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3] },
  'Hemocromatosis: cuándo pensarla': { definicion: [1, 2], clinica: [1, 2], criterios_dx: [1], laboratorio: [2, 1], epidemiologia: [1, 2], pronostico: [1] },
  'Hemocromatosis: confirmarla': { definicion: [1, 2], criterios_dx: [1], laboratorio: [1, 2], imagen: [1] },
  'Hemocromatosis sin C282Y': { criterios_dx: [1, 2], laboratorio: [1, 2], clinica: [1, 2], imagen: [1], tx_medico: [2, 1] },
  'Hemocromatosis: medir el daño': { criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1] },
  'Sangrías: quitar el hierro': { criterios_dx: [1], tx_intervencionista: [1], laboratorio: [1], tx_farmacologico: [1], complementarios: [1] },
  'Sangrías: mantenimiento': { criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], criterios_tips: [2], complementarios: [1] },
  'Si no se puede sangrar': { criterios_dx: [1], tx_farmacologico: [1], laboratorio: [1], complementarios: [1], criterios_tips: [1] },
  'Vivir con hemocromatosis': { definicion: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], prevencion: [1], seguimiento_ambulatorio: [1] },
  'Hemocromatosis: familia y cáncer': { criterios_dx: [1], laboratorio: [1], imagen: [1], pronostico: [1] },
  'Wilson: cuándo pensarlo': { definicion: [5], criterios_dx: [5, 4], laboratorio: [5], epidemiologia: [5], dx_diferencial: [5, 4], criterios_tips: [4, 5] },
  'Wilson: las pruebas': { criterios_dx: [4], laboratorio: [4, 5], complementarios: [4, 5], dx_diferencial: [4], criterios_tips: [4] },
  'Wilson en el sistema nervioso': { definicion: [4], criterios_dx: [4], laboratorio: [4, 5], imagen: [4, 5], tx_farmacologico: [4, 5], dx_diferencial: [4] },
  'Falla hepática aguda por Wilson': { definicion: [4, 5], criterios_dx: [4, 5], laboratorio: [4], criterios_trasplante: [4], tx_farmacologico: [4], epidemiologia: [5] },
  'Wilson: empezar el quelante': { criterios_dx: [4, 5], tx_farmacologico: [4, 5], laboratorio: [4, 5], criterios_tips: [5, 4], pronostico: [4, 5] },
  'Wilson: zinc y mantenimiento': { definicion: [4, 5], criterios_dx: [5], tx_farmacologico: [5, 4], laboratorio: [5, 4], criterios_tips: [4], tx_medico: [4, 5] },
  'Wilson: vigilar': { criterios_dx: [5], laboratorio: [5, 4], dx_diferencial: [5], tx_farmacologico: [5], complementarios: [5] },
  'Wilson: embarazo y familia': { criterios_dx: [4], laboratorio: [5], tx_farmacologico: [4], pronostico: [5], criterios_tips: [5, 4] },
  'Hígado grande y fosfatasa alta': { criterios_dx: [7, 8], laboratorio: [7, 9], clinica: [6, 7, 9], dx_diferencial: [7, 8], pronostico: [6, 7] },
  'Amiloide: confirmar y tipificar': { criterios_dx: [6, 9], laboratorio: [9, 7], tx_intervencionista: [7, 6], epidemiologia: [7], criterios_tips: [10] },
  'Amiloidosis AL en el hígado': { definicion: [7, 9], criterios_dx: [8, 9], laboratorio: [8], tx_farmacologico: [7, 9], criterios_trasplante: [7], seguimiento_ambulatorio: [8] },
  'Amiloidosis AA': { definicion: [10], criterios_dx: [10], laboratorio: [10], factores_riesgo: [10], tx_farmacologico: [10] },
  'Transtiretina y el hígado': { definicion: [11, 9], criterios_dx: [9, 11], laboratorio: [9], tx_farmacologico: [6, 11], criterios_trasplante: [11, 6] }
};

export const estigmasTitulo = 'Pistas que orientan rápido';
export const estigmas = [
  { s: 'Dolor en los nudillos del índice y el medio', p: 'Hemocromatosis', desc: 'Ferritina y saturación, no solo factor reumatoide.' },
  { s: 'Anillo café en el borde de la córnea', p: 'Enfermedad de Wilson', desc: 'Se confirma con lámpara de hendidura.' },
  { s: 'Joven con temblor y transaminasas altas', p: 'Enfermedad de Wilson', desc: 'Ceruloplasmina y cobre en orina.' },
  { s: 'Falla hepática con fosfatasa baja y hemólisis', p: 'Wilson fulminante', desc: 'Llamar hoy a trasplante.' },
  { s: 'Falla cardiaca antes de los 30 con ferritina muy alta', p: 'Hemocromatosis juvenil', desc: 'Quitar hierro sin esperar el gen.' },
  { s: 'Lengua grande con hígado grande', p: 'Amiloidosis AL', desc: 'Cadenas ligeras e inmunofijación.' },
  { s: 'Artritis de años con proteinuria', p: 'Amiloidosis AA', desc: 'Biopsia y control de la inflamación.' }
];

export const escalaRefs = {
  'Ferritina alta: ¿qué sigue? (calculadora disponible)': [1, 2, 3],
  '¿Toca sangrar hoy? (calculadora disponible)': [1],
  'Puntaje de Leipzig para Wilson (calculadora disponible)': [4],
  'Falla hepática aguda: ¿es Wilson? (calculadora disponible)': [4],
  'Wilson: dosis y meta de cobre (calculadora disponible)': [5, 4]
};
export const escalaCalc = {
  'Ferritina alta: ¿qué sigue? (calculadora disponible)': 'depHierro',
  '¿Toca sangrar hoy? (calculadora disponible)': 'depSangria',
  'Puntaje de Leipzig para Wilson (calculadora disponible)': 'depLeipzig',
  'Falla hepática aguda: ¿es Wilson? (calculadora disponible)': 'depFalla',
  'Wilson: dosis y meta de cobre (calculadora disponible)': 'depCobre'
};
export const compGroups = [
  { title: 'Ferritina alta', items: ['Ferritina alta: la primera pregunta', 'Ferritina alta con saturación normal', 'Hiperferritinemia metabólica'] },
  { title: 'Hierro: hemocromatosis', items: ['Hemocromatosis: cuándo pensarla', 'Hemocromatosis: confirmarla', 'Hemocromatosis sin C282Y', 'Hemocromatosis: medir el daño', 'Sangrías: quitar el hierro', 'Sangrías: mantenimiento', 'Si no se puede sangrar', 'Vivir con hemocromatosis', 'Hemocromatosis: familia y cáncer'] },
  { title: 'Cobre: enfermedad de Wilson', items: ['Wilson: cuándo pensarlo', 'Wilson: las pruebas', 'Wilson en el sistema nervioso', 'Falla hepática aguda por Wilson', 'Wilson: empezar el quelante', 'Wilson: zinc y mantenimiento', 'Wilson: vigilar', 'Wilson: embarazo y familia'] },
  { title: 'Amiloide', items: ['Hígado grande y fosfatasa alta', 'Amiloide: confirmar y tipificar', 'Amiloidosis AL en el hígado', 'Amiloidosis AA', 'Transtiretina y el hígado'] }
];

export const complicacionesIntro = 'Veinticinco fichas cortas en cuatro grupos. Empieza por la ferritina alta: es la que verás esta semana.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'Cómo se ve',
  criterios_dx: 'Cómo decidir',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Datos de gravedad',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Trasplante',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'En la guardia',
  prevencion: 'Prevención'
};
export const diagnosticoIntro = 'Qué pedir para cada depósito. Casi todo empieza con sangre y orina; la biopsia va al final.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la guardia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué encontraste?', color: '#9a5b2c', target: 'definicion' },
  branches: [
    { title: 'Ferritina alta', sub: '¿Y la saturación?', color: '#9a5b2c', target: 'complicaciones', leaves: [
      { title: 'Más de 45 %', sub: 'Gen HFE', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Normal', sub: 'Otra causa', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Joven con hígado enfermo', sub: 'Wilson', color: '#2f6f6a', target: 'complicaciones', leaves: [
      { title: 'Estable', sub: 'Leipzig', color: '#2f6f6a', target: 'clasificacion' },
      { title: 'Falla aguda', sub: 'Trasplante', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Hígado grande', sub: 'Fosfatasa alta', color: '#a8486a', target: 'complicaciones', leaves: [
      { title: 'Con un clon', sub: 'AL', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Con inflamación', sub: 'AA', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Quiero decidir', sub: 'Cinco cuentas', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: '¿Sangró hoy?', sub: 'Hierro', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Dosis y meta', sub: 'Cobre', color: '#3d5a73', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 4, 5], laboratorio: [1, 5, 7, 9], no_invasivos: [5, 1], imagen: [1, 4, 5] };
export const clasificacionCite = [1, 4, 5];
export const seguimientoCite = [1, 4, 5];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', HIERRO = '#9a5b2c', COBRE = '#2f6f6a', ROSA = '#a8486a';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const caja = (x, y, w, h, c, lineas) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"/>` + lineas.map((t, i) => rot(x + w / 2, y + h / 2 + 5 + (i - (lineas.length - 1) / 2) * 19, t, 'middle', i === 0)).join('');
const fl = (x1, y1, x2, y2, c = 'var(--ink)') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const HIGADO = 'M70 70 Q150 28 270 52 Q330 64 326 96 Q312 124 250 134 Q210 176 130 178 Q66 170 58 126 Q54 90 70 70 Z';

export const figuras = {
  'hierro': {
    titulo: 'Ferritina alta: por dónde seguir',
    fuente: 'Umbrales de la guía EASL 2022 (esquema propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="dep-h-t dep-h-d">
      <title id="dep-h-t">Ferritina alta: por dónde seguir</title>
      <desc id="dep-h-d">Ferritina alta: medir la saturación de transferrina. Si es de 45 por ciento o menos, buscar alcohol, hígado graso o inflamación. Si es mayor, pedir el gen HFE. Con dos copias de C282Y, sangrías. Con otro resultado, resonancia para medir el hierro.</desc>
      ${caja(130, 10, 220, 48, HIERRO, ['Ferritina alta', '¿Y la saturación?'])}
      ${fl(190, 60, 118, 88)}${fl(290, 60, 362, 88)}
      ${caja(14, 92, 206, 48, AMBAR, ['45 % o menos', 'Casi nunca sobra hierro'])}
      ${caja(260, 92, 206, 48, HIERRO, ['Más de 45 %', 'Pedir gen HFE'])}
      ${fl(117, 142, 117, 166)}${fl(312, 142, 312, 166)}${fl(414, 142, 414, 166)}
      ${caja(14, 170, 206, 86, AMBAR, ['Buscar la causa', 'Alcohol', 'Hígado graso, diabetes', 'Inflamación'])}
      ${caja(260, 170, 98, 86, ROJO, ['Dos', 'copias de', 'C282Y'])}
      ${caja(368, 170, 98, 86, AZUL, ['Otro', 'resultado'])}
      ${fl(117, 258, 117, 282)}${fl(309, 258, 309, 282)}${fl(417, 258, 417, 282)}
      ${caja(14, 286, 206, 48, VERDE, ['Tratar eso', 'Repetir en 3 meses'])}
      ${caja(260, 286, 98, 48, ROJO, ['Sangrías'])}
      ${caja(368, 286, 98, 48, AZUL, ['Resonancia', 'de hígado'])}
      ${pie(362, 'La ferritina avisa; la saturación decide')}
    </svg>`
  },
  'sangria': {
    titulo: 'Sangrías: bajar y luego mantener',
    fuente: 'Metas de la guía EASL 2022. La curva es un ejemplo.',
    html: `<svg viewBox="0 0 480 340" role="img" aria-labelledby="dep-s-t dep-s-d">
      <title id="dep-s-t">Sangrías: bajar y luego mantener</title>
      <desc id="dep-s-d">La ferritina baja en escalones con sangrías cada una o dos semanas hasta 50. Después oscila entre 50 y 100 con dos a seis sangrías al año. Con hemoglobina menor de 12 se espacian y con menos de 11 se pausan.</desc>
      <path d="M60 20 V240 H466" fill="none" stroke="var(--ink)" stroke-opacity=".5" stroke-width="1.6"/>
      <rect x="61" y="196" width="405" height="22" fill="${VERDE}" fill-opacity=".22"/>
      ${rot(52, 201, '100', 'end')}${rot(52, 223, '50', 'end')}
      ${rot(68, 20, 'Ferritina', 'start', true)}
      <path d="M66 44 H86 V68 H106 V92 H126 V116 H146 V138 H166 V158 H186 V176 H206 V192 H226 V206 H246 V218" fill="none" stroke="${ROJO}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M246 218 L296 198 V217 L350 198 V217 L404 198 V217 L452 199" fill="none" stroke="${VERDE}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M250 30 V236" stroke="var(--ink)" stroke-opacity=".4" stroke-dasharray="4 5"/>
      ${rot(154, 64, 'Bajar', 'start', true)}${rot(154, 84, 'cada 1 o 2', 'start')}${rot(154, 103, 'semanas', 'start')}
      ${rot(358, 120, 'Mantener', 'middle', true)}${rot(358, 140, '2 a 6 al año', 'middle')}
      ${rot(154, 262, 'Hasta llegar a 50', 'middle')}${rot(358, 262, 'Entre 50 y 100', 'middle')}
      ${rot(240, 294, 'Hemoglobina: menos de 12, espaciar', 'middle')}
      ${pie(320, 'Menos de 11: pausar')}
    </svg>`
  },
  'cobre': {
    titulo: 'Wilson: el cobre no encuentra la salida',
    fuente: 'Dibujo propio, esquemático.',
    html: `<svg viewBox="0 0 480 390" role="img" aria-labelledby="dep-c-t dep-c-d">
      <title id="dep-c-t">Wilson: el cobre no encuentra la salida</title>
      <desc id="dep-c-d">El cobre entra del intestino al hígado. La salida a la bilis está cerrada, así que se acumula y pasa a la sangre: llega al cerebro, a la córnea y a la orina. El zinc cierra la entrada y los quelantes abren la salida por la orina.</desc>
      <path d="${HIGADO}" fill="${COBRE}" fill-opacity=".2" stroke="${COBRE}" stroke-width="2.4"/>
      ${[[110, 90], [140, 76], [172, 92], [206, 78], [240, 88], [126, 122], [160, 126], [196, 118], [232, 112], [142, 152], [178, 150], [274, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${COBRE}"/>`).join('')}
      ${rot(92, 26, 'Hígado lleno de cobre', 'start', true)}
      ${fl(92, 236, 92, 178, COBRE)}${rot(92, 258, 'Intestino', 'middle', true)}${rot(92, 278, 'Entra', 'middle')}
      ${fl(190, 176, 190, 214)}<path d="M176 222 L204 250 M204 222 L176 250" stroke="${ROJO}" stroke-width="5" stroke-linecap="round"/>
      ${rot(190, 278, 'Bilis: cerrada', 'middle')}
      ${fl(328, 84, 366, 58, COBRE)}${fl(330, 98, 366, 118, COBRE)}${fl(300, 130, 342, 214, COBRE)}
      ${rot(374, 56, 'Cerebro', 'start', true)}${rot(374, 76, 'Temblor', 'start')}
      ${rot(374, 124, 'Córnea', 'start', true)}${rot(374, 144, 'Anillo', 'start')}
      ${rot(352, 236, 'Orina', 'middle', true)}${rot(352, 256, 'Cobre alto', 'middle')}
      ${caja(14, 296, 216, 48, VERDE, ['Zinc', 'Cierra la entrada'])}
      ${caja(250, 296, 216, 48, AZUL, ['Penicilamina, trientina', 'Lo sacan por la orina'])}
      ${pie(376, 'Los dos caminos son para toda la vida')}
    </svg>`
  },
  'amiloide': {
    titulo: 'Tres amiloides, tres fuentes',
    fuente: 'Dibujo propio con Dahiya, 2021; Mirioglu, 2024, y Xia, 2026.',
    html: `<svg viewBox="0 0 480 352" role="img" aria-labelledby="dep-a-t dep-a-d">
      <title id="dep-a-t">Tres amiloides, tres fuentes</title>
      <desc id="dep-a-d">AL: lo produce un clon de células plasmáticas y se trata el clon. AA: lo produce la inflamación crónica y se controla la causa. Transtiretina: la fabrica el hígado y se estabiliza o se silencia. En los tres, rojo Congo y tipificar.</desc>
      ${[[12, ROJO, 'AL', ['Un clon de', 'la médula'], ['Hígado grande,', 'corazón, riñón'], ['Tratar', 'el clon']], [168, AMBAR, 'AA', ['Inflamación', 'de años'], ['Sobre todo', 'el riñón'], ['Apagar', 'la causa']], [324, AZUL, 'Transtiretina', ['La fabrica', 'el hígado'], ['Nervio y', 'corazón'], ['Estabilizar', 'o silenciar']]].map(([x, c, t, a, b, d]) => `<rect x="${x}" y="10" width="144" height="286" rx="10" fill="${c}" fill-opacity=".13" stroke="${c}" stroke-width="1.8"/>` + rot(x + 72, 36, t, 'middle', true) + `<text x="${x + 72}" y="66" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Viene de</text>` + rot(x + 72, 86, a[0], 'middle') + rot(x + 72, 105, a[1], 'middle') + `<text x="${x + 72}" y="142" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Daña</text>` + rot(x + 72, 162, b[0], 'middle') + rot(x + 72, 181, b[1], 'middle') + `<text x="${x + 72}" y="218" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Se trata</text>` + rot(x + 72, 240, d[0], 'middle', true) + rot(x + 72, 259, d[1], 'middle', true)).join('')}
      ${pie(330, 'Primero rojo Congo; después, saber cuál es')}
    </svg>`
  }
};
