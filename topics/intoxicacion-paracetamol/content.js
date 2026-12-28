// topics/intoxicacion-paracetamol/content.js - Intoxicación por paracetamol (acetaminofén) en adultos.
// Fuentes (los números son los de bibliografia[]). Se leyó el pasaje de cada cifra.
//   Eje del tema: [1], guía de Australia y Nueva Zelanda 2020, texto y cuadros 1 a 8 (los cuadros 3 a 6 son imágenes y se leyeron en la página).
//   Solo resumen, porque el texto completo no está abierto: [3], [6], [9], [10], [11], [12], [14], [15], [16], [17] y [18].
//   [4] y [5] son fichas técnicas de la FDA, de dominio público.
// Discrepancias que el tema dice en voz alta o resuelve así:
//   - Liberación prolongada: [1] trata toda dosis tóxica sin esperar el nivel; [4] mide a las 4 horas y otra vez entre las 8 y 10. Se sigue [1].
//   - Bolsas: dos en [1]; tres en [2]; las dos en [4], que prefiere tres si la toma fue grande o hay daño grave. Las dos suman 300 mg/kg.
//   - Carbón: 2 horas (4 si fueron 30 g o más) en [1]; 4 horas para todos en [2].
//   - Pautas de 12 horas: no inferiores en personas de bajo riesgo [9, 10]. Se mencionan, pero no se proponen como norma.
//   - Fomepizol: [13] lo propone como complemento en casos graves con base en casos aislados. No se da dosis.
// La calculadora del nomograma y su figura viven en hepatotoxicidad-farmacos: aquí se importan, no se copian.
import { figuras as figurasHepatotoxicidad } from '../hepatotoxicidad-farmacos/content.js';

export const meta = {
  id: 'intoxicacion-paracetamol',
  titulo: 'Intoxicación por paracetamol',
  accent: '#8a4a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">El paracetamol es seguro a dosis normales. En exceso, <strong>el hígado lo convierte en un tóxico, el NAPQI</strong>, que destruye sus células.</p>
<p style="margin:0 0 14px;">Engaña: el primer día la persona puede sentirse bien. El daño aparece entre las 24 y las 72 horas, cuando el antídoto ya protege menos.</p>
<p style="margin:0;">Por eso se decide con el reloj. <strong>La acetilcisteína antes de las 8 horas evita casi todo el daño.</strong> Después también ayuda, y nunca es tarde para empezarla.</p>`;
export const definicionCite = [1, 2, 20];

export const bibliografia = [
  'Chiew AL, Reith D, Pomerleau A, Wong A, Isoardi KZ, Soderstrom J, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand. Med J Aust. 2020;212(4):175-183. doi:10.5694/mja2.50428',
  'Fontana RJ, Liou I, Reuben A, Suzuki A, Fiel MI, Lee W, et al. AASLD practice guidance on drug, herbal, and dietary supplement-induced liver injury. Hepatology. 2023;77(3):1036-1065. doi:10.1002/hep.32689',
  'Dart RC, Mullins ME, Matoushek T, Ruha AM, Burns MM, Simone K, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open. 2023;6(8):e2327739. doi:10.1001/jamanetworkopen.2023.27739',
  'Cumberland Pharmaceuticals. Acetadote (acetylcysteine) injection: prescribing information. U.S. Food and Drug Administration. Abril de 2025.',
  'Hospira. Acetylcysteine solution: prescribing information. U.S. Food and Drug Administration. Mayo de 2026.',
  'Yarema M, Chopra P, Sivilotti MLA, Johnson D, Nettel-Aguirre A, Bailey B, et al. Anaphylactoid Reactions to Intravenous N-Acetylcysteine during Treatment for Acetaminophen Poisoning. J Med Toxicol. 2018;14(2):120-127. doi:10.1007/s13181-018-0653-9',
  'Cole JB, Oakland CL, Lee SC, Considine KA, Rudis MI, Swanson AL, et al. Is Two Better Than Three? A Systematic Review of Two-bag Intravenous N-acetylcysteine Regimens for Acetaminophen Poisoning. West J Emerg Med. 2023;24(6):1131-1145. doi:10.5811/westjem.59099',
  'Pettie JM, Caparrotta TM, Hunter RW, Morrison EE, Wood DM, Dargan PI, et al. Safety and Efficacy of the SNAP 12-hour Acetylcysteine Regimen for the Treatment of Paracetamol Overdose. EClinicalMedicine. 2019;11:11-17. doi:10.1016/j.eclinm.2019.04.005',
  'Isbister G, Chiew A, Buckley N, Harris K, Berling I, Downes M, et al. A non-inferiority randomised controlled trial of a shorter acetylcysteine regimen for paracetamol overdose - the SARPO trial. J Hepatol. 2025;83(4):881-887. doi:10.1016/j.jhep.2025.05.008',
  'Wong A, McNulty R, Hodgson SE, Gunja N, Graudins A. Early Cessation of Acetylcysteine Treatment After Paracetamol Overdose (NACSTOP 2): A Non-Inferiority Randomised Controlled Trial. Med J Aust. 2026;224(1):e70114. doi:10.5694/mja2.70114',
  'Marks DJB, Dargan PI, Archer JRH, Davies CL, Dines AM, Wood DM, et al. Outcomes from massive paracetamol overdose: a retrospective observational study. Br J Clin Pharmacol. 2017;83(6):1263-1272. doi:10.1111/bcp.13214',
  'Gosselin S, Juurlink DN, Kielstein JT, Ghannoum M, Lavergne V, Nolin TD, et al. Extracorporeal treatment for acetaminophen poisoning: recommendations from the EXTRIP workgroup. Clin Toxicol (Phila). 2014;52(8):856-867. doi:10.3109/15563650.2014.946994',
  'Chen F, Lu SZ, Chohan H, Lau A. The role of fomepizole in acetaminophen-related poisoning: a narrative review. Clin Exp Emerg Med. 2026;13(1):13-27. doi:10.15441/ceem.25.059',
  'Craig DG, Bates CM, Davidson JS, Martin KG, Hayes PC, Simpson KJ. Staggered overdose pattern and delay to hospital presentation are associated with adverse outcomes following paracetamol-induced hepatotoxicity. Br J Clin Pharmacol. 2012;73(2):285-294. doi:10.1111/j.1365-2125.2011.04067.x',
  'Riggs BS, Bronstein AC, Kulig K, Archer PG, Rumack BH. Acute acetaminophen overdose during pregnancy. Obstet Gynecol. 1989;74(2):247-253.',
  'Nazar M, Kootstra-Ros JE, Mian P, Touw DJ, Sturkenboom MGG. The effect of acetylcysteine on the prothrombin time and international normalized ratio: a narrative review. Clin Toxicol (Phila). 2025;63(3):166-175. doi:10.1080/15563650.2025.2451642',
  'Baum RA, Woolum JA, Bailey AM, Howell MM, Weant KA, Geraghty L, et al. Evaluation of Dosing Strategies of N-acetylcysteine for Acetaminophen Toxicity in Patients Greater than 100 Kilograms: Should the Dosage Cap Be Used? J Med Toxicol. 2021;17(3):241-249. doi:10.1007/s13181-021-00822-x',
  'Chiew AL, Gluud C, Brok J, Buckley NA. Interventions for paracetamol (acetaminophen) overdose. Cochrane Database Syst Rev. 2018;2(2):CD003328. doi:10.1002/14651858.CD003328.pub3',
  'Ramírez LM, Gnecco D, Cuevas MI, González J, Moya LM, Palencia-Sánchez F, et al. Acetaminophen poisoning in Colombia (2019-2024): A nationwide descriptive analysis. Biomedica. 2026;46(4):649-661. doi:10.7705/biomedica.8199',
  'Jaeschke H, Ramachandran A. Acetaminophen Hepatotoxicity: Paradigm for Understanding Mechanisms of Drug-Induced Liver Injury. Annu Rev Pathol. 2024;19:453-478. doi:10.1146/annurev-pathmechdis-051122-094016'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hay que preguntar',
      tituloB: 'Lo que se ve, según la hora',
      compensada: 'Hora de la primera toma y de la última. Cuántas tabletas y de cuántos miligramos. Si es de liberación prolongada. Si fue intencional. Qué más tomó, incluidos antigripales. Peso.',
      descompensada: 'Primeras 24 horas: nada, o náusea y vómito. De 24 a 72 horas: dolor en el costado derecho y ALT que se dispara. De 72 a 96 horas: el pico, y luego recuperación o falla hepática.'
    },
    laboratorio: [
      { prueba: 'Nivel de paracetamol', utilidad: 'Desde las 4 horas. Pedirlo en toda toma intencional, diga lo que diga la persona sobre la dosis.' },
      { prueba: 'ALT', utilidad: 'Al inicio si llega tarde o tomó varios días. En todos, 2 horas antes de terminar la acetilcisteína.' },
      { prueba: 'INR, creatinina, glucosa, pH y lactato', utilidad: 'Si la ALT está alta o la persona se ve mal. Guían el pronóstico.' },
      { prueba: 'Prueba de embarazo', utilidad: 'En toda mujer en edad fértil. Con embarazo, cada hora de retraso pesa más.' }
    ],
    no_invasivos: [
      { metodo: 'Nomograma', interpretacion: 'Compara el nivel con las horas desde la toma. Solo para liberación inmediata y hora conocida.', cutoff: '150 mg/L a las 4 horas' },
      { metodo: 'Unidades', interpretacion: '1 mg/L es igual a 1 µg/mL y a 6,6 µmol/L. Confundirlas cambia la decisión.', cutoff: '150 mg/L = 1000 µmol/L' },
      { metodo: 'ALT muy alta con bilirrubina baja', interpretacion: 'Patrón típico del paracetamol. También se ve en la isquemia hepática.', cutoff: 'ALT mayor de 1000 U/L' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Antes de usar el nomograma, contestar <strong>cómo lo tomó</strong>. Solo sirve en una toma aguda, de liberación inmediata y con hora conocida. Las demás tienen su propio camino.',
    escalas: [
      { nombre: '¿Fue una dosis tóxica? (calculadora disponible)', componentes: 'Tabletas · miligramos · peso · tiempo', formula: 'Aguda: 10 g o 200 mg/kg, lo que sea menor.', interpretacion: 'Dice si es tóxica o masiva, y qué medir.' },
      { nombre: 'Nomograma y acetilcisteína (calculadora disponible)', componentes: 'Horas · nivel · ALT · peso', formula: 'Línea de 150 mg/L a las 4 horas.', interpretacion: 'En la línea o arriba, se trata.' },
      { nombre: 'No puedo medir paracetamol (calculadora disponible)', componentes: 'Dosis · peso · horas · síntomas', formula: 'Camino para hospitales sin laboratorio.', interpretacion: 'Tratar aquí, trasladar o dar de alta.' },
      { nombre: 'Preparar la acetilcisteína (calculadora disponible)', componentes: 'Peso · esquema · ampolla', formula: '200 mg/kg en 4 horas y 100 mg/kg en 16 horas.', interpretacion: 'Da miligramos, mililitros y velocidad.' },
      { nombre: '¿Puedo suspenderla? (calculadora disponible)', componentes: 'ALT · nivel · INR · síntomas', formula: 'Criterios distintos a las 20 horas y después.', interpretacion: 'Suspender, seguir o esperar un dato.' },
      { nombre: '¿Llamo al centro de trasplante? (calculadora disponible)', componentes: 'INR · creatinina · pH · lactato · estado mental', formula: 'Basta un criterio.', interpretacion: 'Llamar no es trasplantar: es ganar tiempo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Los primeros diez minutos', color: '#8a4a2e',
      figura: 'reloj',
      modalLabels: { criterios_dx: 'Tres datos que deciden' },
      definicion: 'La mayoría llega con buen aspecto. La urgencia está en la hora, no en los síntomas.',
      epidemiologia: 'En Colombia, de 2017 intoxicaciones reportadas entre 2019 y 2024, las intencionales se concentraron entre los 13 y los 25 años.',
      criterios_dx: 'Hora de la toma, dosis por kilo y tipo de tableta. La dosis referida falla seguido: en toda toma intencional se mide el nivel.',
      tx_medico: 'Vía aérea, glucosa y electrocardiograma como en toda intoxicación. Preguntar por otros fármacos, sobre todo opioides y sedantes.',
      criterios_tips: 'No mandar a casa a alguien porque se siente bien. No esperar el nivel si llegará después de las 8 horas.',
      algoritmo: ['¿A qué hora?', '¿Cuántos gramos y qué peso?', '¿Prolongada o normal?', '¿Intencional?', 'Carbón o acetilcisteína', 'Nivel a las 4 horas']
    },
    {
      nombre: '¿La dosis fue tóxica?', color: '#8a4a2e',
      figura: 'dosis',
      modalLabels: { criterios_dx: 'Límites en el adulto' },
      definicion: 'El riesgo depende de los gramos, del peso y de en cuánto tiempo se tomó.',
      criterios_dx: 'De una vez: 10 g o 200 mg/kg, lo que sea menor. En 48 horas: 12 g o 300 mg/kg. Más de 48 horas: 4 g o 60 mg/kg al día, si además hay dolor, náusea o vómito.',
      clinica: 'Ejemplo: 20 tabletas de 500 mg son 10 g. En una persona de 45 kg, el límite baja a 9 g: 18 tabletas.',
      fisiopatologia: 'Se agota el glutatión, que neutraliza al NAPQI. El ayuno prolongado, el alcohol crónico y la carbamazepina bajan la reserva o producen más tóxico.',
      criterios_tips: 'Sumar todos los productos. Muchos antigripales y analgésicos combinados llevan paracetamol.',
      algoritmo: ['Contar tabletas', 'Pasar a gramos', 'Dividir entre el peso', 'Comparar con el límite', '30 g o más: masiva']
    },
    {
      nombre: 'Carbón activado', color: '#3d5a73',
      modalLabels: { criterios_dx: 'A quién', tx_farmacologico: 'Dosis' },
      definicion: 'Impide que se absorba lo que sigue en el estómago. Sirve poco tiempo.',
      criterios_dx: 'Dosis tóxica y menos de 2 horas desde la toma. Hasta 4 horas si fueron 30 g o más, o si es de liberación prolongada.',
      tx_farmacologico: '50 g por boca, una vez, si la persona está despierta y coopera.',
      criterios_tips: 'No darlo a una persona somnolienta con la vía aérea sin proteger. No retrasar por él la acetilcisteína.',
      pronostico: 'Baja el nivel de paracetamol. Su efecto sobre el daño hepático no está bien demostrado.',
      algoritmo: ['¿Dosis tóxica?', '¿Menos de 2 o 4 horas?', '¿Despierto?', '50 g', 'Seguir con el nivel']
    },
    {
      nombre: 'El nivel y la línea', color: '#3d5a73',
      figura: 'nomograma',
      modalLabels: { criterios_dx: 'Cómo leerlo', dx_diferencial: 'Cuándo no sirve' },
      definicion: 'El nomograma compara el nivel con las horas. Es la mejor forma de decidir en la toma aguda.',
      criterios_dx: 'En la línea o arriba, tratar. La línea pasa por 150 mg/L a las 4 horas y 75 a las 8. Antes de las 4 horas no se interpreta.',
      dx_diferencial: 'Hora desconocida, liberación prolongada o toma de varios días por dolor.',
      tx_farmacologico: 'Debajo de la línea y antes de las 8 horas, no hace falta acetilcisteína. Con más del doble de la línea, la segunda bolsa va al doble: 200 mg/kg.',
      criterios_tips: 'Puede quedarse corto en alcoholismo crónico, desnutrición o con isoniazida. Cerca de la línea, en estos casos, considerar tratar.',
      algoritmo: ['Hora conocida', 'Nivel desde las 4 horas', 'Revisar las unidades', '¿En la línea o arriba?', 'Tratar', '¿Más del doble?']
    },
    {
      nombre: 'Llegó después de 8 horas o no sabe la hora', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Qué hacer con el resultado' },
      definicion: 'Se empieza la acetilcisteína al llegar. Los estudios se piden al mismo tiempo.',
      epidemiologia: 'En 663 personas con daño grave, llegar después de las 24 horas se asoció con el doble de riesgo de morir o necesitar trasplante.',
      criterios_dx: 'Se suspende solo si el nivel está bajo la línea, la hora es segura y la ALT es normal. Con hora desconocida y paracetamol detectable o ALT alta, se sigue.',
      laboratorio: 'Paracetamol, ALT, INR, creatinina y glucosa.',
      tx_farmacologico: 'Primera bolsa de inmediato: 200 mg/kg en 4 horas. Entre 15 y 24 horas protege menos, pero no empeora a nadie.',
      criterios_tips: 'Un nivel indetectable no descarta nada si la toma fue ayer. Mirar la ALT.',
      algoritmo: ['Más de 8 horas', 'Primera bolsa ya', 'Nivel y ALT', '¿Los dos normales?', 'Si no, seguir']
    },
    {
      nombre: 'No puedo medir paracetamol', color: '#8c2e3a',
      figura: 'sinnivel',
      modalLabels: { criterios_dx: 'Quién se puede quedar', criterios_uci: 'Quién se traslada' },
      definicion: 'Pasa en muchos hospitales. La dosis y la hora bastan para decidir el inicio.',
      criterios_dx: 'Toma única, normal, de 10 g o 200 mg/kg o más, pero menor de 30 g, y acetilcisteína empezada antes de las 8 horas.',
      tx_farmacologico: 'Con dosis tóxica, dar la acetilcisteína completa, 20 horas, sin nivel.',
      tx_medico: 'Al terminar: sin náusea, vómito ni dolor, alta con datos de alarma. Con síntomas, seguir la infusión y trasladar.',
      criterios_uci: '30 g o 500 mg/kg o más, liberación prolongada, inicio después de las 8 horas o síntomas aun con dosis baja. La infusión empieza antes del traslado.',
      algoritmo: ['Calcular la dosis', '¿Tóxica?', 'Iniciar acetilcisteína', '¿Alto riesgo o tarde?', 'Trasladar con la infusión puesta']
    },
    {
      nombre: 'Varios días, por dolor o fiebre', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Cuándo tratar' },
      definicion: 'No quiso hacerse daño: le dolía. Suele llegar tarde y con el nivel bajo.',
      epidemiologia: 'En 663 personas con daño hepático grave, una de cada cuatro lo tomó de forma repartida. Murió más: 37 % contra 28 %.',
      criterios_dx: 'Supera el límite o tiene síntomas: medir paracetamol y ALT. Con nivel mayor de 20 mg/L o ALT mayor de 50 U/L, tratar.',
      laboratorio: 'Repetir los dos a las 8 horas. Paracetamol menor de 10 mg/L y ALT menor de 50 U/L o estable: se puede suspender.',
      tx_farmacologico: 'Misma acetilcisteína IV. Con ALT inicial mayor de 1000 U/L, al menos las 20 horas completas y consulta con toxicología.',
      dx_diferencial: 'Hepatitis viral, isquemia y alcohol. El nivel indetectable no descarta al paracetamol.',
      criterios_tips: 'No usar el nomograma. Preguntar por dolor dental, migraña y gripe con varios productos.',
      algoritmo: ['¿Cuánto por día?', 'Nivel y ALT', '¿Más de 20 o de 50?', 'Acetilcisteína', 'Repetir a las 8 horas']
    },
    {
      nombre: 'Tomas repartidas con intención', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Desde cuándo se cuenta' },
      definicion: 'Lo tomó a propósito, pero en varias tandas a lo largo de más de 2 horas.',
      criterios_dx: 'Usar el nomograma con la hora de la primera toma, que es lo más seguro. Si el nivel se tomó en las 2 horas que siguen a la última, repetirlo 2 horas después.',
      tx_farmacologico: 'Si pasaron más de 8 horas desde la primera toma, iniciar acetilcisteína sin esperar. Un solo nivel en la línea o arriba obliga a tratar.',
      criterios_tips: 'No confundirla con la toma de varios días por dolor: la intención cambia el camino.',
      algoritmo: ['Hora de la primera', '¿Más de 8 horas?', 'Nivel', 'Repetir si fue pronto', 'Tratar si alguno alcanza la línea']
    },
    {
      nombre: 'Liberación prolongada', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Por qué es distinta' },
      definicion: 'La tableta suelta el fármaco durante horas. El nivel puede salir bajo y subir después.',
      criterios_dx: 'Con 10 g o 200 mg/kg o más se trata siempre, sin mirar el nomograma. Con menos, medir dos niveles con 4 horas de diferencia y tratar si uno alcanza la línea.',
      laboratorio: 'Dos niveles, desde las 4 horas. Si no baja o sube, valorar otra dosis de carbón con toxicología. Antes de terminar, nivel y ALT.',
      tx_farmacologico: 'Las 20 horas completas. Con 30 g o 500 mg/kg o más, segunda bolsa al doble: 200 mg/kg en 16 horas.',
      dx_diferencial: 'La ficha técnica de Estados Unidos propone medir a las 4 horas y repetir entre las 8 y 10. Aquí se sigue la guía australiana, más cauta, porque hubo daño con el manejo habitual.',
      criterios_tips: 'Leer la caja: «liberación prolongada», 650 o 665 mg. Una mezcla con tabletas normales se trata como prolongada.',
      algoritmo: ['Leer la caja', '¿10 g o más?', 'Acetilcisteína ya', 'Dos niveles', '¿30 g o más?', 'Segunda bolsa al doble']
    },
    {
      nombre: 'Sobredosis masiva', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Definirla', tx_intervencionista: 'Hemodiálisis' },
      definicion: 'Aquí la dosis habitual de acetilcisteína puede no alcanzar, aunque se empiece a tiempo.',
      criterios_dx: '30 g o 500 mg/kg o más, o un nivel de más del doble de la línea. Con el triple, o más de 50 g, llamar a toxicología.',
      clinica: 'Coma y lactato alto en las primeras horas, antes de que falle el hígado. Señalan daño en las mitocondrias.',
      tx_farmacologico: 'Segunda bolsa al doble: 200 mg/kg en 16 horas. Carbón hasta las 4 horas. El fomepizol se ha usado como complemento, pero solo hay casos aislados: lo decide toxicología.',
      tx_intervencionista: 'Rara vez. Con coma y acidosis: nivel mayor de 900 mg/L con acetilcisteína, o de 700 sin ella. Mayor de 1000 mg/L si no hay acetilcisteína. La diálisis también retira el antídoto.',
      criterios_uci: 'Estado mental alterado, lactato alto, acidosis o hipotensión.',
      pronostico: 'Con un nivel de tres veces la línea o más, la hepatotoxicidad fue mucho más frecuente, aun tratada antes de las 8 horas.',
      algoritmo: ['¿30 g o doble de la línea?', 'Carbón', 'Segunda bolsa al doble', '¿Coma o acidosis?', 'Toxicología y diálisis']
    },
    {
      nombre: 'Cómo pasar la acetilcisteína', color: '#3f6b52',
      figura: 'bolsas',
      modalLabels: { criterios_dx: 'Antes de conectar', tx_farmacologico: 'Dosis' },
      definicion: 'Repone el glutatión. El esquema de dos bolsas protege igual que el de tres y causa menos reacciones.',
      criterios_dx: 'Peso real, redondeado hacia arriba a la decena, con tope de 110 kg. Leer la concentración de la ampolla. Que otra persona revise el cálculo.',
      tx_farmacologico: 'Bolsa 1: 200 mg/kg en 500 mL, en 4 horas. Bolsa 2: 100 mg/kg en 1000 mL, en 16 horas. En glucosa al 5 % o salina al 0,9 %. Oral, si no hay IV: 140 mg/kg y después 70 mg/kg cada 4 horas, 17 dosis.',
      tx_medico: 'Oxímetro las primeras 2 horas. No detener la infusión entre bolsas.',
      epidemiologia: 'El tope de peso no aumentó el daño en 83 personas de más de 100 kg. Con tres bolsas, 10 a 17 % tuvo reacciones; con dos, 4 a 5 %.',
      criterios_tips: 'Un error de diez veces puede matar: causa edema cerebral, hemólisis y convulsiones. Si vomita la dosis oral en la primera hora, se repite.',
      pronostico: 'Dos ensayos en personas de bajo riesgo encontraron que 12 horas no protegen menos que 20. Aún no es la norma: exige toma de 30 g o menos, llegada antes de 8 horas o ALT normal todo el tiempo.',
      algoritmo: ['Pesar', 'Calcular', 'Doble verificación', 'Bolsa 1: 4 horas', 'Bolsa 2: 16 horas', 'Laboratorio en la hora 18']
    },
    {
      nombre: 'Se puso rojo con la acetilcisteína', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Qué tan grave es', tx_farmacologico: 'Qué hacer' },
      definicion: 'Se parece a una alergia, pero casi nunca obliga a dejar el antídoto.',
      epidemiologia: 'Le pasó a 8 % de 6455 tratamientos. Tres de cada cuatro reacciones fueron solo de la piel, y 95 % ocurrió en las primeras 5 horas.',
      criterios_dx: 'Leve: enrojecimiento. Moderada: ronchas, comezón o angioedema. Grave: presión baja, sibilancias o falta de aire.',
      tx_farmacologico: 'Solo rubor: seguir y vigilar. Ronchas: pausar y dar antihistamínico. Grave: suspender y tratar como anafilaxia. Al ceder, reanudar con cuidado.',
      criterios_tips: 'No escribir «alérgico a la acetilcisteína» por un rubor. Vigilar más de cerca a quien tiene asma.',
      criterios_uci: 'Si vuelve al reanudar o es más fuerte, suspender y buscar otra opción con toxicología.',
      algoritmo: ['¿Solo rubor?', 'Seguir', '¿Ronchas?', 'Pausa y antihistamínico', '¿Falta de aire o presión baja?', 'Adrenalina']
    },
    {
      nombre: '¿Cuándo la suspendo?', color: '#3f6b52',
      figura: 'suspender',
      modalLabels: { criterios_dx: 'Al terminar las 20 horas', pronostico: 'Si siguió más de 20 horas' },
      definicion: 'No termina con la bolsa. Termina cuando los estudios lo permiten.',
      criterios_dx: 'Seguir si la ALT pasa de 50 U/L y sube, o si queda más de 10 mg/L de paracetamol. Si no, suspender.',
      laboratorio: 'ALT a todos, 2 horas antes de terminar. Además paracetamol si fue prolongada o si el nivel pasó del doble de la línea.',
      pronostico: 'Suspender con las tres: la ALT baja, el INR es menor de 2 y la persona está bien. En la toma prolongada o masiva, también paracetamol menor de 10 mg/L.',
      tx_farmacologico: 'Si hay que seguir: 100 mg/kg cada 16 horas, con estudios cada 12 horas.',
      dx_diferencial: 'La acetilcisteína sube el INR de 15 a 30 % por sí sola. Un INR algo alto con ALT normal rara vez es daño hepático.',
      criterios_tips: 'Un cambio de ALT de 20 U/L o de 10 % es variación normal. No alarga el tratamiento.',
      algoritmo: ['Hora 18', 'ALT', '¿Nivel?', '¿Sube o queda fármaco?', 'Seguir', 'Si no, suspender']
    },
    {
      nombre: 'Ya hay daño en el hígado', color: '#8c2e3a',
      figura: 'dias',
      modalLabels: { criterios_dx: 'Definirlo' },
      definicion: 'ALT mayor de 1000 U/L. La mayoría se recupera sin secuelas.',
      criterios_dx: 'ALT que sube rápido, INR que se alarga y bilirrubina poco elevada. Con encefalopatía es falla hepática aguda.',
      laboratorio: 'INR, creatinina, glucosa, fosfato, electrolitos, pH y lactato, al menos cada 12 horas.',
      tx_farmacologico: 'Seguir la acetilcisteína hasta que la ALT baje, el INR sea menor de 2 y la persona esté bien.',
      tx_medico: 'Vigilar glucosa y estado mental. No dar plasma si no sangra. La falla hepática aguda está en «Daño hepático por fármacos (DILI)».',
      pronostico: 'La ALT sube de 3 a 4 días y después baja. Con encefalopatía, casi una de cada tres personas muere o necesita trasplante.',
      criterios_uci: 'Encefalopatía de cualquier grado, hipoglucemia, acidosis o presión baja.',
      algoritmo: ['ALT mayor de 1000', 'Seguir acetilcisteína', 'Estudios cada 12 horas', '¿Encefalopatía?', 'Terapia intensiva', 'Centro de trasplante']
    },
    {
      nombre: '¿Cuándo llamar al centro de trasplante?', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Llamar con uno solo' },
      definicion: 'Llamar pronto no compromete a nada. Llamar tarde sí.',
      criterios_dx: 'INR mayor de 3 a las 48 horas o de 4,5 en cualquier momento. Creatinina mayor de 2,3 mg/dL u orina escasa. pH menor de 7,3. Lactato mayor de 3. Sistólica menor de 80 pese a líquidos.',
      clinica: 'También hipoglucemia, plaquetas muy bajas o cualquier cambio del estado mental sin sedantes.',
      tx_medico: 'Tener listos hora y dosis de la toma, tendencia del INR, creatinina, lactato, Glasgow y valoración de salud mental.',
      criterios_tips: 'En la toma repartida los criterios clásicos fallan más: su sensibilidad fue de 78 %. Llamar antes.',
      algoritmo: ['¿Un criterio?', 'Llamar', 'Seguir acetilcisteína', 'Terapia intensiva', 'Repetir cada 12 horas']
    },
    {
      nombre: 'Embarazo', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Quién se trata' },
      definicion: 'El paracetamol cruza la placenta y puede dañar el hígado fetal. La acetilcisteína también la cruza.',
      criterios_dx: 'Los mismos límites y el mismo nomograma. El embarazo baja la reserva de glutatión.',
      tx_farmacologico: 'La misma acetilcisteína, de preferencia IV y cuanto antes.',
      epidemiologia: 'En 60 embarazos con sobredosis, empezar tarde se asoció con más abortos y muertes fetales. De 10 tratadas antes de 10 horas, 8 tuvieron un recién nacido sano y 2 interrumpieron el embarazo.',
      criterios_trasplante: 'Obstetricia desde el inicio, para la madre y el feto.',
      criterios_tips: 'No retrasar el antídoto por miedo al feto. El retraso es lo que daña.',
      algoritmo: ['Prueba de embarazo', 'Mismo nomograma', 'Acetilcisteína IV ya', 'Obstetricia', 'Salud mental']
    },
    {
      nombre: 'Antes del alta', color: '#3f6b52',
      modalLabels: { criterios_dx: 'Se puede ir si' },
      definicion: 'El hígado puede estar bien y la persona seguir en riesgo.',
      criterios_dx: 'No necesitó acetilcisteína o cumplió los criterios para suspenderla, no tiene síntomas y ya se valoró el riesgo suicida.',
      tx_medico: 'Valoración de salud mental en toda toma intencional, aunque la dosis haya sido baja. El método está en «Sueño, adicciones y riesgo suicida».',
      prevencion: 'Máximo 4 g al día sumando todos los productos, o 60 mg/kg si pesa menos de 67 kg. Pedir a la familia que guarde pocos medicamentos en casa. Donde se limitó su venta libre, bajaron los casos graves.',
      criterios_tips: 'Decir cuándo volver: dolor abdominal, náusea, vómito, sueño excesivo o piel amarilla.',
      algoritmo: ['Estudios en orden', 'Sin síntomas', 'Salud mental', 'Plan por escrito', 'Datos de alarma']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La vigilancia sigue al reloj de la infusión.',
    parametros: [
      'Inicio: peso, hora de la toma, nivel, ALT y prueba de embarazo',
      'Primeras 2 horas: oxímetro, piel y presión',
      'Hora 4: cambiar a la segunda bolsa sin pausas',
      'Hora 18: ALT, y nivel si fue prolongada o masiva',
      'Si continúa: ALT, INR, creatinina, glucosa y lactato cada 12 horas',
      'Estado mental en cada turno',
      'Acompañamiento si fue intencional'
    ],
    criterios_uci_general: 'Encefalopatía, acidosis, hipoglucemia, presión baja o lesión renal.',
    criterios_tips_general: 'No suspender solo porque se acabó la bolsa. No alargar solo por un INR de 1,3 con ALT normal.',
    criterios_trasplante_general: 'INR mayor de 3 a las 48 horas o de 4,5 en cualquier momento, creatinina mayor de 2,3 mg/dL, pH menor de 7,3, lactato mayor de 3 o confusión.',
    prevencion: '<strong>Al recetar</strong>, escribir la dosis máxima al día y preguntar qué más toma. <strong>Con dolor que dura</strong>, buscar la causa en lugar de subir la dosis. <strong>En desnutrición o alcoholismo</strong>, usar menos. La lista de fármacos que dañan el hígado está en «Daño hepático por fármacos (DILI)».'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1]: "should be used ... in all patients presenting with deliberate self-poisoning ... regardless of the stated dose". [4]: "often inaccurate". [19]: 2017 casos.
  'Los primeros diez minutos': { epidemiologia: [19], criterios_dx: [1, 4], criterios_tips: [1] },
  // [1] cuadro 1: >=10 g o >=200 mg/kg; >=12 g o >=300 mg/kg en 48 h; dosis terapéutica diaria (60 mg/kg, máximo 4 g) más de 48 h con síntomas.
  '¿La dosis fue tóxica?': { definicion: [1], criterios_dx: [1], fisiopatologia: [1, 20], criterios_tips: [20] },
  // [1]: "Fifty grams ... cooperative, awake adult ... within 2 hours ... or within 4 hours ... greater than 30 g". [18]: "the clinical benefits were unclear".
  'Carbón activado': { criterios_dx: [1], tx_farmacologico: [1], pronostico: [18] },
  // [1]: doble de la línea, segunda bolsa al doble. [4]: "may underestimate ... chronic alcoholism, malnutrition, or CYP2E1 enzyme inducing drugs (e.g., isoniazid)".
  'El nivel y la línea': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_tips: [4] },
  // [14]: más de 24 h, OR 2.25 para muerte o trasplante. [4]: hora desconocida, dosis de carga inmediata; 15 a 24 h, eficacia limitada, "does not appear to worsen".
  'Llegó después de 8 horas o no sabe la hora': { definicion: [1, 4], epidemiologia: [14], criterios_dx: [1, 4], laboratorio: [1, 4], tx_farmacologico: [1, 4] },
  // [1] cuadro 6, leído en la página.
  'No puedo medir paracetamol': { definicion: [1], criterios_dx: [1], tx_farmacologico: [1], tx_medico: [1], criterios_uci: [1] },
  // [1] cuadro 5. [14]: 161 de 663 (24.3 %); mortalidad 37.3 contra 27.8 %. [2] tabla 9: nivel "often undetectable at initial presentation".
  'Varios días, por dolor o fiebre': { epidemiologia: [14], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], dx_diferencial: [2], criterios_tips: [1, 14] },
  // [1]: "using the earliest time of ingestion"; "measured within 2 hours of the last ... repeated after 2 hours".
  'Tomas repartidas con intención': { definicion: [1], criterios_dx: [1], tx_farmacologico: [1], criterios_tips: [1] },
  // [1] texto y cuadro 4. [4]: segunda muestra de 8 a 10 h.
  'Liberación prolongada': { definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], dx_diferencial: [1, 4], criterios_tips: [1] },
  // [1]: doble y triple de la línea. [11]: razón >=3, OR 35.95 para hepatotoxicidad. [12]: umbrales de 1000, 700 y 900 mg/L. [13]: casos. [4]: la hemodiálisis retira acetilcisteína.
  'Sobredosis masiva': { definicion: [1, 11], criterios_dx: [1], clinica: [12], tx_farmacologico: [1, 13], tx_intervencionista: [4, 12], pronostico: [11] },
  // [1] cuadro 7. [2] tabla 9 y [5]: vía oral. [7] tabla 2: reacciones 10 a 17 % contra 4 a 5 %. [17]: 83 personas. [9, 10]: pautas de 12 h. [4]: sobredosis de acetilcisteína.
  'Cómo pasar la acetilcisteína': { definicion: [7, 20], criterios_dx: [1], tx_farmacologico: [1, 2, 5], tx_medico: [1], epidemiologia: [7, 17], criterios_tips: [4, 5], pronostico: [9, 10] },
  // [6]: 528 de 6455 (8.2 %), 75.4 % cutáneas, 95.4 % en 5 h. [4] sección 5.1: rubor, pausa, antihistamínico y reinicio.
  'Se puso rojo con la acetilcisteína': { definicion: [4, 6], epidemiologia: [6], criterios_dx: [4, 6], tx_farmacologico: [4], criterios_tips: [4], criterios_uci: [4] },
  // [1] texto y cuadro 8. [16]: 15 a 30 %.
  '¿Cuándo la suspendo?': { criterios_dx: [1], laboratorio: [1], pronostico: [1], tx_farmacologico: [1], dx_diferencial: [16], criterios_tips: [1] },
  // [1]: "ALT and AST will rise for 3-4 days before recovering". [2]: "nearly one-third of patients either die or require a liver transplant".
  'Ya hay daño en el hígado': { definicion: [1], criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1, 2], tx_medico: [1], pronostico: [1, 2], criterios_uci: [2] },
  // [1]: lista de criterios. [14]: sensibilidad de 77.6 % en la toma repartida.
  '¿Cuándo llamar al centro de trasplante?': { criterios_dx: [1], clinica: [1], criterios_tips: [14] },
  // [4] sección 8.1. [2] tabla 9: IV preferida en el embarazo. [15]: 60 casos con seguimiento. [1]: embarazo como bandera de riesgo.
  'Embarazo': { definicion: [4], criterios_dx: [1, 3], tx_farmacologico: [2, 15], epidemiologia: [15], criterios_tips: [4, 15] },
  // [1]: dosis diaria máxima y datos para volver. [2]: restricción de la venta libre.
  'Antes del alta': { criterios_dx: [1], prevencion: [1, 2], criterios_tips: [1] }
};

export const estigmasTitulo = 'Pistas de que es paracetamol';
export const estigmas = [
  { s: 'ALT de miles con bilirrubina baja', p: 'Paracetamol o isquemia', desc: 'Empezar la acetilcisteína mientras se aclara.' },
  { s: 'Náusea al día siguiente de «unas pastillas»', p: 'Inicio del daño', desc: 'Pedir ALT, INR y nivel.' },
  { s: 'Dolor de muela y ALT alta', p: 'Toma de varios días', desc: 'Sumar todos los analgésicos. El nivel puede salir en cero.' },
  { s: 'Coma y lactato alto a las pocas horas', p: 'Sobredosis masiva', desc: 'El hígado aún no falla. Llamar a toxicología.' },
  { s: 'Nivel que no baja', p: 'Liberación prolongada', desc: 'Sigue absorbiéndose. Repetir el nivel y valorar más carbón.' },
  { s: 'Confusión al tercer día', p: 'Falla hepática aguda', desc: 'Medir glucosa e INR. Llamar al centro de trasplante.' }
];

export const escalaRefs = {
  '¿Fue una dosis tóxica? (calculadora disponible)': [1],
  'Nomograma y acetilcisteína (calculadora disponible)': [1],
  'No puedo medir paracetamol (calculadora disponible)': [1],
  'Preparar la acetilcisteína (calculadora disponible)': [1, 2, 5],
  '¿Puedo suspenderla? (calculadora disponible)': [1],
  '¿Llamo al centro de trasplante? (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Fue una dosis tóxica? (calculadora disponible)': 'dosisParacetamol',
  'Nomograma y acetilcisteína (calculadora disponible)': 'paracetamolNac',
  'No puedo medir paracetamol (calculadora disponible)': 'sinNivel',
  'Preparar la acetilcisteína (calculadora disponible)': 'prepararNac',
  '¿Puedo suspenderla? (calculadora disponible)': 'suspenderNac',
  '¿Llamo al centro de trasplante? (calculadora disponible)': 'alarmaHepatica'
};

export const compGroups = [
  { title: 'Al llegar', items: ['Los primeros diez minutos', '¿La dosis fue tóxica?', 'Carbón activado', 'El nivel y la línea', 'Llegó después de 8 horas o no sabe la hora', 'No puedo medir paracetamol'] },
  { title: 'Cuando el camino habitual no sirve', items: ['Varios días, por dolor o fiebre', 'Tomas repartidas con intención', 'Liberación prolongada', 'Sobredosis masiva', 'Embarazo'] },
  { title: 'La acetilcisteína', items: ['Cómo pasar la acetilcisteína', 'Se puso rojo con la acetilcisteína', '¿Cuándo la suspendo?'] },
  { title: 'Si hay daño, y el alta', items: ['Ya hay daño en el hígado', '¿Cuándo llamar al centro de trasplante?', 'Antes del alta'] }
];

export const complicacionesIntro = 'Diecisiete fichas: qué hacer según la hora, los casos en que el nomograma no sirve, cómo pasar y suspender la acetilcisteína, y cuándo pedir ayuda.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  fisiopatologia: 'Por qué pasa',
  clinica: 'Qué buscar',
  criterios_dx: 'Qué decidir',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Tratamiento',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Dos datos valen más que la exploración: <strong>la hora y los miligramos por kilo.</strong>';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Al llegar' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Tomó paracetamol de más', color: '#8a4a2e', target: 'diagnostico' },
  branches: [
    { title: 'Menos de 8 horas', sub: 'Hora conocida', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Carbón', sub: 'Si es muy pronto', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Nivel a las 4 horas', sub: 'Nomograma', color: '#3d5a73', target: 'clasificacion' }
    ] },
    { title: 'Más de 8 horas', sub: 'O sin hora clara', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Acetilcisteína ya', sub: 'Medir después', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Varios días', sub: 'Por dolor o fiebre', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Nivel y ALT', sub: 'Sin nomograma', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Prolongada o masiva', sub: 'Absorción lenta', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Tratar siempre', sub: 'Segunda bolsa al doble', color: '#8c2e3a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 15], no_invasivos: [1, 2] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 4];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TEMA = '#8a4a2e';
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const fila = (i, a, b, color) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 36}" width="468" height="36" fill="var(--panel)"/>`}
  <text x="16" y="${73 + i * 36}" font-size="14" fill="var(--ink)">${a}</text>
  <rect x="232" y="${62 + i * 36}" width="5" height="13" rx="2" fill="${color}"/>
  <text x="246" y="${73 + i * 36}" font-size="14" font-weight="700" fill="var(--ink)">${b}</text>`;
const tabla = (id, titulo, h1, h2, color, filas) => `<svg viewBox="0 0 480 ${56 + filas.length * 36}" role="img" aria-labelledby="${id}-t ${id}-d">
      <title id="${id}-t">${titulo}</title>
      <desc id="${id}-d">${filas.map(f => `${f[0]}: ${f[1]}`).join('. ')}.</desc>
      ${cabeza(6, 216, h1, color)}${cabeza(226, 248, h2, color)}
      ${filas.map((f, i) => fila(i, f[0], f[1], f[2])).join('')}
    </svg>`;
const paso = (y, color, t, s) => `
  <rect x="6" y="${y}" width="468" height="58" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="58" rx="2" fill="${color}"/>
  <text x="22" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 45}" font-size="13.5" fill="var(--ink)">${s}</text>`;

export const figuras = {
  nomograma: figurasHepatotoxicidad['nomograma-paracetamol'],
  reloj: {
    titulo: '¿Qué hago según la hora?',
    fuente: 'Chiew 2020 (dibujo propio). Toma única, de liberación inmediata.',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="rj-t rj-d">
      <title id="rj-t">Conducta según las horas desde la toma</title>
      <desc id="rj-d">Menos de 2 horas: carbón activado. A las 4 horas: medir el nivel. De 4 a 8 horas: decidir con el nomograma. Más de 8 horas: iniciar la acetilcisteína y medir después.</desc>
      ${paso(6, AZUL, 'Menos de 2 horas', 'Carbón activado, 50 g, si está despierto')}
      ${paso(72, AZUL, 'Hora 4', 'Medir el nivel. Antes no se interpreta')}
      ${paso(138, AMBAR, 'De 4 a 8 horas', 'Decidir con el nomograma antes de la hora 8')}
      ${paso(204, ROJO, 'Más de 8 horas', 'Acetilcisteína ya. Medir al mismo tiempo')}
    </svg>`
  },
  dosis: {
    titulo: 'Límites de dosis en el adulto',
    fuente: 'Chiew 2020, cuadro 1 (dibujo propio). Vale el que sea menor.',
    html: tabla('ds', 'Dosis que puede dañar el hígado', 'En cuánto tiempo', 'Dosis', TEMA, [
      ['De una vez', '10 g o 200 mg/kg', AMBAR], ['En 24 horas', '10 g o 200 mg/kg', AMBAR], ['En 48 horas', '12 g o 300 mg/kg', AMBAR],
      ['Más días, con síntomas', '4 g o 60 mg/kg al día', AMBAR], ['Masiva', '30 g o 500 mg/kg', ROJO]
    ])
  },
  sinnivel: {
    titulo: 'Sin nivel de paracetamol',
    fuente: 'Chiew 2020, cuadro 6 (dibujo propio). Toma única, normal. También valen 200 mg/kg en lugar de 10 g, y 500 en lugar de 30 g.',
    html: tabla('sn', 'Conducta en un hospital sin laboratorio', 'Situación', 'Conducta', ROJO, [
      ['Menos de 10 g, sin síntomas', 'Alta con alarma', VERDE], ['Menos de 10 g, síntomas', 'Tratar y trasladar', ROJO], ['10 a 30 g, antes de 8 h', 'Tratar aquí, 20 horas', AMBAR],
      ['10 a 30 g, después de 8 h', 'Tratar y trasladar', ROJO], ['30 g o más', 'Tratar y trasladar', ROJO]
    ])
  },
  bolsas: {
    titulo: 'Dos bolsas, veinte horas',
    fuente: 'Chiew 2020, cuadro 7 (dibujo propio).',
    html: `<svg viewBox="0 0 480 196" role="img" aria-labelledby="bl-t bl-d">
      <title id="bl-t">Esquema de acetilcisteína en dos bolsas</title>
      <desc id="bl-d">De la hora 0 a la 4, 200 miligramos por kilo. De la hora 4 a la 20, 100 miligramos por kilo, o 200 si la sobredosis fue masiva. En la hora 18 se mide la ALT.</desc>
      <rect x="20" y="42" width="88" height="54" rx="6" fill="${ROJO}"/>
      <rect x="112" y="42" width="348" height="54" rx="6" fill="${AZUL}"/>
      <text x="64" y="66" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">200</text>
      <text x="64" y="85" font-size="13.5" text-anchor="middle" fill="#fff">mg/kg</text>
      <text x="286" y="66" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">100 mg/kg</text>
      <text x="286" y="85" font-size="13.5" text-anchor="middle" fill="#fff">200 si fue masiva o prolongada grande</text>
      <text x="64" y="30" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">Bolsa 1</text>
      <text x="286" y="30" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">Bolsa 2</text>
      <text x="20" y="118" font-size="13.5" fill="var(--ink)">Hora 0</text>
      <text x="110" y="118" font-size="13.5" text-anchor="middle" fill="var(--ink)">4</text>
      <text x="460" y="118" font-size="13.5" text-anchor="end" fill="var(--ink)">20</text>
      <line x1="416" y1="96" x2="416" y2="138" stroke="var(--ink)" stroke-width="2"/>
      <text x="460" y="156" font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)">Hora 18: ALT</text>
      <text x="460" y="176" font-size="13.5" text-anchor="end" fill="var(--ink)">y nivel, si fue masiva o prolongada</text>
    </svg>`
  },
  suspender: {
    titulo: '¿Seguir o suspender?',
    fuente: 'Chiew 2020, cuadros 3 y 8 (dibujo propio).',
    html: `<svg viewBox="0 0 480 206" role="img" aria-labelledby="sp-t sp-d">
      <title id="sp-t">Criterios para suspender la acetilcisteína</title>
      <desc id="sp-d">A las 20 horas, suspender si la ALT es de 50 o menos, o estable, y queda 10 miligramos por litro o menos. Seguir si la ALT sube o queda más fármaco. Después de 20 horas, suspender si la ALT baja, el INR es menor de 2 y la persona está bien.</desc>
      ${paso(6, VERDE, 'A las 20 horas: suspender', 'ALT de 50 o menos, o estable, y sin fármaco')}
      ${paso(72, ROJO, 'A las 20 horas: seguir', 'ALT mayor de 50 que sube, o más de 10 mg/L')}
      ${paso(138, AZUL, 'Después de 20 horas: suspender', 'ALT que baja, INR menor de 2 y se siente bien')}
    </svg>`
  },
  dias: {
    titulo: 'Qué pasa día por día',
    fuente: 'Fontana 2023 y Chiew 2020 (dibujo propio). Sin tratamiento oportuno.',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="di-t di-d">
      <title id="di-t">Evolución del daño hepático</title>
      <desc id="di-d">Día 1: náusea o nada. Días 2 y 3: la ALT pasa de 1000 y sube el INR. Día 4: pico. Después, recuperación o falla hepática.</desc>
      ${paso(6, VERDE, 'Día 1', 'Náusea, vómito o nada. La ALT puede ser normal')}
      ${paso(72, AMBAR, 'Días 2 y 3', 'La ALT pasa de 1000 y sube el INR')}
      ${paso(138, ROJO, 'Día 4', 'El pico. Riesgo de confusión y falla renal')}
      ${paso(204, AZUL, 'Después', 'Recuperación completa, o trasplante')}
    </svg>`
  }
};
