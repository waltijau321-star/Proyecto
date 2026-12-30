// topics/pruebas-hepaticas-ictericia/content.js - cómo leer un panel hepático anormal y cómo estudiar al paciente ictérico.
// Cubre dos entradas del temario: "Interpretación de pruebas de función hepática anormales" y "Síndrome ictérico".
//
// Fuera: daño por fármacos (hepatotoxicidad-farmacos), hepatitis A a E (hepatitis-virales), hígado graso y alcohol
// (hepatopatia-alcohol-masld), Child-Pugh, MELD y FIB-4 (cirrosis-hepatica), y el paciente crítico, que tiene su propia entrada.
//
// Avisos de lectura:
//   - Valor R: 5 o más y 2 o menos. [17] escribe ">5" y "<2"; [2] igual. En el valor exacto de 5 se toma hepatocelular.
//   - Límite de ALT: [2] y [5] citan 30 y 19 U/L (Prati, percentil 95). [4] midió 57 y 35 (percentil 97.5) y 41 y 27 (percentil 95).
//   - Repetir o no: [1] desaconseja solo repetir (84 % seguía alterado al mes); [2] acepta repetir y estudiar a la vez.
//   - Gilbert: [1] da 5 a 8 % de la población; [3], 10 % de la población blanca. El corte de 40 µmol/L es de bilirrubina NO conjugada, [1].
//   - Fracción directa: [1] habla de "la mayoría". El corte de 20 % que usa la herramienta es una convención sin cita aquí, y lo dice en pantalla.
//   - ALT de más de 1000: porcentajes de [5], 287 casos de hospitales de Melbourne. No son los de una consulta.
//   - Ultrasonido y cálculos del colédoco: 27 % en [21] (pacientes ya seleccionados); el mismo artículo cita series de 55 y 73 %.
//   - Fosfatasa aislada: [1] admite que no hay datos y supone que lo más frecuente es la falta de vitamina D.
//   - Preguntas de la primera consulta y lista de "no hagas": elaboración propia sobre [1] y [3].
export const meta = {
  id: 'pruebas-hepaticas-ictericia',
  titulo: 'Pruebas Hepáticas e Ictericia',
  accent: '#8a6a1f'
};

export const definicionText = `<p style="margin:0 0 14px;">Un panel hepático alterado <strong>no es un diagnóstico</strong>. Es una pista de dónde está el problema: en la célula del hígado, en la salida de la bilis, en la sangre o en el músculo.</p>
<p style="margin:0 0 14px;">La mayoría de los pacientes no tiene síntomas. Unos pocos tienen algo que no puede esperar, y casi siempre se nota: <strong>están amarillos, confundidos o con el INR alargado</strong>.</p>
<p style="margin:0;">El método es corto: mira al paciente, busca el <strong>patrón</strong>, pide un ultrasonido y estudia la causa. Repetir el mismo panel sin más casi nunca ayuda.</p>`;
export const definicionCite = [1, 3];

export const bibliografia = [
  'Newsome PN, Cramb R, Davison SM, Dillon JF, Foulerton M, Godfrey EM, et al. Guidelines on the management of abnormal liver blood tests. Gut. 2018;67(1):6-19. doi:10.1136/gutjnl-2017-314924',
  'Kalas MA, Chavez L, Leon M, Taweesedt PT, Surani S. Abnormal liver enzymes: A review for clinicians. World J Hepatol. 2021;13(11):1688-1698. doi:10.4254/wjh.v13.i11.1688',
  'Fargo MV, Grogan SP, Saguil A. Evaluation of Jaundice in Adults. Am Fam Physician. 2017;95(3):164-168.',
  'Åberg F, Jula A, Salomaa V, Lundqvist A, Männistö S, Perola M, et al. Updated Reference Limits for Liver Blood Tests With Validation Against Long-Term Liver-Related Outcomes. Liver Int. 2025;45(12):e70440. doi:10.1111/liv.70440',
  'Con D, Buckle A, Nicoll AJ, Lubel JS. Epidemiology and outcomes of marked elevations of alanine aminotransferase >1000 IU/L in an Australian cohort. JGH Open. 2020;4(2):106-112. doi:10.1002/jgh3.12224',
  'Han JH, Kwak JY, Lee SS, Kim HG, Jeon H, Cha RR. Markedly Elevated Aspartate Aminotransferase from Non-Hepatic Causes. J Clin Med. 2022;12(1):310. doi:10.3390/jcm12010310',
  'Lim AK. Abnormal liver function tests associated with severe rhabdomyolysis. World J Gastroenterol. 2020;26(10):1020-1028. doi:10.3748/wjg.v26.i10.1020',
  'Reddy N, Odish FS, Agrawal S. Macro-Aspartate Aminotransferase: A Benign Cause of Abnormal Laboratory Findings. Cureus. 2022;14(4):e23841. doi:10.7759/cureus.23841',
  'Morais MB, Machado MV. Benign inheritable disorders of bilirubin metabolism manifested by conjugated hyperbilirubinemia: A narrative review. United European Gastroenterol J. 2022;10(7):745-753. doi:10.1002/ueg2.12279',
  'Wang D, Yin Y, Yao Y. Advances in sepsis-associated liver dysfunction. Burns Trauma. 2014;2(3):97-105. doi:10.4103/2321-3868.132689',
  'Ghoda A, Ghoda M. Cholestasis of Sepsis: A Case Report. Cureus. 2020;12(6):e8897. doi:10.7759/cureus.8897',
  'Dajti E, Bruni A, Barbara G, Azzaroli F. Diagnostic Approach to Elevated Liver Function Tests during Pregnancy: A Pragmatic Narrative Review. J Pers Med. 2023;13(9):1388. doi:10.3390/jpm13091388',
  'Nana M, Medina V, Maxwell C, McCormick C, Taliani G, Beuers U, et al. FIGO guideline on liver disease and pregnancy. Int J Gynaecol Obstet. 2025;170(1):28-48. doi:10.1002/ijgo.70161',
  'Fortea JI, Puente Á, Cuadrado A, Huelin P, Pellón R, González Sánchez FJ, et al. Congestive Hepatopathy. Int J Mol Sci. 2020;21(24):9420. doi:10.3390/ijms21249420',
  'Yorke E. Hyperthyroidism and Liver Dysfunction: A Review of a Common Comorbidity. Clin Med Insights Endocrinol Diabetes. 2022;15:11795514221074672. doi:10.1177/11795514221074672',
  'Alavi Moghaddam M, Rostami Nejad M, Shalmani HM, Rostami K, Nazemalhosseini Mojarad E, Aldulaimi D, et al. The effects of gluten-free diet on hypertransaminasemia in patients with celiac disease. Int J Prev Med. 2013;4(6):700-704.',
  'Chalasani NP, Maddur H, Russo MW, Wong RJ, Reddy KR. ACG clinical guideline: diagnosis and management of idiosyncratic drug-induced liver injury. Am J Gastroenterol. 2021;116(5):878-898. doi:10.14309/ajg.0000000000001259',
  'Hirschfield GM, Dyson JK, Alexander GJM, Chapman MH, Collier J, Hübscher S, et al. The British Society of Gastroenterology/UK-PBC primary biliary cholangitis treatment and management guidelines. Gut. 2018;67(9):1568-1594. doi:10.1136/gutjnl-2017-315259',
  'Chapman MH, Thorburn D, Hirschfield GM, Webster GGJ, Rushbrook SM, Alexander G, et al. British Society of Gastroenterology and UK-PSC guidelines for the diagnosis and management of primary sclerosing cholangitis. Gut. 2019;68(8):1356-1378. doi:10.1136/gutjnl-2018-317993',
  'Gleeson D, Bornand R, Brownlee A, Dhaliwal H, Dyson JK, Hails J, et al. British Society of Gastroenterology guidelines for diagnosis and management of autoimmune hepatitis. Gut. 2025;74(9):1364-1409. doi:10.1136/gutjnl-2024-333171',
  'Alsaigh S, Aldhubayb MA, Alobaid AS, Alhajjaj AH, Alharbi BA, Alsudais DM, et al. Diagnostic Reliability of Ultrasound Compared to Magnetic Resonance Cholangiopancreatography and Endoscopic Retrograde Cholangiopancreatography in the Detection of Obstructive Jaundice: A Retrospective Medical Records Review. Cureus. 2020;12(10):e10987. doi:10.7759/cureus.10987'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Se estudia en consulta',
      tituloB: 'Hoy mismo, al hospital',
      compensada: 'Sin síntomas, enzimas altas de hallazgo, bilirrubina e INR normales. Historia completa, ultrasonido y estudio de la causa desde la primera vez.',
      descompensada: 'Ictericia sin explicación, confusión, INR alargado, fiebre con ictericia o sospecha de cáncer de hígado o vía biliar. También ALT de más de 1000 o embarazo con enzimas altas.'
    },
    laboratorio: [
      { prueba: 'ALT y AST', utilidad: 'Célula del hígado dañada. La ALT es más propia del hígado; la AST también sale de músculo, corazón y glóbulos rojos.' },
      { prueba: 'Fosfatasa alcalina y GGT', utilidad: 'Bilis que no sale bien. La fosfatasa también viene de hueso y placenta; la GGT no viene del hueso.' },
      { prueba: 'Bilirrubina total y directa', utilidad: 'Sube la indirecta: hemólisis o Gilbert. Sube la directa: hígado o vía biliar.' },
      { prueba: 'INR y albúmina', utilidad: 'Lo que el hígado fabrica. El INR cambia pronto; la albúmina también baja por inflamación o pérdida renal.' },
      { prueba: 'Plaquetas', utilidad: 'Si están bajas en una enfermedad hepática crónica, pensar en cirrosis.' }
    ],
    no_invasivos: [
      { metodo: 'Valor R', interpretacion: '(ALT ÷ su límite) ÷ (fosfatasa ÷ su límite).', cutoff: '5 o más hepatocelular · 2 o menos colestásico · en medio, mixto' },
      { metodo: 'AST ÷ ALT', interpretacion: 'Más de 2 orienta a alcohol. Más de 1, sin alcohol ni daño muscular, hace pensar en cirrosis.', cutoff: 'Solo orienta' },
      { metodo: 'Daño con ictericia', interpretacion: 'ALT o AST de más de 3 veces y bilirrubina de más de 2 veces su límite, sin colestasis y sin otra causa (ley de Hy).', cutoff: 'Por fármacos, muere cerca de 1 de cada 10' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido', hallazgos: 'Siempre el primero. Ve bien los conductos dilatados; un cálculo en el colédoco se le puede escapar.' },
      { modalidad: 'Colangiorresonancia', hallazgos: 'Conductos dilatados sin causa clara, o colestasis con ultrasonido y anticuerpos normales.' },
      { modalidad: 'CPRE', hallazgos: 'Para destapar, no para diagnosticar.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cinco herramientas cortas. <strong>Orientan el siguiente paso</strong>; no ponen el diagnóstico. Usa los límites de tu propio laboratorio.',
    escalas: [
      { nombre: 'Lee el panel (calculadora disponible)', componentes: 'ALT · fosfatasa · AST · bilirrubina · INR', formula: 'Valor R y relación AST/ALT.', interpretacion: 'Dice el patrón, qué estudiar y si es urgente.' },
      { nombre: '¿Qué bilirrubina subió? (calculadora disponible)', componentes: 'Total · directa · enzimas · datos de hemólisis', formula: 'Directa ÷ total.', interpretacion: 'Separa hemólisis, Gilbert y problema del hígado o la vía biliar. Acepta mg/dL y µmol/L.' },
      { nombre: 'Fosfatasa alta (calculadora disponible)', componentes: 'GGT · edad o embarazo · ultrasonido', formula: 'Tres preguntas en orden.', interpretacion: 'Decide si viene del hueso o del hígado y qué sigue.' },
      { nombre: 'ALT de más de 1000 (calculadora disponible)', componentes: 'Choque · fármacos · dolor biliar · riesgo de virus', formula: 'Lista de causas, no puntaje.', interpretacion: 'Ordena lo que hay que buscar hoy.' },
      { nombre: '¿Músculo o hígado? (calculadora disponible)', componentes: 'AST · ALT · CK · GGT o bilirrubina', formula: 'CK contra enzimas.', interpretacion: 'Evita estudiar el hígado cuando el problema es el músculo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Qué te dice cada prueba', color: '#8a6a1f', figura: 'patrones',
      definicion: 'Las <strong>enzimas</strong> dicen que hay daño. La <strong>bilirrubina, el INR y la albúmina</strong> dicen si el hígado sigue trabajando.',
      criterios_dx: '<strong>Célula:</strong> ALT y AST. <strong>Bilis:</strong> fosfatasa y GGT. <strong>Función:</strong> bilirrubina, INR, albúmina. <strong>Cicatriz:</strong> plaquetas bajas.',
      complementarios: 'Un hígado con cirrosis puede tener enzimas normales. Ya queda poca célula que dañar.',
      dx_diferencial: 'La albúmina también baja por sepsis, síndrome nefrótico o desnutrición. El INR, por falta de vitamina K o anticoagulantes.',
      criterios_tips: 'No decir «el hígado está bien» solo porque la ALT es normal.',
      algoritmo: ['¿Hay daño?', '¿Célula o bilis?', '¿Funciona?', '¿Hay cicatriz?']
    },
    {
      nombre: 'Primero la historia', color: '#3d5a73',
      definicion: 'El mismo número significa cosas distintas. <strong>Una ALT de 80 en alguien sano</strong> puede importar menos que una de 30 en alguien con cirrosis.',
      clinica: 'Preguntar por alcohol, fármacos, hierbas y suplementos, viajes, transfusiones, drogas inyectadas, ejercicio intenso, familia con enfermedad del hígado, comezón y pérdida de peso.',
      factores_riesgo: ['Obesidad, diabetes o triglicéridos altos: hígado graso', 'Colitis ulcerosa o Crohn: colangitis esclerosante', 'Otra enfermedad autoinmune: hepatitis autoinmune o colangitis biliar', 'País con mucha hepatitis B o C'],
      complementarios: 'Buscar los resultados anteriores. Más de la mitad de quienes llegan con enfermedad hepática terminal ya tenía pruebas alteradas en su expediente.',
      criterios_dx: 'Explorar peso, hígado, bazo, ascitis, arañas vasculares, asterixis y vesícula.',
      algoritmo: ['Resultados anteriores', 'Alcohol y fármacos', 'Peso, diabetes', 'Riesgo de virus', 'Explorar']
    },
    {
      nombre: '¿Cuánto es alto?', color: '#5a6b2e',
      definicion: 'El tamaño del número <strong>no mide la gravedad</strong>. Una hepatitis A pasa de 1000 y se cura; una hepatitis C con ALT normal puede acabar en cirrosis.',
      criterios_dx: 'Anormal es <strong>fuera del límite de tu laboratorio</strong>. Con eso basta para buscar la causa.',
      epidemiologia: 'En adultos finlandeses sanos, el límite superior de la ALT fue 57 U/L en hombres y 35 en mujeres. Un estudio más antiguo propuso 30 y 19.',
      complementarios: 'Forma práctica de decirlo: leve, menos de 5 veces el límite; moderada, de 5 a 15; grave, más de 15.',
      tx_medico: 'No esperar seis meses ni un segundo resultado para empezar el estudio.',
      criterios_tips: 'No tranquilizar a alguien solo porque «subió poquito».',
      algoritmo: ['¿Fuera del límite?', '¿Qué prueba subió?', '¿En qué paciente?', 'Buscar la causa']
    },
    {
      nombre: 'El patrón', color: '#8a4a2e',
      definicion: '¿Subió más lo de la <strong>célula</strong> o lo de la <strong>bilis</strong>? Esa respuesta parte el estudio en dos.',
      criterios_dx: '<strong>Valor R = (ALT ÷ su límite) ÷ (fosfatasa ÷ su límite).</strong> De 5 o más: hepatocelular. De 2 o menos: colestásico. En medio: mixto.',
      complementarios: 'Ejemplo: ALT 400 (límite 40) y fosfatasa 120 (límite 120). R = 10 ÷ 1 = 10, hepatocelular.',
      dx_diferencial: 'Un cálculo recién atorado puede empezar con la ALT muy alta. El patrón cambia en los días siguientes.',
      tx_medico: 'Usar el primer resultado alterado. Si ya pasaron días, el patrón pudo cambiar.',
      algoritmo: ['Dividir cada una entre su límite', 'Calcular R', 'Célula: virus, grasa, autoinmune', 'Bilis: ultrasonido y conductos']
    },
    {
      nombre: 'ALT poco elevada, sin síntomas', color: '#7a5c2e',
      definicion: 'Lo más común en la consulta. Casi siempre es <strong>hígado graso o alcohol</strong>, pero hay que descartar lo tratable.',
      criterios_dx: '<strong>Pedir de una vez:</strong> ultrasonido, antígeno de superficie de hepatitis B, anticuerpos de hepatitis C (y su RNA si salen positivos), antimitocondriales, antimúsculo liso, antinucleares, inmunoglobulinas, ferritina y saturación de transferrina.',
      laboratorio: 'Ferritina alta <strong>sola</strong> no es hemocromatosis: es común con alcohol e hígado graso. Importa si la saturación pasa de 45 %.',
      epidemiologia: 'En un estudio británico, 84 % seguía alterado al mes y 75 % a los dos años. Menos de 5 % tenía una enfermedad específica del hígado.',
      tx_medico: 'Si es hígado graso, calcular FIB-4. Está en Cirrosis Hepática y en la ficha de hígado graso.',
      criterios_tips: 'No suspender la estatina por una ALT un poco alta: rara vez es la culpable.',
      criterios_trasplante: 'A hepatología: hepatitis B o C, autoinmune, colangitis, sobrecarga de hierro o estudio negativo sin causa.',
      algoritmo: ['Historia y fármacos', 'Ultrasonido y estudio de la causa', '¿Grasa? FIB-4', '¿Todo negativo? Segunda ronda']
    },
    {
      nombre: 'ALT de más de 1000', color: '#8c2e3a', figura: 'mil',
      definicion: 'Pocas cosas la suben tanto. <strong>Choque, fármacos, cálculo y virus</strong> explican casi 9 de cada 10.',
      criterios_dx: 'En hospitales de Melbourne: isquemia 44 %, fármacos o tóxicos 19 %, vía biliar tapada 16 %, virus 7 %. La mitad de los casos por tóxicos fue paracetamol.',
      laboratorio: '<strong>Hoy:</strong> INR, bilirrubina, glucosa, creatinina, gasometría, nivel de paracetamol, hepatitis A, B, C y E, CK y ultrasonido.',
      complementarios: 'Con isquemia la bilirrubina sube poco y la LDH mucho. Tres de cada cuatro pacientes tuvieron hipotensión registrada.',
      dx_diferencial: 'Un cálculo en el colédoco pasa de 1000 más de lo que se cree: 33 de 287 casos. También hepatitis autoinmune, Wilson, rabdomiólisis y embarazo.',
      tx_medico: 'Tratar la causa. Si hubo o pudo haber paracetamol, acetilcisteína: ver Intoxicación por Paracetamol.',
      criterios_uci: 'INR de 1.5 o más con confusión: terapia intensiva y centro de trasplante.',
      algoritmo: ['¿INR y conciencia?', '¿Estuvo hipotenso?', '¿Paracetamol?', 'Ultrasonido', 'Virus']
    },
    {
      nombre: 'AST más alta que la ALT', color: '#a0622d',
      definicion: 'Lo habitual en el hígado es que suba más la ALT. Si gana la AST, pensar en <strong>alcohol, cirrosis o músculo</strong>.',
      criterios_dx: '<strong>Más de 2:</strong> alcohol, sobre todo con GGT alta. <strong>Más de 1:</strong> puede ser cirrosis de cualquier causa.',
      complementarios: 'Por alcohol, la ALT casi nunca pasa de 500. Si pasa, buscar otra cosa aunque la relación sea mayor de 2.',
      dx_diferencial: 'Rabdomiólisis, infarto, hemólisis, isquemia del hígado y ejercicio intenso.',
      tx_medico: 'Pedir CK antes de culpar al alcohol.',
      algoritmo: ['AST ÷ ALT', '¿CK normal?', '¿Alcohol?', '¿Datos de cirrosis?']
    },
    {
      nombre: 'No es el hígado: es el músculo', color: '#5a4a7a', figura: 'musculo',
      definicion: 'El músculo también tiene AST y ALT. Al romperse, <strong>imita una hepatitis</strong>.',
      criterios_dx: 'CK alta con <strong>GGT, fosfatasa y bilirrubina normales</strong>. La AST suele ganarle a la ALT.',
      clinica: 'Dolor o debilidad muscular, orina oscura, ejercicio intenso, caída con horas en el piso, estatina o convulsiones. Puede no haber nada de eso.',
      complementarios: 'La CK llega al máximo hacia el tercer día, la AST del 3 al 4 y la ALT del 4 al 5. Las transaminasas pueden seguir altas dos o tres semanas, <strong>con la CK ya normal</strong>.',
      dx_diferencial: 'Otras fuentes de AST: infarto, miocarditis, linfoma, leucemia y hemólisis. En una serie coreana de AST de más de 400 U/L sin causa hepática, 54 % fue músculo, 39 % corazón y 7 % sangre.',
      pronostico: 'Una hora de pesas basta para alterarlas por una semana en gente sana.',
      criterios_tips: 'No llegar a la biopsia de hígado sin haber medido la CK.',
      algoritmo: ['¿GGT y bilirrubina normales?', 'CK', 'Alta: músculo', 'Normal: seguir con el hígado']
    },
    {
      nombre: 'AST alta sola durante años', color: '#5f6f8f',
      definicion: 'La <strong>macro-AST</strong> es una AST pegada a otra proteína. No sale por el riñón y se acumula. Casi siempre es benigna.',
      criterios_dx: 'Solo sube la AST, por meses o años, con ALT, CK y estudio hepático normales. Se confirma con <strong>precipitación con polietilenglicol</strong>.',
      dx_diferencial: 'Antes, descartar músculo, corazón, hemólisis y alcohol.',
      complementarios: 'Se ha visto junto con enfermedades autoinmunes y tumores. Buscarlos solo si hay síntomas.',
      tx_medico: 'Explicarlo y dejarlo escrito, para que nadie repita todo el estudio.',
      algoritmo: ['¿Solo AST?', 'CK normal', 'Polietilenglicol', 'Anotarlo']
    },
    {
      nombre: 'Fosfatasa alta: ¿hígado o hueso?', color: '#8a6a2e',
      definicion: 'La <strong>GGT</strong> lo resuelve. No viene del hueso.',
      criterios_dx: '<strong>GGT alta:</strong> viene del hígado; sigue el ultrasonido. <strong>GGT normal:</strong> probablemente hueso o placenta.',
      laboratorio: 'Si es de hueso: calcio, fósforo, vitamina D y hormona paratiroidea. Si queda duda, isoenzimas.',
      dx_diferencial: '<strong>Normal que suba:</strong> niños y adolescentes que crecen, y embarazo. <strong>Hueso:</strong> falta de vitamina D, Paget, fracturas y metástasis.',
      complementarios: 'La guía británica cree que lo más frecuente es la falta de vitamina D, y admite que no hay buenos datos.',
      algoritmo: ['GGT', 'Alta: ultrasonido', 'Normal: hueso o placenta', '¿Dolor óseo o cáncer? Imagen']
    },
    {
      nombre: 'Colestasis con conductos normales', color: '#3f6b52',
      definicion: 'Fosfatasa y GGT altas, y el ultrasonido no ve nada tapado. El problema está en los <strong>conductos pequeños o en un fármaco</strong>.',
      criterios_dx: '<strong>Colangitis biliar primaria:</strong> colestasis con antimitocondriales de 1:40 o más, sin otra explicación. Basta, sin biopsia. <strong>Esclerosante:</strong> conductos con estrecheces en la colangiorresonancia.',
      clinica: 'Comezón y cansancio. Muchas veces nada.',
      dx_diferencial: 'Fármacos (amoxicilina con clavulanato, anabólicos), hígado congestivo, metástasis, sarcoidosis y nutrición parenteral.',
      tx_farmacologico: 'Colangitis biliar primaria: <strong>ácido ursodesoxicólico 13 a 15 mg/kg al día</strong>. Para la comezón, colestiramina primero, separada del ursodesoxicólico. Si no basta, rifampicina con vigilancia de las pruebas hepáticas.',
      complementarios: 'Antimitocondriales negativos con enfermedad inflamatoria intestinal: colangiorresonancia. Más detalle en el tema de vía biliar.',
      algoritmo: ['¿Fármaco?', 'Antimitocondriales y antinucleares', 'Colangiorresonancia', 'Biopsia si sigue la duda']
    },
    {
      nombre: 'GGT alta sola', color: '#6a4f63',
      definicion: 'Sube con facilidad y <strong>dice poco por sí misma</strong>.',
      criterios_dx: 'Lo más frecuente: obesidad, alcohol y fármacos que activan enzimas, como los antiepilépticos.',
      complementarios: 'Agregar la GGT al panel duplica los resultados anormales: de 15 a 30 %. A cambio, si está muy alta, se asocia con más muertes por hígado y por cualquier causa.',
      dx_diferencial: 'También sale de riñón, páncreas e intestino.',
      tx_medico: 'Hablar de alcohol y peso. Sirve para mostrar el cambio cuando se deja de beber.',
      criterios_tips: 'No usarla sola para decir que alguien bebe.',
      algoritmo: ['¿Alcohol?', '¿Peso y diabetes?', '¿Fármacos?', '¿Fosfatasa también?']
    },
    {
      nombre: 'Está amarillo: los primeros pasos', color: '#8a6a1f', figura: 'camino',
      definicion: 'Primero: ¿es <strong>urgente</strong>? Después: ¿qué bilirrubina subió y <strong>dónde se atoró</strong>?',
      criterios_dx: 'Pedir bilirrubina total y directa, biometría, ALT, AST, fosfatasa, GGT, INR y albúmina. Con la directa alta, <strong>ultrasonido</strong>.',
      clinica: '<strong>Orina oscura y heces claras:</strong> directa. <strong>Fiebre y dolor:</strong> colangitis. <strong>Sin dolor y con pérdida de peso:</strong> tumor. <strong>Palidez:</strong> hemólisis.',
      epidemiologia: 'En adultos, cerca de 55 % de los casos nuevos viene de dentro del hígado (virus, alcohol, fármacos). El resto, de cálculos, hemólisis y tumores.',
      dx_diferencial: 'Antes de la vía: hemólisis. En el hígado: hepatitis, cirrosis, fármacos, sepsis. Después: cálculo, tumor, estrechez.',
      criterios_uci: 'Confusión, INR alargado, o fiebre con hipotensión. No se manda a consulta: se ingresa.',
      algoritmo: ['¿Confuso, con fiebre o INR largo?', 'Total y directa', 'Indirecta: hemólisis o Gilbert', 'Directa: ultrasonido', '¿Conductos dilatados? Destapar']
    },
    {
      nombre: 'Sube la indirecta', color: '#a0522d',
      definicion: 'Llega <strong>más bilirrubina de la que el hígado procesa</strong>, o la procesa despacio. Las enzimas están normales.',
      criterios_dx: '<strong>Hemólisis:</strong> anemia, reticulocitos y LDH altos, haptoglobina baja. <strong>Sin hemólisis:</strong> casi siempre Gilbert.',
      laboratorio: 'Biometría con frotis, reticulocitos, LDH, haptoglobina y Coombs directo. Según el caso, G6PD.',
      dx_diferencial: 'Reabsorción de un hematoma grande, transfusión, insuficiencia cardiaca y fármacos como el atazanavir.',
      complementarios: 'Orina de color normal: la indirecta no pasa a la orina.',
      tx_medico: 'Si hay hemólisis, ver Anemias Hemolíticas Adquiridas.',
      algoritmo: ['¿Enzimas normales?', '¿Anemia?', 'Reticulocitos, LDH, haptoglobina', 'Coombs', 'Nada: Gilbert']
    },
    {
      nombre: 'Síndrome de Gilbert', color: '#3f6b52',
      definicion: 'Una variante heredada: la enzima que conjuga trabaja más lento. <strong>No es una enfermedad</strong>.',
      criterios_dx: 'Bilirrubina alta de predominio indirecto, <strong>sin anemia ni hemólisis y con enzimas normales</strong>. Repetirla en ayuno con biometría: la indirecta sube más.',
      epidemiologia: 'Entre 5 y 8 de cada 100 personas. Es la causa más común de bilirrubina alta aislada.',
      clinica: 'Ojos un poco amarillos con ayuno, desvelo, infección, ejercicio o estrés.',
      dx_diferencial: 'Si la indirecta pasa de 40 µmol/L (2.3 mg/dL), pensar en otras causas, como Crigler-Najjar, y pedir prueba genética.',
      tx_medico: 'Explicar y tranquilizar. Sin dieta, sin tratamiento y sin controles.',
      criterios_tips: 'No pedir tomografía ni biopsia. Avisar que algunos fármacos, como el atazanavir, la suben más.',
      algoritmo: ['Indirecta alta', 'Enzimas normales', 'Sin hemólisis', 'Tranquilizar']
    },
    {
      nombre: 'Sube la directa con enzimas casi normales', color: '#5f6f8f',
      definicion: 'La bilirrubina ya se conjugó, pero <strong>no sale de la célula</strong>.',
      criterios_dx: '<strong>Hospitalizado:</strong> sepsis. <strong>Sano, desde joven:</strong> Dubin-Johnson o Rotor, con total de 2 a 5 mg/dL y más de la mitad directa.',
      laboratorio: 'Hemocultivos si hay sospecha de infección. En el sano, coproporfirinas en orina: en Dubin-Johnson, más de 80 % son del tipo I.',
      complementarios: 'Dubin-Johnson y Rotor son benignos. No se biopsia por eso.',
      dx_diferencial: 'Vía biliar tapada en las primeras horas, fármacos y nutrición parenteral.',
      tx_medico: 'Un ultrasonido de todos modos, para no perder una obstrucción.',
      algoritmo: ['¿Está infectado?', 'Ultrasonido', '¿Fármaco?', '¿Desde joven? Dubin-Johnson o Rotor']
    },
    {
      nombre: 'Vía biliar tapada', color: '#8c2e3a',
      definicion: 'La bilis se hace, pero <strong>no llega al intestino</strong>. Lo más común es un cálculo; lo que más preocupa, un tumor.',
      criterios_dx: 'Directa, fosfatasa y GGT altas, con <strong>conductos dilatados</strong> en el ultrasonido.',
      clinica: '<strong>Cálculo:</strong> dolor que va y viene. <strong>Tumor:</strong> ictericia que avanza sin dolor, con pérdida de peso. En los dos: comezón, orina oscura, heces claras.',
      imagen: 'Un ultrasonido sin cálculo <strong>no descarta</strong> el cálculo. En un estudio detectó 27 % de los del colédoco; en otras series, 55 a 73 %. Si vio uno, ahí estaba.',
      dx_diferencial: 'Estrechez tras una cirugía de vesícula, pancreatitis crónica, colangitis esclerosante y parásitos.',
      criterios_uci: '<strong>Fiebre con ictericia es colangitis</strong> hasta demostrar lo contrario: cultivos, antibiótico y drenaje pronto.',
      tx_intervencionista: 'CPRE para sacar el cálculo o poner una prótesis.',
      algoritmo: ['Ultrasonido', '¿Fiebre? Urgente', 'Dilatados sin causa: colangiorresonancia', 'CPRE para destapar']
    },
    {
      nombre: 'Se puso amarillo en el hospital', color: '#a8562a',
      definicion: 'Casi nunca es una hepatitis nueva. Pensar en <strong>infección, fármacos, choque, sangre y cirugía</strong>.',
      criterios_dx: 'En la sepsis sube la <strong>directa, con ALT, AST y fosfatasa normales o apenas altas</strong>. Puede aparecer antes que la fiebre.',
      epidemiologia: 'Una revisión recoge ictericia en 34 % de los pacientes con sepsis, con mortalidad de 61 %.',
      factores_riesgo: ['Infección en cualquier sitio', 'Antibióticos y antifúngicos', 'Hipotensión reciente', 'Transfusión o hematoma grande', 'Nutrición parenteral', 'Cirugía de vesícula o de abdomen'],
      laboratorio: 'Cultivos, bilirrubina directa, INR, datos de hemólisis y revisión de fármacos día por día.',
      imagen: 'Ultrasonido para descartar obstrucción, absceso o vesícula inflamada sin cálculos.',
      tx_medico: 'La colestasis de la sepsis no tiene tratamiento propio. Mejora cuando se controla la infección.',
      algoritmo: ['¿Infección?', '¿Fármaco nuevo?', '¿Hipotensión?', '¿Transfusión?', 'Ultrasonido']
    },
    {
      nombre: 'Piel amarilla que no es ictericia', color: '#7a5c2e',
      definicion: 'Si <strong>los ojos están blancos</strong>, probablemente no es ictericia.',
      criterios_dx: 'Bilirrubina normal. En el exceso de caroteno se pintan palmas y plantas.',
      dx_diferencial: 'Zanahoria o suplementos con betacaroteno, bronceador, enfermedad de Addison y anorexia nerviosa.',
      tx_medico: 'Medir la bilirrubina una vez y buscar la causa del color.',
      algoritmo: ['Mirar los ojos', 'Bilirrubina', 'Preguntar por dieta y cremas']
    },
    {
      nombre: 'INR alargado', color: '#8c2e3a',
      definicion: 'Puede ser que el hígado <strong>ya no fabrica</strong> factores, o que le falta <strong>vitamina K</strong> para hacerlo.',
      criterios_dx: 'Se alarga cuando se pierde más de 70 % de la función. La falta de vitamina K es común si la bilis lleva tiempo sin llegar al intestino.',
      tx_medico: 'Dar vitamina K intravenosa y repetir. <strong>Si corrige, faltaba vitamina. Si no, es el hígado.</strong>',
      dx_diferencial: 'Warfarina, anticoagulantes orales directos, coagulación intravascular, desnutrición y antibióticos prolongados.',
      complementarios: 'En la cirrosis el INR no predice bien quién va a sangrar: también faltan los anticoagulantes naturales.',
      criterios_uci: 'INR de 1.5 o más con enzimas muy altas: ingresar y vigilar la conciencia cada pocas horas.',
      algoritmo: ['¿Anticoagulante?', 'Vitamina K', 'Repetir', 'No corrige: función hepática']
    },
    {
      nombre: 'Falla hepática aguda', color: '#7a1f2e',
      definicion: 'Daño grave, <strong>INR de 1.5 o más y encefalopatía</strong>, en alguien sin cirrosis previa. Muere entre 40 y 80 %.',
      criterios_dx: 'Buscar asterixis, sueño invertido o lentitud para contestar. Es fácil pasarlo por alto el primer día.',
      laboratorio: 'INR, bilirrubina, glucosa, amonio, lactato, paracetamol, virus, autoanticuerpos, cobre y ceruloplasmina.',
      complementarios: '<strong>Que la ALT baje no siempre es bueno.</strong> Con INR y bilirrubina subiendo, significa que ya no quedan células.',
      tx_farmacologico: 'Acetilcisteína si pudo ser paracetamol. En otras causas mejoró la supervivencia sin trasplante en encefalopatía temprana (grados I y II).',
      criterios_uci: 'Terapia intensiva y llamada al centro de trasplante el mismo día.',
      algoritmo: ['INR y conciencia', 'Glucosa', 'Acetilcisteína', 'Terapia intensiva', 'Centro de trasplante']
    },
    {
      nombre: 'Embarazo', color: '#7a4a6b',
      definicion: 'En el embarazo normal, <strong>la fosfatasa sube</strong> por la placenta y la albúmina baja. ALT, AST y bilirrubina <strong>no deben subir</strong>.',
      criterios_dx: '<strong>Comezón en palmas y plantas:</strong> ácidos biliares de 19 µmol/L o más sin ayuno, colestasis del embarazo. <strong>Presión alta después de la semana 20:</strong> preeclampsia o HELLP. <strong>Vómito, INR largo e hipoglucemia:</strong> hígado graso agudo.',
      laboratorio: 'ALT, AST, bilirrubina, plaquetas, LDH, INR, glucosa, creatinina y ácidos biliares.',
      dx_diferencial: 'Hepatitis viral: la E y la del herpes pueden ser gravísimas. Ante sospecha de herpes, empezar aciclovir sin esperar.',
      complementarios: 'Hiperémesis: transaminasas de 2 a 5 veces el límite, rara vez ictericia.',
      criterios_uci: 'HELLP e hígado graso agudo son urgencias obstétricas. El tratamiento es terminar el embarazo.',
      algoritmo: ['¿Cuántas semanas?', '¿Presión?', '¿Comezón?', '¿INR y glucosa?', 'Obstetricia hoy']
    },
    {
      nombre: 'Corazón, tiroides e intestino', color: '#3d5a73',
      definicion: 'Tres enfermedades de fuera del hígado que <strong>alteran el panel</strong> y mejoran al tratarlas.',
      criterios_dx: '<strong>Congestión:</strong> bilirrubina indirecta que rara vez pasa de 3 mg/dL, con fosfatasa y GGT altas y transaminasas de 2 a 3 veces. <strong>Hipertiroidismo:</strong> más de la mitad tiene alguna prueba alterada. <strong>Celiaquía:</strong> transaminasas poco altas, sin otra causa.',
      clinica: 'Cuello con venas llenas y edema. Temblor y pérdida de peso. Diarrea o anemia por falta de hierro.',
      laboratorio: 'Péptido natriurético y ecocardiograma. TSH. Anticuerpos antitransglutaminasa.',
      pronostico: 'En celiaquía, casi todas se normalizaron sin gluten: 7 de 8 pacientes a los 6 meses en un estudio.',
      algoritmo: ['¿Cuello con venas llenas?', 'TSH', 'Antitransglutaminasa']
    },
    {
      nombre: 'Todo salió negativo', color: '#4a5a8a',
      definicion: 'El primer estudio no encontró la causa y <strong>las pruebas siguen altas</strong>.',
      criterios_dx: '<strong>Segunda ronda:</strong> anticuerpos contra la hepatitis B, anti-LKM, celiaquía, alfa-1-antitripsina, TSH, ceruloplasmina en menores de 40 años y CK.',
      dx_diferencial: 'Suplementos que no te contaron, hígado graso en persona delgada, celiaquía, músculo y macro-AST.',
      complementarios: 'En sospecha de hepatitis autoinmune, la guía británica pide biopsia antes de inmunosuprimir, salvo que el riesgo sea mayor.',
      criterios_trasplante: 'A hepatología <strong>aunque no tenga factores de riesgo</strong>. Ahí se decide la biopsia.',
      criterios_tips: 'No archivar el caso con «enzimas altas inespecíficas».',
      algoritmo: ['Volver a preguntar', 'Segunda ronda', 'CK y TSH', 'Hepatología']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que cambia la conducta, en la consulta y en la guardia:',
    parametros: [
      'Ictérico: conciencia, temperatura e INR antes que cualquier anticuerpo',
      'Primera vez alterado y sin síntomas: ultrasonido y estudio de la causa, no «repetir en tres meses»',
      'Pedir siempre la directa junto con la total',
      'Preguntar dos veces por hierbas, suplementos y paracetamol',
      'Transaminasas altas con GGT normal: CK',
      'Vigilar INR y bilirrubina, no la ALT, para saber si el hígado se recupera',
      'Anotar el diagnóstico benigno (Gilbert, macro-AST) para que no se estudie otra vez'
    ],
    criterios_uci_general: 'Encefalopatía con INR de 1.5 o más, colangitis con hipotensión, o embarazo con hígado graso agudo o HELLP. El Gilbert y la GGT alta sola nunca lo son.'
  }
};

export const compCites = {
  'Qué te dice cada prueba': { criterios_dx: [1], complementarios: [1, 3], dx_diferencial: [1] },
  'Primero la historia': { definicion: [1], clinica: [1, 3], criterios_dx: [1, 3], complementarios: [1] },
  '¿Cuánto es alto?': { definicion: [1], criterios_dx: [1], epidemiologia: [4], complementarios: [2], tx_medico: [1] },
  'El patrón': { criterios_dx: [2, 17], dx_diferencial: [2] },
  'ALT poco elevada, sin síntomas': { criterios_dx: [1], laboratorio: [1], epidemiologia: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'ALT de más de 1000': { criterios_dx: [5], laboratorio: [1, 5], complementarios: [2, 5], dx_diferencial: [5] },
  'AST más alta que la ALT': { criterios_dx: [1, 2], complementarios: [2], dx_diferencial: [6] },
  'No es el hígado: es el músculo': { criterios_dx: [7], complementarios: [7], dx_diferencial: [6], pronostico: [7] },
  'AST alta sola durante años': { criterios_dx: [8], complementarios: [8], tx_medico: [8] },
  'Fosfatasa alta: ¿hígado o hueso?': { criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], complementarios: [1] },
  'Colestasis con conductos normales': { criterios_dx: [18, 19], tx_farmacologico: [18], complementarios: [19] },
  'GGT alta sola': { criterios_dx: [1, 2], complementarios: [1], dx_diferencial: [1] },
  'Está amarillo: los primeros pasos': { criterios_dx: [3], epidemiologia: [3], dx_diferencial: [3] },
  'Sube la indirecta': { criterios_dx: [1, 3], laboratorio: [1, 3] },
  'Síndrome de Gilbert': { criterios_dx: [1], epidemiologia: [1], clinica: [3], dx_diferencial: [1], tx_medico: [1], criterios_tips: [3] },
  'Sube la directa con enzimas casi normales': { criterios_dx: [9, 11], laboratorio: [9], complementarios: [9] },
  'Vía biliar tapada': { criterios_dx: [2, 3], clinica: [3], imagen: [21], dx_diferencial: [3] },
  'Se puso amarillo en el hospital': { criterios_dx: [10, 11], epidemiologia: [10], laboratorio: [10], imagen: [11], tx_medico: [11] },
  'Piel amarilla que no es ictericia': { criterios_dx: [3], dx_diferencial: [3] },
  'INR alargado': { criterios_dx: [1], complementarios: [2] },
  'Falla hepática aguda': { definicion: [2], criterios_dx: [2], laboratorio: [2], complementarios: [2], tx_farmacologico: [17] },
  'Embarazo': { definicion: [1, 12], criterios_dx: [12, 13], laboratorio: [13], dx_diferencial: [12], complementarios: [12], criterios_uci: [12, 13] },
  'Corazón, tiroides e intestino': { criterios_dx: [14, 15, 16], laboratorio: [2, 14, 15], pronostico: [16] },
  'Todo salió negativo': { criterios_dx: [1, 2], complementarios: [20], criterios_trasplante: [1] }
};

export const estigmasTitulo = 'Seis señales de que no puede esperar';
export const estigmas = [
  { s: 'Confusión o asterixis', p: 'Falla hepática', desc: 'INR ya. Con 1.5 o más, terapia intensiva y centro de trasplante.' },
  { s: 'Fiebre con ictericia', p: 'Colangitis', desc: 'Cultivos, antibiótico y drenaje pronto.' },
  { s: 'Ictericia sin dolor y pérdida de peso', p: 'Tumor de páncreas o vía biliar', desc: 'Ultrasonido esta semana, no el mes que entra.' },
  { s: 'ALT de más de 1000', p: 'Choque, paracetamol, cálculo o virus', desc: 'Se estudia el mismo día.' },
  { s: 'Palidez con ojos amarillos', p: 'Hemólisis', desc: 'Reticulocitos, LDH, haptoglobina y Coombs.' },
  { s: 'Embarazo con enzimas altas', p: 'Preeclampsia, HELLP o hígado graso agudo', desc: 'Presión, plaquetas, INR y glucosa. Obstetricia hoy.' }
];

export const escalaRefs = {
  'Lee el panel (calculadora disponible)': [1, 2, 17],
  '¿Qué bilirrubina subió? (calculadora disponible)': [1, 3, 9],
  'Fosfatasa alta (calculadora disponible)': [1, 18],
  'ALT de más de 1000 (calculadora disponible)': [5],
  '¿Músculo o hígado? (calculadora disponible)': [6, 7]
};
export const escalaCalc = {
  'Lee el panel (calculadora disponible)': 'pfhPanel',
  '¿Qué bilirrubina subió? (calculadora disponible)': 'pfhBili',
  'Fosfatasa alta (calculadora disponible)': 'pfhFosfatasa',
  'ALT de más de 1000 (calculadora disponible)': 'pfhMil',
  '¿Músculo o hígado? (calculadora disponible)': 'pfhMusculo'
};
export const compGroups = [
  { title: 'Antes de pedir más', items: ['Qué te dice cada prueba', 'Primero la historia', '¿Cuánto es alto?', 'El patrón'] },
  { title: 'Transaminasas', items: ['ALT poco elevada, sin síntomas', 'ALT de más de 1000', 'AST más alta que la ALT', 'No es el hígado: es el músculo', 'AST alta sola durante años'] },
  { title: 'Fosfatasa y GGT', items: ['Fosfatasa alta: ¿hígado o hueso?', 'Colestasis con conductos normales', 'GGT alta sola'] },
  { title: 'Ictericia', items: ['Está amarillo: los primeros pasos', 'Sube la indirecta', 'Síndrome de Gilbert', 'Sube la directa con enzimas casi normales', 'Vía biliar tapada', 'Se puso amarillo en el hospital', 'Piel amarilla que no es ictericia'] },
  { title: 'Situaciones especiales', items: ['INR alargado', 'Falla hepática aguda', 'Embarazo', 'Corazón, tiroides e intestino', 'Todo salió negativo'] }
];

export const complicacionesIntro = 'Fichas cortas en cinco grupos. Entra por la prueba que salió alta, o por la ictericia.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Qué lo provoca',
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
  monitorizacionTitulo: 'En la práctica',
  prevencion: 'Prevención'
};
export const diagnosticoIntro = 'Qué mide cada prueba, las dos divisiones que orientan y qué imagen pedir.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la práctica' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué salió alto?', color: '#8a6a1f', target: 'definicion' },
  branches: [
    { title: 'ALT y AST', sub: 'La célula', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Poco altas', sub: 'Buscar causa', color: '#7a5c2e', target: 'complicaciones' },
      { title: 'Más de 1000', sub: 'Estudiar hoy', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Fosfatasa', sub: 'La bilis', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'GGT alta', sub: 'Ultrasonido', color: '#3f6b52', target: 'complicaciones' },
      { title: 'GGT normal', sub: 'Hueso', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Bilirrubina', sub: '¿Cuál?', color: '#8a6a1f', target: 'complicaciones', leaves: [
      { title: 'Indirecta', sub: 'Sangre o Gilbert', color: '#a0522d', target: 'complicaciones' },
      { title: 'Directa', sub: 'Hígado o vía', color: '#8a6a1f', target: 'complicaciones' }
    ] },
    { title: 'Quiero calcular', sub: 'Cinco ayudas', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'Valor R', sub: 'El patrón', color: '#3d5a73', target: 'clasificacion' },
      { title: 'CK y AST', sub: '¿Músculo?', color: '#5a4a7a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3], laboratorio: [1, 2], no_invasivos: [1, 2, 17], imagen: [3, 19, 21] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const tr = (d, c = 'var(--ink)', w = 2.2, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const caja = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"/>`;
// Barras de un patrón: [ALT, FA, bilirrubina], altura en px sobre y=170.
const barras = (x, hs) => hs.map((h, i) => `<rect x="${x + i * 42}" y="${170 - h}" width="30" height="${h}" rx="4" fill="${[ROJO, VERDE, AMBAR][i]}"/>`).join('')
  + ['ALT', 'FA', 'Bil'].map((t, i) => rot(x + 15 + i * 42, 190, t, 'middle')).join('');
// Curva suave de una enzima: sube hasta el día del pico y baja.
const curva = (pico, alto, cola) => Array.from({ length: 141 }, (_, i) => {
  const d = i / 10, f = d <= pico ? Math.sin((Math.PI / 2) * (d / pico)) ** 2 : Math.exp(-(((d - pico) / cola) ** 2));
  return `${i ? 'L' : 'M'}${(56 + d * 28).toFixed(1)} ${(200 - alto * f).toFixed(1)}`;
}).join(' ');

export const figuras = {
  'patrones': {
    titulo: 'Tres dibujos que se repiten',
    fuente: 'Patrones descritos en la guía británica de 2018 (dibujo propio, alturas ilustrativas).',
    html: `<svg viewBox="0 0 480 252" role="img" aria-labelledby="pfh-p-t pfh-p-d">
      <title id="pfh-p-t">Tres dibujos que se repiten</title>
      <desc id="pfh-p-d">Célula dañada: sube mucho la ALT. Bilis detenida: sube mucho la fosfatasa. Bilirrubina sola: las enzimas quedan normales.</desc>
      ${rot(80, 24, 'La célula', 'middle', true)}${rot(240, 24, 'La bilis', 'middle', true)}${rot(400, 24, 'Solo bilirrubina', 'middle', true)}
      ${barras(23, [118, 30, 42])}${barras(183, [34, 118, 66])}${barras(343, [18, 18, 78])}
      ${tr('M12 152 H468', 'var(--ink)', 1.3, 'stroke-dasharray="5 5" stroke-opacity=".6"')}${tr('M12 170 H468', 'var(--ink)', 1.3)}
      ${rot(80, 216, 'Virus, fármaco', 'middle')}${rot(240, 216, 'Cálculo, tumor', 'middle')}${rot(400, 216, 'Gilbert, hemólisis', 'middle')}
      ${pie(244, 'Línea punteada: el límite normal')}
    </svg>`
  },
  'mil': {
    titulo: 'ALT de más de 1000: de dónde viene',
    fuente: 'Con et al., 2020: 287 casos en hospitales de Melbourne (dibujo propio).',
    html: `<svg viewBox="0 0 480 276" role="img" aria-labelledby="pfh-m-t pfh-m-d">
      <title id="pfh-m-t">ALT de más de 1000: de dónde viene</title>
      <desc id="pfh-m-d">Isquemia 44 por ciento, fármacos y tóxicos 19, vía biliar tapada 16, virus 7, otras 7 y sin causa clara 7.</desc>
      ${[['Isquemia', 44, ROJO], ['Fármacos y tóxicos', 19, AMBAR], ['Vía biliar tapada', 16, VERDE], ['Virus', 7, AZUL], ['Otras', 7, AZUL], ['Sin causa clara', 7, AZUL]].map(([t, n, c], i) => `${rot(150, 32 + i * 37, t, 'end')}<rect x="162" y="${14 + i * 37}" width="${n * 5.8}" height="26" rx="5" fill="${c}"/>${rot(170 + n * 5.8, 32 + i * 37, n + ' %', 'start', true)}`).join('')}
      ${pie(262, 'Pregunta primero por la presión y el paracetamol')}
    </svg>`
  },
  'musculo': {
    titulo: 'Tras una lesión muscular',
    fuente: 'Tiempos de Lim, 2020 (dibujo propio, alturas ilustrativas).',
    html: `<svg viewBox="0 0 480 286" role="img" aria-labelledby="pfh-u-t pfh-u-d">
      <title id="pfh-u-t">Tras una lesión muscular</title>
      <desc id="pfh-u-d">La CK llega al máximo hacia el día 3, la AST entre el 3 y el 4 y la ALT entre el 4 y el 5. La ALT es la última en bajar.</desc>
      ${tr('M56 26 V200 H456', 'var(--ink)', 1.6)}
      ${tr(curva(3, 160, 3), ROJO, 3.4)}${tr(curva(3.6, 112, 4), AMBAR, 3.4)}${tr(curva(4.6, 62, 6.2), AZUL, 3.4)}
      ${[0, 2, 4, 6, 8, 10, 12, 14].map(d => rot(56 + d * 28, 220, d, 'middle')).join('')}${rot(256, 242, 'Días desde la lesión', 'middle')}
      ${rot(168, 40, 'CK', 'start', true)}${tr('M300 46 H326', ROJO, 4)}${rot(334, 51, 'CK')}${tr('M300 72 H326', AMBAR, 4)}${rot(334, 77, 'AST')}${tr('M300 98 H326', AZUL, 4)}${rot(334, 103, 'ALT')}
      ${pie(274, 'La CK puede ser normal cuando la ALT aún no lo es')}
    </svg>`
  },
  'camino': {
    titulo: 'El camino de la bilirrubina',
    fuente: 'Causas de Fargo et al., 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="pfh-c-t pfh-c-d">
      <title id="pfh-c-t">El camino de la bilirrubina</title>
      <desc id="pfh-c-d">Antes del hígado sube la indirecta por hemólisis. En el hígado puede fallar la conjugación, como en Gilbert, o la salida, como en hepatitis y sepsis. Después, un cálculo o un tumor tapan la vía y sube la directa.</desc>
      ${caja(14, 16, 452, 80, ROJO)}${rot(28, 42, 'Antes: la sangre', 'start', true)}${rot(28, 66, 'Hemólisis, hematoma')}${rot(28, 86, 'Con anemia')}${rot(452, 42, 'Indirecta', 'end', true)}
      ${tr('M240 98 V110 M233 104 L240 112 L247 104')}
      ${caja(14, 114, 452, 80, AMBAR)}${rot(28, 140, 'En el hígado', 'start', true)}${rot(28, 164, 'No conjuga: Gilbert')}${rot(28, 184, 'No la saca: hepatitis, sepsis')}${rot(452, 164, 'Indirecta', 'end', true)}${rot(452, 184, 'Directa', 'end', true)}
      ${tr('M240 196 V208 M233 202 L240 210 L247 202')}
      ${caja(14, 212, 452, 80, VERDE)}${rot(28, 238, 'Después: la vía biliar', 'start', true)}${rot(28, 262, 'Cálculo, tumor, estrechez')}${rot(28, 282, 'Orina oscura, heces claras')}${rot(452, 238, 'Directa', 'end', true)}
      ${pie(318, 'La directa pasa a la orina; la indirecta no')}
    </svg>`
  }
};
