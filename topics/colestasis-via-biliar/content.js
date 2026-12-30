// topics/colestasis-via-biliar/content.js - colestasis, cálculos, colangitis aguda, colangitis biliar primaria, esclerosante y por IgG4.
//
// Fuera: criterios de Tokio punto por punto y sus calculadoras, en abdomen-agudo; pancreatitis biliar, en pancreatitis-aguda-cronica;
// fármacos que dan colestasis y valor R, en hepatotoxicidad-farmacos; colestasis del embarazo, en complicaciones-embarazo;
// cirrosis y sus complicaciones, en cirrosis-hepatica. Los tumores de la vía biliar tienen su propia entrada del temario.
//
// Avisos de lectura:
//   - Riesgo de cálculo en el colédoco: [4] manda a CPRE con un cálculo visto en cualquier imagen. [3] pide cautela si solo lo vio el ultrasonido y prefiere confirmarlo.
//   - Pólipos: corte general de 10 mm en [9]. En colangitis esclerosante, [8] pide considerar cirugía desde más de 8 mm y [9] desde 6 mm.
//   - Antibiótico en colangitis: [11] da 3 a 5 días con drenaje; [17], de 4 a 7 tras controlar el foco. [17] propone dar el antibiótico antes de los
//     cultivos: no se copió, porque la práctica es tomarlos antes si no retrasan la dosis.
//   - Dosis de antibióticos: las de [11], intravenosas y con función renal normal.
//   - Drenaje en colangitis: [1] encontró menos muertes con drenaje temprano en el grado II, no en el III. No se concluye que el grave pueda esperar.
//   - Ácido obeticólico: [7] lo limita y [6] recoge que la EMA lo retiró en 2024. No se ofrece como opción.
//   - Paris II: [6] pide bilirrubina normal; la herramienta acepta hasta el límite superior del laboratorio.
//   - Dosis para la comezón: rangos de [6] y [8], que no coinciden del todo. Se escriben los de cada una en su ficha.
//   - IgG4: el tratamiento sale del resumen de [16]; su texto completo no está abierto en PMC.
//   - Colecistitis sin cálculos: no hay guía propia. [18] es una serie de un solo hospital.
export const meta = {
  id: 'colestasis-via-biliar',
  titulo: 'Colestasis y enfermedades de la vía biliar',
  accent: '#5f6b2a'
};

export const definicionText = `<p style="margin:0 0 14px;">Colestasis es que <strong>la bilis no llega al intestino</strong>. O algo tapa el tubo, o el hígado no la mueve.</p>
<p style="margin:0 0 14px;">Casi todo empieza con una pregunta: <strong>¿los conductos están dilatados?</strong> Si lo están, busca qué los tapa. Si no, busca una enfermedad de los conductos pequeños o un fármaco.</p>
<p style="margin:0;">Y una regla que no espera: <strong>fiebre más ictericia es colangitis</strong> hasta demostrar lo contrario.</p>`;
export const definicionCite = [1, 12];

export const bibliografia = [
  'Kiriyama S, Kozaka K, Takada T, Strasberg SM, Pitt HA, Gabata T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17-30. doi:10.1002/jhbp.512',
  'Yokoe M, Hata J, Takada T, Strasberg SM, Asbun HJ, Wakabayashi G, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41-54. doi:10.1002/jhbp.515',
  'Pisano M, Allievi N, Gurusamy K, Borzellino G, Cimbanassi S, Boerna D, et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World J Emerg Surg. 2020;15(1):61. doi:10.1186/s13017-020-00336-x',
  'ASGE Standards of Practice Committee, Buxbaum JL, Abbas Fehmi SM, Sultan S, Fishman DS, Qumseya BJ, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075-1105.e15. doi:10.1016/j.gie.2018.10.001',
  'Alzoubi M, Omar Saleh A, Omari FA, Shatnawi K, Hyari B, Qashou A, et al. Asymptomatic gallstones: Cumulative incidence proportion, incidence rate, and risk factors for symptoms development: Systematic review and meta-analysis. PLoS One. 2026;21(3):e0345462. doi:10.1371/journal.pone.0345462',
  'Halilbasic E, Tatscher E, Aigner E, Burghart L, Graziadei I, Hametner-Schreil S, et al. Austrian Society of Gastroenterology and Hepatology (ÖGGH) consensus on primary biliary cholangitis. Wien Klin Wochenschr. 2026;138(Suppl 13):831-858. doi:10.1007/s00508-026-02798-6',
  'Lindor KD, Bowlus CL, Boyer J, Levy C, Mayo M. Primary biliary cholangitis: 2021 practice guidance update from the American Association for the Study of Liver Diseases. Hepatology. 2022;75(4):1012-1013. doi:10.1002/hep.32117',
  'Bowlus CL, Arrivé L, Bergquist A, Deneau M, Forman L, Ilyas SI, et al. AASLD practice guidance on primary sclerosing cholangitis and cholangiocarcinoma. Hepatology. 2023;77(2):659-702. doi:10.1002/hep.32771',
  'Foley KG, Lahaye MJ, Thoeni RF, Soltes M, Dewhurst C, Barbu ST, et al. Management and follow-up of gallbladder polyps: updated joint guidelines between the ESGAR, EAES, EFISDS and ESGE. Eur Radiol. 2022;32(5):3358-3368. doi:10.1007/s00330-021-08384-w',
  'Naitoh I, Nakazawa T. Classification and Diagnostic Criteria for IgG4-Related Sclerosing Cholangitis. Gut Liver. 2022;16(1):28-36. doi:10.5009/gnl210116',
  'Sartelli M, Coccolini F, Kluger Y, Agastra E, Abu-Zidan FM, Abbas AES, et al. WSES/GAIS/SIS-E/WSIS/AAST global clinical pathways for patients with intra-abdominal infections. World J Emerg Surg. 2021;16(1):49. doi:10.1186/s13017-021-00387-8',
  'Patel R, Nguyen AT, Malone J, Aguirre JE, Gopalakrishna H. Secondary sclerosing cholangitis: contemporary etiologies, diagnostic pathways, and treatment strategies for clinicians: a narrative review. Transl Gastroenterol Hepatol. 2026;11:92. doi:10.21037/tgh-2026-0018',
  'Koo JGA, Tham HY, Toh EQ, Chia C, Thien A, Shelat VG. Mirizzi Syndrome-The Past, Present, and Future. Medicina (Kaunas). 2023;60(1):12. doi:10.3390/medicina60010012',
  'Markaki I, Konsoula A, Markaki L, Spernovasilis N, Papadakis M. Acute acalculous cholecystitis due to infectious causes. World J Clin Cases. 2021;9(23):6674-6685. doi:10.12998/wjcc.v9.i23.6674',
  'Fraquelli M, Casazza G, Conte D, Colli A. Non-steroid anti-inflammatory drugs for biliary colic. Cochrane Database Syst Rev. 2016;9(9):CD006390. doi:10.1002/14651858.CD006390.pub2',
  'Löhr JM, Beuers U, Vujasinovic M, Alvaro D, Frøkjær JB, Buttgereit F, et al. European Guideline on IgG4-related digestive disease - UEG and SGF evidence-based recommendations. United European Gastroenterol J. 2020;8(6):637-666. doi:10.1177/2050640620934911',
  'Cozma MA, Găman MA, Srichawla BS, Dhali A, Manan MR, Nahian A, et al. Acute cholangitis: a state-of-the-art review. Ann Med Surg (Lond). 2024;86(8):4560-4574. doi:10.1097/MS9.0000000000002169',
  'Do YA, Yoon CJ, Lee JH, Choi WS, Lee CH. Percutaneous cholecystostomy as a definitive treatment for acute acalculous cholecystitis: clinical outcomes and risk factors for recurrent cholecystitis. Br J Radiol. 2023;96(1147):20220943. doi:10.1259/bjr.20220943'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede estudiarse con calma',
      tituloB: 'Actúa hoy',
      compensada: 'Fosfatasa y GGT altas, sin fiebre, sin dolor y sin ictericia que avance. Ultrasonido, anticuerpos y consulta.',
      descompensada: 'Fiebre o escalofríos con ictericia. Dolor en el hipocondrio derecho que no cede. Confusión, hipotensión, INR alargado o plaquetas bajas. Cultivos, antibiótico y una vía para drenar.'
    },
    laboratorio: [
      { prueba: 'Fosfatasa alcalina y GGT', utilidad: 'Suben las dos cuando la bilis se detiene. Si la fosfatasa sube sola, pensar en hueso.' },
      { prueba: 'Bilirrubina total y directa', utilidad: 'Más de 4 mg/dL con el colédoco dilatado hace muy probable un cálculo.' },
      { prueba: 'Biometría, proteína C reactiva, creatinina, INR y plaquetas', utilidad: 'Dicen si hay infección y si ya hay órganos dañados.' },
      { prueba: 'Antimitocondriales, y antinucleares sp100 y gp210', utilidad: 'Colangitis biliar primaria, cuando los conductos se ven normales.' },
      { prueba: 'IgG4', utilidad: 'En toda sospecha de colangitis esclerosante.' }
    ],
    no_invasivos: [
      { metodo: 'Valor R', interpretacion: 'ALT entre su límite, dividida entre fosfatasa entre su límite. Bajo: el problema es de la bilis.', cutoff: 'Colestásico: menos de 2' },
      { metodo: 'Colédoco', interpretacion: 'Se dilata cuando algo lo tapa. Sin vesícula, un poco más ancho es normal.', cutoff: 'Dilatado: más de 6 mm; sin vesícula, más de 8 mm' },
      { metodo: 'Criterios de Tokio', interpretacion: 'Para colecistitis y colangitis. Las dos calculadoras están en Abdomen Agudo.', cutoff: 'Tres grados de gravedad' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido', hallazgos: 'Siempre primero: cálculos, pared de la vesícula y conductos dilatados. Ve mal los cálculos del colédoco.' },
      { modalidad: 'Colangiorresonancia', hallazgos: 'Dibuja los conductos sin tocarlos. Para estrecheces y para dudas de cálculo.' },
      { modalidad: 'Ultrasonido endoscópico', hallazgos: 'Detecta 97 % de los cálculos del colédoco; la colangiorresonancia, 87 %.' },
      { modalidad: 'CPRE', hallazgos: 'Para tratar, no para mirar: hay complicaciones en 6 a 15 %.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro cuentas que cambian el siguiente paso. Para diagnosticar y graduar colecistitis y colangitis aguda, usa las de <strong>Tokio en Abdomen Agudo</strong>.',
    escalas: [
      { nombre: '¿Hay un cálculo en el colédoco? (calculadora disponible)', componentes: 'Imagen · colangitis · bilirrubina · diámetro del colédoco · pruebas hepáticas · edad', formula: 'Criterios ASGE 2019.', interpretacion: 'Alto: CPRE. Intermedio: confirmar con otra imagen. Bajo: solo la vesícula.' },
      { nombre: 'Pólipo en la vesícula (calculadora disponible)', componentes: 'Tamaño · síntomas · cuatro factores de riesgo', formula: 'Guía europea de 2022.', interpretacion: 'Operar, vigilar con ultrasonido u olvidarlo.' },
      { nombre: 'Colangitis biliar: ¿sirve el ursodesoxicólico? (calculadora disponible)', componentes: 'Fosfatasa · AST · bilirrubina · peso y dosis', formula: 'Paris II y Toronto.', interpretacion: 'Dice si alcanza, si la dosis es corta y cuándo agregar otro fármaco.' },
      { nombre: 'Vigilancia de la colangitis esclerosante (calculadora disponible)', componentes: 'Edad · intestino · conducto pequeño · cirrosis · rigidez · plaquetas', formula: 'Guía AASLD de 2023.', interpretacion: 'La lista de estudios que tocan este año.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'La primera pregunta', color: '#5f6b2a', figura: 'camino',
      definicion: 'Ante una colestasis, lo que divide el camino es si <strong>los conductos están dilatados</strong>.',
      criterios_dx: 'Fosfatasa y GGT altas, con un <strong>valor R menor de 2</strong>. Primero ultrasonido. Si es normal y la colestasis sigue, colangiorresonancia.',
      laboratorio: 'Panel hepático completo con bilirrubina directa. Con conductos normales: antimitocondriales, antinucleares e IgG4.',
      dx_diferencial: '<strong>Dilatados:</strong> cálculo, tumor, estrechez, Mirizzi. <strong>Normales:</strong> fármacos, colangitis biliar primaria, esclerosante de conducto pequeño, sepsis, embarazo.',
      imagen: 'El ultrasonido solo detecta 30 a 40 % de las colangitis esclerosantes secundarias. Normal no cierra el estudio.',
      criterios_tips: 'No empezar por la CPRE para «ver qué hay».',
      algoritmo: ['¿Fiebre?', '¿Es de hígado? GGT', 'Ultrasonido', '¿Dilatados?', 'Colangiorresonancia o anticuerpos']
    },
    {
      nombre: 'Conductos normales y fosfatasa alta', color: '#3f6b52',
      definicion: 'El problema está <strong>en los conductos que el ultrasonido no ve</strong>.',
      criterios_dx: '<strong>Antimitocondriales positivos:</strong> colangitis biliar primaria. <strong>Negativos:</strong> colangiorresonancia. <strong>Todo normal:</strong> biopsia, que puede mostrar una esclerosante de conducto pequeño.',
      laboratorio: 'Si los antimitocondriales salen negativos, pedir antinucleares <strong>sp100 y gp210</strong>: también valen para el diagnóstico.',
      dx_diferencial: 'Revisar fármacos antes que nada. Ver Hepatotoxicidad por Fármacos.',
      seguimiento_ambulatorio: 'Antimitocondriales positivos con fosfatasa normal: repetir las pruebas cada 1 a 2 años. A 5 años, 16 % tiene la enfermedad.',
      algoritmo: ['¿Fármaco?', 'Antimitocondriales', 'sp100 y gp210', 'Colangiorresonancia', 'Biopsia']
    },
    {
      nombre: 'La comezón', color: '#a0622d',
      definicion: 'Puede ser <strong>lo peor de la enfermedad</strong>, y no va de la mano de la bilirrubina.',
      clinica: 'Peor de noche. Piel rascada sin lesión que la explique.',
      tx_medico: 'Emolientes, ropa ligera y ambiente fresco. Si empezó o empeoró de golpe en una colangitis esclerosante, buscar una estrechez nueva.',
      tx_farmacologico: '<strong>1. Colestiramina:</strong> hasta 4 g cuatro veces al día, separada 2 a 4 horas de los demás fármacos. <strong>2. Rifampicina:</strong> 150 a 600 mg al día; transaminasas cada 2 a 4 semanas y suspender si suben. <strong>3. Naltrexona</strong> desde dosis muy baja, o <strong>sertralina</strong> 50 a 100 mg al día. En la biliar primaria, el bezafibrato también ayuda.',
      criterios_tips: 'No esperar que el ursodesoxicólico quite la comezón. No dar naltrexona a quien toma opioides.',
      criterios_trasplante: 'La comezón que no cede con nada es motivo de trasplante, aunque el hígado funcione.',
      algoritmo: ['¿Hay obstrucción?', 'Piel', 'Colestiramina', 'Rifampicina', 'Naltrexona o sertralina']
    },
    {
      nombre: 'Huesos y vitaminas', color: '#7a5c2e',
      definicion: 'Sin bilis no se absorbe la grasa, y con ella <strong>se pierden las vitaminas A, D, E y K</strong>.',
      criterios_dx: 'Densitometría <strong>al diagnóstico</strong> de la colangitis esclerosante y cada 2 a 3 años. En la biliar primaria, cerca de 30 % tiene osteoporosis.',
      laboratorio: 'En la esclerosante, vitaminas liposolubles al diagnóstico y cada año. INR alargado: puede faltar vitamina K, no solo hígado.',
      tx_medico: 'Calcio y vitamina D, ejercicio, dejar de fumar. Tratar la osteoporosis como en cualquier otra persona.',
      algoritmo: ['Densitometría', 'Vitaminas', 'Suplementar lo que falta', 'Repetir']
    },
    {
      nombre: 'Cálculos que no molestan', color: '#3f6b52',
      definicion: 'Ocho de cada diez personas con cálculos <strong>no sienten nada</strong>.',
      criterios_dx: 'Cálculo visto por casualidad en alguien que <strong>nunca ha tenido dolor biliar</strong> ni complicaciones.',
      epidemiologia: 'Cada año dan síntomas en 2 de cada 100: 10 % a los 5 años, 19 % a los 10 y 26 % a los 15.',
      pronostico: 'Cuando avisan, 60 % lo hace con un cólico. Lo demás es colecistitis (19 %), cálculo en el colédoco (19 %) o pancreatitis (7 %).',
      tx_medico: '<strong>No se opera.</strong> Explicar cómo es el dolor biliar y cuándo venir.',
      algoritmo: ['¿Dolor biliar?', 'No: explicar y vigilar', 'Sí: cirugía programada']
    },
    {
      nombre: 'Cólico biliar', color: '#a0622d', figura: 'atorado',
      definicion: 'Un cálculo tapa el cuello de la vesícula <strong>un rato y se suelta</strong>.',
      criterios_dx: 'Dolor fijo en epigastrio o hipocondrio derecho que cede en unas horas, <strong>sin fiebre</strong>, con cálculos en el ultrasonido.',
      laboratorio: 'Pedir biometría y pruebas hepáticas. Si las hepáticas salen alteradas, pensar en un cálculo en el colédoco.',
      dx_diferencial: 'Infarto inferior, úlcera, pancreatitis. Si dura más de unas horas o hay fiebre: colecistitis.',
      tx_farmacologico: '<strong>Antiinflamatorio no esteroideo.</strong> Quitó el dolor mucho más que el placebo y no se vio diferencia con los opioides, aunque los estudios son pequeños. Evitarlo si hay daño renal, úlcera o anticoagulante.',
      tx_intervencionista: 'Después del primer cólico, ofrecer <strong>colecistectomía programada</strong>.',
      algoritmo: ['¿Fiebre?', 'Analgésico', 'Ultrasonido', 'Pruebas hepáticas', 'Cirugía programada']
    },
    {
      nombre: 'Colecistitis: confirmarla', color: '#8c2e3a',
      definicion: 'El cálculo <strong>no se soltó</strong> y la vesícula se inflama.',
      criterios_dx: 'Tres piezas de Tokio: <strong>signo local</strong> (Murphy, dolor o masa), <strong>inflamación</strong> (fiebre, leucocitos o proteína C reactiva) e <strong>imagen</strong>. Las dos primeras, sospecha. Las tres, confirmada.',
      laboratorio: 'Biometría, proteína C reactiva y pruebas hepáticas a todos. Con creatinina, INR y plaquetas se gradúa.',
      imagen: 'Ultrasonido: pared de 4 mm o más, vesícula grande, líquido alrededor y Murphy con el transductor. La gammagrafía biliar es la más exacta si queda duda.',
      dx_diferencial: 'Que falte el Murphy no la descarta: en un estudio detectó 20 %. En el anciano puede no haber fiebre.',
      criterios_uci: '<strong>Grado III</strong>, con un órgano dañado: choque, confusión, PaO₂/FiO₂ menor de 300, creatinina mayor de 2, INR mayor de 1.5 o plaquetas menores de 100,000.',
      algoritmo: ['Signo local', 'Inflamación', 'Ultrasonido', 'Graduar', 'Llamar a cirugía']
    },
    {
      nombre: 'Colecistitis: operar pronto', color: '#8c2e3a',
      definicion: 'La cura es quitar la vesícula <strong>en este ingreso</strong>, no en dos meses.',
      tx_intervencionista: 'Colecistectomía laparoscópica en los <strong>primeros 7 días</strong> de ingreso y 10 de síntomas. Si ya pasó ese plazo, esperar más de 6 semanas. Anatomía difícil: quitar solo una parte es mejor que dañar el conducto.',
      tx_farmacologico: 'Grave o complicada: <strong>ceftriaxona 2 g cada 24 h más metronidazol 500 mg cada 8 h</strong>. Crítico: piperacilina con tazobactam 4.5 g cada 6 h. Todo intravenoso y con riñón normal. <strong>Sin complicación y ya operada: suspenderlo.</strong> Complicada: 4 días.',
      criterios_dx: 'Se puede operar también con más de 80 años, en el embarazo y con cirrosis Child A o B. En Child C se evita, salvo que no haya otra salida.',
      complementarios: 'Pruebas hepáticas alteradas: preguntarse si hay un cálculo en el colédoco antes de entrar a quirófano.',
      criterios_tips: 'No «enfriarla» por costumbre. La edad sola no es motivo para no operar.',
      algoritmo: ['Ayuno, líquidos, analgesia', '¿Colédoco?', 'Cirugía en 7 días', 'Suspender antibiótico']
    },
    {
      nombre: 'Si no aguanta la cirugía', color: '#5a4a7a',
      definicion: 'Drenar la vesícula <strong>es un puente</strong>, no el mejor tratamiento.',
      criterios_dx: 'Choque séptico, o un riesgo de anestesia que el equipo no acepta. No basta con que sea mayor.',
      tx_intervencionista: 'Drenaje por la piel si no mejora con antibiótico en <strong>3 a 5 días</strong>, o antes si está séptico. En centros expertos, drenaje por endoscopia.',
      tx_farmacologico: 'Antibiótico intravenoso desde el inicio, con las mismas opciones de la colecistitis complicada. Tomar cultivo de la bilis al drenar.',
      pronostico: 'En pacientes de alto riesgo, la cirugía dio <strong>menos complicaciones graves</strong> que el drenaje. Por eso se vuelve a valorar cuando mejora.',
      algoritmo: ['Revalorar con cirugía y anestesia', 'Antibiótico', 'Drenar', 'Cirugía cuando mejore']
    },
    {
      nombre: 'Colecistitis sin cálculos', color: '#8c2e3a',
      definicion: 'La vesícula se inflama por <strong>falta de sangre y bilis quieta</strong>. Es la colecistitis del paciente grave.',
      epidemiologia: 'Entre 5 y 10 % de las colecistitis del adulto. Muere cerca de 30 %, en parte por la enfermedad de fondo.',
      factores_riesgo: ['Choque o sepsis', 'Quemaduras, trauma o cirugía mayor', 'Nutrición parenteral o ayuno largo', 'Ventilación con presión positiva', 'Opioides'],
      criterios_dx: 'Fiebre o sepsis sin foco en un paciente crítico, y una <strong>vesícula grande de pared gruesa sin cálculos</strong>. Se gangrena y se perfora más que la otra.',
      laboratorio: 'En un joven sano, buscar una infección: Epstein-Barr es la más frecuente; también hepatitis A y dengue.',
      tx_intervencionista: 'Antibiótico y <strong>drenaje por la piel</strong> o cirugía, según aguante. En una serie de 124 drenados, todos habían mejorado a los 5 días y 4 % recayó.',
      criterios_tips: 'No esperar a que se queje: suele estar sedado.',
      algoritmo: ['Sepsis sin foco', 'Ultrasonido en la cama', 'Antibiótico', 'Drenar u operar']
    },
    {
      nombre: 'Cálculo en el colédoco', color: '#8a4a2e', figura: 'coledoco',
      definicion: 'El cálculo salió de la vesícula y <strong>puede tapar todo el hígado</strong>.',
      criterios_dx: '<strong>Alto:</strong> cálculo visto en la imagen, colangitis, o bilirrubina mayor de 4 mg/dL <strong>con</strong> colédoco dilatado. <strong>Intermedio:</strong> pruebas hepáticas alteradas, más de 55 años o colédoco dilatado. <strong>Bajo:</strong> nada de eso.',
      laboratorio: 'Bilirrubina, fosfatasa, GGT y transaminasas. Alteradas hacen pensar en el cálculo, pero solas no lo prueban.',
      imagen: 'Riesgo intermedio: ultrasonido endoscópico o colangiorresonancia. También sirve la colangiografía durante la cirugía.',
      tx_intervencionista: 'CPRE con esfinterotomía y extracción. Cálculo grande: además, dilatar con balón. Después, <strong>quitar la vesícula</strong>.',
      dx_diferencial: 'La guía mundial de urgencias pide confirmar el cálculo si solo lo vio el ultrasonido, antes de ir a la CPRE.',
      criterios_tips: 'No dejar un stent sin fecha de retiro. Se tapa y provoca colangitis.',
      algoritmo: ['Calcular el riesgo', 'Alto: CPRE', 'Intermedio: otra imagen', 'Bajo: vesícula', 'Colecistectomía']
    },
    {
      nombre: 'Síndrome de Mirizzi', color: '#5a4a7a',
      definicion: 'Un cálculo atorado en la vesícula <strong>aplasta el conducto de al lado</strong>. Con el tiempo lo perfora.',
      epidemiologia: 'Raro en Estados Unidos y Europa (0.3 a 1.4 %). En series de México llega a 4.7 % y en Chile a 5.7 %.',
      criterios_dx: 'Ictericia con conductos dilatados <strong>por arriba</strong> y colédoco normal <strong>por abajo</strong>, más un cálculo en el cuello de la vesícula. Lo confirma la colangiorresonancia o la CPRE.',
      laboratorio: 'Bilirrubina y transaminasas altas. El CA 19-9 puede subir mucho sin que haya cáncer.',
      dx_diferencial: 'Cáncer de vesícula o de vía biliar: se parecen y hay que descartarlos.',
      tx_intervencionista: 'Cirugía por un equipo con experiencia. Si no se sospechó antes, se lesiona el conducto hasta en 17 %.',
      algoritmo: ['¿Dilatado solo arriba?', 'Colangiorresonancia', 'Descartar tumor', 'Avisar al cirujano']
    },
    {
      nombre: 'Cálculos dentro del hígado', color: '#7a5c2e',
      definicion: 'Se forman <strong>en los conductos del hígado</strong> y dan infecciones que vuelven.',
      criterios_dx: 'Colangitis de repetición con cálculos y estrecheces dentro del hígado en la colangiorresonancia.',
      epidemiologia: 'Se ve sobre todo en el sudeste asiático. Se le llama colangitis piógena recurrente.',
      dx_diferencial: 'Colangitis esclerosante. Preguntar por país de origen, parásitos y cirugía biliar previa.',
      tx_intervencionista: 'Se decide en equipo: endoscopia, radiología y cirugía. La CPRE sola no siempre alcanza.',
      algoritmo: ['¿Colangitis repetida?', 'Colangiorresonancia', 'Drenar', 'Equipo de hígado']
    },
    {
      nombre: 'Pólipo en la vesícula', color: '#3d5a73',
      definicion: 'Casi todos son <strong>depósitos de colesterol</strong>. Se operan los que podrían ser cáncer.',
      criterios_dx: '<strong>10 mm o más:</strong> cirugía. <strong>6 a 9 mm con un factor:</strong> cirugía. <strong>6 a 9 mm sin factores, o 5 mm o menos con uno:</strong> ultrasonido a los 6 meses, 1 y 2 años. <strong>5 mm o menos sin factores:</strong> nada.',
      factores_riesgo: ['Más de 60 años', 'Colangitis esclerosante primaria', 'Origen asiático', 'Pólipo sésil o pared de más de 4 mm'],
      seguimiento_ambulatorio: 'Si llega a 10 mm, cirugía. Si crece 2 mm o más, volver a valorar. Si desaparece, se termina la vigilancia.',
      dx_diferencial: 'Cálculo pegado a la pared o lodo: pedir que cambie de posición durante el ultrasonido.',
      complementarios: 'Con dolor biliar y sin otra causa, ofrecer cirugía aunque sea chico.',
      algoritmo: ['Medir', '¿Dolor?', '¿Factores?', 'Operar, vigilar o nada']
    },
    {
      nombre: 'Colangitis aguda: reconocerla', color: '#8c2e3a',
      definicion: 'Bilis <strong>detenida e infectada</strong>. Las bacterias pasan a la sangre en horas.',
      criterios_dx: '<strong>Inflamación</strong> (fiebre, escalofríos o leucocitos), <strong>colestasis</strong> (ictericia o pruebas alteradas) e <strong>imagen</strong> (conductos dilatados o la causa). Con las tres, confirmada. Inflamación más una de las otras, sospecha.',
      clinica: 'La tríada de Charcot (fiebre, ictericia y dolor) está completa solo en <strong>1 de cada 4</strong>.',
      laboratorio: 'Hemocultivos, biometría, bilirrubina, creatinina, INR, plaquetas y gases. Bilirrubina de 5 mg/dL o más pesa como dato de gravedad moderada.',
      imagen: 'Ultrasonido o tomografía. La CPRE no es el primer estudio para el diagnóstico.',
      criterios_uci: '<strong>Grado III:</strong> choque, confusión, PaO₂/FiO₂ menor de 300, creatinina mayor de 2, INR mayor de 1.5 o plaquetas menores de 100,000. Uno basta.',
      pronostico: 'Muerte a 30 días: 1.2 % en el grado I y cerca de 5 % en el III.',
      algoritmo: ['Fiebre con ictericia', 'Cultivos', 'Antibiótico', 'Imagen', 'Graduar']
    },
    {
      nombre: 'Colangitis aguda: drenar', color: '#8c2e3a',
      definicion: 'El antibiótico compra tiempo. <strong>Lo que cura es destapar.</strong>',
      criterios_dx: '<strong>Grado II:</strong> dos de estos: leucocitos de más de 12,000 o menos de 4,000, 39 °C o más, 75 años o más, bilirrubina de 5 o más, albúmina baja (menos de 0.7 veces el límite).',
      tx_intervencionista: '<strong>CPRE primero.</strong> Grave: en cuanto esté reanimado. Moderada: en 24 horas. Leve: si no mejora con antibiótico. Si la CPRE falla, drenaje por la piel; la cirugía va al final.',
      pronostico: 'En el grado II, drenar en 24 horas bajó la muerte de <strong>3.4 a 1.7 %</strong>. En el grave no se vio diferencia: la gravedad pesa más.',
      criterios_tips: 'Inestable: drenar y salir. Los cálculos se sacan otro día.',
      algoritmo: ['Reanimar', 'Graduar', 'Llamar a endoscopia', 'Drenar', 'Causa después']
    },
    {
      nombre: 'Antibiótico en la vía biliar', color: '#3d5a73',
      definicion: 'Cubrir <strong>intestino</strong>: E. coli, Klebsiella y anaerobios.',
      tx_farmacologico: '<strong>De la comunidad:</strong> ceftriaxona 2 g cada 24 h más metronidazol 500 mg cada 8 h. <strong>Crítico:</strong> piperacilina con tazobactam 4.5 g cada 6 h, con primera dosis de 6.75 g. <strong>Alergia a betalactámicos:</strong> ciprofloxacino 400 mg cada 8 a 12 h más metronidazol. <strong>Riesgo de BLEE:</strong> ertapenem 1 g cada 24 h. <strong>Con choque:</strong> meropenem 1 g cada 8 h.',
      laboratorio: 'Hemocultivos antes de la primera dosis si no la retrasan, y bilis al drenar. Ajustar con el cultivo.',
      criterios_dx: 'Agregar cobertura de enterococo si está inmunosuprimido, tomó antibióticos hace poco o la infección es del hospital.',
      seguimiento_ambulatorio: '<strong>Duración, ya drenado:</strong> 3 a 5 días en una guía y 4 a 7 en una revisión. Enterococo o estreptococo en la sangre: 2 semanas.',
      complementarios: 'Dosis intravenosas con riñón normal. Amoxicilina con clavulanato solo si la resistencia local es menor de 20 %.',
      algoritmo: ['Cultivos', '¿Choque?', '¿BLEE o alergia?', 'Drenar', 'Poner fecha de fin']
    },
    {
      nombre: 'Colangitis biliar primaria: diagnóstico', color: '#3f6b52', figura: 'dos',
      definicion: 'El sistema inmune destruye <strong>los conductos más finos</strong>, que la imagen no alcanza a ver.',
      epidemiologia: 'Mujeres de 40 a 70 años. Muchas llegan sin síntomas; otras, con cansancio o comezón.',
      criterios_dx: 'Dos de tres: <strong>fosfatasa alta más de 6 meses</strong> sin obstrucción, <strong>anticuerpos</strong> (antimitocondriales, sp100 o gp210) y <strong>biopsia</strong> compatible.',
      laboratorio: 'Antimitocondriales positivos en 90 a 95 %. IgM y colesterol suelen estar altos. Pedir también TSH.',
      dx_diferencial: '<strong>Mezcla con hepatitis autoinmune:</strong> sospecharla si la ALT pasa de 5 veces o la IgG de 2 veces el límite. Esa sí necesita biopsia.',
      complementarios: 'Preguntar por ojos y boca secos: 19 a 31 % tiene Sjögren.',
      criterios_tips: 'No pedir biopsia si ya hay fosfatasa alta y anticuerpos.',
      algoritmo: ['Fosfatasa 6 meses', 'Ultrasonido', 'Anticuerpos', 'Elastografía', 'Tratar']
    },
    {
      nombre: 'Colangitis biliar primaria: primer tratamiento', color: '#3f6b52',
      definicion: '<strong>Ácido ursodesoxicólico para todos y de por vida</strong>, también con cirrosis.',
      tx_farmacologico: '<strong>13 a 15 mg/kg al día</strong>, juntos al acostarse o repartidos. Para 60 kg son 780 a 900 mg. Puede dar diarrea y subir un poco de peso.',
      criterios_dx: 'Revisar a los 6 meses y nunca después de los 12. <strong>Alcanza (Paris II)</strong> si fosfatasa y AST son de 1.5 veces el límite o menos y la bilirrubina es normal. Lo ideal es la fosfatasa normal.',
      laboratorio: 'Fosfatasa, GGT, AST, ALT, bilirrubina, albúmina y plaquetas en cada revisión.',
      pronostico: 'Entre 25 y 40 % no responde lo suficiente. Se les agrega otro fármaco, sin quitar el primero.',
      criterios_tips: 'Antes de decir que falló: ¿lo toma?, ¿la dosis es para su peso?, ¿lo mezcla con colestiramina?',
      algoritmo: ['Pesar', '13 a 15 mg/kg', 'Revisar a 6 meses', '¿Responde?', 'Agregar o seguir']
    },
    {
      nombre: 'Colangitis biliar primaria: si no alcanza', color: '#5a4a7a',
      definicion: 'Se <strong>agrega</strong> un fármaco de la familia PPAR. No se cambia uno por otro.',
      criterios_dx: 'Respuesta insuficiente a los 6 a 12 meses, con dosis correcta y tomada, o intolerancia al ursodesoxicólico.',
      tx_farmacologico: '<strong>Elafibranor</strong> 80 mg al día o <strong>seladelpar</strong> 10 mg al día. Donde no los hay, <strong>bezafibrato</strong> 200 a 400 mg al día, fuera de indicación y no con filtrado menor de 60. Solo uno a la vez.',
      laboratorio: 'Transaminasas, CK si hay dolor muscular, y creatinina.',
      criterios_tips: '<strong>No usarlos en cirrosis descompensada.</strong> El ácido obeticólico perdió su autorización en Europa en 2024 y puede empeorar una cirrosis avanzada.',
      dx_diferencial: 'Si la ALT sigue alta, buscar hepatitis autoinmune o hígado graso.',
      algoritmo: ['Confirmar que lo toma', '¿Descompensada?', 'Agregar un PPAR', 'Vigilar']
    },
    {
      nombre: 'Colangitis biliar primaria: a largo plazo', color: '#4a5a8a',
      definicion: 'Bien tratada, la mayoría <strong>nunca necesita un trasplante</strong>.',
      criterios_dx: 'Elastografía: más de <strong>10 kPa</strong> indica enfermedad avanzada. Con cirrosis, ultrasonido cada 6 meses por el cáncer de hígado.',
      laboratorio: 'TSH y lípidos. El colesterol alto se trata según su riesgo cardiovascular, como en cualquiera.',
      tx_farmacologico: '<strong>Embarazo:</strong> seguir el ursodesoxicólico. No usar elafibranor ni seladelpar.',
      criterios_trasplante: 'Bilirrubina de <strong>3 mg/dL o más</strong>, cirrosis descompensada o comezón que no se controla. Puede volver en el hígado nuevo: 22 % a 5 años.',
      clinica: 'El cansancio no mejora con el tratamiento. Buscar anemia, tiroides, sueño y depresión.',
      algoritmo: ['Rigidez', 'Huesos', 'Tiroides', '¿Cirrosis?', 'Trasplante a tiempo']
    },
    {
      nombre: 'Colangitis esclerosante primaria: diagnóstico', color: '#8a4a2e',
      definicion: 'Cicatrices que <strong>estrechan los conductos grandes</strong> por tramos.',
      epidemiologia: 'Dos de cada tres son hombres. Entre 70 y 80 % tiene enfermedad inflamatoria intestinal, sobre todo colitis ulcerosa.',
      criterios_dx: 'Colangiorresonancia con <strong>estrecheces que alternan con tramos normales o dilatados</strong>, sin otra causa. Si es normal y la sospecha sigue, biopsia: puede ser de conducto pequeño.',
      laboratorio: 'Fosfatasa alta en 75 %. <strong>IgG4 a todos, una vez.</strong> Ningún anticuerpo la confirma.',
      complementarios: '<strong>Colonoscopia con biopsias al diagnóstico</strong>, aunque no haya diarrea. Si es normal, considerarla otra vez cada 5 años.',
      criterios_tips: 'No hacer CPRE para diagnosticarla. No biopsiar si la imagen es típica, salvo sospecha de hepatitis autoinmune.',
      algoritmo: ['Fosfatasa alta', 'Colangiorresonancia', 'IgG4', 'Colonoscopia', 'Densitometría']
    },
    {
      nombre: 'Colangitis esclerosante primaria: tratamiento', color: '#8a4a2e',
      definicion: '<strong>Ningún fármaco ha demostrado frenarla.</strong> Se tratan las estrecheces, las infecciones y los síntomas.',
      tx_farmacologico: 'Ursodesoxicólico <strong>13 a 23 mg/kg al día</strong>: se puede probar si la fosfatasa sigue alta, y se continúa solo si baja en 12 meses. <strong>A 28 a 30 mg/kg hizo daño.</strong> La vancomicina oral no tiene pruebas suficientes.',
      criterios_dx: '<strong>Estrechez relevante:</strong> la de un conducto grande que causa colestasis o colangitis. Sospecharla ante comezón nueva, pérdida de peso, fosfatasa que sube o fiebre.',
      laboratorio: 'Pruebas hepáticas en serie. Que la fosfatasa suba y baje es parte de la enfermedad.',
      tx_intervencionista: 'Colangiorresonancia antes de la CPRE. CPRE con antibiótico profiláctico, cepillado para buscar cáncer y dilatación. Si queda un stent, <strong>retirarlo en 4 semanas</strong>.',
      criterios_trasplante: 'Cirrosis terminal, colangitis de repetición, comezón intratable o cáncer temprano en casos elegidos. Vuelve en 20 a 30 %.',
      algoritmo: ['¿Cambió algo?', 'Colangiorresonancia', '¿Estrechez relevante?', 'CPRE con muestras', 'Trasplante']
    },
    {
      nombre: 'Colangitis esclerosante primaria: buscar cáncer', color: '#8c2e3a',
      definicion: 'Sube el riesgo de tres: <strong>vía biliar, vesícula y colon</strong>.',
      criterios_dx: '<strong>Cada año:</strong> resonancia con colangiorresonancia, con o sin CA 19-9. No aplica en menores de 18 años ni en la de conducto pequeño.',
      laboratorio: 'El CA 19-9 alto <strong>solo no diagnostica</strong> cáncer: también sube con la obstrucción y la infección.',
      seguimiento_ambulatorio: '<strong>Colon:</strong> si hay enfermedad intestinal, colonoscopia con biopsias cada 1 a 2 años desde los 15 años de edad. <strong>Várices:</strong> endoscopia si la rigidez pasa de 20 kPa o hay 150,000 plaquetas o menos.',
      tx_intervencionista: '<strong>Pólipo de vesícula:</strong> de más de 8 mm, considerar cirugía. De 8 mm o menos, ultrasonido cada 6 meses. La guía europea opera desde 6 mm.',
      algoritmo: ['Resonancia anual', 'Vesícula', 'Colon', '¿Cirrosis?', 'Cambio brusco: estudiar']
    },
    {
      nombre: 'Colangitis por IgG4', color: '#3d5a73',
      definicion: 'Imita a la esclerosante y al cáncer, pero <strong>responde a la prednisona</strong>.',
      criterios_dx: 'Conductos con pared gruesa y pareja, <strong>IgG4 de 135 mg/dL o más</strong> y pancreatitis autoinmune, que acompaña a 9 de cada 10. La biopsia ayuda y sirve para descartar cáncer.',
      laboratorio: 'La IgG4 también sube en 15 % de las esclerosantes primarias y en 13 % de los colangiocarcinomas. <strong>Más de 4 veces el límite</strong> sí es muy sugestiva.',
      dx_diferencial: 'A favor de IgG4: hombre mayor, páncreas afectado y sin enfermedad intestinal.',
      tx_farmacologico: '<strong>Prednisona 0.6 a 0.8 mg/kg al día</strong> (30 a 40 mg) por 1 mes y bajar en los 2 siguientes. Revisar con imagen a las 2 a 4 semanas.',
      criterios_tips: 'No dar esteroide «para ver si responde» sin haber buscado cáncer. Si no mejora, volver a pensar en él.',
      algoritmo: ['IgG4', '¿Páncreas?', 'Biopsia', 'Prednisona', 'Imagen de control']
    },
    {
      nombre: 'Colestasis que sigue tras la UCI', color: '#5a4a7a',
      definicion: 'La vía biliar solo recibe sangre de la arteria. <strong>El choque la mata</strong> y queda una colangitis esclerosante secundaria.',
      criterios_dx: 'El paciente ya mejoró y <strong>la colestasis no</strong>. Valor R menor de 2. En la colangiorresonancia, moldes dentro de los conductos y después estrecheces que respetan el colédoco.',
      laboratorio: 'Primero sube la <strong>GGT</strong>, hacia el día 7 a 9. Luego la fosfatasa y al final la bilirrubina.',
      factores_riesgo: ['Choque y vasopresores', 'Hipoxemia grave', 'Ventilación con presiones altas', 'COVID-19 grave', 'Ketamina'],
      dx_diferencial: 'Colestasis de la sepsis: esa se quita al curar la infección. También fármacos y nutrición parenteral.',
      pronostico: 'Cerca de la mitad muere en el hospital. Avanza más rápido que la primaria.',
      tx_intervencionista: 'CPRE para sacar los moldes y dilatar. <strong>El único tratamiento definitivo es el trasplante</strong>: enviar pronto.',
      algoritmo: ['¿Sigue tras mejorar?', 'Ultrasonido', 'Colangiorresonancia', 'CPRE si hay moldes', 'Centro de trasplante']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que más se olvida con un paciente amarillo.',
    parametros: [
      'Fiebre con ictericia: cultivos, antibiótico y llamada a endoscopia el mismo día',
      'Colecistitis: preguntar a cirugía «¿qué día?», no «¿opinan?»',
      'Antes de operar la vesícula, revisar bilirrubina y diámetro del colédoco',
      'Antibiótico con fecha de fin desde el primer día',
      'INR alargado con ictericia: probar vitamina K',
      'Todo stent biliar se va con fecha de retiro escrita y dicha al paciente',
      'Después de la CPRE: dolor abdominal nuevo, pedir lipasa',
      'Alta tras un cálculo del colédoco: con cirugía de vesícula programada, si no se hizo'
    ],
    criterios_uci_general: 'Colangitis o colecistitis con choque, confusión, falla respiratoria o renal, INR mayor de 1.5 o plaquetas menores de 100,000. El drenaje no espera a que «se estabilice solo».'
  }
};

export const compCites = {
  'La primera pregunta': { criterios_dx: [12], laboratorio: [12, 8], imagen: [12], criterios_tips: [4, 8] },
  'Conductos normales y fosfatasa alta': { criterios_dx: [6, 8], laboratorio: [6], seguimiento_ambulatorio: [6] },
  'La comezón': { tx_medico: [6, 8], tx_farmacologico: [6, 8], criterios_tips: [6], criterios_trasplante: [6, 8] },
  'Huesos y vitaminas': { criterios_dx: [8, 6], laboratorio: [8], tx_medico: [6] },
  'Cálculos que no molestan': { definicion: [5], criterios_dx: [5], epidemiologia: [5], pronostico: [5], tx_medico: [5] },
  'Cólico biliar': { criterios_dx: [15], laboratorio: [4], tx_farmacologico: [15] },
  'Colecistitis: confirmarla': { criterios_dx: [2], laboratorio: [2, 3], imagen: [2, 3], dx_diferencial: [2], criterios_uci: [2] },
  'Colecistitis: operar pronto': { criterios_dx: [3], tx_intervencionista: [3], tx_farmacologico: [11, 3], criterios_tips: [3] },
  'Si no aguanta la cirugía': { criterios_dx: [3], tx_intervencionista: [3, 11], tx_farmacologico: [11, 3], pronostico: [3] },
  'Colecistitis sin cálculos': { definicion: [14], epidemiologia: [14], factores_riesgo: [14], criterios_dx: [14], laboratorio: [14], tx_intervencionista: [18] },
  'Cálculo en el colédoco': { criterios_dx: [4], laboratorio: [4], imagen: [4], tx_intervencionista: [4], dx_diferencial: [3] },
  'Síndrome de Mirizzi': { epidemiologia: [13], criterios_dx: [13], laboratorio: [13], dx_diferencial: [13], tx_intervencionista: [13] },
  'Cálculos dentro del hígado': { criterios_dx: [12], epidemiologia: [12], tx_intervencionista: [4] },
  'Pólipo en la vesícula': { criterios_dx: [9], factores_riesgo: [9], seguimiento_ambulatorio: [9], complementarios: [9] },
  'Colangitis aguda: reconocerla': { criterios_dx: [1], clinica: [1], laboratorio: [1, 17], imagen: [1], criterios_uci: [1], pronostico: [1] },
  'Colangitis aguda: drenar': { criterios_dx: [1], tx_intervencionista: [1, 11, 17], pronostico: [1] },
  'Antibiótico en la vía biliar': { criterios_dx: [11, 3], laboratorio: [17], tx_farmacologico: [11], seguimiento_ambulatorio: [11, 17], complementarios: [11] },
  'Colangitis biliar primaria: diagnóstico': { epidemiologia: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], complementarios: [6], criterios_tips: [6] },
  'Colangitis biliar primaria: primer tratamiento': { definicion: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], pronostico: [6] },
  'Colangitis biliar primaria: si no alcanza': { criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6, 7], criterios_tips: [6, 7] },
  'Colangitis biliar primaria: a largo plazo': { criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], criterios_trasplante: [6], clinica: [6] },
  'Colangitis esclerosante primaria: diagnóstico': { epidemiologia: [8], criterios_dx: [8], laboratorio: [8], complementarios: [8], criterios_tips: [8] },
  'Colangitis esclerosante primaria: tratamiento': { definicion: [8], criterios_dx: [8], laboratorio: [8], tx_farmacologico: [8], tx_intervencionista: [8], criterios_trasplante: [8] },
  'Colangitis esclerosante primaria: buscar cáncer': { criterios_dx: [8], laboratorio: [8], seguimiento_ambulatorio: [8], tx_intervencionista: [8, 9] },
  'Colangitis por IgG4': { criterios_dx: [10], laboratorio: [10], dx_diferencial: [10, 12], tx_farmacologico: [16], criterios_tips: [10] },
  'Colestasis que sigue tras la UCI': { definicion: [12], criterios_dx: [12], laboratorio: [12], factores_riesgo: [12], dx_diferencial: [12], pronostico: [12], tx_intervencionista: [12] }
};

export const estigmasTitulo = 'Pistas que orientan rápido';
export const estigmas = [
  { s: 'Fiebre con ictericia', p: 'Colangitis aguda', desc: 'Cultivos, antibiótico y drenaje. No hace falta que duela.' },
  { s: 'Murphy positivo', p: 'Colecistitis', desc: 'Si está, ayuda mucho. Si falta, no descarta.' },
  { s: 'Comezón en mujer de 50 años', p: 'Colangitis biliar primaria', desc: 'Fosfatasa y antimitocondriales.' },
  { s: 'Colitis ulcerosa con fosfatasa alta', p: 'Colangitis esclerosante primaria', desc: 'Colangiorresonancia.' },
  { s: 'Conductos dilatados solo arriba', p: 'Mirizzi o tumor alto', desc: 'Mirar el cuello de la vesícula.' },
  { s: 'Ictericia con masa en páncreas e IgG4 alta', p: 'Enfermedad por IgG4', desc: 'Antes de dar prednisona, descartar cáncer.' },
  { s: 'Sale de la UCI y sigue amarillo', p: 'Daño isquémico de la vía biliar', desc: 'Colangiorresonancia, aunque el ultrasonido sea normal.' }
];

export const escalaRefs = {
  '¿Hay un cálculo en el colédoco? (calculadora disponible)': [4, 3],
  'Pólipo en la vesícula (calculadora disponible)': [9, 8],
  'Colangitis biliar: ¿sirve el ursodesoxicólico? (calculadora disponible)': [6],
  'Vigilancia de la colangitis esclerosante (calculadora disponible)': [8]
};
export const escalaCalc = {
  '¿Hay un cálculo en el colédoco? (calculadora disponible)': 'vbColedoco',
  'Pólipo en la vesícula (calculadora disponible)': 'vbPolipo',
  'Colangitis biliar: ¿sirve el ursodesoxicólico? (calculadora disponible)': 'vbUrso',
  'Vigilancia de la colangitis esclerosante (calculadora disponible)': 'vbCep'
};
export const compGroups = [
  { title: 'Ante una colestasis', items: ['La primera pregunta', 'Conductos normales y fosfatasa alta', 'La comezón', 'Huesos y vitaminas'] },
  { title: 'Cálculos y vesícula', items: ['Cálculos que no molestan', 'Cólico biliar', 'Colecistitis: confirmarla', 'Colecistitis: operar pronto', 'Si no aguanta la cirugía', 'Colecistitis sin cálculos', 'Cálculo en el colédoco', 'Síndrome de Mirizzi', 'Cálculos dentro del hígado', 'Pólipo en la vesícula'] },
  { title: 'Colangitis aguda', items: ['Colangitis aguda: reconocerla', 'Colangitis aguda: drenar', 'Antibiótico en la vía biliar'] },
  { title: 'Colangitis biliar primaria', items: ['Colangitis biliar primaria: diagnóstico', 'Colangitis biliar primaria: primer tratamiento', 'Colangitis biliar primaria: si no alcanza', 'Colangitis biliar primaria: a largo plazo'] },
  { title: 'Colangitis esclerosante y parecidas', items: ['Colangitis esclerosante primaria: diagnóstico', 'Colangitis esclerosante primaria: tratamiento', 'Colangitis esclerosante primaria: buscar cáncer', 'Colangitis por IgG4', 'Colestasis que sigue tras la UCI'] }
];

export const complicacionesIntro = 'Veintiséis fichas cortas en cinco grupos. Primero cómo partir el problema; después, cada enfermedad.';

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
export const diagnosticoIntro = 'Qué pedir y en qué orden. El ultrasonido va primero; la CPRE, al final y solo para tratar.';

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
  root: { title: '¿Qué tienes enfrente?', color: '#5f6b2a', target: 'definicion' },
  branches: [
    { title: 'Fiebre con ictericia', sub: 'No espera', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Antibiótico', sub: 'Ya', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Drenar', sub: 'CPRE', color: '#a0622d', target: 'complicaciones' }
    ] },
    { title: 'Dolor y cálculos', sub: '¿Cuánto lleva?', color: '#a0622d', target: 'complicaciones', leaves: [
      { title: 'Ya cedió', sub: 'Cólico', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Sigue', sub: 'Colecistitis', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Fosfatasa alta', sub: 'Conductos normales', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Anticuerpos', sub: 'Biliar primaria', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Estrecheces', sub: 'Esclerosante', color: '#8a4a2e', target: 'complicaciones' }
    ] },
    { title: 'Quiero decidir', sub: 'Cuatro cuentas', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'Colédoco', sub: '¿CPRE?', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Pólipo', sub: '¿Operar?', color: '#3d5a73', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [4, 6, 8], no_invasivos: [12, 4, 1], imagen: [4, 3] };
export const clasificacionCite = [4, 6, 8, 9];
export const seguimientoCite = [1, 3, 4];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', BILIS = '#7a8a2e';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const caja = (x, y, w, h, c, lineas) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"/>` + lineas.map((t, i) => rot(x + w / 2, y + h / 2 + 5 + (i - (lineas.length - 1) / 2) * 19, t, 'middle', i === 0)).join('');
const fl = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const tubo = (d, w, c = BILIS) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const punto = (x, y, n) => `<circle cx="${x}" cy="${y}" r="13" fill="${ROJO}"/><text x="${x}" y="${y + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>`;

export const figuras = {
  'camino': {
    titulo: 'Partir la colestasis en dos',
    fuente: 'Elaboración propia con las guías AASLD 2023 y ÖGGH 2026, y Patel, 2026.',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="vb-c-t vb-c-d">
      <title id="vb-c-t">Partir la colestasis en dos</title>
      <desc id="vb-c-d">Fosfatasa y GGT altas: ultrasonido. Con conductos dilatados se busca lo que tapa: cálculo, tumor o estrechez. Con conductos normales: revisar fármacos, pedir antimitocondriales, luego colangiorresonancia y al final biopsia.</desc>
      ${caja(130, 10, 220, 48, BILIS, ['Fosfatasa y GGT altas', 'Ultrasonido'])}
      ${fl(190, 60, 118, 88)}${fl(290, 60, 362, 88)}
      ${caja(14, 92, 206, 48, ROJO, ['Conductos dilatados', 'Algo los tapa'])}
      ${caja(260, 92, 206, 48, VERDE, ['Conductos normales', 'Primero, ¿un fármaco?'])}
      ${fl(117, 142, 117, 166)}${fl(363, 142, 363, 166)}
      ${caja(14, 170, 206, 66, ROJO, ['¿Fiebre?', 'Colangitis:', 'drenar hoy'])}
      ${caja(260, 170, 206, 48, VERDE, ['Antimitocondriales', '+: biliar primaria'])}
      ${fl(117, 238, 117, 262)}${fl(363, 220, 363, 244)}
      ${caja(14, 266, 206, 66, AMBAR, ['Sin fiebre', 'Cálculo, tumor,', 'estrechez o Mirizzi'])}
      ${caja(260, 248, 206, 48, AZUL, ['Colangiorresonancia', 'Estrecheces: esclerosante'])}
      ${fl(363, 298, 363, 312)}
      ${rot(363, 330, 'Todo normal: biopsia', 'middle')}
      ${pie(362, 'La pregunta es una: ¿están dilatados?')}
    </svg>`
  },
  'atorado': {
    titulo: 'Dónde se atora el cálculo',
    fuente: 'Dibujo propio, esquemático.',
    html: `<svg viewBox="0 0 480 404" role="img" aria-labelledby="vb-a-t vb-a-d">
      <title id="vb-a-t">Dónde se atora el cálculo</title>
      <desc id="vb-a-d">Uno, cuello de la vesícula: cólico si se suelta, colecistitis si no. Dos, el mismo sitio apretando el conducto vecino: Mirizzi. Tres, colédoco: ictericia y colangitis. Cuatro, ámpula: pancreatitis.</desc>
      ${tubo('M178 26 L240 74', 13)}${tubo('M302 26 L240 74', 13)}${tubo('M240 74 L240 246', 15)}
      ${tubo('M240 134 Q196 128 176 150', 9)}
      <path d="M182 146 Q196 164 176 190 Q150 236 112 230 Q82 218 96 184 Q116 152 160 142 Q174 138 182 146 Z" fill="${BILIS}" fill-opacity=".4" stroke="${BILIS}" stroke-width="2"/>
      <path d="M240 246 Q340 240 420 202" fill="none" stroke="${AMBAR}" stroke-width="9" stroke-linecap="round"/>
      <path d="M196 222 Q188 262 212 276 L276 280" fill="none" stroke="var(--ink)" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>
      ${punto(168, 160, 1)}${punto(216, 128, 2)}${punto(240, 190, 3)}${punto(240, 246, 4)}
      ${rot(98, 254, 'Vesícula', 'middle')}${rot(312, 40, 'Hígado')}${rot(262, 150, 'Colédoco')}${rot(384, 262, 'Páncreas', 'middle')}
      ${rot(16, 304, '1', 'start', true)}${rot(34, 304, 'Se suelta: cólico. No se suelta: colecistitis')}
      ${rot(16, 326, '2', 'start', true)}${rot(34, 326, 'Aprieta el conducto de al lado: Mirizzi')}
      ${rot(16, 348, '3', 'start', true)}${rot(34, 348, 'Ictericia y, si se infecta, colangitis')}
      ${rot(16, 370, '4', 'start', true)}${rot(34, 370, 'Pancreatitis')}
      ${pie(392, 'El mismo cálculo, cuatro enfermedades')}
    </svg>`
  },
  'coledoco': {
    titulo: '¿CPRE, otra imagen o directo a cirugía?',
    fuente: 'Criterios de la guía ASGE de 2019 (esquema propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="vb-k-t vb-k-d">
      <title id="vb-k-t">¿CPRE, otra imagen o directo a cirugía?</title>
      <desc id="vb-k-d">Riesgo alto: cálculo visto, colangitis, o bilirrubina mayor de 4 con colédoco dilatado; va a CPRE. Intermedio: pruebas alteradas, más de 55 años o colédoco dilatado; ultrasonido endoscópico o colangiorresonancia. Bajo: nada de lo anterior; colecistectomía.</desc>
      ${[[12, ROJO, 'Alto', ['Cálculo visto', 'o colangitis', 'o bilirrubina > 4', 'con colédoco ancho'], ['CPRE']], [122, AMBAR, 'Intermedio', ['Pruebas alteradas', 'o más de 55 años', 'o colédoco ancho'], ['Endosonido o', 'resonancia']], [232, VERDE, 'Bajo', ['Nada de lo anterior'], ['Solo quitar', 'la vesícula']]].map(([y, c, t, xs, r]) => `<rect x="12" y="${y}" width="276" height="100" rx="9" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.8"/>${rot(24, y + 56, t, 'start', true)}${xs.map((s, i) => rot(112, y + 55 + (i - (xs.length - 1) / 2) * 20, s)).join('')}${fl(290, y + 50, 322, y + 50)}${caja(326, y + 22, 142, 56, c, r)}`).join('')}
      ${pie(362, 'Ancho: > 6 mm; sin vesícula, > 8 mm')}
    </svg>`
  },
  'dos': {
    titulo: 'Biliar primaria y esclerosante primaria',
    fuente: 'Guías ÖGGH 2026 y AASLD 2023 (esquema propio).',
    html: `<svg viewBox="0 0 480 388" role="img" aria-labelledby="vb-d-t vb-d-d">
      <title id="vb-d-t">Biliar primaria y esclerosante primaria</title>
      <desc id="vb-d-d">Biliar primaria: daña los conductos finos, la imagen es normal, mujeres, antimitocondriales, ursodesoxicólico. Esclerosante: estrecha los conductos grandes, se ve en la colangiorresonancia, más en hombres, colitis, sin fármaco que la frene.</desc>
      ${rot(120, 22, 'Biliar primaria', 'middle', true)}${rot(360, 22, 'Esclerosante', 'middle', true)}
      ${tubo('M120 172 L120 96', 12)}${tubo('M120 96 L80 62', 8)}${tubo('M120 96 L160 62', 8)}
      ${[[80, 62, 48, 60], [80, 62, 72, 34], [160, 62, 192, 60], [160, 62, 168, 34]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="${ROJO}" stroke-width="3" stroke-dasharray="4 5"/>`).join('')}
      ${tubo('M360 172 L360 150', 13)}${tubo('M360 150 L360 136', 3, ROJO)}${tubo('M360 134 L360 98', 14)}
      ${tubo('M360 98 L342 84', 3, ROJO)}${tubo('M340 82 L318 62', 11)}${tubo('M316 60 L304 48', 3, ROJO)}
      ${tubo('M360 98 L380 82', 11)}${tubo('M382 80 L396 68', 3, ROJO)}${tubo('M398 66 L416 50', 10)}
      ${rot(120, 200, 'Conductos finos', 'middle')}${rot(360, 200, 'Conductos grandes', 'middle')}
      <path d="M240 34 V352" stroke="var(--line)" stroke-width="1.5"/>
      ${[['Mujer de 40 a 70 años', '2 de 3 son hombres'], ['Antimitocondriales', 'Colitis ulcerosa'], ['Imagen normal', 'Colangiorresonancia'], ['Ursodesoxicólico', 'Ningún fármaco la frena'], ['Vigilar hueso', 'Vigilar cáncer']].map(([a, b], i) => rot(120, 230 + i * 28, a, 'middle') + rot(360, 230 + i * 28, b, 'middle')).join('')}
      ${pie(380, 'En rojo, donde está el daño')}
    </svg>`
  }
};
