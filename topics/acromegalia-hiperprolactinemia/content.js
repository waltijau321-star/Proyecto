// topics/acromegalia-hiperprolactinemia/content.js - Prolactina alta, prolactinoma y acromegalia en el adulto.
// Fuentes (los números son los de bibliografia[]), todas leídas:
//   [1] Endocrine Society 2011, hiperprolactinemia (cortes comprobados en la página 275 renderizada).   [2] Auriemma 2023, prolactinoma.
//   [3] Guía italiana 2023 de prolactinomas (no trata el embarazo).   [4] Lee 2024, terapia a la medida.
//   [5] Jiang 2024, prolactina por antipsicóticos.   [6] Postura británica 2019 sobre ecocardiograma y cabergolina.
//   [7] Endocrine Society 2014, acromegalia (cortes comprobados en la página 3937 renderizada).   [8] 14.º consenso, 2024: criterios de diagnóstico y remisión.
//   [9] 13.º consenso, 2020: tratamiento.   [10] Castinetti 2026, tratamiento.   [11] Yogi-Morren 2026, diagnóstico.   [12] 16.º consenso, 2026: complicaciones.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - ACROMEGALIA: cuadro típico e IGF-1 mayor de 1.3 veces el límite para la edad la confirman, de [8]. La curva de glucosa se reserva para la duda.
//   - CURVA: mínimo de GH de 0.4 µg/L, o 0.2 con IMC de 25 o más, de [8]. En 2014 [7] era 1. Depende del ensayo del laboratorio.
//   - COLONOSCOPIA al diagnóstico, y se dice que las guías no coinciden.
//   - PROLACTINOMA: cabergolina primero; la cirugía se ofrece como opción en el adenoma resecable por completo, de [3].
//   - ECOCARDIOGRAMA con cabergolina: esquema de [6], que es el más cauto. [1] y [3] piden menos.
//   - No accesibles y por eso no citados: Pituitary Society 2023 (10.1038/s41574-023-00886-5) y consenso de resultados 2025 (10.1038/s41574-025-01148-2).
//   - Sin cita, por criterio clínico: avisos de «Cuándo es urgente» y la mayor parte de los diagnósticos diferenciales,
//     la beta-2 transferrina para la fuga de líquido, y la cautela al sumar betabloqueador a un análogo.
// La prolactina va en ng/mL, que equivale a µg/L.

export const meta = {
  id: 'acromegalia-hiperprolactinemia',
  titulo: 'Acromegalia e hiperprolactinemia',
  accent: '#7a5a4a'
};

export const definicionText = `<p style="margin:0 0 14px;">Son los dos excesos hormonales más frecuentes de la hipófisis. La <strong>prolactina alta</strong> apaga la señal hacia los ovarios y los testículos: faltan las reglas, el deseo o la fertilidad. La <strong>acromegalia</strong> es un exceso de hormona de crecimiento en el adulto: crecen manos, pies y cara, y se enferman el corazón, el sueño, la glucosa y los huesos.</p>
<p style="margin:0 0 14px;">Una prolactina alta <strong>no siempre es un tumor</strong>. Antes de pedir la resonancia hay que preguntar por embarazo, medicamentos, tiroides y riñón.</p>
<p style="margin:0;">El tratamiento va en sentido contrario: el prolactinoma suele empezar con <strong>cabergolina</strong>, y la acromegalia, con <strong>cirugía</strong>. Por eso conviene saber qué hormona sobra antes de operar cualquier tumor de la hipófisis.</p>`;
export const definicionCite = [1, 7];

export const bibliografia = [
  'Melmed S, Casanueva FF, Hoffman AR, Kleinberg DL, Montori VM, Schlechte JA, et al. Diagnosis and treatment of hyperprolactinemia: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(2):273-288. doi:10.1210/jc.2010-1692',
  'Auriemma RS, Pirchio R, Pivonello C, Garifalos F, Colao A, Pivonello R. Approach to the Patient With Prolactinoma. J Clin Endocrinol Metab. 2023;108(9):2400-2423. doi:10.1210/clinem/dgad174',
  'Cozzi R, Simona Auriemma R, De Menis E, Esposito F, Ferrante E, Iatì G, et al. Italian Guidelines for the Management of Prolactinomas. Endocr Metab Immune Disord Drug Targets. 2023;23(12):1459-1479. doi:10.2174/1871530323666230511104045',
  'Lee MH, Hong JW, Kim K, Ku CR, Lee EJ. Elucidating Clinical Queries for Tailored Therapy in Patients with Prolactinoma. Endocrinol Metab (Seoul). 2024;39(6):819-826. doi:10.3803/EnM.2024.2057',
  'Jiang Q, Li T, Zhao L, Sun Y, Mao Z, Xing Y, et al. Treatment of antipsychotic-induced hyperprolactinemia: an umbrella review of systematic reviews and meta-analyses. Front Psychiatry. 2024;15:1337274. doi:10.3389/fpsyt.2024.1337274',
  'Steeds RP, Stiles CE, Sharma V, Chambers JB, Lloyd G, Drake W. Echocardiography and monitoring patients receiving dopamine agonist therapy for hyperprolactinaemia: a joint position statement of the British Society of Echocardiography, the British Heart Valve Society and the Society for Endocrinology. Echo Res Pract. 2019;6(1):G1-G8. doi:10.1530/ERP-18-0069',
  'Katznelson L, Laws ER Jr, Melmed S, Molitch ME, Murad MH, Utz A, et al. Acromegaly: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2014;99(11):3933-3951. doi:10.1210/jc.2014-2700',
  'Giustina A, Biermasz N, Casanueva FF, Fleseriu M, Mortini P, Strasburger C, et al. Consensus on criteria for acromegaly diagnosis and remission. Pituitary. 2024;27(1):7-22. doi:10.1007/s11102-023-01360-1',
  'Giustina A, Barkhoudarian G, Beckers A, Ben-Shlomo A, Biermasz N, Biller B, et al. Multidisciplinary management of acromegaly: A consensus. Rev Endocr Metab Disord. 2020;21(4):667-678. doi:10.1007/s11154-020-09588-z',
  'Castinetti F, Ioachimescu AG. Current treatment landscape of acromegaly. J Clin Endocrinol Metab. 2026;111(Supplement_1):S64-S76. doi:10.1210/clinem/dgag152',
  'Yogi-Morren D, Chanson P. Acromegaly diagnosis. J Clin Endocrinol Metab. 2026;111(Supplement_1):S38-S50. doi:10.1210/clinem/dgag189',
  'Giustina A, di Filippo L, Fleseriu M, Pivonello R, Petersenn S, Wass J, et al. Consensus on acromegaly complications: an update. Pituitary. 2026;29(3). doi:10.1007/s11102-026-01639-z'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Prolactina alta',
      tituloB: 'Acromegalia',
      compensada: '<strong>Mujer</strong>: reglas ausentes o espaciadas, infertilidad y salida de leche. <strong>Hombre</strong>: poco deseo, falla de la erección e infertilidad; suele llegar tarde, ya con dolor de cabeza o pérdida de la visión.',
      descompensada: '<strong>El anillo ya no entra y subió la talla de zapato.</strong> Mandíbula y nariz más grandes, dientes separados, sudor abundante, ronquido, túnel del carpo en ambas manos, dolor articular. Suele tardar de 6 a 10 años en reconocerse.'
    },
    laboratorio: [
      { prueba: 'Prolactina', utilidad: 'Basta <strong>una muestra bien tomada</strong>. Menos de 25 ng/mL en la mujer y de 20 en el hombre suele ser normal. Si es poco alta, repetir con al menos 2 horas despierto y en reposo.' },
      { prueba: 'Embarazo, TSH y creatinina', utilidad: 'Descartan tres causas frecuentes antes de pensar en un tumor.' },
      { prueba: 'Muestra diluida 1:100', utilidad: 'Tumor grande con prolactina apenas alta: el aparato puede leerla falsamente baja.' },
      { prueba: 'Macroprolactina', utilidad: 'Prolactina alta sin síntomas. Es una forma grande y poco activa que no se trata.' },
      { prueba: 'IGF-1 para la edad', utilidad: 'Prueba inicial de acromegalia. Se pide en toda masa de la hipófisis. La hormona de crecimiento al azar no sirve para diagnosticar.' },
      { prueba: 'Otras hormonas', utilidad: 'Cortisol, T4 libre, FSH, LH y testosterona o estradiol si el tumor es grande.' }
    ],
    no_invasivos: [
      { metodo: 'Curva de glucosa con 75 g', interpretacion: 'Hormona de crecimiento a los 30, 60, 90 y 120 minutos. Solo si la IGF-1 deja duda.', cutoff: 'No baja de 0.4 µg/L (0.2 con IMC de 25 o más): apoya acromegalia' },
      { metodo: 'Campimetría', interpretacion: 'Tumor que toca o se acerca al quiasma.', cutoff: 'Pérdida hacia los lados: valoración pronta' },
      { metodo: 'Ecocardiograma', interpretacion: 'Al diagnosticar acromegalia y antes de iniciar cabergolina.', cutoff: 'Alterado: repetir cada año' }
    ],
    imagen: [
      { modalidad: 'Resonancia de hipófisis con contraste', hallazgos: 'Microadenoma: hasta 10 mm. Macroadenoma: más de 10 mm. En acromegalia, cerca de 7 de cada 10 son macroadenomas.' },
      { modalidad: 'Tomografía', hallazgos: 'Solo si la resonancia no se puede hacer.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas ordenan todo: <strong>¿qué hormona sobra?</strong> y <strong>¿el tumor toca el quiasma?</strong> La cifra de prolactina orienta: entre 25 y 100 ng/mL suele ser un fármaco, el tallo comprimido o un tumor pequeño; por arriba de 250, casi siempre un prolactinoma; por arriba de 500, un prolactinoma grande. Son orientaciones: la <strong>risperidona y la metoclopramida</strong> pueden pasar de 200 sin tumor.',
    escalas: [
      { nombre: 'Prolactina alta: qué puede ser (calculadora disponible)', componentes: 'Cifra · sexo · embarazo · fármacos · síntomas · tamaño del tumor', formula: 'Cortes: 25 (20 en el hombre), 100, 250 y 500 ng/mL.', interpretacion: 'Señala la causa más probable, las trampas del laboratorio y el siguiente paso.' },
      { nombre: 'IGF-1 y curva de glucosa (calculadora disponible)', componentes: 'IGF-1 · límite para la edad · cuadro clínico · GH mínima · IMC', formula: 'IGF-1 ÷ límite superior para la edad. Corte: 1.3 veces.', interpretacion: 'Dice si la acromegalia queda confirmada, es dudosa o poco probable.' },
      { nombre: 'Cabergolina: vigilancia (calculadora disponible)', componentes: 'Dosis semanal · tiempo · respuesta · avisos de alarma', formula: 'Corte de dosis: 2 mg por semana.', interpretacion: 'Fecha del ecocardiograma, resistencia y cuándo se puede suspender.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Prolactina alta: por dónde empezar', color: '#7a5a4a',
      figura: 'leer-prolactina',
      definicion: 'Prolactina por arriba del límite del laboratorio. Es un hallazgo, no un diagnóstico.',
      fisiopatologia: 'La dopamina del cerebro frena la prolactina. Sube cuando algo quita ese freno (un fármaco o un tallo comprimido), cuando el estímulo aumenta (embarazo, hipotiroidismo) o cuando un tumor la fabrica.',
      epidemiologia: 'La macroprolactina explica cerca de 1 de cada 5 casos. En la enfermedad renal crónica, cerca de un tercio la tiene alta.',
      factores_riesgo: ['Embarazo y lactancia', 'Antipsicóticos, metoclopramida, opioides', 'Hipotiroidismo primario', 'Enfermedad renal o hepática', 'Tumor que comprime el tallo', 'Herpes zóster o lesión del tórax'],
      clinica: 'Reglas ausentes, salida de leche, infertilidad, poco deseo.',
      criterios_dx: '<strong>Una prolactina alta en una muestra sin complicaciones basta.</strong> No se necesitan pruebas de estímulo. Después se descartan embarazo, fármacos, hipotiroidismo, riñón y masa cercana a la hipófisis.',
      laboratorio: 'Prueba de embarazo, TSH y creatinina. <strong>Sin síntomas: macroprolactina.</strong> Tumor grande con cifra apenas alta: <strong>muestra diluida 1:100</strong>. La biotina puede bajarla falsamente en algunos ensayos.',
      dx_diferencial: 'Tumor no funcionante que comprime el tallo: la prolactina casi siempre queda <strong>por debajo de 94 ng/mL</strong>.',
      tx_medico: 'Corregir la causa. Resonancia si no aparece una, o si hay dolor de cabeza o pérdida de la visión.',
      tx_farmacologico: 'Hipotiroidismo: <strong>levotiroxina</strong>, y se vuelve a medir. En la enfermedad renal la diálisis no la normaliza y el trasplante sí puede hacerlo. La macroprolactina no se trata.',
      criterios_uci: 'Dolor de cabeza súbito con visión alterada: apoplejía hipofisaria.',
      criterios_tips: 'El hipotiroidismo puede <strong>agrandar la hipófisis y parecer un tumor</strong>. Una TSH a tiempo evita una cirugía innecesaria.',
      criterios_trasplante: 'Si se corrigió la causa, repetir la prolactina y confirmar que volvieron las reglas o el deseo.',
      pronostico: 'Depende de la causa. La mayoría se resuelve sin cirugía.',
      algoritmo: ['Prolactina alta', 'Embarazo y fármacos', 'TSH y creatinina', '¿Sin síntomas? Macroprolactina', 'Resonancia', '¿Tumor grande? Diluir']
    },
    {
      nombre: 'Prolactina alta por medicamentos', color: '#a8562a',
      definicion: 'El fármaco bloquea la dopamina y quita el freno a la prolactina. Es la causa que más se pasa por alto.',
      fisiopatologia: 'La mayoría actúa sobre el receptor D2. Los estrógenos y los opioides suben la prolactina por otras vías.',
      epidemiologia: 'Ocurre en 40 a 90 % con los antipsicóticos clásicos y en 50 a 100 % con <strong>risperidona</strong>.',
      factores_riesgo: ['Risperidona, haloperidol y otros antipsicóticos', 'Metoclopramida y otros antieméticos', 'Opioides', 'Verapamilo', 'Algunos antidepresivos'],
      clinica: 'A menudo ninguna. Puede haber reglas ausentes, salida de leche, falla sexual y pérdida de hueso a largo plazo.',
      criterios_dx: 'Se confirma si la prolactina <strong>baja al suspender el fármaco 3 días</strong> o al cambiarlo. En un antipsicótico <strong>solo con el acuerdo de quien lo indicó</strong>. Si no se puede suspender y el inicio no coincide con el tratamiento: resonancia.',
      laboratorio: 'Suele estar entre <strong>25 y 100 ng/mL</strong>. La risperidona y la metoclopramida pueden pasar de <strong>200</strong> sin que haya tumor.',
      dx_diferencial: 'Prolactinoma que coincide con el fármaco, hipotiroidismo, embarazo.',
      tx_medico: '<strong>Sin síntomas no se trata.</strong> Con síntomas: bajar la dosis o cambiar a un antipsicótico que la suba menos, junto con psiquiatría.',
      tx_farmacologico: 'Si no se puede cambiar, <strong>agregar aripiprazol</strong> es lo mejor estudiado, cerca de 5 mg al día, aunque la evidencia es de baja calidad. Si faltan hormonas por mucho tiempo o el hueso es frágil: estrógeno o testosterona. La cabergolina queda al final, por el riesgo de empeorar la psicosis.',
      criterios_uci: 'Recaída de la psicosis tras un cambio de tratamiento.',
      criterios_tips: '<strong>Nadie suspende un antipsicótico para «arreglar» un laboratorio</strong> sin hablar con psiquiatría. Una recaída pesa más que una prolactina de 80.',
      criterios_trasplante: 'Reglas, función sexual y hueso. La cifra sola no obliga a actuar.',
      pronostico: 'Bueno. Es reversible.',
      algoritmo: ['Lista completa de fármacos', '¿Hay síntomas?', 'Hablar con quien lo indicó', 'Suspender 3 días o cambiar', 'Repetir prolactina', 'Si no, aripiprazol']
    },
    {
      nombre: 'Prolactinoma pequeño', color: '#7a4a63',
      definicion: 'Tumor productor de prolactina de hasta 10 mm.',
      fisiopatologia: 'La prolactina frena la señal hacia los ovarios y los testículos. El tumor casi nunca comprime nada.',
      epidemiologia: 'Entre los 20 y los 50 años hay unas <strong>10 mujeres por cada hombre</strong>.',
      factores_riesgo: ['Mujer en edad fértil', 'Neoplasia endocrina múltiple tipo 1', 'Antecedente familiar de tumor hipofisario'],
      clinica: 'Reglas ausentes o espaciadas, infertilidad y salida de leche.',
      criterios_dx: 'Prolactina alta <strong>sin otra causa</strong> y un adenoma de hasta 10 mm. La cifra puede llegar a unos 150 ng/mL; una cifra baja no lo descarta.',
      laboratorio: 'Prolactina <strong>un mes después</strong> de iniciar el tratamiento y luego en cada ajuste. No hacen falta campos visuales si está lejos del quiasma.',
      dx_diferencial: 'Un nódulo casual con prolactina alta por un fármaco: se ven igual en la resonancia.',
      tx_medico: '<strong>Sin síntomas no se trata.</strong> Con síntomas, cabergolina. La cirugía con un equipo experto es una opción que se debe platicar si el tumor se puede quitar por completo.',
      tx_farmacologico: '<strong>Cabergolina</strong>: empezar con 0.25 a 0.5 mg por semana, con la cena o al acostarse, y ajustar cada 1 a 3 meses. Mantenimiento habitual: 0.5 a 2 mg por semana. Si solo faltan las reglas y no desea embarazo, el anticonceptivo oral es otra opción.',
      criterios_uci: 'No es urgente. Sí lo es un dolor de cabeza súbito con visión alterada.',
      criterios_tips: 'La fertilidad puede volver <strong>antes que la primera regla</strong>. Quien no desea embarazo necesita un método de barrera desde el primer día.',
      criterios_trasplante: 'Resonancia dentro del primer año. Antes, si la prolactina sube o aparecen síntomas.',
      pronostico: 'Muy bueno. La cabergolina normaliza la prolactina en cerca de <strong>95 %</strong>.',
      algoritmo: ['¿Hay síntomas?', 'No: vigilar', 'Sí: cabergolina', 'Hablar de anticoncepción', 'Prolactina al mes', 'Resonancia al año']
    },
    {
      nombre: 'Prolactinoma grande', color: '#8c2e3a',
      definicion: 'Mide más de 10 mm. Además del exceso de hormona, ocupa espacio.',
      fisiopatologia: 'Puede comprimir el quiasma y la hipófisis sana. Se reduce con cabergolina, a veces en días o semanas.',
      epidemiologia: 'Es la forma habitual en el hombre, que se diagnostica unos 10 años más tarde que la mujer.',
      factores_riesgo: ['Hombre', 'Diagnóstico tardío', 'Menopausia', 'Síntomas sexuales atribuidos a la edad o al estrés'],
      clinica: 'Dolor de cabeza, pérdida de la visión hacia los lados, falta de deseo y cansancio.',
      criterios_dx: 'Más de 10 mm y prolactina alta, por lo general <strong>mayor de 250 ng/mL</strong>. Por arriba de 500 es casi seguro. Tumor grande con <strong>menos de 94</strong>: pensar en otro tumor que comprime el tallo.',
      laboratorio: '<strong>Diluir la muestra</strong> si el tumor es grande y la cifra no corresponde. Cortisol, T4 libre, FSH, LH y testosterona o estradiol. Campos visuales si está cerca del quiasma.',
      dx_diferencial: 'Adenoma no funcionante, craneofaringioma, aneurisma, tumor que produce prolactina y hormona de crecimiento: medir <strong>IGF-1</strong>.',
      tx_medico: 'Empieza con medicamento <strong>aunque haya pérdida visual</strong>, con neurocirugía enterada. Si la visión no mejora de forma clara en <strong>2 semanas</strong>, operar.',
      tx_farmacologico: '<strong>Cabergolina</strong>: con daño visual la dosis se sube cada semana; sin él, más despacio. Máximo habitual: 3.5 mg por semana. Si falta cortisol, hidrocortisona primero.',
      criterios_uci: 'Pérdida visual que avanza, dolor de cabeza súbito o somnolencia.',
      criterios_tips: 'Pide la prolactina <strong>antes</strong> de que operen cualquier tumor grande de la hipófisis. Si es un prolactinoma, puede reducirse con pastillas.',
      criterios_trasplante: 'Resonancia a los 3 a 6 meses. Prolactina cada año cuando ya respondió. Campos visuales hasta que sean estables.',
      pronostico: 'La cabergolina normaliza la prolactina en cerca de <strong>80 %</strong>.',
      algoritmo: ['Prolactina diluida', 'Campos visuales', 'Revisar cortisol', 'Cabergolina', '¿Mejora en 2 semanas?', 'No: cirugía']
    },
    {
      nombre: 'Cuando la cabergolina no basta', color: '#8a6a2e',
      definicion: 'Resistencia: la prolactina no se normaliza o el tumor no se reduce al menos a la mitad. Intolerancia: los efectos impiden llegar a la dosis útil.',
      fisiopatologia: 'El tumor tiene pocos receptores de dopamina o no responden bien.',
      epidemiologia: 'Hay resistencia a la cabergolina en <strong>10 a 20 %</strong>.',
      factores_riesgo: ['Hombre', 'Tumor grande o invasor', 'Prolactina muy alta', 'Dosis olvidadas'],
      clinica: 'Siguen las reglas ausentes, la falta de deseo o los síntomas del tumor.',
      criterios_dx: 'Al menos <strong>6 meses con la dosis máxima tolerada</strong> sin normalizar la prolactina o sin que el tumor baje a la mitad. Antes, confirmar que la toma.',
      laboratorio: 'La prolactina a los <strong>3 meses</strong> anticipa la respuesta. Un tumor que se redujo menos de 25 % en ese plazo sugiere resistencia.',
      dx_diferencial: 'Olvido de dosis, un antipsicótico agregado, embarazo, tumor que en realidad comprime el tallo.',
      tx_medico: '<strong>Cirugía transesfenoidal</strong> si hay resistencia, intolerancia, apoplejía, fuga de líquido por la nariz, compresión del quiasma que persiste o rechazo al tratamiento crónico. Radioterapia si crece tras la cirugía.',
      tx_farmacologico: 'Subir la cabergolina por pasos antes de declararla inútil. Si se usaba bromocriptina, <strong>cambiar a cabergolina</strong>: cerca de 80 % de los resistentes responde. Tumor agresivo: temozolomida, en un centro con experiencia.',
      criterios_uci: 'Tumor que crece con pérdida visual a pesar del tratamiento.',
      criterios_tips: 'La náusea y el mareo mejoran si la dosis se toma <strong>al acostarse, con algo de comida</strong>, y se sube despacio. Eso rescata muchas «intolerancias».',
      criterios_trasplante: 'Tras la cirugía: prolactina, resto de las hormonas y sodio en la primera semana.',
      pronostico: 'La cirugía controla cerca de <strong>83 % de los tumores pequeños y 60 % de los grandes</strong>.',
      algoritmo: ['¿La toma bien?', 'Tomarla con la cena', 'Subir por pasos', '6 meses a dosis máxima', 'Cirugía', 'Radioterapia o temozolomida']
    },
    {
      nombre: 'Seguridad de la cabergolina', color: '#4a5a6b',
      definicion: 'Tres riesgos poco frecuentes que se deben avisar y buscar: válvulas del corazón, conducta impulsiva y fuga de líquido por la nariz.',
      fisiopatologia: 'A dosis muy altas, como las del Parkinson, engrosa las válvulas. Al estimular la dopamina puede desatar impulsos. Y un tumor que se reduce rápido puede destapar un hueco en la base del cráneo.',
      epidemiologia: 'Conducta impulsiva: cerca de 3 %. Fuga de líquido: cerca de 4 %. El daño valvular importante a dosis habituales es excepcional.',
      factores_riesgo: ['Más de 2 mg por semana', 'Años de tratamiento', 'Valvulopatía previa', 'Hombre', 'Antecedente psiquiátrico', 'Tumor que invade la base del cráneo'],
      clinica: 'Náusea, mareo al levantarse, estreñimiento, sueño. <strong>Apuestas, compras, comida o sexo sin control.</strong> Agua clara que gotea por la nariz al inclinarse.',
      criterios_dx: 'Válvulas: importa el <strong>engrosamiento o la restricción</strong> de las valvas. Una insuficiencia tricúspide leve sola no se atribuye al fármaco. Fuga: líquido claro con beta-2 transferrina positiva.',
      laboratorio: 'Ecocardiograma <strong>antes de iniciar</strong>. Hasta 2 mg por semana: <strong>cada 5 años</strong>. Más de 2 mg: <strong>cada año</strong>. Es el esquema británico, el más cauto; otras guías solo lo piden con dosis altas.',
      dx_diferencial: 'Rinitis, valvulopatía por otra causa, manía.',
      tx_medico: 'Avisar <strong>al paciente y a su familia</strong> sobre los impulsos antes de la primera dosis. No suspender por un ecocardiograma sin que lo revise alguien con experiencia.',
      tx_farmacologico: 'Usar <strong>la menor dosis que mantenga el control</strong>. Conducta impulsiva: reducir o suspender. La bromocriptina no se ha relacionado con daño valvular y es una alternativa.',
      criterios_uci: 'Líquido claro por la nariz, fiebre y rigidez de cuello: riesgo de <strong>meningitis</strong>. Neurocirugía urgente.',
      criterios_tips: 'Pregunta por apuestas y compras en cada consulta y con palabras directas. Casi nadie lo cuenta por vergüenza o porque no lo relaciona con la pastilla.',
      criterios_trasplante: 'Preguntar por impulsos y revisar dosis total por semana, valvas y ortostatismo.',
      pronostico: 'Los impulsos suelen ceder al suspenderla.',
      algoritmo: ['Ecocardiograma basal', 'Avisar a la familia', 'Hasta 2 mg: eco cada 5 años', 'Más de 2 mg: eco cada año', 'Líquido por la nariz: urgencias']
    },
    {
      nombre: 'Cuándo suspender la cabergolina', color: '#3f6b52',
      definicion: 'El tratamiento no siempre es para toda la vida. En algunas personas la enfermedad sigue apagada sin él.',
      fisiopatologia: 'El tratamiento prolongado encoge el tumor y puede dejar una cicatriz sin actividad.',
      epidemiologia: 'Tras suspenderla, la prolactina sigue normal en cerca de <strong>1 de cada 5</strong> personas.',
      factores_riesgo: ['A favor: tumor que desapareció', 'A favor: dosis baja con buen control', 'A favor: menopausia', 'En contra: resto visible del tumor', 'En contra: tumor grande junto al quiasma'],
      clinica: 'Sin síntomas al suspender. Si recae, vuelven primero las reglas irregulares o la falta de deseo.',
      criterios_dx: 'Se puede intentar con <strong>2 años o más de tratamiento, prolactina normal y sin tumor visible</strong>. Algunos grupos piden 3 años. En los tumores grandes, solo si desapareció o se redujo al menos a la mitad y la prolactina está en la parte baja del rango.',
      laboratorio: 'Prolactina <strong>cada 3 meses el primer año</strong> y luego cada año. Resonancia si vuelve a subir.',
      dx_diferencial: 'Embarazo o un fármaco nuevo que sube la prolactina.',
      tx_medico: 'Reducir la dosis por pasos antes de suspender. No suspender si el tumor estaba junto al quiasma y queda un resto.',
      tx_farmacologico: 'Bajar poco a poco hasta la dosis mínima y suspender. Si recae, reiniciar. Se puede volver a intentar <strong>2 años después</strong>.',
      criterios_uci: 'No aplica salvo dolor de cabeza o pérdida visual.',
      criterios_tips: 'La recaída suele ser <strong>de la prolactina, no del tumor</strong>. Casi todas ocurren en el primer año: ahí se concentra la vigilancia.',
      criterios_trasplante: 'Preguntar por reglas, deseo y visión en cada cita.',
      pronostico: 'Recae de 26 a 69 % según la serie; más si quedaba tumor.',
      algoritmo: ['2 años o más', 'Prolactina normal', 'Sin tumor visible', 'Reducir por pasos', 'Prolactina cada 3 meses', 'Si sube: reiniciar']
    },
    {
      nombre: 'Prolactinoma, embarazo y lactancia', color: '#8b5a7a',
      definicion: 'La cabergolina devuelve la fertilidad, y el embarazo estimula al tumor. Hay que planearlo antes.',
      fisiopatologia: 'Los estrógenos del embarazo agrandan la hipófisis normal a más del doble y pueden hacer crecer el tumor.',
      epidemiologia: 'Crecimiento con síntomas: cerca de <strong>2.5 % en los pequeños</strong>, <strong>5 % en los grandes ya tratados</strong> y de <strong>20 a 30 % en los grandes sin tratar</strong>.',
      factores_riesgo: ['Tumor grande sin cirugía ni radioterapia', 'Tumor junto al quiasma', 'Poco tiempo de tratamiento previo', 'Embarazo no planeado'],
      clinica: 'La mayoría no tiene problemas. Alarma: dolor de cabeza intenso o cambio en la visión.',
      criterios_dx: 'El crecimiento se busca <strong>por síntomas y campos visuales</strong>. Si hay dolor de cabeza intenso o cambio visual: campimetría y luego <strong>resonancia sin gadolinio</strong>.',
      laboratorio: '<strong>No medir la prolactina en el embarazo</strong>: sube 10 veces de forma normal, hasta 150 a 300 ng/mL. Tampoco hace falta resonancia de rutina.',
      dx_diferencial: 'Migraña, preeclampsia, hipofisitis, apoplejía.',
      tx_medico: 'Tumor grande: esperar a que se reduzca y se aleje del quiasma antes de buscar embarazo. Si no responde o no tolera el tratamiento, valorar la cirugía antes.',
      tx_farmacologico: '<strong>Suspender el agonista en cuanto se confirme el embarazo.</strong> Se puede continuar en casos elegidos: tumor grande, invasor o junto al quiasma. Si crece con síntomas: <strong>bromocriptina</strong>. La exposición en las primeras semanas no se ha asociado con daño.',
      criterios_uci: 'Pérdida visual o dolor de cabeza súbito en el embarazo.',
      criterios_tips: 'Si se enteró del embarazo tomando cabergolina, <strong>tranquilízala</strong>: suspenda la pastilla y siga su control habitual.',
      criterios_trasplante: 'Puede amamantar, y el agonista se reinicia al terminar. Con un tumor grande junto al quiasma se decide caso por caso. Medir la prolactina después de la lactancia.',
      pronostico: 'Bueno. En cerca de un tercio la prolactina se normaliza sola después del embarazo.',
      algoritmo: ['Planear el embarazo', '¿Tumor grande? Reducirlo antes', 'Prueba positiva: suspender', 'No medir prolactina', 'Vigilar visión', 'Síntomas: bromocriptina']
    },
    {
      nombre: 'Prolactina alta en el hombre y en la menopausia', color: '#3d5a73',
      definicion: 'Dos grupos en los que no hay reglas que avisen. Llegan con tumores más grandes.',
      fisiopatologia: 'En el hombre baja la testosterona. Después de la menopausia, los estrógenos bajos frenan al tumor pequeño, pero no al grande.',
      epidemiologia: 'De los prolactinomas descubiertos tras la menopausia, <strong>92 %</strong> son grandes.',
      factores_riesgo: ['Falla sexual atribuida a la edad', 'Infertilidad sin estudiar', 'Anemia u osteoporosis en un hombre', 'Dolor de cabeza de años'],
      clinica: 'Hombre: poco deseo, falla de la erección, infertilidad, menos vello. Mujer mayor: dolor de cabeza y visión borrosa. La salida de leche es rara en ambos.',
      criterios_dx: 'Igual que en los demás: prolactina alta sin otra causa y tumor en la resonancia. En el hombre, <strong>testosterona baja con LH baja o normal obliga a medir la prolactina</strong>.',
      laboratorio: 'Prolactina, testosterona antes de las 10, FSH, LH, cortisol, T4 libre y hemoglobina. Densitometría si la falta es prolongada.',
      dx_diferencial: 'Disfunción eréctil vascular, depresión, falla testicular primaria.',
      tx_medico: 'Tumor pequeño tras la menopausia: <strong>se puede suspender el tratamiento</strong> y vigilar. Tumor grande: seguir con la menor dosis útil.',
      tx_farmacologico: 'Hombre: <strong>cabergolina primero</strong>. Si la testosterona sigue baja a los <strong>3 a 6 meses</strong>, agregarla, salvo que busque un hijo.',
      criterios_uci: 'Pérdida visual o apoplejía: ocurre en cerca de 5 % de los tumores grandes tras la menopausia.',
      criterios_tips: 'Antes de recetar testosterona o sildenafil, <strong>pide una prolactina</strong>. Un tubo de sangre puede encontrar el tumor antes de que dañe la visión.',
      criterios_trasplante: 'Tras suspender en la menopausia: prolactina anual y resonancia si sube o hay síntomas.',
      pronostico: 'La función sexual suele mejorar al bajar la prolactina.',
      algoritmo: ['Poco deseo o infertilidad', 'Testosterona y LH', 'LH baja: prolactina', 'Resonancia', 'Cabergolina', 'Testosterona si persiste']
    },
    {
      nombre: 'Acromegalia: sospecha y diagnóstico', color: '#5d5678',
      figura: 'leer-igf1',
      definicion: 'Exceso de hormona de crecimiento en el adulto, casi siempre por un adenoma de la hipófisis.',
      fisiopatologia: 'La hormona de crecimiento hace que el hígado produzca IGF-1. Esta es estable durante el día; aquella sube y baja. Por eso se mide IGF-1.',
      epidemiologia: 'Unas 6 personas por cada 100 000. El diagnóstico tarda de <strong>6 a 10 años</strong>.',
      factores_riesgo: ['Neoplasia endocrina múltiple tipo 1', 'Familiares con tumor hipofisario', 'Gigantismo en la adolescencia'],
      clinica: 'Crecen manos y pies en 90 %. Mandíbula, nariz y lengua grandes, dientes separados, sudor, ronquido, voz grave, dolor articular y túnel del carpo.',
      criterios_dx: '<strong>Cuadro típico e IGF-1 mayor de 1.3 veces el límite para la edad: confirmada.</strong> Si hay duda, repetir la IGF-1 y hacer curva de glucosa: la hormona de crecimiento <strong>no baja de 0.4 µg/L, o de 0.2 con IMC de 25 o más</strong>. El corte depende del ensayo; la guía de 2014 usaba 1.',
      laboratorio: 'IGF-1 con el valor normal <strong>para su edad</strong>. Sale falsamente baja con <strong>diabetes descontrolada, hepatopatía, desnutrición o estrógenos orales</strong>. Puede subir en la pubertad y el embarazo. Suspender el estrógeno oral 4 semanas antes de la curva. Medir también prolactina y las demás hormonas.',
      dx_diferencial: 'Hipotiroidismo grave, resistencia grave a la insulina, rasgos familiares. Hipófisis crecida sin nódulo: buscar un tumor de páncreas o de pulmón que produzca GHRH, menos de 1 % de los casos.',
      tx_medico: 'Resonancia de hipófisis, campos visuales si toca el quiasma y envío a un centro con experiencia.',
      tx_farmacologico: 'No se inicia antes de confirmar. El primer tratamiento suele ser la cirugía.',
      criterios_uci: 'Apoplejía, insuficiencia cardiaca o vía aérea difícil por la lengua y la laringe crecidas.',
      criterios_tips: 'Pide una <strong>foto de hace diez años</strong>. El cambio es tan lento que ni la familia lo nota, y la foto lo muestra en segundos.',
      criterios_trasplante: 'Una IGF-1 normal con un cuadro muy sugestivo se repite cuando la glucosa esté controlada.',
      pronostico: 'Con la hormona controlada, la mortalidad se acerca a la de la población general.',
      algoritmo: ['Anillo y zapato', 'IGF-1 para la edad', '¿Más de 1.3 veces?', 'Duda: curva de glucosa', 'Resonancia', 'Centro con experiencia']
    },
    {
      nombre: 'Acromegalia: cirugía y control posterior', color: '#8c2e3a',
      definicion: 'La cirugía por la nariz es el primer tratamiento para la mayoría.',
      fisiopatologia: 'Quitar el tumor baja la hormona en horas. La IGF-1 tarda semanas o meses en normalizarse.',
      epidemiologia: 'Remisión: <strong>80 a 90 % en los pequeños y 50 a 75 % en los grandes</strong>, con equipos expertos. Baja mucho si invade el seno cavernoso.',
      factores_riesgo: ['Tumor grande o invasor', 'Hormona de crecimiento muy alta', 'Cirujano con poca experiencia', 'Apnea del sueño sin tratar'],
      clinica: 'En días disminuyen el sudor y la hinchazón. Los huesos no regresan a su tamaño.',
      criterios_dx: 'Remisión: <strong>IGF-1 normal para la edad a las 12 semanas o más</strong>. Si sigue apenas alta, repetir antes de tratar: puede normalizarse más tarde. La curva de glucosa ayuda en los casos dudosos.',
      laboratorio: 'Sodio en la primera semana y hasta el día 14. Cortisol y T4 libre. IGF-1 a las 12 semanas, luego cada 3 a 6 meses el primer año y después cada 6 a 12, <strong>siempre en el mismo laboratorio</strong>.',
      dx_diferencial: 'IGF-1 alta con hormona de crecimiento baja, o al revés, ocurre en cerca de 1 de cada 4. Si no coinciden, manda la IGF-1 y se vigila de cerca.',
      tx_medico: 'Buscar apnea, corazón y glucosa antes de operar. Avisar a anestesia de una <strong>vía aérea difícil</strong>.',
      tx_farmacologico: 'No se dan análogos de somatostatina antes de la cirugía de rutina. Se consideran si hay <strong>apnea con garganta muy engrosada o insuficiencia cardiaca</strong>. Hidrocortisona si falta cortisol.',
      criterios_uci: 'Líquido claro por la nariz, fiebre, pérdida visual, sodio bajo u orina muy abundante.',
      criterios_tips: 'No midas la IGF-1 a las dos semanas: saldrá alta y asustará sin motivo. Su cita es a los <strong>tres meses</strong>.',
      criterios_trasplante: 'Resonancia a los 3 a 6 meses. Después, solo si sube la hormona, hay síntomas o cambia el tratamiento.',
      pronostico: 'Puede recaer años después: el control es de por vida.',
      algoritmo: ['Apnea, corazón y glucosa', 'Cirugía por la nariz', 'Sodio hasta el día 14', 'IGF-1 a las 12 semanas', 'Resonancia a los 3 a 6 meses', 'Control de por vida']
    },
    {
      nombre: 'Acromegalia: tratamiento con fármacos', color: '#3d5a73',
      definicion: 'Para quien sigue con IGF-1 alta tras la cirugía, no puede operarse o tiene un tumor que no se puede curar.',
      fisiopatologia: 'Hay tres caminos: frenar al tumor (análogos de somatostatina), bloquear la hormona en el hígado (pegvisomant) o usar la vía de la dopamina (cabergolina).',
      epidemiologia: 'Los análogos de primera línea normalizan la IGF-1 en cerca de <strong>30 a 55 %</strong>.',
      factores_riesgo: ['Tumor en el seno cavernoso', 'IGF-1 inicial muy alta', 'Menor de 40 años', 'Tumor brillante en T2 en la resonancia'],
      clinica: 'Mejoran el sudor, la hinchazón y el dolor de cabeza. Efectos del análogo: diarrea, cólico y cálculos biliares.',
      criterios_dx: 'Meta: <strong>IGF-1 normal para la edad</strong>; hasta 1.2 a 1.3 veces el límite puede aceptarse según el caso. <strong>Elevación leve: probar cabergolina. Moderada o grave: análogo o pegvisomant.</strong>',
      laboratorio: 'IGF-1 a los <strong>3 meses</strong>, en la semana previa a la siguiente inyección. Con pegvisomant <strong>no sirve medir hormona de crecimiento</strong>; pedir enzimas hepáticas cada mes por 6 meses. Con pasireotida: glucosa y electrocardiograma.',
      dx_diferencial: 'Falla aparente: dosis baja, inyección mal aplicada, estrógeno oral o muestra en otro laboratorio.',
      tx_medico: 'Ultrasonido de vesícula solo si hay síntomas. Cirugía de nuevo si queda un resto que se puede quitar.',
      tx_farmacologico: '<strong>Octreotida LAR</strong> 20 mg al mes (10 a 40) o <strong>lanreotida</strong> 90 mg al mes (60 a 120). <strong>Pegvisomant</strong> 10 a 20 mg al día: el mejor si hay diabetes; no reduce el tumor. <strong>Pasireotida</strong> 40 a 60 mg al mes: sube la glucosa hasta en 70 %. Cabergolina, fuera de indicación, si la IGF-1 es menor de 2.5 veces el límite. <strong>Confirmar disponibilidad</strong> de pegvisomant, pasireotida y las pastillas nuevas (octreotida oral, paltusotina).',
      criterios_uci: 'Glucosa muy alta con pasireotida, cólico biliar con fiebre, desmayo.',
      criterios_tips: 'Elige por lo que más pesa: <strong>diabetes</strong>, pegvisomant; <strong>tumor que crece</strong>, análogo o pasireotida; <strong>elevación leve</strong>, cabergolina.',
      criterios_trasplante: 'Ya controlada: IGF-1 cada 6 a 12 meses. Con pegvisomant, resonancia a los 6 y 12 meses y suspender si las enzimas pasan de 3 veces lo normal.',
      pronostico: 'Con combinaciones, la mayoría logra el control.',
      algoritmo: ['IGF-1 a las 12 semanas', 'Leve: cabergolina', 'Moderada: análogo mensual', 'IGF-1 a los 3 meses', 'Ajustar o combinar', 'Diabetes: pegvisomant']
    },
    {
      nombre: 'Acromegalia: radioterapia y enfermedad que persiste', color: '#8a6a2e',
      definicion: 'Tercera opción: cuando la cirugía y los fármacos no bastan, no se toleran o no se consiguen.',
      fisiopatologia: 'Detiene el crecimiento del tumor y baja la hormona, pero tarda años.',
      epidemiologia: 'Controla la hormona en más de 60 % y el crecimiento en más de 90 %. El efecto completo puede tardar <strong>10 a 15 años</strong>.',
      factores_riesgo: ['Resto en el seno cavernoso', 'Falla o intolerancia a los fármacos', 'Imposibilidad de pagar un tratamiento de por vida', 'Tumor agresivo'],
      clinica: 'IGF-1 alta a pesar del tratamiento, dolor de cabeza, tumor que crece.',
      criterios_dx: 'Enfermedad activa: <strong>IGF-1 alta con cirugía ya hecha y fármacos a dosis plena</strong>, o tumor que crece. La decisión es de un equipo con experiencia.',
      laboratorio: '<strong>Todas las hormonas de la hipófisis cada año, de por vida.</strong> Una vez al año, pausar el fármaco para saber si la radiación ya hizo efecto.',
      dx_diferencial: 'Mal apego, dosis insuficiente, segundo tumor productor de GHRH.',
      tx_medico: 'Se prefiere la <strong>estereotáctica</strong>. Se usa la fraccionada si el resto es grande o está muy cerca del quiasma.',
      tx_farmacologico: '<strong>El fármaco se mantiene durante los años de espera.</strong> Reemplazar cada hormona que se pierda, el cortisol primero.',
      criterios_uci: 'Crisis suprarrenal en quien recibió radiación y nadie revisó el cortisol.',
      criterios_tips: 'La hipófisis puede fallar <strong>a los cinco o diez años</strong>, cuando ya nadie relaciona el cansancio con la radiación. Anótalo en la lista de problemas.',
      criterios_trasplante: 'IGF-1 y ejes cada año, resonancia según el caso y vigilancia de enfermedad vascular cerebral.',
      pronostico: 'Falta alguna hormona de la hipófisis en 25 a 50 % a los 5 años, y aumenta con el tiempo.',
      algoritmo: ['Cirugía y fármacos agotados', 'Equipo con experiencia', 'Estereotáctica si es posible', 'Mantener el fármaco', 'Ejes cada año', 'Pausa anual para medir']
    },
    {
      nombre: 'Acromegalia: corazón y apnea', color: '#a8562a',
      definicion: 'Las enfermedades del corazón son una causa principal de muerte. La apnea del sueño es casi la regla.',
      fisiopatologia: 'El exceso de hormona retiene sodio, engrosa el corazón y agranda la lengua y la faringe.',
      epidemiologia: 'Hipertensión en cerca de <strong>40 %</strong>. Apnea hasta en <strong>80 %</strong>.',
      factores_riesgo: ['Años de enfermedad activa', 'Edad', 'Obesidad', 'Diabetes'],
      clinica: 'Ronquido, sueño de día, presión alta, falta de aire, palpitaciones.',
      criterios_dx: '<strong>Polisomnografía a todos al diagnóstico, aunque no tengan síntomas.</strong> Presión de 24 horas, electrocardiograma y ecocardiograma: corazón engrosado, mala relajación o válvulas alteradas.',
      laboratorio: 'Lípidos, glucosa y HbA1c, y filtrado glomerular. Potasio y magnesio antes de usar pasireotida, que alarga el QT.',
      dx_diferencial: 'Hipertensión primaria, apnea por obesidad, miocardiopatía hipertrófica.',
      tx_medico: 'CPAP, ejercicio y peso. Avisar a anestesia: la intubación puede ser difícil.',
      tx_farmacologico: 'Hipertensión según las guías habituales. Los análogos de somatostatina pueden causar <strong>pulso lento</strong>; cuidado al sumar betabloqueador.',
      criterios_uci: 'Insuficiencia cardiaca, síncope o arritmia.',
      criterios_tips: 'La apnea <strong>puede persistir con la hormona ya normal</strong>. No retires el CPAP sin otro estudio del sueño.',
      criterios_trasplante: 'Ecocardiograma cada año si salió alterado. Holter si hay síncope o electrocardiograma anormal. Repetir el estudio del sueño.',
      pronostico: 'Mejora al controlar la hormona, más si se hace pronto.',
      algoritmo: ['Presión de 24 horas', 'Electrocardiograma y eco', 'Estudio del sueño a todos', 'CPAP', 'Controlar IGF-1', 'Repetir el estudio']
    },
    {
      nombre: 'Acromegalia: glucosa, hueso y colon', color: '#3f6b52',
      definicion: 'Tres daños que no se ven y se buscan desde el diagnóstico.',
      fisiopatologia: 'La hormona de crecimiento se opone a la insulina. El hueso se forma rápido, pero de mala calidad. La IGF-1 estimula el epitelio del colon.',
      epidemiologia: 'Diabetes en cerca de <strong>30 %</strong>. Fracturas de vértebra en cerca de <strong>40 %</strong>. El cáncer de colon es unas 2.6 veces más frecuente que en la población general.',
      factores_riesgo: ['Enfermedad activa por años', 'Falta de hormonas sexuales', 'Falta de vitamina D', 'Pasireotida', 'Fractura previa'],
      clinica: 'Dolor de espalda, pérdida de estatura, dolor articular. La diabetes suele ser silenciosa.',
      criterios_dx: 'Glucosa y HbA1c con los cortes habituales. <strong>Fractura vertebral: buscarla en una imagen lateral de columna</strong>, porque la densitometría puede salir normal.',
      laboratorio: 'Glucosa y HbA1c al diagnóstico y <strong>cada 6 meses</strong>, o cada 3 si no está en meta. Vitamina D, calcio y lípidos.',
      dx_diferencial: 'Diabetes tipo 2 aislada, osteoporosis posmenopáusica, artrosis.',
      tx_medico: '<strong>Colonoscopia al diagnóstico</strong>, según las guías del país. No todas coinciden: la de 2014 la sugiere a todos y el consenso de 2024 no llegó a un acuerdo. Ultrasonido de tiroides solo si se palpa un nódulo.',
      tx_farmacologico: 'Diabetes: <strong>metformina primero</strong>. iSGLT2 con cautela si la enfermedad está activa o usa pasireotida, por <strong>cetoacidosis con glucosa casi normal</strong>. Pegvisomant mejora la glucosa. Vitamina D si es baja o hay riesgo alto de fractura.',
      criterios_uci: 'Cetoacidosis, fractura con déficit neurológico, sangrado digestivo.',
      criterios_tips: 'Una densitometría normal <strong>no descarta fracturas</strong> en la acromegalia. Mide la estatura en cada consulta y pide la imagen de columna.',
      criterios_trasplante: 'Colon: cada 5 años si hubo pólipo o la IGF-1 sigue alta; cada 10 si todo fue normal. Densitometría cada 18 a 24 meses.',
      pronostico: 'La diabetes suele mejorar con el control hormonal. Las fracturas y el daño articular pueden progresar.',
      algoritmo: ['Glucosa y HbA1c', 'Imagen lateral de columna', 'Vitamina D', 'Colonoscopia', 'Metformina', 'Revisión cada 6 meses']
    },
    {
      nombre: 'Acromegalia y embarazo', color: '#8b5a7a',
      definicion: 'Es poco frecuente y suele ir bien. Se planea para suspender a tiempo los medicamentos.',
      fisiopatologia: 'La placenta produce su propia hormona de crecimiento. La mayoría de los ensayos no la distingue y la IGF-1 pierde valor.',
      factores_riesgo: ['Tumor grande', 'Diabetes o hipertensión previas', 'Enfermedad sin controlar', 'Embarazo no planeado'],
      clinica: 'Alarma: dolor de cabeza intenso o cambio en la visión.',
      criterios_dx: 'En el embarazo <strong>no se confirma ni se vigila con laboratorio</strong>. Si se sospecha por primera vez, se decide por clínica y campos visuales, y se confirma después del parto.',
      laboratorio: '<strong>No medir hormona de crecimiento ni IGF-1.</strong> Sí glucosa y presión, con vigilancia más estrecha.',
      dx_diferencial: 'Cambios normales del embarazo: hinchazón, dedos gruesos, nariz ancha.',
      tx_medico: 'Campos visuales seriados si el tumor es grande. Seguimiento con obstetricia y endocrinología.',
      tx_farmacologico: 'Suspender el análogo de acción larga y el pegvisomant unos <strong>2 meses antes de buscar embarazo</strong>. Octreotida de acción corta hasta la concepción si hace falta. Ya embarazada, <strong>sin tratamiento salvo crecimiento del tumor o dolor de cabeza</strong>.',
      criterios_uci: 'Pérdida visual, apoplejía o preeclampsia grave.',
      criterios_tips: 'Pregunta por planes de embarazo <strong>antes de cada inyección de acción larga</strong>: su efecto dura semanas y no se puede retirar.',
      criterios_trasplante: 'Reevaluar IGF-1 y resonancia después del parto.',
      pronostico: 'La mayoría termina sin complicaciones por el tumor.',
      algoritmo: ['Planear', 'Suspender 2 meses antes', 'Glucosa y presión', 'No medir IGF-1', 'Campos si es grande', 'Reevaluar tras el parto']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres errores repetidos: operar un prolactinoma sin haber medido la prolactina, suspender un antipsicótico sin avisar a psiquiatría y dar por normal una IGF-1 sin mirar la edad ni la glucosa.',
    parametros: [
      'Agudeza y campo visual si el tumor toca el quiasma',
      'Dolor de cabeza nuevo, párpado caído o visión doble',
      'Líquido claro por la nariz, sobre todo tras cirugía o al iniciar cabergolina',
      'Presión acostado y de pie en los primeros días de cabergolina',
      'Glucosa con pasireotida o corticoides',
      'Sodio y volumen de orina hasta el día 14 tras la cirugía',
      'Saturación nocturna o CPAP en la acromegalia'
    ],
    criterios_uci_general: 'Apoplejía, pérdida visual que avanza, meningitis por fuga de líquido, vía aérea comprometida o insuficiencia cardiaca.',
    criterios_tips_general: 'Endocrinología en todo tumor productor. Neurocirugía con experiencia si hay compresión, resistencia o acromegalia. Psiquiatría antes de tocar un antipsicótico.',
    criterios_trasplante_general: 'Al alta: dosis total de cabergolina por semana, fecha de la prolactina o la IGF-1, fecha de la resonancia y del ecocardiograma, y signos de alarma por escrito.',
    prevencion: '<strong>Preguntar por fármacos y embarazo antes de la resonancia.</strong> <strong>Avisar a la familia</strong> de los impulsos con cabergolina. <strong>Anticoncepción de barrera</strong> al iniciar si no desea embarazo. <strong>IGF-1 en toda masa de la hipófisis.</strong>'
  }
};

export const compCites = {
  'Prolactina alta: por dónde empezar': { fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1, 2, 3], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1] },
  'Prolactina alta por medicamentos': { fisiopatologia: [1, 5], epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 5], tx_farmacologico: [1, 5] },
  'Prolactinoma pequeño': { epidemiologia: [2], criterios_dx: [1, 3], laboratorio: [1], tx_medico: [1, 3, 4], tx_farmacologico: [1, 3], criterios_tips: [2], criterios_trasplante: [1, 3], pronostico: [2] },
  'Prolactinoma grande': { epidemiologia: [2], criterios_dx: [1], laboratorio: [1, 2], tx_medico: [3], tx_farmacologico: [1, 3], criterios_trasplante: [3], pronostico: [2] },
  'Cuando la cabergolina no basta': { definicion: [2], epidemiologia: [2], criterios_dx: [2, 3], laboratorio: [4], tx_medico: [2, 3], tx_farmacologico: [1, 2], pronostico: [2] },
  'Seguridad de la cabergolina': { fisiopatologia: [1, 3], epidemiologia: [3, 6], clinica: [3], criterios_dx: [6], laboratorio: [1, 3, 6], tx_medico: [3, 6], tx_farmacologico: [3, 6], criterios_uci: [3] },
  'Cuándo suspender la cabergolina': { epidemiologia: [2], factores_riesgo: [2, 3], criterios_dx: [1, 3, 4], laboratorio: [1, 3], tx_medico: [2, 3], tx_farmacologico: [2, 3], criterios_tips: [1, 4], pronostico: [1] },
  'Prolactinoma, embarazo y lactancia': { fisiopatologia: [1], epidemiologia: [1, 2], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [2], criterios_trasplante: [1, 2], pronostico: [2] },
  'Prolactina alta en el hombre y en la menopausia': { fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [1, 2], laboratorio: [2], tx_medico: [2, 3], tx_farmacologico: [3], criterios_uci: [2] },
  'Acromegalia: sospecha y diagnóstico': { definicion: [7], fisiopatologia: [8, 11], epidemiologia: [11], factores_riesgo: [11], clinica: [11], criterios_dx: [7, 8, 11], laboratorio: [8, 11], dx_diferencial: [11], tx_medico: [7], tx_farmacologico: [7, 10], criterios_trasplante: [11], pronostico: [12] },
  'Acromegalia: cirugía y control posterior': { definicion: [7, 9, 10], fisiopatologia: [8, 10], epidemiologia: [9], criterios_dx: [7, 8], laboratorio: [8, 9], dx_diferencial: [8, 9], tx_medico: [12], tx_farmacologico: [7, 9], criterios_trasplante: [8] },
  'Acromegalia: tratamiento con fármacos': { definicion: [7, 9], fisiopatologia: [10], epidemiologia: [9], factores_riesgo: [10], criterios_dx: [7, 9], laboratorio: [7, 8, 10], tx_medico: [7], tx_farmacologico: [7, 9, 10], criterios_tips: [9, 10], criterios_trasplante: [7, 8] },
  'Acromegalia: radioterapia y enfermedad que persiste': { definicion: [7, 9], epidemiologia: [9], criterios_dx: [7, 9], laboratorio: [7, 8], tx_medico: [7], tx_farmacologico: [9, 10], pronostico: [9] },
  'Acromegalia: corazón y apnea': { epidemiologia: [12], criterios_dx: [12], laboratorio: [10, 12], tx_medico: [12], tx_farmacologico: [12], criterios_tips: [12], criterios_trasplante: [12], pronostico: [12] },
  'Acromegalia: glucosa, hueso y colon': { epidemiologia: [12], factores_riesgo: [12], criterios_dx: [12], laboratorio: [12], tx_medico: [7, 8, 12], tx_farmacologico: [12], criterios_tips: [12], criterios_trasplante: [7, 12] },
  'Acromegalia y embarazo': { fisiopatologia: [7, 11], criterios_dx: [7, 11], laboratorio: [7], tx_medico: [7], tx_farmacologico: [7] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'El anillo de boda ya no le entra', p: 'Acromegalia', desc: 'Pedir IGF-1 y una foto de hace diez años.' },
  { s: 'Túnel del carpo en ambas manos, ronquido y sudor', p: 'Acromegalia', desc: 'Cada dato es común; juntos, no tanto.' },
  { s: 'Dejó de reglar al empezar risperidona', p: 'Prolactina por fármaco', desc: 'Hablar con psiquiatría antes de cambiar nada.' },
  { s: 'Hombre con testosterona y LH bajas', p: 'Prolactinoma', desc: 'Medir prolactina antes de recetar testosterona.' },
  { s: 'Tumor de 4 cm con prolactina de 60', p: 'Lectura falsamente baja o tallo comprimido', desc: 'Repetir con la muestra diluida.' },
  { s: 'Prolactina de 80 sin ningún síntoma', p: 'Macroprolactina', desc: 'Pedirla antes de la resonancia.' },
  { s: 'Agua clara por la nariz con cabergolina', p: 'Fuga de líquido cefalorraquídeo', desc: 'Neurocirugía urgente: riesgo de meningitis.' },
  { s: 'Empezó a apostar hace unos meses', p: 'Efecto de la cabergolina', desc: 'Reducir o suspender. Preguntar sin juzgar.' }
];

export const escalaRefs = {
  'Prolactina alta: qué puede ser (calculadora disponible)': [1, 2],
  'IGF-1 y curva de glucosa (calculadora disponible)': [8, 11],
  'Cabergolina: vigilancia (calculadora disponible)': [1, 3, 6]
};
export const escalaCalc = {
  'Prolactina alta: qué puede ser (calculadora disponible)': 'prolactinaAlta',
  'IGF-1 y curva de glucosa (calculadora disponible)': 'igf1Acromegalia',
  'Cabergolina: vigilancia (calculadora disponible)': 'cabergolinaVigilancia'
};

export const compGroups = [
  { title: 'Prolactina alta', items: ['Prolactina alta: por dónde empezar', 'Prolactina alta por medicamentos', 'Prolactinoma pequeño', 'Prolactinoma grande'] },
  { title: 'El tratamiento de la prolactina', items: ['Cuando la cabergolina no basta', 'Seguridad de la cabergolina', 'Cuándo suspender la cabergolina', 'Prolactinoma, embarazo y lactancia', 'Prolactina alta en el hombre y en la menopausia'] },
  { title: 'Acromegalia', items: ['Acromegalia: sospecha y diagnóstico', 'Acromegalia: cirugía y control posterior', 'Acromegalia: tratamiento con fármacos', 'Acromegalia: radioterapia y enfermedad que persiste'] },
  { title: 'Lo que daña la acromegalia', items: ['Acromegalia: corazón y apnea', 'Acromegalia: glucosa, hueso y colon', 'Acromegalia y embarazo'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cuatro grupos. Si solo hay tiempo para dos: «Prolactina alta: por dónde empezar» y «Acromegalia: sospecha y diagnóstico».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero la hormona, después la imagen. Una prolactina o una IGF-1 bien pedidas orientan más que una resonancia temprana.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Ordenar el problema' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: '¿Qué hormona sobra?', color: '#7a5a4a', target: 'definicion' },
  branches: [
    { title: 'Prolactina', sub: 'Reglas, deseo, leche', color: '#7a4a63', target: 'diagnostico', leaves: [
      { title: 'Hay otra causa', sub: 'Fármaco, embarazo, tiroides', color: '#a8562a', target: 'complicaciones' },
      { title: 'Es un tumor', sub: 'Cabergolina primero', color: '#7a4a63', target: 'complicaciones' }
    ] },
    { title: 'Hormona de crecimiento', sub: 'Anillo, zapato, ronquido', color: '#5d5678', target: 'diagnostico', leaves: [
      { title: 'IGF-1 más de 1.3 veces', sub: 'Cirugía primero', color: '#5d5678', target: 'complicaciones' },
      { title: 'IGF-1 dudosa', sub: 'Curva de glucosa', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: '¿Toca el quiasma?', sub: 'Campos visuales', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Pierde visión', sub: 'Valoración el mismo día', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 11], laboratorio: [1, 2, 3, 7], no_invasivos: [6, 7, 8, 12], imagen: [7, 11] };
export const clasificacionCite = [1, 7, 8];
export const seguimientoCite = [3, 9, 12];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const tramo = (i, cifra, t, s, color) => {
  const y = 8 + i * 72;
  return `
  <rect x="4" y="${y}" width="118" height="62" rx="8" fill="${color}" opacity="0.3" stroke="${color}" stroke-width="2"/>
  <text x="63" y="${y + 38}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${cifra}</text>
  <rect x="130" y="${y}" width="346" height="62" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="144" y="${y + 26}" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="144" y="${y + 47}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
};
const caja = (x, y, w, t, l1, l2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="84" rx="8" fill="${color}" opacity="0.18" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + w / 2}" y="${y + 49}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${l1}</text>
  <text x="${x + w / 2}" y="${y + 69}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${l2}</text>`;
export const figuras = {
  'leer-prolactina': {
    titulo: 'Qué sugiere cada cifra de prolactina',
    fuente: 'Endocrine Society, 2011 (dibujo propio). En ng/mL.',
    html: `<svg viewBox="0 0 480 336" role="img" aria-labelledby="prl-title prl-desc">
      <title id="prl-title">Interpretación de la prolactina en nanogramos por mililitro</title>
      <desc id="prl-desc">De 25 a 100: fármaco, tallo comprimido o tumor pequeño. De 100 a 250: zona intermedia. Más de 250: casi siempre prolactinoma. Más de 500: prolactinoma grande. Un tumor grande con cifra baja obliga a diluir la muestra.</desc>
      ${tramo(0, '25 a 100', 'Fármaco, tallo o tumor pequeño', 'También embarazo, tiroides y riñón', VERDE)}
      ${tramo(1, '100 a 250', 'Zona intermedia', 'Tumor pequeño, risperidona o metoclopramida', AMBAR)}
      ${tramo(2, 'Más de 250', 'Casi siempre prolactinoma', 'Resonancia y campos visuales', ROJO)}
      ${tramo(3, 'Más de 500', 'Prolactinoma grande', 'Mide más de 10 mm', MORADO)}
      <text x="240" y="322" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">¿Tumor grande y cifra baja? Diluir la muestra</text>
    </svg>`
  },
  'leer-igf1': {
    titulo: 'Acromegalia: de la sospecha a la confirmación',
    fuente: '14.º Consenso de Acromegalia, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="igf-title igf-desc">
      <title id="igf-title">Ruta diagnóstica de la acromegalia</title>
      <desc id="igf-desc">Ante la sospecha se mide IGF-1 con el límite para la edad. Si es mayor de 1.3 veces el límite y el cuadro es típico, se confirma y se pide resonancia. Si es dudosa, se repite y se hace curva de glucosa: si la hormona de crecimiento no baja de 0.4 microgramos por litro, o de 0.2 con índice de masa corporal de 25 o más, apoya el diagnóstico.</desc>
      ${caja(90, 6, 300, 'IGF-1 para la edad', 'Anillo, zapato, cara, ronquido', 'o cualquier masa de la hipófisis', AZUL)}
      <path d="M170 92 L120 122" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      <path d="M310 92 L360 122" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      ${caja(4, 126, 230, 'Más de 1.3 veces', 'y cuadro típico:', 'confirmada', ROJO)}
      ${caja(246, 126, 230, 'Dudosa', 'Repetir y hacer', 'curva de glucosa', AMBAR)}
      <path d="M119 212 L119 278" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      <path d="M361 212 L361 278" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      <text x="350" y="250" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">La GH no baja de</text>
      ${caja(4, 282, 230, 'Resonancia', 'y centro con', 'experiencia', VERDE)}
      ${caja(246, 282, 230, '0.4 µg/L', '0.2 si el IMC es 25 o más:', 'apoya acromegalia', MORADO)}
    </svg>`
  }
};
