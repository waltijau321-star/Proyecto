// topics/malas-noticias/content.js - Cómo prepararse, dar la noticia, responder a la emoción y hablar del pronóstico.
// La autonomía y el secreto profesional están en `consentimiento-confidencialidad`; la reunión para limitar tratamientos, en
// `futilidad-limitacion-esfuerzo`. El duelo es entrada propia del temario.
// Fuentes (los números son los de bibliografia[]):
//   [1] Ley General de Salud, arts. 51 Bis 1 y 166 Bis 3, copia en línea actualizada al 22 de diciembre de 2026.
//   Texto o pasajes: [2] SPIKES (PDF de Bibliografia/), [3] SPIKES a 25 años, [4] pacientes, [5] incertidumbre, [6] tres escenarios,
//   [9] pronóstico, [10] teléfono, [12] y [13] aviso de muerte, [14] ocultamiento y error, [15] pacto de silencio, [16] error,
//   [17] intérpretes, [18] portal.
//   Resumen: [7] exactitud de la estimación, [8] melanoma e inmunoterapia, [11] teléfono frente a presencial.
// Avisos sobre las fuentes:
//   - SPIKES es consejo de expertos. En la encuesta de [2] pareció útil a los oncólogos; eso no prueba mejores resultados en los enfermos.
//   - Los múltiplos de los tres escenarios valen para cáncer avanzado. En melanoma con inmunoterapia fallaron [8].
//   - Las frases en español son propuesta del autor, con la estructura de [2], [5] y [12]. No son citas.
//   - Ninguna fuente mexicana regula cómo revelar un error. La ficha enseña lo que sostienen [14] y [16] y remite al hospital.

export const meta = {
  id: 'malas-noticias',
  titulo: 'Comunicación de malas noticias',
  accent: '#5a4a7d'
};

export const definicionText = `<p style="margin:0 0 14px;">Una <strong>mala noticia</strong> cambia para mal lo que una persona esperaba de su futuro. Puede ser un cáncer, pero también una diálisis, una amputación o una recaída.</p>
<p style="margin:0 0 14px;">Darla es un <strong>procedimiento</strong>: se prepara, tiene pasos y se aprende con práctica. Se pregunta antes de hablar, se dice claro y se acompaña lo que sigue.</p>
<p style="margin:0;">La noticia no la puedes cambiar. La forma en que la recibe, sí.</p>`;
export const definicionCite = [2, 4];

export const bibliografia = [
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, artículos 51 Bis 1 y 166 Bis 3. Texto actualizado al 22 de diciembre de 2026. México.',
  'Baile WF, Buckman R, Lenzi R, Glober G, Beale EA, Kudelka AP. SPIKES-A six-step protocol for delivering bad news: application to the patient with cancer. Oncologist. 2000;5(4):302-311. doi:10.1634/theoncologist.5-4-302',
  'McCollom J, Tsang M. Reflecting on 25 years of SPIKES: bad news communication in our modern era. Oncologist. 2026;31(4):oyag064. doi:10.1093/oncolo/oyag064',
  'Krieger T, Salm S, Dresen A, Cecon N. Cancer patients\' experiences and preferences when receiving bad news: a qualitative study. J Cancer Res Clin Oncol. 2023;149(7):3859-3870. doi:10.1007/s00432-022-04311-8',
  'Etkind SN, Weetman K, Hyams K, Acharya T, Shokraneh F, MacArtney JI. Improving communication of prognostic uncertainty in advanced illness: a realist review. BMJ Open. 2026;16(7):e115385. doi:10.1136/bmjopen-2025-115385',
  'Nahm SH, Stockler MR, Martin AJ, Grimison P, Fox P, Zielinski R, et al. Using three scenarios to explain life expectancy in advanced cancer: attitudes of patients, family members, and other healthcare professionals. Support Care Cancer. 2022;30(9):7763-7772. doi:10.1007/s00520-022-07167-3',
  'Nahm SH, Martin AJ, Clayton JM, Grimison P, Moth EB, Pavlakis N, et al. Accuracy of oncologists\' estimates of expected survival time in advanced cancer. JNCI Cancer Spectr. 2023;7(6):pkad094. doi:10.1093/jncics/pkad094',
  'Smith-Uffen M, Park J, Parsonson A, Kiely BE, Vasista A. Estimating scenarios for survival time in patients with advanced melanoma receiving immunotherapy and targeted therapy. Oncologist. 2024;29(11):922-930. doi:10.1093/oncolo/oyae089',
  'van der Velden NCA, Meijers MC, Han PKJ, van Laarhoven HWM, Smets EMA, Henselmans I. The Effect of Prognostic Communication on Patient Outcomes in Palliative Cancer Care: a Systematic Review. Curr Treat Options Oncol. 2020;21(5):40. doi:10.1007/s11864-020-00742-y',
  'Belli LF. Recomendaciones para la comunicación de malas noticias por teléfono durante la pandemia por SARS-CoV-2. Rev Panam Salud Publica. 2020;44:e69. doi:10.26633/RPSP.2020.69',
  'Mueller J, Beck K, Loretz N, Becker C, Gross S, Blatter R, et al. The Disclosure of Bad News Over the Phone vs. in Person and its Association with Psychological Distress: a Systematic Review and Meta-Analysis. J Gen Intern Med. 2023;38(16):3589-3603. doi:10.1007/s11606-023-08323-z',
  'Lei C, Moadel T, Bentley S, Vempati A, Fernandez D, Ortiz D, et al. Difficult Conversation Case: Death Notification. J Educ Teach Emerg Med. 2025;10(5):CE14-CE29. doi:10.21980/J8.52354',
  'Testoni I, Iacona E, Palazzo L, Barzizza B, Baldrati B, Mazzon D, et al. Death Notification in Italian Critical Care Unites and Emergency Services. A Qualitative Study with Physicians, Nurses and Relatives. Int J Environ Res Public Health. 2021;18(24):13338. doi:10.3390/ijerph182413338',
  'Lawongsa K. Avoiding Deception and Nondisclosure in Clinical Practice: A Narrative Review of Ethical Principles, Legal Perspectives, and Communication Strategies. Cureus. 2025;17(9):e92424. doi:10.7759/cureus.92424',
  'Sutar R, Chaudhary P. Prognostic disclosure in cancer care: a systematic literature review. Palliat Care Soc Pract. 2022;16:26323524221101077. doi:10.1177/26323524221101077',
  'Grossniklaus E, D\'Addario A, King A, Gallagher TH, Mazor K, White AA. Error disclosure: what residents say and what patients find effective. Front Health Serv. 2025;5:1577092. doi:10.3389/frhs.2025.1577092',
  'Ibikunle O, Kahn-Boesel O, Yu S, Wang S, Tolchin D, Fraiman YS, et al. Best Practices for Partnering With Interpreters in Clinical Encounters: A Multimodal Approach for Teaching Medical Students. Cureus. 2025;17(5):e84948. doi:10.7759/cureus.84948',
  'Steitz BD, Sulieman L, Wright A, Rosenbloom ST. Association of Immediate Release of Test Results to Patients With Implications for Clinical Workflow. JAMA Netw Open. 2021;4(10):e2129553. doi:10.1001/jamanetworkopen.2021.29553'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Está listo para escuchar',
      tituloB: 'Todavía no',
      compensada: 'Pregunta, te mira y puede repetir lo que dijiste. Se sigue con el plan, en partes pequeñas.',
      descompensada: 'Llora, calla, se enoja o ya no contesta. Primero se atiende la emoción. Los datos esperan.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Qué le han dicho hasta ahora?', interpretacion: 'Muestra qué sabe, qué entendió mal y qué teme.', cutoff: 'Antes de decir el resultado' },
      { metodo: '¿Cómo prefiere que le informe?', interpretacion: 'Unos quieren cada detalle; otros, lo esencial o que hable un familiar.', cutoff: 'Lo decide la persona' },
      { metodo: '¿Qué es lo que más le preocupa?', interpretacion: 'Casi nunca es lo que uno supone: los hijos, el trabajo, el dolor o ser una carga.', cutoff: 'Después de la emoción' },
      { metodo: '¿Qué va a contar en su casa?', interpretacion: 'Comprueba si entendió, sin que parezca examen.', cutoff: 'Antes de despedirse' },
      { metodo: '¿Qué digo si...? (calculadora disponible)', interpretacion: 'Frases para el llanto, el enojo, el silencio y las preguntas difíciles.', cutoff: 'Una idea, no un libreto' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'El protocolo <strong>SPIKES</strong> ordena la conversación en seis pasos: preparar, preguntar qué sabe, preguntar cuánto quiere saber, informar, responder a la emoción y acordar el plan.',
    escalas: [
      { nombre: 'Antes de entrar (calculadora disponible)', componentes: 'Datos · lugar · compañía · tiempo · primera frase', formula: 'Sin puntaje: es una lista.', interpretacion: 'Dice qué falta antes de sentarte a hablar.' },
      { nombre: 'Pronóstico en tres escenarios (calculadora disponible)', componentes: 'Mediana de supervivencia estimada, en meses', formula: 'Corto: hasta ¼. Más probable: de ½ a 2 veces. Largo: 3 veces o más.', interpretacion: 'Convierte un número en rangos que se pueden explicar.' },
      { nombre: '¿Qué digo si...? (calculadora disponible)', componentes: 'La reacción o la pregunta', formula: 'Sin puntaje.', interpretacion: 'Propone una frase, qué hacer y qué evitar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Prepararse antes de entrar', color: '#3d6470',
      figura: 'pasos',
      definicion: 'Unos minutos de preparación evitan la mayoría de los tropiezos.',
      criterios_dx: 'Listo para entrar: resultado confirmado, lugar privado, teléfono en silencio, silla para ti y primera frase pensada.',
      dx_diferencial: 'Sin cuarto privado también se puede: cierra la cortina, siéntate y habla bajo.',
      tx_medico: 'Preguntar a la persona quién quiere que la acompañe. Tener pañuelos. Avisar cuánto tiempo tienes.',
      criterios_tips: 'No hablar de pie, en el pasillo ni con la mano en la puerta.',
      pronostico: 'Lo ideal es avisar desde que pides el estudio: «Si sale algo serio, ¿cómo quiere que se lo diga y con quién?».'
    },
    {
      nombre: 'Qué sabe y cuánto quiere saber', color: '#3d6470',
      definicion: 'Primero se pregunta y después se habla. Así ajustas la noticia a lo que ya entendió.',
      clinica: '«¿Qué le han dicho de su enfermedad?» «¿Para qué cree que hicimos la tomografía?» «¿Le explico todo o solo lo principal?»',
      criterios_dx: 'Tienes lo que necesitas si puedes contestar: qué sabe, qué espera y cuánto quiere oír hoy.',
      dx_diferencial: 'No supongas por la edad, la escolaridad o la cultura. Los familiares y los médicos se equivocan al adivinar.',
      tx_medico: 'Corregir con suavidad lo que entendió mal. Empezar desde sus palabras.'
    },
    {
      nombre: 'Decir la noticia', color: '#3d6470',
      definicion: 'Un aviso, una frase clara y silencio. Todo lo demás viene después.',
      clinica: '«Me temo que no son buenas noticias.» <em>Pausa.</em> «El estudio muestra que es cáncer.» <em>Silencio.</em>',
      criterios_dx: 'La dijiste bien si cabe en una frase corta y la persona puede repetirla.',
      dx_diferencial: '«Lesión», «proceso» o «bolita» no son cáncer para quien escucha. Suavizar no es esconder.',
      tx_medico: 'Usar sus palabras, dar partes pequeñas y comprobar que entendió antes de seguir.',
      criterios_tips: 'No soltar todo de golpe ni usar siglas. No llenar el silencio con datos.',
      algoritmo: ['Aviso', 'Una frase clara', 'Silencio', 'Emoción', 'Dudas', 'Plan']
    },
    {
      nombre: 'Cuando llora', color: '#6b4a7a',
      figura: 'emocion',
      definicion: 'Llorar es una respuesta normal. No es señal de que lo hiciste mal.',
      clinica: '«Veo que esto le duele mucho.» «Tómese su tiempo, aquí estoy.» «Yo también quisiera darle otra noticia.»',
      criterios_dx: 'Observa la emoción, ponle nombre para ti, busca su causa y dile que la entiendes.',
      tx_medico: 'Acercarte, ofrecer un pañuelo y callar. Repetir una frase de apoyo hasta que se calme.',
      criterios_tips: 'No decir «no llore» ni «échele ganas». No explicar el tratamiento mientras llora.',
      pronostico: 'Mientras la emoción está alta es difícil hablar de otra cosa. Esperar no es perder tiempo.'
    },
    {
      nombre: 'Cuando se enoja', color: '#6b4a7a',
      definicion: 'Detrás del enojo suele haber miedo, tristeza o una queja real.',
      clinica: '«Entiendo que esté enojado. Esperó mucho por esta respuesta.» «Cuénteme qué pasó.»',
      criterios_dx: 'Averigua a qué se dirige: a la enfermedad, a la espera o a algo que el equipo hizo mal.',
      tx_medico: 'Sentarte, bajar la voz y escuchar completo. Reconocer lo que sí falló.',
      criterios_uci: 'Si hay amenaza o riesgo de agresión, sal y pide ayuda. La plática puede continuar después.',
      criterios_tips: 'No defenderte, no discutir ni decir «cálmese».'
    },
    {
      nombre: 'Cuando calla o no lo cree', color: '#6b4a7a',
      definicion: 'El silencio y el «debe haber un error» son formas de protegerse. Suelen pasar con el tiempo.',
      clinica: '«¿Qué está pensando?» «Es difícil de creer, ¿verdad?»',
      criterios_dx: 'Distingue si está asimilando la noticia, si no entendió o si no quiere hablar hoy.',
      dx_diferencial: 'Mirada perdida o respuestas confusas: descarta delirium, sordera o que no hable bien español.',
      tx_medico: 'Esperar unos segundos más de lo cómodo. Después, una pregunta abierta. Ofrecer otra cita pronto.',
      criterios_tips: 'No insistir con más pruebas para que «acepte». Tampoco darle la razón si no la tiene.'
    },
    {
      nombre: 'Acordar el plan y despedirse', color: '#3d6470',
      definicion: 'Nadie debería salir sin saber qué sigue. Un plan claro disminuye la angustia.',
      clinica: '«¿Podemos hablar de lo que sigue o prefiere dejarlo para mañana?»',
      criterios_dx: 'Cierre completo: próximo paso, fecha, teléfono, quién lo acompaña a casa y qué entendió.',
      tx_medico: 'Resumir en dos o tres frases y entregarlo por escrito. Ofrecer psicología. Citar pronto, con alguien de confianza.',
      criterios_uci: 'Pregunta directamente por ideas suicidas si está desesperado o dice que no quiere seguir.',
      criterios_tips: 'No dejar que se vaya manejando solo si está muy afectado.'
    },
    {
      nombre: '¿Cuánto tiempo me queda?', color: '#8a6a2e',
      definicion: 'Antes de contestar, averigua qué quiere saber. Puede preguntar por tiempo, por dolor o por llegar a una fecha.',
      clinica: '«Se lo voy a contestar. ¿Qué es lo que más le preocupa del tiempo?»',
      criterios_dx: 'Responde con rangos: días, semanas, meses o años. Explica por qué no hay un número exacto.',
      dx_diferencial: '«No sé» a secas quita confianza. Mejor: «No puedo darle una fecha, pero creo que hablamos de meses, no de años».',
      tx_medico: 'Decir qué te hace pensarlo: baja de peso, más tiempo en cama, más ingresos. Volver a hablarlo si algo cambia.',
      criterios_tips: 'No dar una fecha. No decir «eso solo Dios lo sabe» para evitar la pregunta.',
      pronostico: 'Si está muy grave y es incierto, puede servir: «Está tan enfermo que podría morir en este ingreso».'
    },
    {
      nombre: 'Pronóstico en tres escenarios', color: '#8a6a2e',
      figura: 'escenarios',
      definicion: 'En cáncer avanzado se explica el caso más corto, el más probable y el más largo, en lugar de un solo número.',
      epidemiologia: 'De 222 personas que recibieron así su pronóstico, 91 % lo encontró útil. En 1211 personas, 56 % vivió dentro del rango más probable.',
      criterios_dx: 'Parte de la mediana. Corto: hasta la cuarta parte. Más probable: de la mitad al doble. Largo: el triple o más.',
      dx_diferencial: 'La mediana no es «lo que le queda»: la mitad de las personas vive más que eso.',
      tx_medico: 'Decirlo por grupos: «De 10 personas como usted, 5 o 6 viven entre 6 meses y 2 años». Preguntar si quiere el número.',
      criterios_tips: 'No usar estos múltiplos fuera del cáncer avanzado. Con inmunoterapia en melanoma, el caso corto fue más breve: un sexto de la mediana.'
    },
    {
      nombre: 'Hablar claro sin quitar la esperanza', color: '#8a6a2e',
      definicion: 'La esperanza no depende solo de curarse. Puede ser no tener dolor, volver a casa o ver a un hijo.',
      epidemiologia: 'En una revisión de 18 estudios, hablar del pronóstico no dañó la relación con el médico, y mostrar apoyo ayudó.',
      criterios_dx: 'Vas bien si la persona conoce la gravedad y también tiene algo realista que esperar.',
      dx_diferencial: 'Dar esperanza falsa termina en desconfianza y en tratamientos que no quería.',
      tx_medico: '«Esperemos lo mejor y preparémonos por si no ocurre.» Decir siempre qué sí se puede hacer y que seguirás ahí.',
      criterios_tips: 'No prometer una cura. Tampoco: «Ya no hay nada que hacer».'
    },
    {
      nombre: '«Doctor, no le diga»', color: '#8c2e3a',
      figura: 'familia',
      definicion: 'La familia pide ocultar el diagnóstico. Casi siempre es por amor y miedo.',
      epidemiologia: 'Los estudios muestran que muchas personas ya sospechan o saben su diagnóstico, aunque nadie se lo haya dicho.',
      clinica: '«¿Qué temen que pase si lo sabe?» «¿Qué creen que ya sospecha?»',
      criterios_dx: 'La información es de la persona. En México tiene derecho a recibirla clara, oportuna y veraz.',
      dx_diferencial: 'Ocultar por petición de la familia no es lo mismo que respetar a quien pidió no saber.',
      tx_medico: 'Escuchar por separado. Acordar: «No voy a imponerle nada. Le preguntaré cuánto quiere saber y no le voy a mentir». Ofrecer estar juntos.',
      criterios_trasplante: 'Trabajo social, psicología o comité de bioética si la familia impide hablar con la persona.',
      criterios_tips: 'No prometer que guardarás el secreto. No iniciar quimioterapia o cirugía sin que sepa para qué es.'
    },
    {
      nombre: 'La persona no quiere saber', color: '#8c2e3a',
      definicion: 'No querer detalles es válido. Se respeta y la puerta queda abierta.',
      clinica: '«Está bien. ¿Con quién quiere que hable?» «Si un día quiere preguntarme, aquí estoy.»',
      criterios_dx: 'Es una decisión propia si lo dice ella, no su familia, y entiende que puede cambiar de opinión.',
      tx_medico: 'Anotar a quién autorizó informar. Volver a preguntar cuando cambie algo importante.',
      dx_diferencial: 'Puede no querer cifras y sí querer saber qué sigue. Pregunta por partes.',
      criterios_uci: 'Si hay que decidir un tratamiento, dile al menos que necesita decidir o elegir quién lo haga.'
    },
    {
      nombre: 'Por teléfono', color: '#4a5a6b',
      figura: 'telefono',
      definicion: 'Se prefiere en persona. Si no se puede, una llamada bien hecha es aceptable.',
      epidemiologia: 'En 9 estudios agrupados no hubo diferencia en ansiedad, depresión ni estrés postraumático frente a decirlo en persona. Son pocos y pequeños.',
      criterios_dx: 'Antes de dar la noticia, confirma: persona correcta, que no va manejando, que puede hablar y si está sola.',
      dx_diferencial: 'La videollamada permite ver la cara, pero falla la conexión: ten otro teléfono listo.',
      tx_medico: 'Identificarte, avisar que son malas noticias, hablar lento, dejar pausas y preguntar qué entendió. Dar un teléfono para llamar de vuelta.',
      criterios_tips: 'No dejar la noticia en buzón, mensaje de texto ni redes. Solo pedir que se comuniquen.'
    },
    {
      nombre: 'Avisar una muerte inesperada', color: '#8c2e3a',
      figura: 'muerte',
      definicion: 'Se dice pronto, sentados y con la palabra «murió».',
      clinica: '«Soy la doctora Ruiz, atendí a su esposo. Tengo una noticia muy triste. Su corazón se detuvo, intentamos reanimarlo y murió.»',
      criterios_dx: 'Antes de hablar: identidad confirmada, familiares clave juntos y alguien de apoyo contigo.',
      dx_diferencial: '«Se nos fue», «ya descansó» o «no lo logramos» confunden. Hay quien pregunta si está mejor.',
      tx_medico: 'Resumir en dos frases lo que pasó, decir «murió» y callar. Después: dudas, pertenencias, trámites y si quieren verlo.',
      criterios_trasplante: 'Trabajo social y apoyo espiritual, si la familia lo desea.',
      criterios_tips: 'No hacer un relato largo antes de decir que murió. No dejarlos solos después.',
      pronostico: 'Antes de que pasen a verlo, explica cómo lo van a encontrar: tubos, golpes o cambios de color.'
    },
    {
      nombre: 'Reconocer un error médico', color: '#8c2e3a',
      definicion: 'Si un error causó daño, se dice pronto, claro y con una disculpa.',
      epidemiologia: 'En una simulación con 102 residentes, casi todos se disculparon, pero solo 57,8 % reconoció abiertamente el retraso.',
      clinica: '«Le dimos una dosis más alta de la indicada. Fue un error nuestro. Lo siento mucho.»',
      criterios_dx: 'Conversación completa: qué pasó, qué significa para su salud, disculpa, qué se hará y cómo se evitará.',
      dx_diferencial: 'Una complicación conocida no siempre es un error. No adelantes culpas si aún no se sabe qué pasó.',
      tx_medico: 'Primero atender el daño. Avisar a tu médico adscrito y seguir la ruta del hospital. Hablar juntos y dar una fecha para lo que falta.',
      criterios_tips: 'No ocultarlo ni alterar el expediente. Evita «se cometió un error» o «lamento que se sienta así».',
      pronostico: 'Lo que mejor calificaron las personas fue que el médico aceptara la responsabilidad.'
    },
    {
      nombre: 'Si habla otra lengua', color: '#4a5a6b',
      definicion: 'Una noticia que no se entiende no se ha dado. En México, las personas indígenas y afromexicanas tienen derecho a recibirla en su lengua.',
      criterios_dx: 'Asentir no prueba que entendió. Pide que te cuente con sus palabras qué va a pasar.',
      dx_diferencial: 'Un hijo que traduce puede suavizar, omitir o sufrir por lo que dice. Que acompañe, no que interprete.',
      tx_medico: 'Reunirte antes con el intérprete y contarle de qué se trata. Mirar y hablar a la persona. Una o dos frases por turno.',
      criterios_trasplante: 'Trabajo social para conseguir intérprete, en persona o por teléfono.',
      criterios_tips: 'No usar a niños como intérpretes.'
    },
    {
      nombre: 'Ya vio el resultado', color: '#4a5a6b',
      definicion: 'Muchos laboratorios y hospitales entregan resultados en línea. La persona puede leer «carcinoma» antes de verte.',
      epidemiologia: 'En un hospital de Estados Unidos, al liberar resultados de inmediato, los vistos primero por el paciente subieron de 10,4 a 40,3 %.',
      criterios_dx: 'Empieza por ahí: «¿Ya vio el resultado? ¿Qué entendió?».',
      tx_medico: 'Avisar al pedir el estudio que podría verlo antes. Preguntar si prefiere esperar a la consulta. Dar una cita cercana.',
      criterios_tips: 'No regañarlo por leerlo o por buscar en internet.'
    },
    {
      nombre: 'Después, cuídate tú', color: '#6b4a7a',
      definicion: 'Dar malas noticias cansa y duele. Sentir tristeza o culpa es esperable.',
      criterios_dx: 'Es normal sentir frustración o responsabilidad. Si evitas a esas familias o ya no duermes, busca apoyo.',
      tx_medico: 'Anotar qué se dijo, quién estuvo y qué sigue. Tomar unos minutos. Comentar con alguien qué salió bien y qué cambiarías.',
      criterios_trasplante: 'Tu adscrito, un compañero o salud mental. Pedir ayuda no te hace peor médico.',
      pronostico: 'Practicar en talleres aumentó la confianza de residentes y profesores.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una mala noticia se da en varias conversaciones. En la primera no cabe todo.',
    parametros: [
      'Qué se le dijo y con qué palabras',
      'Cuánto quiere saber y a quién autoriza informar',
      'Quién estuvo presente',
      'Qué entendió y qué le preocupa',
      'Próximo paso, con fecha y responsable',
      'Estado de ánimo, sueño e ideas de muerte'
    ],
    criterios_uci_general: 'Volver el mismo día si está desesperado, quedó solo o habla de quitarse la vida.',
    criterios_tips_general: 'No escribir solo «enterado». No dar versiones distintas en cada turno.',
    criterios_trasplante_general: 'Psicología si la angustia no cede. Cuidados paliativos desde el diagnóstico de una enfermedad grave. Trabajo social si vive solo.',
    prevencion: '<strong>Al pedir el estudio</strong>, decir qué se busca y preguntar cómo quiere recibir el resultado. <strong>En el pase de visita</strong>, no comentar diagnósticos nuevos frente a la cama.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [2], paso 1: "Arrange for some privacy ... draw the curtains", "Sit down", "Involve significant others", "Mental rehearsal", pager en silencio.
  'Prepararse antes de entrar': { criterios_dx: [2], dx_diferencial: [2], tx_medico: [2], pronostico: [2] },
  // [2], pasos 2 y 3: "before you tell, ask". [5]: "carer and clinician perceptions of patient preference may be inaccurate".
  'Qué sabe y cuánto quiere saber': { definicion: [2], clinica: [2], criterios_dx: [2, 3], dx_diferencial: [5], tx_medico: [2] },
  // [2], paso 4: aviso, palabras no técnicas, partes pequeñas. [5]: evitar jerga y eufemismos. [14]: "euphemisms can obscure meaning".
  'Decir la noticia': { definicion: [2], criterios_dx: [2], dx_diferencial: [5, 14], tx_medico: [2], criterios_tips: [2, 14] },
  // [2], paso 5: cuatro pasos de la respuesta empática; "Until an emotion is cleared, it will be difficult to go on".
  'Cuando llora': { clinica: [2], criterios_dx: [2], tx_medico: [2], pronostico: [2] },
  // [2], paso 5: "disguised as in thinly veiled disappointment or anger"; explorar la causa de la emoción.
  'Cuando se enoja': { criterios_dx: [2], tx_medico: [2] },
  // [2]: reacciones "from silence to disbelief"; pregunta exploratoria antes de la frase empática. [4]: "disbelief and denial".
  'Cuando calla o no lo cree': { definicion: [2, 4], clinica: [2], criterios_dx: [2], tx_medico: [2] },
  // [2], paso 6: "Patients who have a clear plan ... less likely to feel anxious". [4]: apoyo psicooncológico; quien salió solo sin saber cómo llegó a casa.
  'Acordar el plan y despedirse': { definicion: [2], clinica: [2], criterios_dx: [2, 4], tx_medico: [2, 4], criterios_tips: [4] },
  // [5]: "indicative timeframes, eg, days, weeks, months or years"; no declarar "don't know"; "sick enough to die".
  '¿Cuánto tiempo me queda?': { criterios_dx: [5], dx_diferencial: [5], tx_medico: [5], criterios_tips: [5], pronostico: [5] },
  // [6]: 222 personas, 91 %; múltiplos 0,25, 0,5, 2 y 3. [7]: 8 %, 56 % y 11 % de 1211. [8]: 1/6 y 1/3 en inmunoterapia.
  'Pronóstico en tres escenarios': { definicion: [6], epidemiologia: [6, 7], criterios_dx: [6, 7], dx_diferencial: [7], tx_medico: [6, 7], criterios_tips: [8] },
  // [9]: 18 estudios; "no or positive associations between prognostic disclosure and the physician-patient relationship". [5]: falsa esperanza y no abandono.
  'Hablar claro sin quitar la esperanza': { definicion: [5], epidemiologia: [9], criterios_dx: [5], dx_diferencial: [5], tx_medico: [5], criterios_tips: [2] },
  // [15]: pacientes conocen su diagnóstico "despite nondisclosure"; entrevistas separadas. [1], art. 51 Bis 1. [5]: conversaciones separadas y prioridad del paciente.
  '«Doctor, no le diga»': { definicion: [5], epidemiologia: [15], criterios_dx: [1], tx_medico: [5, 15], criterios_tips: [1, 14] },
  // [2], paso 3: "shunning information is a valid psychological coping mechanism"; ofrecer respuestas futuras o hablar con un familiar. [5]: preferencias cambian.
  'La persona no quiere saber': { definicion: [2], clinica: [2], criterios_dx: [2, 5], tx_medico: [5] },
  // [10]: identificarse, no conduciendo, anticipar, no contestador ni texto. [11]: 9 estudios en el metaanálisis.
  'Por teléfono': { definicion: [5, 10], epidemiologia: [11], criterios_dx: [10], tx_medico: [10], criterios_tips: [10] },
  // [12]: GRIEV_ING; "Use the word dead or died"; ver el cuerpo, pertenencias. [13]: espacio privado, evitar teléfono.
  'Avisar una muerte inesperada': { definicion: [12, 13], criterios_dx: [12], dx_diferencial: [12], tx_medico: [12], criterios_trasplante: [12] },
  // [14]: informar, implicaciones, medidas y disculpa. [16]: 57,8 %; aceptar responsabilidad, coeficiente 0,48, el mayor.
  'Reconocer un error médico': { definicion: [14, 16], epidemiologia: [16], criterios_dx: [14], tx_medico: [14], criterios_tips: [14], pronostico: [16] },
  // [1], art. 51 Bis 1, segundo párrafo. [17]: reunión previa, hablar a la persona, 1 a 2 frases, no depender de familiares.
  'Si habla otra lengua': { definicion: [1], criterios_dx: [17], dx_diferencial: [17], tx_medico: [17] },
  // [18]: 10,4 % a 40,3 %. [3]: preguntar cómo quiere recibir los resultados en el portal.
  'Ya vio el resultado': { definicion: [3], epidemiologia: [18], criterios_dx: [3], tx_medico: [3] },
  // [2]: sentimientos negativos esperables. [10]: registrar y reflexionar sobre el diálogo. [3]: práctica con simulación.
  'Después, cuídate tú': { definicion: [2], criterios_dx: [2], tx_medico: [10], pronostico: [2] }
};

export const estigmasTitulo = 'Frases que conviene cambiar';
export const estigmas = [
  { s: '«Le tengo una mala y una buena»', p: 'Resta seriedad', desc: 'Mejor: «Tengo que darle una noticia seria. ¿Nos sentamos?».' },
  { s: '«No se preocupe»', p: 'Corta la conversación', desc: 'Mejor: «¿Qué es lo que más le preocupa?».' },
  { s: '«Sé cómo se siente»', p: 'No lo sabes', desc: 'Mejor: «No puedo imaginar lo difícil que es. Cuénteme».' },
  { s: '«Tiene que ser fuerte»', p: 'Prohíbe la tristeza', desc: 'Mejor: «Puede llorar. Tenemos tiempo».' },
  { s: '«El paciente no respondió al tratamiento»', p: 'Culpa a la persona', desc: 'Mejor: «El tratamiento no funcionó como esperábamos».' },
  { s: '«¿Me entendió?»', p: 'Todos contestan que sí', desc: 'Mejor: «¿Qué le va a contar a su familia hoy?».' }
];

export const escalaRefs = {
  'Antes de entrar (calculadora disponible)': [2],
  'Pronóstico en tres escenarios (calculadora disponible)': [6, 7, 8],
  '¿Qué digo si...? (calculadora disponible)': [2, 5]
};
export const escalaCalc = {
  'Antes de entrar (calculadora disponible)': 'antesDeEntrar',
  'Pronóstico en tres escenarios (calculadora disponible)': 'tresEscenarios',
  '¿Qué digo si...? (calculadora disponible)': 'queDecir'
};

export const compGroups = [
  { title: 'La conversación, paso a paso', items: ['Prepararse antes de entrar', 'Qué sabe y cuánto quiere saber', 'Decir la noticia', 'Acordar el plan y despedirse'] },
  { title: 'Responder a la emoción', items: ['Cuando llora', 'Cuando se enoja', 'Cuando calla o no lo cree'] },
  { title: 'Hablar del pronóstico', items: ['¿Cuánto tiempo me queda?', 'Pronóstico en tres escenarios', 'Hablar claro sin quitar la esperanza'] },
  { title: 'Situaciones difíciles', items: ['«Doctor, no le diga»', 'La persona no quiere saber', 'Avisar una muerte inesperada', 'Reconocer un error médico', 'Por teléfono', 'Si habla otra lengua', 'Ya vio el resultado'] },
  { title: 'Para ti', items: ['Después, cuídate tú'] }
];

export const complicacionesIntro = 'Dieciocho fichas breves, con frases que puedes usar hoy mismo en la guardia.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Cómo decirlo',
  criterios_dx: 'Cómo saber si vas bien',
  laboratorio: 'Mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo actuar de inmediato',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Detalles que ayudan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué anotar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Cuatro preguntas dicen casi todo lo que necesitas. Dos se hacen antes de la noticia y dos, después.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué preguntar' },
  { id: 'clasificacion', label: 'Guías prácticas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Tengo que dar una mala noticia', color: '#5a4a7d', target: 'definicion' },
  branches: [
    { title: 'Antes', sub: 'Preparar y preguntar', color: '#3d6470', target: 'diagnostico', leaves: [
      { title: '¿Qué sabe?', sub: 'Partir de sus palabras', color: '#3d6470', target: 'diagnostico' },
      { title: '¿Cuánto quiere saber?', sub: 'Lo decide ella', color: '#3d6470', target: 'diagnostico' }
    ] },
    { title: 'Durante', sub: 'Decir y callar', color: '#6b4a7a', target: 'complicaciones', leaves: [
      { title: 'Una frase clara', sub: 'Aviso y pausa', color: '#6b4a7a', target: 'complicaciones' },
      { title: 'La emoción primero', sub: 'Los datos esperan', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Después', sub: 'Plan y compañía', color: '#3f6b52', target: 'seguimiento', leaves: [
      { title: 'Qué sigue', sub: 'Fecha y teléfono', color: '#3f6b52', target: 'seguimiento' },
      { title: 'Pronóstico', sub: 'Rangos, no fechas', color: '#8a6a2e', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [2, 3] };
export const clasificacionCite = [2];
export const seguimientoCite = [2, 10];

// Figuras: dibujo propio, 480 de ancho para que en el teléfono el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d6470', GRIS = '#4a5a6b', MORADO = '#6b4a7a';
const caja = (x, y, w, h, t1, t2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const pila = (id, titulo, desc, filas) => `<svg viewBox="0 0 480 ${filas.length * 64 + 4}" role="img" aria-labelledby="${id}-title ${id}-desc">
      <title id="${id}-title">${titulo}</title>
      <desc id="${id}-desc">${desc}</desc>
      ${filas.map(([a, b, c], i) => caja(6, 4 + i * 64, 468, 56, a, b, c)).join('')}
    </svg>`;
const X = m => 24 + m * 9;
const tramo = (y, a, b, t1, t2, color) => `
  <text x="24" y="${y}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="456" y="${y}" text-anchor="end" font-size="13.5" fill="var(--ink-dim)">${t2}</text>
  <rect x="24" y="${y + 9}" width="432" height="16" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${X(a)}" y="${y + 9}" width="${X(b) - X(a)}" height="16" rx="8" fill="${color}"/>`;

export const figuras = {
  'pasos': {
    titulo: 'La conversación en seis pasos',
    fuente: 'Baile y colaboradores 2000, protocolo SPIKES (dibujo propio).',
    html: pila('mp', 'Los seis pasos para dar una mala noticia', 'Preparar, preguntar qué sabe, preguntar cuánto quiere saber, decir la noticia, atender la emoción y acordar el plan.', [
      ['1. Prepara', 'Privado, sentados, teléfono en silencio', AZUL],
      ['2. Pregunta qué sabe', '«¿Qué le han dicho hasta ahora?»', AZUL],
      ['3. Pregunta cuánto quiere saber', '«¿Le explico todo o lo principal?»', AZUL],
      ['4. Dilo', 'Aviso, una frase clara y silencio', ROJO],
      ['5. Atiende la emoción', 'Nombrarla y acompañar', MORADO],
      ['6. Acuerda qué sigue', 'Plan, fecha y teléfono', VERDE]
    ])
  },
  'emocion': {
    titulo: 'Qué hacer con la emoción',
    fuente: 'Baile y colaboradores 2000 (dibujo propio).',
    html: pila('me', 'Cuatro pasos para responder a la emoción', 'Observar, nombrar en silencio, buscar la causa y decirle que se entiende por qué se siente así.', [
      ['Observa', 'Llanto, silencio, manos, mirada', AZUL],
      ['Ponle nombre', 'Para ti: ¿es miedo, tristeza, enojo?', MORADO],
      ['Busca de dónde viene', 'Si no lo sabes, pregunta', AMBAR],
      ['Dile que lo entiendes', '«Es normal sentirse así con esta noticia»', VERDE]
    ])
  },
  'escenarios': {
    titulo: 'Si la mediana estimada es de 12 meses',
    fuente: 'Múltiplos de Nahm y colaboradores 2022 y 2023 (dibujo propio). Solo para cáncer avanzado.',
    html: `<svg viewBox="0 0 480 208" role="img" aria-labelledby="ms-title ms-desc">
      <title id="ms-title">Tres escenarios con una mediana de 12 meses</title>
      <desc id="ms-desc">Caso más corto: hasta 3 meses, cerca de 1 de cada 10. Más probable: de 6 a 24 meses, un poco más de la mitad. Más largo: 36 meses o más, cerca de 1 de cada 10.</desc>
      ${tramo(20, 0, 3, 'Más corto: hasta 3 meses', '1 de cada 10', ROJO)}
      ${tramo(80, 6, 24, 'Más probable: 6 a 24 meses', '5 o 6 de cada 10', AZUL)}
      ${tramo(140, 36, 48, 'Más largo: 36 meses o más', '1 de cada 10', VERDE)}
      ${[0, 12, 24, 36, 48].map(m => `<text x="${X(m)}" y="194" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${m}</text>`).join('')}
    </svg>`
  },
  'familia': {
    titulo: 'La familia pide que no se lo digas',
    fuente: 'Etkind 2026, Sutar 2022 y Ley General de Salud de México (dibujo propio).',
    html: pila('mf', 'Qué hacer cuando la familia pide ocultar el diagnóstico', 'Escuchar el miedo, explicar el derecho, acordar no imponer ni mentir, preguntar a la persona y respetar su respuesta.', [
      ['Escucha el miedo', '«¿Qué temen que pase si lo sabe?»', MORADO],
      ['Explica con calma', 'La información es de la persona', AMBAR],
      ['Acuerda', 'Ni imponer ni mentir', AZUL],
      ['Pregúntale a ella o a él', '«¿Cuánto quiere saber?»', AZUL],
      ['Respeta su respuesta', 'Saber todo, una parte o nada', VERDE]
    ])
  },
  'telefono': {
    titulo: 'Antes de decirlo por teléfono',
    fuente: 'Belli 2020 (dibujo propio).',
    html: pila('mt', 'Cuatro comprobaciones antes de dar la noticia por teléfono', 'Persona correcta, que no maneje, que pueda hablar y si está acompañada.', [
      ['¿Es la persona correcta?', 'Di quién eres y con quién hablas', AZUL],
      ['¿Va manejando?', 'Que se detenga o acuerden otra hora', ROJO],
      ['¿Puede hablar ahora?', 'Un lugar tranquilo y sin prisa', AMBAR],
      ['¿Está sola?', '¿Quién puede acompañarla hoy?', MORADO]
    ])
  },
  'muerte': {
    titulo: 'Avisar una muerte',
    fuente: 'Lei y colaboradores 2025, esquema GRIEV_ING (dibujo propio).',
    html: pila('mm', 'Pasos para avisar una muerte', 'Reunir a la familia, presentarse, resumir en dos frases, decir murió, callar y ayudar con lo que sigue.', [
      ['Reúne', 'Familiares clave y alguien de apoyo', AZUL],
      ['Preséntate', 'Tu nombre, tu papel y el nombre del paciente', AZUL],
      ['Resume', 'Dos frases, no toda la historia', GRIS],
      ['Di «murió»', 'Sin rodeos', ROJO],
      ['Calla', 'Dales espacio y quédate', MORADO],
      ['Ayuda con lo que sigue', 'Dudas, verlo, trámites y un teléfono', VERDE]
    ])
  }
};
