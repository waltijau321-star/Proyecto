// topics/insuficiencia-suprarrenal/content.js - Insuficiencia suprarrenal y crisis addisoniana en el adulto.
// Fuentes (los números son los de bibliografia[]), todas leídas:
//   [1] Endocrine Society 2016, insuficiencia primaria (dosis de crisis y de enfermedad en la tabla 3).   [2] Endocrine Society 2016, hipopituitarismo.
//   [3] ESE/Endocrine Society 2024, insuficiencia por corticoides (tablas 3 a 9).   [4] Crisis suprarrenal, revisión 2019.
//   [5] Causa autoinmune.   [6] Enfermo crítico.   [7] Surviving Sepsis 2026 (recomendación 79, página 46).   [8] Tuberculosis suprarrenal.
//   [9] Hipofisitis por inmunoterapia.   [10] Opioides.   [11] Embarazo.
// Decisiones:
//   - Tres juegos de cortes de cortisol, uno por guía, sin mezclarlos: [1] menos de 5 µg/dL (140 nmol/L); [2] menos de 3 y más de 15; [3] menos de 5
//     (150 nmol/L) y más de 10 (300). [1] dice expresamente que el corte para descartar se discute (de 10.3 a 17 según el estudio).
//   - Fiebre en casa: [1] duplica con 38 °C y triplica con 39 °C (insuficiencia con reemplazo); [3] sube a 40 mg al día (quien toma corticoides).
//   - Parto: [1] empieza el esquema de cirugía mayor en la fase activa; [11] lo dice «tras el inicio del segundo periodo». Aquí la guía.
//   - El descenso de corticoides ya tiene calculadora general (`descensoCorticoides`): se nombra, no se repite.
//   - La guía perioperatoria británica 2020 no se pudo leer; las dosis de cirugía salen de [1] y [3].
//   - Sin cita, por criterio clínico: avisos de «Cuándo es urgente», cálculo del sodio, qué hacer sin ACTH sintética ni fludrocortisona, y lo marcado
//     en el resumen para revisión médica.

export const meta = {
  id: 'insuficiencia-suprarrenal',
  titulo: 'Insuficiencia suprarrenal y crisis addisoniana',
  accent: '#8a5a2b'
};

export const definicionText = `<p style="margin:0 0 14px;">El cuerpo no produce el <strong>cortisol</strong> que necesita. Puede fallar la glándula suprarrenal (<strong>primaria</strong> o enfermedad de Addison), la hipófisis (<strong>secundaria</strong>) o estar todo apagado por <strong>tomar corticoides</strong>.</p>
<p style="margin:0 0 14px;">Avanza despacio, con cansancio, mareo y pérdida de peso que nadie relaciona. Luego llega una infección, el cuerpo pide más cortisol, no lo hay y aparece la <strong>crisis</strong>: hipotensión que no cede con líquidos.</p>
<p style="margin:0;">Si la sospechas, <strong>trata primero y confirma después</strong>: hidrocortisona 100 mg y solución salina. Una dosis de más casi no daña; una de menos puede matar.</p>`;
export const definicionCite = [1, 3, 4];

export const bibliografia = [
  'Bornstein SR, Allolio B, Arlt W, Barthel A, Don-Wauchope A, Hammer GD, et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(2):364-389. doi:10.1210/jc.2015-1710',
  'Fleseriu M, Hashim IA, Karavitaki N, Melmed S, Murad MH, Salvatori R, et al. Hormonal Replacement in Hypopituitarism in Adults: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(11):3888-3921. doi:10.1210/jc.2016-2118',
  'Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-1683. doi:10.1210/clinem/dgae250',
  'Dineen R, Thompson CJ, Sherlock M. Adrenal crisis: prevention and management in adult patients. Ther Adv Endocrinol Metab. 2019;10:2042018819848218. doi:10.1177/2042018819848218',
  'Wolff ASB, Kucuka I, Oftedal BE. Autoimmune primary adrenal insufficiency -current diagnostic approaches and future perspectives. Front Endocrinol (Lausanne). 2023;14:1285901. doi:10.3389/fendo.2023.1285901',
  'Sobolewska J, Dzialach L, Kuca P, Witek P. Critical illness-related corticosteroid insufficiency (CIRCI) - an overview of pathogenesis, clinical presentation and management. Front Endocrinol (Lausanne). 2024;15:1473151. doi:10.3389/fendo.2024.1473151',
  'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1',
  'Lindh JD, Patrova J, Rushworth RL, Mannheimer B, Falhammar H. Tuberculosis of Adrenal Glands-A Population-based Case-control Study. J Endocr Soc. 2023;7(5):bvad047. doi:10.1210/jendso/bvad047',
  'Patel N, Hirwa K, Gardner G, Pearce K, Jeffery J, Iqbal F, et al. Immune checkpoint inhibitor induced hypophysitis: a specific disease of corticotrophs? Endocr Connect. 2024;13(11). doi:10.1530/EC-24-0223',
  'Patel E, Ben-Shlomo A. Opioid-induced adrenal insufficiency: diagnostic and management considerations. Front Endocrinol (Lausanne). 2024;14:1280603. doi:10.3389/fendo.2023.1280603',
  'Green D, Dineen R, O’Reilly MW, Sherlock M. Fertility and pregnancy in adrenal insufficiency. Endocr Connect. 2024;13(2). doi:10.1530/EC-23-0088'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Insuficiencia crónica: lo que se pasa por alto',
      tituloB: 'Crisis: lo que no puede esperar',
      compensada: 'Cansancio, poco apetito, pérdida de peso, mareo al levantarse y antojo de sal. Si falla la suprarrenal, <strong>piel y encías se oscurecen</strong>, sobre todo en pliegues, cicatrices y areolas. Sodio bajo; potasio alto solo en la primaria.',
      descompensada: '<strong>Hipotensión</strong> desproporcionada a la causa, con vómito, dolor abdominal que imita un abdomen agudo, fiebre, cansancio extremo o confusión. Mejora poco con líquidos y vasopresores hasta que recibe hidrocortisona.'
    },
    laboratorio: [
      { prueba: 'Cortisol de la mañana', utilidad: 'Entre las 6 y las 10. Una muestra tomada a cualquier hora no sirve para descartar.' },
      { prueba: 'ACTH, en la misma toma', utilidad: 'Más del doble del límite alto: falla la suprarrenal. Baja o normal con cortisol bajo: falla la hipófisis o hay corticoides.' },
      { prueba: 'Estimulación con 250 µg de ACTH sintética', utilidad: 'Cortisol a los 30 o 60 minutos. Un pico menor de 18 µg/dL (500 nmol/L) confirma. El corte depende del método del laboratorio.' },
      { prueba: 'Renina y aldosterona', utilidad: 'En la primaria. Renina alta con aldosterona baja o normal: falta mineralocorticoide. Puede ser lo primero que se altera.' },
      { prueba: 'Sodio, potasio, glucosa, calcio y creatinina', utilidad: 'Sodio bajo es lo más común. La glucosa baja es rara en el adulto; el calcio alto, también.' },
      { prueba: 'Anticuerpos contra 21-hidroxilasa', utilidad: 'Confirman la causa autoinmune y ahorran la tomografía.' }
    ],
    no_invasivos: [
      { metodo: 'Presión acostado y de pie', interpretacion: 'Una caída al levantarse apoya falta de volumen y de mineralocorticoide.', cutoff: 'Repetir en cada consulta' },
      { metodo: 'Piel, encías y cicatrices', interpretacion: 'Comparar con el tono de su familia. La pigmentación solo ocurre en la primaria.', cutoff: 'Su ausencia no descarta' },
      { metodo: 'Lista completa de medicamentos', interpretacion: 'Corticoides en pastilla, inhalados, inyectados en articulaciones, cremas y gotas; opioides; inmunoterapia.', cutoff: 'También remedios sin receta' }
    ],
    imagen: [
      { modalidad: 'Tomografía de suprarrenales', hallazgos: 'En la primaria con anticuerpos negativos: busca tuberculosis, hongos, metástasis o hemorragia.' },
      { modalidad: 'Resonancia de hipófisis', hallazgos: 'En la secundaria sin uso de corticoides, y siempre con cefalea o pérdida de visión.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas. <strong>¿Es una crisis?</strong> Entonces se trata sin esperar. <strong>¿Dónde está la falla?</strong> En la suprarrenal faltan cortisol y aldosterona, y la ACTH sube. En la hipófisis falta solo el cortisol, y la ACTH está baja o «normal». Con corticoides pasa lo mismo que en la hipófisis, y es la causa que más verás.',
    escalas: [
      { nombre: '¿Es una crisis suprarrenal? (calculadora disponible)', componentes: 'Hipotensión · vómito, fiebre, fatiga o confusión · riesgo previo', formula: 'Hipotensión más un dato, según la guía de 2024.', interpretacion: 'El laboratorio apoya, pero no hace falta para tratar.' },
      { nombre: 'Leer cortisol y ACTH (calculadora disponible)', componentes: 'Contexto · cortisol de la mañana · ACTH · pico tras estímulo', formula: 'Cada contexto usa los cortes de su guía.', interpretacion: 'Lo que queda en medio pide prueba de estímulo o repetir.' },
      { nombre: 'Dosis en enfermedad o cirugía (calculadora disponible)', componentes: 'Dosis diaria de hidrocortisona · situación', formula: 'Doble, triple o inyección.', interpretacion: 'Para quien ya recibe reemplazo. Quien toma corticoides por otra enfermedad usa la calculadora general «Descenso de corticoides».' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Crisis: reconocerla', color: '#8c2e3a',
      definicion: 'Falta aguda de cortisol ante una necesidad mayor. Es un diagnóstico <strong>clínico</strong>: no espera al laboratorio.',
      fisiopatologia: 'Sin cortisol, los vasos responden mal a la adrenalina. En la primaria falta además aldosterona: se pierden sal y agua, y sube el potasio. Por eso sus crisis suelen ser peores.',
      epidemiologia: 'Cada año la sufren cerca de 8 de cada 100 personas con insuficiencia suprarrenal. A menudo es la primera manifestación.',
      factores_riesgo: ['Crisis previa: riesgo unas 3 veces mayor', 'Más de 65 años', 'Otras enfermedades, como diabetes o asma', 'Falla primaria', 'Suspender o bajar corticoides', 'No tener plan ni inyección en casa'],
      clinica: 'Choque desproporcionado a la causa, debilidad extrema, vómito, dolor abdominal con defensa, fiebre, somnolencia o confusión.',
      criterios_dx: '<strong>Hipotensión o choque</strong> más al menos uno: náusea o vómito, fatiga intensa, fiebre, alteración de la conciencia. Otra definición usa sistólica menor de 100, o 20 menos que la habitual, que mejora en 1 hora con hidrocortisona.',
      laboratorio: 'Apoya, no es requisito: <strong>sodio bajo, potasio alto</strong> (primaria), glucosa baja, creatinina alta, calcio alto, eosinófilos o linfocitos altos. Un potasio normal no la descarta.',
      dx_diferencial: 'Sepsis, abdomen agudo, hemorragia, infarto, gastroenteritis. Puede coexistir con cualquiera: la infección suele ser el detonante.',
      tx_medico: 'Pensar en ella ante todo choque que no responde. Buscar tarjeta, brazalete, cicatrices, piel oscura y cajas de medicamentos.',
      tx_farmacologico: 'Ante la duda, <strong>hidrocortisona 100 mg IV o IM ya</strong>. Si después se descarta, una exposición tan corta es segura.',
      criterios_uci: 'Choque, alteración de la conciencia, potasio con cambios en el electrocardiograma, sodio muy bajo o glucosa baja que recurre.',
      criterios_tips: 'Pregunta clave en urgencias: <strong>«¿ha tomado, inhalado o le han inyectado cortisona en los últimos meses?»</strong>.',
      criterios_trasplante: 'Al salir: endocrinología, plan escrito y revisión de qué se pudo evitar.',
      pronostico: 'Tratada a tiempo, la mortalidad en el hospital es baja. Lo que mata es el retraso.',
      algoritmo: ['Hipotensión sin explicación clara', '¿Vómito, fiebre, fatiga o confusión?', '¿Corticoides, Addison, hipófisis, cáncer?', 'Muestra de cortisol y ACTH', 'Hidrocortisona 100 mg', 'Solución salina']
    },
    {
      nombre: 'Crisis: tratarla ya', color: '#8c2e3a',
      figura: 'crisis-hora',
      definicion: 'Tres cosas a la vez: hidrocortisona, solución salina y tratar el detonante.',
      fisiopatologia: 'A más de 50 mg al día, la hidrocortisona también actúa como aldosterona. Por eso la fludrocortisona no se necesita en la fase aguda.',
      clinica: 'Debe mejorar pronto: la presión en cerca de 1 hora y los síntomas en unas 2. Si no mejora, buscar otra causa de choque.',
      criterios_dx: 'Tomar <strong>cortisol y ACTH antes</strong> de la primera dosis solo si no retrasa nada. La confirmación formal se hace después, ya estable.',
      laboratorio: 'Sodio, potasio, glucosa, creatinina, biometría y estudios de la infección. Repetir electrolitos seguido: <strong>el sodio puede subir demasiado rápido</strong>.',
      dx_diferencial: 'Choque séptico, hemorrágico, cardiogénico o anafiláctico. No son excluyentes.',
      tx_medico: '<strong>Solución salina al 0.9 %, 1 litro en la primera hora</strong>, o glucosada al 5 % en salina si hay hipoglucemia. Luego según respuesta, a menudo 4 a 6 litros en 24 horas. Menos volumen y más vigilancia en corazón o riñón enfermos y en mayores.',
      tx_farmacologico: '<strong>Hidrocortisona 100 mg IV</strong> (IM si no hay vena), después <strong>200 mg en 24 horas</strong> en infusión, o 50 mg cada 6 horas. Al día siguiente, 100 mg si va bien. Sin hidrocortisona: prednisolona; dexametasona, al final. Tromboprofilaxis.',
      criterios_uci: 'Todas requieren vigilancia estrecha. Terapia intensiva si persiste el choque, hay coma, arritmia o insuficiencia respiratoria.',
      criterios_tips: '<strong>No esperar el cortisol para tratar.</strong> Y no dar levotiroxina antes que el corticoide: acelera la destrucción del cortisol y empeora la crisis.',
      criterios_trasplante: 'Estable: bajar a la dosis oral en 24 a 72 horas. En la primaria, iniciar fludrocortisona cuando la hidrocortisona baje de 50 mg al día.',
      pronostico: 'La respuesta suele ser rápida y llamativa.',
      algoritmo: ['Hidrocortisona 100 mg IV o IM', 'Salina 1 L en 1 hora', 'Glucosa si está baja', '200 mg en 24 h', 'Tratar el detonante', 'Vigilar sodio y potasio', 'Bajar en 1 a 3 días']
    },
    {
      nombre: 'Qué la desencadenó', color: '#a8562a',
      definicion: 'Casi siempre hay un detonante. Encontrarlo trata la crisis de hoy y evita la siguiente.',
      epidemiologia: 'La gastroenteritis explica cerca de una de cada tres crisis: además de enfermar, impide absorber la pastilla. Le siguen las infecciones con fiebre.',
      factores_riesgo: ['Vómito o diarrea', 'Infección con fiebre', 'Cirugía, trauma o parto', 'Procedimiento dental o colonoscopia', 'Duelo o estrés emocional intenso', 'Olvidar o suspender las pastillas', 'Fármaco nuevo'],
      clinica: 'Interroga las últimas 48 horas: dosis tomadas, vomitadas u olvidadas, fiebre, procedimientos y medicamentos nuevos.',
      criterios_dx: 'Pregunta por tres grupos de fármacos: <strong>los que aceleran la destrucción del cortisol</strong> (rifampicina, fenitoína, carbamazepina, fenobarbital, hierba de San Juan), la <strong>levotiroxina</strong> recién iniciada y los que <strong>bloquean su producción</strong> (ketoconazol, etomidato).',
      laboratorio: 'Buscar infección digestiva, urinaria, respiratoria o sepsis, con los estudios de cada una. En todos: sodio, potasio, glucosa, urea y creatinina.',
      dx_diferencial: 'Mala técnica de la inyección, frasco caducado o dosis de reemplazo insuficiente desde antes.',
      tx_medico: 'Tratar la causa y revisar con la persona qué hizo y qué haría la próxima vez.',
      tx_farmacologico: 'Con un inductor como la rifampicina, <strong>aumentar la dosis de reemplazo desde que se inicia</strong>, con endocrinología.',
      criterios_uci: 'Sepsis, abdomen quirúrgico o hemorragia como detonante.',
      criterios_tips: 'El estrés emocional también cuenta: en un estudio apareció en 3 de cada 10 crisis. Decir que «no influye» es un error.',
      criterios_trasplante: 'Dejar anotado el detonante en el expediente y en el plan escrito.',
      pronostico: 'Quien ya tuvo una crisis es quien más riesgo tiene de otra.',
      algoritmo: ['¿Vomitó la pastilla?', '¿Fiebre o infección?', '¿Procedimiento o golpe?', '¿Dejó de tomarla?', '¿Fármaco nuevo?', '¿Duelo o estrés?', 'Corregir el plan']
    },
    {
      nombre: 'Confirmar: cortisol y ACTH', color: '#3d5a73',
      figura: 'cortes-cortisol',
      definicion: 'Fuera de la urgencia, se confirma con una muestra de la mañana y, si hace falta, con la prueba de estímulo.',
      fisiopatologia: 'El cortisol sube al amanecer y baja en la noche. Viaja unido a proteínas: si cambian, cambia la cifra sin que cambie la función.',
      factores_riesgo: ['Diabetes tipo 1, tiroiditis, vitíligo, anemia perniciosa', 'Tuberculosis o VIH', 'Cáncer con metástasis', 'Anticoagulación o síndrome antifosfolípido', 'Cirugía, radiación o tumor de hipófisis', 'Corticoides u opioides por meses'],
      clinica: 'Pídela ante pérdida de peso con mareo, hiponatremia sin causa, hipotensión que recurre, piel más oscura o hipoglucemias nuevas en un diabético tipo 1.',
      criterios_dx: '<strong>Suprarrenal</strong>: cortisol menor de 5 µg/dL con ACTH de más del doble. <strong>Hipófisis</strong>: menor de 3 la apoya, mayor de 15 la hace poco probable. <strong>Prueba de estímulo</strong>: pico menor de 18 µg/dL a los 30 o 60 minutos confirma.',
      laboratorio: 'Cortisol y ACTH juntos, antes de la dosis de la mañana. Si ya toma hidrocortisona, esperar <strong>18 a 24 horas</strong> desde la última; más con otros corticoides.',
      dx_diferencial: '<strong>Cifra alta engañosa</strong>: estrógenos orales y embarazo. <strong>Cifra baja engañosa</strong>: albúmina baja, cirrosis, síndrome nefrótico, enfermedad grave.',
      tx_medico: 'Pedir al laboratorio su propio corte: los métodos no miden igual.',
      tx_farmacologico: 'Si está enfermo o el resultado tarda, <strong>tratar mientras se confirma</strong>. La prueba puede hacerse después, suspendiendo el corticoide con vigilancia.',
      criterios_uci: 'Si aparece hipotensión o vómito durante el estudio, se convierte en crisis: tratar.',
      criterios_tips: 'Sin ACTH sintética disponible, un cortisol claramente bajo con ACTH muy alta basta para tratar. Lo dudoso se repite o se envía.',
      criterios_trasplante: 'Con el diagnóstico hecho, buscar la causa siempre.',
      pronostico: 'La mitad tarda más de 6 meses en recibir el diagnóstico, y muchos llegan a él por una hospitalización.',
      algoritmo: ['¿Está grave? Tratar', 'Cortisol y ACTH, 6 a 10 h', 'Claramente bajo: tratar', 'Claramente alto: buscar otra causa', 'En medio: prueba de estímulo', 'Buscar la causa']
    },
    {
      nombre: '¿Suprarrenal, hipófisis o corticoides?', color: '#3d5a73',
      figura: 'nivel-falla',
      definicion: 'La <strong>ACTH</strong> dice dónde está la falla. De eso dependen el tratamiento y la búsqueda de la causa.',
      fisiopatologia: 'La aldosterona obedece a la renina y al potasio, no a la hipófisis. Por eso se conserva en la secundaria y en la de corticoides.',
      factores_riesgo: ['Primaria: autoinmunidad, tuberculosis, metástasis', 'Secundaria: tumor, cirugía o radiación de hipófisis', 'Por corticoides: más de 3 a 4 semanas de uso'],
      clinica: '<strong>Primaria</strong>: piel oscura, antojo de sal, mareo intenso al pararse. <strong>Secundaria</strong>: piel pálida, cefalea, visión lateral reducida, menstruación ausente, poco deseo. <strong>Por corticoides</strong>: cara redonda, moretones, músculos débiles y, aun así, falta de cortisol propio.',
      criterios_dx: 'Cortisol bajo con <strong>ACTH de más del doble del límite: primaria</strong>. Con <strong>ACTH baja o normal: secundaria</strong> o por corticoides. Una ACTH alta con cortisol aún normal puede ser una primaria que empieza.',
      laboratorio: 'Primaria: renina, aldosterona y anticuerpos contra 21-hidroxilasa. Secundaria: T4 libre, prolactina y demás hormonas de la hipófisis.',
      dx_diferencial: 'La hiponatremia de la secundaria es <strong>idéntica a la del SIADH</strong>. Antes de aceptar ese diagnóstico, medir cortisol.',
      tx_medico: 'Primaria: sal libre en la dieta. Secundaria: estudiar y corregir los otros ejes, en orden.',
      tx_farmacologico: 'Cortisol en las tres. <strong>Fludrocortisona solo en la primaria.</strong>',
      criterios_uci: 'Cefalea súbita con pérdida de visión: apoplejía de hipófisis.',
      criterios_tips: 'Potasio alto apunta a la suprarrenal. Potasio normal con sodio bajo es compatible con cualquiera de las tres.',
      criterios_trasplante: 'Primaria: tiroides, glucosa y vitamina B12 cada año. Secundaria: vigilar los demás ejes.',
      pronostico: 'La primaria y muchas secundarias son para toda la vida. La de corticoides suele recuperarse.',
      algoritmo: ['¿Usa corticoides?', 'Medir ACTH', 'Alta: suprarrenal', 'Baja o normal: hipófisis', 'Renina y aldosterona, o resonancia', 'Definir si lleva fludrocortisona']
    },
    {
      nombre: 'Enfermedad de Addison autoinmune', color: '#8a5a2b',
      definicion: 'Las defensas destruyen la corteza suprarrenal. Es la causa principal de falla primaria en países occidentales: hasta 9 de cada 10 casos.',
      fisiopatologia: 'El blanco es la enzima 21-hidroxilasa. Los anticuerpos pueden aparecer años antes; cerca de 30 % de quienes los tienen enferma en 5 años.',
      epidemiologia: 'Rara: 100 a 140 casos por millón. Más de 60 % tiene otra enfermedad autoinmune.',
      factores_riesgo: ['Tiroiditis o enfermedad de Graves', 'Diabetes tipo 1', 'Vitíligo', 'Gastritis autoinmune y anemia perniciosa', 'Menopausia antes de los 40', 'Familiar con Addison'],
      clinica: 'Cansancio, pérdida de peso, mareo, dolor abdominal, antojo de sal y <strong>piel oscura</strong> en pliegues, cicatrices, nudillos y encías. En mujeres, menos vello y menos deseo.',
      criterios_dx: 'Falla primaria confirmada más <strong>anticuerpos contra 21-hidroxilasa</strong> positivos. Si salen negativos: tomografía, y en el hombre, ácidos grasos de cadena muy larga por adrenoleucodistrofia.',
      laboratorio: 'Anticuerpos contra 21-hidroxilasa, renina, aldosterona, TSH, glucosa o HbA1c, biometría, vitamina B12 y anticuerpos de enfermedad celíaca.',
      dx_diferencial: 'Tuberculosis, metástasis, hemorragia, anorexia nerviosa, depresión, cáncer oculto.',
      tx_medico: 'Reemplazo de por vida, sal libre y educación desde el primer día.',
      tx_farmacologico: 'Hidrocortisona <strong>15 a 25 mg al día</strong> en 2 o 3 tomas, más fludrocortisona 0.05 a 0.1 mg por la mañana.',
      criterios_uci: 'Vómito que no deja tomar las pastillas, aunque la presión aún sea normal.',
      criterios_tips: 'Tiroiditis más Addison: <strong>primero el corticoide, después la levotiroxina</strong>. Una TSH poco elevada puede deberse a la falta de cortisol: repetirla ya con reemplazo.',
      criterios_trasplante: 'Cada año: tiroides, glucosa, vitamina B12 y preguntar por la menstruación.',
      pronostico: 'Con tratamiento se lleva una vida activa, aunque persisten cansancio y riesgo de crisis.',
      algoritmo: ['Cortisol bajo, ACTH alta', 'Anticuerpos 21-hidroxilasa', 'Positivos: buscar otras autoinmunes', 'Negativos: tomografía', 'Reemplazo doble', 'Plan de crisis']
    },
    {
      nombre: 'Tuberculosis, metástasis y hemorragia', color: '#6b5a3a',
      definicion: 'Causas de falla primaria que se ven en la tomografía. En México la tuberculosis debe buscarse siempre.',
      fisiopatologia: 'La falla aparece cuando se ha destruido más de 90 % de las dos glándulas. Por eso una lesión de un solo lado no basta.',
      factores_riesgo: ['Tuberculosis previa o contacto', 'VIH', 'Histoplasmosis, paracoccidioidomicosis, citomegalovirus', 'Cáncer de pulmón, mama, colon; melanoma, linfoma', 'Sepsis grave, sobre todo meningococo', 'Anticoagulantes o síndrome antifosfolípido', 'Hemocromatosis o amiloidosis'],
      clinica: '<strong>Infección</strong>: fiebre, pérdida de peso, tos, ganglios. <strong>Hemorragia</strong>: dolor súbito en flanco o abdomen, hipotensión y caída de hemoglobina en alguien anticoagulado o séptico.',
      criterios_dx: 'Falla primaria con anticuerpos negativos lleva a <strong>tomografía</strong>. En la tuberculosis hay crecimiento de los dos lados en 9 de cada 10. Después se encogen y calcifican, así que un tamaño normal no la descarta.',
      laboratorio: 'Dirigido a lo que destruye la glándula: tuberculosis, VIH, sífilis, citomegalovirus y hongos de la zona. Si hubo hemorragia, coagulación y anticuerpos antifosfolípidos. Hierro si se sospecha hemocromatosis.',
      dx_diferencial: 'Incidentaloma sin función, feocromocitoma, linfoma. <strong>Descartar feocromocitoma antes de cualquier biopsia.</strong>',
      tx_medico: 'Tratar la infección o el tumor, y el déficit como cualquier primaria.',
      tx_farmacologico: 'Reemplazo completo. <strong>Con rifampicina, subir la hidrocortisona desde el inicio</strong>: destruye el cortisol y puede provocar una crisis a los pocos días de empezar el tratamiento.',
      criterios_uci: 'Hemorragia de las dos suprarrenales, sepsis por meningococo.',
      criterios_tips: 'Paciente que <strong>empeora al iniciar el tratamiento antituberculoso</strong>, con vómito e hipotensión: pensar en crisis, no solo en toxicidad del hígado.',
      criterios_trasplante: 'Al terminar la rifampicina, volver a bajar la dosis.',
      pronostico: 'La glándula casi nunca se recupera, aunque la infección se cure. En un estudio sueco la mortalidad fue 6 veces mayor si había daño suprarrenal.',
      algoritmo: ['Anticuerpos negativos', 'Tomografía', '¿Grandes, calcio, sangre?', 'Tuberculosis, VIH, hongos', '¿Cáncer conocido?', 'Reemplazo y ajuste por rifampicina']
    },
    {
      nombre: 'Hipófisis: tumor, apoplejía y posparto', color: '#5d5678',
      definicion: 'La hipófisis no manda ACTH. La suprarrenal está sana, pero sin orden.',
      factores_riesgo: ['Adenoma o craneofaringioma', 'Cirugía o radiación de la hipófisis', 'Hemorragia grave en el parto (Sheehan)', 'Traumatismo de cráneo', 'Sarcoidosis, histiocitosis, hipofisitis', 'Hemorragia subaracnoidea'],
      clinica: 'Cansancio, sodio bajo, piel pálida, amenorrea, falta de leche tras el parto. <strong>Apoplejía</strong>: cefalea súbita e intensa, vómito, visión doble o perdida, rigidez de cuello y confusión.',
      criterios_dx: 'Cortisol de la mañana <strong>menor de 3 µg/dL</strong> la apoya y <strong>mayor de 15</strong> la hace poco probable. Entre 3 y 15, prueba de estímulo: pico menor de 18 µg/dL. No usar un cortisol a cualquier hora.',
      laboratorio: 'ACTH, T4 libre junto con TSH, prolactina, hormonas sexuales y sodio. En la central, <strong>la TSH puede salir normal</strong>: manda la T4 libre.',
      dx_diferencial: 'Hemorragia subaracnoidea, meningitis, SIADH, depresión posparto.',
      tx_medico: 'Resonancia. Neurocirugía y oftalmología en la apoplejía: algunos se operan y otros se vigilan.',
      tx_farmacologico: 'Hidrocortisona <strong>15 a 20 mg al día</strong>, sin fludrocortisona. <strong>Apoplejía</strong>: 100 a 200 mg IV y después 2 a 4 mg por hora, o 50 a 100 mg cada 6 horas.',
      criterios_uci: 'Apoplejía con pérdida de visión, coma o hipotensión.',
      criterios_tips: 'El orden importa: <strong>corticoide primero, hormona tiroidea después</strong>. Y al dar el corticoide puede aparecer mucha orina: se destapó una diabetes insípida.',
      criterios_trasplante: 'Reevaluar todos los ejes a las 6 semanas de una cirugía y después de forma periódica.',
      pronostico: 'Tras una apoplejía, más de la mitad necesita alguna hormona de por vida.',
      algoritmo: ['ACTH baja o normal', '¿Cefalea súbita o visión?', 'Hidrocortisona', 'Resonancia', 'T4 libre y otros ejes', 'Levotiroxina al final']
    },
    {
      nombre: 'Por corticoides: la que más verás', color: '#6b4a2e',
      definicion: 'El corticoide de fuera apaga la hipófisis. Al suspenderlo, el cuerpo tarda semanas o meses en volver a producir cortisol.',
      epidemiologia: 'Al menos 1 % de la población usa corticoides por tiempo prolongado. Se altera la prueba en la mitad de quienes reciben inyecciones en articulaciones y en 1 de cada 4 con inhalados por más de un año.',
      factores_riesgo: ['Más de 3 a 4 semanas de uso', 'Dosis alta', 'Dexametasona o betametasona', 'Varias vías a la vez', 'Inyección articular en los últimos 2 meses', 'Inhalado a dosis alta, sobre todo fluticasona', 'Ritonavir, itraconazol o claritromicina'],
      clinica: 'Cansancio, náusea, dolor muscular y articular al bajar la dosis. Puede verse con cara redonda y moretones: <strong>aspecto de exceso, con falta de cortisol propio</strong>.',
      criterios_dx: 'Cortisol de la mañana: <strong>más de 10 µg/dL</strong>, eje recuperado; <strong>5 a 10</strong>, seguir igual y repetir en semanas; <strong>menos de 5</strong>, seguir y repetir en meses. Con dosis altas no se mide: saldrá bajo.',
      laboratorio: 'Cortisol de la mañana, solo cuando la dosis ya es baja (prednisona 4 a 6 mg). La prueba de estímulo no es de rutina.',
      dx_diferencial: '<strong>Síndrome de retiro</strong>: mismo malestar, con electrolitos normales y aún con dosis suficiente. <strong>Recaída de la enfermedad</strong>: suben sus propios marcadores.',
      tx_medico: 'Menos de 3 a 4 semanas de uso: se puede suspender sin descenso. Más tiempo: bajar rápido al inicio y lento al final.',
      tx_farmacologico: 'Cambiar dexametasona por prednisona o hidrocortisona. Si el retiro es insoportable, <strong>volver a la última dosis tolerada</strong> y bajar más despacio. No lleva fludrocortisona.',
      criterios_uci: 'Hipotensión, vómito o diarrea en alguien con corticoides actuales o recientes: crisis hasta demostrar lo contrario, sin importar dosis ni vía.',
      criterios_tips: 'La app ya tiene la calculadora <strong>«Descenso de corticoides»</strong>, en las generales. Pregunta por inyecciones «para la rodilla» y remedios para el dolor sin etiqueta clara.',
      criterios_trasplante: 'Si no se recupera en 1 año, endocrinología. Hasta comprobarlo, <strong>necesita cobertura en enfermedad o cirugía</strong>.',
      pronostico: 'La mayoría se recupera; puede tardar de 2 a 4 años. Los primeros meses tras suspender son los más peligrosos.',
      algoritmo: ['¿Cuánto tiempo y por qué vía?', 'Menos de 3 a 4 semanas: suspender', 'Bajar hasta 4 a 6 mg de prednisona', 'Seguir bajando o medir cortisol', 'Más de 10: suspender', 'Cobertura en estrés']
    },
    {
      nombre: 'Inmunoterapia, opioides y otros fármacos', color: '#7a4a63',
      definicion: 'Causas nuevas y poco pensadas. La pista está en la lista de medicamentos.',
      fisiopatologia: 'La inmunoterapia inflama la hipófisis y destruye las células que hacen ACTH. Los opioides frenan la señal desde el cerebro. Los azoles y el etomidato bloquean la fábrica de cortisol.',
      epidemiologia: 'Inmunoterapia: 3.9 % de 954 pacientes, con síntomas hacia los 4 meses. Opioides crónicos: 9 a 15 % en los estudios.',
      factores_riesgo: ['Ipilimumab, nivolumab, pembrolizumab', 'Opioides por más de 3 meses', 'Ketoconazol, etomidato, metirapona, mitotano', 'Megestrol', 'Inductores: rifampicina, fenitoína, carbamazepina'],
      clinica: 'Paciente con cáncer y cansancio extremo, cefalea, náusea o hiponatremia. O dolor crónico con opioides, pérdida de peso y presión baja. <strong>Se atribuye al cáncer o al dolor, y se pierde meses.</strong>',
      criterios_dx: 'Cortisol y ACTH de la mañana, <strong>las dos bajas</strong>. En opioides los cortes no están validados: decidir con la clínica.',
      laboratorio: 'Cortisol, ACTH, sodio, TSH y T4 libre, glucosa. Resonancia de hipófisis en la inmunoterapia: puede ser normal.',
      dx_diferencial: 'Progresión del cáncer, metástasis suprarrenal o de hipófisis, sepsis, depresión, abstinencia.',
      tx_medico: 'Inmunoterapia: avisar a oncología. Opioides: bajar la dosis de forma gradual, si se puede.',
      tx_farmacologico: 'Hidrocortisona <strong>15 a 20 mg al día</strong> en 2 o 3 tomas, sin fludrocortisona.',
      criterios_uci: 'Hipotensión, vómito o confusión en alguien con inmunoterapia, aunque la haya terminado hace meses.',
      criterios_tips: 'Megestrol y cremas potentes también apagan el eje. No se detecta si no se pregunta.',
      criterios_trasplante: 'Inmunoterapia: vigilar de por vida. Opioides: repetir cortisol al bajar la dosis.',
      pronostico: 'Por inmunoterapia, <strong>ningún paciente recuperó la ACTH</strong> en ese estudio. Por opioides suele ser reversible: 7 de cada 10 con seguimiento.',
      algoritmo: ['Revisar cada fármaco', 'Cansancio, sodio bajo, hipotensión', 'Cortisol y ACTH', 'Hidrocortisona', 'Avisar a oncología o clínica del dolor', 'Repetir si es reversible']
    },
    {
      nombre: 'Enfermo crítico y choque séptico', color: '#4a5a6b',
      definicion: 'En la enfermedad grave la respuesta de cortisol puede ser insuficiente sin daño de la glándula. No es Addison y se maneja distinto.',
      fisiopatologia: 'Baja la señal, cambia el metabolismo del cortisol y los tejidos responden menos. También caen las proteínas que lo transportan, y la cifra total engaña.',
      factores_riesgo: ['Choque séptico', 'Neumonía grave o síndrome de dificultad respiratoria', 'Trauma, quemaduras, cirugía mayor', 'Etomidato', 'Cáncer con sepsis'],
      clinica: 'Hipotensión que sigue pese a líquidos y vasopresores. <strong>Hipoglucemia o eosinófilos altos</strong> en un paciente grave deben llamar la atención: ahí son raros.',
      criterios_dx: 'Se ha propuesto cortisol al azar menor de 10 µg/dL, o un aumento menor de 9 tras el estímulo. <strong>Ninguna prueba decide el tratamiento del choque séptico.</strong>',
      laboratorio: 'Cortisol y ACTH solo si se sospecha una insuficiencia verdadera previa. No se recomienda medir cortisol libre.',
      dx_diferencial: 'Addison no diagnosticado, corticoides suspendidos al ingreso, hemorragia suprarrenal, foco sin controlar.',
      tx_medico: 'Control del foco, líquidos, antimicrobianos y vasopresor. El corticoide es un apoyo.',
      tx_farmacologico: 'Choque séptico: la guía 2026 <strong>sugiere corticoide IV</strong>. Lo usual, hidrocortisona <strong>200 mg al día</strong>; más de 260 no añade beneficio. Esa sugerencia no incluye la sepsis sin choque.',
      criterios_uci: 'Todo choque con vasopresor.',
      criterios_tips: '<strong>Quien ya tomaba corticoides nunca se queda sin ellos</strong> al ingresar. Revisa la receta de casa antes de escribir indicaciones.',
      criterios_trasplante: 'Resuelto el choque, se retira. Si no tolera el retiro, estudiar el eje ya fuera de la gravedad.',
      pronostico: 'El corticoide acorta el choque; su efecto en la mortalidad es pequeño. Aumenta la glucosa y el sodio.',
      algoritmo: ['Choque con vasopresor', '¿Tomaba corticoides?', '¿Datos de Addison?', 'Hidrocortisona 200 mg al día', 'Vigilar glucosa y sodio', 'Retirar al mejorar']
    },
    {
      nombre: 'Reemplazo de todos los días', color: '#3f6b52',
      definicion: 'Imitar lo que el cuerpo haría: más en la mañana, menos en la tarde, nada en la noche.',
      fisiopatologia: 'El cuerpo produce el equivalente a 15 a 25 mg de hidrocortisona oral. Pasarse por años daña el hueso, el azúcar y el corazón.',
      clinica: '<strong>Falta</strong>: náusea, poco apetito, pérdida de peso, piel más oscura. <strong>Sobra</strong>: aumento de peso, insomnio, piernas hinchadas, presión alta. Falta de fludrocortisona: antojo de sal y mareo al pararse.',
      criterios_dx: 'La dosis se ajusta <strong>por cómo está la persona</strong>: peso, presión acostado y de pie, energía. No por cortisol ni por ACTH, que lleva a dar de más.',
      laboratorio: 'Sodio y potasio. La renina en la parte alta de lo normal indica buena dosis de fludrocortisona.',
      dx_diferencial: 'Cansancio que persiste: anemia, hipotiroidismo, depresión, mal horario de las tomas o inductor nuevo.',
      tx_medico: '<strong>Sal sin restricción</strong> en la primaria, más en calor o ejercicio intenso. Evitar regaliz y jugo de toronja.',
      tx_farmacologico: 'Primaria: hidrocortisona <strong>15 a 25 mg al día</strong> en 2 o 3 tomas, por ejemplo 10, 5 y 5, más fludrocortisona <strong>0.05 a 0.1 mg</strong> de inicio. Secundaria: 15 a 20 mg, sin ella. Alternativa: prednisolona 3 a 5 mg al día. Dexametasona, no.',
      criterios_uci: 'Vómito, fiebre alta, desmayo o confusión.',
      criterios_tips: 'Última toma <strong>4 a 6 horas antes de dormir</strong>. Si sube la presión: bajar fludrocortisona primero; luego IECA o ARA. <strong>Nunca espironolactona</strong>, y evitar diuréticos.',
      criterios_trasplante: 'Al menos una consulta al año con endocrinología. DHEA: solo una prueba de 6 meses en mujeres con síntomas persistentes.',
      pronostico: 'Hay más mortalidad que en la población general, por corazón e infecciones. Una dosis justa y un buen plan la reducen.',
      algoritmo: ['Dosis mayor al despertar', 'Última toma temprano', 'Fludrocortisona si es primaria', 'Sal libre', 'Peso y presión de pie', 'Interacciones', 'Repasar el plan']
    },
    {
      nombre: 'Fiebre, vómito y cirugía', color: '#a8562a',
      figura: 'escalera-dosis',
      definicion: 'En la enfermedad, el cuerpo sano multiplica su cortisol. Quien no puede, debe hacerlo con la dosis.',
      fisiopatologia: 'Una cirugía mayor lleva la producción a 75 a 100 mg al día. Las dosis recomendadas la superan a propósito, para cubrir lo inesperado.',
      clinica: '<strong>Con reemplazo</strong>: fiebre de 38 °C, doble; de 39 °C, triple, por 2 o 3 días. <strong>Con corticoides por otra enfermedad</strong>: llegar al menos a 40 mg de hidrocortisona o 10 mg de prednisona al día.',
      criterios_dx: 'Clasifica el estrés. <strong>Menor</strong>: fiebre en casa, antibiótico, anestesia local. <strong>Mayor</strong>: vómito persistente, hospitalización, anestesia general o regional, parto.',
      laboratorio: 'Ninguna cifra dice cuánto subir: se decide por la gravedad. Con vómito u hospitalización, medir sodio, potasio, glucosa y creatinina.',
      dx_diferencial: 'No esperar a que «se vea mal»: en un estudio de personas con hiperplasia suprarrenal, del primer síntoma a la crisis pasó un día.',
      tx_medico: 'Más líquidos con sal mientras los tolere. Volver a la dosis usual al sanar.',
      tx_farmacologico: '<strong>Vómito</strong>: hidrocortisona 100 mg IM y acudir a urgencias. <strong>Cirugía mayor</strong>: 100 mg IV en la inducción y 200 mg en 24 horas, o 50 mg cada 6. Al comer, dosis oral alta por 48 horas. Cirugía menor o moderada: 25 a 75 mg al día.',
      criterios_uci: 'Si no mejora tras la inyección, o hay hipotensión o confusión.',
      criterios_tips: 'Quien ya toma <strong>prednisona 10 mg o más</strong> no suele necesitar más para el estrés menor; 50 mg o más, tampoco para el mayor. Lo grave es <strong>suspenderla</strong> por el ayuno.',
      criterios_trasplante: 'Avisar por escrito al cirujano y al anestesiólogo antes del ingreso.',
      pronostico: 'Subir la dosis unos días no hace daño medible. No subirla puede costar la vida.',
      algoritmo: ['38 °C: doble', '39 °C: triple', 'Vómito: inyección y urgencias', 'Dentista: doble ese día', 'Anestesia: 100 mg IV', 'Regresar a la dosis usual']
    },
    {
      nombre: 'Embarazo y parto', color: '#7a4a63',
      definicion: 'La necesidad de cortisol crece al final del embarazo y se dispara en el parto. Con dosis ajustada y seguimiento, suele ir bien.',
      fisiopatologia: 'El cortisol total sube 2 a 3 veces, porque los estrógenos aumentan su proteína transportadora. Una cifra «normal» puede ser baja para el embarazo.',
      clinica: 'Se confunde con molestias normales. Alertan vómito que persiste, pérdida de peso, hipotensión, sodio muy bajo y <strong>piel oscura en mucosas y cicatrices</strong>, no solo en la cara.',
      criterios_dx: 'Cortisol y ACTH; si hay duda, <strong>prueba de estímulo</strong>, que es segura. Se han propuesto picos mínimos más altos: 25, 29 y 32 µg/dL en el primer, segundo y tercer trimestre.',
      laboratorio: 'Sodio, potasio y glucosa. <strong>La renina no sirve</strong> para ajustar la fludrocortisona: sube sola en el embarazo.',
      dx_diferencial: 'Hiperémesis gravídica, preeclampsia, hipotiroidismo, Sheehan en el posparto.',
      tx_medico: 'Endocrinología y obstetricia juntas. Al menos una revisión por trimestre. Kit y plan para ella y su pareja.',
      tx_farmacologico: 'Hidrocortisona, con <strong>aumento de 20 a 40 % desde la semana 24</strong>. <strong>No dexametasona</strong>: atraviesa la placenta. Trabajo de parto activo: 100 mg IV y después 200 mg en 24 horas.',
      criterios_uci: 'Vómito que impide las pastillas, a cualquier edad gestacional.',
      criterios_tips: 'Pasa igual en parto vaginal y cesárea: las dos llevan la dosis de cirugía mayor.',
      criterios_trasplante: 'Tras el parto, dosis alta 24 a 48 horas y regresar pronto a la de antes del embarazo.',
      pronostico: 'Bueno con seguimiento. Lo peligroso es no ajustar la dosis.',
      algoritmo: ['Plan antes de embarazarse', 'Hidrocortisona, no dexametasona', 'Revisión cada trimestre', 'Subir desde la semana 24', 'Parto: 100 mg y 200 mg en 24 h', 'Bajar en 1 a 2 días']
    },
    {
      nombre: 'Enseñar al paciente', color: '#3f6b52',
      definicion: 'La educación previene más crisis que cualquier ajuste fino de la dosis.',
      epidemiologia: 'Un tercio de las crisis ocurre fuera de casa. Y en un hospital universitario, solo 1 de cada 10 médicos reconoció todas las situaciones que piden subir la dosis.',
      clinica: 'Que repita con sus palabras: <strong>¿qué hace con fiebre?, ¿y si vomita?, ¿dónde está su inyección?, ¿quién sabe ponerla?</strong>',
      criterios_dx: 'Está listo para el alta si sabe tres cosas: <strong>nunca suspender, cuándo duplicar y cuándo inyectar</strong>.',
      laboratorio: 'No aplica.',
      tx_medico: '<strong>Tarjeta o brazalete</strong>: «Insuficiencia suprarrenal. En urgencia: hidrocortisona 100 mg IV o IM y solución salina». Una copia en el celular y otra en la cartera.',
      tx_farmacologico: '<strong>Kit de emergencia</strong>: hidrocortisona 100 mg inyectable, agua para prepararla, jeringas y agujas. Se aplica en el muslo; la vía subcutánea también funciona si no hay choque. Revisar la caducidad.',
      criterios_uci: 'Después de la inyección <strong>siempre acude a urgencias</strong>, aunque se sienta mejor.',
      criterios_tips: 'Practicar la inyección en la consulta, con la persona y con quien vive. Tener pastillas de reserva para al menos una semana de dosis doble.',
      criterios_trasplante: 'Repasar el plan en cada visita. En viajes: medicamento en el equipaje de mano y carta médica.',
      pronostico: 'Quien se inyectó a tiempo tuvo menos hospitalizaciones que quien esperó al personal de salud.',
      algoritmo: ['Nunca suspender', 'Fiebre: doble o triple', 'Vómito: inyección', 'Tarjeta y brazalete', 'Kit y práctica', 'Familia entrenada']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres errores hospitalarios causan crisis: suspender el corticoide de casa, dejarlo solo por boca en quien vomita o está en ayuno, y no avisar al quirófano.',
    parametros: [
      'Presión, frecuencia y estado mental cada hora al inicio',
      'Sodio y potasio cada 4 a 6 horas en la crisis',
      'Glucosa capilar',
      'Balance de líquidos y datos de sobrecarga',
      'Dosis de corticoide indicada y realmente aplicada',
      'Detonante identificado y tratado',
      'Fludrocortisona cuando la hidrocortisona baje de 50 mg al día',
      'Plan, tarjeta y kit antes del alta'
    ],
    criterios_uci_general: 'Choque que persiste tras la primera hora, coma, arritmia por potasio, sodio muy bajo con síntomas, apoplejía de hipófisis o hemorragia suprarrenal.',
    criterios_tips_general: 'Endocrinología en todo caso nuevo, crisis, embarazo o eje que no se recupera en un año. Neurocirugía y oftalmología en apoplejía. Oncología si hay inmunoterapia.',
    criterios_trasplante_general: 'Al alta: dosis diaria escrita con horarios, qué hacer con fiebre y vómito, receta de la hidrocortisona inyectable, familiar entrenado y cita en días.',
    prevencion: '<strong>Alertar en el expediente</strong> a todo el que use corticoides por más de 3 a 4 semanas. <strong>Usar la menor dosis por el menor tiempo.</strong> <strong>Antes de levotiroxina o rifampicina</strong>, preguntar por el eje suprarrenal. <strong>Vacunas</strong> al día.'
  }
};

export const compCites = {
  'Crisis: reconocerla': { definicion: [1, 3], fisiopatologia: [1, 4], epidemiologia: [1, 4], factores_riesgo: [3, 4], clinica: [1, 3], criterios_dx: [3, 4], laboratorio: [1, 3], tx_farmacologico: [3], pronostico: [4] },
  'Crisis: tratarla ya': { fisiopatologia: [1, 4], clinica: [4], criterios_dx: [1, 4], laboratorio: [4], tx_medico: [1, 4], tx_farmacologico: [1, 4], criterios_tips: [1, 4], criterios_trasplante: [4] },
  'Qué la desencadenó': { epidemiologia: [1, 4], factores_riesgo: [3, 4], criterios_dx: [1, 3], laboratorio: [3, 4], tx_farmacologico: [1, 4], criterios_tips: [4], pronostico: [4] },
  'Confirmar: cortisol y ACTH': { factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1], pronostico: [4] },
  '¿Suprarrenal, hipófisis o corticoides?': { fisiopatologia: [3, 4], clinica: [1, 3], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [4], tx_farmacologico: [1, 2, 3] },
  'Enfermedad de Addison autoinmune': { definicion: [1], fisiopatologia: [1, 5], epidemiologia: [1, 5], factores_riesgo: [1, 5], clinica: [1, 5], criterios_dx: [1, 5], laboratorio: [1, 5], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1, 5], criterios_trasplante: [1] },
  'Tuberculosis, metástasis y hemorragia': { fisiopatologia: [8], factores_riesgo: [1], criterios_dx: [1, 8], laboratorio: [1], tx_farmacologico: [4, 8], pronostico: [8] },
  'Hipófisis: tumor, apoplejía y posparto': { factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2] },
  'Por corticoides: la que más verás': { epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_trasplante: [3], pronostico: [3] },
  'Inmunoterapia, opioides y otros fármacos': { fisiopatologia: [1, 9, 10], epidemiologia: [9, 10], factores_riesgo: [1, 9, 10], criterios_dx: [9, 10], laboratorio: [9, 10], tx_medico: [10], tx_farmacologico: [2, 10], pronostico: [9, 10] },
  'Enfermo crítico y choque séptico': { fisiopatologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [7], pronostico: [7] },
  'Reemplazo de todos los días': { fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1], criterios_trasplante: [1], pronostico: [4] },
  'Fiebre, vómito y cirugía': { fisiopatologia: [1], clinica: [1, 3], criterios_dx: [3], laboratorio: [1, 3], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 3], criterios_tips: [3], pronostico: [1, 3] },
  'Embarazo y parto': { definicion: [1, 11], fisiopatologia: [1, 11], clinica: [11], criterios_dx: [1], laboratorio: [1, 11], tx_medico: [1, 11], tx_farmacologico: [1, 11], criterios_tips: [11], criterios_trasplante: [1, 11] },
  'Enseñar al paciente': { epidemiologia: [4], criterios_dx: [1, 4], tx_medico: [1, 4], tx_farmacologico: [1, 4], criterios_uci: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [4] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Encías y cicatrices oscuras, con pérdida de peso', p: 'Enfermedad de Addison', desc: 'La ACTH alta estimula el pigmento. Cortisol y ACTH de la mañana.' },
  { s: 'Choque que no cede con líquidos ni vasopresor', p: 'Crisis suprarrenal', desc: 'Hidrocortisona 100 mg sin esperar resultados.' },
  { s: 'Diabético tipo 1 con hipoglucemias nuevas', p: 'Falta de cortisol', desc: 'Necesita menos insulina porque perdió su freno.' },
  { s: 'Hiponatremia que parece SIADH', p: 'Insuficiencia secundaria', desc: 'Medir cortisol antes de aceptar SIADH.' },
  { s: 'Empeora al iniciar levotiroxina', p: 'Déficit de cortisol oculto', desc: 'Primero el corticoide, después la hormona tiroidea.' },
  { s: 'Vómito e hipotensión días después de iniciar rifampicina', p: 'Crisis por inductor', desc: 'La rifampicina destruye el cortisol.' },
  { s: 'Cara redonda, moretones e hipotensión', p: 'Corticoides suspendidos', desc: 'Exceso por fuera, sin producción propia.' },
  { s: 'Cansancio extremo a los 4 meses de inmunoterapia', p: 'Hipofisitis', desc: 'Cortisol y ACTH bajos. Suele ser permanente.' }
];

export const escalaRefs = {
  '¿Es una crisis suprarrenal? (calculadora disponible)': [3, 4],
  'Leer cortisol y ACTH (calculadora disponible)': [1, 2, 3],
  'Dosis en enfermedad o cirugía (calculadora disponible)': [1, 4]
};
export const escalaCalc = {
  '¿Es una crisis suprarrenal? (calculadora disponible)': 'crisisSuprarrenal',
  'Leer cortisol y ACTH (calculadora disponible)': 'cortisolLectura',
  'Dosis en enfermedad o cirugía (calculadora disponible)': 'dosisEstres'
};

export const compGroups = [
  { title: 'La urgencia', items: ['Crisis: reconocerla', 'Crisis: tratarla ya', 'Qué la desencadenó'] },
  { title: 'El diagnóstico', items: ['Confirmar: cortisol y ACTH', '¿Suprarrenal, hipófisis o corticoides?'] },
  { title: 'Las causas', items: ['Enfermedad de Addison autoinmune', 'Tuberculosis, metástasis y hemorragia', 'Hipófisis: tumor, apoplejía y posparto', 'Por corticoides: la que más verás', 'Inmunoterapia, opioides y otros fármacos', 'Enfermo crítico y choque séptico'] },
  { title: 'La vida diaria', items: ['Reemplazo de todos los días', 'Fiebre, vómito y cirugía', 'Embarazo y parto', 'Enseñar al paciente'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos: la urgencia, el diagnóstico, las causas y la vida diaria. Si solo hay tiempo para una, «Crisis: tratarla ya».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Si está grave, primero se trata. Si está estable, bastan una muestra de la mañana y la lista completa de medicamentos para orientar casi todos los casos.';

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
  root: { title: '¿Falta cortisol?', color: '#8a5a2b', target: 'definicion' },
  branches: [
    { title: '¿Es una crisis?', sub: 'Hipotensión y un dato más', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Sí', sub: '100 mg y salina ya', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Muestra de la mañana', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: '¿Dónde falla?', sub: 'Lo dice la ACTH', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'ACTH alta', sub: 'Suprarrenal', color: '#8a5a2b', target: 'clasificacion' },
      { title: 'ACTH baja', sub: 'Hipófisis o corticoides', color: '#5d5678', target: 'clasificacion' }
    ] },
    { title: '¿Y en casa?', sub: 'Dosis y plan', color: '#3f6b52', target: 'seguimiento', leaves: [
      { title: 'Fiebre', sub: 'Doble o triple', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Vómito', sub: 'Inyección y urgencias', color: '#b5654f', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3], laboratorio: [1, 2, 5], no_invasivos: [1, 3], imagen: [1, 2, 5] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const paso = (i, tiempo, t, s, color) => {
  const y = 8 + i * 74;
  return `
  <rect x="6" y="${y}" width="118" height="60" rx="8" fill="${color}" opacity="0.34" stroke="${color}" stroke-width="2"/>
  <text x="65" y="${y + 35}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${tiempo}</text>
  <rect x="134" y="${y}" width="340" height="60" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="150" y="${y + 26}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="150" y="${y + 46}" font-size="13" fill="var(--ink-dim)">${s}</text>`;
};
// 1 µg/dL = 16 px desde x = 130; 20 µg/dL llega a 450.
const X = v => 130 + v * 16;
const tramo = (a, b, y, color, op = 0.42) => `<rect x="${X(a)}" y="${y}" width="${(b - a) * 16}" height="34" fill="${color}" opacity="${op}" stroke="${color}" stroke-width="1.5"/>`;
const cifra = (v, y) => `<text x="${X(v)}" y="${y + 50}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">${v}</text>`;
const nombre = (t, s, y) => `<text x="120" y="${y + 15}" text-anchor="end" font-size="14" font-weight="700" fill="var(--ink)">${t}</text><text x="120" y="${y + 32}" text-anchor="end" font-size="13" fill="var(--ink-dim)">${s}</text>`;
const fila = (i, dato, izq, der) => {
  const y = 50 + i * 40;
  return `
  ${i % 2 ? '' : `<rect x="4" y="${y}" width="472" height="40" fill="var(--line)" opacity="0.35"/>`}
  <text x="12" y="${y + 25}" font-size="13" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="232" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${izq}</text>
  <text x="394" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${der}</text>`;
};
const escalon = (i, t, s1, s2, color) => {
  const x = 6 + i * 118, h = 78 + i * 46, y = 264 - h;
  return `
  <rect x="${x}" y="${y}" width="112" height="${h}" rx="6" fill="${color}" opacity="0.32" stroke="${color}" stroke-width="2"/>
  <text x="${x + 56}" y="${y + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + 56}" y="${y + 45}" text-anchor="middle" font-size="13" fill="var(--ink)">${s1}</text>
  <text x="${x + 56}" y="${y + 63}" text-anchor="middle" font-size="13" fill="var(--ink)">${s2}</text>`;
};

export const figuras = {
  'crisis-hora': {
    titulo: 'La crisis, paso a paso',
    fuente: 'Endocrine Society, 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 340" role="img" aria-labelledby="ch-title ch-desc">
      <title id="ch-title">Tratamiento de la crisis suprarrenal en el tiempo</title>
      <desc id="ch-desc">De inmediato, hidrocortisona 100 mg intravenosa o intramuscular. Primera hora, un litro de solución salina. Primeras 24 horas, 200 mg de hidrocortisona. Al día siguiente, 100 mg si va bien.</desc>
      ${paso(0, 'Ya', 'Hidrocortisona 100 mg', 'IV; intramuscular si no hay vena', ROJO)}
      ${paso(1, '1 hora', 'Solución salina, 1 litro', 'Con glucosa si está baja', AZUL)}
      ${paso(2, '24 horas', 'Hidrocortisona 200 mg', 'En infusión, o 50 mg cada 6 h', AMBAR)}
      ${paso(3, 'Mañana', 'Hidrocortisona 100 mg', 'Si va bien; luego, vía oral', VERDE)}
      <text x="240" y="328" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">El laboratorio se toma, no se espera</text>
    </svg>`
  },
  'cortes-cortisol': {
    titulo: 'Cortisol de la mañana: cada contexto, su corte',
    fuente: 'Endocrine Society 2016 (dos guías) y ESE/Endocrine Society 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="cc-title cc-desc">
      <title id="cc-title">Cortes de cortisol matutino en microgramos por decilitro</title>
      <desc id="cc-desc">Suprarrenal: menos de 5 sugiere insuficiencia; la guía no fija un corte para descartar. Hipófisis: menos de 3 la sugiere, más de 15 la hace poco probable. Tras corticoides: menos de 5 sigue suprimido, más de 10 recuperado.</desc>
      ${nombre('Suprarrenal', 'con ACTH alta', 12)}
      ${tramo(0, 5, 12, ROJO)}${tramo(5, 20, 12, AMBAR, 0.22)}${cifra(5, 12)}
      ${nombre('Hipófisis', '', 88)}
      ${tramo(0, 3, 88, ROJO)}${tramo(3, 15, 88, AMBAR, 0.22)}${tramo(15, 20, 88, VERDE)}${cifra(3, 88)}${cifra(15, 88)}
      ${nombre('Corticoides', 'al retirarlos', 164)}
      ${tramo(0, 5, 164, ROJO)}${tramo(5, 10, 164, AMBAR, 0.22)}${tramo(10, 20, 164, VERDE)}${cifra(5, 164)}${cifra(10, 164)}
      <rect x="20" y="246" width="16" height="16" fill="${ROJO}" opacity="0.5"/><text x="42" y="259" font-size="13.5" fill="var(--ink)">Falta cortisol</text>
      <rect x="170" y="246" width="16" height="16" fill="${AMBAR}" opacity="0.4"/><text x="192" y="259" font-size="13.5" fill="var(--ink)">Duda</text>
      <rect x="270" y="246" width="16" height="16" fill="${VERDE}" opacity="0.5"/><text x="292" y="259" font-size="13.5" fill="var(--ink)">Poco probable</text>
      <text x="240" y="288" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Cifras en µg/dL. Por 27.6 da nmol/L.</text>
    </svg>`
  },
  'nivel-falla': {
    titulo: '¿Dónde está la falla?',
    fuente: 'Endocrine Society, 2016, y ESE/Endocrine Society, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="nf-title nf-desc">
      <title id="nf-title">Diferencias entre la falla suprarrenal y la de hipófisis o por corticoides</title>
      <desc id="nf-desc">Suprarrenal: ACTH alta, aldosterona baja, potasio alto, piel oscura y necesita fludrocortisona. Hipófisis o corticoides: ACTH baja o normal, aldosterona normal, potasio normal, piel sin cambio y no necesita fludrocortisona.</desc>
      <rect x="152" y="6" width="160" height="38" rx="8" fill="${AMBAR}" opacity="0.3" stroke="${AMBAR}" stroke-width="2"/>
      <text x="232" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Suprarrenal</text>
      <rect x="318" y="6" width="156" height="38" rx="8" fill="${AZUL}" opacity="0.3" stroke="${AZUL}" stroke-width="2"/>
      <text x="396" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Hipófisis o corticoides</text>
      ${fila(0, 'ACTH', 'alta', 'baja o normal')}
      ${fila(1, 'Aldosterona', 'baja', 'normal')}
      ${fila(2, 'Potasio', 'puede subir', 'normal')}
      ${fila(3, 'Piel', 'se oscurece', 'sin cambio')}
      ${fila(4, 'Fludrocortisona', 'sí', 'no')}
      <text x="240" y="282" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">El sodio puede bajar en todas</text>
    </svg>`
  },
  'escalera-dosis': {
    titulo: 'Más enfermo, más dosis',
    fuente: 'Endocrine Society, 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 310" role="img" aria-labelledby="ed-title ed-desc">
      <title id="ed-title">Hidrocortisona según la situación, en quien ya recibe reemplazo</title>
      <desc id="ed-desc">Día normal, 15 a 25 mg. Fiebre, el doble con 38 grados y el triple con 39. Vómito, 100 mg inyectados y acudir a urgencias. Cirugía mayor o parto, 100 mg intravenosos y 200 mg en 24 horas.</desc>
      ${escalon(0, 'Día normal', '15 a 25 mg', 'al día', VERDE)}
      ${escalon(1, 'Fiebre', '38 °C: doble', '39 °C: triple', AMBAR)}
      ${escalon(2, 'Vómito', '100 mg IM', 'y urgencias', ROJO)}
      ${escalon(3, 'Cirugía, parto', '100 mg IV y', '200 en 24 h', ROJO)}
      <text x="240" y="294" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Nunca suspender la dosis de base</text>
    </svg>`
  }
};
