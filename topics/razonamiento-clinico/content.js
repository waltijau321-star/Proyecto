// topics/razonamiento-clinico/content.js - cómo se llega a un diagnóstico, por qué falla y qué hacer para que falle menos.
//
// Fuera: sensibilidad, cocientes y NNT van en metodologia-bioestadistica; entrega de turno y nota, en transiciones-documentacion.
//
// Avisos de lectura:
//   - Pausa diagnóstica: [2] dice que reflexionar y las listas no mejoraron el diagnóstico; [11] reúne ensayos donde la reflexión guiada sí
//     ayudó en casos difíciles y no en los fáciles. Se publican los dos lados.
//   - Listas: [12] y [13] dan resultados mixtos. Por eso «reducir errores» no se promete en ninguna ficha.
//   - Decir la incertidumbre: [16] encontró que la frase tajante («no sé qué tiene») cae peor que la que explica qué sigue. [17] pide explicarla igual.
//   - [9] y [10] son encuestas de errores recordados: sirven para saber qué sesgos nombran los médicos, no su frecuencia real.
//   - [25] se leyó en la versión de prepublicación.
//   - El umbral de tratamiento de [21] es un modelo; el balance de beneficio y daño lo pone quien lo usa.
export const meta = {
  id: 'razonamiento-clinico',
  titulo: 'Razonamiento clínico y diagnóstico',
  accent: '#6b3f6e'
};

export const definicionText = `<p style="margin:0 0 14px;">Diagnosticar es <strong>explicar lo que le pasa al paciente, a tiempo, y decírselo</strong>. No es adivinar ni pedir estudios hasta que algo salga.</p>
<p style="margin:0 0 14px;">Se hace en ciclo: juntas datos, los resumes en una frase, propones causas, las pruebas y vuelves a empezar si algo no cuadra.</p>
<p style="margin:0;">La pregunta que más protege: <strong>«¿qué dato no encaja con lo que estoy pensando?»</strong></p>`;
export const definicionCite = [2, 25];

export const bibliografia = [
  'Pelaccia T, Tardif J, Triby E, Charlin B. An analysis of clinical reasoning through a recent and comprehensive approach: the dual-process theory. Med Educ Online. 2011;16:5890. doi:10.3402/meo.v16i0.5890',
  'Corazza GR, Lenti MV, Howdle PD. Diagnostic reasoning in internal medicine: a practical reappraisal. Intern Emerg Med. 2021;16(2):273-279. doi:10.1007/s11739-020-02580-0',
  'Lubarsky S, Dory V, Audétat MC, Custers E, Charlin B. Using script theory to cultivate illness script formation and clinical reasoning in health professions education. Can Med Educ J. 2015;6(2):e61-e70. doi:10.36834/cmej.36631',
  'Levin M, Cennimo D, Chen S, Lamba S. Teaching Clinical Reasoning to Medical Students: A Case-Based Illness Script Worksheet Approach. MedEdPORTAL. 2016;12:10445. doi:10.15766/mep_2374-8265.10445',
  'Clary C, Cohen A, Thammasitboon S. How to … Coach Problem Representation to Strengthen Diagnostic Reasoning in Trainees. Clin Teach. 2026;23(3):e70426. doi:10.1111/tct.70426',
  'Croskerry P, Singhal G, Mamede S. Cognitive debiasing 1: origins of bias and theory of debiasing. BMJ Qual Saf. 2013;22 Suppl 2:ii58-ii64. doi:10.1136/bmjqs-2012-001712',
  'Croskerry P, Singhal G, Mamede S. Cognitive debiasing 2: impediments to and strategies for change. BMJ Qual Saf. 2013;22 Suppl 2:ii65-ii72. doi:10.1136/bmjqs-2012-001713',
  'Saposnik G, Redelmeier D, Ruff CC, Tobler PN. Cognitive biases associated with medical decisions: a systematic review. BMC Med Inform Decis Mak. 2016;16(1):138. doi:10.1186/s12911-016-0377-1',
  'Kunitomo K, Harada T, Watari T. Cognitive biases encountered by physicians in the emergency room. BMC Emerg Med. 2022;22(1):148. doi:10.1186/s12873-022-00708-3',
  'Watari T, Tokuda Y, Amano Y, Onigata K, Kanda H. Cognitive Bias and Diagnostic Errors among Physicians in Japan: A Self-Reflection Survey. Int J Environ Res Public Health. 2022;19(8):4645. doi:10.3390/ijerph19084645',
  'Mamede S, Schmidt HG. Deliberate reflection and clinical reasoning: Founding ideas and empirical findings. Med Educ. 2023;57(1):76-85. doi:10.1111/medu.14863',
  'Al-Khafaji J, Townsend RF, Townsend W, Chopra V, Gupta A. Checklists to reduce diagnostic error: a systematic review of the literature using a human factors framework. BMJ Open. 2022;12(4):e058219. doi:10.1136/bmjopen-2021-058219',
  'Kämmer JE, Schauber SK, Hautz SC, Stroben F, Hautz WE. Differential diagnosis checklists reduce diagnostic error differentially: A randomised experiment. Med Educ. 2021;55(10):1172-1182. doi:10.1111/medu.14596',
  'Bhise V, Rajan SS, Sittig DF, Morgan RO, Chaudhary P, Singh H. Defining and Measuring Diagnostic Uncertainty in Medicine: A Systematic Review. J Gen Intern Med. 2018;33(1):103-115. doi:10.1007/s11606-017-4164-1',
  'Alam R, Cheraghi-Sohi S, Panagioti M, Esmail A, Campbell S, Panagopoulou E. Managing diagnostic uncertainty in primary care: a systematic critical review. BMC Fam Pract. 2017;18(1):79. doi:10.1186/s12875-017-0650-0',
  'Dahm MR, Cattanach W, Williams M, Basseal JM, Gleason K, Crock C. Communication of Diagnostic Uncertainty in Primary Care and Its Impact on Patient Experience: an Integrative Systematic Review. J Gen Intern Med. 2023;38(3):738-754. doi:10.1007/s11606-022-07768-y',
  'Friedemann Smith C, Lunn H, Wong G, Nicholson BD. Optimising GPs\' communication of advice to facilitate patients\' self-care and prompt follow-up when the diagnosis is uncertain: a realist review of \'safety-netting\' in primary care. BMJ Qual Saf. 2022;31(7):541-554. doi:10.1136/bmjqs-2021-014529',
  'Jain V, Rao S, Jinadani M. Effectiveness of SNAPPS for improving clinical reasoning in postgraduates: randomized controlled trial. BMC Med Educ. 2019;19(1):224. doi:10.1186/s12909-019-1670-3',
  'Fernandez Branson C, Williams M, Chan TM, Graber ML, Lane KP, Grieser S, et al. Improving diagnostic performance through feedback: the Diagnosis Learning Cycle. BMJ Qual Saf. 2021;30(12):1002-1009. doi:10.1136/bmjqs-2020-012456',
  'Barnett ML, Boddupalli D, Nundy S, Bates DW. Comparative Accuracy of Diagnosis by Collective Intelligence of Multiple Physicians vs Individual Physicians. JAMA Netw Open. 2019;2(3):e190096. doi:10.1001/jamanetworkopen.2019.0096',
  'Djulbegovic B, Elqayam S, Reljic T, Hozo I, Miladinovic B, Tsalatsanis A, et al. How do physicians decide to treat: an empirical evaluation of the threshold model. BMC Med Inform Decis Mak. 2014;14:47. doi:10.1186/1472-6947-14-47',
  'Yeshoua B, Bowman C, Dullea J, Ditkowsky J, Shyu M, Lam H, et al. Interventions to reduce repetitive ordering of low-value inpatient laboratory tests: a systematic review. BMJ Open Qual. 2023;12(1):e002128. doi:10.1136/bmjoq-2022-002128',
  'Harada Y, Kawamura R, Yokose M, Singh H, Shimizu T. Atypical Presentations at Risk for Diagnostic Errors in Internal Medicine: A Scoping Review. J Gen Intern Med. 2026;41(7):1937-1956. doi:10.1007/s11606-025-09901-z',
  'Singh H, Schiff GD, Graber ML, Onakpoya I, Thompson MJ. The global burden of diagnostic errors in primary care. BMJ Qual Saf. 2017;26(6):484-494. doi:10.1136/bmjqs-2016-005401',
  'National Academies of Sciences, Engineering, and Medicine. Improving Diagnosis in Health Care. Washington, DC: The National Academies Press; 2015. doi:10.17226/21794',
  'Mamede S, de Carvalho-Filho MA, de Faria RMD, Franci D, Nunes MDPT, Ribeiro LMC, et al. \'Immunising\' physicians against availability bias in diagnostic reasoning: a randomised controlled experiment. BMJ Qual Saf. 2020;29(7):550-559. doi:10.1136/bmjqs-2019-010079',
  'Li P, Cheng ZY, Liu GL. Availability Bias Causes Misdiagnoses by Physicians: Direct Evidence from a Randomized Controlled Trial. Intern Med. 2020;59(24):3141-3146. doi:10.2169/internalmedicine.4664-20',
  'Armstrong B, Spaniol J, Persaud N. Does exposure to simulated patient cases improve accuracy of clinicians\' predictive value estimates of diagnostic test results? A within-subjects experiment at St Michael\'s Hospital, Toronto, Canada. BMJ Open. 2018;8(2):e019241. doi:10.1136/bmjopen-2017-019241',
  'McDonald KM, Bryce CL, Graber ML. The patient is in: patient involvement strategies for diagnostic error mitigation. BMJ Qual Saf. 2013;22 Suppl 2:ii33-ii39. doi:10.1136/bmjqs-2012-001623',
  'Singh H, Graber ML, Hofer TP. Measures to Improve Diagnostic Safety in Clinical Practice. J Patient Saf. 2019;15(4):311-316. doi:10.1097/PTS.0000000000000338'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puedes ir rápido',
      tituloB: 'Baja la velocidad',
      compensada: 'El cuadro es típico, ya lo has visto muchas veces, todo encaja y equivocarte tendría arreglo.',
      descompensada: 'Hay un dato que no encaja. El tratamiento no funciona. El paciente regresa. Ya te lo entregaron con diagnóstico. Estás cansado o con prisa. O perder el diagnóstico puede matar.'
    },
    laboratorio: [
      { prueba: 'Antes de pedirla', utilidad: 'Di qué esperas y qué harás si sale positiva o negativa. Si harás lo mismo, no la pidas.' },
      { prueba: 'Cuando llega', utilidad: 'Compárala con tu sospecha. Un resultado inesperado puede ser un falso positivo.' },
      { prueba: 'Si contradice al paciente', utilidad: 'Primero ve al paciente. Después confirma nombre, muestra y hora, y repítela.' }
    ],
    no_invasivos: [
      { metodo: 'Dato clave', interpretacion: 'Separa un diagnóstico de otro. Rigidez de nuca en quien tiene cefalea.', cutoff: 'Pesa mucho' },
      { metodo: 'Dato que contradice', interpretacion: 'No encaja con tu hipótesis. Es el más valioso y el que más se ignora.', cutoff: 'Buscarlo' },
      { metodo: 'Dato inespecífico', interpretacion: 'Náusea, cansancio, leucocitos un poco altos. Está en todo.', cutoff: 'Pesa poco' }
    ],
    imagen: [
      { modalidad: 'Al pedirla', hallazgos: 'Escribir la pregunta: «fiebre y dolor lumbar, ¿absceso epidural?», no «dolor lumbar».' },
      { modalidad: 'Hallazgo casual', hallazgos: 'Encontrar algo no significa que explique el cuadro. Muchos sanos tienen hernias de disco.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Hay dos formas de pensar. <strong>Rápida:</strong> reconoces un patrón. <strong>Lenta:</strong> comparas opciones paso a paso. No hay una mejor: se usan juntas, y la lenta revisa a la rápida.',
    escalas: [
      { nombre: 'Resumen del caso en una frase (calculadora disponible)', componentes: 'Quién es · desde cuándo · síndrome · datos que separan', formula: 'Contexto + tiempo + síndrome + datos clave a favor y en contra.', interpretacion: 'Arma la frase para el pase de visita y dice qué le falta.' },
      { nombre: '¿Trato, pido la prueba o espero? (calculadora disponible)', componentes: 'Probabilidad · beneficio · daño · prueba', formula: 'Umbral = daño ÷ (daño + beneficio).', interpretacion: 'Compara tu sospecha con el punto en que conviene tratar.' },
      { nombre: 'Pausa diagnóstica (calculadora disponible)', componentes: 'Siete preguntas', formula: 'Lista de verificación.', interpretacion: 'Señala lo que falta revisar antes de cerrar el diagnóstico.' },
      { nombre: 'Red de seguridad al alta (calculadora disponible)', componentes: 'Siete puntos', formula: 'Lista de verificación.', interpretacion: 'Lo que el paciente debe saber cuando el diagnóstico no es seguro.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Resumir el caso en una frase', color: '#6b3f6e',
      definicion: 'Una frase que diga <strong>quién es, desde cuándo y qué síndrome tiene</strong>. Si no puedes decirla, todavía no entiendes el caso.',
      criterios_dx: 'Tres partes: <strong>contexto</strong> (edad y riesgos), <strong>tiempo</strong> y <strong>síndrome</strong>. Más los datos que separan un diagnóstico de otro, a favor y en contra.',
      complementarios: '<strong>Mal:</strong> «Femenina de 64 años que el jueves comenzó con dolor en la rodilla, tomó paracetamol, acudió...». <strong>Bien:</strong> «Mujer de 64 años, con diuréticos, con monoartritis aguda de rodilla, muy dolorosa y sin fiebre».',
      tx_medico: 'Traducir lo que dice el paciente a pares: <strong>agudo o crónico, uno o varios, constante o intermitente, leve o intenso</strong>.',
      dx_diferencial: 'No es la historia abreviada. Es una conclusión: quien tiene experiencia dice menos palabras y más síndrome.',
      criterios_tips: 'No meter el diagnóstico que supones en la frase: «paciente con gota» cierra la discusión antes de empezar.',
      algoritmo: ['Quién y qué riesgos', 'Desde cuándo', 'Síndrome', 'Dos datos a favor y uno en contra']
    },
    {
      nombre: 'Guiones de enfermedad', color: '#3d5a73',
      definicion: 'Es la «ficha» de cada enfermedad que guardas en la memoria. Diagnosticar rápido es <strong>encontrar la ficha que se parece al paciente</strong>.',
      criterios_dx: 'Cada guion tiene tres partes: <strong>a quién le da</strong>, <strong>qué falla en el cuerpo</strong> y <strong>cómo se ve</strong>.',
      complementarios: '<strong>Ejemplo, endocarditis:</strong> prótesis, catéter o drogas inyectadas; infección de una válvula; fiebre, soplo nuevo y embolias.',
      tx_medico: 'Estudiar comparando. En lugar de leer una enfermedad, hacer una tabla con las tres que más se confunden y subrayar qué las separa.',
      dx_diferencial: 'Con poca experiencia los guiones son listas de síntomas sueltos. Se vuelven útiles al ver pacientes y contrastarlos.',
      criterios_tips: 'No esperar que el paciente tenga todo el guion. El libro describe el caso completo; el paciente trae una parte.',
      algoritmo: ['A quién le da', 'Qué falla', 'Cómo se ve', 'Qué lo separa de lo parecido']
    },
    {
      nombre: 'Pensar rápido y pensar lento', color: '#2f6f73',
      definicion: 'El rápido <strong>reconoce</strong>. El lento <strong>analiza</strong>. Usas los dos en cada paciente.',
      criterios_dx: '<strong>Rápido:</strong> automático, con poco esfuerzo, bueno para lo conocido. <strong>Lento:</strong> consciente, cansado, bueno para lo raro o contradictorio.',
      complementarios: 'Lo que suele funcionar: la primera idea sale rápido y después <strong>se revisa despacio</strong> buscando lo que no encaja.',
      dx_diferencial: 'Pensar lento no garantiza acertar: sin conocimiento, analizar no sirve. Y el rápido no es «corazonada»: es memoria de muchos casos.',
      tx_medico: 'Decidir a propósito cuándo frenar: dato que no cuadra, paciente que regresa, tratamiento que falla o enfermedad que mata.',
      criterios_tips: 'No confiar en el patrón de algo que has visto una sola vez.',
      algoritmo: ['Primera idea', '¿Todo encaja?', '¿Qué pasa si me equivoco?', 'Frenar o seguir']
    },
    {
      nombre: 'Un diferencial que sirva', color: '#8a6a2e', figura: 'diferencial',
      definicion: 'No es una lista larga. Son <strong>de tres a cinco causas ordenadas</strong>, con la razón de cada una.',
      criterios_dx: 'Se hace <strong>pronto</strong>, a partir del síndrome y no de un dato suelto. Muchos errores ocurren porque el diagnóstico correcto <strong>nunca estuvo en la lista</strong>.',
      complementarios: 'Tres cajones: <strong>lo más probable, lo que no se puede escapar</strong> aunque sea menos probable, y <strong>lo que se trata fácil</strong>.',
      tx_medico: 'Si no se te ocurre nada, recorrer por órgano o por mecanismo: vascular, infección, tumor, fármacos, autoinmune, metabólico, trauma.',
      dx_diferencial: 'Una lista de veinte causas sin orden no es un diferencial. No dice qué hacer primero.',
      criterios_tips: 'No olvidar los <strong>fármacos</strong>: explican muchos cuadros y casi nunca están en la lista.',
      algoritmo: ['Síndrome', 'Lo probable', 'Lo peligroso', 'Lo tratable', 'Qué dato los separa']
    },
    {
      nombre: 'Lo que no se puede escapar', color: '#8c2e3a',
      definicion: 'Enfermedades que <strong>matan o dejan daño en horas</strong> y tienen tratamiento. Se buscan aunque no sean lo más probable.',
      criterios_dx: 'En cada paciente preguntar: <strong>¿cuál es la peor causa posible de esto?</strong> En una encuesta de errores en urgencias, de los que habían sido llamados cefalea primaria, 80 % eran en realidad un infarto o una hemorragia cerebral.',
      complementarios: '<strong>Dolor torácico:</strong> infarto, embolia, disección, neumotórax, rotura del esófago. <strong>Cefalea:</strong> hemorragia, meningitis, trombosis venosa, glaucoma. <strong>Dolor lumbar:</strong> cola de caballo, absceso, aneurisma.',
      dx_diferencial: 'Pensarlo no obliga a pedir todo. Muchas veces se descarta con dos preguntas y una exploración bien hechas.',
      tx_medico: 'Escribir en la nota qué causa grave consideraste y <strong>con qué dato la descartaste</strong>.',
      criterios_uci: 'Paciente inestable: se trata y se diagnostica al mismo tiempo. No esperar al estudio perfecto.',
      criterios_tips: 'No escribir «sin datos de alarma» si no los preguntaste.',
      algoritmo: ['¿Está inestable?', '¿Peor causa posible?', 'Preguntas y signos', 'Descartar o pedir', 'Anotar el porqué']
    },
    {
      nombre: 'Tu sospecha antes de la prueba', color: '#3f6b52',
      definicion: 'Antes de pedir, decir un número: <strong>«creo que tiene embolia en 20 %»</strong>. Sin ese número no sabrás interpretar el resultado.',
      criterios_dx: 'Lo que pienses después depende de dos cosas: <strong>qué tan probable era</strong> y <strong>qué tan buena es la prueba</strong>. Los médicos suelen <strong>creerle de más</strong> a un resultado positivo.',
      epidemiologia: 'Prueba que acierta 90 % en enfermos y sanos. Si la sospecha era de 1 %, un positivo la sube solo a 8 %. Si era de 50 %, la sube a 90 %.',
      complementarios: 'De dónde sacar el número: una escala validada, la frecuencia en tu servicio o tu propia experiencia.',
      dx_diferencial: '<strong>Frecuente</strong> no es lo mismo que <strong>probable en este paciente</strong>. El reflujo es frecuente; en un diabético con dolor opresivo, primero el infarto.',
      tx_medico: 'Calcular con la herramienta «Probabilidad después de la prueba», en el tema Metodología y bioestadística clínica.',
      criterios_tips: 'No usar palabras como «probable» o «posible» sin número: cada quien entiende algo distinto.',
      algoritmo: ['Mi número antes', 'La prueba', 'Mi número después', '¿Cambia lo que hago?']
    },
    {
      nombre: 'Elegir la prueba', color: '#4a5a8a',
      definicion: 'Una prueba se pide para <strong>separar dos posibilidades</strong>, no para «ver qué sale».',
      criterios_dx: 'Debe ser <strong>dirigida a una hipótesis</strong>. Pedir a escopetazos da resultados difíciles de interpretar y que contradicen al paciente.',
      epidemiologia: 'De los pasos de un estudio, el que menos falla es el análisis de la muestra. Fallan más <strong>elegir la prueba</strong>, tomarla, leerla y <strong>actuar</strong>.',
      complementarios: '<strong>Laboratorios diarios:</strong> pedirlos de rutina se puede reducir. En una revisión de 41 estudios casi todas las medidas ayudaron, sobre todo cambiar las solicitudes en el sistema electrónico y educar.',
      dx_diferencial: 'Mientras más pruebas pides a un sano, más falsos positivos. Con 20 pruebas independientes, cada una con 5 % de resultados anormales en sanos, 64 % tendrá alguna alterada.',
      tx_medico: 'Al pedir imagen o biopsia, escribir la pregunta y el dato clínico. Si dudas, <strong>hablar con radiología o patología</strong>.',
      criterios_tips: 'No repetir una prueba que no cambió nada ayer.',
      algoritmo: ['¿Qué quiero separar?', '¿Cambia la conducta?', 'Pedir con pregunta', 'Leer', 'Actuar']
    },
    {
      nombre: 'Decidir sin estar seguro', color: '#a0622d', figura: 'umbral',
      definicion: 'Nunca tendrás 100 %. Se trata cuando la probabilidad <strong>pasa de un punto</strong> que depende de cuánto ayuda y cuánto daña el tratamiento.',
      criterios_dx: 'Ese punto, el umbral, <strong>baja</strong> si tratar ayuda mucho y daña poco. <strong>Sube</strong> si el tratamiento es peligroso.',
      complementarios: '<strong>Ejemplo:</strong> si tratar ayuda 4 veces más de lo que daña, conviene desde 20 % de probabilidad. Si daña lo mismo que ayuda, desde 50 %.',
      tx_medico: 'Meningitis probable: antibiótico ya, aunque no haya punción. Quimioterapia: solo con biopsia. Es la misma regla.',
      dx_diferencial: 'La prueba solo sirve si puede <strong>cruzar el umbral</strong>. Si con positivo y con negativo harías lo mismo, sobra.',
      criterios_tips: 'No esperar la confirmación cuando el retraso cuesta más que un tratamiento de más.',
      algoritmo: ['¿Qué tan probable?', '¿Cuánto ayuda?', '¿Cuánto daña?', 'Tratar, probar o esperar']
    },
    {
      nombre: 'Diagnóstico de trabajo', color: '#2f6f73', figura: 'ciclo',
      definicion: 'Es <strong>la mejor explicación hasta hoy</strong>, no la definitiva. Cambia cuando llega un dato nuevo.',
      criterios_dx: 'El proceso es un <strong>ciclo</strong>: juntar datos, unirlos e interpretarlos, y ajustar la lista. Se repite hasta tener suficiente para decidir.',
      complementarios: 'El <strong>tiempo</strong> también es una prueba. A veces lo mejor es esperar y volver a explorar, si el paciente está estable y sabe cuándo avisar.',
      tx_medico: 'Poner fecha: «si en 48 horas no baja la fiebre, este diagnóstico está mal y lo revisamos».',
      dx_diferencial: 'Mejorar con el tratamiento no siempre confirma: quizá se iba a quitar solo, o el fármaco cubre varias causas.',
      criterios_tips: 'No escribir en el expediente «neumonía» si es «probable neumonía». La palabra «probable» se pierde sola en dos turnos.',
      algoritmo: ['Mejor explicación', 'Qué espero que pase', 'Fecha para revisar', 'Confirmar o cambiar']
    },
    {
      nombre: '¿Una enfermedad o varias?', color: '#5a4a7a',
      definicion: 'La regla clásica busca <strong>una sola causa</strong> para todo. En un adulto mayor con cinco enfermedades, lo común es que <strong>haya más de una</strong>.',
      criterios_dx: 'En medicina interna los pacientes suelen tener <strong>varias enfermedades a la vez</strong>. Conviene ver cómo se afectan entre ellas y no revisar un problema aislado.',
      complementarios: '<strong>A favor de una sola:</strong> joven, sano, todo empezó junto. <strong>A favor de varias:</strong> mayor, con enfermedades previas, síntomas con tiempos distintos.',
      tx_medico: 'Disnea en anciano: pensar en insuficiencia cardiaca <strong>y</strong> neumonía <strong>y</strong> anemia. Tratar solo una explica por qué «no mejora».',
      dx_diferencial: 'Una explicación rebuscada que une todo es menos probable que dos enfermedades frecuentes al mismo tiempo.',
      criterios_tips: 'No dejar de buscar al encontrar la primera causa.',
      algoritmo: ['¿Empezó todo junto?', '¿Una lo explica?', '¿Qué dato sobra?', '¿Dos frecuentes?']
    },
    {
      nombre: 'Error diagnóstico', color: '#8c2e3a',
      definicion: '<strong>No dar una explicación correcta y a tiempo</strong> del problema del paciente, o <strong>no decírsela</strong>.',
      epidemiologia: 'En Estados Unidos, cerca de 5 % de los adultos que van a consulta tiene uno cada año. Contribuye a cerca de 10 % de las muertes, según autopsias, y a entre 6 y 17 % de los eventos adversos del hospital.',
      criterios_dx: 'Hay error si existió una <strong>oportunidad perdida</strong>: con los datos de ese momento se pudo hacer algo distinto. Puede ser diagnóstico tardío, equivocado o ausente.',
      complementarios: 'Casi siempre se juntan causas: del sistema (resultado que nadie vio), del razonamiento y del paciente (cuadro raro). En una revisión, los sesgos se asociaron con diagnósticos equivocados en uno a dos tercios de los casos escritos.',
      dx_diferencial: 'Un mal desenlace no siempre es un error. Y un acierto puede haber sido suerte.',
      tx_medico: 'Al reconocerlo: atender al paciente, avisar al responsable, explicarlo con honestidad y reportarlo para aprender.',
      criterios_tips: 'No revisar el caso buscando un culpable. Sabiendo el final, todo parece obvio.',
      algoritmo: ['¿Qué se sabía entonces?', '¿Qué se pudo hacer?', '¿Qué del sistema falló?', 'Decirlo', 'Corregir']
    },
    {
      nombre: 'Cierre prematuro', color: '#a0622d',
      definicion: 'Encontrar una explicación que alcanza y <strong>dejar de buscar</strong>.',
      criterios_dx: 'Se sospecha si aceptaste <strong>la primera respuesta</strong> sin preguntar si hay otra mejor. Es de los sesgos que más nombran los médicos al recordar sus errores.',
      complementarios: '<strong>Ejemplo:</strong> lumbalgia, «es muscular». Nadie preguntó por retención de orina: era cola de caballo.',
      tx_medico: 'Antes de cerrar: <strong>¿qué más podría ser? ¿Qué dato no encaja? ¿Puede haber otra cosa además?</strong>',
      dx_diferencial: 'No es lo mismo que decidir rápido. Decidir rápido con los datos completos está bien.',
      criterios_tips: 'En trauma y en imagen, no parar en la primera fractura: buscar la segunda.',
      algoritmo: ['Tengo una explicación', '¿Explica todo?', '¿Qué más?', 'Entonces sí, cerrar']
    },
    {
      nombre: 'Anclaje y etiquetas heredadas', color: '#6b4a2f',
      definicion: '<strong>Anclarse:</strong> quedarse con la primera impresión aunque los datos digan otra cosa. La versión de guardia: <strong>«me lo entregaron como...»</strong>.',
      criterios_dx: 'Se reconoce porque los datos nuevos que contradicen <strong>se explican o se ignoran</strong>, y solo se buscan los que confirman. En una encuesta fue el sesgo más nombrado: 60 % de los errores recordados.',
      complementarios: '<strong>Ejemplo:</strong> ingresa como «infección urinaria». Tres días con fiebre y urocultivo negativo. Nadie volvió a escuchar el soplo.',
      tx_medico: 'Con cada paciente que recibes, preguntar: <strong>¿con qué datos se hizo este diagnóstico?</strong> Interrogar y explorar de nuevo.',
      dx_diferencial: 'Mantener un diagnóstico firme no es anclarse, si buscaste lo que podría contradecirlo.',
      criterios_tips: 'No copiar el diagnóstico de la nota anterior sin leer en qué se basó.',
      algoritmo: ['¿Quién puso la etiqueta?', '¿Con qué datos?', '¿Qué la contradice?', 'Confirmarla o quitarla']
    },
    {
      nombre: 'Lo reciente y lo típico', color: '#7a4a2f',
      definicion: '<strong>Disponibilidad:</strong> pensar en lo último que viste o en lo que te impactó. <strong>Representatividad:</strong> descartar una enfermedad porque el cuadro no es «de libro».',
      criterios_dx: 'Preguntarse: <strong>¿pienso en esto por los datos o porque ayer vi uno?</strong> y <strong>¿lo descarto por un dato o porque no se parece al libro?</strong>',
      epidemiologia: 'En un ensayo, los médicos que habían comparado entre sí las enfermedades parecidas cayeron la mitad de las veces en el diagnóstico visto poco antes.',
      complementarios: '<strong>Ejemplo:</strong> en temporada de dengue, toda fiebre es dengue, y se escapa la leptospirosis.',
      tx_medico: 'Lo que protege no es saber de sesgos. Es <strong>conocer qué dato separa</strong> las enfermedades que se parecen.',
      criterios_tips: 'No decir «no tiene cara de infarto». Los adultos mayores, las mujeres y los diabéticos pueden no tener dolor.',
      algoritmo: ['¿Por qué pensé en esto?', '¿Qué se le parece?', '¿Qué dato los separa?', 'Buscarlo']
    },
    {
      nombre: 'Exceso de confianza', color: '#6b2f3a',
      definicion: 'Creer que se sabe más de lo que se sabe. El problema no es equivocarse: es <strong>estar seguro y equivocado</strong>.',
      criterios_dx: 'Es más fácil caer si <strong>nunca te enteras de cómo terminaron tus pacientes</strong>. Sin ese dato, la seguridad crece y el acierto no.',
      complementarios: 'Estar bien calibrado es que, cuando dices «80 %», aciertas 8 de cada 10 veces.',
      tx_medico: 'Anotar tu diagnóstico y tu porcentaje al ingreso. Compararlo al alta.',
      dx_diferencial: 'Dudar de todo tampoco ayuda: lleva a pedir más estudios y a enviar más pacientes a otros servicios.',
      criterios_tips: 'No tomar la pregunta de enfermería o de la familia como falta de respeto. A veces es la alarma.',
      algoritmo: ['Diagnóstico y porcentaje', 'Actuar', 'Ver el final', 'Comparar', 'Ajustar']
    },
    {
      nombre: 'Presentación atípica', color: '#5a4a7a',
      definicion: 'La enfermedad es común, pero <strong>el cuadro no es el del libro</strong>. En medicina interna puede ocurrir hasta en 30 % de los pacientes.',
      criterios_dx: 'Lo atípico puede estar en <strong>quién es</strong> (edad, sexo), en <strong>los síntomas</strong>, en <strong>los estudios</strong> o en <strong>la evolución</strong>, incluida la respuesta al tratamiento.',
      complementarios: '<strong>Pensar en ella con:</strong> adulto mayor, inmunosupresión, diabetes, demencia, embarazo, esteroides o betabloqueadores.',
      dx_diferencial: 'La presentación rara de algo frecuente es más común que lo raro.',
      tx_medico: 'En el adulto mayor, <strong>confusión, caída o «ya no se levanta»</strong> equivalen a fiebre o dolor: buscar infección, infarto, fármacos y retención de orina.',
      criterios_tips: 'No descartar sepsis por falta de fiebre, ni abdomen agudo por falta de rigidez.',
      algoritmo: ['¿Paciente de riesgo?', '¿Cambio reciente?', 'Buscar lo frecuente', 'Umbral bajo para estudiar']
    },
    {
      nombre: 'Cuando el juicio es sobre la persona', color: '#8a3d5a',
      definicion: '«Es ansiosa», «es adicto», «siempre viene». La etiqueta sobre la persona <strong>apaga la búsqueda</strong>.',
      criterios_dx: 'Es un riesgo descrito en personas con <strong>enfermedad mental</strong>: sus síntomas físicos se atribuyen a ella. También al revés: hipoxia, delirium o infección cerebral que <strong>parecen psiquiátricos</strong>.',
      complementarios: 'Lo que sientes por el paciente también cambia tu decisión: enojo, prisa, simpatía o miedo.',
      tx_medico: 'Probar esto: <strong>si este mismo cuadro lo tuviera un compañero, ¿qué estudiaría?</strong> Hacer lo mismo.',
      dx_diferencial: 'La ansiedad es un diagnóstico válido, y necesita sus propios datos. No es lo que queda cuando el laboratorio sale normal.',
      criterios_tips: 'No escribir en el expediente juicios como «manipulador» o «quejumbroso»: el siguiente médico los hereda.',
      algoritmo: ['¿Qué siento?', '¿Qué etiqueta trae?', 'Explorar igual', '¿Haría lo mismo con otro?']
    },
    {
      nombre: 'La pausa diagnóstica', color: '#3f6b52', figura: 'pausa',
      definicion: 'Dos minutos para <strong>buscar en contra</strong> de tu propio diagnóstico.',
      criterios_dx: 'Se hace así: qué dato <strong>apoya</strong> mi diagnóstico, cuál lo <strong>contradice</strong>, cuál <strong>debería estar y no está</strong>, y repetirlo con cada alternativa.',
      epidemiologia: 'En ensayos con residentes, reflexionar así mejoró el acierto en los casos <strong>difíciles</strong> y no cambió nada en los fáciles.',
      dx_diferencial: 'No es magia. Pensar más despacio sin un método, o las listas generales, no han mostrado un beneficio claro.',
      tx_medico: 'Usarla en estos momentos: al ingreso, si no mejora en 48 horas, antes de un procedimiento y al alta.',
      criterios_tips: 'No hacer la pausa para confirmar. Si solo encuentras datos a favor, no la hiciste.',
      algoritmo: ['A favor', 'En contra', 'Lo que falta', 'Alternativas', 'Decidir']
    },
    {
      nombre: 'Preguntar a otro', color: '#4a5a8a', figura: 'grupo',
      definicion: 'Dos cabezas aciertan más que una, sobre todo si <strong>piensan por separado</strong> antes de hablar.',
      criterios_dx: 'Con casos escritos, una persona acertó 62.5 %. Al combinar las respuestas de nueve, 85.6 %. Con dos ya mejoró 12 puntos.',
      complementarios: 'El equipo incluye <strong>enfermería, farmacia, radiología, patología, el paciente y su familia</strong>.',
      tx_medico: 'Al pedir opinión, dar los datos <strong>antes</strong> que tu diagnóstico. Si dices «¿verdad que es lupus?», te dirán que sí.',
      dx_diferencial: 'Pedir opinión no es lo mismo que pasar el problema. Tú sigues a cargo hasta acordar otra cosa.',
      criterios_tips: 'No dejar que el de más jerarquía hable primero: los demás se callan.',
      algoritmo: ['Resumen en una frase', 'Mi pregunta', 'Que piense solo', 'Comparar', 'Acordar quién sigue']
    },
    {
      nombre: 'Cansancio, prisa e interrupciones', color: '#6b2f3a',
      definicion: 'A las cuatro de la mañana piensas distinto. <strong>El cansancio te deja en modo rápido</strong> y te quita la revisión.',
      criterios_dx: 'Momentos de riesgo: <strong>falta de sueño, muchas decisiones seguidas, interrupciones y sobrecarga</strong>. En una encuesta de urgencias, 3 de cada 4 errores recordados ocurrieron después de las 5 de la tarde.',
      dx_diferencial: 'Ese dato viene de casos que los médicos recordaron. No mide cuánto sube el riesgo real.',
      tx_medico: 'De noche, <strong>apoyarse en algo escrito</strong>: escala, protocolo, dosis revisada por otro. Decir en voz alta «estoy cansado, revisa esto conmigo».',
      complementarios: 'Si te interrumpen, retomar desde el paso anterior, no desde donde crees que ibas.',
      criterios_tips: 'No tomar a las cinco de la mañana una decisión que puede esperar a las ocho. No retrasar una que no puede.',
      algoritmo: ['¿Cansado o con prisa?', '¿Puede esperar?', 'Apoyo escrito', 'Otra persona revisa']
    },
    {
      nombre: 'Enterarse del final', color: '#2f6f73',
      definicion: 'Se aprende a diagnosticar <strong>comparando lo que pensaste con lo que era</strong>. Casi nadie nos lo dice: hay que ir a buscarlo.',
      criterios_dx: 'Ciclo: <strong>anotar</strong> tu hipótesis y tu seguridad, <strong>guardar</strong> el caso, <strong>ver el desenlace</strong>, comparar y corregir. Es más útil sobre casos concretos que en general.',
      complementarios: 'Vigilar los <strong>resultados que llegan después del alta</strong>: biopsias, cultivos y tomografías con hallazgos. Un resultado sin dueño es un diagnóstico perdido.',
      tx_medico: 'Una libreta sin datos que identifiquen al paciente: diagnóstico al ingreso, porcentaje y diagnóstico final. Diez casos al mes bastan para empezar.',
      criterios_tips: 'No suponer que «si no avisaron, salió bien». Al paciente tampoco: que no confíe en el silencio.',
      dx_diferencial: 'No es buscar errores. Se revisan también los aciertos: ¿fue por el razonamiento o por suerte?',
      algoritmo: ['Anotar', 'Seguir', 'Comparar', 'Una lección', 'Siguiente paciente']
    },
    {
      nombre: 'Decir «todavía no sé»', color: '#a0622d',
      definicion: 'La incertidumbre es <strong>darte cuenta de que no sabes</strong>. Decirla es parte de atender. El paciente nota si la escondes, y se angustia si la dices sin plan.',
      criterios_dx: 'Funciona mejor <strong>qué creo, qué ya descarté y qué sigue</strong> que un «no sé qué tiene» a secas. La frase tajante quita confianza; no explicar los síntomas causa frustración.',
      complementarios: '<strong>Ejemplo:</strong> «Lo más probable es una infección del intestino. Ya descartamos que necesite cirugía hoy. Mañana lo vuelvo a revisar, y si el dolor se va a la derecha, cambiamos el plan».',
      tx_medico: 'Invitar a que pregunte: <strong>¿qué más podría ser?, ¿hay algo que no encaje?</strong> El paciente conoce su historia mejor que nadie.',
      dx_diferencial: 'No es lo mismo dudar del diagnóstico que dudar de la gravedad. Decir las dos cosas por separado.',
      criterios_tips: 'No decir «no tiene nada» porque los estudios salieron normales. Decir «no encontramos algo grave, y su dolor es real».',
      algoritmo: ['Qué creo', 'Qué descarté', 'Qué no sé', 'Qué sigue', 'Preguntas']
    },
    {
      nombre: 'La red de seguridad', color: '#3f6b52',
      definicion: 'Instrucciones claras para que el paciente <strong>vuelva a tiempo si te equivocaste</strong>.',
      criterios_dx: 'Antes de darlo de alta, contestar: <strong>si acierto, ¿qué espero? ¿Cómo sabré que me equivoqué? ¿Qué haré entonces?</strong> Se da siempre que hay duda, aunque el riesgo parezca bajo.',
      complementarios: 'Debe decir <strong>qué signo vigilar, en cuánto tiempo, a dónde ir y qué hacer en casa</strong>. En palabras sencillas y por escrito.',
      tx_medico: 'Pedir que lo repita con sus palabras. Preguntar si puede volver: transporte, dinero, quién lo acompaña. Anotar en el expediente lo que se le dijo.',
      dx_diferencial: '«Si se siente mal, regrese» <strong>no es una red de seguridad</strong>. «Si vomita más de tres veces o el dolor pasa a la derecha, hoy mismo a urgencias» sí lo es.',
      criterios_tips: 'No usarla para dar de alta a quien debe quedarse.',
      algoritmo: ['Signos', 'Tiempo', 'Lugar', 'Por escrito', 'Que lo repita', 'Anotar']
    },
    {
      nombre: 'Presentar pensando en voz alta', color: '#6b3f6e',
      definicion: 'Presentar un caso no es leer la historia. Es <strong>mostrar cómo piensas</strong> para que te corrijan.',
      criterios_dx: 'Método <strong>SNAPPS</strong>: <strong>resumir</strong>, <strong>reducir</strong> a dos o tres causas, <strong>analizarlas</strong> comparando, <strong>preguntar</strong> tu duda, <strong>planear</strong> y <strong>elegir</strong> un tema para estudiar.',
      epidemiologia: 'En un ensayo con residentes, quienes lo usaron justificaron más sus diagnósticos y dijeron más dudas. Tardaron 1.6 minutos más.',
      tx_medico: 'Decir la duda en concreto: «no sé si puncionar antes de la tomografía», no «¿qué hacemos?».',
      dx_diferencial: 'Si te toca enseñar: que se comprometa con un diagnóstico, preguntar en qué se basa, dar una regla y corregir en privado.',
      criterios_tips: 'No esconder el dato que no encaja. Es lo primero que debes decir.',
      algoritmo: ['Resumir', 'Reducir', 'Analizar', 'Preguntar', 'Planear', 'Elegir tema']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Un hábito corto para cada pase de visita.',
    parametros: [
      'Decir el caso en una frase',
      'Decir el diagnóstico con un porcentaje',
      'Nombrar el dato que no encaja',
      'Nombrar la causa grave y cómo se descartó',
      'Revisar resultados pendientes y quién los verá',
      'Fijar qué debe pasar en 24 a 48 horas si se tiene razón'
    ],
    criterios_uci_general: 'Volver a empezar desde el interrogatorio si no mejora en el tiempo esperado, si aparece un síntoma nuevo, si regresa después del alta o si enfermería o la familia insisten en que algo está mal.',
    criterios_tips_general: 'No agregar un segundo antibiótico ni otro estudio antes de volver a preguntarse si el diagnóstico es correcto.',
    criterios_trasplante_general: 'Pedir otra opinión cuando no puedes decir el caso en una frase, cuando dos médicos no coinciden o cuando vas a dar un tratamiento peligroso sin confirmar.',
    prevencion: '<strong>Estudiar comparando:</strong> qué separa lo que se parece. <strong>Seguir a tus pacientes:</strong> saber cómo terminaron. <strong>Que nadie sea dueño de un resultado perdido:</strong> cada pendiente lleva nombre. <strong>Un ambiente donde se pueda decir «creo que nos equivocamos».</strong>'
  }
};

export const compCites = {
  'Resumir el caso en una frase': { definicion: [5], criterios_dx: [2, 5], tx_medico: [2, 4], dx_diferencial: [5] },
  'Guiones de enfermedad': { definicion: [3], criterios_dx: [2, 3], tx_medico: [3, 26], dx_diferencial: [3] },
  'Pensar rápido y pensar lento': { criterios_dx: [1, 2, 6], complementarios: [2], dx_diferencial: [2, 25] },
  'Un diferencial que sirva': { criterios_dx: [2, 13] },
  'Lo que no se puede escapar': { criterios_dx: [9] },
  'Tu sospecha antes de la prueba': { criterios_dx: [2, 28] },
  'Elegir la prueba': { criterios_dx: [2], epidemiologia: [25], complementarios: [22], tx_medico: [25] },
  'Decidir sin estar seguro': { definicion: [21], criterios_dx: [21], complementarios: [21] },
  'Diagnóstico de trabajo': { definicion: [25], criterios_dx: [25], complementarios: [25] },
  '¿Una enfermedad o varias?': { criterios_dx: [2] },
  'Error diagnóstico': { definicion: [25], epidemiologia: [24, 25], criterios_dx: [24], complementarios: [8, 23] },
  'Cierre prematuro': { definicion: [2, 25], criterios_dx: [10, 25], complementarios: [6] },
  'Anclaje y etiquetas heredadas': { definicion: [2, 25], criterios_dx: [2, 10] },
  'Lo reciente y lo típico': { definicion: [2, 25], criterios_dx: [2, 25], epidemiologia: [26], complementarios: [27], tx_medico: [26] },
  'Exceso de confianza': { definicion: [25], criterios_dx: [19, 25], complementarios: [19], dx_diferencial: [15, 19] },
  'Presentación atípica': { definicion: [23], criterios_dx: [23] },
  'Cuando el juicio es sobre la persona': { criterios_dx: [25], complementarios: [7] },
  'La pausa diagnóstica': { criterios_dx: [11], epidemiologia: [11], dx_diferencial: [2, 12] },
  'Preguntar a otro': { definicion: [20], criterios_dx: [20], complementarios: [25] },
  'Cansancio, prisa e interrupciones': { definicion: [6], criterios_dx: [6, 9], dx_diferencial: [9] },
  'Enterarse del final': { criterios_dx: [19], complementarios: [30], criterios_tips: [29] },
  'Decir «todavía no sé»': { definicion: [14, 15], criterios_dx: [16, 17], tx_medico: [29] },
  'La red de seguridad': { definicion: [17], criterios_dx: [17], complementarios: [17], tx_medico: [17] },
  'Presentar pensando en voz alta': { criterios_dx: [18], epidemiologia: [18] }
};

export const estigmasTitulo = 'Frases que deben encender la alarma';
export const estigmas = [
  { s: '«Ya venía con ese diagnóstico»', p: 'Etiqueta heredada', desc: 'Preguntar con qué datos se hizo.' },
  { s: '«Es lo mismo de siempre»', p: 'Paciente que regresa', desc: 'Regresar es un dato nuevo: algo no se resolvió.' },
  { s: '«Tiene de todo un poco»', p: 'Falta el síndrome', desc: 'Volver al resumen en una frase.' },
  { s: '«Vamos a pedirle todo»', p: 'Falta la hipótesis', desc: 'Primero la lista, después la prueba.' },
  { s: '«Es ansiedad»', p: '¿Con qué datos?', desc: 'No es un diagnóstico por descarte.' },
  { s: '«Qué raro que no mejora»', p: 'Hora de la pausa', desc: 'Dudar del diagnóstico antes que del tratamiento.' }
];

export const escalaRefs = {
  'Resumen del caso en una frase (calculadora disponible)': [2, 5],
  '¿Trato, pido la prueba o espero? (calculadora disponible)': [21],
  'Pausa diagnóstica (calculadora disponible)': [11, 29],
  'Red de seguridad al alta (calculadora disponible)': [17]
};
export const escalaCalc = {
  'Resumen del caso en una frase (calculadora disponible)': 'razResumen',
  '¿Trato, pido la prueba o espero? (calculadora disponible)': 'razUmbral',
  'Pausa diagnóstica (calculadora disponible)': 'razPausa',
  'Red de seguridad al alta (calculadora disponible)': 'razRed'
};
export const compGroups = [
  { title: 'Armar el problema', items: ['Resumir el caso en una frase', 'Guiones de enfermedad', 'Pensar rápido y pensar lento', 'Un diferencial que sirva', 'Lo que no se puede escapar'] },
  { title: 'Probar la hipótesis', items: ['Tu sospecha antes de la prueba', 'Elegir la prueba', 'Decidir sin estar seguro', 'Diagnóstico de trabajo', '¿Una enfermedad o varias?'] },
  { title: 'Por qué nos equivocamos', items: ['Error diagnóstico', 'Cierre prematuro', 'Anclaje y etiquetas heredadas', 'Lo reciente y lo típico', 'Exceso de confianza', 'Presentación atípica', 'Cuando el juicio es sobre la persona'] },
  { title: 'Cómo equivocarse menos', items: ['La pausa diagnóstica', 'Preguntar a otro', 'Cansancio, prisa e interrupciones', 'Enterarse del final'] },
  { title: 'Hablar del diagnóstico', items: ['Decir «todavía no sé»', 'La red de seguridad', 'Presentar pensando en voz alta'] }
];

export const complicacionesIntro = 'Veinticuatro fichas en cinco grupos. Si solo hay tiempo para tres: resumir el caso en una frase, la pausa diagnóstica y la red de seguridad.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Cuándo sospecharlo',
  clinica: 'Cómo se ve',
  criterios_dx: 'Lo esencial',
  laboratorio: 'Datos',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'En la práctica',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Si está grave',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Cuándo pedir ayuda',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'En cada pase de visita',
  prevencion: 'Prevenir errores'
};
export const diagnosticoIntro = 'Cuándo confiar en el reconocimiento rápido, cuándo frenar y cuánto pesa cada dato.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la guardia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Dónde estás atorado?', color: '#6b3f6e', target: 'definicion' },
  branches: [
    { title: 'No sé qué tiene', sub: 'Volver al síndrome', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Una frase', sub: 'Quién, cuándo, qué', color: '#6b3f6e', target: 'clasificacion' },
      { title: 'Tres cajones', sub: 'Probable, grave, tratable', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Tengo una sospecha', sub: '¿Trato o pruebo?', color: '#a0622d', target: 'complicaciones', leaves: [
      { title: '¿Cuánto creo?', sub: 'Un porcentaje', color: '#3f6b52', target: 'complicaciones' },
      { title: '¿Cambia algo?', sub: 'Umbral', color: '#a0622d', target: 'clasificacion' }
    ] },
    { title: 'No mejora', sub: 'Dudar del diagnóstico', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Pausa', sub: 'Buscar en contra', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Otra opinión', sub: 'Que piense solo', color: '#4a5a8a', target: 'complicaciones' }
    ] },
    { title: 'Se va a casa', sub: 'Y no estoy seguro', color: '#2f6f73', target: 'complicaciones', leaves: [
      { title: 'Red de seguridad', sub: 'Signo, tiempo, lugar', color: '#2f6f73', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 6], laboratorio: [2, 25], no_invasivos: [5, 11], imagen: [25] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [11, 25, 30];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORA = '#6b3f6e';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const caja = (x, y, w, h, c, t, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.8"/>${rot(x + w / 2, y + (s ? h / 2 - 4 : h / 2 + 5), t, 'middle', true)}${s ? rot(x + w / 2, y + h / 2 + 17, s, 'middle') : ''}`;
const fl = (d, p) => `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/><path d="${p}" fill="var(--ink)"/>`;
const paso = (y, n, c, t, s) => `<circle cx="28" cy="${y}" r="17" fill="${c}"/><text x="28" y="${y + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>${rot(58, y - 3, t, 'start', true)}${rot(58, y + 17, s)}`;

export const figuras = {
  'ciclo': {
    titulo: 'El diagnóstico es un ciclo',
    fuente: 'Academias Nacionales de Estados Unidos, 2015 (dibujo propio).',
    html: `<svg viewBox="0 0 480 306" role="img" aria-labelledby="raz-c-t raz-c-d">
      <title id="raz-c-t">El diagnóstico es un ciclo</title>
      <desc id="raz-c-d">Juntar datos, resumir en una frase, proponer causas y probarlas. Si algo no encaja, se vuelve a juntar datos. Si alcanza, se decide y se le explica al paciente.</desc>
      ${caja(10, 20, 190, 58, AZUL, 'Juntar datos', 'Hablar y explorar')}
      ${caja(280, 20, 190, 58, MORA, 'Una frase', 'Quién, cuándo, qué')}
      ${caja(280, 134, 190, 58, AMBAR, 'Proponer causas', 'De tres a cinco')}
      ${caja(10, 134, 190, 58, VERDE, 'Probar', '¿Qué no encaja?')}
      ${fl('M204 49 L268 49', 'M276 49 L264 42 L264 56 Z')}
      ${fl('M375 82 L375 122', 'M375 130 L368 118 L382 118 Z')}
      ${fl('M276 163 L212 163', 'M204 163 L216 156 L216 170 Z')}
      ${fl('M70 130 L70 90', 'M70 82 L63 94 L77 94 Z')}
      ${rot(82, 111, 'No cuadra: otra vuelta')}
      ${fl('M105 196 L105 226', 'M105 234 L98 222 L112 222 Z')}
      ${caja(10, 238, 460, 50, ROJO, 'Alcanza para decidir: actuar y explicarlo')}
    </svg>`
  },
  'diferencial': {
    titulo: 'Los tres cajones del diferencial',
    fuente: 'Dibujo propio. Ejemplo con dolor torácico.',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="raz-d-t raz-d-d">
      <title id="raz-d-t">Los tres cajones del diferencial</title>
      <desc id="raz-d-d">Lo más probable: dolor de la pared del tórax o reflujo. Lo que no se puede escapar: infarto, embolia o disección. Lo que se trata fácil: herpes zóster o crisis de pánico.</desc>
      ${caja(10, 12, 460, 62, AZUL, 'Lo más probable', 'Pared del tórax, reflujo')}
      ${caja(10, 86, 460, 62, ROJO, 'Lo que no se puede escapar', 'Infarto, embolia, disección')}
      ${caja(10, 160, 460, 62, VERDE, 'Lo que se trata fácil', 'Herpes zóster, pánico')}
      ${pie(254, 'El cajón rojo se descarta primero')}
    </svg>`
  },
  'umbral': {
    titulo: '¿Desde qué probabilidad trato?',
    fuente: 'Modelo del umbral, 2014 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="raz-u-t raz-u-d">
      <title id="raz-u-t">¿Desde qué probabilidad trato?</title>
      <desc id="raz-u-d">Dos barras de 0 a 100 por ciento. Si el tratamiento ayuda cuatro veces más de lo que daña, se trata desde 20 por ciento. Si daña cuatro veces más de lo que ayuda, se trata desde 80 por ciento.</desc>
      ${rot(10, 26, 'Ayuda mucho y daña poco', 'start', true)}
      <rect x="10" y="38" width="92" height="40" fill="${AMBAR}" fill-opacity=".25" stroke="${AMBAR}"/><rect x="102" y="38" width="368" height="40" fill="${VERDE}" fill-opacity=".35" stroke="${VERDE}"/>
      ${rot(56, 63, 'Esperar', 'middle')}${rot(286, 63, 'Tratar', 'middle', true)}${rot(102, 98, '20 %', 'middle', true)}
      ${rot(10, 142, 'Ayuda poco y daña mucho', 'start', true)}
      <rect x="10" y="154" width="368" height="40" fill="${AMBAR}" fill-opacity=".25" stroke="${AMBAR}"/><rect x="378" y="154" width="92" height="40" fill="${VERDE}" fill-opacity=".35" stroke="${VERDE}"/>
      ${rot(194, 179, 'Buscar más certeza', 'middle')}${rot(424, 179, 'Tratar', 'middle', true)}${rot(378, 214, '80 %', 'middle', true)}
      ${rot(10, 236, '0 %')}${rot(470, 236, '100 %', 'end')}
      ${rot(240, 236, 'Probabilidad', 'middle')}
      ${pie(276, 'Umbral = daño ÷ (daño + beneficio)')}
    </svg>`
  },
  'pausa': {
    titulo: 'La pausa diagnóstica',
    fuente: 'Reflexión deliberada, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="raz-p-t raz-p-d">
      <title id="raz-p-t">La pausa diagnóstica</title>
      <desc id="raz-p-d">Cuatro pasos: qué apoya mi diagnóstico, qué lo contradice, qué debería estar y no está, y repetir con cada alternativa.</desc>
      ${paso(30, 1, VERDE, 'A favor', '¿Qué dato lo apoya?')}
      ${paso(94, 2, ROJO, 'En contra', '¿Qué dato no encaja?')}
      ${paso(158, 3, AMBAR, 'Lo que falta', '¿Qué debería estar y no está?')}
      ${paso(222, 4, AZUL, 'Otra opción', 'Repetir con cada alternativa')}
      ${pie(280, 'Úsala en los casos difíciles')}
    </svg>`
  },
  'grupo': {
    titulo: 'Más cabezas, más aciertos',
    fuente: 'Barnett y colaboradores, 2019. Casos escritos (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="raz-g-t raz-g-d">
      <title id="raz-g-t">Más cabezas, más aciertos</title>
      <desc id="raz-g-d">Acierto en casos escritos: una persona 62.5 por ciento, dos personas 75 por ciento, cinco personas 80 por ciento, nueve personas 86 por ciento.</desc>
      <path d="M30 200 L460 200" stroke="var(--ink)" stroke-width="2"/>
      ${[[50, 62.5, '63 %', '1'], [160, 75, '75 %', '2'], [270, 80.3, '80 %', '5'], [380, 85.6, '86 %', '9']].map(([x, v, t, n]) => `<rect x="${x}" y="${200 - v * 1.8}" width="60" height="${v * 1.8}" fill="${AZUL}" fill-opacity=".75"/>${rot(x + 30, 200 - v * 1.8 - 8, t, 'middle', true)}${rot(x + 30, 220, n, 'middle')}`).join('')}
      ${pie(248, 'Personas que contestaron por separado')}
    </svg>`
  }
};
