// topics/hipertransaminasemia-critico/content.js - enzimas hepáticas altas en terapia intensiva.
// Entrada del temario: "Hipertransaminasemia en el paciente críticamente enfermo".
//
// Fuera: cómo leer un panel (pruebas-hepaticas-ictericia), dosis de acetilcisteína (intoxicacion-paracetamol),
// daño idiosincrásico por fármacos (hepatotoxicidad-farmacos) y falla sobre cirrosis (cirrosis-hepatica).
//
// Avisos de lectura:
//   - Hepatitis hipóxica: [1] cita el corte clásico de 20 veces el límite; [2] usó 5 veces la AST. Se enseñan los dos.
//   - Hipotensión documentada: solo en cerca de la mitad, [1] y [17]. No exigirla.
//   - Mortalidad: [2] 45 % a 28 días; [1] 56 y 59 % en el hospital, en dos series agrupadas. Muere por la causa, no por el hígado.
//   - Tiempos de normalización ([2]): días DESPUÉS del pico y solo en quienes sobrevivieron.
//   - Amiodarona ([7]): estudio de casos y controles de 180 pacientes; el corte de 10 veces fue su criterio para suspender.
//   - Propofol: el límite de 4 mg/kg/h y 48 horas es de [15], que lo toma de casos y estudios pequeños.
//   - Nutrición ([4]): "disfunción" era cualquier enzima 10 % arriba. El 30 y el 18 % no son falla hepática.
//   - Hemofagocítico ([11]): un solo hospital, retrospectivo, 40 casos.
//   - Acetilcisteína sin paracetamol: [12] junta estudios observacionales; [14] la considera, no la da por estándar. En la hipóxica, [1] dice que falta evidencia.
//   - Calculadoras y orden de pasos: elaboración propia.
export const meta = {
  id: 'hipertransaminasemia-critico',
  titulo: 'Transaminasas Altas en el Paciente Crítico',
  accent: '#8c3f2e'
};

export const definicionText = `<p style="margin:0 0 14px;">En terapia intensiva el hígado casi nunca se enferma solo. <strong>Avisa que algo más está fallando:</strong> la presión, el oxígeno, una infección o un fármaco.</p>
<p style="margin:0 0 14px;">Si las transaminasas suben de golpe, la causa más frecuente es la <strong>hepatitis hipóxica</strong>: a la célula del hígado no le llegó oxígeno. Si sube la bilirrubina con enzimas casi normales, hay que pensar en <strong>sepsis</strong>.</p>
<p style="margin:0;">El tratamiento es corregir la causa. Mientras tanto, se vigila el <strong>INR y la conciencia</strong>, porque dicen si el hígado se recupera o se está perdiendo.</p>`;
export const definicionCite = [1, 2, 3];

export const bibliografia = [
  'Waseem N, Chen PH. Hypoxic Hepatitis: A Review and Clinical Update. J Clin Transl Hepatol. 2016;4(3):263-268. doi:10.14218/JCTH.2016.00022',
  'Van den Broecke A, Van Coile L, Decruyenaere A, Colpaert K, Benoit D, Van Vlierberghe H, et al. Epidemiology, causes, evolution and outcome in a single-center cohort of 1116 critically ill patients with hypoxic hepatitis. Ann Intensive Care. 2018;8(1):15. doi:10.1186/s13613-018-0356-z',
  'Wang D, Yin Y, Yao Y. Advances in sepsis-associated liver dysfunction. Burns Trauma. 2014;2(3):97-105. doi:10.4103/2321-3868.132689',
  'Grau T, Bonet A, Rubio M, Mateo D, Farré M, Acosta JA, et al. Liver dysfunction associated with artificial nutrition in critically ill patients. Crit Care. 2007;11(1):R10. doi:10.1186/cc5670',
  'Gudnason HO, Björnsson ES. Secondary sclerosing cholangitis in critically ill patients: current perspectives. Clin Exp Gastroenterol. 2017;10:105-111. doi:10.2147/CEG.S115518',
  'Nasser M, Larsen TR, Waanbah B, Sidiqi I, McCullough PA. Hyperacute drug-induced hepatitis with intravenous amiodarone: case report and review of the literature. Drug Healthc Patient Saf. 2013;5:191-198. doi:10.2147/DHPS.S48640',
  'Diab OA, Kamel J, Abd-Elhamid AA. Predictors of intravenous amiodarone induced liver injury. Egypt Heart J. 2017;69(1):45-54. doi:10.1016/j.ehj.2016.05.001',
  'Saragò M, Fiore D, De Rosa S, Amaddeo A, Pulitanò L, Bozzarello C, et al. Acute acalculous cholecystitis and cardiovascular disease, which came first? After two hundred years still the classic chicken and eggs debate: A review of literature. Ann Med Surg (Lond). 2022;78:103668. doi:10.1016/j.amsu.2022.103668',
  'Biolato M, Terranova R, Policola C, Pontecorvi A, Gasbarrini A, Grieco A. Starvation hepatitis and refeeding-induced hepatitis: mechanism, diagnosis, and treatment. Gastroenterol Rep (Oxf). 2024;12:goae034. doi:10.1093/gastro/goae034',
  'Wang F, Zhang Y, Li J, Xia H, Zhang D, Yao S. The pathogenesis and therapeutic strategies of heat stroke-induced liver injury. Crit Care. 2022;26(1):391. doi:10.1186/s13054-022-04273-w',
  'Knaak C, Nyvlt P, Schuster FS, Spies C, Heeren P, Schenk T, et al. Hemophagocytic lymphohistiocytosis in critically ill patients: diagnostic reliability of HLH-2004 criteria and HScore. Crit Care. 2020;24(1):244. doi:10.1186/s13054-020-02941-3',
  'Walayat S, Shoaib H, Asghar M, Kim M, Dhillon S. Role of N-acetylcysteine in non-acetaminophen-related acute liver failure: an updated meta-analysis and systematic review. Ann Gastroenterol. 2021;34(2):235-240. doi:10.20524/aog.2021.0571',
  'Drolz A, Horvatits T, Roedl K, Rutter K, Staufer K, Haider DG, et al. Outcome and features of acute kidney injury complicating hypoxic hepatitis at the medical intensive care unit. Ann Intensive Care. 2016;6(1):61. doi:10.1186/s13613-016-0162-4',
  'Ozturk NB, Herdan E, Saner FH, Gurakar A. A Comprehensive Review of the Diagnosis and Management of Acute Liver Failure. J Clin Med. 2023;12(23):7451. doi:10.3390/jcm12237451',
  'Singh A, Anjankar AP. Propofol-Related Infusion Syndrome: A Clinical Review. Cureus. 2022;14(10):e30383. doi:10.7759/cureus.30383',
  'Juschten J, Bos LDJ, de Grooth HJ, Beuers U, Girbes ARJ, Juffermans NP, et al. Incidence, Clinical Characteristics and Outcomes of Early Hyperbilirubinemia in Critically Ill Patients: Insights From the MARS Study. Shock. 2022;57(2):161-167. doi:10.1097/SHK.0000000000001836',
  'Fortea JI, Puente Á, Cuadrado A, Huelin P, Pellón R, González Sánchez FJ, et al. Congestive Hepatopathy. Int J Mol Sci. 2020;21(24):9420. doi:10.3390/ijms21249420',
  'Con D, Buckle A, Nicoll AJ, Lubel JS. Epidemiology and outcomes of marked elevations of alanine aminotransferase >1000 IU/L in an Australian cohort. JGH Open. 2020;4(2):106-112. doi:10.1002/jgh3.12224',
  'Lim AK. Abnormal liver function tests associated with severe rhabdomyolysis. World J Gastroenterol. 2020;26(10):1020-1028. doi:10.3748/wjg.v26.i10.1020',
  'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1',
  'Chalasani NP, Maddur H, Russo MW, Wong RJ, Reddy KR. ACG clinical guideline: diagnosis and management of idiosyncratic drug-induced liver injury. Am J Gastroenterol. 2021;116(5):878-898. doi:10.14309/ajg.0000000000001259'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Se vigila en su cama',
      tituloB: 'Se actúa ya',
      compensada: 'Enzimas que ya van bajando, INR estable, despierto y con la presión corregida. Repetir panel, INR y glucosa cada día.',
      descompensada: 'INR que sube aunque la AST baje, somnolencia sin sedantes, hipoglucemia, lactato alto o conductos biliares dilatados. También paracetamol posible.'
    },
    laboratorio: [
      { prueba: 'AST, ALT y LDH', utilidad: 'Las tres suben juntas y de golpe en la hepatitis hipóxica. La LDH suele ser la más alta.' },
      { prueba: 'Bilirrubina directa', utilidad: 'Alta con enzimas casi normales: sepsis. Alta con fosfatasa alta: vía biliar.' },
      { prueba: 'INR', utilidad: 'El dato que dice si el hígado funciona. Pedirlo diario.' },
      { prueba: 'CK', utilidad: 'Evita culpar al hígado cuando el daño es del músculo.' },
      { prueba: 'Glucosa, lactato y creatinina', utilidad: 'La glucosa puede caer. El lactato y la creatinina dicen qué tan mal está el resto.' },
      { prueba: 'Nivel de paracetamol', utilidad: 'Si no se conoce la causa. Es barato pedirlo y caro olvidarlo.' }
    ],
    no_invasivos: [
      { metodo: 'AST contra su límite', interpretacion: 'Con choque, bajo gasto o hipoxia y sin otra causa, apoya hepatitis hipóxica.', cutoff: '5 veces o más en la serie más grande; 20 veces en la definición clásica' },
      { metodo: 'Relación AST/ALT', interpretacion: 'Al inicio gana la AST. Después se invierte, porque la ALT baja más despacio.', cutoff: 'Se invierte cerca de día y medio después del pico' },
      { metodo: 'Bilirrubina en los primeros dos días', interpretacion: 'Desde 2 mg/dL se asoció con más muertes a 30 días.', cutoff: '34 % contra 22 %' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido en la cama', hallazgos: 'Conductos, vesícula, vena cava y venas hepáticas. Con Doppler si puede haber trombosis.' },
      { modalidad: 'Tomografía', hallazgos: 'Si se busca un foco de infección o hay duda con la vesícula. Exige trasladarlo.' },
      { modalidad: 'Colangiorresonancia', hallazgos: 'Colestasis que no cede cuando el paciente ya mejoró.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro herramientas cortas. <strong>Ordenan la búsqueda</strong>; no son escalas validadas.',
    escalas: [
      { nombre: '¿Es hepatitis hipóxica? (calculadora disponible)', componentes: 'AST · límite · choque o hipoxia · CK · otra causa', formula: 'AST ÷ su límite, más el contexto.', interpretacion: 'Dice si encaja y qué falta descartar.' },
      { nombre: '¿Mejora o empeora? (calculadora disponible)', componentes: 'AST de antes y de ahora · INR · conciencia', formula: 'Cuánto bajó la AST y qué hizo el INR.', interpretacion: 'Separa al que se recupera del que se queda sin células.' },
      { nombre: 'Bilirrubina alta en terapia (calculadora disponible)', componentes: 'Conductos · vesícula · días · nutrición · infección', formula: 'Preguntas en orden de urgencia.', interpretacion: 'Lo que se destapa va primero.' },
      { nombre: 'Velocidad del propofol (calculadora disponible)', componentes: 'mL/h · concentración · peso · horas', formula: 'mL/h × mg/mL ÷ kg.', interpretacion: 'Da mg/kg/h y avisa si pasa de 4 o de 48 horas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Por dónde empezar', color: '#8c3f2e',
      definicion: 'Antes de pedir anticuerpos, revisa las últimas 48 horas del paciente.',
      criterios_dx: '¿Hubo <strong>choque, paro o desaturación</strong>? ¿Fármaco nuevo? ¿Infección? ¿Nutrición? ¿Convulsiones o músculo aplastado?',
      laboratorio: 'Panel completo con directa, LDH, CK, INR, glucosa, lactato, creatinina y paracetamol. Hepatitis A, B, C y E si no hay causa clara.',
      imagen: 'Ultrasonido el mismo día si hay ictericia, fosfatasa alta o fiebre.',
      complementarios: 'En una serie de hospital, la ALT de más de 1000 fue por isquemia en 44 %.',
      criterios_tips: 'No pedir la batería autoinmune completa el primer día a quien acaba de salir de un paro.',
      algoritmo: ['Presión y oxígeno', 'Fármacos, hora por hora', 'CK', 'INR y glucosa', 'Ultrasonido', 'Repetir mañana']
    },
    {
      nombre: 'Lee la curva, no el número', color: '#8a6a2e', figura: 'curva',
      definicion: 'Un solo valor dice poco. El dibujo de tres días casi da el diagnóstico.',
      criterios_dx: '<strong>Hipóxica:</strong> sube en horas, pico cerca de las 24 horas y cae a la mitad en 1 a 3 días. <strong>Otra causa:</strong> no suele subir y caer tan rápido.',
      laboratorio: 'En quienes sobreviven, después del pico se normaliza primero la LDH (5 días), luego la AST (6) y al final la ALT (9).',
      dx_diferencial: 'La AST también cae cuando ya no quedan células. Si el INR sube, no es mejoría.',
      seguimiento_ambulatorio: 'Si a las 72 horas no baja, busca otra causa o un choque que sigue.'
    },
    {
      nombre: 'Hepatitis hipóxica', color: '#8c2e3a', figura: 'causas',
      definicion: 'Muerte de células del centro del lobulillo por falta de oxígeno. También la llaman hígado de choque.',
      epidemiologia: 'De 2 a 4 de cada 100 pacientes en terapia. A 28 días murió 45 % en la serie más grande, casi siempre por la enfermedad de fondo.',
      criterios_dx: 'Tres datos: <strong>falla cardiaca, circulatoria o respiratoria</strong>; subida grande y breve de transaminasas; y ninguna otra causa. No hace falta biopsia si se cumplen.',
      clinica: 'Solo en la mitad se documentó hipotensión. Un bajo gasto o una hipoxemia bastan.',
      laboratorio: 'AST 5 veces o más su límite, LDH muy alta, INR algo largo y creatinina que sube. La bilirrubina suele quedar normal.',
      dx_diferencial: 'Paracetamol, hepatitis viral y músculo. La fosfatasa muy alta no es de este cuadro.',
      tx_medico: 'Corregir la causa: presión, gasto cardiaco, oxígeno e infección. No hay un fármaco para el hígado.',
      tx_farmacologico: 'Vasopresor o inotrópico según el tipo de choque. La acetilcisteína no ha demostrado que sirva aquí, salvo que haya paracetamol.',
      pronostico: 'Peor cuanto más alta la AST: murió 33 % con 5 a 10 veces y 55 % con más de 20.',
      algoritmo: ['Reconocer el choque', 'Corregirlo', 'Buscar paracetamol', 'INR, glucosa y creatinina', 'Panel diario']
    },
    {
      nombre: 'Corazón e hígado congestivo', color: '#3d5a73',
      definicion: 'Un hígado lleno de sangre venosa aguanta menos. Con ese fondo, 15 o 20 minutos de hipotensión pueden bastar.',
      clinica: 'Cuello con venas llenas, edema, hígado grande y doloroso. Extremidades frías si además hay bajo gasto.',
      criterios_dx: 'Congestión sola: bilirrubina poco alta, rara vez más de 3 mg/dL, con fosfatasa y GGT altas. Si se agrega bajo gasto, transaminasas de 10 a 20 veces.',
      imagen: 'Vena cava y venas hepáticas dilatadas.',
      tx_medico: 'Tratar el corazón: descongestionar y subir el gasto. No hay tratamiento propio del hígado.',
      criterios_tips: 'No suspender el diurético solo porque subió la bilirrubina, si sigue congestivo.'
    },
    {
      nombre: 'Paracetamol y otros fármacos', color: '#a0522d',
      definicion: 'Se revisa la hoja de enfermería, no solo la indicación. Cuenta también lo que tomó en casa.',
      criterios_dx: 'AST o ALT de más de 3000 con bilirrubina menor de 5 mg/dL: <strong>isquemia o paracetamol</strong>, sobre todo.',
      laboratorio: 'Nivel de paracetamol, aunque un nivel bajo no lo descarta si pasaron muchas horas.',
      dx_diferencial: 'Sepsis, falla cardiaca, hipotensión, anestesia reciente y nutrición parenteral imitan el daño por fármacos.',
      tx_medico: 'Suspender pronto el sospechoso, sobre todo si las enzimas suben rápido o falla el hígado. En adultos, el antimicrobiano que más daña es amoxicilina con clavulanato.',
      tx_farmacologico: 'Si pudo ser paracetamol, <strong>acetilcisteína sin esperar</strong> el nivel. Dosis en Intoxicación por Paracetamol.',
      criterios_tips: 'No suspender un antibiótico que le salva la vida por una ALT de 90. Buscar otro que cubra lo mismo, si lo hay.'
    },
    {
      nombre: 'Amiodarona intravenosa', color: '#7a4a6b',
      definicion: 'Puede subir las transaminasas en las primeras 24 horas. No se sabe si es el fármaco, su solvente o el bajo gasto que obligó a usarla.',
      epidemiologia: 'Es raro: una revisión de 2013 reunió 33 casos, con seis muertes. Muchos tenían falla cardiaca.',
      factores_riesgo: ['Miocardiopatía', 'Hígado congestivo', 'Bilirrubina alta antes de empezar', 'Cardioversión eléctrica', 'Dosis total mayor'],
      criterios_dx: 'Enzimas normales antes, muy altas al día siguiente, sin otra causa. En la práctica no siempre se puede separar de la hepatitis hipóxica.',
      laboratorio: 'Panel antes de iniciarla y a las 24 y 48 horas.',
      tx_medico: 'Suspender la infusión si la subida es grande. Un estudio usó 10 veces el límite. Corregir el gasto cardiaco.',
      complementarios: 'Varios pacientes toleraron después la forma oral, que no lleva ese solvente. Se decide con cardiología.'
    },
    {
      nombre: 'Propofol: síndrome por infusión', color: '#5a4a7a',
      definicion: 'Complicación rara y muchas veces mortal de la sedación prolongada. El hígado es solo una parte.',
      criterios_dx: 'Acidosis láctica sin explicación, <strong>CK alta</strong>, potasio alto, triglicéridos altos, bradicardia o arritmias nuevas.',
      factores_riesgo: ['Más de 4 mg/kg/h', 'Más de 48 horas', 'Catecolaminas', 'Corticoides', 'Enfermedad grave aguda'],
      laboratorio: 'Triglicéridos, CK, gasometría, potasio y lactato en quien lleva dosis altas o varios días.',
      tx_medico: 'Suspenderlo de inmediato y cambiar de sedante. Soporte circulatorio y diálisis si hace falta.',
      prevencion: 'Evitar más de 4 mg/kg/h y más de 48 horas seguidas. Calcular la dosis real en cada turno.'
    },
    {
      nombre: 'Es el músculo', color: '#6a5f2e',
      definicion: 'Convulsiones, caída con horas en el suelo, choque eléctrico o cirugía larga. El músculo tiene AST y ALT.',
      criterios_dx: 'CK de más de 5 veces su límite, AST mayor que ALT, y <strong>GGT y bilirrubina normales</strong>.',
      laboratorio: 'CK, creatinina, potasio, calcio y orina.',
      tx_medico: 'Líquidos y vigilar potasio y riñón. El hígado no necesita estudio si todo baja.',
      dx_diferencial: 'Tras un paro o un golpe de calor puede haber las dos cosas: músculo e hígado.',
      seguimiento_ambulatorio: 'La CK baja primero. La ALT puede tardar dos o tres semanas.'
    },
    {
      nombre: 'Golpe de calor', color: '#a8562a',
      definicion: 'Más de 40 °C con confusión, convulsiones o coma. El hígado se daña por el calor, la mala perfusión y las toxinas del intestino.',
      criterios_dx: 'Temperatura central, contexto (calor, trabajo físico, encierro) y daño de varios órganos.',
      laboratorio: 'Transaminasas, CK, INR, plaquetas, creatinina y electrolitos. Repetir: el daño puede seguir tras enfriarlo.',
      tx_medico: '<strong>Enfriar de inmediato.</strong> Ningún método ha demostrado ser mejor: el que se tenga a la mano, ya. Después, soporte de cada órgano.',
      criterios_trasplante: 'Si el daño no se revierte, hablar con un centro de trasplante.'
    },
    {
      nombre: 'Desnutrido, antes y después de alimentarlo', color: '#7a5c2e',
      definicion: 'Dos problemas distintos. Uno mejora con comida; el otro empeora si se le da demasiada.',
      criterios_dx: '<strong>Por ayuno:</strong> IMC menor de 12, hipoglucemia, hipotermia, hígado normal o pequeño. <strong>Por realimentación:</strong> primeros días de dieta, fósforo bajo, hígado grande y graso.',
      laboratorio: 'Fósforo, potasio y magnesio cada día durante la primera semana. Alerta si el fósforo baja de 0.6 mmol/L (1.9 mg/dL) o cae más de 30 % en 72 horas.',
      tx_medico: 'Ayuno: nutrir de forma gradual y con cuidado del volumen. Realimentación: bajar el aporte cerca de una cuarta parte y reponer electrolitos.',
      tx_farmacologico: 'Tiamina 200 a 300 mg al día por 10 días.',
      criterios_tips: 'No suspender la nutrición por completo a quien está desnutrido.'
    },
    {
      nombre: 'Fiebre, citopenias y ferritina muy alta', color: '#6a2e4a',
      definicion: 'Síndrome hemofagocítico: el sistema inmune se queda encendido. Parece sepsis que no responde.',
      criterios_dx: 'Fiebre, <strong>dos o más células sanguíneas bajas</strong>, bazo grande, triglicéridos altos, fibrinógeno bajo y ferritina muy alta.',
      laboratorio: 'Ferritina de 3000 µg/L o más con 4 de los 8 criterios HLH-2004: sensibilidad 95 % y especificidad 96 %. También sirve un HScore de 168 o más.',
      dx_diferencial: 'La hepatitis hipóxica y la sepsis también suben la ferritina. Por sí sola no hace el diagnóstico.',
      tx_medico: 'Llamar a hematología el mismo día. Buscar el disparador: virus de Epstein-Barr, linfoma, autoinmunidad.'
    },
    {
      nombre: 'Colestasis de la sepsis', color: '#8a6a1f',
      definicion: 'La célula del hígado deja de sacar la bilirrubina. En la sepsis es mucho más frecuente que la hepatitis hipóxica.',
      criterios_dx: '<strong>Directa alta con enzimas apenas elevadas.</strong> A veces aparece antes que la fiebre.',
      epidemiologia: 'En una cohorte de terapia, 34 % de los que tenían 2 mg/dL o más en los primeros dos días murió a 30 días, contra 22 % del resto.',
      imagen: 'Ultrasonido para no confundirla con una vía biliar tapada.',
      dx_diferencial: 'Hemólisis, transfusiones, fármacos y colangitis.',
      tx_medico: 'Antibiótico y <strong>controlar el foco, de preferencia en las primeras 6 horas</strong>. No tiene otro tratamiento.',
      tx_farmacologico: 'Ninguno específico para el hígado. Revisar la dosis de lo que se elimina por bilis.',
      pronostico: 'Mejora junto con la infección. Si la bilirrubina sigue subiendo, el foco no está controlado.'
    },
    {
      nombre: 'Colecistitis sin cálculos', color: '#8c4a2e',
      definicion: 'La vesícula se inflama por mala perfusión y bilis estancada. Pasa después de choque, cirugía mayor, quemaduras o ayuno largo.',
      clinica: 'El paciente sedado no se queja. Sospecharla con fiebre o choque sin foco.',
      criterios_dx: 'Pared gruesa, líquido alrededor o gas en la pared, sin cálculos. La vesícula distendida con lodo apoya.',
      imagen: 'Ultrasonido en la cama; si hay duda, repetirlo al día siguiente. La tomografía ayuda a descartar otras causas.',
      laboratorio: 'Leucocitos, bilirrubina y fosfatasa pueden ser normales o poco específicos.',
      tx_intervencionista: 'Drenaje de la vesícula por la piel, sin demora. Después, cirugía si hace falta. Si parece gangrenada o perforada, cirugía desde el inicio.',
      pronostico: 'Muere cerca de 30 %, y más si se diagnostica tarde.'
    },
    {
      nombre: 'Nutrición parenteral', color: '#3f6b52',
      definicion: 'Sube fosfatasa, GGT o transaminasas. Casi siempre es leve y pasajero, incluso sin suspenderla.',
      epidemiologia: 'En 40 terapias de España, alguna prueba se alteró en 30 % con nutrición parenteral y en 18 % con enteral.',
      factores_riesgo: ['Vía parenteral', 'Sepsis', 'Más de 25 kcal/kg al día', 'Falla de más órganos', 'Empezar tarde la nutrición'],
      criterios_dx: 'Se acepta cuando ya se buscaron infección, fármacos y vía biliar.',
      laboratorio: 'Panel hepático dos veces por semana y triglicéridos.',
      tx_medico: 'Pasar a <strong>vía enteral</strong> en cuanto se pueda, aunque sea poco volumen. Revisar que no reciba calorías de más, contando el propofol.',
      criterios_tips: 'No quitar la nutrición por una GGT alta.'
    },
    {
      nombre: 'Colangitis esclerosante del paciente crítico', color: '#4a5a8a', figura: 'tiempos',
      definicion: 'Los conductos biliares dependen solo de la arteria hepática. Tras un choque largo pueden morir y cicatrizar.',
      criterios_dx: '<strong>Ya mejoró de todo, pero la GGT y la fosfatasa siguen subiendo.</strong> No tenía enfermedad hepática previa.',
      factores_riesgo: ['Presión media menor de 65 mmHg por más de una hora', 'Ventilación mecánica prolongada', 'PEEP alta', 'Quemaduras, trauma o cirugía cardiaca'],
      laboratorio: 'Primero sube la GGT (cerca del día 7), luego la fosfatasa y al final la bilirrubina (cerca del día 16). ALT y AST suben poco.',
      imagen: 'Colangiorresonancia. El ultrasonido acertó en 30 %: uno normal no la descarta.',
      tx_intervencionista: 'CPRE para sacar moldes de bilis y abrir estrecheces. Mejora por un tiempo, no cura.',
      tx_farmacologico: 'Antibiótico guiado por cultivo si hay colangitis. El ácido ursodesoxicólico no ha demostrado bajar la mortalidad.',
      criterios_trasplante: 'Enviar pronto. Sin trasplante, cerca de la mitad vive al año.',
      pronostico: 'Suele avanzar a cirrosis en meses.'
    },
    {
      nombre: 'Falla hepática aguda', color: '#7a1f2e',
      definicion: '<strong>INR de 1.5 o más con encefalopatía</strong>, sin cirrosis previa. Sin encefalopatía es daño grave, y puede avanzar.',
      criterios_dx: 'Descartar otras causas de confusión: glucosa, CO₂, sedantes, convulsiones, infarto cerebral.',
      laboratorio: 'INR, glucosa, amonio, lactato, fósforo y cultivos al ingreso, aunque no haya fiebre.',
      imagen: 'Ultrasonido con Doppler: trombosis de venas hepáticas, congestión o cirrosis.',
      tx_medico: 'Intubar si está muy somnoliento o en coma. Evitar benzodiacepinas y opioides. Norepinefrina si sigue hipotenso tras líquidos.',
      tx_farmacologico: 'Acetilcisteína si pudo ser paracetamol. Sin paracetamol se considera en etapa temprana: aumentó la supervivencia sin trasplante en estudios pequeños.',
      criterios_tips: 'No dar plasma solo para corregir el INR. No previene el sangrado y borra el dato que se está vigilando.',
      criterios_trasplante: 'Llamar al centro de trasplante <strong>desde el primer día</strong>, sin esperar los estudios.',
      algoritmo: ['Vía aérea', 'Glucosa', 'Acetilcisteína', 'Cultivos', 'Centro de trasplante']
    },
    {
      nombre: 'Riñón y glucosa', color: '#3d6a73',
      definicion: 'Los dos fallan junto con el hígado y cambian el tratamiento del día.',
      epidemiologia: 'Con hepatitis hipóxica, 81 % tuvo lesión renal aguda, y dos de cada tres de ellos llegaron al grado más grave.',
      criterios_dx: 'Creatinina y orina por hora. Glucosa capilar seguida: puede bajar o subir.',
      laboratorio: 'Glucosa capilar seguido, más de cerca cuanto más grave esté.',
      tx_medico: 'Glucosa intravenosa si baja, y cuidado con la insulina. Con amonio alto o falla hepática se prefiere la diálisis continua.',
      criterios_tips: 'No usar la metformina ni los antiinflamatorios mientras el hígado y el riñón se recuperan.'
    },
    {
      nombre: 'Embarazada o recién parida', color: '#7a4a6b',
      definicion: 'Enzimas altas en el tercer trimestre o el posparto: <strong>obstetricia ahora</strong>.',
      criterios_dx: '<strong>HELLP:</strong> hemólisis y plaquetas bajas. <strong>Hígado graso agudo:</strong> hipoglucemia, INR largo y transaminasas no tan altas.',
      laboratorio: 'Plaquetas, LDH, frotis, INR, glucosa, creatinina y ácido úrico.',
      tx_medico: 'El parto es el tratamiento de los dos. Rara vez se necesita trasplante.',
      dx_diferencial: 'Hepatitis viral, sepsis y herpes también dan este cuadro.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que se revisa cada mañana mientras las enzimas sigan altas:',
    parametros: [
      'Conciencia sin sedantes, o con la menor dosis posible',
      'INR y glucosa: dicen más que la AST',
      'Panel hepático diario hasta que baje dos días seguidos',
      'Presión, lactato y orina: la causa ya está corregida o no',
      'Lista de fármacos completa, con dosis reales y fecha de inicio',
      'Bilirrubina que sube sin explicación: buscar foco y ver la vesícula',
      'Al alta: si GGT y fosfatasa siguen altas, cita en hepatología'
    ],
    criterios_uci_general: 'INR de 1.5 o más con encefalopatía, hipoglucemia repetida, choque que sigue, colangitis o colecistitis con hipotensión. Avisar al centro de trasplante desde el inicio.'
  }
};

export const compCites = {
  'Por dónde empezar': { criterios_dx: [1, 14], laboratorio: [1, 14], complementarios: [18] },
  'Lee la curva, no el número': { criterios_dx: [1, 2], laboratorio: [2], dx_diferencial: [14] },
  'Hepatitis hipóxica': { definicion: [1], epidemiologia: [1, 2], criterios_dx: [1], clinica: [1, 17], laboratorio: [2], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1, 14], pronostico: [2] },
  'Corazón e hígado congestivo': { definicion: [1, 17], criterios_dx: [17], imagen: [1], tx_medico: [17] },
  'Paracetamol y otros fármacos': { criterios_dx: [14], laboratorio: [14], dx_diferencial: [21], tx_medico: [21], tx_farmacologico: [14] },
  'Amiodarona intravenosa': { definicion: [6], epidemiologia: [6], factores_riesgo: [7], criterios_dx: [6], laboratorio: [6, 7], tx_medico: [6, 7], complementarios: [6] },
  'Propofol: síndrome por infusión': { criterios_dx: [15], factores_riesgo: [15], laboratorio: [15], tx_medico: [15], prevencion: [15] },
  'Es el músculo': { criterios_dx: [2, 19], laboratorio: [19], seguimiento_ambulatorio: [19] },
  'Golpe de calor': { definicion: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [10], criterios_trasplante: [10] },
  'Desnutrido, antes y después de alimentarlo': { criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9] },
  'Fiebre, citopenias y ferritina muy alta': { criterios_dx: [11], laboratorio: [11], dx_diferencial: [11] },
  'Colestasis de la sepsis': { definicion: [3], criterios_dx: [3], epidemiologia: [16], dx_diferencial: [5, 16], tx_medico: [3, 20], tx_farmacologico: [3], pronostico: [3] },
  'Colecistitis sin cálculos': { definicion: [8], criterios_dx: [8], imagen: [8], laboratorio: [8], tx_intervencionista: [8], pronostico: [8] },
  'Nutrición parenteral': { definicion: [4], epidemiologia: [4], factores_riesgo: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4] },
  'Colangitis esclerosante del paciente crítico': { definicion: [5], criterios_dx: [5], factores_riesgo: [5], laboratorio: [5], imagen: [5], tx_intervencionista: [5], tx_farmacologico: [5], criterios_trasplante: [5], pronostico: [5] },
  'Falla hepática aguda': { definicion: [14], criterios_dx: [14], laboratorio: [14], imagen: [14], tx_medico: [14], tx_farmacologico: [12, 14], criterios_tips: [14], criterios_trasplante: [14] },
  'Riñón y glucosa': { epidemiologia: [13], criterios_dx: [1, 13], laboratorio: [1, 3], tx_medico: [3, 14] },
  'Embarazada o recién parida': { criterios_dx: [14], laboratorio: [14], tx_medico: [14] }
};

export const estigmasTitulo = 'Seis señales de que el hígado se está perdiendo, o de que hay algo que destapar';
export const estigmas = [
  { s: 'INR sube, AST baja', p: 'Se acaban las células', desc: 'No es mejoría. Centro de trasplante hoy.' },
  { s: 'Somnolencia sin sedantes', p: 'Encefalopatía', desc: 'Glucosa, CO₂, amonio. Pensar en la vía aérea.' },
  { s: 'Glucosa baja', p: 'Hígado sin reservas', desc: 'Glucosa intravenosa y medirla seguido.' },
  { s: 'Bilirrubina que sube sin foco', p: 'Vesícula o infección oculta', desc: 'Ultrasonido en la cama hoy.' },
  { s: 'Acidosis y CK alta con propofol', p: 'Síndrome por infusión', desc: 'Suspenderlo ya.' },
  { s: 'Mejoró, pero la GGT sigue subiendo', p: 'Colangitis esclerosante', desc: 'Colangiorresonancia antes del alta.' }
];

export const escalaRefs = {
  '¿Es hepatitis hipóxica? (calculadora disponible)': [1, 2],
  '¿Mejora o empeora? (calculadora disponible)': [1, 14],
  'Bilirrubina alta en terapia (calculadora disponible)': [3, 5, 8],
  'Velocidad del propofol (calculadora disponible)': [15]
};
export const escalaCalc = {
  '¿Es hepatitis hipóxica? (calculadora disponible)': 'tcHipoxica',
  '¿Mejora o empeora? (calculadora disponible)': 'tcCurva',
  'Bilirrubina alta en terapia (calculadora disponible)': 'tcBili',
  'Velocidad del propofol (calculadora disponible)': 'tcPropofol'
};
export const compGroups = [
  { title: 'Primer paso', items: ['Por dónde empezar', 'Lee la curva, no el número'] },
  { title: 'Suben las transaminasas', items: ['Hepatitis hipóxica', 'Corazón e hígado congestivo', 'Paracetamol y otros fármacos', 'Amiodarona intravenosa', 'Propofol: síndrome por infusión', 'Es el músculo', 'Golpe de calor', 'Desnutrido, antes y después de alimentarlo', 'Fiebre, citopenias y ferritina muy alta'] },
  { title: 'Suben bilirrubina, fosfatasa o GGT', items: ['Colestasis de la sepsis', 'Colecistitis sin cálculos', 'Nutrición parenteral', 'Colangitis esclerosante del paciente crítico'] },
  { title: 'Cuando el hígado falla', items: ['Falla hepática aguda', 'Riñón y glucosa', 'Embarazada o recién parida'] }
];

export const complicacionesIntro = 'Dieciocho fichas cortas. Entra por lo que subió: transaminasas o bilirrubina.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'A quién le pasa',
  clinica: 'Cómo está el paciente',
  criterios_dx: 'Qué buscar',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Si es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Cuándo enviar',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué significa',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Cada mañana',
  prevencion: 'Prevención'
};
export const diagnosticoIntro = 'Qué pedir, qué orienta cada dato y cuándo sirve la imagen.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Cada mañana' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué subió?', color: '#8c3f2e', target: 'definicion' },
  branches: [
    { title: 'AST y ALT', sub: 'De golpe', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Hubo choque', sub: 'Hipóxica', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No hubo', sub: 'Fármaco o CK', color: '#a0522d', target: 'complicaciones' }
    ] },
    { title: 'Bilirrubina', sub: 'Directa', color: '#8a6a1f', target: 'complicaciones', leaves: [
      { title: 'Infección', sub: 'Sepsis', color: '#8a6a1f', target: 'complicaciones' },
      { title: 'Vesícula', sub: 'Drenar', color: '#8c4a2e', target: 'complicaciones' }
    ] },
    { title: 'INR', sub: 'Con sueño', color: '#7a1f2e', target: 'complicaciones', leaves: [
      { title: 'Falla aguda', sub: 'Trasplante', color: '#7a1f2e', target: 'complicaciones' }
    ] },
    { title: 'Quiero calcular', sub: 'Cuatro ayudas', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'La curva', sub: '¿Mejora?', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Propofol', sub: 'mg/kg/h', color: '#5a4a7a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 14], laboratorio: [1, 2, 3], no_invasivos: [1, 2, 16], imagen: [5, 8, 14] };
export const clasificacionCite = [1, 2, 5, 15];
export const seguimientoCite = [1, 14];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const tr = (d, c = 'var(--ink)', w = 2.2, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
// Curva de una enzima: pico el día 1 y caída que llega casi a la base en "fin" días después del pico.
const curva = (alto, fin) => Array.from({ length: 121 }, (_, i) => {
  const d = i / 10, f = d <= 1 ? Math.sin((Math.PI / 2) * d) ** 2 : Math.exp(-3 * (d - 1) / fin);
  return `${i ? 'L' : 'M'}${(50 + d * 33.5).toFixed(1)} ${(200 - alto * f).toFixed(1)}`;
}).join(' ');

export const figuras = {
  'curva': {
    titulo: 'Después del choque',
    fuente: 'Tiempos de Van den Broecke et al., 2018 (dibujo propio, alturas ilustrativas).',
    html: `<svg viewBox="0 0 480 286" role="img" aria-labelledby="tc-c-t tc-c-d">
      <title id="tc-c-t">Después del choque</title>
      <desc id="tc-c-d">LDH, AST y ALT suben juntas en el primer día. La LDH se normaliza primero, después la AST y al final la ALT.</desc>
      ${tr('M50 26 V200 H456', 'var(--ink)', 1.6)}
      ${tr(curva(166, 5.1), AMBAR, 3.4)}${tr(curva(126, 6.4), ROJO, 3.4)}${tr(curva(80, 8.6), AZUL, 3.4)}
      ${[0, 2, 4, 6, 8, 10, 12].map(d => rot(50 + d * 33.5, 220, d, 'middle')).join('')}${rot(252, 242, 'Días desde el choque', 'middle')}
      ${tr('M300 46 H326', AMBAR, 4)}${rot(334, 51, 'LDH')}${tr('M300 72 H326', ROJO, 4)}${rot(334, 77, 'AST')}${tr('M300 98 H326', AZUL, 4)}${rot(334, 103, 'ALT')}
      ${pie(274, 'Si el INR sube mientras bajan, no es mejoría')}
    </svg>`
  },
  'causas': {
    titulo: 'Qué la provocó en 1116 pacientes',
    fuente: 'Van den Broecke et al., 2018, un hospital de Bélgica (dibujo propio).',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="tc-q-t tc-q-d">
      <title id="tc-q-t">Qué la provocó en 1116 pacientes</title>
      <desc id="tc-q-d">Falla cardiaca 49 por ciento, choque séptico 30, falla respiratoria 10, choque hipovolémico 9 y otras 2.</desc>
      ${[['Falla cardiaca', 49, ROJO], ['Choque séptico', 30, AMBAR], ['Falla respiratoria', 10, AZUL], ['Hipovolemia', 9, VERDE], ['Otras', 2, AZUL]].map(([t, n, c], i) => `${rot(150, 32 + i * 37, t, 'end')}<rect x="162" y="${14 + i * 37}" width="${n * 5.2}" height="26" rx="5" fill="${c}"/>${rot(170 + n * 5.2, 32 + i * 37, n + ' %', 'start', true)}`).join('')}
      ${pie(226, 'La mitad empieza en el corazón')}
    </svg>`
  },
  'tiempos': {
    titulo: 'Cuándo sospechar los conductos',
    fuente: 'Tiempos de Gudnason y Björnsson, 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="tc-t-t tc-t-d">
      <title id="tc-t-t">Cuándo sospechar los conductos</title>
      <desc id="tc-t-d">Día 0, choque. Hacia el día 7 sube la GGT, unos días después la fosfatasa y hacia el día 16 la bilirrubina. El diagnóstico suele tardar dos o tres meses.</desc>
      ${tr('M40 96 H440', 'var(--ink)', 2.4)}
      ${[[48, ROJO, 'Día 0', 'Choque', 'largo'], [178, AMBAR, 'Día 7', 'Sube', 'la GGT'], [300, VERDE, 'Días después', 'Sube la', 'fosfatasa'], [428, AZUL, 'Día 16', 'Sube la', 'bilirrubina']].map(([x, c, a, b, d]) => `<circle cx="${x}" cy="96" r="13" fill="${c}"/>${rot(x, 66, a, 'middle', true)}${rot(x, 134, b, 'middle')}${rot(x, 153, d, 'middle')}`).join('')}
      ${pie(192, 'Sigue subiendo cuando el paciente ya mejoró')}
      ${rot(240, 218, 'El diagnóstico suele tardar 2 o 3 meses', 'middle')}
    </svg>`
  }
};
