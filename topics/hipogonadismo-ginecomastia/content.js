// topics/hipogonadismo-ginecomastia/content.js - Hipogonadismo en el varón, tratamiento con testosterona y ginecomastia.
// Fuentes (los números son los de bibliografia[]):
//   [1] Endocrine Society 2018 (PDF en Bibliografia/).   [2] Posicionamiento brasileño 2026.   [3] Posicionamiento británico 2023, medición.
//   [4] Society for Endocrinology 2026, anabólicos.   [5] Panel europeo sobre TRAVERSE 2026.   [6] Shenoy 2024, obesidad.   [7] Mehmet 2025, Klinefelter.
//   [8] Cuhaci 2014, [9] Barros 2012, [10] Johnson 2011 y [11] Metwalley 2024 (adolescentes): ginecomastia.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - Testosterona total: menos de 264 ng/dL baja, 264 a 350 dudosa, más de 350 normal [2]. Los británicos usan 8 y 12 nmol/L (231 y 346) [3].
//   - Sin testosterona solo por la edad, para bajar de peso ni para controlar la glucosa. En obesidad, primero bajar de peso.
//   - Corazón: sin más infartos ni muertes, con un poco más de fibrilación auricular [5]. Se conserva la espera de 6 meses tras infarto o ictus [1].
//   - Tras anabólicos: sin gonadotropina, clomifeno ni inhibidores de aromatasa de rutina [4]. [2] sí los admite; el desacuerdo va escrito.
//   - Ginecomastia: estudio dirigido [8, 10], no panel para todos ([9] sí lo pide). Tamoxifeno 20 mg como uso no aprobado, evidencia baja.
// No accesibles y por eso no citadas: guía europea de ginecomastia 2019 y artículo original de TRAVERSE.
// Sin cita, por criterio clínico: parte de «Cuándo es urgente» y de los diagnósticos diferenciales, y los guiones para hablar con el paciente.

export const meta = {
  id: 'hipogonadismo-ginecomastia',
  titulo: 'Hipogonadismo y ginecomastia',
  accent: '#4a6275'
};

export const definicionText = `<p style="margin:0 0 14px;">El hipogonadismo del varón es <strong>síntomas más testosterona baja confirmada</strong>. Las dos cosas. Un número bajo sin síntomas no basta, y el cansancio con testosterona normal tampoco.</p>
<p style="margin:0 0 14px;">El orden evita casi todos los errores: medir bien (en ayuno, por la mañana, <strong>dos veces</strong>), y después pedir LH y FSH para saber <strong>si falla el testículo o la hipófisis</strong>. Muchas veces la causa se puede quitar: obesidad, opioides, corticoides o anabólicos.</p>
<p style="margin:0;">La ginecomastia es <strong>glándula, no grasa</strong>. Aparece cuando los estrógenos pesan más que los andrógenos. Suele ser benigna, y casi siempre se aclara con la mano y con una buena lista de medicamentos.</p>`;
export const definicionCite = [1, 2, 8];

export const bibliografia = [
  'Bhasin S, Brito JP, Cunningham GR, Hayes FJ, Hodis HN, Matsumoto AM, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744. doi:10.1210/jc.2018-00229',
  'Hohl A, Lopes L, Ronsoni MF, Miranda EP, Fighera TM, Facio FN, et al. Care of Patients with Male Hypogonadism: A Joint Position Statement from the Brazilian Society of Endocrinology and Metabolism (SBEM), the Brazilian Society of Urology (SBU), and the Brazilian Association for Sexual Medicine and Health (ABEMSS). Int Braz J Urol. 2026;52(3):e20250610. doi:10.1590/S1677-5538.IBJU.2025.0610',
  "Jayasena CN, de Silva NL, O'Reilly MW, MacKenzie F, Marrington R, Jones H, et al. Standardising the biochemical confirmation of adult male hypogonadism; a joint position statement by the Society for Endocrinology and Association of Clinical Biochemistry and Laboratory Medicine. Ann Clin Biochem. 2023;60(4):223-227. doi:10.1177/00045632231179022",
  'Grant B, Jayasena CN, Nag S, Quinton R. Management of non-medical androgen use: a position statement by the Society for Endocrinology. Endocr Connect. 2026;15(9):e260361. doi:10.1530/EC-26-0361',
  'Zitzmann M, Rastrelli G, Murray RD, Edwards D, Reisman Y, Rao PM, et al. Cardiovascular safety of testosterone therapy: Insights from the TRAVERSE trial and beyond: A position statement of the European Expert Panel for Testosterone Research. Andrology. 2026;14(1):294-302. doi:10.1111/andr.70062',
  'Shenoy MT, Mondal S, Fernandez CJ, Pappachan JM. Management of male obesity-related secondary hypogonadism: A clinical update. World J Exp Med. 2024;14(2):93689. doi:10.5493/wjem.v14.i2.93689',
  'Mehmet B, Dwyer AA, Jayasena CN, Gillard S, Llahana S. Update on Physical, Psychological, and Quality of Life Management in Klinefelter Syndrome. J Clin Endocrinol Metab. 2025;110(8):e2435-e2445. doi:10.1210/clinem/dgaf261',
  'Cuhaci N, Polat SB, Evranos B, Ersoy R, Cakir B. Gynecomastia: Clinical evaluation and management. Indian J Endocrinol Metab. 2014;18(2):150-158. doi:10.4103/2230-8210.129104',
  'Barros AC, Sampaio MC. Gynecomastia: physiopathology, evaluation and treatment. Sao Paulo Med J. 2012;130(3):187-197. doi:10.1590/s1516-31802012000300009',
  'Johnson RE, Kermott CA, Murad MH. Gynecomastia - evaluation and current treatment options. Ther Clin Risk Manag. 2011;7:145-148. doi:10.2147/TCRM.S10181',
  'Metwalley KA, Farghaly HS. Gynecomastia in adolescent males: current understanding of its etiology, pathophysiology, diagnosis, and treatment. Ann Pediatr Endocrinol Metab. 2024;29(2):75-81. doi:10.6065/apem.2346142.071'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Datos que sí orientan',
      tituloB: 'Datos que solos no dicen nada',
      compensada: 'Pubertad incompleta o retrasada. Pérdida de vello axilar y púbico. <strong>Testículos menores de 6 mL.</strong> También sugieren: menos deseo, menos erecciones matutinas, ginecomastia, infertilidad, bochornos y fractura con golpe leve.',
      descompensada: 'Cansancio, ánimo bajo, mal sueño, falta de concentración, aumento de grasa o anemia leve. Son frecuentes y casi siempre tienen otra causa: depresión, apnea, fármacos u obesidad.'
    },
    laboratorio: [
      { prueba: 'Testosterona total', utilidad: '<strong>Primera prueba.</strong> Entre las 7 y las 10 de la mañana, en ayuno y sin enfermedad aguda. Si sale baja, se repite otro día.' },
      { prueba: 'Testosterona libre calculada', utilidad: 'Con total dudosa (264 a 350 ng/dL) o si algo altera la globulina que la transporta (SHBG). Necesita SHBG y albúmina. Baja: menos de 6.5 ng/dL.' },
      { prueba: 'LH y FSH', utilidad: 'Solo cuando la testosterona baja ya está confirmada. Altas: falla el testículo. Bajas o normales: falla la hipófisis o el hipotálamo.' },
      { prueba: 'Prolactina y saturación de transferrina', utilidad: 'En todo hipogonadismo secundario. Buscan prolactinoma y sobrecarga de hierro.' },
      { prueba: 'Cariotipo', utilidad: 'En hipogonadismo primario sin causa clara, sobre todo con testículos pequeños.' }
    ],
    no_invasivos: [
      { metodo: 'Orquidómetro de Prader', interpretacion: 'Mide el testículo por comparación, en segundos. Cambia el diagnóstico más que muchos estudios.', cutoff: 'Menos de 6 mL: muy pequeño' },
      { metodo: 'Palpación de la mama entre dos dedos', interpretacion: 'Disco firme y centrado bajo el pezón: ginecomastia. Sin tope hasta llegar al pezón: grasa.', cutoff: 'Masa dura fuera de la areola: buscar cáncer' },
      { metodo: 'Análisis de semen', interpretacion: 'Antes de iniciar testosterona en quien quiere hijos.', cutoff: 'Menos de 16 millones/mL: baja' }
    ],
    imagen: [
      { modalidad: 'Resonancia de hipófisis', hallazgos: 'En hipogonadismo secundario con testosterona de 150 ng/dL o menos, prolactina alta persistente, falta de otras hormonas, cefalea o pérdida de campo visual.' },
      { modalidad: 'Mastografía', hallazgos: 'Si hay sospecha de cáncer. Sensibilidad y especificidad cercanas a 90 %.' },
      { modalidad: 'Ultrasonido testicular', hallazgos: 'Con masa palpable, dolor o exploración difícil. No es de rutina.' },
      { modalidad: 'Densitometría', hallazgos: 'En hipogonadismo con riesgo de fractura, sobre todo después de los 50 años.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Primario:</strong> falla el testículo; LH y FSH altas. <strong>Secundario:</strong> falla la hipófisis o el hipotálamo; LH y FSH bajas o normales, que aquí es anormal. <strong>Orgánico:</strong> hay una lesión y suele ser para siempre. <strong>Funcional:</strong> obesidad, fármacos o enfermedad frenan un eje sano, y puede revertir.',
    escalas: [
      { nombre: '¿Es hipogonadismo? Lectura de testosterona, LH y FSH (calculadora disponible)', componentes: 'Dos muestras · condiciones de la toma · síntomas · testosterona libre · LH y FSH', formula: 'Cortes de 264 y 350 ng/dL para la total, y 6.5 ng/dL para la libre calculada.', interpretacion: 'Dice si repetir, descartar o seguir con el estudio de la causa.' },
      { nombre: 'Antes de iniciar testosterona (calculadora disponible)', componentes: 'Diagnóstico · hijos · próstata y mama · hematocrito · apnea · corazón', formula: 'Lista de la Endocrine Society de 2018.', interpretacion: 'Separa lo que la impide, lo que hay que estudiar primero y lo que permite empezar.' },
      { nombre: 'Vigilancia con testosterona (calculadora disponible)', componentes: 'Hematocrito · antígeno prostático · testosterona según la presentación', formula: 'Límites: hematocrito de 54 % y aumento del antígeno de 1.4 ng/mL en 12 meses.', interpretacion: 'Dice si seguir, ajustar, suspender o enviar a urología.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Hipogonadismo: cuándo sospecharlo', color: '#4a6275', figura: 'eje-falla',
      definicion: 'Síntomas y signos de falta de andrógenos <strong>más</strong> testosterona baja de forma consistente.',
      fisiopatologia: 'El hipotálamo ordena a la hipófisis, y esta al testículo. LH produce testosterona; FSH sostiene los espermatozoides. Se puede romper en cualquiera de los tres niveles.',
      epidemiologia: 'Las cifras van de 2 % a más de 30 % según a quién se estudie. Con la edad, la testosterona total baja cerca de 1.6 % al año.',
      factores_riesgo: ['Obesidad y diabetes', 'Opioides o corticoides', 'Uso de anabólicos', 'Quimioterapia o radiación', 'Testículo no descendido', 'Enfermedad de la hipófisis'],
      clinica: 'Pregunta por deseo y erecciones matutinas: orientan más que el cansancio. Pregunta por el olfato, por hijos y por suplementos del gimnasio. <strong>Explora los testículos siempre.</strong>',
      criterios_dx: 'Cuadro compatible y testosterona total baja en <strong>dos mañanas distintas</strong>, en ayuno. No se busca en hombres sin síntomas.',
      laboratorio: 'Testosterona total. Si se confirma baja: LH y FSH. Los cuestionarios no son lo bastante específicos para sustituirlas.',
      dx_diferencial: 'Depresión, apnea del sueño, hipotiroidismo, anemia, efecto de antidepresivos, problemas de pareja.',
      tx_medico: 'Primero la causa. Un síntoma vago con testosterona normal no se trata con testosterona.',
      tx_farmacologico: 'Testosterona solo con diagnóstico confirmado y sin contraindicaciones.',
      criterios_uci: 'Cefalea súbita con pérdida visual o presión baja: pensar en apoplejía hipofisaria. Es urgente.',
      criterios_tips: 'Un paciente puede llegar con un estudio aislado de la tarde. No lo trates: <strong>repítelo bien</strong>.',
      criterios_trasplante: 'Endocrinología si es secundario, si la causa no está clara o si quiere hijos. Urología si hay masa testicular o próstata anormal.',
      pronostico: 'El funcional puede revertir. El orgánico suele necesitar tratamiento de por vida.',
      algoritmo: ['¿Síntomas compatibles?', 'Explorar testículos y mama', 'Testosterona en ayuno', 'Repetir si es baja', 'LH y FSH', 'Buscar la causa']
    },
    {
      nombre: 'Testosterona: cómo medirla bien', color: '#3d5a73',
      definicion: 'La testosterona cambia con la hora, la comida, el sueño y la enfermedad. Una toma mala inventa hipogonadismo.',
      fisiopatologia: 'Cerca de 60 % viaja pegada a la SHBG y 38 % a la albúmina. Solo 2 % va libre. Si la SHBG cambia, la total engaña.',
      epidemiologia: '<strong>30 % de los hombres con una primera cifra baja</strong> tiene un valor normal al repetirla.',
      factores_riesgo: ['Muestra de la tarde', 'Después de comer', 'Enfermedad aguda', 'Desvelo o turno nocturno', 'Biotina en suplementos', 'Obesidad (baja la SHBG)'],
      clinica: '<strong>Bajan la SHBG:</strong> obesidad, diabetes, hipotiroidismo, acromegalia, síndrome nefrótico, corticoides. <strong>La suben:</strong> edad, cirrosis, hepatitis, hipertiroidismo, VIH, estrógenos, algunos anticonvulsivos.',
      criterios_dx: '<strong>Menos de 264 ng/dL (9.2 nmol/L): baja. De 264 a 350: dudosa. Más de 350: normal</strong> en casi todos. En la zona dudosa decide la libre calculada: baja si es menor de 6.5 ng/dL.',
      laboratorio: 'Entre 7 y 10 de la mañana, en ayuno, tras dormir bien. Segunda muestra otro día, de preferencia 4 semanas después. Suspender biotina al menos 72 horas antes.',
      dx_diferencial: 'SHBG baja por obesidad: total baja con libre normal. SHBG alta por cirrosis o edad: total normal con libre baja.',
      tx_medico: 'Corregir la toma antes que tratar. En trabajador nocturno la lectura es difícil: pedir ayuda a endocrinología.',
      tx_farmacologico: 'Ninguno mientras no haya dos cifras bajas.',
      criterios_uci: 'No se mide durante una hospitalización por enfermedad aguda: sale baja y no sirve.',
      criterios_tips: '<strong>Las sociedades no usan el mismo corte.</strong> Los británicos ponen el probable en menos de 8 nmol/L (231 ng/dL) y el improbable en más de 12 (346). Un solo valor por encima de 12 suele descartar.',
      criterios_trasplante: 'Usar el mismo laboratorio al repetir. Los métodos no coinciden entre sí.',
      pronostico: 'Medir bien evita tratamientos de por vida que nadie necesitaba.',
      algoritmo: ['Ayuno y mañana', '¿Más de 350? Descarta', '¿Menos de 264? Repetir', '¿264 a 350? SHBG y albúmina', 'Libre calculada', 'Confirmar y pedir LH']
    },
    {
      nombre: '¿Falla el testículo o la hipófisis?', color: '#6b5a3d',
      definicion: 'Es la segunda pregunta, después de confirmar que la testosterona es baja. LH y FSH la responden.',
      fisiopatologia: 'Si el testículo falla, la hipófisis grita: LH y FSH suben. Si la hipófisis falla, calla. Una LH <strong>«normal» con testosterona baja es una respuesta insuficiente</strong>.',
      epidemiologia: 'En la consulta de adultos, el secundario funcional por obesidad es de lo más común.',
      factores_riesgo: ['Primario: Klinefelter', 'Primario: criptorquidia u orquitis', 'Primario: quimioterapia o radiación', 'Secundario: tumor hipofisario', 'Secundario: hemocromatosis', 'Secundario: opioides y corticoides'],
      clinica: 'Testículos muy pequeños y firmes: primario. Cefalea, visión de túnel, galactorrea o piel bronceada con diabetes: secundario.',
      criterios_dx: '<strong>LH y FSH altas: primario. Bajas o normales: secundario.</strong> LH alta con testosterona normal: falla compensada del testículo.',
      laboratorio: '<strong>Secundario:</strong> prolactina, saturación de transferrina o ferritina, y otras hormonas hipofisarias. <strong>Primario sin causa clara:</strong> cariotipo.',
      dx_diferencial: 'Uso oculto de anabólicos: LH suprimida, hematocrito alto y músculo desproporcionado.',
      tx_medico: 'Tratar la causa que se encuentre. La hemocromatosis y el prolactinoma cambian por completo el plan.',
      tx_farmacologico: 'El prolactinoma se trata con agonista dopaminérgico, y muchas veces ya no hace falta testosterona.',
      criterios_uci: 'Hipopituitarismo con hipotensión: hidrocortisona primero, sin esperar resultados.',
      criterios_tips: '<strong>Resonancia de hipófisis</strong> si la testosterona es de 150 ng/dL o menos, si faltan otras hormonas, si la prolactina sigue alta o si hay cefalea o pérdida visual. No en todos.',
      criterios_trasplante: 'Endocrinología en todo secundario sin causa funcional evidente.',
      pronostico: 'Depende de la causa.',
      algoritmo: ['Testosterona baja confirmada', 'LH y FSH', 'Altas: cariotipo', 'Bajas o normales: prolactina y hierro', '¿150 o menos? Resonancia', 'Tratar la causa']
    },
    {
      nombre: 'Síndrome de Klinefelter', color: '#7a4a63',
      definicion: 'Un cromosoma X de más, casi siempre 47,XXY. Es la causa congénita más común de hipogonadismo primario.',
      fisiopatologia: 'El testículo se fibrosa desde la pubertad. Se pierden las células germinales y después cae la testosterona.',
      epidemiologia: 'Uno de cada 450 a 600 varones al nacer. <strong>Entre 50 y 75 % nunca se diagnostica.</strong> La edad media al diagnóstico ronda los 25 años.',
      factores_riesgo: ['Testículos pequeños y firmes', 'Azoospermia', 'Ginecomastia persistente', 'Problemas de lenguaje o aprendizaje', 'Pubertad que se detiene', 'Diabetes u osteoporosis temprana'],
      clinica: 'Muchos se descubren al estudiar infertilidad. El testículo rara vez pasa de 5 a 6 mL. El aspecto puede ser normal, sobre todo en los mosaicos.',
      criterios_dx: '<strong>Cariotipo</strong> o microarreglos. Cerca de 10 % son mosaicos (46,XY/47,XXY) y el estudio en sangre puede salir normal.',
      laboratorio: 'LH alta en más de 80 %, aunque la testosterona esté normal o en el límite. Glucosa, lípidos y vitamina D.',
      dx_diferencial: 'Orquitis previa, criptorquidia, quimioterapia, distrofia miotónica.',
      tx_medico: 'Hablar de hijos <strong>antes</strong> de dar testosterona. Electrocardiograma, densitometría, exploración de mama y apoyo psicológico.',
      tx_farmacologico: '<strong>Testosterona</strong> si se confirma el hipogonadismo, con las mismas dosis que en otras causas.',
      criterios_uci: 'Hay más riesgo de trombosis: dolor en una pierna o disnea súbita se estudian pronto.',
      criterios_tips: 'El cáncer de mama es más frecuente que en otros hombres (cerca de 4 veces en un registro sueco; otras series dan cifras mayores). También los tumores germinales del mediastino.',
      criterios_trasplante: 'La extracción microquirúrgica encuentra espermatozoides en <strong>44 %</strong>. Eso no asegura un embarazo. Enviar a reproducción pronto.',
      pronostico: 'La esperanza de vida es hasta 2 años menor. Pesan el corazón y el metabolismo.',
      algoritmo: ['Testículos pequeños y firmes', 'LH y FSH altas', 'Cariotipo', '¿Quiere hijos? Reproducción', 'Testosterona si es baja', 'Mama, hueso y corazón']
    },
    {
      nombre: 'Kallmann y otras causas centrales', color: '#5b6b8a',
      definicion: 'La hipófisis no recibe o no da la orden. Kallmann es la forma congénita que se acompaña de <strong>falta de olfato</strong>.',
      fisiopatologia: 'En la forma congénita falla la señal del hipotálamo. En el adulto, un tumor, el hierro o una infiltración dañan la hipófisis.',
      epidemiologia: 'Las formas congénitas son raras, pero cerca de 10 a 15 % se revierten solas.',
      factores_riesgo: ['Pubertad que no llegó', 'No percibe olores', 'Testículo no descendido', 'Tumor o cirugía de hipófisis', 'Hemocromatosis o transfusiones', 'Traumatismo de cráneo'],
      clinica: 'Preguntar siempre: «¿huele el café?». Muchos nunca lo han comentado. Brazos y piernas largos indican que la pubertad no se completó.',
      criterios_dx: 'Testosterona baja con LH y FSH bajas o normales. Si además hay anosmia, pensar en Kallmann.',
      laboratorio: 'Prolactina, saturación de transferrina o ferritina, cortisol de la mañana, T4 libre y TSH.',
      dx_diferencial: 'Retraso constitucional de la pubertad, desnutrición, ejercicio excesivo, anabólicos.',
      tx_medico: 'Resonancia de hipófisis si se cumplen los datos de alarma. Tratar tumor o hierro.',
      tx_farmacologico: '<strong>Testosterona</strong> si no busca hijos. <strong>Gonadotropinas</strong> si los busca. Si faltan varias hormonas, el cortisol se repone primero.',
      criterios_uci: 'Apoplejía hipofisaria o crisis suprarrenal en alguien con panhipopituitarismo.',
      criterios_tips: 'Si los testículos <strong>crecen</strong> durante el tratamiento, el eje puede haber despertado. Suspender con supervisión y volver a medir.',
      criterios_trasplante: 'Endocrinología siempre. Genética en las formas congénitas.',
      pronostico: 'Bueno para la salud general. La fertilidad se puede lograr con tratamiento en muchos casos.',
      algoritmo: ['LH y FSH bajas o normales', 'Preguntar por el olfato', 'Prolactina y hierro', 'Otras hormonas', 'Resonancia si hay alarma', '¿Hijos? Gonadotropinas']
    },
    {
      nombre: 'Obesidad y enfermedad crónica', color: '#8a6a2e',
      definicion: 'Hipogonadismo secundario <strong>funcional</strong>: el eje está sano, pero la enfermedad lo frena. La obesidad es la causa más frecuente.',
      fisiopatologia: 'La grasa convierte testosterona en estradiol. Con la resistencia a la leptina y la inflamación, el hipotálamo baja la señal. Además la SHBG cae y la total se ve peor de lo que es.',
      epidemiologia: 'La obesidad y la diabetes son cada vez más comunes, y con ellas este hallazgo.',
      factores_riesgo: ['Obesidad, sobre todo abdominal', 'Diabetes tipo 2', 'Apnea del sueño', 'Cirrosis', 'Enfermedad renal avanzada', 'Desnutrición o ejercicio excesivo'],
      clinica: 'Menos deseo, cansancio y erección débil. La disfunción eréctil también puede ser vascular: revisa el riesgo cardiovascular.',
      criterios_dx: 'Testosterona <strong>libre calculada</strong> baja, no solo la total, y ninguna lesión del eje que lo explique.',
      laboratorio: 'Total, SHBG y albúmina. LH y FSH. Glucosa, lípidos y pruebas hepáticas. Prolactina y hierro como en todo secundario.',
      dx_diferencial: 'Tumor hipofisario, hemocromatosis, opioides, y total baja solo por SHBG baja.',
      tx_medico: '<strong>Primero bajar de peso.</strong> Con dieta se perdió 9.8 % y la testosterona subió menos de 3 nmol/L (87 ng/dL). Con cirugía bariátrica, 32 % y casi 9 nmol/L (260 ng/dL).',
      tx_farmacologico: 'Testosterona <strong>solo si siguen los síntomas y la cifra baja</strong> después de tratar la causa. No se da para bajar de peso, controlar la glucosa ni proteger el corazón.',
      criterios_uci: 'No es una urgencia. La enfermedad de base puede serlo.',
      criterios_tips: 'Si baja de peso y la testosterona no mejora, busca una <strong>causa orgánica</strong> que se pasó por alto.',
      criterios_trasplante: 'Nutrición, clínica del sueño y programa de obesidad. Volver a medir tras perder peso.',
      pronostico: 'Reversible en muchos. Cuanto más peso se pierde, más sube.',
      algoritmo: ['Libre calculada', 'Descartar lesión del eje', 'Bajar de peso y tratar apnea', 'Volver a medir', '¿Sigue baja con síntomas?', 'Hablar de testosterona']
    },
    {
      nombre: 'Opioides, corticoides y anabólicos', color: '#a8562a',
      definicion: 'Fármacos que apagan el eje. Es la causa que más se olvida, porque el paciente no la menciona si no se le pregunta.',
      fisiopatologia: 'Los tres frenan la señal del hipotálamo. Con anabólicos, además, el testículo deja de trabajar mientras sobra andrógeno de fuera.',
      epidemiologia: 'Cerca de 6 % de los hombres ha usado andrógenos sin receta alguna vez. En una clínica de andrología, eran 43 % de los casos con testosterona muy baja (menos de 49 ng/dL).',
      factores_riesgo: ['Opioide equivalente a 30 mg de metadona', 'Opioides de acción prolongada', 'Prednisona, incluso 5 mg al día en el mayor', 'Ciclos largos de anabólicos', 'Varios anabólicos a la vez', 'Suplementos sin etiqueta clara'],
      clinica: 'Sospecha anabólicos con músculo desproporcionado, estrías en los brazos, acné en el tronco, cara roja, hipertensión o ginecomastia. Pregunta <strong>sin juzgar</strong>.',
      criterios_dx: 'Testosterona baja con LH suprimida y exposición al fármaco. En quien usa testosterona, la cifra puede estar muy alta; si usa solo nandrolona, sale baja.',
      laboratorio: 'LH y FSH, hematocrito, HDL, SHBG y pruebas hepáticas. Una LH suprimida detecta cerca de 89 % de los que usan anabólicos.',
      dx_diferencial: 'Tumor hipofisario, prolactinoma, enfermedad aguda. Un testículo muy pequeño no se explica solo por anabólicos: busca otra causa.',
      tx_medico: '<strong>Opioide:</strong> bajarlo o suspenderlo; la testosterona suele volver en semanas. Con buprenorfina el efecto es menor. <strong>Anabólicos:</strong> dejarlos y acompañar. La mayoría recupera el eje en unos 12 meses.',
      tx_farmacologico: 'Tras anabólicos <strong>no se recomienda de rutina</strong> gonadotropina, clomifeno ni inhibidores de aromatasa. La testosterona puede alargar la supresión. En opioides que no se pueden quitar, testosterona si hay síntomas sexuales.',
      criterios_uci: '<strong>Depresión grave o ideas suicidas al dejar los anabólicos:</strong> valoración psiquiátrica urgente. La testosterona no previene el suicidio.',
      criterios_tips: 'Hay desacuerdo: el documento brasileño sí admite clomifeno en estos casos. El británico de 2026 no lo aconseja, porque el efecto no se ha demostrado al suspenderlo.',
      criterios_trasplante: 'Testosterona, LH y FSH cada 4 a 6 meses. Hematocrito dos veces al año mientras siga usando o acabe de dejarlos.',
      pronostico: 'Variable. Los síntomas pueden durar más que la alteración del laboratorio, y algunos no se recuperan del todo.',
      algoritmo: ['Preguntar sin juzgar', 'LH, hematocrito y HDL', 'Suspender o reducir', 'Valorar el ánimo', 'Repetir cada 4 a 6 meses', '¿Sigue baja? Endocrinología']
    },
    {
      nombre: 'Testosterona: a quién y cómo', color: '#3f6b52',
      definicion: 'Reposición para quien tiene <strong>síntomas, dos cifras bajas y ninguna contraindicación</strong>.',
      fisiopatologia: 'Se busca una cifra a la mitad de lo normal. Más dosis no da más beneficio y sí más hematocrito.',
      epidemiologia: 'Mejora sobre todo el deseo, y el cambio es modesto. También la anemia y la densidad ósea. No ha demostrado mejorar el cansancio, la memoria ni la depresión mayor.',
      factores_riesgo: ['Gel: contagio a niños o pareja', 'Ésteres cortos: picos y valles', 'Inyectables: más hematocrito', 'Edad avanzada', 'Obesidad y apnea', 'Tabaco'],
      clinica: 'Acordar metas antes de empezar. El deseo mejora en 3 a 6 semanas; el músculo y la grasa, en 12 a 16.',
      criterios_dx: 'Indicada con hipogonadismo confirmado. <strong>No de rutina a los 65 años o más</strong> por tener la cifra baja: solo con síntomas y decisión compartida.',
      laboratorio: 'Antes de iniciar: hematocrito, y antígeno prostático con tacto rectal según edad y riesgo.',
      dx_diferencial: 'Si no mejora con cifras normales, el síntoma tenía otra causa.',
      tx_medico: 'Tratar también peso, sueño, ánimo y riesgo cardiovascular.',
      tx_farmacologico: '<strong>Enantato o cipionato:</strong> 150 a 200 mg intramuscular cada 2 semanas, o 75 a 100 mg por semana. <strong>Undecanoato:</strong> 1000 mg, otra dosis a las 6 semanas y luego cada 10 a 14. <strong>Gel al 1 %:</strong> 50 a 100 mg al día.',
      criterios_uci: 'Tos y falta de aire justo después del undecanoato: vigilar y tratar como posible embolia de aceite o anafilaxia.',
      criterios_tips: 'El gel es buena opción para empezar: se retira rápido si algo sale mal. <strong>Lavarse las manos y cubrir la zona</strong> para no pasarlo a niños o a la pareja. No se aconsejan implantes ni preparados magistrales.',
      criterios_trasplante: 'Control a los 3 a 6 meses. Si no hay beneficio con cifras adecuadas en ese tiempo, suspender y revisar el diagnóstico.',
      pronostico: 'Bueno en el hipogonadismo orgánico. En el funcional, el beneficio es menor y menos seguro.',
      algoritmo: ['Diagnóstico confirmado', 'Descartar contraindicaciones', 'Acordar metas', 'Elegir presentación', 'Control a los 3 meses', 'Sin beneficio: suspender']
    },
    {
      nombre: 'Antes de iniciar: a quién no darla', color: '#8c2e3a',
      definicion: 'Una revisión breve evita los daños más graves. La pregunta que más se olvida es si quiere tener hijos.',
      fisiopatologia: 'La testosterona de fuera apaga LH y FSH: <strong>el testículo deja de fabricar espermatozoides</strong>. También sube el hematocrito, retiene líquido y estimula la próstata.',
      epidemiologia: 'El mayor ensayo incluyó 5246 hombres de alto riesgo por 22 meses. <strong>No hubo más infartos, ictus ni muertes cardiovasculares</strong>; sí un poco más de fibrilación auricular.',
      factores_riesgo: ['Quiere hijos pronto', 'Cáncer de próstata o de mama', 'Hematocrito mayor de 48 %', 'Apnea grave sin tratar', 'Insuficiencia cardiaca descompensada', 'Infarto o ictus reciente'],
      clinica: 'Preguntar por hijos, ronquido con pausas, chorro de orina, trombosis y antecedente familiar de cáncer de próstata.',
      criterios_dx: '<strong>No iniciar</strong> si planea hijos en 6 a 12 meses, tiene cáncer de mama o próstata, infarto o ictus en los últimos 6 meses, insuficiencia cardiaca descompensada, apnea grave sin tratar o trombofilia.',
      laboratorio: '<strong>Antígeno prostático mayor de 4 ng/mL</strong> (mayor de 3 si hay alto riesgo) o nódulo: urología primero. Hematocrito mayor de 48 % (50 % si vive a gran altitud): estudiar antes.',
      dx_diferencial: 'Hematocrito alto: apnea, tabaco, enfermedad pulmonar, altitud o policitemia vera.',
      tx_medico: 'Corregir lo que se pueda y volver a valorar: tratar la apnea, dejar el tabaco, compensar el corazón.',
      tx_farmacologico: 'Si quiere hijos, <strong>nada de testosterona</strong>: gonadotropinas en el secundario, con el especialista.',
      criterios_uci: 'Trombosis o ictus durante el tratamiento: suspender y tratar.',
      criterios_tips: 'El ensayo <strong>no incluyó</strong> eventos cardiovasculares recientes. Por eso se mantiene la espera de 6 meses. Algunas guías consideran relativa la trombofilia y piden decidir caso por caso.',
      criterios_trasplante: 'Urología si la próstata o el antígeno son anormales, o si los síntomas urinarios son graves (IPSS mayor de 19).',
      pronostico: 'La fertilidad suele volver al suspenderla, pero puede tardar hasta 24 meses.',
      algoritmo: ['¿Quiere hijos?', '¿Cáncer de mama o próstata?', 'Antígeno y tacto', 'Hematocrito', 'Corazón y apnea', 'Decidir juntos']
    },
    {
      nombre: 'Vigilancia del tratamiento', color: '#5b7a6b',
      definicion: 'Tres cosas que mirar: <strong>síntomas, hematocrito y próstata</strong>. Más la testosterona, medida en el momento correcto.',
      fisiopatologia: 'La testosterona estimula la médula ósea. La sangre se espesa y puede favorecer trombosis.',
      epidemiologia: 'El hematocrito alto es el efecto adverso más frecuente. Es menor con gel que con inyectables.',
      factores_riesgo: ['Ésteres de acción corta', 'Dosis altas', 'Apnea del sueño', 'Tabaco', 'Obesidad', 'Hematocrito alto desde antes'],
      clinica: 'En cada visita: deseo, ánimo, ronquido, orina, edema, mamas y acné.',
      criterios_dx: '<strong>Hematocrito mayor de 54 %:</strong> suspender. <strong>Urología</strong> si el antígeno sube más de 1.4 ng/mL en 12 meses, si pasa de 4 confirmado, si el tacto es anormal o si empeora la orina.',
      laboratorio: 'Testosterona y hematocrito a los 3 a 6 meses, a los 12 y luego cada año. <strong>Enantato o cipionato:</strong> a mitad del intervalo. <strong>Gel:</strong> 2 a 8 horas después de aplicarlo. <strong>Undecanoato:</strong> justo antes de la siguiente dosis.',
      dx_diferencial: 'Hematocrito alto: deshidratación en la toma, apnea o hipoxia. Repetirlo bien hidratado.',
      tx_medico: 'Con hematocrito de más de 54 %, buscar apnea e hipoxia. La sangría se decide caso por caso.',
      tx_farmacologico: 'Con ésteres, ajustar si a mitad del intervalo pasa de <strong>600 o baja de 350 ng/dL</strong>. Tras un hematocrito alto, reiniciar con dosis menor, de preferencia en gel.',
      criterios_uci: 'Dolor torácico, déficit neurológico o disnea súbita: tratar el evento y suspender.',
      criterios_tips: 'El antígeno puede subir hasta 1 ng/mL en los primeros 3 a 6 meses y luego se estabiliza. El estradiol no se mide de rutina.',
      criterios_trasplante: 'Densitometría tras 1 a 2 años si tenía osteoporosis. La testosterona <strong>no sustituye</strong> al tratamiento de la osteoporosis con riesgo alto de fractura.',
      pronostico: 'Con control regular, los daños graves son poco frecuentes.',
      algoritmo: ['Síntomas', 'Hematocrito a los 3 a 6 meses', '¿Más de 54 %? Suspender', 'Antígeno y tacto', 'Testosterona a su hora', 'Después, cada año']
    },
    {
      nombre: 'Hipogonadismo en quien quiere hijos', color: '#6b8bab',
      definicion: 'La testosterona trata los síntomas, pero <strong>apaga la fertilidad</strong>. Hace falta otro camino. Aun así, no es un anticonceptivo confiable.',
      fisiopatologia: 'El testículo necesita LH, FSH y mucha testosterona propia dentro. La inyectada quita las tres.',
      epidemiologia: 'Tras dejar testosterona, la mayoría de los hombres sanos recupera su fertilidad en 24 meses. En quien ya tenía problemas hay menos datos.',
      factores_riesgo: ['Testosterona previa o actual', 'Anabólicos', 'Falla del testículo', 'Criptorquidia', 'Quimioterapia', 'Edad de la pareja'],
      clinica: 'Preguntar por hijos <strong>a cualquier edad</strong>. Valorar a la pareja al mismo tiempo.',
      criterios_dx: 'Primario o secundario: define si el tratamiento puede servir. El secundario responde; el primario, casi no.',
      laboratorio: 'Análisis de semen antes de tratar, con 2 a 7 días de abstinencia. LH, FSH y testosterona.',
      dx_diferencial: 'Varicocele, obstrucción, infección, causa en la pareja.',
      tx_medico: 'Suspender testosterona y anabólicos. Ofrecer guardar semen antes de quimioterapia o radiación. Bajar de peso si hay obesidad.',
      tx_farmacologico: 'Secundario: <strong>gonadotropina coriónica 1500 a 2000 UI, 2 a 3 veces por semana</strong>. Si a los 6 meses no basta, agregar FSH 75 a 150 UI, 2 a 3 veces por semana. Lo indica el especialista.',
      criterios_uci: 'No aplica en la mayoría. Dolor testicular súbito: descartar torsión.',
      criterios_tips: 'El <strong>clomifeno</strong> es un uso no aprobado. La guía estadounidense señala que su eficacia y seguridad no se han probado en ensayos; la brasileña lo admite en casos elegidos. No sirve en el primario.',
      criterios_trasplante: 'Reproducción asistida desde el inicio en Klinefelter, azoospermia o pareja de más edad.',
      pronostico: 'Bueno en el secundario. Quien perdió el eje después de la pubertad suele necesitar solo gonadotropina coriónica.',
      algoritmo: ['¿Quiere hijos?', 'Suspender testosterona', 'Semen, LH y FSH', 'Secundario: gonadotropina', 'A los 6 meses, sumar FSH', 'Primario: reproducción']
    },
    {
      nombre: 'Ginecomastia: cómo estudiarla', color: '#7d6a8f', figura: 'mama-tres',
      definicion: 'Crecimiento benigno de la <strong>glándula</strong>. Si solo hay grasa, es pseudoginecomastia y no necesita estudio.',
      fisiopatologia: 'Los estrógenos hacen crecer la glándula y los andrógenos la frenan. Aparece si suben unos o bajan los otros.',
      epidemiologia: 'Tiene tres picos: recién nacido, pubertad y después de los 50 años. En adultos, cerca de 25 % no tiene causa clara y hasta 25 % se debe a fármacos.',
      factores_riesgo: ['Pubertad o vejez', 'Fármacos y anabólicos', 'Cirrosis', 'Hipogonadismo', 'Hipertiroidismo', 'Diálisis'],
      clinica: '<strong>Benigna:</strong> disco firme, centrado bajo el pezón, a veces doloroso. <strong>Alarma:</strong> masa dura o fija fuera de la areola, retracción de la piel, secreción o ganglio en la axila. <strong>Explora los testículos.</strong>',
      criterios_dx: 'Se diagnostica palpando. Se estudia si es <strong>reciente, dolorosa, crece rápido, pasa de 5 cm</strong> o tiene alarma. La antigua y estable con exploración normal no necesita más.',
      laboratorio: 'Sin causa evidente: hígado, riñón y tiroides. Después, según el caso: testosterona, LH, estradiol, prolactina y <strong>hCG</strong>. En el adolescente sano con exploración normal, ninguno.',
      dx_diferencial: 'Grasa, cáncer de mama, lipoma, quiste, absceso, mastopatía diabética.',
      tx_medico: 'Mastografía si hay sospecha de cáncer; si persiste la duda, biopsia. Ultrasonido testicular si hay masa o hCG alta.',
      tx_farmacologico: 'Ninguno hasta tener claro que es glándula y que no hay cáncer ni tumor testicular.',
      criterios_uci: 'No es una urgencia. Masa testicular o mama sospechosa: estudio en días, no en meses.',
      criterios_tips: 'Hay desacuerdo: una revisión brasileña pide hormonas a todos. Otras dos reservan las pruebas para casos sin causa clara o con alarma. Aquí se usa la segunda conducta: el panel completo rara vez aporta si la historia y la exploración son normales.',
      criterios_trasplante: 'En el adolescente sano, revisar cada 6 meses. Cirugía o clínica de mama si hay alarma.',
      pronostico: 'La de la pubertad desaparece sola en 85 a 90 % entre 6 meses y 2 años.',
      algoritmo: ['Palpar: ¿glándula o grasa?', '¿Datos de cáncer?', 'Testículos', 'Lista de fármacos', 'Hígado, riñón y tiroides', 'Hormonas si no hay causa']
    },
    {
      nombre: 'Ginecomastia: fármacos y tratamiento', color: '#b5654f',
      definicion: 'La mayoría solo necesita <strong>quitar la causa, explicar y observar</strong>. El tratamiento sirve si es temprana.',
      fisiopatologia: 'En los primeros 6 meses la glándula está activa e inflamada, y duele. Después de 12 meses se vuelve fibrosa y ya casi no responde a fármacos.',
      epidemiologia: 'Con bicalutamida sola en dosis alta, hasta 75 % la presenta. Con espironolactona depende de la dosis y suele ser de los dos lados.',
      factores_riesgo: ['Espironolactona', 'Bicalutamida, flutamida, finasterida', 'Ketoconazol, cimetidina', 'Haloperidol, metoclopramida, tricíclicos', 'Anabólicos y estrógenos', 'Alcohol, marihuana, heroína'],
      clinica: 'Preguntar cuándo empezó, si duele y qué tomaba. Dolor reciente indica etapa tratable. Con espironolactona, la alternativa habitual es eplerenona.',
      criterios_dx: 'Mejora al suspender el fármaco: esa es la mejor prueba de que era la causa.',
      laboratorio: 'No hace falta si el fármaco lo explica y la exploración es normal. Si persiste tras suspenderlo, estudiar como en cualquier otra.',
      dx_diferencial: 'Que tome un fármaco de la lista no descarta un tumor. Para muchos medicamentos la relación viene de casos aislados.',
      tx_medico: 'Suspender o cambiar el fármaco, si se puede. Observar si tiene menos de 6 meses. <strong>Cirugía</strong> si lleva más de 12 meses y molesta, o si falla lo demás.',
      tx_farmacologico: 'Dolorosa y reciente que no cede: <strong>tamoxifeno 20 mg al día por 2 a 4 meses</strong>. Es un uso no aprobado, con evidencia baja. Evitar si hay trombosis previa. No dar testosterona si no hay hipogonadismo: puede empeorarla.',
      criterios_uci: 'Trombosis con tamoxifeno: suspenderlo y tratarla.',
      criterios_tips: 'Con <strong>bicalutamida</strong> por cáncer de próstata, el tamoxifeno preventivo la redujo de 73 a 10 % en un ensayo. Funcionó mejor que anastrozol. Lo decide oncología.',
      criterios_trasplante: 'Adolescente: operar solo hasta terminar la pubertad, porque puede volver. La pieza va a patología.',
      pronostico: 'Bueno. Si pasa de un año, es poco probable que desaparezca sola.',
      algoritmo: ['Suspender el fármaco', '¿Menos de 6 meses? Observar', '¿Duele y no cede?', 'Tamoxifeno, 2 a 4 meses', '¿Más de 12 meses? Cirugía', 'Pieza a patología']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Errores repetidos: tratar con una sola muestra, no preguntar por hijos, leer una LH normal como tranquilizadora, no explorar los testículos y pedir mastografía por grasa.',
    parametros: [
      'Dos testosteronas en ayuno, por la mañana, con fecha y hora',
      'LH y FSH solo tras confirmar la cifra baja',
      'Deseo de hijos escrito en la nota',
      'Hematocrito y antígeno prostático antes de iniciar',
      'Control a los 3 a 6 meses, a los 12 y luego cada año',
      'En ginecomastia: tamaño, lado, dolor y fecha de inicio'
    ],
    criterios_uci_general: 'Apoplejía hipofisaria, crisis suprarrenal, trombosis o ictus durante el tratamiento, e ideas suicidas al dejar anabólicos.',
    criterios_tips_general: 'Endocrinología en el secundario sin causa clara. Urología con próstata anormal o masa testicular. Reproducción si quiere hijos.',
    criterios_trasplante_general: 'Al alta: no iniciar testosterona en el hospital por una cifra baja. Se repite semanas después de recuperarse.',
    prevencion: '<strong>Dos muestras antes de tratar.</strong> <strong>Preguntar por hijos.</strong> <strong>Revisar opioides, corticoides y anabólicos.</strong> <strong>Lavarse las manos después del gel.</strong>'
  }
};

export const compCites = {
  'Hipogonadismo: cuándo sospecharlo': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_farmacologico: [1], pronostico: [2] },
  'Testosterona: cómo medirla bien': { definicion: [3], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1, 3], clinica: [1, 2], criterios_dx: [2], laboratorio: [1, 2], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [1], criterios_uci: [1, 3], criterios_tips: [3], criterios_trasplante: [3] },
  '¿Falla el testículo o la hipófisis?': { fisiopatologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [4], tx_farmacologico: [5], criterios_tips: [1, 2] },
  'Síndrome de Klinefelter': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], clinica: [7], criterios_dx: [1, 7], laboratorio: [7], tx_medico: [7], tx_farmacologico: [7], criterios_uci: [7], criterios_tips: [7], criterios_trasplante: [7], pronostico: [7] },
  'Kallmann y otras causas centrales': { epidemiologia: [2], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [2] },
  'Obesidad y enfermedad crónica': { definicion: [2], fisiopatologia: [2, 6], factores_riesgo: [1, 2], criterios_dx: [2, 6], laboratorio: [1, 2], tx_medico: [2, 6], tx_farmacologico: [2, 6], criterios_tips: [2], pronostico: [6] },
  'Opioides, corticoides y anabólicos': { fisiopatologia: [2], epidemiologia: [4], factores_riesgo: [1, 2, 4], clinica: [4], criterios_dx: [1, 4], laboratorio: [4], dx_diferencial: [4], tx_medico: [1, 2, 4], tx_farmacologico: [1, 4], criterios_uci: [4], criterios_tips: [2, 4], criterios_trasplante: [4], pronostico: [4] },
  'Testosterona: a quién y cómo': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [1], laboratorio: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [1, 2] },
  'Antes de iniciar: a quién no darla': { fisiopatologia: [2], epidemiologia: [5], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 2], criterios_tips: [2, 5], criterios_trasplante: [1, 2], pronostico: [2] },
  'Vigilancia del tratamiento': { fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [2], criterios_trasplante: [1] },
  'Hipogonadismo en quien quiere hijos': { fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2, 6], tx_farmacologico: [2], criterios_tips: [1, 2], criterios_trasplante: [7], pronostico: [1] },
  'Ginecomastia: cómo estudiarla': { definicion: [8, 10], fisiopatologia: [8, 9], epidemiologia: [8, 9], factores_riesgo: [8, 9], clinica: [8, 9, 10], criterios_dx: [8], laboratorio: [8, 10, 11], dx_diferencial: [8], tx_medico: [8, 9, 10], tx_farmacologico: [10], criterios_tips: [8, 9, 10], criterios_trasplante: [8], pronostico: [8] },
  'Ginecomastia: fármacos y tratamiento': { fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8, 9], criterios_dx: [8], laboratorio: [10], tx_medico: [8, 9], tx_farmacologico: [8, 9], criterios_tips: [8], criterios_trasplante: [8, 9], pronostico: [8] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Testículos pequeños y firmes', p: 'Klinefelter', desc: 'LH, FSH y cariotipo.' },
  { s: 'Nunca ha percibido olores', p: 'Kallmann', desc: 'LH y FSH bajas o normales.' },
  { s: 'Piel bronceada, diabetes y poco deseo', p: 'Hemocromatosis', desc: 'Saturación de transferrina.' },
  { s: 'Mucho músculo, acné en el tronco y testosterona baja', p: 'Anabólicos', desc: 'Preguntar sin juzgar. LH suprimida.' },
  { s: 'Bajo deseo y pérdida de visión lateral', p: 'Tumor hipofisario', desc: 'Prolactina y resonancia.' },
  { s: 'Ginecomastia reciente y masa testicular', p: 'Tumor de testículo', desc: 'hCG y ultrasonido pronto.' },
  { s: 'Masa mamaria dura fuera de la areola', p: 'Cáncer de mama', desc: 'Mastografía y biopsia.' },
  { s: 'Niña con vello y padre que usa gel', p: 'Contagio de testosterona', desc: 'Cubrir la zona y lavarse las manos.' }
];

export const escalaRefs = {
  '¿Es hipogonadismo? Lectura de testosterona, LH y FSH (calculadora disponible)': [1, 2, 3],
  'Antes de iniciar testosterona (calculadora disponible)': [1],
  'Vigilancia con testosterona (calculadora disponible)': [1, 2]
};
export const escalaCalc = {
  '¿Es hipogonadismo? Lectura de testosterona, LH y FSH (calculadora disponible)': 'lecturaTestosterona',
  'Antes de iniciar testosterona (calculadora disponible)': 'antesTestosterona',
  'Vigilancia con testosterona (calculadora disponible)': 'vigilanciaTestosterona'
};

export const compGroups = [
  { title: 'Hacer el diagnóstico', items: ['Hipogonadismo: cuándo sospecharlo', 'Testosterona: cómo medirla bien', '¿Falla el testículo o la hipófisis?'] },
  { title: 'Las causas', items: ['Síndrome de Klinefelter', 'Kallmann y otras causas centrales', 'Obesidad y enfermedad crónica', 'Opioides, corticoides y anabólicos'] },
  { title: 'El tratamiento', items: ['Testosterona: a quién y cómo', 'Antes de iniciar: a quién no darla', 'Vigilancia del tratamiento', 'Hipogonadismo en quien quiere hijos'] },
  { title: 'Ginecomastia', items: ['Ginecomastia: cómo estudiarla', 'Ginecomastia: fármacos y tratamiento'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos, solo sobre varones. Si solo hay tiempo para dos: «Testosterona: cómo medirla bien» y «Antes de iniciar: a quién no darla». El prolactinoma tiene su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Antes de pedir hormonas: explora testículos y mama, y revisa la lista completa de fármacos y suplementos.';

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
  root: { title: 'Hipogonadismo y ginecomastia', color: '#4a6275', target: 'definicion' },
  branches: [
    { title: '¿Testosterona baja?', sub: 'Dos mañanas, en ayuno', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'LH y FSH altas', sub: 'Testículo: cariotipo', color: '#7a4a63', target: 'complicaciones' },
      { title: 'LH y FSH bajas o normales', sub: 'Prolactina, hierro, fármacos', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: '¿Se trata?', sub: 'Con síntomas y sin veto', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'Quiere hijos', sub: 'Sin testosterona', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No quiere hijos', sub: 'Testosterona y vigilancia', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿Creció la mama?', sub: 'Glándula, grasa o cáncer', color: '#7d6a8f', target: 'seguimiento', leaves: [
      { title: 'Palpar y revisar fármacos', sub: 'Sin olvidar los testículos', color: '#7d6a8f', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 2], no_invasivos: [1, 2, 8], imagen: [1, 2, 9] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const T = (x, y, s, t, peso = 400, ancla = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ancla}" font-size="${s}" font-weight="${peso}" fill="var(--ink)">${t}</text>`;
const caja = (x, y, w, h, color, op = 0.28) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-width="2"/>`;
const flecha = (x, y1, y2, grosor, color) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 8}" stroke="${color}" stroke-width="${grosor}"/><path d="M${x - 8} ${y2 - 10} L${x + 8} ${y2 - 10} L${x} ${y2} Z" fill="${color}"/>`;
const eje = (cx, titulo, lh, tt, grosor, causa1, causa2, falla) => {
  const x = cx - 108, H = falla === 'hipofisis' ? ROJO : AZUL, G = falla === 'testiculo' ? ROJO : AZUL;
  return `
  ${T(cx, 24, 16, titulo, 700)}
  ${caja(x, 38, 216, 62, H)}
  ${T(cx, 64, 15, 'Hipófisis', 700)}${T(cx, 86, 13.5, falla === 'hipofisis' ? 'aquí está la falla' : 'da la orden con fuerza')}
  ${flecha(cx - 60, 104, 168, grosor, falla === 'hipofisis' ? AMBAR : ROJO)}
  ${T(cx + 28, 132, 14.5, 'LH y FSH', 700)}${T(cx + 28, 152, 13.5, lh)}
  ${caja(x, 172, 216, 62, G)}
  ${T(cx, 198, 15, 'Testículo', 700)}${T(cx, 220, 13.5, falla === 'testiculo' ? 'aquí está la falla' : 'sano, sin orden')}
  ${flecha(cx - 60, 238, 292, 3, AMBAR)}
  ${T(cx + 28, 270, 14, tt, 700)}
  ${caja(x, 296, 216, 84, VERDE, 0.16)}
  ${T(cx, 320, 14.5, 'Buscar', 700)}${T(cx, 343, 13.5, causa1)}${T(cx, 365, 13.5, causa2)}`;
};
const mama = (i, titulo, dibujo, l1, l2, l3, color) => {
  const y = 8 + i * 126;
  return `
  <rect x="4" y="${y}" width="472" height="116" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <path d="M22 ${y + 98} Q82 ${y - 28} 142 ${y + 98} Z" fill="${AMBAR}" fill-opacity="0.22" stroke="${AMBAR}" stroke-width="2"/>
  ${dibujo(y)}
  <ellipse cx="82" cy="${y + 34}" rx="13" ry="5" fill="${MORADO}"/>
  ${T(160, y + 28, 16, titulo, 700, 'start')}${T(160, y + 52, 13.5, l1, 400, 'start')}${T(160, y + 74, 13.5, l2, 400, 'start')}${T(160, y + 97, 13.5, l3, 700, 'start')}`;
};
export const figuras = {
  'eje-falla': {
    titulo: '¿Dónde está la falla?',
    fuente: 'Endocrine Society 2018 y posicionamiento brasileño 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 412" role="img" aria-labelledby="hip-title hip-desc">
      <title id="hip-title">Hipogonadismo primario y secundario</title>
      <desc id="hip-desc">En el primario falla el testículo: la hipófisis manda mucha LH y FSH y la testosterona es baja; se busca Klinefelter, orquitis o quimioterapia. En el secundario falla la hipófisis: LH y FSH bajas o normales con testosterona baja; se busca prolactina, hierro y fármacos. Una LH normal con testosterona baja no es normal.</desc>
      ${eje(120, 'Primario', 'altas', 'Testosterona baja', 9, 'Klinefelter, orquitis,', 'quimioterapia', 'testiculo')}
      ${eje(360, 'Secundario', 'bajas o normales', 'Testosterona baja', 3, 'Prolactina, hierro,', 'fármacos, obesidad', 'hipofisis')}
      ${T(240, 403, 14, 'LH «normal» con testosterona baja no es normal', 700)}
    </svg>`
  },
  'mama-tres': {
    titulo: 'Lo que siente la mano',
    fuente: 'Cuhaci 2014, Barros 2012 y Johnson 2011 (dibujo propio).',
    html: `<svg viewBox="0 0 480 388" role="img" aria-labelledby="mam-title mam-desc">
      <title id="mam-title">Ginecomastia, grasa y cáncer a la palpación</title>
      <desc id="mam-desc">Ginecomastia: disco firme centrado bajo el pezón, a veces doloroso; revisar fármacos y testículos. Grasa: blando, los dedos llegan al pezón sin topar; no necesita estudio. Posible cáncer: masa dura e irregular fuera de la areola, con piel retraída o ganglio; mastografía y biopsia si persiste la duda.</desc>
      ${mama(0, 'Ginecomastia', y => `<ellipse cx="82" cy="${y + 60}" rx="32" ry="14" fill="${AZUL}"/>`, 'Disco firme, centrado bajo el pezón', 'Puede doler si es reciente', 'Fármacos y testículos', AZUL)}
      ${mama(1, 'Solo grasa', () => '', 'Blando: los dedos llegan', 'al pezón sin topar con nada', 'No necesita estudio', AMBAR)}
      ${mama(2, 'Posible cáncer', y => `<path d="M102 ${y + 62} l10 -8 l10 5 l5 10 l-7 9 l-12 1 l-9 -6 Z" fill="${ROJO}"/>`, 'Masa dura, fuera de la areola', 'Piel retraída, secreción o ganglio', 'Mastografía y biopsia si hay duda', ROJO)}
    </svg>`
  }
};
