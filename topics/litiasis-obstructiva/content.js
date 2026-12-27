// topics/litiasis-obstructiva/content.js - Litiasis urinaria y nefropatía obstructiva, vistas por un internista.
//
// Alcance: cólico renal, imagen, paso del cálculo, cálculo infectado, riñón obstruido, retención aguda, poliuria posobstructiva,
//   obstrucción por cáncer, estudio metabólico y prevención según el tipo de cálculo. Se enlaza, sin repetirlo, con
//   infecciones-tracto-urinario (pielonefritis obstructiva y enfisematosa), lesion-renal-aguda (potasio y diálisis),
//   metabolismo-oseo-mineral (hiperparatiroidismo) y equilibrio-acido-base (acidosis tubular). La próstata va en su propio tema.
//
// Fuentes: [1] guía de Brasil 2025, [2] guía de Arabia Saudita 2024, [3] consenso de imagen 2019, [4] y [5] revisiones de uropatía
//   obstructiva 2024 y 2023, [6] tiempo de drenaje 2025, [7] obstrucción sin dilatación 2024, [8] tiazidas 2024,
//   [9] empagliflozina 2025, [10] SGLT2 y recurrencia 2024, [11] retención de orina 2024, [12] obstrucción por cáncer 2024, [13] cistinuria 2026.
//   La guía AUA 2026 no se abrió ni se cita: prohíbe este uso en cada página.
//
// Avisos de lectura:
//   - La tabla 2 de [1] trae erratas de dosis (morfina «1 mg/kg», cuando su propio texto dice 0.1; ketorolaco «360 mg IM»;
//     cápsula de ketoprofeno «500 a 1000 mg»). Esas dosis no se usan.
//   - Imagen inicial: [1] propone ecografía con radiografía, [2] tomografía, [3] decide por edad. Las tres prefieren dosis baja.
//   - Tamsulosina: [1] y [4] recogen ensayos grandes sin beneficio; el beneficio posible es en el uréter distal, de 5 a 10 mm.
//   - Tiazidas: [1] aún las acepta en hipercalciuria; [8], con el ensayo NOSTONE, pide uso restringido.
//   - pH para la cistina: más de 6.5 en [1], más de 7.2 sin pasar de 8 en [2], de 7.5 a 8 en [13].
//   - La recuperación según los días de obstrucción viene de perros con obstrucción completa de un lado ([4]).
export const meta = {
  id: 'litiasis-obstructiva',
  titulo: 'Litiasis urinaria y nefropatía obstructiva',
  accent: '#5b5a8a'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Litiasis</strong> es tener cálculos en el riñón o la vía urinaria. Afecta a 1 de cada 10 personas, y sin prevención la mitad repite en 10 años.</p>
<p style="margin:0 0 14px;"><strong>Uropatía obstructiva</strong> es que la orina no puede salir. Si eso daña al riñón se llama <strong>nefropatía obstructiva</strong>. Causa de 5 a 10 % de la lesión renal aguda, y se revierte si se drena a tiempo.</p>
<p style="margin:0;">La regla del tema: un cálculo que duele puede esperar. <strong>Un cálculo con fiebre, en riñón único o con creatinina que sube, no</strong>. Ese riñón se drena hoy.</p>`;
export const definicionCite = [1, 4];

export const bibliografia = [
  'Carvalho M, Matos ACC, Santos DRD, Barreto DV, Barreto FC, Rodrigues FG, et al. Brazilian Guidelines on evaluation and clinical management of Nephrolithiasis: Brazilian Society of Nephrology. J Bras Nefrol. 2025;47(2):e20240189. doi:10.1590/2175-8239-JBN-2024-0189en',
  'Kamal W, Azhar RA, Hamri SB, Alathal AH, Alamri A, Alzahrani T, et al. The Saudi urological association guidelines on urolithiasis. Urol Ann. 2024;16(1):1-27. doi:10.4103/ua.ua_120_23',
  'Moore CL, Carpenter CR, Heilbrun ME, Klauer K, Krambeck A, Moreno C, et al. Imaging in Suspected Renal Colic: Systematic Review of the Literature and Multispecialty Consensus. Ann Emerg Med. 2019;74(3):391-399. doi:10.1016/j.annemergmed.2019.04.021',
  'Pérez-Aizpurua X, Cabello Benavente R, Bueno Serrano G, Alcázar Peral JM, Gómez-Jordana Mañas B, Tufet i Jaumot J, et al. Obstructive uropathy: Overview of the pathogenesis, etiology and management of a prevalent cause of acute kidney injury. World J Nephrol. 2024;13(2):93322. doi:10.5527/wjn.v13.i2.93322',
  'Yaxley J, Yaxley W. Obstructive uropathy - acute and chronic medical management. World J Nephrol. 2023;12(1):1-9. doi:10.5527/wjn.v12.i1.1',
  'Benea A, Porav-Hodade D, Turaiche M, Rosca O, Lighezan DF, Rachieru C, et al. Time to Decompression in Obstructive Urosepsis from Ureteral Calculi: Thresholds, Initial Diversion, and Early Biomarkers: A Systematic Review. J Clin Med. 2025;14(23):8546. doi:10.3390/jcm14238546',
  'Feliciangeli V, Noce A, Montalto G, Germani S, Miano R, Asimakopoulos AD. Non-dilated obstructive nephropathy. Clin Kidney J. 2024;17(10):sfae249. doi:10.1093/ckj/sfae249',
  'Bargagli M, Trelle S, Bonny O, Fuster DG. Thiazides for kidney stone recurrence prevention. Curr Opin Nephrol Hypertens. 2024;33(4):427-432. doi:10.1097/MNH.0000000000000990',
  'Anderegg MA, Schietzel S, Bargagli M, Bally L, Faller N, Moor MB, et al. Empagliflozin in nondiabetic individuals with calcium and uric acid kidney stones: a randomized phase 2 trial. Nat Med. 2025;31(1):286-293. doi:10.1038/s41591-024-03330-x',
  'McCormick N, Yokose C, Lu N, Wexler DJ, Aviña-Zubieta JA, De Vera MA, et al. Comparative effectiveness of sodium-glucose cotransporter-2 inhibitors for recurrent nephrolithiasis among patients with pre-existing nephrolithiasis or gout: target trial emulation studies. BMJ. 2024;387:e080035. doi:10.1136/bmj-2024-080035',
  'Chrouser K, Fowler KE, Mann JD, Quinn M, Ameling J, Hendren S, et al. Urinary Retention Evaluation and Catheterization Algorithm for Adult Inpatients. JAMA Netw Open. 2024;7(7):e2422281. doi:10.1001/jamanetworkopen.2024.22281',
  'Shah M, Blest F, Blackmur J, Laird A, Dawson S, Aning J. Malignant upper urinary tract obstruction in cancer patients: A systematic review. BJUI Compass. 2024;5(5):405-416. doi:10.1002/bco2.340',
  'Zambudio Munuera A, Rodriguez Parras P, Galan Llopis JA, Grases Freixedas F, Cano Garcia MDC, Arrabal-Martin M, et al. Cystinuria: Diagnosis, Medical and Surgical Management, and Emerging Therapies. A Narrative Review. Res Rep Urol. 2026;18:629402. doi:10.2147/RRU.S629402'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede tratarse en casa',
      tituloB: 'Se drena hoy',
      compensada: 'Dolor en un flanco, de inicio brusco, que va y viene y baja hacia la ingle. No encuentra postura. Náusea. Sin fiebre, con dolor que cede y creatinina normal.',
      descompensada: 'Fiebre o escalofríos con un cálculo. Riñón único. Obstrucción de los dos lados. No orina. Creatinina que sube o potasio alto.'
    },
    laboratorio: [
      { prueba: 'Examen de orina', utilidad: 'La sangre apoya el diagnóstico, pero falta en 10 a 30 %. Nitritos o bacterias: pensar en infección.' },
      { prueba: 'Creatinina y potasio', utilidad: 'La creatinina suele ser normal con un solo lado obstruido. Si sube: riñón único, dos lados o enfermedad previa.' },
      { prueba: 'Biometría y proteína C reactiva', utilidad: 'Una leucocitosis leve es común en el cólico. Una proteína C muy alta hace pensar en infección.' },
      { prueba: 'Urocultivo', utilidad: 'Si hay fiebre, nitritos o sospecha de infección. Repetirlo con la orina que sale al drenar.' },
      { prueba: 'Calcio y ácido úrico en sangre', utilidad: 'En toda persona con cálculos. Calcio alto: pedir PTH.' },
      { prueba: 'Análisis del cálculo', utilidad: 'Guardar y enviar el cálculo que se expulsa o se extrae. Define la prevención.' }
    ],
    no_invasivos: [
      { metodo: 'Ecografía renal y vesical', interpretacion: 'Muestra dilatación y vejiga llena. Ve mal el uréter.', cutoff: 'Sensibilidad de 45 % para el cálculo ureteral' },
      { metodo: 'Tomografía sin contraste, dosis baja', interpretacion: 'Confirma, mide y ubica el cálculo. Ve otras causas del dolor.', cutoff: 'Sensibilidad de 93 %, especificidad de 97 %' },
      { metodo: 'Ecografía de la vejiga', interpretacion: 'Mide la orina retenida al lado de la cama.', cutoff: '300 mL con síntomas, 500 mL sin ellos' }
    ],
    imagen: [
      { modalidad: 'Ecografía', hallazgos: 'Dilatación no siempre es obstrucción, y obstrucción no siempre dilata. Hasta 35 % de falsos negativos, sobre todo en el cólico agudo.' },
      { modalidad: 'Tomografía', hallazgos: 'Más de 1000 unidades Hounsfield: el cálculo se rompe mal con ondas de choque. Densidad baja: puede ser ácido úrico.' },
      { modalidad: 'Radiografía simple', hallazgos: 'Útil para seguir un cálculo ya conocido que se ve. No muestra el ácido úrico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El cálculo se clasifica por <strong>tamaño, lugar y composición</strong>. La obstrucción, por <strong>nivel</strong>: arriba de la vejiga (cálculo, tumor, fibrosis) o abajo (próstata, uretra, vejiga neurógena). Arriba se drena con catéter doble J o nefrostomía. Abajo, con sonda vesical.',
    escalas: [
      { nombre: '¿Qué imagen pido en el cólico? (calculadora disponible)', componentes: 'Edad · cálculos previos · dolor · alarma', formula: 'Consenso de urgencias, radiología y urología de 2019.', interpretacion: 'Ninguna, ecografía o tomografía de dosis baja.' },
      { nombre: '¿Pasará solo el cálculo? (calculadora disponible)', componentes: 'Tamaño · lugar · datos de alarma', formula: '5 mm o menos: probable. 10 mm o más: poco probable.', interpretacion: 'Drenar hoy, esperar o enviar a urología.' },
      { nombre: 'Retención de orina: ¿poner sonda? (calculadora disponible)', componentes: 'Volumen en la vejiga · síntomas', formula: '300 mL con síntomas, 500 mL sin ellos.', interpretacion: 'Sonda o repetir la medición.' },
      { nombre: 'Poliuria después de desobstruir (calculadora disponible)', componentes: 'Orina por hora · estado de volumen', formula: 'Más de 200 mL por hora durante 2 horas, o más de 3 L en 24 horas.', interpretacion: 'Cuánto líquido reponer.' },
      { nombre: 'Orina de 24 horas (calculadora disponible)', componentes: 'Volumen · calcio · sodio · citrato · oxalato · ácido úrico · pH', formula: 'Niveles de acción de la guía de Brasil.', interpretacion: 'Qué corregir para que no repita.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cólico renal', color: '#5b5a8a',
      definicion: 'Dolor por un cálculo que tapa el uréter. El dolor depende de qué tan rápido se tapa, no del tamaño del cálculo.',
      epidemiologia: 'Más común entre los 30 y los 50 años, y en hombres.',
      factores_riesgo: ['Cálculos previos o familiares', 'Tomar poca agua', 'Obesidad, diabetes o síndrome metabólico', 'Cirugía bariátrica o enfermedad intestinal', 'Hiperparatiroidismo', 'Más de 1000 mg al día de vitamina C'],
      clinica: 'Dolor brusco en el flanco, en oleadas de 20 a 60 minutos, que baja a la ingle o los genitales. No mejora con reposo. Vómito en la mitad.',
      criterios_dx: 'Dolor de menos de 12 horas, dolor al palpar la zona lumbar y sangre en orina. No tener sangre en orina no lo descarta.',
      laboratorio: 'Examen de orina, biometría, creatinina y electrolitos. Urocultivo si hay datos de infección.',
      dx_diferencial: 'Aneurisma de aorta roto, sobre todo en un primer cólico después de los 50 años. Embarazo ectópico, torsión de ovario o testículo, apendicitis, diverticulitis e infarto renal.',
      tx_medico: 'Quitar el dolor primero, sin esperar la imagen. Líquidos por vena solo si está deshidratado o vomita: no empujan el cálculo.',
      tx_farmacologico: 'AINE como primera opción: ketorolaco 30 mg por vena, o ketoprofeno 100 mg en infusión de 20 minutos. Si hay falla renal, úlcera grave o embarazo: evitarlo, y valorar un opioide. El metamizol es otra opción.',
      criterios_tips: 'No dar líquidos para «empujar» el cálculo. No confiar en la hioscina: su efecto es limitado. No llamar cólico a un primer dolor lumbar brusco en un hombre de 70 años sin ver la aorta.',
      criterios_trasplante: 'Urología si el dolor no cede, si hay alarma o si el cálculo no sale en 4 a 6 semanas.',
      algoritmo: ['Aliviar el dolor', '¿Fiebre, riñón único o creatinina alta?', 'Orina y creatinina', 'Imagen según la edad', 'Alta con plan o urología']
    },
    {
      nombre: '¿Ecografía o tomografía?', color: '#3d5a73',
      definicion: 'No todo cólico necesita tomografía. La edad, los cálculos previos y la alarma deciden.',
      epidemiologia: 'En un ensayo de urgencias, empezar con ecografía redujo la radiación sin empeorar los resultados.',
      criterios_dx: 'Cerca de 35 años, dolor típico y controlado: sin tomografía, aun en el primer cólico. Cerca de 55 años: tomografía si nunca tuvo cálculos. Cerca de 75 años: tomografía siempre.',
      imagen: 'Tomografía de dosis baja: ve casi todos los cálculos y otras causas del dolor. En la obesidad pierde precisión. Ecografía primero en el embarazo.',
      dx_diferencial: 'Sin dilatación en la ecografía y con dolor poco típico: buscar otro diagnóstico.',
      tx_medico: 'Imagen inmediata si hay fiebre, riñón único, duda diagnóstica o dolor que no cede.',
      criterios_tips: 'No esperar la imagen para aliviar el dolor. No repetir tomografías por cada cólico en un joven con cálculos conocidos.',
      seguimiento_ambulatorio: 'Confirmar con imagen que el cálculo salió. Que el dolor desaparezca no lo demuestra.',
      algoritmo: ['¿Alarma? Imagen ya', '¿Embarazo? Ecografía', '35 años y típico: ecografía o nada', '55 sin cálculos previos: tomografía', '75: tomografía']
    },
    {
      nombre: '¿Pasará solo?', color: '#3f6b52',
      figura: 'paso',
      definicion: 'Depende del tamaño y de qué tan abajo esté. Los de 5 mm o menos suelen salir; los de 10 mm o más, casi nunca.',
      epidemiologia: 'Sale solo hasta 80 % de los menores de 5 mm. De los mayores de 7 mm: 25 % en el uréter alto, 45 % en el medio y 70 % en el bajo.',
      criterios_dx: 'Se puede esperar si no hay infección, el dolor se controla, la creatinina es normal y tiene dos riñones. Plazo: de 4 a 6 semanas.',
      laboratorio: 'Creatinina y examen de orina en el control. Colar la orina y guardar el cálculo para analizarlo.',
      tx_medico: 'Beber según la sed. Volver de inmediato con fiebre, dolor que no cede o si deja de orinar.',
      tx_farmacologico: 'Tamsulosina 0.4 mg al día: puede ayudar en cálculos de 5 a 10 mm del uréter bajo. En un ensayo de más de 1000 personas no redujo las intervenciones. Avisar del mareo al ponerse de pie.',
      tx_intervencionista: 'Uréter bajo: ureteroscopia. Uréter alto: ureteroscopia u ondas de choque. Riñón, más de 2 cm: cirugía percutánea. Las ondas de choque no se usan en embarazo, con anticoagulante ni con infección sin tratar.',
      criterios_tips: 'No esperar meses a un cálculo que obstruye. No dar tamsulosina por un cálculo de 3 mm. No operar un cálculo renal pequeño que no molesta.',
      criterios_trasplante: 'Urología con más de 7 mm, con 5 a 7 mm en el uréter alto o medio, o sin paso en 4 a 6 semanas.',
      seguimiento_ambulatorio: 'Cálculo renal sin síntomas: imagen a los 6 meses y luego cada año. Si crece más de 3 mm, valorar tratarlo.',
      algoritmo: ['Tamaño y lugar', '¿Alarma?', '5 mm o menos: esperar', '5 a 10 mm bajo: tamsulosina opcional', '4 a 6 semanas: urología']
    },
    {
      nombre: 'Cálculo con infección', color: '#8c2e3a',
      definicion: 'Orina infectada detrás de un cálculo. El antibiótico no llega bien, y el paciente cae en choque aunque lo reciba. Es la urgencia del tema.',
      epidemiologia: 'Sin drenaje murió 19.2 %, contra 8.8 % con drenaje. Tardar 2 días o más aumentó la mortalidad.',
      factores_riesgo: ['Edad avanzada', 'Enfermedad renal crónica', 'Diabetes', 'Plaquetas o albúmina bajas'],
      clinica: 'Fiebre, escalofríos y dolor en el flanco. En el anciano, solo confusión o presión baja.',
      criterios_dx: 'Datos de infección más obstrucción en la imagen. No hace falta esperar el cultivo para drenar.',
      laboratorio: 'Hemocultivos, urocultivo, lactato, creatinina y plaquetas. Procalcitonina mayor de 0.5 ng/mL: más riesgo de choque. Cultivar también la orina del drenaje.',
      tx_medico: 'Reanimación y antibiótico de inmediato, y llamar a urología al mismo tiempo. El tratamiento de sepsis está en su propio tema.',
      tx_farmacologico: 'Antibiótico de amplio espectro por vena: piperacilina con tazobactam o un carbapenémico, según la resistencia local. Ajustar al cultivo. Paso a vía oral tras 48 horas sin fiebre y estable. En total, de 10 a 14 días.',
      tx_intervencionista: 'Doble J o nefrostomía, lo que se consiga antes: los resultados son similares. Meta: horas si está grave, y no más de 24 a 48 horas en cualquier caso.',
      criterios_uci: 'Choque, lactato alto o falla de otro órgano. Puede empeorar justo después del drenaje: vigilarlo.',
      criterios_tips: 'No esperar a ver si responde al antibiótico. No romper ni extraer el cálculo en ese momento: primero drenar, después curar la infección.',
      criterios_trasplante: 'Urología o radiología intervencionista ahora. Si no hay, trasladar ya.',
      algoritmo: ['Fiebre más obstrucción', 'Cultivos y antibiótico', 'Drenar en horas', 'Cultivar esa orina', 'Cálculo: después']
    },
    {
      nombre: 'Riñón obstruido y creatinina alta', color: '#8a6a2e',
      figura: 'niveles',
      definicion: 'La presión de la orina retenida frena el filtrado. Para que suba la creatinina deben fallar los dos lados, o el único riñón que sirve.',
      epidemiologia: 'Es de 5 a 10 % de la lesión renal aguda, y hasta 22 % en algunas series de ancianos.',
      factores_riesgo: ['Próstata grande o cáncer de próstata', 'Cáncer de cérvix, vejiga o recto', 'Vejiga neurógena', 'Fibrosis retroperitoneal', 'Riñón único con un cálculo'],
      clinica: 'Dolor, orina escasa o ausente, o goteo por rebosamiento. Si es lenta, puede no doler. Orinar no la descarta: puede ser parcial.',
      criterios_dx: 'Creatinina que sube más dilatación en la ecografía, sin otra causa mejor. La dilatación sola no basta: también la dan la hidratación excesiva o una pelvis renal amplia.',
      laboratorio: 'Creatinina, potasio, bicarbonato y sodio. El potasio alto es lo que mata primero.',
      imagen: 'Ecografía de riñones y vejiga en toda lesión renal aguda sin causa clara. Si dilata y no se ve por qué: tomografía sin contraste.',
      tx_medico: 'Poner sonda vesical si hay globo. Tratar el potasio mientras se consigue el drenaje, sin retrasarlo. Suspender AINE, IECA y otros tóxicos.',
      tx_farmacologico: 'Potasio mayor de 6 o cambios en el electrocardiograma: gluconato de calcio, insulina con glucosa y salbutamol. Ver el tema Lesión renal aguda.',
      tx_intervencionista: 'Arriba de la vejiga: doble J, y si no se puede, nefrostomía. Abajo: sonda vesical, y si no pasa, suprapúbica. Inmediato con infección, riñón único, dos lados, potasio alto o creatinina muy alta.',
      criterios_uci: 'Potasio alto con cambios en el electrocardiograma, edema pulmonar o choque.',
      criterios_tips: 'No dializar sin buscar una obstrucción. No dar líquidos sin fin a un anciano que no orina: primero ver la vejiga.',
      criterios_trasplante: 'Urología el mismo día.',
      pronostico: 'Cuenta el tiempo. Tras 6 semanas de obstrucción completa se considera que el daño es permanente.',
      algoritmo: ['Ecografía de riñón y vejiga', '¿Globo? Sonda', 'Potasio y electrocardiograma', 'Drenar arriba o abajo', 'Vigilar la poliuria']
    },
    {
      nombre: 'Obstrucción sin dilatación', color: '#6a3f73',
      definicion: 'El riñón está obstruido, pero la ecografía no muestra dilatación. Es cerca de 5 % de las obstrucciones.',
      factores_riesgo: ['Cáncer de pelvis o abdomen', 'Fibrosis retroperitoneal', 'Obstrucción de pocas horas', 'Deshidratación u orina muy escasa'],
      clinica: 'Deja de orinar de forma brusca. Creatinina muy alta con pocos síntomas de uremia.',
      criterios_dx: 'Sospecharla en una falla renal sin causa, con anuria y antecedente de cáncer. La pielografía la confirma: es la prueba de referencia.',
      laboratorio: 'Creatinina promedio de 10.5 mg/dL al ingreso en los casos publicados. La orina no orienta.',
      imagen: 'Ecografía y tomografía pueden salir normales. En la tomografía, buscar tejido que rodea la aorta y los uréteres.',
      tx_medico: 'Si la sospecha es alta, pedir pielografía y drenaje en el mismo acto.',
      tx_farmacologico: 'Ningún fármaco sustituye al drenaje. La fibrosis retroperitoneal se trata además con inmunomoduladores.',
      tx_intervencionista: 'Nefrostomía o doble J. Que orine y baje la creatinina confirma el diagnóstico.',
      criterios_tips: 'No cerrar el caso con una ecografía normal si no orina y tiene cáncer pélvico.',
      pronostico: 'La función suele recuperarse tras drenar. La evidencia son casos y series pequeñas.',
      algoritmo: ['Anuria sin causa', '¿Cáncer o fibrosis?', 'Ecografía normal: no basta', 'Pielografía', 'Drenar']
    },
    {
      nombre: 'Retención aguda de orina', color: '#2f6f73',
      definicion: 'La vejiga está llena y no puede vaciarse. Es la obstrucción más fácil de resolver y la que más se olvida buscar.',
      factores_riesgo: ['Próstata grande', 'Anticolinérgicos, opioides y anestesia', 'Cirugía reciente', 'Estreñimiento con impactación', 'Lesión de médula o cauda equina', 'Coágulos en la vejiga'],
      clinica: 'Dolor bajo el ombligo, urgencia y masa palpable. En el anciano, solo agitación. Preguntar por debilidad de piernas y anestesia en silla de montar.',
      criterios_dx: 'Volumen en la vejiga por ecografía: 300 mL o más con síntomas, o 500 mL o más sin ellos.',
      laboratorio: 'Creatinina, potasio y examen de orina.',
      tx_medico: 'Vaciar la vejiga completa y de una vez. Vaciarla poco a poco no evita el sangrado. Quitar el fármaco causante y tratar el estreñimiento.',
      tx_farmacologico: 'Si la causa es la próstata: un bloqueador alfa, como tamsulosina. Antibiótico solo si hay infección, no por poner la sonda.',
      tx_intervencionista: 'Sonda de entrada por salida si el volumen es bajo y será breve. Sonda fija si hay obstrucción prostática, falla renal o hay que medir la orina. Si no pasa: suprapúbica.',
      criterios_tips: 'No pinzar la sonda por tramos. No poner sonda con menos de 400 mL si no hay síntomas. No olvidar la médula espinal.',
      criterios_trasplante: 'Urología si no pasa la sonda, hay coágulos o falla al retirarla. Resonancia urgente si hay datos de cauda equina.',
      seguimiento_ambulatorio: 'Anotar el volumen que salió. Más de 1500 mL avisa de poliuria.',
      algoritmo: ['Ecografía de vejiga', 'Sonda y vaciar completo', 'Anotar el volumen', 'Quitar la causa', 'Vigilar la orina por hora']
    },
    {
      nombre: 'Poliuria después de desobstruir', color: '#4b6a7d',
      definicion: 'Al drenar, el riñón elimina el agua y la sal que retuvo. Casi siempre es normal y se frena sola. A veces sigue de más y deshidrata.',
      epidemiologia: 'Hasta en la mitad de las obstrucciones de los dos lados, y en 2 % de las de un lado.',
      factores_riesgo: ['Obstrucción de los dos lados o de la vejiga', 'Obstrucción crónica', 'Más de 1500 mL en la vejiga', 'Creatinina muy alta', 'Edema previo'],
      criterios_dx: 'Más de 200 mL por hora durante 2 horas seguidas, o más de 3 L en 24 horas.',
      laboratorio: 'Sodio, potasio y magnesio seriados. El potasio bajo aparece en cerca de 30 %.',
      tx_medico: 'Medir la orina cada hora, la presión de pie y el peso diario. Si está estable y puede beber, que beba según la sed.',
      tx_farmacologico: 'Si necesita líquidos por vena: reponer la mitad de lo que orinó la hora previa, con cristaloide. Solo si está deshidratado se repone más. Potasio por vía oral si baja; por vena si es menor de 2.5.',
      criterios_uci: 'Presión baja, sodio alto o potasio menor de 2.5.',
      criterios_tips: 'No reponer toda la orina, mililitro por mililitro: se perpetúa la poliuria. No dar de alta en plena poliuria.',
      pronostico: 'Rara vez pasa de 48 horas. El sangrado al vaciar la vejiga ocurre en 10 % y casi siempre cede solo.',
      algoritmo: ['Orina cada hora', '¿Más de 200 mL en 2 horas?', '¿Puede beber?', 'Reponer la mitad', 'Sodio y potasio']
    },
    {
      nombre: 'Obstrucción por cáncer', color: '#7a3b52',
      definicion: 'Un tumor de la pelvis o los ganglios aprieta los uréteres. Drenar es posible casi siempre. Si conviene, depende del paciente.',
      epidemiologia: 'La supervivencia media tras drenar fue de cerca de 12 meses en 82 estudios. Varía mucho: es mejor en próstata y cérvix.',
      factores_riesgo: ['Cáncer de cérvix, próstata, vejiga o recto', 'Ganglios retroperitoneales', 'Radioterapia previa'],
      criterios_dx: 'Dilatación o creatinina que sube en una persona con cáncer. Puede ser el primer dato del tumor.',
      laboratorio: 'Creatinina, potasio, calcio y biometría. Urocultivo si hay fiebre.',
      dx_diferencial: 'Toxicidad por quimioterapia, deshidratación, calcio alto y fibrosis por radiación.',
      tx_medico: 'Hablar primero con el paciente y oncología. Pregunta clave: ¿drenar abre la puerta a un tratamiento, quita dolor o cumple lo que él quiere?',
      tx_intervencionista: 'El doble J falla hasta en 42 % cuando la compresión es por fuera. La nefrostomía es más segura de colocar, pero deja una bolsa externa.',
      criterios_tips: 'No poner una nefrostomía sin haber hablado de lo que espera el paciente. No negarla solo porque tiene cáncer.',
      criterios_trasplante: 'Urología, oncología y cuidados paliativos en la misma decisión.',
      algoritmo: ['Metas del paciente', '¿Hay tratamiento del tumor?', 'Doble J o nefrostomía', 'O cuidados paliativos', 'Revisar en días']
    },
    {
      nombre: 'Por qué forma cálculos', color: '#4b5a8a',
      definicion: 'El estudio metabólico busca la causa que se puede corregir. A todos: lo básico. A quien tiene alto riesgo: orina de 24 horas.',
      factores_riesgo: ['Dos o más cálculos', 'Primer cálculo a edad temprana', 'Familia con cálculos', 'Riñón único o enfermedad renal', 'Cirugía bariátrica o enfermedad intestinal', 'Cálculo de ácido úrico, cistina, estruvita o brushita'],
      criterios_dx: 'Nivel de acción en 24 horas: volumen menor de 1 L, calcio mayor de 250 mg en mujeres o 300 en hombres, citrato menor de 320 mg, y oxalato mayor de 40 mg en mujeres o 45 en hombres.',
      laboratorio: 'Básico: calcio, creatinina, potasio, bicarbonato, ácido úrico y análisis del cálculo. Alto riesgo: dos orinas de 24 horas, de 3 a 8 semanas después del cálculo, con su dieta habitual y sin infección.',
      complementarios: 'Densitometría si hay calcio alto en la orina: los cálculos se asocian con menos hueso y más fracturas.',
      dx_diferencial: 'Calcio alto: hiperparatiroidismo. Bicarbonato y potasio bajos: acidosis tubular distal. Oxalato mayor de 90 mg: hiperoxaluria primaria.',
      tx_medico: 'Corregir primero lo que muestra la orina: agua, sal y citrato. La creatinina en la orina dice si la recolección fue completa.',
      tx_farmacologico: 'Revisar los que forman cálculos: topiramato y acetazolamida bajan el citrato, y la vitamina C sube el oxalato.',
      criterios_tips: 'No pedir orina de 24 horas durante el cólico ni con un doble J puesto. No tirar el cálculo.',
      seguimiento_ambulatorio: 'Repetir la orina de 24 horas de 3 a 6 meses después de iniciar el tratamiento, y luego cada año.',
      algoritmo: ['Analizar el cálculo', 'Calcio y bicarbonato', '¿Alto riesgo?', 'Orina de 24 horas', 'Corregir y repetir']
    },
    {
      nombre: 'Cálculos de calcio', color: '#7a4a2e',
      definicion: 'Los más comunes, casi siempre de oxalato de calcio. La mitad de la prevención es agua, y la otra mitad, menos sal.',
      factores_riesgo: ['Poca orina', 'Mucha sal', 'Mucha proteína animal', 'Poco calcio en la dieta', 'Citrato bajo', 'Mala absorción de grasa'],
      criterios_dx: 'Análisis del cálculo. Si no se tiene: cálculo denso, visible en la radiografía. Medir calcio en sangre a todos.',
      laboratorio: 'Orina de 24 horas si repite. El sodio dice cuánta sal come: arriba de 150 mEq al día es demasiado.',
      tx_medico: 'Agua para orinar de 2 a 2.5 L al día. Sal menos de 6 g. Calcio de 1000 a 1200 mg al día, con las comidas. Proteína de 0.8 a 1 g/kg. Más frutas, verduras y cítricos.',
      tx_farmacologico: 'Citrato de potasio, de 20 a 60 mEq al día, si el citrato es bajo o repite. Tiazida solo en casos elegidos: en NOSTONE, la hidroclorotiazida no superó al placebo y dio más diabetes, gota y potasio bajo.',
      complementarios: 'En diabetes, los inhibidores de SGLT2 se asociaron con un tercio menos de recurrencias que los análogos de GLP-1. Aún no se indican solo por los cálculos.',
      criterios_tips: 'No quitar el calcio de la dieta: sube el oxalato. Evitar suplementos de calcio fuera de las comidas. Cuidado con el citrato de potasio en la enfermedad renal: sube el potasio.',
      criterios_trasplante: 'Cirugía si hay hiperparatiroidismo. Nefrología si repite con tratamiento.',
      algoritmo: ['Agua', 'Menos sal', 'Calcio normal con la comida', 'Citrato', 'Tiazida: solo elegidos']
    },
    {
      nombre: 'Cálculos de ácido úrico', color: '#8c5a2e',
      figura: 'ph',
      definicion: 'Se forman en la orina ácida. Son cerca de 10 % de los cálculos, y los únicos comunes que se pueden disolver con pastillas.',
      factores_riesgo: ['Diabetes tipo 2 y obesidad', 'Gota', 'Diarrea crónica o ileostomía', 'Mucha proteína animal', 'Quimioterapia'],
      criterios_dx: 'pH de la orina menor de 5.5 y cálculo que no se ve en la radiografía, con densidad baja en la tomografía.',
      laboratorio: 'pH de la orina, ácido úrico en sangre y en orina de 24 horas, y glucosa.',
      tx_medico: 'Agua, menos proteína animal y bajar de peso. El problema principal es el pH, no el ácido úrico.',
      tx_farmacologico: 'Citrato de potasio para mantener el pH arriba de 6.5. Para disolver un cálculo ya formado, de 7.0 a 7.2, con tiras en casa. Alopurinol de 100 a 300 mg al día si el ácido úrico es alto en sangre u orina.',
      criterios_tips: 'No pasar mucho de 7: se forman cálculos de fosfato. No intentar disolverlo si obstruye o hay infección: primero se drena. No dar solo alopurinol sin corregir el pH.',
      seguimiento_ambulatorio: 'Ecografía para ver si se reduce. Potasio en sangre con el citrato si hay enfermedad renal.',
      complementarios: 'La empagliflozina bajó la saturación de ácido úrico 30 % en personas sin diabetes, en 2 semanas. No se ha probado que evite cálculos.',
      algoritmo: ['pH menor de 5.5', 'No se ve en la radiografía', 'Citrato', 'Tiras de pH', 'Alopurinol si es alto']
    },
    {
      nombre: 'Estruvita, cistina y fosfato', color: '#5a6b2e',
      definicion: 'Menos comunes, repiten mucho y dañan el riñón. Reconocerlos cambia el tratamiento.',
      epidemiologia: 'Estruvita: 2 a 15 %. Cistina: 1 a 2 % en adultos.',
      factores_riesgo: ['Estruvita: sonda, vejiga neurógena o Proteus en el cultivo', 'Cistina: inicio en la infancia y familia con cálculos', 'Fosfato: hiperparatiroidismo o acidosis tubular distal'],
      criterios_dx: 'Estruvita: cálculo coraliforme con pH alto y bacteria que degrada urea. Cistina: cristales hexagonales. Fosfato: pH alto sin infección.',
      laboratorio: 'Análisis del cálculo en todos. Urocultivo. Cistina en orina de 24 horas. Calcio, PTH y bicarbonato si es de fosfato.',
      tx_medico: 'Cistina: orinar más de 3 L al día y menos sal. Fosfato: tratar la causa.',
      tx_farmacologico: 'Estruvita: antibiótico según el cultivo, junto con la cirugía. Cistina: citrato de potasio; las metas de pH van de más de 6.5 a 7.5 u 8, según la guía. Si no basta, tiopronina, con vigilancia de proteína en orina.',
      tx_intervencionista: 'Estruvita: hay que sacar todo el cálculo. Los restos se infectan y crecen.',
      criterios_tips: 'No tratar la estruvita solo con antibiótico. No subir el pH si el cálculo es de estruvita o de fosfato.',
      criterios_trasplante: 'Urología si es coraliforme. Nefrología y genética si es cistina.',
      pronostico: 'Cistina: a pesar del tratamiento, cerca de 39 % tuvo otro cálculo en un año en centros especializados.',
      algoritmo: ['Analizar el cálculo', 'pH y cultivo', 'Coraliforme: sacarlo completo', 'Cistina: agua y citrato', 'Fosfato: PTH y bicarbonato']
    },
    {
      nombre: 'Embarazo, trasplante y riñón único', color: '#6b4a8c',
      definicion: 'En estas personas, el cuadro engaña y el margen para esperar es menor.',
      factores_riesgo: ['Embarazo', 'Riñón trasplantado', 'Riñón único', 'Derivación urinaria'],
      clinica: 'El trasplantado casi nunca tiene cólico: orina menos, sube la creatinina o tiene fiebre. En el riñón único, un cálculo puede dejarlo sin orinar.',
      criterios_dx: 'Embarazo: ecografía. La dilatación puede ser normal. Si no aclara: resonancia. Tomografía de dosis baja solo si cambia la conducta.',
      laboratorio: 'Creatinina y urocultivo siempre.',
      tx_medico: 'Embarazo: esperar es lo primero si no hay fiebre y el dolor se controla.',
      tx_farmacologico: 'Embarazo: evitar AINE. Paracetamol, y un opioide por poco tiempo si no basta. Trasplante: evitar AINE por el riesgo de daño renal.',
      tx_intervencionista: 'Embarazo: doble J, nefrostomía o ureteroscopia. Nunca ondas de choque. Trasplante: nefrostomía de preferencia.',
      criterios_tips: 'No dar por normal toda dilatación en el embarazo si hay fiebre. No esperar al lunes con un riñón único obstruido.',
      criterios_trasplante: 'Urología hoy en los tres casos. Obstetricia o el equipo de trasplante también.',
      algoritmo: ['Ecografía', 'Creatinina y cultivo', 'Sin AINE', '¿Fiebre o sube la creatinina?', 'Drenar']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Dos momentos de riesgo: las primeras horas con fiebre, antes del drenaje, y las primeras 48 horas después, por la poliuria.',
    parametros: [
      'Temperatura, presión y frecuencia respiratoria',
      'Orina por hora, y por cada catéter por separado',
      'Creatinina, sodio, potasio y magnesio',
      'Dolor y respuesta al analgésico',
      'Cultivo de la orina del drenaje',
      'Fecha para retirar o cambiar el doble J'
    ],
    criterios_uci_general: 'Choque o lactato alto con un cálculo. Potasio alto con cambios en el electrocardiograma. Poliuria con presión baja o sodio alto.',
    criterios_tips_general: 'No tratar la fiebre con un cálculo solo con antibiótico. No reponer toda la poliuria. No pinzar la sonda. No quitar el calcio de la dieta.',
    criterios_trasplante_general: 'Hoy: fiebre, riñón único, dos lados, trasplante, embarazo o creatinina que sube. En semanas: cálculo que no sale o mayor de 7 mm.',
    prevencion: '<strong>Agua:</strong> orinar de 2 a 2.5 L al día. <strong>Sal:</strong> menos de 6 g. <strong>Calcio:</strong> normal y con la comida. <strong>Cálculo:</strong> analizarlo siempre. <strong>Doble J:</strong> anotar la fecha de retiro. Un catéter olvidado se incrusta e infecta.'
  }
};

export const compCites = {
  'Cólico renal': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [1, 2], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 4], criterios_tips: [1], criterios_trasplante: [2] },
  '¿Ecografía o tomografía?': { definicion: [3], epidemiologia: [3], criterios_dx: [3], imagen: [1, 2, 3], dx_diferencial: [3], tx_medico: [1, 3], criterios_tips: [1, 3], seguimiento_ambulatorio: [1] },
  '¿Pasará solo?': { definicion: [2], epidemiologia: [1], criterios_dx: [2, 4], laboratorio: [2], tx_farmacologico: [1, 2, 4], tx_intervencionista: [2], criterios_tips: [2], criterios_trasplante: [2, 4], seguimiento_ambulatorio: [2] },
  'Cálculo con infección': { definicion: [6], epidemiologia: [6], factores_riesgo: [6], criterios_dx: [2, 6], laboratorio: [2, 6], tx_medico: [2, 4], tx_farmacologico: [2], tx_intervencionista: [2, 6], criterios_uci: [6], criterios_tips: [2, 6] },
  'Riñón obstruido y creatinina alta': { definicion: [4, 5], epidemiologia: [4], factores_riesgo: [4, 5], clinica: [4], criterios_dx: [4], laboratorio: [4], imagen: [4], tx_medico: [4, 5], tx_farmacologico: [4], tx_intervencionista: [4], pronostico: [4] },
  'Obstrucción sin dilatación': { definicion: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], imagen: [7], tx_medico: [7], tx_farmacologico: [5, 7], tx_intervencionista: [7], criterios_tips: [7], pronostico: [7] },
  'Retención aguda de orina': { factores_riesgo: [5, 11], clinica: [4], criterios_dx: [11], laboratorio: [4], tx_medico: [4, 5], tx_farmacologico: [5], tx_intervencionista: [4, 11], criterios_tips: [5, 11], seguimiento_ambulatorio: [5] },
  'Poliuria después de desobstruir': { definicion: [5], epidemiologia: [5], factores_riesgo: [5], criterios_dx: [4, 5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [4, 5], criterios_uci: [5], criterios_tips: [5], pronostico: [5] },
  'Obstrucción por cáncer': { epidemiologia: [12], factores_riesgo: [4, 7], criterios_dx: [4, 12], laboratorio: [4], tx_intervencionista: [4] },
  'Por qué forma cálculos': { definicion: [1, 2], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1, 2], complementarios: [1], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1], seguimiento_ambulatorio: [1] },
  'Cálculos de calcio': { definicion: [1, 8], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 8], complementarios: [10], criterios_tips: [1], criterios_trasplante: [2] },
  'Cálculos de ácido úrico': { definicion: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [1, 2], seguimiento_ambulatorio: [1, 2], complementarios: [9] },
  'Estruvita, cistina y fosfato': { epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2, 13], laboratorio: [2], tx_medico: [1, 2, 13], tx_farmacologico: [1, 2, 13], tx_intervencionista: [2], criterios_tips: [1, 2], pronostico: [13] },
  'Embarazo, trasplante y riñón único': { clinica: [2], criterios_dx: [1, 2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [1], tx_intervencionista: [2] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Tiene un cálculo y fiebre, pero ya le pusimos antibiótico»', p: 'Riñón infectado y obstruido', desc: 'Falta lo principal: drenar hoy.' },
  { s: '«Le ponemos dos litros para que lo arroje»', p: 'Mito de los líquidos', desc: 'No ayudan al paso. Solo si está deshidratado.' },
  { s: '«Primer cólico, tiene 72 años»', p: 'Aneurisma hasta ver la aorta', desc: 'Ecografía o tomografía ahora.' },
  { s: '«No orina y la creatinina es de 9»', p: 'Posible obstrucción', desc: 'Ecografía de vejiga y riñones antes de pensar en diálisis.' },
  { s: '«Le quité los lácteos por los cálculos»', p: 'Consejo al revés', desc: 'Menos calcio en la dieta sube el oxalato.' },
  { s: '«Me pusieron un catéter hace un año y nadie me lo quitó»', p: 'Doble J olvidado', desc: 'Urología pronto. No jalarlo.' }
];

export const escalaRefs = {
  '¿Qué imagen pido en el cólico? (calculadora disponible)': [3],
  '¿Pasará solo el cálculo? (calculadora disponible)': [1, 2, 4],
  'Retención de orina: ¿poner sonda? (calculadora disponible)': [11],
  'Poliuria después de desobstruir (calculadora disponible)': [4, 5],
  'Orina de 24 horas (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Qué imagen pido en el cólico? (calculadora disponible)': 'ltImagen',
  '¿Pasará solo el cálculo? (calculadora disponible)': 'ltPaso',
  'Retención de orina: ¿poner sonda? (calculadora disponible)': 'ltSonda',
  'Poliuria después de desobstruir (calculadora disponible)': 'ltPoliuria',
  'Orina de 24 horas (calculadora disponible)': 'ltOrina'
};
export const compGroups = [
  { title: 'Cólico y cálculo agudo', items: ['Cólico renal', '¿Ecografía o tomografía?', '¿Pasará solo?', 'Cálculo con infección'] },
  { title: 'Obstrucción', items: ['Riñón obstruido y creatinina alta', 'Obstrucción sin dilatación', 'Retención aguda de orina', 'Poliuria después de desobstruir', 'Obstrucción por cáncer'] },
  { title: 'Que no vuelva', items: ['Por qué forma cálculos', 'Cálculos de calcio', 'Cálculos de ácido úrico', 'Estruvita, cistina y fosfato'] },
  { title: 'Casos especiales', items: ['Embarazo, trasplante y riñón único'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Si solo hay tiempo para tres: cálculo con infección, riñón obstruido y cólico renal.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otras medidas',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Primero, saber si hay que drenar hoy. Después, el tamaño y el lugar del cálculo. Al final, por qué se formó.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: 'Dolor de flanco o no orina', color: '#5b5a8a', target: 'definicion' },
  branches: [
    { title: 'Drenar hoy', sub: 'Fiebre, riñón único', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Arriba', sub: 'Doble J o nefrostomía', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Abajo', sub: 'Sonda vesical', color: '#2f6f73', target: 'complicaciones' }
    ] },
    { title: 'Puede esperar', sub: 'Sin alarma', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: '5 mm o menos', sub: 'Suele salir solo', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Más de 7 mm', sub: 'Urología', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Que no vuelva', sub: 'Analizar el cálculo', color: '#7a4a2e', target: 'diagnostico', leaves: [
      { title: 'Calcio', sub: 'Agua y menos sal', color: '#7a4a2e', target: 'complicaciones' },
      { title: 'Ácido úrico', sub: 'Subir el pH', color: '#8c5a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 4], laboratorio: [1, 2], no_invasivos: [1, 4, 11], imagen: [1, 2, 4] };
export const clasificacionCite = [2, 4];
export const seguimientoCite = [2, 4, 5];
export const figurasDefinicion = ['niveles'];
export const figurasClasificacion = ['recuperacion'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#6a3f73';
export const figuras = {
  'niveles': {
    titulo: 'Dónde se tapa y con qué se drena',
    fuente: 'Pérez-Aizpurua 2024 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="lt-n-t lt-n-d">
      <title id="lt-n-t">Dónde se tapa y con qué se drena</title>
      <desc id="lt-n-d">Riñones, uréteres, vejiga y uretra. Arriba de la vejiga tapan un cálculo, un tumor o la fibrosis, y se drena con doble J o nefrostomía. Abajo tapan la próstata, la uretra o una vejiga que no se contrae, y se drena con sonda.</desc>
      <path d="M62 34 C30 34 18 66 24 96 C30 128 60 134 74 114 C82 102 70 92 70 80 C70 66 88 60 84 46 C80 36 72 34 62 34 Z" fill="${ROJO}" opacity=".55" stroke="${ROJO}" stroke-width="2"/>
      <path d="M178 34 C210 34 222 66 216 96 C210 128 180 134 166 114 C158 102 170 92 170 80 C170 66 152 60 156 46 C160 36 168 34 178 34 Z" fill="${ROJO}" opacity=".55" stroke="${ROJO}" stroke-width="2"/>
      <path d="M56 80 C78 74 86 92 88 112 C92 158 100 196 108 222" fill="none" stroke="${AMBAR}" stroke-width="7" stroke-linecap="round"/>
      <path d="M184 80 C162 74 154 92 152 112 C148 158 140 196 132 222" fill="none" stroke="${AMBAR}" stroke-width="7" stroke-linecap="round"/>
      <path d="M82 226 C82 206 158 206 158 226 C158 256 138 276 120 276 C102 276 82 256 82 226 Z" fill="${AMBAR}" opacity=".45" stroke="${AMBAR}" stroke-width="2"/>
      <path d="M120 276 L120 318" stroke="${AMBAR}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="104" cy="290" rx="12" ry="9" fill="${MORADO}" opacity=".7"/><ellipse cx="136" cy="290" rx="12" ry="9" fill="${MORADO}" opacity=".7"/>
      <circle cx="149" cy="150" r="8" fill="${AZUL}"/>
      <line x1="10" y1="198" x2="470" y2="198" stroke="var(--line)" stroke-width="2" stroke-dasharray="6 5"/>
      <line x1="160" y1="150" x2="246" y2="112" stroke="var(--ink-dim)" stroke-width="1.5"/>
      <line x1="150" y1="290" x2="246" y2="262" stroke="var(--ink-dim)" stroke-width="1.5"/>
      <text x="252" y="50" font-size="16" font-weight="700" fill="var(--ink)">Arriba de la vejiga</text>
      <text x="252" y="76" font-size="14" fill="var(--ink-dim)">Cálculo, tumor, fibrosis</text>
      <text x="252" y="116" font-size="14" fill="var(--ink-dim)">Se drena con</text>
      <text x="252" y="137" font-size="15" font-weight="700" fill="${ROJO}">doble J o nefrostomía</text>
      <text x="252" y="228" font-size="16" font-weight="700" fill="var(--ink)">Abajo</text>
      <text x="252" y="252" font-size="14" fill="var(--ink-dim)">Próstata, uretra, nervios</text>
      <text x="252" y="286" font-size="14" fill="var(--ink-dim)">Se drena con</text>
      <text x="252" y="307" font-size="15" font-weight="700" fill="${ROJO}">sonda vesical</text>
    </svg>`
  },
  'paso': {
    titulo: 'Cuántos cálculos salen solos',
    fuente: 'Guía de Brasil 2025 (dibujo propio). Uréter alto, medio y bajo.',
    html: `<svg viewBox="0 0 480 206" role="img" aria-labelledby="lt-p-t lt-p-d">
      <title id="lt-p-t">Cuántos cálculos salen solos</title>
      <desc id="lt-p-d">Menores de 5 mm: hasta 80 por ciento. Mayores de 7 mm: 25 por ciento en el uréter alto, 45 en el medio y 70 en el bajo.</desc>
      ${[['Menor de 5 mm', 80, VERDE, 'Hasta 80 %'], ['Mayor de 7, bajo', 70, AMBAR, '70 %'], ['Mayor de 7, medio', 45, AMBAR, '45 %'], ['Mayor de 7, alto', 25, ROJO, '25 %']].map(([n, p, c, t], i) => `
      <text x="8" y="${34 + i * 48}" font-size="14.5" font-weight="700" fill="var(--ink)">${n}</text>
      <rect x="150" y="${16 + i * 48}" width="230" height="26" rx="5" fill="var(--line)" opacity=".5"/>
      <rect x="150" y="${16 + i * 48}" width="${p * 2.3}" height="26" rx="5" fill="${c}"/>
      <text x="390" y="${34 + i * 48}" font-size="14.5" fill="var(--ink)">${t}</text>`).join('')}
    </svg>`
  },
  'recuperacion': {
    titulo: 'Cuánto se recupera el riñón al desobstruir',
    fuente: 'Pérez-Aizpurua 2024 (dibujo propio). Datos de perros, con obstrucción completa de un lado.',
    html: `<svg viewBox="0 0 480 220" role="img" aria-labelledby="lt-r-t lt-r-d">
      <title id="lt-r-t">Cuánto se recupera el riñón al desobstruir</title>
      <desc id="lt-r-d">En perros: una semana de obstrucción, recuperación de 100 por ciento. Dos semanas, 70 por ciento. Cuatro semanas, 30 por ciento. Seis semanas, nada.</desc>
      <line x1="30" y1="170" x2="460" y2="170" stroke="var(--ink-dim)" stroke-width="1.5"/>
      ${[['1 semana', 100, VERDE], ['2 semanas', 70, AMBAR], ['4 semanas', 30, ROJO], ['6 semanas', 0, ROJO]].map(([n, p, c], i) => `
      <rect x="${48 + i * 108}" y="${170 - Math.max(p * 1.35, 2)}" width="62" height="${Math.max(p * 1.35, 2)}" rx="${p ? 4 : 0}" fill="${c}"/>
      <text x="${79 + i * 108}" y="${160 - p * 1.35}" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${p} %</text>
      <text x="${79 + i * 108}" y="192" font-size="14" fill="var(--ink-dim)" text-anchor="middle">${n}</text>`).join('')}
      <text x="240" y="214" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Tiempo de obstrucción</text>
    </svg>`
  },
  'ph': {
    titulo: 'El pH de la orina dice qué cálculo se forma',
    fuente: 'Guías de Arabia Saudita 2024 y Brasil 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 196" role="img" aria-labelledby="lt-h-t lt-h-d">
      <title id="lt-h-t">El pH de la orina dice qué cálculo se forma</title>
      <desc id="lt-h-d">Menor de 5.5: ácido úrico. De 6.5 a 7.2: zona buscada para prevenir o disolver el ácido úrico. Mayor de 7.2: fosfato de calcio y estruvita.</desc>
      <rect x="20" y="66" width="110" height="38" fill="${AMBAR}"/>
      <rect x="130" y="66" width="110" height="38" fill="var(--line)"/>
      <rect x="240" y="66" width="77" height="38" fill="${VERDE}"/>
      <rect x="317" y="66" width="143" height="38" fill="${AZUL}"/>
      <text x="75" y="28" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Ácido úrico</text>
      <text x="75" y="48" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Orina ácida</text>
      <text x="388" y="28" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Fosfato y estruvita</text>
      <text x="388" y="48" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Orina alcalina</text>
      <text x="130" y="126" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">5.5</text>
      <text x="240" y="126" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">6.5</text>
      <text x="317" y="126" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">7.2</text>
      <rect x="20" y="148" width="14" height="14" rx="3" fill="${VERDE}"/>
      <text x="42" y="160" font-size="14" fill="var(--ink)">Meta con citrato si el cálculo es de ácido úrico</text>
      <text x="42" y="182" font-size="13.5" fill="var(--ink-dim)">Prevenir: más de 6.5. Disolver: de 7.0 a 7.2.</text>
    </svg>`
  }
};
