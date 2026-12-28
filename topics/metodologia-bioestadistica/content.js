// topics/metodologia-bioestadistica/content.js - diseñar una pregunta, leer un artículo y entender sus números.
//
// Alcance: cubre dos entradas del temario, «Metodología de la investigación y lectura crítica de la literatura» y
//   «Bioestadística clínica y epidemiología (sensibilidad, especificidad, riesgo relativo, NNT)».
// Fuera: principios de bioética y consentimiento en la atención clínica, que tienen su tema.
//
// Avisos de lectura:
//   - Valor de p: [28] lo define como «la probabilidad de que el resultado se deba al azar». [27] explica por qué eso es un error.
//     Se sigue a [27]; de [28] solo se usa la diferencia entre significativo e importante, y su ejemplo.
//   - I²: [21] lo clasifica por cortes (25, 50 y 75 %) y [22] dice que no mide cuánto varía el efecto. Se publican los dos.
//   - Fuerza de la correlación: [43] compara tres escalas que no coinciden. No se publica un corte único.
//   - Diez eventos por variable: [36] lo da como regla práctica y avisa que está discutida.
//   - Muestra por grupo: el ejemplo de [11] (25 % contra 60 %) da «aproximadamente 29»; la fórmula sin redondeos intermedios da 28.
//   - Reglamento [45]: última reforma DOF 02-04-2014, leído en el sitio de la Cámara de Diputados el 28/12/2026.
export const meta = {
  id: 'metodologia-bioestadistica',
  titulo: 'Metodología y bioestadística clínica',
  accent: '#4a5a8a'
};

export const definicionText = `<p style="margin:0 0 14px;">No hace falta ser estadístico para leer un artículo. Hace falta hacer <strong>tres preguntas</strong>: ¿es creíble?, ¿cuánto cambia? y ¿sirve para mi paciente?</p>
<p style="margin:0 0 14px;">La primera la contesta el <strong>diseño</strong>. La segunda, los <strong>números</strong>. La tercera la contestas tú.</p>
<p style="margin:0;">La regla más útil: <strong>primero mira cómo se hizo y cuánto cambió; el valor de p va al final.</strong></p>`;
export const definicionCite = [27, 28];

export const bibliografia = [
  'Fandino W. Formulating a good research question: Pearls and pitfalls. Indian J Anaesth. 2019;63(8):611-616. doi:10.4103/ija.ija_198_19',
  'Ranganathan P, Aggarwal R. Study designs: Part 1 - An overview and classification. Perspect Clin Res. 2018;9(4):184-186. doi:10.4103/picr.picr_124_18',
  'Ranganathan P, Aggarwal R. Study designs: Part 3 - Analytical observational studies. Perspect Clin Res. 2019;10(2):91-94. doi:10.4103/picr.picr_35_19',
  'Aggarwal R, Ranganathan P. Study designs: Part 4 - Interventional studies. Perspect Clin Res. 2019;10(3):137-139. doi:10.4103/picr.picr_91_19',
  'Chidambaram AG, Josephson M. Clinical research study designs: The essentials. Pediatr Investig. 2019;3(4):245-252. doi:10.1002/ped4.12166',
  'Thambiraj G, Armoundas AA. Identifying and mitigating bias in multiple aspects of modern clinical research. Commun Med (Lond). 2026;6(1):355. doi:10.1038/s43856-026-01721-4',
  'Boccia S, La Torre G, Persiani R, D\'Ugo D, van Duijn CM, Ricciardi G. A critical appraisal of epidemiological studies comes from basic knowledge: a reader\'s guide to assess potential for biases. World J Emerg Surg. 2007;2:7. doi:10.1186/1749-7922-2-7',
  'Shimonovich M, Pearce A, Thomson H, Keyes K, Katikireddi SV. Assessing causality in epidemiology: revisiting Bradford Hill to incorporate developments in causal thinking. Eur J Epidemiol. 2021;36(9):873-887. doi:10.1007/s10654-020-00703-7',
  'McCoy CE. Understanding the Intention-to-treat Principle in Randomized Controlled Trials. West J Emerg Med. 2017;18(6):1075-1078. doi:10.5811/westjem.2017.8.35985',
  'Ranganathan P, Pramesh CS, Aggarwal R. Common pitfalls in statistical analysis: Intention-to-treat versus per-protocol analysis. Perspect Clin Res. 2016;7(3):144-146. doi:10.4103/2229-3485.184823',
  'Kishore K, Mahajan R. Understanding Superiority, Noninferiority, and Equivalence for Clinical Trials. Indian Dermatol Online J. 2020;11(6):890-894. doi:10.4103/idoj.idoj_130_20',
  'Cordoba G, Schwartz L, Woloshin S, Bae H, Gøtzsche PC. Definition, reporting, and interpretation of composite outcomes in clinical trials: systematic review. BMJ. 2010;341:c3920. doi:10.1136/bmj.c3920',
  'Ciani O, Manyara AM, Davies P, Stewart D, Weir CJ, Young AE, et al. A framework for the definition and interpretation of the use of surrogate endpoints in interventional trials. EClinicalMedicine. 2023;65:102283. doi:10.1016/j.eclinm.2023.102283',
  'Khan MS, Khan MAA, Irfan S, Siddiqi TJ, Greene SJ, Anker SD, et al. Reporting and interpretation of subgroup analyses in heart failure randomized controlled trials. ESC Heart Fail. 2021;8(1):26-36. doi:10.1002/ehf2.13122',
  'Hopewell S, Chan AW, Collins GS, Hróbjartsson A, Moher D, Schulz KF, et al. CONSORT 2025 statement: updated guideline for reporting randomised trials. BMJ. 2025;389:e081123. doi:10.1136/bmj-2024-081123',
  'von Elm E, Altman DG, Egger M, Pocock SJ, Gøtzsche PC, Vandenbroucke JP, et al. The Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) statement: guidelines for reporting observational studies. PLoS Med. 2007;4(10):e296. doi:10.1371/journal.pmed.0040296',
  'Page MJ, McKenzie JE, Bossuyt PM, Boutron I, Hoffmann TC, Mulrow CD, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ. 2021;372:n71. doi:10.1136/bmj.n71',
  'Bossuyt PM, Reitsma JB, Bruns DE, Gatsonis CA, Glasziou PP, Irwig L, et al. STARD 2015: an updated list of essential items for reporting diagnostic accuracy studies. BMJ. 2015;351:h5527. doi:10.1136/bmj.h5527',
  'Shea BJ, Reeves BC, Wells G, Thuku M, Hamel C, Moran J, et al. AMSTAR 2: a critical appraisal tool for systematic reviews that include randomised or non-randomised studies of healthcare interventions, or both. BMJ. 2017;358:j4008. doi:10.1136/bmj.j4008',
  'Nejadghaderi SA, Balibegloo M, Rezaei N. The Cochrane risk of bias assessment tool 2 (RoB 2) versus the original RoB: A perspective on the pros and cons. Health Sci Rep. 2024;7(6):e2165. doi:10.1002/hsr2.2165',
  'Ahn E, Kang H. Introduction to systematic review and meta-analysis. Korean J Anesthesiol. 2018;71(2):103-112. doi:10.4097/kjae.2018.71.2.103',
  'Borenstein M. How to understand and report heterogeneity in a meta-analysis: The difference between I-squared and prediction intervals. Integr Med Res. 2023;12(4):101014. doi:10.1016/j.imr.2023.101014',
  'Gartlehner G, Nussbaumer-Streit B, Devane D, Kahwati L, Viswanathan M, King VJ, et al. Rapid reviews methods series: Guidance on assessing the certainty of evidence. BMJ Evid Based Med. 2024;29(1):50-54. doi:10.1136/bmjebm-2022-112111',
  'Mishra P, Pandey CM, Singh U, Gupta A, Sahu C, Keshri A. Descriptive statistics and normality tests for statistical data. Ann Card Anaesth. 2019;22(1):67-72. doi:10.4103/aca.ACA_157_18',
  'Barde MP, Barde PJ. What to use to express the variability of data: Standard deviation or standard error of mean? Perspect Clin Res. 2012;3(3):113-116. doi:10.4103/2229-3485.100662',
  'Ranganathan P. An Introduction to Statistics: Choosing the Correct Statistical Test. Indian J Crit Care Med. 2021;25(Suppl 2):S184-S186. doi:10.5005/jp-journals-10071-23815',
  'Greenland S, Senn SJ, Rothman KJ, Carlin JB, Poole C, Goodman SN, et al. Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations. Eur J Epidemiol. 2016;31(4):337-350. doi:10.1007/s10654-016-0149-3',
  'Ranganathan P, Pramesh CS, Buyse M. Common pitfalls in statistical analysis: Clinical versus statistical significance. Perspect Clin Res. 2015;6(3):169-170. doi:10.4103/2229-3485.159943',
  'Ranganathan P, Pramesh CS, Buyse M. Common pitfalls in statistical analysis: The perils of multiple testing. Perspect Clin Res. 2016;7(2):106-107. doi:10.4103/2229-3485.179436',
  'Pourhoseingholi MA, Vahedi M, Rahimzadeh M. Sample size calculation in medical studies. Gastroenterol Hepatol Bed Bench. 2013;6(1):14-17. PMCID: PMC4017493',
  'Gupta KK, Attri JP, Singh A, Kaur H, Kaur G. Basic concepts for sample size calculation: Critical step for any clinical trials! Saudi J Anaesth. 2016;10(3):328-331. doi:10.4103/1658-354X.174918',
  'Pizzichini MMM, Patino CM, Ferreira JC. Measures of frequency: calculating prevalence and incidence in the era of COVID-19. J Bras Pneumol. 2020;46(3):e20200243. doi:10.36416/1806-3756/e20200243',
  'Ranganathan P, Pramesh CS, Aggarwal R. Common pitfalls in statistical analysis: Absolute risk reduction, relative risk reduction, and number needed to treat. Perspect Clin Res. 2016;7(1):51-53. doi:10.4103/2229-3485.173773',
  'Ganesh V, Sahni N, Garg R. Understanding number needed to treat (NNT): A practical guide for anaesthesia and critical care clinicians. Indian J Anaesth. 2025;69(10):969-974. doi:10.4103/ija.ija_1000_25',
  'Ranganathan P, Aggarwal R, Pramesh CS. Common pitfalls in statistical analysis: Odds versus risk. Perspect Clin Res. 2015;6(4):222-224. doi:10.4103/2229-3485.167092',
  'Ranganathan P, Pramesh CS, Aggarwal R. Common pitfalls in statistical analysis: Logistic regression. Perspect Clin Res. 2017;8(3):148-151. doi:10.4103/picr.PICR_87_17',
  'Dudley WN, Wickham R, Coombs N. An Introduction to Survival Statistics: Kaplan-Meier Analysis. J Adv Pract Oncol. 2016;7(1):91-100. doi:10.6004/jadpro.2016.7.1.8',
  'Goel MK, Khanna P, Kishore J. Understanding survival analysis: Kaplan-Meier estimate. Int J Ayurveda Res. 2010;1(4):274-278. doi:10.4103/0974-7788.76794',
  'Ranganathan P, Aggarwal R. Common pitfalls in statistical analysis: Understanding the properties of diagnostic tests - Part 1. Perspect Clin Res. 2018;9(1):40-43. doi:10.4103/picr.PICR_170_17',
  'Ranganathan P, Aggarwal R. Understanding the properties of diagnostic tests - Part 2: Likelihood ratios. Perspect Clin Res. 2018;9(2):99-102. doi:10.4103/picr.PICR_41_18',
  'Çorbacıoğlu ŞK, Aksel G. Receiver operating characteristic curve analysis in diagnostic accuracy studies: A guide to interpreting the area under the curve value. Turk J Emerg Med. 2023;23(4):195-198. doi:10.4103/tjem.tjem_182_23',
  'Ranganathan P, Pramesh CS, Aggarwal R. Common pitfalls in statistical analysis: Measures of agreement. Perspect Clin Res. 2017;8(4):187-191. doi:10.4103/picr.PICR_123_17',
  'Akoglu H. User\'s guide to correlation coefficients. Turk J Emerg Med. 2018;18(3):91-93. doi:10.1016/j.tjem.2018.08.001',
  'Brodersen J, Voss T, Martiny F, Siersma V, Barratt A, Heleno B. Overdiagnosis of lung cancer with low-dose computed tomography screening: meta-analysis of the randomised clinical trials. Breathe (Sheff). 2020;16(1):200013. doi:10.1183/20734735.0013-2020',
  'Reglamento de la Ley General de Salud en Materia de Investigación para la Salud. Diario Oficial de la Federación. Última reforma 2 de abril de 2014. Artículos 14, 16, 17 y 20 a 24.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Quiero leer un artículo',
      tituloB: 'Quiero hacer un estudio',
      compensada: '1. ¿Qué preguntó? 2. ¿El diseño puede contestarlo? 3. ¿Qué pudo engañarlo? 4. ¿Cuánto cambió, en números absolutos? 5. ¿Mi paciente se parece a los del estudio?',
      descompensada: '1. Una sola pregunta. 2. El diseño más sencillo que la conteste. 3. Tamaño de muestra. 4. Comités antes de tocar un expediente. 5. El plan de análisis se escribe antes de ver los datos.'
    },
    laboratorio: [
      { prueba: 'Prueba sensible', utilidad: 'Si sale negativa, ayuda a descartar.' },
      { prueba: 'Prueba específica', utilidad: 'Si sale positiva, ayuda a confirmar.' },
      { prueba: 'La misma prueba, otro paciente', utilidad: 'Con sensibilidad de 70 % y especificidad de 85.6 %, un positivo acierta en 5 de cada 100 si la enfermedad es rara (1 %), y en 68 de cada 100 si es frecuente (30 %).' }
    ],
    no_invasivos: [
      { metodo: 'Diferencia (medias o riesgos)', interpretacion: 'Si el intervalo de confianza incluye el 0, no se demostró diferencia.', cutoff: '0' },
      { metodo: 'Razón (RR, RM o HR)', interpretacion: 'Si el intervalo incluye el 1, no se demostró diferencia.', cutoff: '1' },
      { metodo: 'Cociente de probabilidad positivo', interpretacion: 'Cambia mucho la sospecha.', cutoff: 'Más de 10' },
      { metodo: 'Cociente de probabilidad negativo', interpretacion: 'Casi descarta.', cutoff: 'Menos de 0.1' },
      { metodo: 'Área bajo la curva ROC', interpretacion: '0.5 es como lanzar una moneda. Menos de 0.7 sirve poco.', cutoff: '0.8 o más: útil' }
    ],
    imagen: [
      { modalidad: 'Gráfica de bosque (forest plot)', hallazgos: 'Cada línea es un estudio. El rombo es el resultado conjunto. Si toca la línea vertical, no se demostró efecto.' },
      { modalidad: 'Gráfica de embudo (funnel plot)', hallazgos: 'Si falta un lado, quizá hay estudios sin publicar.' },
      { modalidad: 'Curva de Kaplan-Meier', hallazgos: 'Cada escalón es un evento. Cada marca es un paciente que salió del seguimiento.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Observar:</strong> transversal, casos y controles, cohorte. <strong>Intervenir:</strong> ensayo clínico. <strong>Reunir:</strong> revisión sistemática y metaanálisis. El mejor diseño es <strong>el que contesta la pregunta</strong>: para una causa rara, casos y controles; para un tratamiento, un ensayo.',
    escalas: [
      { nombre: 'Tabla de 2 × 2 de una prueba (calculadora disponible)', componentes: 'Verdaderos y falsos, positivos y negativos', formula: 'Sensibilidad = enfermos con prueba positiva ÷ todos los enfermos. Especificidad = sanos con prueba negativa ÷ todos los sanos.', interpretacion: 'También da valores predictivos y cocientes de probabilidad.' },
      { nombre: 'Probabilidad después de la prueba (calculadora disponible)', componentes: 'Probabilidad previa · sensibilidad · especificidad', formula: 'Momios previos × cociente de probabilidad = momios posteriores.', interpretacion: 'Cuánto cambia tu sospecha con un positivo y con un negativo.' },
      { nombre: '¿Cuánto sirve el tratamiento? RR, RRA y NNT (calculadora disponible)', componentes: 'Eventos y total de cada grupo', formula: 'RRA = riesgo del control − riesgo del tratado. NNT = 1 ÷ RRA.', interpretacion: 'Riesgo relativo, absoluto y pacientes por tratar.' },
      { nombre: 'NNT para mi paciente (calculadora disponible)', componentes: 'Riesgo de tu paciente · riesgo relativo del estudio', formula: 'NNT = 1 ÷ [riesgo × (1 − RR)].', interpretacion: 'A menor riesgo de base, más pacientes hay que tratar.' },
      { nombre: '¿Qué dice este intervalo de confianza? (calculadora disponible)', componentes: 'Límites · línea de no efecto · margen', formula: 'Se compara el intervalo con el 0 o el 1, y con el margen de no inferioridad.', interpretacion: 'Superior, no inferior, peor o sin conclusión.' },
      { nombre: 'Tamaño de muestra (calculadora disponible)', componentes: 'Una proporción o dos grupos · pérdidas', formula: 'Una proporción: 1.96² × P(1−P) ÷ d². Dos grupos: (1.96 + Z del poder)² × [P1(1−P1) + P2(1−P2)] ÷ (P1−P2)².', interpretacion: 'Número mínimo para empezar a planear.' },
      { nombre: '¿Qué prueba estadística uso? (calculadora disponible)', componentes: 'Tipo de dato · grupos · pareados o no', formula: 'Selección por tipo de dato y número de grupos.', interpretacion: 'Nombre de la prueba más común para ese caso.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'La pregunta: PICOT', color: '#4a5a8a',
      definicion: 'Una buena pregunta dice <strong>a quién, qué, contra qué, qué mides y en cuánto tiempo</strong>.',
      criterios_dx: '<strong>P</strong>oblación, <strong>I</strong>ntervención, <strong>C</strong>omparador, desenlace (<strong>O</strong>, de <em>outcome</em>) y <strong>T</strong>iempo. Si observas en lugar de intervenir, la I es la exposición.',
      complementarios: '<strong>Ejemplo:</strong> en adultos con neumonía grave (P), ¿la hidrocortisona (I), contra placebo (C), baja la mortalidad (O) a 28 días (T)?',
      dx_diferencial: 'Si lees el título y el resumen y no encuentras las cinco partes, desconfía.',
      tx_medico: 'Una pregunta principal por estudio. Las demás son secundarias y se escriben desde el inicio.',
      criterios_tips: 'No empezar por «tengo una base de datos, a ver qué sale».',
      algoritmo: ['Duda de la guardia', 'Buscar si ya está contestada', 'PICOT', 'Un desenlace principal', 'Diseño']
    },
    {
      nombre: '¿Qué diseño contesta qué?', color: '#3d5a73', figura: 'disenos',
      definicion: 'El diseño decide <strong>qué se puede concluir</strong>. Una muestra enorme no arregla un diseño equivocado.',
      criterios_dx: '<strong>¿Cuántos hay?</strong> Transversal. <strong>¿Qué lo causa, si es raro?</strong> Casos y controles. <strong>¿Qué pasa con los expuestos?</strong> Cohorte. <strong>¿Sirve el tratamiento?</strong> Ensayo aleatorizado. <strong>¿Qué dice todo junto?</strong> Revisión sistemática.',
      complementarios: '<strong>Descriptivo:</strong> cuenta lo que hay. <strong>Analítico:</strong> compara grupos para buscar una relación.',
      dx_diferencial: '<strong>Retrospectivo</strong> no es sinónimo de casos y controles: hay cohortes hechas con expedientes. Lo que cuenta es por dónde empieza, por la exposición o por la enfermedad.',
      criterios_tips: 'No pedir un ensayo para todo: nadie va a asignar al azar a fumar.',
      algoritmo: ['¿Intervienes?', '¿Hay grupo de comparación?', '¿Empieza por exposición o por enfermedad?', 'Nombre del diseño']
    },
    {
      nombre: 'Cohorte y casos y controles', color: '#2f6f73',
      definicion: 'La <strong>cohorte</strong> va de la exposición a la enfermedad. <strong>Casos y controles</strong> va al revés.',
      criterios_dx: '<strong>Cohorte:</strong> todos empiezan sin el desenlace; se sabe qué fue primero y se calcula riesgo. <strong>Casos y controles:</strong> ideal si la enfermedad es rara; solo da razón de momios.',
      dx_diferencial: '<strong>Falla de la cohorte:</strong> larga, cara y con pérdidas. <strong>Falla de casos y controles:</strong> elegir mal a los controles y confiar en la memoria.',
      tx_medico: 'Los controles deben salir de la misma población que los casos: si se hubieran enfermado, habrían llegado a tu estudio.',
      criterios_tips: 'No calcular incidencia ni riesgo relativo en casos y controles: tú decidiste cuántos enfermos hay.',
      algoritmo: ['¿Rara? Casos y controles', '¿Exposición rara? Cohorte', 'Controles de la misma población', 'Medir confusores']
    },
    {
      nombre: 'Ensayo clínico aleatorizado', color: '#3f6b52',
      definicion: 'El azar reparte por igual <strong>lo que mediste y lo que no se te ocurrió medir</strong>. Por eso es el diseño más fuerte para un tratamiento.',
      criterios_dx: '<strong>Aleatorización:</strong> cada quien tiene la misma probabilidad. <strong>Asignación oculta:</strong> nadie sabe qué grupo sigue. <strong>Cegamiento:</strong> nadie sabe qué recibe. <strong>Intención de tratar:</strong> se analiza donde tocó.',
      dx_diferencial: 'Ocultar la asignación evita trampas <strong>antes</strong> de entrar. Cegar evita sesgos <strong>después</strong>. Una cirugía no siempre se puede cegar, pero la asignación siempre se puede ocultar.',
      tx_medico: 'Herramienta para juzgarlo: RoB 2, con cinco puntos. Asignación, desviaciones, datos faltantes, medición y qué resultados se reportan.',
      criterios_tips: 'No llamar «aleatorio» a asignar por día de la semana o por número de expediente: se puede adivinar.',
      algoritmo: ['¿Al azar?', '¿Oculto?', '¿Ciego?', '¿Completaron?', '¿Analizó a todos?', '¿Desenlace prometido?']
    },
    {
      nombre: 'Tamaño de muestra y poder', color: '#8a6a2e',
      definicion: 'Es calcular <strong>cuántos pacientes hacen falta</strong> para no concluir por suerte, ni por falta de gente.',
      criterios_dx: 'Hacen falta cuatro datos: error alfa (<strong>5 %</strong>), poder (<strong>80 % o más</strong>), qué tan variable es el dato y la <strong>diferencia mínima que importa</strong>.',
      complementarios: '<strong>Error tipo I:</strong> ver una diferencia que no existe. <strong>Error tipo II:</strong> no ver una que sí existe. Poder = 1 − error tipo II.',
      epidemiologia: 'Para medir una frecuencia de 20 % con margen de 5 puntos: cerca de 246 personas. Con margen de 4 puntos: 385.',
      dx_diferencial: 'La mitad de la diferencia pide cerca de <strong>cuatro veces</strong> más pacientes.',
      tx_medico: 'Sumar las pérdidas esperadas. Con 20 % de pérdidas, dividir entre 0.8.',
      criterios_tips: 'No inventar una diferencia enorme para que «salgan» pocos pacientes. No calcular el poder después de ver el resultado.',
      algoritmo: ['Desenlace principal', 'Frecuencia esperada', 'Diferencia que importa', 'Calcular', 'Sumar pérdidas']
    },
    {
      nombre: 'Investigar en México: riesgo y permisos', color: '#6b4a2f',
      definicion: 'Ninguna investigación en personas empieza sin <strong>comité, autorización de la institución y consentimiento</strong>.',
      criterios_dx: '<strong>Sin riesgo:</strong> cuestionarios, entrevistas o expedientes, sin identificar a la persona ni tocar temas sensibles. <strong>Riesgo mínimo:</strong> procedimientos de rutina, como un electrocardiograma o una muestra de sangre a un adulto sano. <strong>Mayor que el mínimo:</strong> asignar tratamientos al azar, placebo, radiografías, cirugía o fármacos en investigación.',
      complementarios: 'El consentimiento va <strong>por escrito</strong>, revisado por el comité de ética en investigación, con <strong>dos testigos</strong> y copia para la persona. El artículo 23, que muchos aún citan para no pedirlo, está <strong>derogado desde 2014</strong>. Si solo revisas expedientes, pregunta a tu comité qué exige.',
      dx_diferencial: 'El comité de ética <strong>en investigación</strong> revisa protocolos. El comité <strong>hospitalario</strong> de bioética ayuda con casos de pacientes.',
      tx_medico: 'Explicar para qué es, qué se hará, riesgos, beneficios y alternativas. La persona puede retirarse cuando quiera, <strong>sin que cambie su atención</strong>. Si es tu paciente o depende de ti, el consentimiento lo pide otra persona del equipo.',
      criterios_uci: 'Riesgo de lesión grave, discapacidad o muerte: el investigador principal suspende el estudio de inmediato.',
      criterios_tips: 'No revisar expedientes «para una tesis» sin dictamen. No publicar datos que identifiquen al paciente.',
      algoritmo: ['Protocolo', 'Clasificar el riesgo', 'Comités', 'Autorización del titular', 'Consentimiento', 'Empezar']
    },
    {
      nombre: 'Azar y sesgo', color: '#8c2e3a',
      definicion: 'El <strong>azar</strong> mueve el resultado para cualquier lado y mejora con más pacientes. El <strong>sesgo</strong> lo empuja siempre al mismo lado y <strong>no mejora</strong> con más pacientes.',
      criterios_dx: '<strong>Selección:</strong> los que entraron no se parecen a los que interesan. <strong>Información:</strong> se midió mal o distinto en cada grupo. <strong>Confusión:</strong> otra causa se mezcló.',
      complementarios: '<strong>Memoria:</strong> el enfermo recuerda más. <strong>Publicación:</strong> lo positivo se publica más. <strong>Pérdidas:</strong> se fueron los que iban mal.',
      tx_medico: 'Preguntarse: ¿hacia dónde empujaría este error el resultado?',
      criterios_tips: 'No escribir «puede haber sesgos» y seguir. Decir cuál y hacia dónde.',
      algoritmo: ['¿Quién entró?', '¿Quién se fue?', '¿Cómo se midió?', '¿Qué más difería?', '¿Hacia dónde empuja?']
    },
    {
      nombre: 'Confusión y ajuste', color: '#a0622d',
      definicion: 'El café parece causar cáncer de pulmón porque quien toma más café <strong>también fuma más</strong>. El tabaco es el confusor.',
      criterios_dx: 'Un confusor cumple tres cosas: se asocia con el <strong>desenlace</strong>, se asocia con la <strong>exposición</strong> y <strong>no es un paso intermedio</strong> entre los dos.',
      complementarios: '<strong>Cómo se controla:</strong> al diseñar, con azar, restricción o emparejamiento. Al analizar, separando por grupos o con regresión.',
      dx_diferencial: 'La regresión solo ajusta <strong>lo que se midió</strong>. El azar reparte también lo desconocido.',
      epidemiologia: 'Regla práctica, discutida: al menos 10 eventos por cada variable del modelo. Con 60 muertes, no más de 6 variables.',
      criterios_tips: 'No ajustar por un paso intermedio: si estudias sal e infarto, ajustar por presión arterial borra parte del efecto.',
      algoritmo: ['¿Qué más causa el desenlace?', '¿Difiere entre grupos?', '¿Es paso intermedio?', '¿Lo midieron?', '¿Lo ajustaron?']
    },
    {
      nombre: 'Asociación no es causa', color: '#6b2f3a',
      definicion: 'Dos cosas pueden ir juntas por azar, por sesgo, por un confusor o porque la enfermedad vino primero.',
      criterios_dx: 'Lo que apoya una causa: <strong>la causa fue antes</strong>, la asociación es fuerte, se repite en otros estudios y <strong>a más dosis, más efecto</strong>.',
      dx_diferencial: '<strong>Causa invertida:</strong> dejar de fumar «se asocia» con morir pronto, porque muchos lo dejan cuando ya están enfermos.',
      tx_medico: 'La única condición indispensable es el orden en el tiempo. Las demás suman; no son una lista para tachar.',
      criterios_tips: 'No escribir «reduce el riesgo» en un estudio observacional. Escribir «se asoció con menos».',
      algoritmo: ['¿Azar?', '¿Sesgo?', '¿Confusor?', '¿Qué fue primero?', '¿Se repite?']
    },
    {
      nombre: 'Tamizaje y sobrediagnóstico', color: '#7a4a2f',
      definicion: 'Sobrediagnóstico: encontrar un cáncer real que <strong>nunca habría dado molestias</strong>.',
      epidemiologia: 'En un ensayo de tomografía para cáncer de pulmón, cerca de 18 de cada 100 cánceres encontrados fueron sobrediagnóstico a 6 años.',
      criterios_dx: 'Se sospecha si el grupo con tamizaje conserva <strong>más cánceres</strong> que el otro después de un seguimiento largo. Si solo se adelantó el diagnóstico, los dos grupos se emparejan.',
      complementarios: '<strong>Adelanto del diagnóstico:</strong> si encuentras el tumor 3 años antes, el paciente «vive» 3 años más con el diagnóstico aunque muera el mismo día.',
      dx_diferencial: 'Un falso positivo no tiene la enfermedad. El sobrediagnóstico <strong>sí la tiene</strong>, pero no le habría hecho daño.',
      tx_medico: 'Para saber si un tamizaje sirve, mirar la <strong>mortalidad</strong> de cada grupo, no la supervivencia desde el diagnóstico.',
      criterios_tips: 'No convencerse con «la supervivencia a 5 años subió de 40 a 80 %».',
      algoritmo: ['¿Es un ensayo?', '¿Bajó la mortalidad?', '¿Cuánto seguimiento?', '¿Cuántos daños?']
    },
    {
      nombre: 'Describir datos y frecuencia', color: '#3d5a73',
      definicion: 'Antes de comparar, <strong>describe</strong>. El tipo de dato decide todo lo demás.',
      criterios_dx: '<strong>Datos simétricos:</strong> media y desviación estándar. <strong>Datos cargados a un lado:</strong> mediana y cuartiles. <strong>Categorías:</strong> número y porcentaje.',
      complementarios: '<strong>Prevalencia:</strong> cuántos hay hoy, nuevos y viejos. <strong>Incidencia:</strong> cuántos aparecen en un tiempo.',
      dx_diferencial: '<strong>Desviación estándar:</strong> qué tan distintos son los pacientes. <strong>Error estándar:</strong> qué tan precisa es la media. El error estándar siempre es más chico y hace que los datos se vean más parejos.',
      tx_medico: 'Pista rápida: si la desviación es casi tan grande como la media, en un dato que no puede ser negativo, usa la mediana. Pasa con días de estancia o ferritina.',
      criterios_tips: 'No resumir días de estancia con la media: un paciente de 90 días la dispara.',
      algoritmo: ['¿Número o categoría?', 'Dibujar los datos', '¿Simétrico?', 'Media o mediana']
    },
    {
      nombre: 'El valor de p', color: '#8c2e3a',
      definicion: 'Dice <strong>qué tan raros serían estos datos, u otros más extremos, si no hubiera diferencia</strong> y todo lo demás se hubiera hecho bien. Nada más.',
      criterios_dx: '<strong>p chica:</strong> los datos cuadran mal con «no hay diferencia». <strong>p grande:</strong> no se pudo demostrar una diferencia; <strong>no</strong> prueba que sean iguales.',
      dx_diferencial: '<strong>No es</strong> la probabilidad de que el resultado se deba al azar. <strong>No es</strong> la probabilidad de que el tratamiento no sirva. <strong>No mide</strong> el tamaño del efecto.',
      epidemiologia: 'Ejemplo real: 569 pacientes con cáncer de páncreas. Supervivencia de 6.24 contra 5.91 meses, p = 0.038. Significativo, y son 10 días.',
      complementarios: 'Comparar muchas veces fabrica hallazgos. Con 20 comparaciones independientes al 5 %, la probabilidad de al menos un falso positivo es de 64 %.',
      tx_medico: 'Escribir la p exacta (p = 0.03) junto al efecto y su intervalo.',
      criterios_tips: 'No escribir «hubo una tendencia» cuando p = 0.08. No tirar a la basura un estudio por p = 0.06.',
      algoritmo: ['¿Cuánto cambió?', '¿Qué intervalo tiene?', '¿Importa al paciente?', '¿Cuántas comparaciones?', 'Entonces, la p']
    },
    {
      nombre: 'Intervalo de confianza', color: '#4a5a8a', figura: 'intervalos',
      definicion: 'El rango de valores <strong>compatibles con los datos</strong>. Angosto: preciso. Ancho: falta información.',
      criterios_dx: '<strong>Diferencias:</strong> buscar el 0. <strong>Razones:</strong> buscar el 1. Si el intervalo lo incluye, no se demostró diferencia.',
      complementarios: 'Mirar los dos extremos: si el <strong>peor</strong> extremo todavía te convencería de tratar, el resultado es sólido.',
      dx_diferencial: 'El 95 % habla del método: de cada 100 estudios iguales, cerca de 95 intervalos atraparían el valor real. No es la probabilidad de que <em>este</em> lo contenga.',
      epidemiologia: 'Dos intervalos que se enciman <strong>pueden</strong> ser distintos de forma significativa. Hay que comparar los grupos entre sí.',
      criterios_tips: 'No concluir «no sirve» con un intervalo de 0.4 a 1.6: ahí caben un gran beneficio y un daño.',
      algoritmo: ['¿Diferencia o razón?', '¿Incluye 0 o 1?', '¿Ancho?', 'Extremo bueno y extremo malo']
    },
    {
      nombre: 'Riesgo relativo, absoluto y NNT', color: '#3f6b52', figura: 'riesgos',
      definicion: '«Baja el riesgo a la mitad» puede ser pasar de 40 a 20 %, o de 2 a 1 %. El relativo es igual. <strong>El absoluto cambia todo.</strong>',
      criterios_dx: '<strong>RRA:</strong> riesgo del control − riesgo del tratado. <strong>RRR:</strong> RRA ÷ riesgo del control. <strong>NNT:</strong> 1 ÷ RRA, hacia arriba.',
      complementarios: '<strong>Ejemplo:</strong> mueren 44 de cada 100 con un tratamiento y 28 con otro. RRA 16 puntos, RRR 36 %, NNT 7.',
      dx_diferencial: 'Para daños se usa el <strong>NND</strong>: 1 ÷ aumento del riesgo. Se comparan juntos: cuántos gano y a cuántos daño.',
      tx_medico: 'Decir siempre el NNT <strong>con su tiempo</strong> y su desenlace: «tratar a 7 durante un año para evitar una muerte».',
      criterios_tips: 'No comparar NNT de estudios con pacientes o tiempos distintos. No explicar al paciente solo el riesgo relativo: exagera el beneficio.',
      algoritmo: ['Riesgo del control', 'Riesgo del tratado', 'Restar', '1 entre la resta', 'Agregar el tiempo']
    },
    {
      nombre: 'Razón de momios', color: '#5a4a7a',
      definicion: '<strong>Riesgo:</strong> eventos entre todos. <strong>Momios:</strong> eventos entre los que no lo tuvieron. Si mueren 20 de 100, el riesgo es 0.20 y los momios, 0.25.',
      criterios_dx: 'Es la medida de <strong>casos y controles</strong> y de la <strong>regresión logística</strong>. Igual que el RR: 1 es sin efecto.',
      dx_diferencial: 'Se parece al riesgo relativo <strong>solo si el evento es raro</strong>. Si es frecuente, <strong>exagera</strong>.',
      epidemiologia: 'Con los mismos datos del ejemplo anterior: riesgo relativo de 0.63 y razón de momios de 0.48. No es «52 % menos riesgo».',
      tx_medico: 'Si el evento es frecuente, buscar los números crudos y calcular el riesgo.',
      criterios_tips: 'No leer una razón de momios de 3 como «tres veces más riesgo» cuando el evento le pasa a la mitad.',
      algoritmo: ['¿RR o RM?', '¿Evento raro?', 'Raro: se parecen', 'Frecuente: calcular el riesgo']
    },
    {
      nombre: 'Curvas de supervivencia y HR', color: '#6b2f3a',
      definicion: 'Sirven cuando importa <strong>cuándo</strong> pasa algo, no solo si pasa. El evento puede ser muerte, recaída o alta.',
      criterios_dx: '<strong>Mediana:</strong> el momento en que la curva cruza 50 %. <strong>HR:</strong> compara la velocidad de los eventos. HR de 0.7: 30 % menos eventos por unidad de tiempo. <strong>Log-rank:</strong> compara las curvas completas.',
      complementarios: '<strong>Censurado:</strong> no tuvo el evento mientras se le vio. Cuenta hasta ese día y después ya no.',
      dx_diferencial: 'El método supone que quien se perdió iba igual que los demás. Si se fueron los graves, la curva <strong>miente a favor</strong>.',
      tx_medico: 'Mirar abajo de la gráfica cuántos quedan en riesgo. Al final de la curva pueden ser muy pocos.',
      criterios_tips: 'No usar un solo HR si las curvas se cruzan: el efecto cambió con el tiempo.',
      algoritmo: ['¿Cuál evento?', 'Mediana', '¿Se cruzan?', 'HR e intervalo', '¿Cuántos quedan?']
    },
    {
      nombre: '¿Qué prueba estadística uso?', color: '#2f6f73',
      definicion: 'Tres preguntas: <strong>¿qué tipo de dato es?, ¿cuántos grupos? y ¿son los mismos pacientes?</strong>',
      criterios_dx: '<strong>Categorías:</strong> chi cuadrada, o Fisher si hay pocos. <strong>Números simétricos:</strong> t de Student con 2 grupos, ANOVA con 3 o más. <strong>Números cargados a un lado:</strong> Mann-Whitney con 2, Kruskal-Wallis con 3 o más.',
      complementarios: '<strong>Antes y después en el mismo paciente:</strong> t pareada si es simétrico; Wilcoxon si no; McNemar si es sí o no.',
      dx_diferencial: 'Con 3 grupos no se hacen tres t de Student: aumenta el falso positivo. Se hace ANOVA y, si sale, comparaciones ajustadas.',
      tx_medico: 'Buscar asesoría estadística <strong>antes</strong> de recolectar, no con la base terminada.',
      criterios_tips: 'No probar varias pruebas y reportar la que «salió».',
      algoritmo: ['¿Número o categoría?', '¿Simétrico?', '¿2 o más grupos?', '¿Pareado?']
    },
    {
      nombre: 'Correlación y concordancia', color: '#8a6a2e',
      definicion: '<strong>Correlación:</strong> dos datos suben juntos. <strong>Concordancia:</strong> dos médicos o aparatos dan <strong>el mismo resultado</strong>. No son lo mismo.',
      criterios_dx: '<strong>Correlación:</strong> Pearson si es lineal y simétrico; Spearman si no. Va de −1 a 1. <strong>Concordancia:</strong> kappa para categorías; coeficiente intraclase o Bland-Altman para números.',
      complementarios: '<strong>Kappa:</strong> hasta 0.20 ligera, 0.21 a 0.40 regular, 0.41 a 0.60 moderada, 0.61 a 0.80 buena, más de 0.80 casi perfecta.',
      dx_diferencial: 'Un termómetro que siempre marca 2 grados de más tiene correlación perfecta y <strong>concordancia mala</strong>.',
      tx_medico: 'Kappa descuenta lo que coincidirían por suerte. Si dos médicos coinciden en 80 % y por azar sería 50 %, kappa es 0.60.',
      criterios_tips: 'No llamar «fuerte» a una correlación por su p. Las escalas de fuerza no coinciden entre autores: dar el número.',
      algoritmo: ['¿Suben juntos o coinciden?', 'Gráfica de puntos', 'Coeficiente', 'Decir el número']
    },
    {
      nombre: 'Sensibilidad y especificidad', color: '#4a5a8a', figura: 'dosxdos',
      definicion: '<strong>Sensibilidad:</strong> de los enfermos, cuántos salen positivos. <strong>Especificidad:</strong> de los sanos, cuántos salen negativos.',
      criterios_dx: '<strong>Muy sensible y negativa: descarta.</strong> Casi no deja escapar enfermos. <strong>Muy específica y positiva: confirma.</strong> Casi no se equivoca con sanos.',
      complementarios: '<strong>Ejemplo:</strong> 10 con embolia, 7 positivos: sensibilidad de 70 %. 90 sin embolia, 77 negativos: especificidad de 86 %.',
      dx_diferencial: 'Parten de saber quién está enfermo. En la guardia sabes lo contrario: el resultado. Por eso falta el valor predictivo.',
      tx_medico: 'Preguntar contra qué se comparó. Sin un buen estándar de referencia, los números no valen.',
      criterios_tips: 'No confiar en una prueba estudiada solo en enfermos muy graves contra sanos: ahí cualquier prueba se ve bien.',
      algoritmo: ['Tabla de 2 × 2', 'Columnas: enfermos y sanos', 'Sensibilidad', 'Especificidad']
    },
    {
      nombre: 'Valores predictivos', color: '#a0622d', figura: 'prevalencia',
      definicion: '<strong>Es lo que te pregunta el paciente:</strong> «salí positivo, ¿lo tengo?». La respuesta depende de <strong>qué tan frecuente es</strong> la enfermedad en gente como él.',
      criterios_dx: '<strong>Predictivo positivo:</strong> de los positivos, cuántos están enfermos. <strong>Predictivo negativo:</strong> de los negativos, cuántos están sanos.',
      epidemiologia: 'Misma prueba, tres poblaciones. Enfermedad en 1 %: un positivo acierta en 4.7 %. En 10 %: 35 %. En 30 %: 67.5 %.',
      dx_diferencial: 'La sensibilidad y la especificidad suelen mantenerse. Los valores predictivos <strong>no se pueden copiar</strong> de un hospital a otro.',
      tx_medico: 'Pedir pruebas <strong>con sospecha</strong>. Pedir todo a todos produce falsos positivos.',
      criterios_tips: 'No anunciar una enfermedad rara con un solo positivo de tamizaje: confirmar.',
      algoritmo: ['¿Qué tan probable era?', 'Resultado', '¿Cuánto cambia?', '¿Confirmar?']
    },
    {
      nombre: 'Cocientes de probabilidad', color: '#2f6f73',
      definicion: 'Dicen <strong>cuánto empuja el resultado</strong> tu sospecha, hacia arriba o hacia abajo.',
      criterios_dx: '<strong>Positivo</strong> = sensibilidad ÷ (1 − especificidad). <strong>Negativo</strong> = (1 − sensibilidad) ÷ especificidad. Más de 10 o menos de 0.1: muy útil. Cerca de 1: no sirve.',
      complementarios: '<strong>Cómo se usa:</strong> pasar la probabilidad a momios, multiplicar por el cociente y regresar a probabilidad. O usar la calculadora.',
      epidemiologia: 'Sospecha previa de 10 % y cociente de 4.85: sube a 35 %. No confirma, pero ya no se puede ignorar.',
      dx_diferencial: 'A diferencia de los valores predictivos, casi no dependen de la frecuencia de la enfermedad.',
      tx_medico: 'Antes de pedir la prueba, decir en voz alta tu probabilidad previa. Si ni el positivo ni el negativo cambian lo que harás, no la pidas.',
      criterios_tips: 'No multiplicar el cociente directamente por la probabilidad: va por los momios.',
      algoritmo: ['Probabilidad previa', 'Cociente', 'Probabilidad posterior', '¿Cambia la conducta?']
    },
    {
      nombre: 'Curva ROC y punto de corte', color: '#5a4a7a',
      definicion: 'Muestra qué pasa con la sensibilidad y la especificidad <strong>al mover el punto de corte</strong>. Si una sube, la otra baja.',
      criterios_dx: '<strong>Área bajo la curva:</strong> 0.9 o más, excelente. 0.8, buena. 0.7, regular. Menos de 0.7, mala. 0.5, azar.',
      complementarios: '<strong>Índice de Youden</strong> = sensibilidad + especificidad − 1. Busca el corte con mejor equilibrio.',
      dx_diferencial: 'El corte «óptimo» no siempre es el mejor. Para descartar algo grave conviene uno más sensible, aunque haya falsos positivos.',
      tx_medico: 'Leer el intervalo: un área de 0.81 con intervalo de 0.65 a 0.95 puede ser una prueba mala.',
      criterios_tips: 'No usar un corte nuevo hasta que se pruebe en otros pacientes.',
      algoritmo: ['Área', 'Intervalo', '¿Descartar o confirmar?', 'Elegir el corte']
    },
    {
      nombre: 'Leer un ensayo en diez minutos', color: '#3f6b52',
      definicion: 'No se lee de corrido. Se busca: <strong>pregunta, azar, pérdidas, desenlace, efecto y daños</strong>.',
      criterios_dx: '<strong>Métodos primero.</strong> ¿Asignación oculta? ¿Cegado? ¿El desenlace principal es el mismo que se registró? ¿Cuántos se perdieron? ¿Analizó a todos? ¿Reporta riesgos absolutos y daños?',
      complementarios: '<strong>Listas de lo que debe traer:</strong> CONSORT para ensayos, STROBE para observacionales, STARD para pruebas diagnósticas, PRISMA para revisiones sistemáticas.',
      dx_diferencial: 'Esas listas dicen si está <strong>bien reportado</strong>. Un estudio puede estar bien reportado y mal hecho: para eso se usa RoB 2.',
      tx_medico: 'Terminar con una frase tuya: «en pacientes como el mío, tratar a X evita un evento en Y meses, con estos daños».',
      criterios_tips: 'No quedarse con la conclusión del resumen.',
      algoritmo: ['Pregunta', 'Diagrama de flujo', 'Tabla 1', 'Desenlace principal', 'Daños', '¿Mi paciente?']
    },
    {
      nombre: 'Intención de tratar y no inferioridad', color: '#7a4a2f',
      definicion: '<strong>Intención de tratar:</strong> cada paciente se analiza en el grupo que le tocó, <strong>aunque no haya tomado el tratamiento</strong>.',
      criterios_dx: '<strong>Superioridad:</strong> manda la intención de tratar. <strong>No inferioridad:</strong> se piden los dos análisis, intención de tratar y por protocolo, y deben coincidir.',
      complementarios: '<strong>No inferior</strong> significa «no es peor más allá de un margen que fijamos antes». El intervalo completo debe quedar del lado bueno del margen.',
      dx_diferencial: '<strong>Por protocolo</strong> solo cuenta a los que cumplieron. Rompe el azar y suele exagerar el beneficio: quien cumple suele estar mejor.',
      tx_medico: 'En un estudio de no inferioridad, preguntar: ¿acepto ese margen?, ¿qué gano a cambio? Menos daño, menos costo o más comodidad.',
      criterios_tips: 'No leer «no hubo diferencia significativa» como «son iguales». No aceptar un margen elegido al final.',
      algoritmo: ['¿Superior o no inferior?', 'Margen', 'Intervalo', 'Los dos análisis', '¿Qué gano?']
    },
    {
      nombre: 'Desenlaces que engañan', color: '#8c2e3a',
      definicion: 'Preguntar siempre: <strong>¿esto le importa al paciente?</strong> Vivir más, sentirse mejor o no ingresar. Lo demás son intermediarios.',
      criterios_dx: '<strong>Compuesto:</strong> junta varios, como muerte, infarto u hospitalización. Ver cada uno por separado. <strong>Sustituto:</strong> un laboratorio o imagen en lugar del resultado que importa. <strong>Subgrupo:</strong> un hallazgo en una parte de los pacientes.',
      epidemiologia: 'De 40 ensayos con desenlace compuesto, en 28 (70 %) se juntaban cosas de importancia muy distinta, como muerte y hospitalización.',
      dx_diferencial: 'Si «bajó muerte o angina» y solo bajó la angina, <strong>no bajó la muerte</strong>.',
      complementarios: '<strong>Subgrupo creíble:</strong> planeado antes, con pocas comparaciones, con prueba de interacción, lógico y repetido en otro estudio.',
      criterios_tips: 'No cambiar la práctica por un subgrupo de un estudio negativo.',
      algoritmo: ['¿Le importa al paciente?', '¿Compuesto? Separarlo', '¿Sustituto? Dudar', '¿Subgrupo? ¿Planeado?']
    },
    {
      nombre: 'Revisión sistemática y certeza', color: '#4a5a8a', figura: 'bosque',
      definicion: '<strong>Revisión sistemática:</strong> busca todo con un método escrito antes. <strong>Metaanálisis:</strong> suma los números. Sumar estudios malos da un resultado malo y muy preciso.',
      criterios_dx: '<strong>Puntos críticos (AMSTAR 2):</strong> protocolo registrado, búsqueda completa, lista de excluidos, riesgo de sesgo medido y tomado en cuenta, método adecuado para sumar y sesgo de publicación.',
      complementarios: '<strong>GRADE:</strong> los ensayos empiezan con certeza alta y los observacionales con baja. Baja por sesgo, resultados inconsistentes, evidencia indirecta, imprecisión y sesgo de publicación.',
      dx_diferencial: '<strong>I²</strong> dice qué parte de la variación es real y no azar. Más de 75 % suele llamarse alta. No dice <strong>cuánto</strong> cambia el efecto: para eso está el <strong>intervalo de predicción</strong>.',
      tx_medico: 'Certeza baja no es «no sirve»: es «puede cambiar con el próximo estudio». Se decide con el paciente.',
      criterios_tips: 'No creerle al rombo sin mirar los estudios. No confundir una revisión narrativa con una sistemática.',
      algoritmo: ['¿Protocolo?', '¿Búsqueda completa?', '¿Sesgo medido?', 'Rombo e intervalo', '¿Varían mucho?', 'Certeza']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Para que esto sirva en la guardia: una pregunta a la vez y diez minutos por artículo.',
    parametros: [
      'Escribir la duda con PICOT antes de buscar',
      'Buscar primero guías y revisiones sistemáticas; después, ensayos',
      'Leer los métodos antes que la conclusión',
      'Pasar el resultado a riesgo absoluto y NNT',
      'Comparar a tu paciente con los del estudio: edad, gravedad, otras enfermedades y tratamiento disponible',
      'Anotar una frase: qué cambia en mi práctica y con qué certeza'
    ],
    criterios_uci_general: 'Desconfiar si el desenlace principal cambió, si se perdió 20 % o más, si solo dan riesgo relativo o si el estudio se detuvo antes de tiempo por beneficio.',
    criterios_tips_general: 'No cambiar una conducta por un solo estudio pequeño, por un subgrupo ni por un comunicado de prensa.',
    criterios_trasplante_general: 'Pedir asesoría de un estadístico antes de recolectar datos, y de tu comité antes de abrir un expediente.',
    prevencion: '<strong>Registrar el protocolo:</strong> evita cambiar la pregunta a medio camino. <strong>Calcular la muestra:</strong> evita estudios que no contestan nada. <strong>Escribir el análisis antes:</strong> evita pescar resultados. <strong>Publicar lo negativo:</strong> evita que otros repitan el error.'
  }
};

export const compCites = {
  'La pregunta: PICOT': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], tx_medico: [1] },
  '¿Qué diseño contesta qué?': { criterios_dx: [2, 3, 4, 5], complementarios: [2], dx_diferencial: [2] },
  'Cohorte y casos y controles': { definicion: [2, 3], criterios_dx: [3, 35], dx_diferencial: [3], criterios_tips: [35] },
  'Ensayo clínico aleatorizado': { definicion: [4, 7], criterios_dx: [4, 9, 10], tx_medico: [20] },
  'Tamaño de muestra y poder': { criterios_dx: [11, 30, 31], complementarios: [30, 31], epidemiologia: [30], tx_medico: [30] },
  'Investigar en México: riesgo y permisos': { definicion: [45], criterios_dx: [45], complementarios: [45], tx_medico: [45], criterios_uci: [45], criterios_tips: [45] },
  'Azar y sesgo': { criterios_dx: [6, 7], complementarios: [6, 10, 21] },
  'Confusión y ajuste': { criterios_dx: [7], dx_diferencial: [7], epidemiologia: [36] },
  'Asociación no es causa': { criterios_dx: [3, 8] },
  'Tamizaje y sobrediagnóstico': { definicion: [44], epidemiologia: [44], criterios_dx: [44] },
  'Describir datos y frecuencia': { criterios_dx: [24], complementarios: [32], dx_diferencial: [25] },
  'El valor de p': { definicion: [27], criterios_dx: [27], dx_diferencial: [27], epidemiologia: [28], complementarios: [29], tx_medico: [15, 27] },
  'Intervalo de confianza': { criterios_dx: [11], dx_diferencial: [27], epidemiologia: [27] },
  'Riesgo relativo, absoluto y NNT': { criterios_dx: [33, 34], complementarios: [33], dx_diferencial: [34], criterios_tips: [33, 34] },
  'Razón de momios': { definicion: [35], criterios_dx: [35], dx_diferencial: [35], epidemiologia: [35] },
  'Curvas de supervivencia y HR': { criterios_dx: [37, 38], complementarios: [38], dx_diferencial: [38], criterios_tips: [37] },
  '¿Qué prueba estadística uso?': { criterios_dx: [26], complementarios: [26, 42], dx_diferencial: [26] },
  'Correlación y concordancia': { criterios_dx: [42, 43], complementarios: [42], tx_medico: [42], criterios_tips: [43] },
  'Sensibilidad y especificidad': { definicion: [39], criterios_dx: [39], complementarios: [39] },
  'Valores predictivos': { criterios_dx: [39], epidemiologia: [39], dx_diferencial: [39], tx_medico: [39] },
  'Cocientes de probabilidad': { definicion: [40], criterios_dx: [40], epidemiologia: [40], dx_diferencial: [40] },
  'Curva ROC y punto de corte': { criterios_dx: [41], complementarios: [41], dx_diferencial: [41], tx_medico: [41] },
  'Leer un ensayo en diez minutos': { criterios_dx: [15, 20], complementarios: [15, 16, 17, 18] },
  'Intención de tratar y no inferioridad': { definicion: [9, 10], criterios_dx: [10, 11], complementarios: [11], dx_diferencial: [10] },
  'Desenlaces que engañan': { criterios_dx: [12, 13, 14], epidemiologia: [12], dx_diferencial: [12], complementarios: [14, 29] },
  'Revisión sistemática y certeza': { criterios_dx: [19], complementarios: [23], dx_diferencial: [21, 22] }
};

export const estigmasTitulo = 'Frases que oirás en la sesión bibliográfica';
export const estigmas = [
  { s: '«Salió significativo»', p: '¿Cuánto cambió?', desc: 'Con miles de pacientes, hasta una diferencia inútil sale significativa.' },
  { s: '«Baja el riesgo 50 %»', p: '¿De cuánto a cuánto?', desc: 'De 2 a 1 % hay que tratar a 100 para evitar un evento.' },
  { s: '«p de 0.20, son iguales»', p: 'Solo no se demostró diferencia', desc: 'Quizá faltaron pacientes. Mirar el intervalo.' },
  { s: '«En los diabéticos sí funcionó»', p: '¿Estaba planeado?', desc: 'Buscar en muchos subgrupos siempre encuentra algo.' },
  { s: '«La prueba tiene 95 % de sensibilidad, entonces lo tiene»', p: 'Depende de la sospecha previa', desc: 'Con una enfermedad rara, la mayoría de los positivos son falsos.' },
  { s: '«Es un metaanálisis, es lo más alto»', p: '¿De qué estudios?', desc: 'Un metaanálisis no mejora los estudios que suma.' }
];

export const escalaRefs = {
  'Tabla de 2 × 2 de una prueba (calculadora disponible)': [39, 40],
  'Probabilidad después de la prueba (calculadora disponible)': [40],
  '¿Cuánto sirve el tratamiento? RR, RRA y NNT (calculadora disponible)': [33, 34, 35],
  'NNT para mi paciente (calculadora disponible)': [33, 34],
  '¿Qué dice este intervalo de confianza? (calculadora disponible)': [11, 27],
  'Tamaño de muestra (calculadora disponible)': [11, 30],
  '¿Qué prueba estadística uso? (calculadora disponible)': [26, 42]
};
export const escalaCalc = {
  'Tabla de 2 × 2 de una prueba (calculadora disponible)': 'estTabla',
  'Probabilidad después de la prueba (calculadora disponible)': 'estBayes',
  '¿Cuánto sirve el tratamiento? RR, RRA y NNT (calculadora disponible)': 'estEfecto',
  'NNT para mi paciente (calculadora disponible)': 'estNnt',
  '¿Qué dice este intervalo de confianza? (calculadora disponible)': 'estIntervalo',
  'Tamaño de muestra (calculadora disponible)': 'estMuestra',
  '¿Qué prueba estadística uso? (calculadora disponible)': 'estPrueba'
};
export const compGroups = [
  { title: 'Preguntar y diseñar', items: ['La pregunta: PICOT', '¿Qué diseño contesta qué?', 'Cohorte y casos y controles', 'Ensayo clínico aleatorizado', 'Tamaño de muestra y poder', 'Investigar en México: riesgo y permisos'] },
  { title: 'Lo que puede engañar', items: ['Azar y sesgo', 'Confusión y ajuste', 'Asociación no es causa', 'Tamizaje y sobrediagnóstico'] },
  { title: 'Entender los números', items: ['Describir datos y frecuencia', 'El valor de p', 'Intervalo de confianza', 'Riesgo relativo, absoluto y NNT', 'Razón de momios', 'Curvas de supervivencia y HR', '¿Qué prueba estadística uso?', 'Correlación y concordancia'] },
  { title: 'Pruebas diagnósticas', items: ['Sensibilidad y especificidad', 'Valores predictivos', 'Cocientes de probabilidad', 'Curva ROC y punto de corte'] },
  { title: 'Leer un artículo', items: ['Leer un ensayo en diez minutos', 'Intención de tratar y no inferioridad', 'Desenlaces que engañan', 'Revisión sistemática y certeza'] }
];

export const complicacionesIntro = 'Veintiséis fichas en cinco grupos. Si solo hay tiempo para tres: riesgo relativo, absoluto y NNT; valores predictivos; y leer un ensayo en diez minutos.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Cuándo sospecharlo',
  clinica: 'Cómo se ve',
  criterios_dx: 'Lo esencial',
  laboratorio: 'Datos',
  imagen: 'En la gráfica',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'En la práctica',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Detener el estudio',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Cuándo pedir ayuda',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Tu rutina de lectura',
  prevencion: 'Prevenir errores'
};
export const diagnosticoIntro = 'Dos caminos, leer o investigar, y los números que más vas a encontrar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Diseños y fórmulas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la guardia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué necesitas?', color: '#4a5a8a', target: 'definicion' },
  branches: [
    { title: 'Leer un ensayo', sub: 'Métodos primero', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: '¿Es creíble?', sub: 'Azar, pérdidas, ciego', color: '#3f6b52', target: 'complicaciones' },
      { title: '¿Cuánto sirve?', sub: 'NNT e intervalo', color: '#4a5a8a', target: 'clasificacion' }
    ] },
    { title: 'Interpretar una prueba', sub: 'Tu sospecha primero', color: '#a0622d', target: 'complicaciones', leaves: [
      { title: 'Salió positiva', sub: 'Valor predictivo', color: '#a0622d', target: 'complicaciones' },
      { title: '¿Cambia mi conducta?', sub: 'Cociente', color: '#2f6f73', target: 'clasificacion' }
    ] },
    { title: 'Hacer mi tesis', sub: 'Una pregunta', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Diseño y muestra', sub: 'Antes de recolectar', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Comités', sub: 'Antes del expediente', color: '#6b4a2f', target: 'complicaciones' }
    ] },
    { title: 'Duda de un resultado', sub: '¿Qué lo engañó?', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Sesgo o confusión', sub: '¿Hacia dónde empuja?', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 15, 45], laboratorio: [39], no_invasivos: [11, 40, 41], imagen: [21, 37] };
export const clasificacionCite = [2, 3, 4];
export const seguimientoCite = [15, 33];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const caja = (x, y, w, h, c, t, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.8"/>${rot(x + w / 2, y + (s ? h / 2 - 3 : h / 2 + 5), t, 'middle', true)}${s ? rot(x + w / 2, y + h / 2 + 17, s, 'middle') : ''}`;
const flecha = (x1, x2, y, c) => { const d = x2 > x1 ? -9 : 9; return `<path d="M${x1} ${y} L${x2} ${y} M${x2 + d} ${y - 6} L${x2} ${y} L${x2 + d} ${y + 6}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; };
// Intervalo: línea con punto central. En px.
const ic = (y, a, m, b, c) => `<path d="M${a} ${y} L${b} ${y} M${a} ${y - 6} L${a} ${y + 6} M${b} ${y - 6} L${b} ${y + 6}" stroke="${c}" stroke-width="3" fill="none"/><rect x="${m - 6}" y="${y - 6}" width="12" height="12" fill="${c}"/>`;
const barra = (x, base, h, c, t) => `<rect x="${x}" y="${base - h}" width="44" height="${h}" fill="${c}" fill-opacity=".75"/>${rot(x + 22, base - h - 7, t, 'middle', true)}`;
// Cien personas: enfermos llenos, sanos vacíos.
const fila = (y, tit, a, b, c) => `${rot(8, y, tit, 'start', true)}<rect x="8" y="${y + 10}" width="464" height="24" rx="5" fill="${AMBAR}" fill-opacity=".25" stroke="${AMBAR}" stroke-width="1.5"/><rect x="8" y="${y + 10}" width="${a}" height="24" rx="5" fill="${ROJO}"/>${rot(472, y, b, 'end', true)}${c}`;

export const figuras = {
  'disenos': {
    titulo: '¿Por dónde empieza el estudio?',
    fuente: 'Serie sobre diseños de estudio, 2018 y 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 344" role="img" aria-labelledby="est-d-t est-d-d">
      <title id="est-d-t">¿Por dónde empieza el estudio?</title>
      <desc id="est-d-d">Cohorte: de la exposición a la enfermedad. Casos y controles: de la enfermedad hacia atrás, a la exposición. Transversal: las dos al mismo tiempo. Ensayo: el azar decide la exposición y se espera el desenlace.</desc>
      ${rot(8, 20, 'Cohorte', 'start', true)}${caja(8, 30, 150, 40, AZUL, 'Exposición')}${flecha(170, 310, 50, AZUL)}${caja(322, 30, 150, 40, ROJO, 'Enfermedad')}
      ${rot(8, 104, 'Casos y controles', 'start', true)}${caja(8, 114, 150, 40, AZUL, 'Exposición')}${flecha(310, 170, 134, ROJO)}${caja(322, 114, 150, 40, ROJO, 'Enfermedad')}
      ${rot(8, 188, 'Transversal', 'start', true)}${caja(90, 198, 150, 40, AZUL, 'Exposición')}${caja(240, 198, 150, 40, ROJO, 'Enfermedad')}
      ${rot(8, 272, 'Ensayo clínico', 'start', true)}${caja(8, 282, 150, 40, VERDE, 'Azar decide')}${flecha(170, 310, 302, VERDE)}${caja(322, 282, 150, 40, ROJO, 'Desenlace')}
      ${pie(340, 'La flecha marca el orden en que se mira', false)}
    </svg>`
  },
  'dosxdos': {
    titulo: 'La tabla de 2 × 2',
    fuente: 'Serie sobre pruebas diagnósticas, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 312" role="img" aria-labelledby="est-t-t est-t-d">
      <title id="est-t-t">La tabla de 2 por 2</title>
      <desc id="est-t-d">Columnas: enfermos y sanos. Filas: prueba positiva y negativa. Con 10 enfermos y 90 sanos: 7 verdaderos positivos, 13 falsos positivos, 3 falsos negativos y 77 verdaderos negativos. Las columnas dan sensibilidad y especificidad; las filas dan valores predictivos.</desc>
      ${rot(190, 22, 'Enfermos', 'middle', true)}${rot(330, 22, 'Sanos', 'middle', true)}
      ${rot(8, 68, 'Prueba +', 'start', true)}${rot(8, 148, 'Prueba −', 'start', true)}
      ${caja(124, 34, 132, 66, VERDE, '7', 'Aciertos')}${caja(264, 34, 132, 66, ROJO, '13', 'Falsos +')}
      ${caja(124, 112, 132, 66, ROJO, '3', 'Falsos −')}${caja(264, 112, 132, 66, VERDE, '77', 'Aciertos')}
      ${rot(190, 204, 'Sensibilidad', 'middle', true)}${rot(190, 224, '7 de 10', 'middle')}
      ${rot(330, 204, 'Especificidad', 'middle', true)}${rot(330, 224, '77 de 90', 'middle')}
      ${rot(406, 62, 'VPP', 'start', true)}${rot(406, 82, '7 / 20')}${rot(406, 140, 'VPN', 'start', true)}${rot(406, 160, '77 / 80')}
      ${pie(262, 'Hacia abajo: qué tan buena es la prueba')}
      ${pie(284, 'De lado: qué significa el resultado')}
    </svg>`
  },
  'prevalencia': {
    titulo: 'Misma prueba, tres pacientes',
    fuente: 'Ejemplo de la serie sobre pruebas diagnósticas, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="est-p-t est-p-d">
      <title id="est-p-t">Misma prueba, tres pacientes</title>
      <desc id="est-p-d">De cada 100 resultados positivos, cuántos están enfermos: 5 si la enfermedad está en 1 por ciento, 35 si está en 10 por ciento y 68 si está en 30 por ciento.</desc>
      ${fila(22, 'La tiene 1 de cada 100', 22, 'Acierta 5 %', '')}
      ${fila(84, 'La tienen 10 de cada 100', 162, 'Acierta 35 %', '')}
      ${fila(146, 'La tienen 30 de cada 100', 313, 'Acierta 68 %', '')}
      <rect x="70" y="200" width="16" height="16" fill="${ROJO}"/>${rot(92, 213, 'Positivo y enfermo')}
      <rect x="262" y="200" width="16" height="16" fill="${AMBAR}" fill-opacity=".25" stroke="${AMBAR}"/>${rot(284, 213, 'Falso positivo')}
      ${pie(250, 'Sensibilidad 70 %, especificidad 86 % en los tres')}
    </svg>`
  },
  'riesgos': {
    titulo: '«Baja el riesgo a la mitad»',
    fuente: 'Serie sobre errores de estadística, 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="est-r-t est-r-d">
      <title id="est-r-t">Baja el riesgo a la mitad</title>
      <desc id="est-r-d">Dos pares de barras. Izquierda: el riesgo baja de 40 a 20 por ciento; hay que tratar a 5. Derecha: baja de 2 a 1 por ciento; hay que tratar a 100. En los dos, la reducción relativa es de 50 por ciento.</desc>
      <path d="M20 190 L220 190 M260 190 L460 190" stroke="var(--ink)" stroke-width="2"/>
      ${barra(60, 190, 150, AZUL, '40 %')}${barra(136, 190, 75, VERDE, '20 %')}
      ${barra(300, 190, 8, AZUL, '2 %')}${barra(376, 190, 4, VERDE, '1 %')}
      ${rot(82, 210, 'Control', 'middle')}${rot(158, 210, 'Tratado', 'middle')}${rot(322, 210, 'Control', 'middle')}${rot(398, 210, 'Tratado', 'middle')}
      ${rot(120, 240, 'Tratar a 5', 'middle', true)}${rot(360, 240, 'Tratar a 100', 'middle', true)}
      ${pie(276, 'En los dos, la reducción relativa es 50 %')}
    </svg>`
  },
  'intervalos': {
    titulo: 'Cómo leer un intervalo de confianza',
    fuente: 'Revisión sobre superioridad y no inferioridad, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 322" role="img" aria-labelledby="est-i-t est-i-d">
      <title id="est-i-t">Cómo leer un intervalo de confianza</title>
      <desc id="est-i-d">Diferencia entre tratamiento nuevo y habitual, con la línea del cero y el margen. Todo a la derecha del cero: superior. Cruza el cero pero no el margen: no inferior. Cruza el margen: sin conclusión. Todo a la izquierda del margen: peor.</desc>
      <path d="M340 40 L340 250" stroke="var(--ink)" stroke-width="2"/><path d="M250 40 L250 250" stroke="${ROJO}" stroke-width="2" stroke-dasharray="6 5"/>
      ${rot(340, 26, 'Igual (0)', 'middle', true)}${rot(236, 26, 'Margen', 'middle', true)}
      ${ic(66, 356, 400, 444, VERDE)}${rot(8, 71, 'Superior', 'start', true)}
      ${ic(118, 272, 322, 372, VERDE)}${rot(8, 123, 'No inferior', 'start', true)}
      ${ic(170, 206, 300, 394, AMBAR)}${rot(8, 175, 'Sin conclusión', 'start', true)}
      ${ic(222, 154, 192, 232, ROJO)}${rot(8, 227, 'Inferior', 'start', true)}
      ${rot(180, 274, 'Peor el nuevo', 'middle')}${rot(420, 274, 'Mejor el nuevo', 'middle')}
      ${pie(312, 'El margen se fija antes de empezar el estudio')}
    </svg>`
  },
  'bosque': {
    titulo: 'Anatomía de una gráfica de bosque',
    fuente: 'Introducción al metaanálisis, 2018 (dibujo propio, datos inventados).',
    html: `<svg viewBox="0 0 480 304" role="img" aria-labelledby="est-b-t est-b-d">
      <title id="est-b-t">Anatomía de una gráfica de bosque</title>
      <desc id="est-b-d">Cuatro estudios con su intervalo y un rombo con el resultado conjunto. La línea vertical en 1 es sin efecto. El rombo no la toca: hay efecto a favor del tratamiento.</desc>
      <path d="M340 34 L340 232" stroke="var(--ink)" stroke-width="2"/>${rot(340, 22, '1 = sin efecto', 'middle', true)}
      ${rot(8, 61, 'Estudio A')}${ic(56, 170, 290, 420, AZUL)}
      ${rot(8, 101, 'Estudio B')}${ic(96, 220, 270, 326, AZUL)}
      ${rot(8, 141, 'Estudio C')}${ic(136, 240, 300, 366, AZUL)}
      ${rot(8, 181, 'Estudio D')}${ic(176, 180, 250, 316, AZUL)}
      ${rot(8, 221, 'Conjunto', 'start', true)}<path d="M242 216 L275 204 L310 216 L275 228 Z" fill="${VERDE}"/>
      ${rot(230, 256, 'Mejor tratar', 'middle')}${rot(410, 256, 'Peor tratar', 'middle')}
      ${pie(292, 'El rombo no toca la línea: hay efecto')}
    </svg>`
  }
};
