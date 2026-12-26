// topics/trastornos-hipofisarios/content.js - Trastornos hipofisarios en el adulto.
// Fuentes (los números son los de bibliografia[]), todas leídas:
//   [1] Endocrine Society 2016, hipopituitarismo (cortes comprobados en la página 3889 renderizada).   [2] ETA 2018, hipotiroidismo central.
//   [3] Errores de laboratorio 2024.   [4] Endocrine Society 2011, incidentaloma.   [5] Westall 2023, incidentaloma.
//   [6] Hwang 2025: RESUME el consenso de la Pituitary Society de 2025 (10.1038/s41574-025-01134-8), que no es abierto y no se leyó.
//   [7] Apoplejía 2026.   [8] Apoplejía 2022.   [9] Adenoma no funcionante 2019.   [10] Hipofisitis 2022.   [11] Hipofisitis por inmunoterapia 2025.
//   [12] Sheehan 2025.   [13] Silla turca vacía 2018.   [14] British Neurotrauma Group 2017.   [15] Ensayo de restricción de líquidos 2025.
//   [16] Craneofaringioma del adulto 2025.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - CORTISOL de la mañana: menos de 3, de 3 a 15 y más de 15 µg/dL, de [1]. Los de [14] (100 y 400 nmol/L) solo en la ficha de traumatismo.
//   - APOPLEJÍA: hidrocortisona 100 a 200 mg IV sin esperar resultados. No hay plazo rígido de 48 a 72 horas para operar.
//   - LÍQUIDOS tras la cirugía: 1 L al día es una opción (ensayo de un solo centro), no una regla.
//   - INMUNOTERAPIA: reemplazo fisiológico; dosis altas solo con efecto de masa grave, pérdida visual o crisis suprarrenal.
//   - Fuera del tema: acromegalia, prolactinoma y diabetes insípida (tendrán el suyo). La crisis suprarrenal está en insuficiencia-suprarrenal.
//   - La puntuación de apoplejía (PAS) no se reproduce: no está validada para decidir.
//   - Excluida: PMC11927055 (Cochrane) es solo un protocolo, sin resultados.
//   - Sin cita, por criterio clínico: avisos de «Cuándo es urgente» y el efecto de la testosterona sobre la fertilidad.

export const meta = {
  id: 'trastornos-hipofisarios',
  titulo: 'Trastornos hipofisarios',
  accent: '#5d5678'
};

export const definicionText = `<p style="margin:0 0 14px;">La hipófisis es una glándula pequeña que da órdenes a la suprarrenal, la tiroides y las gónadas. Puede dar problemas de tres maneras: <strong>deja de mandar</strong> (hipopituitarismo), <strong>ocupa espacio</strong> (tumores) o <strong>sangra de pronto</strong> (apoplejía).</p>
<p style="margin:0 0 14px;">La falta de hormonas avanza despacio y se confunde con cansancio, depresión o edad. La que mata es la de <strong>cortisol</strong>. Por eso se busca y se corrige antes que las demás.</p>
<p style="margin:0;">Dos reglas evitan casi todo el daño: <strong>cortisol antes que hormona tiroidea</strong>, y <strong>no usar la TSH para ajustar la dosis</strong>. La acromegalia, el prolactinoma y la diabetes insípida se tratan en su propio tema.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Fleseriu M, Hashim IA, Karavitaki N, Melmed S, Murad MH, Salvatori R, et al. Hormonal Replacement in Hypopituitarism in Adults: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(11):3888-3921. doi:10.1210/jc.2016-2118',
  'Persani L, Brabant G, Dattani M, Bonomi M, Feldt-Rasmussen U, Fliers E, et al. 2018 European Thyroid Association (ETA) Guidelines on the Diagnosis and Management of Central Hypothyroidism. Eur Thyroid J. 2018;7(5):225-237. doi:10.1159/000491388',
  'Schilbach K, Bidlingmaier M. Pitfalls in the lab assessment of hypopituitarism. Rev Endocr Metab Disord. 2024;25(3):457-465. doi:10.1007/s11154-024-09881-1',
  'Freda PU, Beckers AM, Katznelson L, Molitch ME, Montori VM, Post KD, et al. Pituitary incidentaloma: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2011;96(4):894-904. doi:10.1210/jc.2010-1048',
  'Westall SJ, Aung ET, Kejem H, Daousi C, Thondam SK. Management of pituitary incidentalomas. Clin Med (Lond). 2023;23(2):129-134. doi:10.7861/clinmed.2023-0020',
  'Hwang YA, Ku CR. Revisiting Pituitary Incidentalomas: Insights from Prevalence Data and Consensus Recommendations. Endocrinol Metab (Seoul). 2025;40(5):696-698. doi:10.3803/EnM.2025.2688',
  'Boyke AE, Begley S, Das A, Mamelak AN. Pituitary apoplexy: evolving evidence and management. Pituitary. 2026;30(1):1. doi:10.1007/s11102-026-01801-7',
  'Donegan D, Erickson D. Revisiting Pituitary Apoplexy. J Endocr Soc. 2022;6(9):bvac113. doi:10.1210/jendso/bvac113',
  'Esposito D, Olsson DS, Ragnarsson O, Buchfelder M, Skoglund T, Johannsson G. Non-functioning pituitary adenomas: indications for pituitary surgery and post-surgical management. Pituitary. 2019;22(4):422-434. doi:10.1007/s11102-019-00960-0',
  'Langlois F, Varlamov EV, Fleseriu M. Hypophysitis, the Growing Spectrum of a Rare Pituitary Disease. J Clin Endocrinol Metab. 2022;107(1):10-28. doi:10.1210/clinem/dgab672',
  'Di Stasi V, La Sala D, Cozzi R, Scavuzzo F, De Geronimo V, Poggi M, et al. Immunotherapy-Related Hypophysitis: A Narrative Review. Cancers (Basel). 2025;17(3):436. doi:10.3390/cancers17030436',
  'Karaca Z, Kelestimur F. Sheehan syndrome: a current approach to a dormant disease. Pituitary. 2025;28(1):20. doi:10.1007/s11102-024-01481-1',
  'Auer MK, Stieg MR, Crispin A, Sievers C, Stalla GK, Kopczak A. Primary Empty Sella Syndrome and the Prevalence of Hormonal Dysregulation. Dtsch Arztebl Int. 2018;115(7):99-105. doi:10.3238/arztebl.2018.0099',
  'Tan CL, Alavi SA, Baldeweg SE, Belli A, Carson A, Feeney C, et al. The screening and management of pituitary dysfunction following traumatic brain injury in adults: British Neurotrauma Group guidance. J Neurol Neurosurg Psychiatry. 2017;88(11):971-981. doi:10.1136/jnnp-2016-315500',
  'Klaassen D, Mok S, Hwang JY, Blount SL, Williams KJ, Fong BM, et al. Postoperative fluid restriction to prevent delayed hyponatremia after endoscopic transsphenoidal surgery. Neuro Oncol. 2025;27(7):1746-1757. doi:10.1093/neuonc/noaf069',
  'Meyer S, Shah SN, Dancel-Manning K, Wang Y, Young M, Agrawal N. A case-based review of adult-onset craniopharyngioma. Front Endocrinol (Lausanne). 2025;16:1527161. doi:10.3389/fendo.2025.1527161'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace sospechar',
      tituloB: 'Lo que no puede esperar',
      compensada: '<strong>Cansancio, menstruación ausente, poca libido y sodio bajo sin explicación.</strong> Pesa más si hay antecedente: tumor o cirugía de hipófisis, radiación, traumatismo craneal, hemorragia en un parto, opioides o inmunoterapia. La pérdida de visión hacia los lados sugiere un tumor que toca el quiasma.',
      descompensada: '<strong>Dolor de cabeza súbito con vómito, visión borrosa o párpado caído</strong>: apoplejía. Hipotensión, vómito, hipoglucemia o confusión en quien puede tener daño de hipófisis: falta de cortisol. En los dos, hidrocortisona antes de los resultados.'
    },
    laboratorio: [
      { prueba: 'Cortisol entre las 8 y las 9', utilidad: 'Menos de 3 µg/dL: insuficiencia. Más de 15: poco probable. De 3 a 15: prueba de estímulo. No sirve al azar.' },
      { prueba: 'T4 libre con TSH', utilidad: 'T4 libre baja con TSH baja, normal o apenas alta: la falla es central. Una TSH normal no la descarta.' },
      { prueba: 'Hormonas sexuales, FSH y LH', utilidad: 'Hombre: testosterona antes de las 10, en ayuno. Mujer sin regla: estradiol y prueba de embarazo. En la posmenopausia basta ver que FSH y LH no estén altas.' },
      { prueba: 'IGF-1', utilidad: 'Alta: buscar acromegalia. Normal no descarta la falta de hormona de crecimiento.' },
      { prueba: 'Prolactina', utilidad: 'En todo tumor. Si el tumor es grande, pedirla con la muestra diluida.' },
      { prueba: 'Sodio; con mucha orina, osmolaridad en sangre y orina', utilidad: 'Orina de más de 50 mL/kg al día obliga a buscar falta de vasopresina.' }
    ],
    no_invasivos: [
      { metodo: 'Campos visuales por confrontación', interpretacion: 'No ver los dedos a los lados sugiere compresión del quiasma. Confirmar con campimetría.', cutoff: 'En todo tumor cercano al quiasma' },
      { metodo: 'Movimientos oculares y párpados', interpretacion: 'Párpado caído o visión doble: daño del seno cavernoso.', cutoff: 'De inicio súbito: apoplejía' },
      { metodo: 'Historia de partos y fármacos', interpretacion: 'Hemorragia, falta de leche, opioides, corticoides e inmunoterapia.', cutoff: 'Aunque hayan pasado años' }
    ],
    imagen: [
      { modalidad: 'Resonancia de hipófisis', hallazgos: 'La de elección. Pedirla aunque el hallazgo inicial haya sido en tomografía.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Primera en urgencias ante cefalea súbita. Si sale normal, no descarta la apoplejía.' },
      { modalidad: 'Lo que hace dudar de un adenoma', hallazgos: 'Tallo engrosado, crecimiento simétrico, calcificaciones o falta de vasopresina desde el inicio.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas ayudan a no perderse. <strong>¿Falta cortisol?</strong> Es lo urgente. <strong>¿Hay una masa?</strong> Se mide: menos de 10 mm, microadenoma; 10 mm o más, macroadenoma. Y se ve si toca el quiasma. <strong>¿Hubo un daño reciente?</strong> Apoplejía, parto con hemorragia, traumatismo, cirugía o inmunoterapia. En ese caso, unas pruebas normales hoy no aseguran que lo sigan siendo.',
    escalas: [
      { nombre: 'Cortisol y tiroides: qué falta y qué va primero (calculadora disponible)', componentes: 'Cortisol de la mañana · estímulo · T4 libre · TSH', formula: 'Cortisol: menos de 3, de 3 a 15 y más de 15 µg/dL. Estímulo: corte de 18.1.', interpretacion: 'Indica el orden del reemplazo. No es una escala validada.' },
      { nombre: 'Tumor encontrado por casualidad: qué sigue (calculadora disponible)', componentes: 'Tamaño · distancia al quiasma · visión · hormonas', formula: 'Corte de tamaño: 10 mm. Distancia al quiasma: 5 mm.', interpretacion: 'Separa urgencia, cirugía y vigilancia, con los plazos de resonancia.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cuándo sospecharlo y qué pedir', color: '#5d5678',
      definicion: 'Hipopituitarismo es la falta de una o más hormonas de la hipófisis. Rara vez se anuncia: hay que pensar en él.',
      fisiopatologia: 'La causa puede estar en la hipófisis o en el hipotálamo, que le da las órdenes. En los tumores suelen perderse primero la hormona de crecimiento y las sexuales. En las inflamaciones, el cortisol se pierde temprano.',
      epidemiologia: 'Se estima en unas 50 personas por cada 100 000. Los tumores y su tratamiento son una causa frecuente.',
      factores_riesgo: ['Tumor, cirugía o radiación de la hipófisis', 'Traumatismo craneal', 'Hemorragia grave en un parto', 'Opioides y corticoides de uso prolongado', 'Inmunoterapia contra el cáncer', 'Hemocromatosis, sarcoidosis, tuberculosis'],
      clinica: 'Cansancio, peso que cambia, frío, regla ausente, poca libido, mareo al levantarse. Sodio bajo, glucosa baja o anemia sin explicación.',
      criterios_dx: 'Se confirma <strong>eje por eje</strong>. En cortisol, tiroides y gónadas, la pista es una hormona final baja con una hipófisis que no responde como debería: ACTH, TSH o FSH y LH bajas o «normales».',
      laboratorio: 'A las 8 o 9 de la mañana: <strong>cortisol, T4 libre, TSH, prolactina, FSH, LH, testosterona o estradiol, IGF-1 y sodio</strong>. Anotar hora, fármacos y si hay enfermedad aguda.',
      dx_diferencial: 'Depresión, anemia, hipotiroidismo primario, insuficiencia suprarrenal primaria, enfermedad aguda que baja las hormonas de paso.',
      tx_medico: 'Resonancia de hipófisis y endocrinología. Si se confirma una falta, revisar los demás ejes.',
      tx_farmacologico: '<strong>Primero cortisol, después tiroides.</strong> Las hormonas sexuales y la de crecimiento pueden esperar.',
      criterios_uci: 'Hipotensión, hipoglucemia, sodio muy bajo o confusión: hidrocortisona ya.',
      criterios_tips: 'Pregunta si toma <strong>biotina</strong> para el pelo o las uñas: altera muchas pruebas de hormonas y puede inventar o esconder una falta.',
      criterios_trasplante: 'Con riesgo conocido y pruebas normales, repetirlas de forma periódica. La falta puede aparecer años después.',
      pronostico: 'Bueno con reemplazo correcto. El peligro es la crisis por falta de cortisol.',
      algoritmo: ['Sospecha o antecedente', 'Laboratorio a las 8', '¿Falta cortisol? Tratar', 'Después, tiroides', 'Resonancia', 'Endocrinología']
    },
    {
      nombre: 'Falta de cortisol', color: '#8c2e3a',
      figura: 'orden-reemplazo',
      definicion: 'La hipófisis no produce suficiente ACTH y la suprarrenal, aunque sana, trabaja poco. Es la falta más peligrosa.',
      fisiopatologia: 'La aldosterona se conserva porque depende sobre todo de los riñones. Por eso <strong>no suele subir el potasio ni oscurecerse la piel</strong>, a diferencia de la forma primaria. El sodio sí puede bajar.',
      factores_riesgo: ['Corticoides de uso prolongado', 'Cirugía o radiación de la hipófisis', 'Apoplejía', 'Hipofisitis e inmunoterapia', 'Opioides', 'Empezar levotiroxina sin haberla buscado'],
      clinica: 'Cansancio, poco apetito, náusea, pérdida de peso, mareo e hipoglucemia. Empeora con fiebre, cirugía o vómito.',
      criterios_dx: 'Cortisol de las 8 a 9: <strong>menos de 3 µg/dL</strong> la indica; <strong>más de 15</strong> la hace poco probable; <strong>de 3 a 15</strong>, prueba de estímulo. Tras ACTH sintética, un máximo <strong>menor de 18.1 µg/dL (500 nmol/L)</strong> a los 30 o 60 minutos la confirma.',
      laboratorio: 'Tomar la muestra al menos <strong>18 a 24 horas después de la última hidrocortisona</strong>, y más si es otro corticoide. Los estrógenos orales suben el cortisol total y ocultan la falta. Si el daño lleva pocas semanas, el estímulo puede salir <strong>normal por error</strong>.',
      dx_diferencial: 'Insuficiencia suprarrenal primaria: ACTH alta, potasio alto y piel oscura.',
      tx_medico: 'Enseñar a subir la dosis en la enfermedad. Tarjeta o pulsera y un equipo con hidrocortisona inyectable.',
      tx_farmacologico: 'Hidrocortisona <strong>15 a 20 mg al día</strong>, en una a tres tomas, la mayor al despertar. <strong>Sin fludrocortisona.</strong> En crisis: 50 a 100 mg inyectados de inmediato.',
      criterios_uci: 'Hipotensión, vómito que impide tomar la dosis, somnolencia o glucosa baja.',
      criterios_tips: 'Si empieza a orinar mucho <strong>después</strong> de iniciar hidrocortisona, no es casualidad: el cortisol puede descubrir una falta de vasopresina que estaba escondida.',
      criterios_trasplante: 'Se ajusta por síntomas, peso y presión, con la menor dosis que tolere. El tema «Insuficiencia suprarrenal» desarrolla la crisis y las dosis de estrés.',
      pronostico: 'Bueno si nunca falta la dosis. El exceso también daña: hueso, glucosa y corazón.',
      algoritmo: ['Cortisol a las 8', 'Menos de 3: tratar', 'De 3 a 15: estímulo', 'Más de 15: poco probable', 'Hidrocortisona 15 a 20 mg', 'Plan para enfermedad']
    },
    {
      nombre: 'Falta de hormona tiroidea', color: '#3d5a73',
      figura: 'orden-reemplazo',
      definicion: 'Hipotiroidismo central: la tiroides está sana, pero la hipófisis no la estimula bien.',
      fisiopatologia: 'La TSH que se produce puede medir normal y aun así funcionar poco. Por eso engaña.',
      factores_riesgo: ['Tumor, cirugía o radiación de la hipófisis', 'Traumatismo craneal moderado o grave', 'Hemocromatosis', 'Inmunoterapia, mitotano y bexaroteno', 'Iniciar hormona de crecimiento o estrógenos'],
      clinica: 'Cansancio, frío, estreñimiento, piel seca. Suele ser más leve que en el hipotiroidismo primario y no hay bocio.',
      criterios_dx: '<strong>T4 libre baja con TSH baja, normal o un poco alta</strong>, en dos muestras y sin enfermedad aguda. Con T4 libre en el límite bajo: tratar si hay síntomas, o vigilar y tratar si <strong>baja 20 % o más</strong>.',
      laboratorio: 'Pedir siempre <strong>T4 libre junto con TSH</strong>. Con sospecha de daño hipofisario, la TSH sola no basta. Una T3 baja aislada no hace el diagnóstico: apunta a enfermedad aguda.',
      dx_diferencial: 'Enfermedad grave no tiroidea e hipotiroidismo primario, donde la TSH está claramente alta.',
      tx_medico: '<strong>Descartar la falta de cortisol antes de tratar.</strong> Si no se puede, dar hidrocortisona mientras se aclara.',
      tx_farmacologico: 'Levotiroxina: <strong>1.2 a 1.6 µg/kg al día</strong> en menores de 60 años y 1.0 a 1.2 en mayores o con enfermedad cardiaca, empezando más bajo si hay riesgo. Sin T3.',
      criterios_uci: 'Hipotensión o vómito días después de iniciar levotiroxina: crisis suprarrenal.',
      criterios_tips: '<strong>No ajustes la dosis con la TSH.</strong> Casi siempre baja con el tratamiento. Quien la vea y reduzca la dosis dejará al paciente sin hormona. Escríbelo en la nota.',
      criterios_trasplante: 'T4 libre a las 6 a 8 semanas, con la muestra tomada <strong>antes</strong> de la pastilla o 4 horas después. Meta: mitad superior del rango. Luego, cada año.',
      pronostico: 'Bueno. El exceso aumenta el riesgo de fracturas y de arritmias.',
      algoritmo: ['T4 libre y TSH', '¿T4 baja sin TSH alta?', 'Revisar cortisol', 'Cubrir si falta', 'Levotiroxina', 'Ajustar con T4 libre']
    },
    {
      nombre: 'Falta de hormonas sexuales', color: '#7a4a63',
      definicion: 'La hipófisis no envía suficiente FSH y LH. En los tumores es una de las primeras faltas en aparecer.',
      fisiopatologia: 'Puede ser daño directo o un freno: la prolactina alta, los opioides, el ejercicio extremo y la desnutrición apagan la señal sin destruir la glándula.',
      factores_riesgo: ['Prolactina alta', 'Opioides y corticoides', 'Trastorno alimentario o ejercicio extremo', 'Obesidad', 'Enfermedad crónica', 'Tumor de la hipófisis'],
      clinica: 'Mujer: reglas ausentes o espaciadas, bochornos, resequedad. Hombre: poca libido, falla de la erección, menos vello, anemia. En ambos, infertilidad y hueso frágil.',
      criterios_dx: '<strong>Testosterona o estradiol bajos con FSH y LH bajas o normales.</strong> En la mujer posmenopáusica sin reemplazo basta con que FSH y LH <strong>no estén altas</strong>. La prueba con GnRH no ayuda.',
      laboratorio: 'Hombre: testosterona, FSH, LH y prolactina <strong>antes de las 10, en ayuno y sin enfermedad aguda</strong>. Mujer sin regla: estradiol, FSH, LH, prolactina, tiroides y <strong>prueba de embarazo</strong>.',
      dx_diferencial: 'Embarazo, ovario poliquístico, menopausia, falla primaria del testículo o del ovario: en ellas FSH y LH suelen estar altas.',
      tx_medico: 'Corregir lo reversible: prolactina, opioides, nutrición. Preguntar si desea hijos antes de tratar.',
      tx_farmacologico: 'Hombre: <strong>testosterona</strong> si no hay contraindicación. Mujer premenopáusica: <strong>reemplazo hormonal</strong>, si no hay contraindicación. Al iniciar o cambiar estrógenos hay que volver a medir la T4 libre.',
      criterios_uci: 'No es una urgencia por sí sola. Sí lo es la falta de cortisol que puede acompañarla.',
      criterios_tips: 'La testosterona <strong>reduce la producción de espermatozoides</strong>. Quien busca un embarazo necesita otro tratamiento, con endocrinología o reproducción.',
      criterios_trasplante: 'Vigilar síntomas, hueso y, con testosterona, hematocrito y próstata según la edad.',
      pronostico: 'Bueno. Al tratar un prolactinoma, la función puede volver: repetir los ejes antes de dejar un reemplazo de por vida.',
      algoritmo: ['Hora correcta y sin enfermedad', '¿Embarazo?', 'Prolactina', 'FSH y LH no altas', '¿Desea hijos?', 'Reemplazo']
    },
    {
      nombre: 'Falta de hormona de crecimiento', color: '#3f6b52',
      definicion: 'En el adulto no afecta la estatura: cambia la grasa, el músculo, el hueso y la energía.',
      epidemiologia: 'Suele ser la falta más frecuente en tumores, traumatismo craneal y silla turca vacía.',
      factores_riesgo: ['Tumor no funcionante', 'Radiación craneal', 'Traumatismo craneal', 'Sheehan', 'Silla turca vacía'],
      clinica: 'Más grasa en el abdomen, menos músculo, poca energía y peor calidad de vida. Son síntomas muy poco específicos.',
      criterios_dx: 'Se necesita una <strong>prueba de estímulo</strong>. No hace falta si hay otras tres faltas demostradas y un cuadro claro.',
      laboratorio: 'Una medición aislada de hormona de crecimiento <strong>no sirve</strong>. La IGF-1 sale normal en cerca de 1 de cada 5 con la falta. Los cortes cambian con el peso. Tratar antes el hipotiroidismo, porque altera la prueba.',
      dx_diferencial: 'Edad, obesidad, depresión y estrógenos orales, que bajan la IGF-1.',
      tx_medico: 'Se decide en endocrinología, cuando los demás ejes ya están corregidos.',
      tx_farmacologico: 'Inicio de <strong>0.2 a 0.4 mg al día</strong> antes de los 60 años y <strong>0.1 a 0.2 mg</strong> después. Mantener la IGF-1 por debajo del límite alto. Con estrógenos orales suele requerirse más.',
      criterios_uci: 'No es una urgencia.',
      criterios_tips: 'No se da a personas mayores solo porque la IGF-1 salió baja, ni para rendimiento deportivo. Tampoco con <strong>cáncer activo</strong>.',
      criterios_trasplante: 'IGF-1 a las 6 semanas y tras cada ajuste. Revisar cortisol y T4 libre: el tratamiento puede <strong>descubrir</strong> esas faltas.',
      pronostico: 'Mejora la composición corporal y la calidad de vida en quienes responden.',
      algoritmo: ['¿Los otros ejes están bien?', '¿Tres faltas más?', 'Prueba de estímulo', 'Dosis baja', 'IGF-1 en 6 semanas']
    },
    {
      nombre: 'Apoplejía hipofisaria', color: '#8c2e3a',
      figura: 'ruta-apoplejia',
      definicion: 'Sangrado o infarto brusco de la hipófisis, casi siempre dentro de un tumor. Es una <strong>urgencia</strong>.',
      fisiopatologia: 'La glándula se hincha en horas. Empuja el quiasma hacia arriba y los nervios del ojo hacia los lados, y deja de producir ACTH.',
      epidemiologia: 'Dos de cada tres personas <strong>no sabían que tenían un tumor</strong>. La edad típica está cerca de los 60 años.',
      factores_riesgo: ['Cirugía mayor, sobre todo cardiaca', 'Hipertensión', 'Traumatismo craneal', 'Embarazo', 'Pruebas de estímulo de la hipófisis', 'Agonistas de dopamina o de GnRH'],
      clinica: '<strong>Cefalea súbita e intensa, vómito, pérdida de visión, visión doble o párpado caído.</strong> Puede haber fiebre, rigidez de cuello, somnolencia o hipotensión.',
      criterios_dx: 'Cuadro súbito más sangrado o infarto en la <strong>resonancia</strong>, que es el mejor estudio. La tomografía suele ser la primera y puede no mostrarla.',
      laboratorio: 'Cortisol, T4 libre, TSH, prolactina, hormonas sexuales, sodio y glucosa. <strong>Tomar la muestra y no esperar el resultado.</strong> Hasta 7 de cada 10 tienen falta de ACTH.',
      dx_diferencial: 'Hemorragia subaracnoidea, meningitis, migraña, trombosis del seno cavernoso.',
      tx_medico: 'Endocrinología, neurocirugía y oftalmología juntas. <strong>Cirugía</strong> si la visión o la conciencia están muy afectadas o empeoran. Si está estable, vigilar con exploraciones repetidas es una opción válida.',
      tx_farmacologico: '<strong>Hidrocortisona 100 a 200 mg IV en bolo</strong>, luego 200 mg en 24 horas en infusión, o 50 mg cada 6 horas. De inmediato si hay inestabilidad, somnolencia, pérdida de agudeza o daño grave del campo visual. La levotiroxina va <strong>después</strong>.',
      criterios_uci: 'Hipotensión, somnolencia, pérdida visual rápida o sodio muy bajo.',
      criterios_tips: 'No hay un plazo mágico de 48 a 72 horas: lo que decide es <strong>cómo evoluciona la visión</strong>. En un paciente estable que irá a cirugía, se acepta en los primeros 7 días. No hay prueba de que dosis altas de corticoide desinflamen.',
      criterios_trasplante: 'Hormonas y visión a las 4 a 8 semanas. Resonancia a los 3 a 6 meses y luego cada año.',
      pronostico: 'La visión suele mejorar con cualquiera de las dos rutas. Cerca de 7 de cada 10 quedan con falta de alguna hormona.',
      algoritmo: ['Cefalea súbita con visión alterada', 'Muestra e hidrocortisona', 'Tomografía y resonancia', '¿Visión o conciencia empeora?', 'Sí: descomprimir', 'No: vigilar']
    },
    {
      nombre: 'Tumor encontrado por casualidad', color: '#4a5a6b',
      definicion: 'Incidentaloma: lesión de la hipófisis vista en un estudio pedido por otro motivo.',
      epidemiologia: 'Aparece en cerca de 1 de cada 10 autopsias. Menos de 10 mm: microadenoma. Desde 10 mm: macroadenoma. Al año crecen unos 3 de cada 100 pequeños y 12 de cada 100 grandes.',
      factores_riesgo: ['Tamaño de 10 mm o más', 'Menos de 5 mm de distancia al quiasma', 'Crecimiento en estudios seguidos', 'Plan de embarazo con lesión cercana al quiasma'],
      clinica: 'La mayoría no da síntomas. Buscar con intención: cambios de manos y cara, leche fuera del embarazo, reglas ausentes, moretones, visión lateral.',
      criterios_dx: 'Tres preguntas: <strong>¿produce de más?, ¿produce de menos?, ¿toca el quiasma?</strong> Todas las personas necesitan las dos primeras, aunque no tengan síntomas.',
      laboratorio: 'Prolactina, IGF-1, cortisol, T4 libre, TSH, FSH, LH y testosterona o estradiol. Si el tumor es grande, <strong>prolactina con la muestra diluida</strong>: una cifra enorme puede leerse como baja. Con signos de Cushing, sus pruebas propias.',
      dx_diferencial: 'Quiste de la bolsa de Rathke, craneofaringioma, meningioma, hipofisitis, metástasis y crecimiento normal del embarazo.',
      tx_medico: '<strong>Cirugía</strong> si hay daño visual, compresión de nervios o apoplejía. Si toca el quiasma, valoración quirúrgica. <strong>Considerarla</strong> si crece, si causa falta de hormonas o si hay plan de embarazo con lesión cercana al quiasma.',
      tx_farmacologico: 'La mayoría no necesita fármacos. La excepción es el <strong>prolactinoma</strong>, que se trata con medicamento y no con cirugía de entrada.',
      criterios_uci: 'Cefalea súbita con pérdida visual o visión doble: apoplejía.',
      criterios_tips: 'Explícalo sin asustar: «es frecuente, casi nunca es cáncer y vamos a revisar que no afecte hormonas ni visión».',
      criterios_trasplante: 'Resonancia: <strong>10 mm o más</strong>, a los 6 a 12 meses y luego cada 1 a 2 años; <strong>menos de 10 mm</strong>, cada 2 a 3 años (la guía de 2011 pedía la primera al año). Más seguido si está a menos de 5 mm del quiasma. Hormonas cada 1 a 2 años.',
      pronostico: 'Casi todos permanecen estables durante años.',
      algoritmo: ['Resonancia de hipófisis', 'Hormonas: de más y de menos', '¿Toca el quiasma? Campimetría', '¿Daño visual? Cirugía', '¿Prolactinoma? Medicamento', 'Lo demás: vigilar']
    },
    {
      nombre: 'Adenoma no funcionante', color: '#4f6b3a',
      definicion: 'Tumor benigno que no produce un exceso de hormona con síntomas. Se descubre por lo que aprieta.',
      fisiopatologia: 'Comprime la glándula sana, el tallo y el quiasma. Al apretar el tallo sube un poco la prolactina, sin ser un prolactinoma.',
      epidemiologia: 'De 37 a 85 % ya tienen falta de alguna hormona al diagnóstico, según cómo se busque. Las más afectadas: hormona de crecimiento y sexuales.',
      factores_riesgo: ['Extensión hacia el quiasma', 'Invasión del seno cavernoso', 'Resto de tumor tras la cirugía', 'Tamaño de 4 cm o más (gigante)'],
      clinica: 'Pérdida de visión hacia los lados, cefalea, poca libido, reglas ausentes, cansancio.',
      criterios_dx: 'Macroadenoma <strong>sin exceso hormonal</strong> en el laboratorio. Una falta de vasopresina al inicio o una visión doble de aparición lenta deben hacer pensar en otra lesión.',
      laboratorio: 'Prolactina: por compresión del tallo suele quedar <strong>por debajo de 100 ng/mL</strong>; por arriba de 250 casi siempre es un prolactinoma. Evaluar todos los ejes.',
      dx_diferencial: 'Prolactinoma, craneofaringioma, hipofisitis, meningioma y metástasis.',
      tx_medico: '<strong>Cirugía por la nariz</strong> si comprime la vía visual. Sin daño visual ni contacto, vigilancia. Radioterapia para restos grandes o recurrencias.',
      tx_farmacologico: 'Reemplazar lo que falte, con <strong>cortisol antes que tiroides</strong>. Si hay falta de cortisol, dosis de estrés para la cirugía.',
      criterios_uci: 'Pérdida visual rápida o cefalea súbita.',
      criterios_tips: 'Un campo visual dañado no siempre se nota. Pregunta si <strong>choca con los marcos de las puertas</strong> o con otros autos al cambiar de carril.',
      criterios_trasplante: 'Tras la cirugía: visión dentro de 3 meses, hormonas a las 6 a 12 semanas y resonancia a los 3 a 6 meses.',
      pronostico: 'La cirugía recupera alguna hormona en hasta 30 % y causa una falta nueva en 2 a 15 %. La mortalidad ronda 1 %.',
      algoritmo: ['Masa de 10 mm o más', 'Prolactina y todos los ejes', 'Campimetría', '¿Compresión? Cirugía', 'Reemplazo', 'Vigilancia de por vida']
    },
    {
      nombre: 'Craneofaringioma y otras masas', color: '#a8562a',
      definicion: 'No todo lo que crece ahí es un adenoma. El craneofaringioma es benigno, pero se pega al hipotálamo y deja secuelas.',
      epidemiologia: 'De 0.5 a 2 casos por millón al año. Hasta la mitad se diagnostica en adultos, sobre todo entre los 50 y los 74 años.',
      factores_riesgo: ['Lesión por arriba de la silla turca', 'Parte quística o calcificada', 'Falta de vasopresina antes de operar', 'Cáncer conocido: pensar en metástasis'],
      clinica: 'Alteración visual en 40 a 84 %, cefalea en cerca de la mitad, reglas alteradas, cansancio, aumento de peso, mucha orina.',
      criterios_dx: 'La <strong>resonancia</strong> orienta: masa por arriba de la silla, sólida y quística, a veces con calcio. La biopsia confirma. Falta de vasopresina desde el inicio: buscar craneofaringioma, inflamación o metástasis antes que adenoma.',
      laboratorio: 'Todos los ejes, sodio y osmolaridad si orina mucho. En el tumor se busca la mutación <strong>BRAF V600E</strong>, presente en casi todos los de tipo papilar.',
      dx_diferencial: 'Quiste de la bolsa de Rathke, germinoma, meningioma, metástasis, aneurisma.',
      tx_medico: 'Cirugía, con o sin radioterapia, en un centro con experiencia. Vigilar el peso, el sueño y la memoria: el hipotálamo también sufre.',
      tx_farmacologico: 'Reemplazo de lo que falte. Si hay mutación BRAF V600E, los <strong>inhibidores de BRAF</strong> pueden reducir el tumor; la experiencia aún es limitada.',
      criterios_uci: 'Sodio muy alto por falta de vasopresina sin sed, hidrocefalia o pérdida visual rápida.',
      criterios_tips: 'En alguien con cáncer que empieza a orinar litros, la causa puede ser una <strong>metástasis en la hipófisis</strong>.',
      criterios_trasplante: 'Resonancia, visión y hormonas durante toda la vida: puede volver años después.',
      pronostico: 'Es benigno, pero sus secuelas pesan: obesidad, falta de hormonas, visión y memoria. Quitarlo completo reduce la recurrencia.',
      algoritmo: ['Masa que no parece adenoma', '¿Orina mucho? Sodio', 'Ejes y campimetría', 'Centro con experiencia', 'Biopsia y BRAF', 'Vigilancia']
    },
    {
      nombre: 'Hipofisitis', color: '#6b4a2e',
      definicion: 'Inflamación de la hipófisis o de su tallo. Puede parecer un tumor y llevar a una cirugía que no hacía falta.',
      fisiopatologia: 'La forma linfocítica es autoinmune. Otras acompañan a enfermedades de todo el cuerpo: IgG4, sarcoidosis, tuberculosis, histiocitosis o vasculitis.',
      epidemiologia: 'La linfocítica predomina en mujeres, a menudo al final del embarazo o después del parto. La de IgG4, en hombres de 55 a 65 años.',
      factores_riesgo: ['Embarazo y posparto', 'Otra enfermedad autoinmune', 'Inmunoterapia', 'Sarcoidosis, tuberculosis o IgG4', 'Timoma y otros tumores'],
      clinica: 'Cefalea en la mitad. Falta de cortisol temprana. <strong>Mucha orina y sed</strong>, que en un adenoma sería raro. Daño visual en 10 a 30 %.',
      criterios_dx: 'Clínica, hormonas y resonancia: <strong>tallo grueso y centrado, crecimiento simétrico y piso de la silla intacto</strong>. Biopsia solo si hay duda y el resultado cambia el tratamiento.',
      laboratorio: 'Todos los ejes, sodio y osmolaridad. Para buscar la causa: IgG4, enzima convertidora, ANCA, estudio de tuberculosis. Los anticuerpos contra la hipófisis ayudan poco. Hasta 1 de cada 4 con IgG4 la tiene normal en sangre.',
      dx_diferencial: 'Adenoma, metástasis, linfoma, germinoma, craneofaringioma y crecimiento normal del embarazo.',
      tx_medico: 'Leve y sin efecto sobre el quiasma: <strong>observar</strong> con resonancia a los 3 a 6 meses. Cerca de la mitad mejora sola en la imagen.',
      tx_farmacologico: 'Reemplazar las hormonas. <strong>Corticoide a dosis altas</strong> si hay cefalea intensa o compresión: se ha usado prednisona 1 mg/kg al día con descenso lento. En IgG4, 30 a 40 mg al día por 1 a 2 meses y descenso en 2 a 6. Si recurre: azatioprina, metotrexato o rituximab.',
      criterios_uci: 'Crisis suprarrenal, pérdida visual o sodio muy alterado.',
      criterios_tips: 'Que mejore con corticoide <strong>no confirma</strong> el diagnóstico: el linfoma también responde.',
      criterios_trasplante: 'Repetir hormonas y resonancia. La recaída es común al bajar el corticoide.',
      pronostico: 'La imagen mejora más que las hormonas: muchas personas necesitan reemplazo permanente.',
      algoritmo: ['Tallo grueso o mucha orina', 'Cortisol primero', '¿Causa de todo el cuerpo?', '¿Compresión? Corticoide', 'Sin compresión: observar', 'Resonancia en 3 a 6 meses']
    },
    {
      nombre: 'Hipofisitis por inmunoterapia', color: '#8a6a2e',
      definicion: 'Inflamación de la hipófisis causada por fármacos que activan las defensas contra el cáncer.',
      fisiopatologia: 'Los anti-CTLA-4 atacan de forma directa a la hipófisis, que también tiene CTLA-4. Los anti-PD-1 y anti-PD-L1 suelen dañar solo la producción de ACTH.',
      epidemiologia: 'Con ipilimumab, entre 3 y 17 %, y más con dosis altas. Con anti-PD-1 o anti-PD-L1, de 1 a 2 %. Combinarlos aumenta la frecuencia y la adelanta.',
      factores_riesgo: ['Ipilimumab, sobre todo a dosis alta', 'Combinación de dos fármacos', 'Hombre y mayor edad', 'Los primeros 2 a 3 meses, aunque puede ser después de terminar'],
      clinica: 'Con ipilimumab: cefalea, cansancio y varias faltas a la vez. Con anti-PD-1: <strong>solo cansancio, náusea y sodio bajo</strong>, fáciles de atribuir al cáncer.',
      criterios_dx: 'Falta de hormonas de reciente aparición con el fármaco como antecedente. <strong>Una resonancia normal no la descarta.</strong> Si hay mucha orina, buscar metástasis.',
      laboratorio: '<strong>Cortisol y ACTH juntos</strong>: una ACTH alta apunta a daño de la suprarrenal. También T4 libre, TSH y sodio. En fase aguda, el estímulo con ACTH puede salir normal por error. Vigilar al menos cada mes los primeros 6 meses.',
      dx_diferencial: 'Metástasis, falta de cortisol por corticoides recientes, tiroiditis por el mismo fármaco, avance del cáncer.',
      tx_medico: 'Avisar a oncología. La inmunoterapia puede posponerse mientras se estabiliza; <strong>suspenderla no mejora la hipófisis</strong>.',
      tx_farmacologico: '<strong>Hidrocortisona a dosis de reemplazo</strong> y luego levotiroxina si hace falta. Dosis altas solo si hay efecto de masa grave, pérdida visual o crisis suprarrenal: no recuperan la glándula y en melanoma se asociaron con menor supervivencia. En crisis: 100 mg IV o IM y luego 200 mg en 24 horas.',
      criterios_uci: 'Hipotensión, vómito, confusión, sodio muy bajo o pérdida visual.',
      criterios_tips: 'Una persona con inmunoterapia, cansancio extremo y sodio bajo necesita <strong>un cortisol hoy</strong>, no solo un cambio de antiemético.',
      criterios_trasplante: 'Tarjeta, equipo de emergencia y plan para enfermedad. Revisar tiroides y gónadas, que a veces se recuperan.',
      pronostico: 'La falta de cortisol suele ser permanente. No impide continuar el tratamiento del cáncer.',
      algoritmo: ['Inmunoterapia y cansancio', 'Cortisol, ACTH y sodio', 'Hidrocortisona', 'Después, levotiroxina', '¿Cefalea o visión? Resonancia', 'Decidir con oncología']
    },
    {
      nombre: 'Síndrome de Sheehan', color: '#7a4a63',
      definicion: 'Daño de la hipófisis por una hemorragia grave en el parto.',
      fisiopatologia: 'En el embarazo la hipófisis crece, pero su riego no aumenta igual. Si cae la presión, se infarta. Con los años puede quedar una <strong>silla turca vacía</strong>.',
      epidemiologia: 'Causa de 6 a 8 % de los hipopituitarismos, y más donde el parto es menos seguro. El diagnóstico tarda <strong>de 7 a 19 años</strong>.',
      factores_riesgo: ['Hemorragia obstétrica', 'Choque o transfusión en el parto', 'Parto sin atención médica', 'Pérdida de embarazo con sangrado'],
      clinica: '<strong>No tuvo leche y la regla no volvió.</strong> Después, cansancio, caída de vello, anemia, sodio bajo e hipoglucemia. En el posparto inmediato: hipotensión y glucosa baja que no ceden.',
      criterios_dx: 'Hipopituitarismo <strong>más</strong> silla turca vacía, parcial o completa. Apoyan: hemorragia, choque o transfusión, falta de leche y reglas que no regresan. La hemorragia ayuda, pero <strong>no es obligatoria</strong>.',
      laboratorio: 'Prolactina baja en el posparto: primera pista. Todos los ejes. Sodio bajo en 21 a 59 %. En las primeras semanas, el estímulo con ACTH puede no detectar la falta.',
      dx_diferencial: 'Hipofisitis linfocítica, depresión posparto, tiroiditis posparto, anemia.',
      tx_medico: 'Preguntar por los partos en toda mujer con hipopituitarismo o sodio bajo sin causa. Densidad ósea.',
      tx_farmacologico: 'Reemplazo de por vida: <strong>hidrocortisona primero</strong>, luego levotiroxina, y estrógenos si es premenopáusica.',
      criterios_uci: 'Hipotensión o hipoglucemia después de una hemorragia obstétrica que ya se controló.',
      criterios_tips: 'Haz la pregunta directa: <strong>«después de su último parto, ¿le bajó la leche?, ¿le volvió la regla?»</strong>. Puede resolver un cansancio de 15 años.',
      criterios_trasplante: 'Hueso, lípidos, ánimo y ejes cada año. La falla puede avanzar con el tiempo.',
      pronostico: 'Bueno con reemplazo. Sin diagnóstico, una infección común puede causar una crisis.',
      algoritmo: ['Hemorragia en el parto', '¿Sin leche ni regla?', 'Cortisol y prolactina', 'Hidrocortisona', 'Resonancia', 'Reemplazo de por vida']
    },
    {
      nombre: 'Silla turca vacía', color: '#3d5a73',
      definicion: 'Líquido cefalorraquídeo ocupa el lugar de la hipófisis, que queda aplanada. Muchas veces es un hallazgo sin consecuencias.',
      fisiopatologia: '<strong>Primaria</strong>: sin causa clara. <strong>Secundaria</strong>: después de un tumor, cirugía, radiación, Sheehan, traumatismo o presión alta dentro del cráneo.',
      epidemiologia: 'Entre 2 y 20 % según el estudio. Más en mujeres con obesidad, hipertensión y cefalea.',
      factores_riesgo: ['Obesidad', 'Hipertensión', 'Hipertensión intracraneal idiopática', 'Parto con hemorragia', 'Traumatismo craneal'],
      clinica: 'Con frecuencia nada. Puede haber cefalea, visión borrosa o reglas alteradas. Rara vez sale líquido claro por la nariz.',
      criterios_dx: 'Se ve en la resonancia: <strong>parcial</strong> si el líquido llena menos de la mitad y <strong>completa</strong> si llena más. Antes de llamarla primaria hay que buscar una causa.',
      laboratorio: 'Una vez, aunque no haya síntomas: <strong>cortisol de la mañana, T4 libre, prolactina, IGF-1 y testosterona o estradiol</strong>. Es la opinión de expertos; no hay estudios que lo demuestren.',
      dx_diferencial: 'Hipertensión intracraneal idiopática, Sheehan, quiste aracnoideo.',
      tx_medico: 'Sin faltas ni síntomas visuales, no necesita tratamiento. Con cefalea y visión borrosa, revisar el <strong>fondo de ojo</strong>.',
      tx_farmacologico: 'Solo se reemplaza lo que falte de verdad, con cortisol primero.',
      criterios_uci: 'Pérdida visual o papiledema.',
      criterios_tips: 'El nombre asusta. Conviene explicar que la hipófisis <strong>está ahí, aplanada</strong>, y que suele funcionar.',
      criterios_trasplante: 'Si todo sale normal y no hay síntomas, no hace falta repetir la imagen de rutina.',
      pronostico: 'Cuatro estudios encontraron falta de alguna hormona en 52 %, pero los autores sospechan que incluyeron casos ya sospechosos. En la población general sería mucho menos.',
      algoritmo: ['Hallazgo en resonancia', '¿Causa secundaria?', 'Hormonas una vez', '¿Cefalea o visión? Fondo de ojo', 'Normal: tranquilizar']
    },
    {
      nombre: 'Después de un traumatismo craneal', color: '#8a5a2b',
      definicion: 'Un golpe fuerte puede dañar la hipófisis o su tallo. La falta de hormonas se confunde con las secuelas del golpe.',
      fisiopatologia: 'Falla el riego de la glándula por lesión de sus venas, hipotensión, falta de oxígeno o hinchazón cerebral.',
      epidemiologia: 'Alrededor de 1 de cada 4 en un análisis conjunto, y 35 % en los graves. Muchas alteraciones de los primeros días <strong>desaparecen solas</strong>.',
      factores_riesgo: ['Traumatismo grave', 'Fractura de la base del cráneo', 'Daño axonal difuso', 'Hipotensión o falta de oxígeno', 'Estancia larga en terapia intensiva'],
      clinica: 'Cansancio, ánimo bajo, poca motivación, poca libido o reglas ausentes meses después. En fase aguda: hipotensión que no responde, hipoglucemia o sodio alterado.',
      criterios_dx: 'Fase aguda: <strong>no medir hormonas de rutina</strong>; solo si se sospecha falta de cortisol. A los <strong>3 a 6 meses</strong>: pruebas a quien estuvo ingresado más de 48 horas, o a quien tenga síntomas.',
      laboratorio: 'A las 9 de la mañana: cortisol, T4 libre, TSH, FSH, LH, testosterona o estradiol y sodio. Esta guía usa <strong>100 y 400 nmol/L</strong> (3.6 y 14.5 µg/dL): por debajo, tratar; en medio, enviar a endocrinología con cobertura en enfermedad; por arriba, no suele hacer falta.',
      dx_diferencial: 'Depresión, estrés postraumático, secuela cognitiva. Buscar depresión en todos.',
      tx_medico: 'Mucha orina con sodio alto: falta de vasopresina, casi siempre pasajera. Sodio bajo: revisar cortisol antes de llamarlo secreción inadecuada de vasopresina.',
      tx_farmacologico: 'Sospecha de falta de cortisol: tomar la muestra y dar <strong>hidrocortisona 50 mg cada 6 a 8 horas</strong>, IV o IM. Falta de vasopresina: <strong>una dosis</strong> de desmopresina de 0.5 µg subcutánea y volver a valorar, con cautela si la presión intracraneal está alta.',
      criterios_uci: 'Hipotensión que no cede con líquidos ni vasopresores, hipoglucemia o sodio que cambia rápido.',
      criterios_tips: 'Un joven que «no volvió a ser el mismo» seis meses después de un choque merece un perfil de hipófisis.',
      criterios_trasplante: 'La prueba de hormona de crecimiento se deja para después de 12 meses: antes puede recuperarse sola.',
      pronostico: 'La mayoría mejora en el primer año. Son más duraderas las faltas de hormona de crecimiento y sexuales.',
      algoritmo: ['Aguda: solo si hay sospecha', 'Muestra e hidrocortisona', 'Alta: cita a 3 a 6 meses', 'Perfil a las 9', '¿Alterado? Endocrinología', 'Buscar depresión']
    },
    {
      nombre: 'Después de la cirugía de hipófisis', color: '#3f6b52',
      definicion: 'Dos vigilancias a la vez: el <strong>sodio</strong>, que puede subir y luego bajar, y el <strong>cortisol</strong>.',
      fisiopatologia: 'Al manipular el tallo, primero falta vasopresina (mucha orina, sodio alto). Días después las células dañadas la sueltan de golpe (sodio bajo). En 3 a 4 % hay tres fases, y la última es la falta permanente.',
      epidemiologia: 'Falta de vasopresina en 18 a 31 %, casi siempre pasajera, a las 24 a 48 horas. Sodio bajo en 4 a 20 % por exceso de vasopresina, entre los días 3 y 10.',
      factores_riesgo: ['Tumor grande', 'Salida de líquido cefalorraquídeo', 'Edad joven', 'Desmopresina en horario fijo', 'Beber mucha agua por costumbre'],
      clinica: '<strong>Días 1 y 2</strong>: orina abundante y sed. <strong>Días 3 a 10</strong>, muchas veces ya en casa: cefalea, náusea, confusión o convulsión por sodio bajo.',
      criterios_dx: 'Orina de más de 50 mL/kg al día con orina diluida y sodio normal alto o alto: falta de vasopresina. Sodio menor de 135 mEq/L en la primera o segunda semana: exceso de vasopresina, <strong>una vez descartada la falta de cortisol</strong>.',
      laboratorio: 'Sodio y orina varias veces al día al inicio; después, un sodio alrededor del <strong>día 7</strong>. Cortisol de la mañana en los primeros días: 15 µg/dL o más predice un eje sano. T4 libre a las 6 a 8 semanas.',
      dx_diferencial: 'Exceso de líquidos en suero, falta de cortisol, diuréticos, meningitis.',
      tx_medico: 'Si tiene sed y puede beber, a menudo basta con agua. <strong>Limitar los líquidos es una opción</strong>: en un ensayo de un solo centro, 1 litro al día del día 3 al 14 llevó el sodio menor de 125 de 7.4 a 0 %. No se probó en quien tenía falta de vasopresina, cardiaca o renal.',
      tx_farmacologico: 'Desmopresina <strong>solo cuando reaparece la orina abundante</strong>, no en horario fijo la primera semana. Falta de cortisol previa: hidrocortisona a dosis de estrés y descenso. Eje normal: individualizar.',
      criterios_uci: 'Sodio menor de 125, convulsión, salida de líquido claro por la nariz, fiebre con rigidez de cuello o pérdida visual.',
      criterios_tips: 'Al alta, por escrito: «si entre el día 3 y el 10 tiene <strong>dolor de cabeza, náusea o confusión</strong>, venga por un sodio. No beba agua de más».',
      criterios_trasplante: 'Revisar todos los ejes desde las 6 semanas y después de forma periódica. Intentar al menos una vez retirar la desmopresina.',
      pronostico: 'La mayoría de las alteraciones del sodio ceden en días.',
      algoritmo: ['Días 1 y 2: orina y sodio', 'Cortisol de la mañana', 'Días 3 a 10: sodio bajo', '¿Bajo? Revisar cortisol', 'Ejes a las 6 semanas', 'Resonancia a los 3 a 6 meses']
    },
    {
      nombre: 'Vivir con reemplazo', color: '#5d5678',
      definicion: 'El reemplazo sustituye lo que falta, pero no se ajusta solo. La persona debe saber qué cambiar cuando se enferma, se opera o se embaraza.',
      fisiopatologia: 'Unas hormonas cambian la dosis de otras: el estrógeno oral y la hormona de crecimiento pueden aumentar la necesidad de levotiroxina, y algunos antiepilépticos destruyen más rápido el corticoide.',
      factores_riesgo: ['Vómito o diarrea', 'Cirugía sin plan', 'Embarazo y parto', 'Inicio de fenitoína o carbamazepina', 'Quedarse sin medicamento'],
      clinica: '<strong>Falta</strong>: cansancio, náusea, mareo, hipoglucemia. <strong>Exceso</strong>: peso, moretones, glucosa y presión altas, hueso frágil.',
      criterios_dx: 'La dosis de hidrocortisona se juzga <strong>por la clínica</strong>. La de levotiroxina, por la <strong>T4 libre</strong>. La de hormona de crecimiento, por la IGF-1.',
      laboratorio: 'T4 libre cada año, y en el embarazo <strong>cada 4 a 6 semanas</strong>. Repetirla al iniciar o dejar estrógenos u hormona de crecimiento. Sodio en quien usa desmopresina.',
      dx_diferencial: 'Cansancio persistente: anemia, depresión, sueño, dosis mal repartida, falta de hormona de crecimiento.',
      tx_medico: 'Tarjeta o pulsera, equipo inyectable y un familiar que sepa usarlo. Repasarlo en cada consulta.',
      tx_farmacologico: 'Cirugía menor o moderada: hidrocortisona <strong>25 a 75 mg en 24 horas</strong>. Cirugía mayor: <strong>100 mg IV y luego 200 mg en 24 horas</strong>. Embarazo: hidrocortisona, a veces más en el tercer trimestre; <strong>no dexametasona</strong>; dosis de cirugía mayor en el trabajo de parto activo; suspender la hormona de crecimiento.',
      criterios_uci: 'Vómito con falta de cortisol, aunque «solo sea» gastroenteritis.',
      criterios_tips: 'Con desmopresina, una vez por semana conviene <strong>dejar que vuelva la orina abundante</strong> antes de la siguiente dosis: evita que el sodio baje sin aviso.',
      criterios_trasplante: 'Cada año: síntomas, peso, presión, T4 libre, sodio, hueso, visión si hay tumor y repaso del plan de emergencia.',
      pronostico: 'Permite una vida normal. Casi todas las crisis se pueden prevenir.',
      algoritmo: ['Hidrocortisona nunca falta', 'Fiebre: subir la dosis', 'Vómito: inyección y urgencias', 'T4 libre cada año', 'Embarazo: revisión cada 4 a 6 semanas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres errores repetidos: dar levotiroxina sin revisar el cortisol, bajarla porque la TSH salió baja y esperar resultados con un paciente hipotenso.',
    parametros: [
      'Presión, glucosa capilar y estado de alerta',
      'Agudeza, campo visual y pupilas, varias veces al día en la apoplejía',
      'Orina de cada turno y peso diario',
      'Sodio cada 6 a 12 horas si la orina o el sodio cambian',
      'Hidrocortisona indicada, con horarios y vía',
      'Desmopresina a demanda, no en horario fijo',
      'Líquido claro por la nariz o rigidez de cuello tras la cirugía'
    ],
    criterios_uci_general: 'Apoplejía con pérdida visual o somnolencia, crisis suprarrenal, sodio menor de 125 o que cambia rápido, convulsión.',
    criterios_tips_general: 'Endocrinología ante cualquier falta confirmada. Neurocirugía con experiencia si hay compresión o apoplejía. Oftalmología si la lesión se acerca al quiasma.',
    criterios_trasplante_general: 'Al alta: dosis de hidrocortisona por escrito, plan para fiebre y vómito, fecha del sodio de control, fecha de los ejes y a quién llamar.',
    prevencion: '<strong>Cortisol antes que levotiroxina, siempre.</strong> <strong>Preguntar por partos, golpes, opioides e inmunoterapia.</strong> <strong>Tarjeta y equipo inyectable</strong> en toda falta de cortisol. <strong>Un sodio en la primera semana</strong> tras la cirugía.'
  }
};

export const compCites = {
  'Cuándo sospecharlo y qué pedir': { fisiopatologia: [1, 9, 10], epidemiologia: [13], factores_riesgo: [1, 2], criterios_dx: [1, 3], laboratorio: [1, 3], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [3], criterios_trasplante: [1] },
  'Falta de cortisol': { factores_riesgo: [1, 3], criterios_dx: [1], laboratorio: [1, 11, 12], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Falta de hormona tiroidea': { factores_riesgo: [2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [1, 2], criterios_trasplante: [1, 2], pronostico: [1] },
  'Falta de hormonas sexuales': { definicion: [9], factores_riesgo: [1, 3], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1] },
  'Falta de hormona de crecimiento': { epidemiologia: [9, 13, 14], criterios_dx: [1], laboratorio: [1, 9], dx_diferencial: [3], tx_farmacologico: [1], criterios_tips: [1, 11], criterios_trasplante: [1] },
  'Apoplejía hipofisaria': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [1, 7, 8], dx_diferencial: [7], tx_medico: [7], tx_farmacologico: [1, 7, 8], criterios_tips: [7], criterios_trasplante: [7], pronostico: [7] },
  'Tumor encontrado por casualidad': { epidemiologia: [4, 6], factores_riesgo: [4, 6], criterios_dx: [4, 5], laboratorio: [4, 5, 6], tx_medico: [4, 6], tx_farmacologico: [4], criterios_trasplante: [4, 6], pronostico: [6] },
  'Adenoma no funcionante': { fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], criterios_dx: [9], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [1, 5], criterios_trasplante: [9], pronostico: [9] },
  'Craneofaringioma y otras masas': { epidemiologia: [16], factores_riesgo: [10, 16], clinica: [16], criterios_dx: [10, 16], laboratorio: [16], tx_medico: [16], tx_farmacologico: [16], criterios_tips: [10], pronostico: [16] },
  'Hipofisitis': { fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [10], criterios_tips: [10], criterios_trasplante: [10], pronostico: [10] },
  'Hipofisitis por inmunoterapia': { fisiopatologia: [10, 11], epidemiologia: [10, 11], factores_riesgo: [10, 11], clinica: [10, 11], criterios_dx: [10], laboratorio: [10, 11], tx_medico: [10, 11], tx_farmacologico: [10, 11], criterios_trasplante: [10, 11], pronostico: [10, 11] },
  'Síndrome de Sheehan': { epidemiologia: [12], factores_riesgo: [12], clinica: [12], criterios_dx: [12], laboratorio: [12], tx_farmacologico: [1, 2], criterios_trasplante: [12] },
  'Silla turca vacía': { definicion: [13], fisiopatologia: [13], epidemiologia: [13], factores_riesgo: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], tx_farmacologico: [1, 13], pronostico: [13] },
  'Después de un traumatismo craneal': { fisiopatologia: [14], epidemiologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], laboratorio: [14], dx_diferencial: [14], tx_medico: [14], tx_farmacologico: [14], criterios_trasplante: [14], pronostico: [14] },
  'Después de la cirugía de hipófisis': { fisiopatologia: [9], epidemiologia: [1, 9], factores_riesgo: [1, 9], criterios_dx: [1, 9, 15], laboratorio: [1, 9], tx_medico: [9, 15], tx_farmacologico: [1, 9], criterios_trasplante: [1] },
  'Vivir con reemplazo': { fisiopatologia: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Cefalea súbita y párpado caído', p: 'Apoplejía hipofisaria', desc: 'Muestra, hidrocortisona y resonancia. No esperar el laboratorio.' },
  { s: 'Choca con los marcos de las puertas', p: 'Compresión del quiasma', desc: 'Pierde la visión hacia los lados sin darse cuenta.' },
  { s: 'No tuvo leche ni volvió la regla', p: 'Síndrome de Sheehan', desc: 'Preguntar por hemorragia en el parto, aunque hayan pasado años.' },
  { s: 'T4 libre baja con TSH «normal»', p: 'Hipotiroidismo central', desc: 'Una TSH normal con T4 baja no es normal.' },
  { s: 'Hipotensión tras iniciar levotiroxina', p: 'Falta de cortisol oculta', desc: 'Hidrocortisona de inmediato.' },
  { s: 'Mucha orina al empezar hidrocortisona', p: 'Falta de vasopresina descubierta', desc: 'El cortisol bajo la escondía.' },
  { s: 'Inmunoterapia, cansancio y sodio de 126', p: 'Hipofisitis', desc: 'Pedir cortisol y ACTH, aunque la resonancia sea normal.' },
  { s: 'Confusión siete días después de operar la hipófisis', p: 'Sodio bajo', desc: 'Suele ocurrir ya en casa.' }
];

export const escalaRefs = {
  'Cortisol y tiroides: qué falta y qué va primero (calculadora disponible)': [1, 2],
  'Tumor encontrado por casualidad: qué sigue (calculadora disponible)': [4, 6]
};
export const escalaCalc = {
  'Cortisol y tiroides: qué falta y qué va primero (calculadora disponible)': 'ejesHipofisis',
  'Tumor encontrado por casualidad: qué sigue (calculadora disponible)': 'incidentalomaHipofisis'
};

export const compGroups = [
  { title: 'Lo que falta', items: ['Cuándo sospecharlo y qué pedir', 'Falta de cortisol', 'Falta de hormona tiroidea', 'Falta de hormonas sexuales', 'Falta de hormona de crecimiento'] },
  { title: 'La urgencia y las masas', items: ['Apoplejía hipofisaria', 'Tumor encontrado por casualidad', 'Adenoma no funcionante', 'Craneofaringioma y otras masas'] },
  { title: 'Otras causas', items: ['Hipofisitis', 'Hipofisitis por inmunoterapia', 'Síndrome de Sheehan', 'Silla turca vacía', 'Después de un traumatismo craneal'] },
  { title: 'Después', items: ['Después de la cirugía de hipófisis', 'Vivir con reemplazo'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cuatro grupos. Si solo hay tiempo para dos: «Falta de cortisol» y «Apoplejía hipofisaria».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Laboratorio a las 8 de la mañana, resonancia de hipófisis y campos visuales. Si el paciente está grave, primero hidrocortisona.';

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
  root: { title: 'Hipófisis enferma', color: '#5d5678', target: 'definicion' },
  branches: [
    { title: '¿Falta algo?', sub: 'Laboratorio a las 8', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Cortisol', sub: 'Siempre primero', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Tiroides', sub: 'Ajustar con T4 libre', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: '¿Hay una masa?', sub: 'Resonancia', color: '#4a5a6b', target: 'clasificacion', leaves: [
      { title: 'Toca el quiasma', sub: 'Campimetría', color: '#a8562a', target: 'clasificacion' },
      { title: 'No lo toca', sub: 'Hormonas y vigilar', color: '#4a5a6b', target: 'clasificacion' }
    ] },
    { title: '¿Fue súbito?', sub: 'Cefalea y visión', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Apoplejía', sub: 'Hidrocortisona ya', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 7, 12], laboratorio: [1, 4, 9], no_invasivos: [4, 9], imagen: [4, 7, 10] };
export const clasificacionCite = [1, 4, 9];
export const seguimientoCite = [1, 7, 9];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const paso = (i, num, t, s, color) => {
  const y = 8 + i * 76;
  return `
  <circle cx="34" cy="${y + 31}" r="22" fill="${color}" opacity="0.34" stroke="${color}" stroke-width="2"/>
  <text x="34" y="${y + 37}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${num}</text>
  <rect x="70" y="${y}" width="404" height="62" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="86" y="${y + 26}" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="86" y="${y + 47}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
};
const salida = (x, t, l1, l2, l3, color) => `
  <rect x="${x}" y="262" width="230" height="104" rx="8" fill="${color}" opacity="0.18" stroke="${color}" stroke-width="2"/>
  <text x="${x + 115}" y="286" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + 115}" y="310" text-anchor="middle" font-size="13.5" fill="var(--ink)">${l1}</text>
  <text x="${x + 115}" y="330" text-anchor="middle" font-size="13.5" fill="var(--ink)">${l2}</text>
  <text x="${x + 115}" y="350" text-anchor="middle" font-size="13.5" fill="var(--ink)">${l3}</text>`;
export const figuras = {
  'orden-reemplazo': {
    titulo: 'El orden del reemplazo',
    fuente: 'Endocrine Society, 2016, y European Thyroid Association, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 346" role="img" aria-labelledby="hr-title hr-desc">
      <title id="hr-title">Orden para reemplazar las hormonas de la hipófisis</title>
      <desc id="hr-desc">Uno, cortisol con hidrocortisona. Dos, tiroides con levotiroxina, ajustada con T4 libre. Tres, hormonas sexuales. Cuatro, hormona de crecimiento. Si el orden se invierte entre los dos primeros puede haber crisis suprarrenal.</desc>
      ${paso(0, '1', 'Cortisol', 'Hidrocortisona 15 a 20 mg al día', ROJO)}
      ${paso(1, '2', 'Tiroides', 'Levotiroxina. Se ajusta con T4 libre, no con TSH', AZUL)}
      ${paso(2, '3', 'Hormonas sexuales', 'Preguntar antes si desea hijos', MORADO)}
      ${paso(3, '4', 'Hormona de crecimiento', 'Al final, y solo en algunas personas', VERDE)}
      <text x="240" y="332" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Invertir 1 y 2 puede causar una crisis</text>
    </svg>`
  },
  'ruta-apoplejia': {
    titulo: 'Apoplejía: qué hacer y en qué orden',
    fuente: 'Boyke y colaboradores, 2026, y Endocrine Society, 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 376" role="img" aria-labelledby="ap-title ap-desc">
      <title id="ap-title">Ruta de atención de la apoplejía hipofisaria</title>
      <desc id="ap-desc">Uno, sospecha por cefalea súbita con visión alterada. Dos, tomar muestra y dar hidrocortisona 100 a 200 miligramos por vena. Tres, resonancia. Si la visión o la conciencia están muy afectadas o empeoran, cirugía. Si está estable, vigilar con exploraciones repetidas.</desc>
      ${paso(0, '1', 'Cefalea súbita y visión alterada', 'También vómito, párpado caído o hipotensión', AMBAR)}
      ${paso(1, '2', 'Muestra e hidrocortisona', '100 a 200 mg IV, sin esperar el resultado', ROJO)}
      ${paso(2, '3', 'Resonancia y tres equipos', 'Endocrinología, neurocirugía y oftalmología', AZUL)}
      ${salida(4, 'Cirugía', 'Visión o conciencia', 'muy afectadas,', 'o que empeoran', ROJO)}
      ${salida(246, 'Vigilar', 'Estable o mejorando:', 'explorar varias veces', 'al día', VERDE)}
    </svg>`
  }
};
