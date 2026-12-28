// topics/planificacion-anticipada/content.js - Conversar antes de la crisis: valores, representante, voluntad anticipada y reanimación.
// El consentimiento y la capacidad están en `consentimiento-confidencialidad`; la futilidad y las malas noticias son entradas propias.
// Fuentes (los números son los de bibliografia[]):
//   Leyes leídas en línea: [1] Ley General de Salud, 51 Bis 2 y 166 Bis 1 a 21, copia actualizada al 22 de diciembre de 2026;
//   [14] Ley de Voluntad Anticipada del Distrito Federal, solo artículos 1 a 7: el resto no se pudo leer.
//   Texto o pasajes: [2] Mori, [3] Tardelli, [4] van Lummel, [5] Burghout, [6] Becker, [8] Rugaan, [9] Freeman, [13] Varkey.
//   Resumen: [7] Karim, [10] Cook, [11] Wang, [12] Martins.
// Avisos sobre las fuentes:
//   - [1], 166 Bis 4, pide dos testigos y no menciona notario. [3] cuenta 14 leyes estatales y seis estados que exigen notario; no se revisó cuáles.
//   - Las leyes limitan el documento a la situación terminal. Si no lo es, aquí se enseña a tomarlo en cuenta como deseo previo: se apoya en [13], no en la ley.
//   - No se encontró una norma mexicana sobre la orden de no reanimar: su contenido es criterio del autor, con [9] como referencia inglesa.
//   - [2] es un consenso de cinco lugares de Asia. [7] es de tres hospitales de Suecia. [8] es de Arabia Saudita.

export const meta = {
  id: 'planificacion-anticipada',
  titulo: 'Planificación anticipada de cuidados',
  accent: '#5a6b3d'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>planificación anticipada</strong> es una serie de conversaciones. La persona piensa qué le importa, qué tratamientos aceptaría y quién hablaría por ella si un día no puede.</p>
<p style="margin:0 0 14px;">El <strong>documento de voluntad anticipada</strong> es solo una parte: deja por escrito esas decisiones.</p>
<p style="margin:0;">Sirve para que, en una urgencia, nadie tenga que adivinar. Se puede cambiar cuantas veces quiera.</p>
<p style="margin:14px 0 0;">Lo clínico y lo ético sirven en cualquier lugar. <strong>Las leyes y normas citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, artículo 51 Bis 2 y Título Octavo Bis, artículos 166 Bis 1 a 166 Bis 21. Texto actualizado al 22 de diciembre de 2026. México.',
  'Mori M, Chan HYL, Lin CP, Kim SH, Ng Han Lip R, Martina D, et al. Definition and recommendations of advance care planning: A Delphi study in five Asian sectors. Palliat Med. 2025;39(1):99-112. doi:10.1177/02692163241284088',
  'Tardelli NR, Fukushima FB, van der Steen JT, Rodríguez MIC, Mikelyte R, Forte DN, et al. Mapping advance care planning and advance directives in Latin America. BMC Palliat Care. 2025;24(1):226. doi:10.1186/s12904-025-01849-5',
  'van Lummel EV, Ietswaard L, Zuithoff NP, Tjan DH, van Delden JJ. The utility of the surprise question: A useful tool for identifying patients nearing the last phase of life? A systematic review and meta-analysis. Palliat Med. 2022;36(7):1023-1046. doi:10.1177/02692163221099116',
  'Burghout C, Bolt SR, Nahar-van Venrooij LMW, Smilde TJ, van der Rijt CCD, Wouters EJM. What is the appropriate timing for advance care planning according to patients and their relatives? A scoping review. PLoS One. 2026;21(3):e0345093. doi:10.1371/journal.pone.0345093',
  'Becker C, Lecheler L, Hochstrasser S, Metzger KA, Widmer M, Thommen EB, et al. Association of Communication Interventions to Discuss Code Status With Patient Decisions for Do-Not-Resuscitate Orders: A Systematic Review and Meta-analysis. JAMA Netw Open. 2019;2(6):e195033. doi:10.1001/jamanetworkopen.2019.5033',
  'Karim H, Piscator E, Riva G, Ekvall KO, Lauridsen KG, Djärv T. Validation and comparison of two prearrest prediction scores for in-hospital cardiac arrest survival. Resusc Plus. 2026;32:101493. doi:10.1016/j.resplu.2026.101493',
  'Rugaan A, Mobarki M, Hamida SM, Iqbal M, Alotibi M, Howsawi TA, et al. Outcome and critical care resources utilised by do not attempt cardiopulmonary resuscitation (DNACPR) patients admitted to the ICU at a tertiary hospital in Saudi Arabia: a retrospective review of the critical care database. Crit Care. 2025;29(1):410. doi:10.1186/s13054-025-05656-5',
  'Freeman K, Field RA, Perkins GD. Variation in local trust Do Not Attempt Cardiopulmonary Resuscitation (DNACPR) policies: a review of 48 English healthcare trusts. BMJ Open. 2015;5(1):e006517. doi:10.1136/bmjopen-2014-006517',
  'Cook I, Kirkup AL, Langham LJ, Malik MA, Marlow G, Sammy I. End of Life Care and Do Not Resuscitate Orders: How Much Does Age Influence Decision Making? A Systematic Review and Meta-Analysis. Gerontol Geriatr Med. 2017;3:2333721417713422. doi:10.1177/2333721417713422',
  'Wang X, Huang XL, Wang WJ, Liao L. Advance care planning for frail elderly: are we missing a golden opportunity? A mixed-method systematic review and meta-analysis. BMJ Open. 2023;13(5):e068130. doi:10.1136/bmjopen-2022-068130',
  'Martins CS, Sousa I, Barros C, Pires A, Castro L, da Costa Santos C, et al. Do surrogates predict patient preferences more accurately after a physician-led discussion about advance directives? A randomized controlled trial. BMC Palliat Care. 2022;21(1):122. doi:10.1186/s12904-022-01013-3',
  'Varkey B. Principles of Clinical Ethics and Their Application to Practice. Med Princ Pract. 2021;30(1):17-28. doi:10.1159/000509119',
  'Asamblea Legislativa del Distrito Federal. Ley de Voluntad Anticipada para el Distrito Federal, artículos 1 a 7. Última reforma publicada en la Gaceta Oficial del Distrito Federal el 27 de julio de 2012. México.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Hay tiempo: conversación tranquila',
      tituloB: 'No conviene esperar',
      compensada: 'Enfermedad crónica estable, o alguien sano que quiere dejar claro qué desea. Se habla en consulta, en varias citas y con quien la persona elija.',
      descompensada: 'Se hospitaliza varias veces, pierde fuerza, el cáncer avanza o empieza a perder la memoria. Se habla en este ingreso, mientras puede decidir.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Qué sabe de su enfermedad?', interpretacion: 'Se empieza por lo que ya entiende. Después, preguntar cuánto quiere saber.', cutoff: 'Sin esto, no se habla de tratamientos' },
      { metodo: '¿Qué le importa más?', interpretacion: 'Estar en casa, no tener dolor, reconocer a los suyos, vivir lo más posible.', cutoff: 'Los valores guían las decisiones' },
      { metodo: '¿Qué no aceptaría?', interpretacion: 'Situaciones o tratamientos que para ella serían peores que morir.', cutoff: 'Preguntar por qué' },
      { metodo: '¿Quién hablaría por usted?', interpretacion: 'Una persona de confianza que conozca sus deseos y acepte el encargo.', cutoff: 'Nombre, teléfono y que ya lo hayan platicado' },
      { metodo: '¿Toca hablarlo hoy? (calculadora disponible)', interpretacion: 'Junta las señales y sugiere cuándo hacerlo.', cutoff: 'Sin puntaje: apoya el juicio clínico' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Tres cosas distintas que suelen confundirse. <strong>Planificación anticipada</strong>: la conversación. <strong>Voluntad anticipada</strong>: el documento de la persona. <strong>Orden de no reanimar</strong>: la indicación médica en el expediente, sobre una sola maniobra.',
    escalas: [
      { nombre: '¿Toca hablarlo hoy? (calculadora disponible)', componentes: 'Capacidad · señales de cambio · pregunta sorpresa · si la persona lo pide', formula: 'Sin puntaje: son pasos en orden.', interpretacion: 'Con una señal de cambio, se ofrece la conversación en este contacto.' },
      { nombre: 'Llegó grave: ¿qué dejó dicho? (calculadora disponible)', componentes: 'Capacidad · documento · si aplica a la situación · quién la representa', formula: 'Sin puntaje: son pasos en orden.', interpretacion: 'Si puede decidir, manda lo que dice hoy. Si no, lo que dejó dicho.' },
      { nombre: 'Pregunta sorpresa (calculadora disponible)', componentes: 'Mortalidad esperada del grupo a un año', formula: 'Sensibilidad 71,4 % y especificidad 74,0 %.', interpretacion: 'Donde mueren pocos, casi todas las alarmas son falsas. Sirve para iniciar una conversación, no para dar un pronóstico.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cuándo empezar la conversación', color: '#5a6b3d',
      figura: 'momentos',
      definicion: 'Cualquier adulto puede hacerlo, en cualquier etapa. Pero hay momentos en que ya no conviene posponerlo.',
      clinica: '¿Qué ha cambiado en estos meses? ¿Ha pensado qué querría si empeora?',
      criterios_dx: 'Señales: una hospitalización, una nueva metástasis, más dolor o falta de aire, pérdida de fuerza o de independencia, o suspender la quimioterapia.',
      dx_diferencial: 'Esperar a la crisis es tarde: puede que ya no pueda decidir. Hacerlo el día del diagnóstico, para algunos, es demasiado pronto.',
      tx_medico: 'Preguntarle si quiere hablarlo y cuándo. Volver al tema con regularidad y después de cada cambio importante.',
      pronostico: 'En adultos mayores frágiles, planear mejora lo que saben y su disposición a decidir. Los estudios son de calidad baja.'
    },
    {
      nombre: 'La pregunta sorpresa', color: '#5a6b3d',
      definicion: 'El médico se pregunta: «¿Me sorprendería que muriera en los próximos 12 meses?». Si no le sorprendería, es momento de hablar.',
      epidemiologia: 'En 59 estudios, la sensibilidad fue de 71,4 % y la especificidad de 74,0 %.',
      criterios_dx: 'La respuesta es una señal para conversar, no un pronóstico.',
      dx_diferencial: 'Si en un grupo muere 5 % al año, solo 12,6 % de los señalados fallece. Si muere 25 %, 47,8 %.',
      tx_medico: 'Usarla al revisar la lista de hospitalizados. A quien quede señalado, ofrecerle la conversación.',
      criterios_tips: 'No decirle a la persona ni a su familia: «le queda un año». No usarla para negar un tratamiento.'
    },
    {
      nombre: 'Cómo conducir la conversación', color: '#3d6470',
      figura: 'conversacion',
      definicion: 'Primero la persona, después los tratamientos. Se empieza por lo que sabe y lo que le importa.',
      clinica: '«¿Qué entiende de su enfermedad?» «¿Qué es lo más importante para usted?» «¿Qué le preocupa?»',
      criterios_dx: 'Está completa cuando sabes qué entiende, qué valora, qué rechaza, quién la representa y quedó escrito.',
      dx_diferencial: 'Leer una lista de aparatos («¿quiere tubo?, ¿quiere diálisis?») no es planificar.',
      tx_medico: 'Pedir permiso. Preguntar con quién quiere hablarlo. Explicar en palabras sencillas. Resumir lo que dijo y recomendar un plan acorde.',
      criterios_tips: 'No resolverlo todo en un día. No hablar solo con la familia si ella puede participar.',
      algoritmo: ['Pedir permiso', 'Qué sabe', 'Qué le importa', 'Qué no aceptaría', 'Quién la representa', 'Resumir y anotar']
    },
    {
      nombre: 'No quiere hablar de esto', color: '#3d6470',
      definicion: 'Cambia de tema, llora o dice «eso déjeselo a Dios». Puede no estar lista, y tiene derecho.',
      clinica: '¿Prefiere que lo hablemos otro día? ¿Hay alguien con quien quiera que lo platique?',
      criterios_dx: 'La conversación se adapta a qué tan lista está la persona. Ella decide cuánto hablar y con quién.',
      dx_diferencial: 'La fe no es un obstáculo. Preguntar cómo influye en lo que quiere.',
      tx_medico: 'Reconocer la emoción y dejar la puerta abierta. Pedir al menos un dato: quién hablaría por ella.',
      criterios_tips: 'No presionar ni dar todos los detalles de golpe.'
    },
    {
      nombre: 'Memoria que empieza a fallar', color: '#3d6470',
      definicion: 'En una demencia que comienza todavía puede expresar sus valores y elegir quién la representa. Después será más difícil.',
      criterios_dx: 'Puede participar si entiende y retiene lo que se le explica, compara opciones y dice por qué elige.',
      dx_diferencial: 'El diagnóstico de demencia no la excluye. Se valora para cada decisión.',
      tx_medico: 'Frases cortas, un tema por cita y ayudas visuales. Repetir la conversación en otro momento e incluir a quien ella elija.',
      criterios_uci: 'No es una emergencia, pero sí tiene prisa: hacerlo en las primeras consultas.'
    },
    {
      nombre: 'Elegir quién hablará por ella', color: '#8a6a2e',
      definicion: 'La ley mexicana permite nombrar a un familiar, a un representante legal o a una persona de confianza para cuando ella no pueda expresarse.',
      epidemiologia: 'En un ensayo con 58 parejas, hablarlo con un médico mejoró el acuerdo entre representante y paciente en 8 de 12 respuestas. La diferencia no fue concluyente.',
      clinica: '¿En quién confía? ¿Esa persona sabe lo que usted querría? ¿Aceptó el encargo?',
      criterios_dx: 'Buen representante: la conoce, está localizable y puede defender lo que ella quiere, aunque piense distinto.',
      dx_diferencial: 'No tiene que ser el hijo mayor ni el esposo. Ella elige.',
      tx_medico: 'Invitarlo a la conversación. Anotar nombre, teléfono y un suplente.',
      criterios_tips: 'No nombrar a alguien que no lo sabe.'
    },
    {
      nombre: 'Voluntad anticipada en la ley federal', color: '#8a6a2e',
      figura: 'ley',
      definicion: 'Cualquier adulto que pueda decidir puede escribir qué tratamientos quiere o no quiere, aunque hoy esté sano.',
      criterios_dx: 'La Ley General de Salud de México pide tres cosas: ser mayor de edad, estar en pleno uso de sus facultades y hacerlo por escrito ante dos testigos.',
      dx_diferencial: 'No es eutanasia ni suicidio asistido, que siguen prohibidos. Tampoco es abandonar: los cuidados básicos y el alivio nunca se suspenden.',
      tx_medico: 'Ayudarle a escribir situaciones concretas, no frases como «no quiero aparatos». Revisar qué pide además la ley de su estado.',
      criterios_uci: 'Se aplica cuando está en situación terminal y ya no puede expresarse. La ley llama terminal a un pronóstico menor de 6 meses.',
      pronostico: 'Si no está en situación terminal, lo que escribió sigue siendo la mejor guía de lo que querría.'
    },
    {
      nombre: 'Las reglas cambian según el estado', color: '#8a6a2e',
      definicion: 'En México, además de la ley federal, cada estado puede tener la suya, con sus propios formatos.',
      epidemiologia: 'Un estudio de 2025 encontró 14 leyes estatales en México. En seis estados, el documento debe hacerse ante notario.',
      criterios_dx: 'Ejemplo, Ciudad de México: el documento se firma ante notario. Si la persona está en etapa terminal y no puede acudir, firma un formato ante el personal de salud y dos testigos.',
      dx_diferencial: 'Que falte el notario no borra lo que la persona dijo. Puede faltar un requisito legal, pero su deseo se conoce.',
      tx_medico: 'Preguntar en trabajo social o en el área jurídica qué formato se usa en tu hospital.',
      pronostico: 'En la Ciudad de México también se nombra un representante y se anota la decisión sobre donar órganos.'
    },
    {
      nombre: 'Cambiar de opinión', color: '#8a6a2e',
      definicion: 'Lo que hoy rechaza puede aceptarlo mañana, y al revés. La enfermedad cambia lo que importa.',
      clinica: '¿Sigue pensando lo mismo que cuando lo escribió?',
      criterios_dx: 'Puede revocar el documento en cualquier momento. Si recibe cuidados paliativos, puede pedir otra vez el tratamiento curativo por escrito.',
      dx_diferencial: 'Si está despierta y puede decidir, vale lo que dice hoy, no el papel.',
      tx_medico: 'Revisarlo en cada ingreso y con cada cambio importante. Tachar la versión anterior, fechar la nueva y avisar al representante.',
      criterios_tips: 'No usar un documento viejo para callar a alguien que hoy pide otra cosa.'
    },
    {
      nombre: 'Que el documento aparezca a tiempo', color: '#4a5a6b',
      definicion: 'Un papel guardado en un cajón no sirve a las 3 de la mañana.',
      criterios_dx: 'Está bien guardado si lo encuentran la persona, su representante, su médico y el servicio de urgencias.',
      tx_medico: 'Ponerlo al frente del expediente. Dar copia a la persona y a su representante. Escribirlo en el resumen de alta y decirlo al trasladarla.',
      dx_diferencial: 'La nota «platicado con la familia» no dice nada. Escribir qué quiere, qué no quiere y por qué.',
      prevencion: 'Pedirle que guarde una foto del documento en su teléfono y que su representante tenga otra.'
    },
    {
      nombre: 'Hablar de la reanimación', color: '#8c2e3a',
      definicion: 'Explicar qué es, qué se puede esperar en su caso y recomendar algo. No es un menú.',
      epidemiologia: 'En tres hospitales de Suecia, 28 % de quienes tuvieron un paro internados salieron con buena función neurológica. Es un promedio: en esta persona puede ser muy distinto.',
      clinica: '«Si su corazón se detuviera a pesar del tratamiento, ¿qué sería importante para usted?»',
      criterios_dx: 'Una decisión informada incluye qué es la maniobra, su probabilidad de funcionar en esta persona y cómo podría quedar.',
      dx_diferencial: '«¿Quiere que hagamos todo?» empuja a decir que sí. No explica nada.',
      tx_medico: 'Conocer primero sus metas y después recomendar. Los videos ayudan: en 11 ensayos, explicar bien bajó de 53,6 % a 38,6 % a quienes preferían ser reanimados.',
      criterios_tips: 'No dejar la decisión, ni la culpa, en manos de la familia.',
      pronostico: 'La meta no es que diga que no. Es que decida sabiendo.'
    },
    {
      nombre: 'Orden de no reanimar', color: '#8c2e3a',
      figura: 'noreanimar',
      definicion: 'Indicación médica de no dar compresiones, descargas ni ventilación de rescate si hay un paro. No suspende nada más.',
      epidemiologia: 'En una terapia intensiva de Arabia Saudita, 88,9 % de quienes tenían esta orden recibió ventilación mecánica y 28,6 %, diálisis continua.',
      criterios_dx: 'Lleva fecha, motivo, con quién se habló, quién la firma y cuándo se revisa.',
      dx_diferencial: 'No reanimar no es no tratar. Puede recibir antibióticos, cirugía, terapia intensiva y, siempre, alivio.',
      tx_medico: 'Escribir también lo que sí se hará. Comunicarla en cada cambio de turno y en cada traslado. Revisarla antes del alta.',
      criterios_tips: 'No indicarla en secreto ni con claves. No dejar de visitar a la persona.',
      criterios_trasplante: 'Área jurídica para conocer el formato de tu hospital: no encontramos una norma mexicana que lo describa.'
    },
    {
      nombre: 'La edad no decide sola', color: '#8c2e3a',
      definicion: 'Tener 85 años no es un motivo para no reanimar ni para saltarse la conversación.',
      epidemiologia: 'En 10 de 10 estudios, la orden de no reanimar fue más frecuente en mayores. En 8, la gravedad y el pronóstico no explicaron la diferencia.',
      criterios_dx: 'Motivos válidos: lo que ella quiere, su enfermedad, su fragilidad y la probabilidad de recuperarse.',
      dx_diferencial: 'Un adulto mayor activo puede tener mejor pronóstico que un joven con cáncer avanzado.',
      tx_medico: 'Preguntarse: ¿tomaría la misma decisión si tuviera 50 años? Escribir el motivo clínico, no la edad.',
      criterios_tips: 'No escribir «no reanimar por la edad».'
    },
    {
      nombre: 'Llega grave y trae un documento', color: '#8c2e3a',
      figura: 'urgencia',
      definicion: 'Ingresa a urgencias sin poder hablar y su familia muestra su voluntad anticipada.',
      clinica: '¿Cuándo lo escribió? ¿Habla de una situación como esta? ¿Dijo algo distinto después?',
      criterios_dx: 'Guía la conducta si es de ella, no lo revocó y se refiere a lo que está pasando.',
      dx_diferencial: 'Un rechazo a vivir conectada a un ventilador no siempre es un rechazo a dos días de ventilación por una neumonía.',
      tx_medico: 'Leerlo completo y llamar al representante. Si aplica, respetarlo y aliviar síntomas. Si no aplica, usarlo para saber qué valoraba.',
      criterios_uci: 'Si la vida corre peligro y no está claro qué quería, tratar mientras se aclara. Un tratamiento puede retirarse después.',
      criterios_tips: 'No esconder el documento porque un familiar no está de acuerdo.',
      algoritmo: ['¿Puede decidir hoy?', '¿Es suyo y sigue vigente?', '¿Habla de esto?', 'Llamar al representante', 'Respetar y aliviar']
    },
    {
      nombre: 'Terminal, sin documento', color: '#8c2e3a',
      definicion: 'Está en situación terminal, no puede expresarse y no dejó nada escrito.',
      criterios_dx: 'La ley mexicana dice quién decide: madre, padre o tutor; si faltan, representante legal, una persona de confianza mayor de edad o un juez.',
      dx_diferencial: 'Se le pregunta qué querría ella, no qué quiere él.',
      tx_medico: 'Reunir a la familia una sola vez, con la misma información. Recomendar un plan según lo que cuenten de ella.',
      criterios_uci: 'En una urgencia sin familiares ni persona de confianza, deciden el médico especialista, el comité de bioética o ambos.',
      pronostico: 'La ley mexicana prohíbe la obstinación terapéutica y los medios extraordinarios sin su consentimiento.'
    },
    {
      nombre: 'La familia no está de acuerdo', color: '#6b4a7a',
      definicion: 'Ella dejó escrito que no quería intubación. Su hijo exige que se haga todo.',
      clinica: '¿Qué le contó ella de esto? ¿Qué es lo más difícil para usted ahora?',
      criterios_dx: 'En situación terminal, la ley mexicana obliga a la familia a respetar lo que la persona decidió.',
      dx_diferencial: 'Casi siempre es dolor o culpa, no mala fe.',
      tx_medico: 'Escuchar primero. Leer juntos el documento. Decir: «No le pedimos que decida; le pedimos que nos ayude a cumplir lo que ella decidió».',
      criterios_tips: 'No hacer una reanimación fingida para dar gusto a la familia.',
      criterios_trasplante: 'Comité de bioética si no hay acuerdo. Psicología para la familia.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Un plan que no se revisa envejece. Se retoma en cada ingreso, con cada cambio importante y antes del alta.',
    parametros: [
      'Qué entiende hoy de su enfermedad',
      'Qué le importa y qué no aceptaría',
      'Quién la representa, con teléfono y suplente',
      'Dónde está el documento y su fecha',
      'Indicación sobre reanimación, con motivo y fecha de revisión',
      'Quién más ya lo sabe: turno, urgencias y su médico'
    ],
    criterios_uci_general: 'Es urgente si puede perder la capacidad en horas: dificultad para respirar que aumenta, sepsis o somnolencia. Hacer tres preguntas: ¿qué le importa más?, ¿qué no aceptaría?, ¿quién habla por usted?',
    criterios_tips_general: 'No aprovechar la firma del ingreso para pedir una orden de no reanimar. No preguntarlo de pie, de paso ni frente a otras camas.',
    criterios_trasplante_general: 'Cuidados paliativos si hay síntomas o decisiones difíciles. Trabajo social para el formato de tu estado. Comité de bioética si hay desacuerdo.',
    prevencion: '<strong>En la consulta</strong>, preguntar a todo adulto con enfermedad crónica quién hablaría por él. Es una sola pregunta y ya evita muchas dudas. <strong>Anotar la respuesta</strong> donde urgencias la vea.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [5]: "an infection triggering change, a new metastasis, increasing pain, increasing dyspnea, loss of a function ... stopping chemotherapy".
  // [2], recomendaciones 35 y 36. [11]: evidencia "rated as low".
  'Cuándo empezar la conversación': { definicion: [2], criterios_dx: [5], dx_diferencial: [5], tx_medico: [2, 5], pronostico: [11] },
  // [4]: sensibilidad 71,4 %, especificidad 74,0 %; valor predictivo positivo 12,6 % con mortalidad de 5 % y 47,8 % con 25 %.
  'La pregunta sorpresa': { definicion: [4], epidemiologia: [4], criterios_dx: [4], dx_diferencial: [4] },
  // [2], recomendaciones 2, 5 a 9, 13, 15, 21 y 25.
  'Cómo conducir la conversación': { definicion: [2], criterios_dx: [2], tx_medico: [2] },
  // [2]: "ACP should be adapted to the individual's readiness"; recomendaciones 2 y 34.
  'No quiere hablar de esto': { definicion: [2], criterios_dx: [2], dx_diferencial: [2] },
  // [2], recomendación 18: "revisiting the ACP discussion at various timepoints, using communication aids, and checking the individual's capacity".
  'Memoria que empieza a fallar': { criterios_dx: [2], tx_medico: [2] },
  // [1], art. 166 Bis 3, fracción X. [2], recomendaciones 9 y 11. [12]: 8 de 12 respuestas, sin significación estadística.
  'Elegir quién hablará por ella': { definicion: [1], epidemiologia: [12], criterios_dx: [2, 13], tx_medico: [2] },
  // [1], arts. 166 Bis 1, 4, 15 fracción VI, 19 y 21. [13]: respetar las preferencias expresadas antes.
  'Voluntad anticipada en la ley federal': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], criterios_uci: [1], pronostico: [13] },
  // [3]: "14 different AD laws"; "Only in six Mexican states, notarization is legally required". [14], arts. 3, 6 y 7.
  'Las reglas cambian según el estado': { definicion: [3], epidemiologia: [3], criterios_dx: [14], pronostico: [14] },
  // [1], arts. 166 Bis 4 ("podrá ser revocado en cualquier momento") y 166 Bis 7. [2], recomendación 36.
  'Cambiar de opinión': { criterios_dx: [1], tx_medico: [2] },
  // [2], recomendaciones 30, 45 y 49. [9]: comunicar las decisiones cuando la persona se traslada o egresa.
  'Que el documento aparezca a tiempo': { criterios_dx: [2], tx_medico: [2, 9] },
  // [7]: 28 % con función neurológica favorable. [6]: 53,6 % contra 38,6 %; "risks and benefits are usually not communicated adequately".
  'Hablar de la reanimación': { epidemiologia: [7], criterios_dx: [6], tx_medico: [6] },
  // [8]: 88,9 % y 28,6 % entre quienes tenían la orden. [9]: registro, revisión y traslado.
  'Orden de no reanimar': { epidemiologia: [8], criterios_dx: [9], dx_diferencial: [8], tx_medico: [9] },
  // [10]: "All 10 studies"; "eight demonstrated that this was independent of other mediating factors". [13]: deseos, beneficio y carga.
  'La edad no decide sola': { epidemiologia: [10], criterios_dx: [13] },
  // [13]: "previously expressed preferences ... are to be respected". [1], art. 51 Bis 2: actuar si no hay documento y el riesgo es inminente.
  'Llega grave y trae un documento': { criterios_dx: [1, 13], tx_medico: [13], criterios_uci: [1] },
  // [1], arts. 166 Bis 8, 11, 17 y 18. [13]: "what the patient would wish".
  'Terminal, sin documento': { criterios_dx: [1], dx_diferencial: [13], criterios_uci: [1], pronostico: [1] },
  // [1], art. 166 Bis 10: "tienen la obligación de respetar la decisión".
  'La familia no está de acuerdo': { criterios_dx: [1] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«¿Quiere que hagamos todo?»', p: 'Pregunta que no informa', desc: 'Cambiarla por: «¿Qué sería lo más importante para usted si empeora?».' },
  { s: '«No quiero ser una carga»', p: 'Miedo o tristeza', desc: 'Preguntar qué significa para ella. Buscar depresión y falta de apoyo antes de tomarlo como decisión.' },
  { s: '«Ya firmó no reanimar, no la suban»', p: 'Error grave', desc: 'La orden solo habla del paro. Se valora y se trata como a cualquier persona.' },
  { s: '«Mi mamá nunca querría esto»', p: 'Información valiosa', desc: 'Preguntar cuándo lo dijo y con qué palabras. Anotarlo.' },
  { s: '«Eso no vale, no tiene notario»', p: 'Papel incompleto no es deseo inexistente', desc: 'En México, la ley federal pide dos testigos. Algunos estados piden notario. En ambos casos, su deseo cuenta.' },
  { s: '«Déjeselo a Dios»', p: 'Fe que acompaña', desc: 'Preguntar cómo le ayuda su fe a decidir y si quiere hablar con alguien de su comunidad.' }
];

export const escalaRefs = {
  '¿Toca hablarlo hoy? (calculadora disponible)': [2, 4, 5],
  'Llegó grave: ¿qué dejó dicho? (calculadora disponible)': [1, 13],
  'Pregunta sorpresa (calculadora disponible)': [4]
};
export const escalaCalc = {
  '¿Toca hablarlo hoy? (calculadora disponible)': 'momentoConversar',
  'Llegó grave: ¿qué dejó dicho? (calculadora disponible)': 'voluntadEnUrgencia',
  'Pregunta sorpresa (calculadora disponible)': 'preguntaSorpresa'
};

export const compGroups = [
  { title: 'La conversación', items: ['Cuándo empezar la conversación', 'La pregunta sorpresa', 'Cómo conducir la conversación', 'No quiere hablar de esto', 'Memoria que empieza a fallar'] },
  { title: 'Dejarlo por escrito', items: ['Elegir quién hablará por ella', 'Voluntad anticipada en la ley federal', 'Las reglas cambian según el estado', 'Cambiar de opinión', 'Que el documento aparezca a tiempo'] },
  { title: 'Reanimación', items: ['Hablar de la reanimación', 'Orden de no reanimar', 'La edad no decide sola'] },
  { title: 'Cuando llega la urgencia', items: ['Llega grave y trae un documento', 'Terminal, sin documento', 'La familia no está de acuerdo'] }
];

export const complicacionesIntro = 'Dieciséis fichas: cómo empezar, qué dejar escrito, cómo hablar de la reanimación y qué hacer cuando la crisis ya llegó.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué preguntar',
  criterios_dx: 'Cómo se reconoce o cuándo se aplica',
  laboratorio: 'Mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente o se aplica',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Cuatro preguntas bastan para empezar. Se hacen con calma, sentados y con quien la persona quiera que esté.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué preguntar' },
  { id: 'clasificacion', label: 'Guías de decisión' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Hablar antes de la crisis', color: '#5a6b3d', target: 'definicion' },
  branches: [
    { title: 'Conversar', sub: 'Mientras puede decidir', color: '#3d6470', target: 'diagnostico', leaves: [
      { title: 'Qué le importa', sub: 'Valores primero', color: '#3d6470', target: 'diagnostico' },
      { title: 'Cuándo', sub: 'Señales de cambio', color: '#5a6b3d', target: 'clasificacion' }
    ] },
    { title: 'Escribir', sub: 'Y que se encuentre', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Representante', sub: 'Quién habla por ella', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Voluntad anticipada', sub: 'Dos testigos', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Revisar', sub: 'Puede cambiar', color: '#4a5a6b', target: 'seguimiento' }
    ] },
    { title: 'Cumplir', sub: 'En la urgencia', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Reanimación', sub: 'Solo esa maniobra', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Llegó grave', sub: 'Qué dejó dicho', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Familia', sub: 'Ayuda a cumplir', color: '#6b4a7a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [2] };
export const clasificacionCite = [1, 2, 9];
export const seguimientoCite = [2, 9];

// Figuras: dibujo propio, 480 de ancho para que en el teléfono el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d6470', GRIS = '#4a5a6b';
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

export const figuras = {
  'momentos': {
    titulo: 'Señales para hablarlo ya',
    fuente: 'Burghout y colaboradores 2026 (dibujo propio).',
    html: pila('mo', 'Señales de que es momento de conversar', 'Hospitalización o infección grave. La enfermedad avanza. Más síntomas. Pierde fuerza o independencia. La persona lo pide.', [
      ['Se hospitalizó', 'O tuvo una infección que la cambió', ROJO],
      ['La enfermedad avanza', 'Nueva metástasis o fin de la quimioterapia', ROJO],
      ['Más síntomas', 'Dolor o falta de aire que aumentan', AMBAR],
      ['Necesita más ayuda', 'Pierde fuerza o independencia', AMBAR],
      ['Ella lo menciona', 'Aprovecha ese momento', VERDE]
    ])
  },
  'conversacion': {
    titulo: 'El orden de la conversación',
    fuente: 'Mori y colaboradores 2025 (dibujo propio).',
    html: pila('co', 'Cómo ordenar la conversación', 'Pedir permiso, saber qué entiende, preguntar qué le importa, qué no aceptaría, quién la representa, y resumir y anotar.', [
      ['Pide permiso', '«¿Podemos hablar de lo que viene?»', GRIS],
      ['Qué sabe', '«¿Qué entiende de su enfermedad?»', AZUL],
      ['Qué le importa', 'Y qué no aceptaría', AZUL],
      ['Quién hablaría por ella', 'Nombre, teléfono y suplente', AMBAR],
      ['Resume, recomienda y anota', 'Y acuerda cuándo revisarlo', VERDE]
    ])
  },
  'ley': {
    titulo: 'Lo que pide la ley federal de México',
    fuente: 'Ley General de Salud, artículos 166 Bis 1 y 166 Bis 4 (dibujo propio).',
    html: pila('lf', 'Requisitos de la voluntad anticipada en la ley federal', 'Mayor de edad y capaz de decidir. Por escrito. Ante dos testigos. Se aplica en situación terminal y si no puede expresarse. Se puede revocar siempre.', [
      ['Adulto que puede decidir', 'Aunque hoy esté sano', AZUL],
      ['Por escrito, ante dos testigos', 'Tu estado puede pedir además notario', AZUL],
      ['¿Cuándo se aplica?', 'Terminal y sin poder expresarse', AMBAR],
      ['¿Puede cambiarlo?', 'Sí, en cualquier momento', VERDE]
    ])
  },
  'noreanimar': {
    titulo: 'No reanimar no es no tratar',
    fuente: 'Rugaan y colaboradores 2025 (dibujo propio).',
    html: pila('nr', 'Qué suspende y qué no suspende la orden de no reanimar', 'No se hace: compresiones, descargas ni ventilación de rescate en un paro. Sí se puede: antibióticos, cirugía y terapia intensiva. Siempre: alivio, compañía e higiene.', [
      ['No, si hay un paro', 'Compresiones, descargas, ventilación de rescate', ROJO],
      ['Sí, según sus metas', 'Antibióticos, cirugía, terapia intensiva', VERDE],
      ['Siempre', 'Alivio, compañía, higiene y visitas', AZUL]
    ])
  },
  'urgencia': {
    titulo: 'Trae un documento: cuatro preguntas',
    fuente: 'Varkey 2021 y Ley General de Salud, artículo 51 Bis 2 (dibujo propio).',
    html: pila('ur', 'Qué hacer si llega grave y trae su voluntad anticipada', 'Si puede decidir hoy, decide ella. Si no, comprobar que el documento es suyo y sigue vigente. Si habla de esta situación, respetarlo y aliviar. Si hay duda y peligro, tratar mientras se aclara.', [
      ['¿Puede decidir hoy?', 'Entonces manda lo que dice hoy', VERDE],
      ['¿Es suyo y sigue vigente?', 'Fecha, firma y representante', AZUL],
      ['¿Habla de esta situación?', 'Respetarlo y aliviar', AMBAR],
      ['¿Hay duda y peligro?', 'Tratar mientras se aclara', ROJO]
    ])
  }
};
