// topics/consentimiento-confidencialidad/content.js - Consentimiento informado, capacidad para decidir, secreto médico y expediente.
// La voluntad anticipada a fondo, la futilidad y las malas noticias son entradas propias del temario.
// Fuentes (los números son los de bibliografia[]):
//   Normas mexicanas leídas en línea: [2] Ley General de Salud (51 Bis 1, 51 Bis 2, 75, 77 bis 37, 136, 137, 138); [3] NOM-004 (4.2, 5.4 a 5.7, 10.1 a 10.3);
//   [4] Reglamento de atención médica (19, 29, 30, 32, 79 a 83, 134); [5] NOM-047 (6.8.6, 6.8.7).
//   Texto o pasajes: [1] Varkey, [6] Seely, [7] Gan, [8] Beltran-Aroca, [9] van der Boon. Resumen: [10] Pietrzykowski.
// Avisos sobre las fuentes:
//   - [2] y [4] se leyeron en reproducciones en línea, sin fecha de corte visible. No se revisaron leyes estatales ni la ley de datos personales.
//   - [3], 5.6, obliga a informar también a «familiares», y 5.5.1 pide solicitud escrita para dar datos a terceros.
//     Aquí se resuelve preguntando antes a la persona, si puede contestar: es criterio del autor, apoyado en [1].
//   - Pareja de alguien con VIH: [1] la menciona como excepción al secreto. No se leyó una norma mexicana que diga cómo hacerlo: se avisa en la ficha.
//   - [7] es de Inglaterra, con pacientes de más de 80 años en promedio. [8] es de Córdoba, España.
//   - El metaanálisis de comprensión del consentimiento de PLoS One 2024 no se usa: está retractado.

export const meta = {
  id: 'consentimiento-confidencialidad',
  titulo: 'Consentimiento informado y confidencialidad',
  accent: '#3d6470'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>consentimiento informado</strong> es una conversación: la persona entiende qué se le propone y decide con libertad. La firma solo deja constancia.</p>
<p style="margin:0 0 14px;">La <strong>confidencialidad</strong> es el deber de no contar lo que supiste al atenderla. Solo se comparte con quien la cuida, con quien ella autorice o cuando la ley lo pide.</p>
<p style="margin:0;">Las dos nacen de lo mismo: su cuerpo y su información le pertenecen.</p>
<p style="margin:14px 0 0;">Lo clínico y lo ético sirven en cualquier lugar. <strong>Las leyes y normas citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Varkey B. Principles of Clinical Ethics and Their Application to Practice. Med Princ Pract. 2021;30(1):17-28. doi:10.1159/000509119',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, artículos 51 Bis 1, 51 Bis 2, 75, 77 bis 37, 136, 137 y 138. Texto consultado en diciembre de 2026. México.',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-004-SSA3-2012, Del expediente clínico. Diario Oficial de la Federación, 15 de octubre de 2012. México.',
  'Secretaría de Salud. Reglamento de la Ley General de Salud en Materia de Prestación de Servicios de Atención Médica, artículos 19, 29, 30, 32, 79 a 83 y 134. Texto consultado en diciembre de 2026. México.',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-047-SSA2-2015, Para la atención a la salud del Grupo Etario de 10 a 19 años de edad. Diario Oficial de la Federación, 12 de agosto de 2015. México.',
  'Seely KD, Higgs JA, Nigh A. Utilizing the "teach-back" method to improve surgical informed consent and shared decision-making: a review. Patient Saf Surg. 2022;16(1):12. doi:10.1186/s13037-022-00322-z',
  'Gan JM, Riley J, Basting R, Demeyere N, Pendlebury ST. Decision-making capacity in older medical in-patients: frequency of assessment and rates of incapacity by decision-type and underlying brain/mind impairment. Age Ageing. 2023;52(9):afad171. doi:10.1093/ageing/afad171',
  'Beltran-Aroca CM, Girela-Lopez E, Collazo-Chao E, Montero-Pérez-Barquero M, Muñoz-Villanueva MC. Confidentiality breaches in clinical practice: what happens in hospitals? BMC Med Ethics. 2016;17(1):52. doi:10.1186/s12910-016-0136-y',
  'van der Boon RMA, Camm AJ, Aguiar C, Biasin E, Breithardt G, Bueno H, et al. Risks and benefits of sharing patient information on social media: a digital dilemma. Eur Heart J Digit Health. 2024;5(3):199-207. doi:10.1093/ehjdh/ztae009',
  'Pietrzykowski T, Smilowska K. The reality of informed consent: empirical studies on patient comprehension-systematic review. Trials. 2021;22(1):57. doi:10.1186/s13063-020-04969-w'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede decidir en este momento',
      tituloB: 'Hay que valorar su capacidad',
      compensada: 'Dice qué elige, explica su situación y da una razón. Puede decidir aunque sea mayor, tenga una enfermedad mental o no esté de acuerdo contigo.',
      descompensada: 'No puede decir qué prefiere, no entiende qué le pasa o no logra razonar. Es frecuente con delirium. Se valora para esta decisión y en este momento.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Qué prefiere?', interpretacion: 'Puede comunicar una elección, con palabras, gestos o por escrito.', cutoff: 'Si no puede comunicarla: falta este requisito' },
      { metodo: '¿Qué entiende de su situación?', interpretacion: 'Explica con sus palabras qué tiene y qué se le propone.', cutoff: 'Si no lo logra: explicar otra vez y repetir' },
      { metodo: '¿Qué pasaría si no se trata?', interpretacion: 'Reconoce que las consecuencias le ocurrirían a ella.', cutoff: 'Negarlo por completo orienta a falta de capacidad' },
      { metodo: '¿Por qué elige eso?', interpretacion: 'Da una razón que se puede seguir, aunque tú elegirías otra cosa.', cutoff: 'Se valora cómo razona, no qué decide' },
      { metodo: '¿Puede decidir ahora? (calculadora disponible)', interpretacion: 'Reúne las cuatro preguntas y dice qué sigue.', cutoff: 'Sin puntaje: apoya el juicio clínico' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas resuelven casi todo. <strong>¿Puede decidir ahora?</strong> <strong>¿Quién autoriza?</strong> Ella, su familiar, su madre o padre, o nadie si la vida corre peligro. <strong>¿Puedo dar esta información?</strong> Depende de quién la pide y de si ella lo autorizó.',
    escalas: [
      { nombre: '¿Puede decidir ahora? (calculadora disponible)', componentes: 'Elige · entiende · reconoce consecuencias · razona', formula: 'Sin puntaje: deben cumplirse las cuatro.', interpretacion: 'Si falta alguna, se corrige lo reversible y se repite. Pensar distinto al médico no cuenta como falla.' },
      { nombre: '¿Quién autoriza? (calculadora disponible)', componentes: 'Edad · capacidad · peligro inmediato · quién la acompaña', formula: 'Sin puntaje: son pasos en orden.', interpretacion: 'Sin familiar y con peligro, al menos dos médicos acuerdan y se actúa.' },
      { nombre: '¿Puedo dar esta información? (calculadora disponible)', componentes: 'Quién la pide · autorización de la persona', formula: 'Sin puntaje: una respuesta por cada caso.', interpretacion: 'Ante la duda, no se da la información y se pregunta.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Los cinco requisitos del consentimiento', color: '#3d6470',
      figura: 'requisitos',
      definicion: 'Un consentimiento vale si la persona puede decidir, recibió la información, la entendió, es libre y acepta.',
      clinica: '¿Qué entendió? ¿Alguien la está presionando? ¿Qué dudas tiene? ¿Qué decidió?',
      criterios_dx: 'Se cumplen los cinco. Si falta uno, la firma no lo arregla.',
      dx_diferencial: 'Que firme no significa que entendió. Que asienta con la cabeza, tampoco.',
      tx_medico: 'Explicar el objetivo, los beneficios, los riesgos y las alternativas, en lenguaje sencillo. Entonces preguntar qué decide.',
      criterios_tips: 'No mandar a otra persona solo por la firma. No pedirla cuando ya está en la camilla del quirófano.',
      pronostico: 'También tiene derecho a decir que no, y a una segunda opinión.'
    },
    {
      nombre: 'Explicar y comprobar que entendió', color: '#3d6470',
      figura: 'explicar',
      definicion: 'La persona explica con sus palabras lo que se le dijo. Así se descubre lo que faltó aclarar.',
      epidemiologia: 'En una revisión de 14 estudios, pocos participantes de ensayos entendieron los riesgos y los efectos adversos.',
      clinica: '«Quiero saber si me expliqué bien. ¿Cómo se lo contaría a su familia?»',
      criterios_dx: 'Entendió si puede decir qué se le hará, para qué, qué puede salir mal y qué otras opciones hay.',
      dx_diferencial: '«¿Me entendió?» casi siempre se contesta que sí. No comprueba nada.',
      tx_medico: 'Explicar poco a poco, preguntar, corregir lo que falte y volver a preguntar. Se repite hasta que quede claro.',
      pronostico: 'El beneficio medido en cirugía es modesto: 71,4 % de comprensión contra 68,2 % sin este método.',
      algoritmo: ['Explicar una idea', 'Pedir que la cuente', 'Aclarar lo que faltó', 'Volver a preguntar']
    },
    {
      nombre: 'Qué debe llevar la carta', color: '#4a5a6b',
      figura: 'carta',
      definicion: 'La carta de consentimiento es el documento firmado con el que la persona acepta un procedimiento después de recibir información.',
      criterios_dx: 'Lleva hospital, título, lugar y fecha, acto autorizado, riesgos y beneficios, permiso para atender urgencias derivadas del acto, y nombre y firma de la persona, del médico y de dos testigos.',
      dx_diferencial: 'La autorización del ingreso no cubre todo. Cada procedimiento de alto riesgo necesita la suya.',
      tx_medico: 'Escribir el nombre exacto del procedimiento y los riesgos importantes para esta persona. Revisar que no queden espacios vacíos.',
      criterios_tips: 'No usar abreviaturas, tachaduras ni enmendaduras.',
      pronostico: 'Si su salud no le permite firmar, firma el familiar más cercano presente, el tutor o el representante legal.'
    },
    {
      nombre: 'Cuándo la carta es obligatoria', color: '#4a5a6b',
      definicion: 'La norma mexicana enumera los actos que como mínimo necesitan una carta firmada.',
      criterios_dx: 'Ingreso al hospital, cirugía mayor, anestesia general o regional, salpingoclasia y vasectomía, donación y trasplante, investigación, necropsia, procedimientos de alto riesgo y todo lo que implique mutilación.',
      dx_diferencial: 'Tomar la presión o explorar no necesita carta, pero sí explicar y pedir permiso.',
      tx_medico: 'Ante un procedimiento que consideres de alto riesgo, pedir la carta aunque no esté en la lista por su nombre.',
      pronostico: 'En una amputación u otra pérdida permanente, los dos testigos los elige la persona o quien firma por ella.'
    },
    {
      nombre: 'Valorar si puede decidir', color: '#8a6a2e',
      figura: 'capacidad',
      definicion: 'Capacidad es poder tomar esta decisión, en este momento. No es una etiqueta para siempre.',
      epidemiologia: 'En un servicio de adultos mayores de Inglaterra, 16 % necesitó una valoración. En 61 % de las valoraciones faltaba capacidad.',
      clinica: '¿Qué le pasa? ¿Qué le propusimos? ¿Qué pasaría si no se hace? ¿Por qué prefiere eso?',
      criterios_dx: 'Falta capacidad si no puede expresar una elección, no entiende su situación y sus consecuencias, o no puede razonar la decisión.',
      dx_diferencial: 'Tener delirium o demencia no basta: en ese estudio, casi 1 de cada 5 valoraciones con delirium mostró capacidad conservada.',
      tx_medico: 'Suponer que puede decidir hasta demostrar lo contrario. Hablar en un lugar tranquilo, con sus lentes y su aparato auditivo. Corregir lo reversible y repetir.',
      criterios_tips: 'No declararla incapaz porque se equivoca o rechaza lo que propones. La ley mexicana lo excluye.',
      criterios_trasplante: 'Otro médico o psiquiatría si la duda sigue.',
      algoritmo: ['¿Elige?', '¿Entiende?', '¿Reconoce las consecuencias?', '¿Razona?', 'Anotar sus palabras']
    },
    {
      nombre: 'Alguien decide en su nombre', color: '#8a6a2e',
      definicion: 'La persona no puede decidir y otra autoriza por ella. No elige lo que quiere el familiar: transmite lo que ella querría.',
      clinica: '¿Dejó algo dicho o escrito? ¿Qué le importaba? Si pudiera hablar, ¿qué nos diría?',
      criterios_dx: 'Primero cuenta lo que ella expresó antes. Después, lo que habría elegido. Si no se sabe, lo que más la beneficie.',
      dx_diferencial: 'Acompañarla no convierte a alguien en dueño de la decisión. Si ella puede decidir, no se pide permiso a la familia.',
      tx_medico: 'Autoriza el familiar que la acompaña o su representante legal. Darle la misma información que a ella y anotar su nombre y parentesco.',
      pronostico: 'Si hay tiempo, se espera a que recupere la capacidad.'
    },
    {
      nombre: 'Urgencia sin nadie que autorice', color: '#8c2e3a',
      definicion: 'La persona no puede consentir, no hay familiar ni documento previo, y esperar pone en riesgo su vida o le causaría un daño irreversible.',
      criterios_dx: 'Se cumplen las cuatro: no puede consentir, no hay voluntad anticipada, no hay quien autorice y el peligro es inminente.',
      dx_diferencial: 'Si está despierta y puede decidir, la urgencia no anula su rechazo.',
      tx_medico: 'Actuar de inmediato. En México, el reglamento pide el acuerdo de al menos dos médicos autorizados y dejarlo por escrito.',
      criterios_uci: 'No retrasar lo que le salva la vida por falta de una firma.',
      pronostico: 'Después se entrega un informe justificado al comité de ética y a la autoridad judicial.',
      algoritmo: ['Confirmar el peligro', 'Buscar familiar sin detenerse', 'Acordar entre dos médicos', 'Tratar', 'Anotar e informar']
    },
    {
      nombre: 'Niñas, niños y adolescentes', color: '#6b4a7a',
      definicion: 'Autorizan su madre, padre, tutor o representante. Pero su opinión también cuenta, según su edad.',
      clinica: 'Hablarle directo: ¿qué te han explicado?, ¿qué te preocupa?, ¿quieres hablar a solas?',
      criterios_dx: 'La ley mexicana obliga a dar apoyos adecuados a su edad para que su voluntad se tome en cuenta.',
      dx_diferencial: 'Que no firme no significa que no opine.',
      tx_medico: 'En México, en consejería sexual, quien tiene de 10 a 19 años puede elegir entrar sin su madre o padre. Debe estar presente otro miembro del personal, y su elección se anota en el formato de la norma.',
      criterios_uci: 'En peligro inmediato, y sin nadie que autorice, se atiende.',
      criterios_tips: 'No prometer secreto absoluto. Explicar desde el inicio qué tendrías que informar, por ejemplo una situación de violencia.'
    },
    {
      nombre: 'Guardar el secreto', color: '#3f6b52',
      definicion: 'No revelar a otros lo que la persona te confió ni lo que supiste al atenderla, sin su permiso.',
      epidemiologia: 'En un hospital de España se observó una falla cada 62,5 horas. El 37,9 % ocurrió en pasillos, elevadores, cafetería y otras áreas comunes.',
      criterios_dx: 'Compartir es correcto si quien recibe la información participa en su atención o si ella lo autorizó.',
      dx_diferencial: 'Trabajar en el hospital no da derecho a leer cualquier expediente.',
      tx_medico: 'Hablar en privado y en voz baja. Bloquear la computadora. Romper las listas de pacientes antes de tirarlas.',
      criterios_tips: 'No comentar casos en el elevador, en la comida ni en casa.',
      algoritmo: ['¿Participa en su atención?', '¿Ella lo autorizó?', '¿La ley lo pide?', 'Si no, no se dice']
    },
    {
      nombre: 'La familia pide información', color: '#3f6b52',
      definicion: 'Un familiar pregunta qué tiene. A veces está en la puerta, a veces llama por teléfono.',
      clinica: 'A la persona: ¿a quién puedo informar?, ¿hay algo que prefiera que no diga?',
      criterios_dx: 'Se informa a quien ella autorizó. Si no puede contestar, al familiar o representante que participa en las decisiones.',
      dx_diferencial: 'Pagar la cuenta o ser pariente cercano no da derecho automático a saberlo todo.',
      tx_medico: 'Preguntarle a ella desde el ingreso y anotar los nombres. Por teléfono, no dar datos si no puedes confirmar quién llama.',
      criterios_tips: 'No informar en el pasillo ni en la sala de espera, frente a otras familias.',
      pronostico: 'Una copia o un resumen del expediente se pide por escrito.'
    },
    {
      nombre: 'Cuándo se debe informar a la autoridad', color: '#8c2e3a',
      figura: 'excepciones',
      definicion: 'La ley obliga a romper el secreto en algunos casos. Se comparte lo necesario y solo con quien corresponde.',
      criterios_dx: 'En México, enfermedades de notificación obligatoria: a la autoridad sanitaria. Lesiones que parecen relacionadas con un delito: al Ministerio Público.',
      dx_diferencial: 'Notificar no es contarle a la familia, al jefe ni a la escuela.',
      tx_medico: 'Avisarle a la persona qué se va a informar y a quién, si no la pone en peligro. Llenar la hoja y anotarlo.',
      criterios_uci: 'De inmediato: brotes, cólera, peste, fiebre amarilla y detección de VIH. En 24 horas: por ejemplo, sarampión, tosferina, difteria y paludismo.',
      criterios_tips: 'No entregar el expediente a quien se presenta sin una solicitud escrita.',
      criterios_trasplante: 'Área jurídica del hospital si llega una orden o una solicitud de la autoridad.'
    },
    {
      nombre: 'Riesgo para otra persona: el caso del VIH', color: '#8c2e3a',
      definicion: 'Tiene VIH y no quiere que su pareja lo sepa. Chocan el secreto y la salud de alguien más.',
      clinica: '¿Qué teme que pase si se entera? ¿Ha vivido violencia? ¿Quiere que le ayudemos a decírselo?',
      criterios_dx: 'Avisar a la pareja es una de las excepciones que reconoce la ética médica, porque callar puede causarle un daño grave.',
      dx_diferencial: 'El aviso a la autoridad sanitaria es obligatorio y distinto. Informar a la pareja no es automático.',
      tx_medico: 'Primero, ayudarle a que lo diga: ofrecer acompañarlo y aclarar cómo el tratamiento protege a su pareja. Tratar y dar seguimiento.',
      criterios_tips: 'No llamar a la pareja por tu cuenta en medio de la guardia.',
      criterios_trasplante: 'Si se niega y el riesgo sigue: comité de bioética y área jurídica. Este tema no incluye la norma mexicana de VIH; consúltala antes de actuar.'
    },
    {
      nombre: 'El expediente clínico', color: '#4a5a6b',
      definicion: 'Los papeles son del hospital o del médico que los genera. La información es de la persona, que tiene derecho a protegerla.',
      criterios_dx: 'Cada nota lleva fecha, hora, nombre completo y firma de quien la escribe.',
      dx_diferencial: 'Que el expediente sea del hospital no permite negarle su información.',
      tx_medico: 'Dar siempre la información de palabra. Si pide un resumen clínico, se solicita por escrito y el hospital debe entregarlo.',
      criterios_tips: 'No escribir juicios ni burlas. La persona y un juez pueden leer la nota.',
      pronostico: 'Se conserva al menos 5 años desde el último acto médico.'
    },
    {
      nombre: 'Fotos, mensajes y redes', color: '#7a4a5a',
      definicion: 'Compartir la imagen o el caso de una persona fuera de su atención, para enseñar, publicar o pedir opinión.',
      criterios_dx: 'Para docencia, publicación o fotografías que puedan identificarla hace falta su autorización por escrito.',
      dx_diferencial: 'Quitar el nombre no basta. Un caso raro, un tatuaje, la fecha o el hospital pueden identificarla.',
      tx_medico: 'Para pedir una opinión, mandar solo lo necesario, a quien participa en la atención y por la vía que autorice el hospital.',
      criterios_tips: 'No publicar el caso el mismo día. No subir fotos, estudios con nombre ni comentarios burlones.',
      prevencion: 'Pedir el permiso escrito antes de tomar la foto. Explicar dónde se va a usar y guardar el permiso en el expediente.'
    },
    {
      nombre: 'La hoja de egreso voluntario', color: '#7a4a5a',
      definicion: 'Documento con el que la persona, o quien la representa, pide irse aunque el médico recomiende quedarse.',
      clinica: '¿Por qué quiere irse? ¿Qué tendría que cambiar para quedarse? ¿Qué entiende que puede pasar?',
      criterios_dx: 'Lleva fecha y hora, quién lo solicita, resumen clínico, medidas recomendadas, y las firmas del médico y de dos testigos.',
      dx_diferencial: 'Si está confundida, no es un egreso voluntario: primero se valora si puede decidir.',
      tx_medico: 'Explicar los riesgos y escribir sus razones. Darle una copia, receta, datos de alarma y cita.',
      criterios_tips: 'No usar la hoja como castigo ni negarle atención si regresa.',
      pronostico: 'La hoja protege al hospital y al médico, pero no sustituye la explicación ni el plan.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El consentimiento no se da una sola vez. Cambian el plan, los riesgos y la capacidad para decidir.',
    parametros: [
      'Qué entendió la persona, con sus palabras',
      'Si puede decidir hoy',
      'A quién autorizó para recibir información',
      'Quién la representa y su teléfono',
      'Carta firmada para cada procedimiento de alto riesgo',
      'Avisos obligatorios hechos y anotados'
    ],
    criterios_uci_general: 'Es urgente si la vida corre peligro y ella no puede consentir. Buscar al familiar sin detener el tratamiento. Si no hay nadie, acordarlo entre dos médicos, actuar y anotarlo.',
    criterios_tips_general: 'No tratar la firma como el objetivo. No hablar de ella frente a otros pacientes.',
    criterios_trasplante_general: 'Psiquiatría si la capacidad sigue en duda. Comité de bioética si hay desacuerdo. Área jurídica si llega una orden de la autoridad. Trabajo social si no hay familia.',
    prevencion: '<strong>Al ingreso</strong>, preguntar: ¿a quién puedo informar?, ¿quién decidiría por usted?, ¿hay algo que no quiera que se sepa? <strong>Escribir las respuestas</strong> donde todo el equipo las vea.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1]: "must be competent to understand and decide, (ii) receives a full disclosure, (iii) comprehends the disclosure, (iv) acts voluntarily, and (v) consents".
  // [2], art. 51 Bis 2: objetivos, beneficios, riesgos y alternativas; aceptar o rechazar; segunda opinión.
  'Los cinco requisitos del consentimiento': { definicion: [1], criterios_dx: [1], tx_medico: [2], pronostico: [2] },
  // [6]: "71.4% for the intervention group versus 68.2%"; "may require multiple repeated sequential explanations". [10]: 14 artículos.
  'Explicar y comprobar que entendió': { definicion: [6], epidemiologia: [10], criterios_dx: [2, 6], tx_medico: [6], pronostico: [6] },
  // [3], 4.2 y 10.1.1.1 a 10.1.1.10. [4], arts. 80 y 82.
  'Qué debe llevar la carta': { definicion: [3], criterios_dx: [3], dx_diferencial: [4], criterios_tips: [4], pronostico: [3] },
  // [3], 10.1.2 y 10.1.3. [4], art. 83.
  'Cuándo la carta es obligatoria': { definicion: [3], criterios_dx: [3], tx_medico: [3], pronostico: [4] },
  // [1]: "inability to state a preference or choice, inability to understand one's situation and its consequences, and inability to reason".
  // [7]: 140/892; 124 de 203; delirium 94/114. "importance of presuming capacity until proven otherwise". [2]: estar «en un error» no basta.
  'Valorar si puede decidir': { definicion: [7], epidemiologia: [7], criterios_dx: [1], dx_diferencial: [7], tx_medico: [7], criterios_tips: [2] },
  // [1]: "what the patient would wish in this circumstance and not what the surrogate would wish". [7]: "deferring decisions until capacity is regained".
  'Alguien decide en su nombre': { definicion: [1], criterios_dx: [1], tx_medico: [2, 4], pronostico: [7] },
  // [2], art. 51 Bis 2. [4], art. 81: "con el acuerdo de por lo menos dos de ellos".
  'Urgencia sin nadie que autorice': { definicion: [2], criterios_dx: [2, 4], tx_medico: [2, 4], criterios_uci: [2], pronostico: [2] },
  // [2], arts. 51 Bis 2 y 75. [3], 5.6. [5], 6.8.6 y 6.8.7.
  'Niñas, niños y adolescentes': { definicion: [2, 3], criterios_dx: [2], tx_medico: [5], criterios_uci: [2] },
  // [8]: "one confidentiality breach every 62.5 h"; "public areas (37.9 %)"; computadoras sin bloquear y papeles en la basura.
  'Guardar el secreto': { definicion: [1], epidemiologia: [8], criterios_dx: [1, 3], tx_medico: [8], criterios_tips: [1, 8] },
  // [3], 5.5.1 y 5.6. [8]: "it is common practice to inform family members in areas such as corridors and waiting rooms".
  'La familia pide información': { criterios_dx: [1, 3], criterios_tips: [8], pronostico: [3] },
  // [2], arts. 136 a 138. [4], art. 19, fracciones IV y V. [3], 5.6 y 10.3.
  'Cuándo se debe informar a la autoridad': { definicion: [1], criterios_dx: [2, 4], tx_medico: [3], criterios_uci: [2], criterios_tips: [3] },
  // [1]: "exceptional situations that may cause major harm to another (e.g., ... partner notification in HIV disease". [2], art. 136.
  'Riesgo para otra persona: el caso del VIH': { criterios_dx: [1], dx_diferencial: [2] },
  // [3], 5.4, 5.6 y 5.10. [4], arts. 29, 30 y 32.
  'El expediente clínico': { definicion: [3], criterios_dx: [3], tx_medico: [3, 4], pronostico: [3, 4] },
  // [3], 5.5. [9]: "anonymization is not enough to prevent the identification"; "stay away from contemporaneous posting".
  'Fotos, mensajes y redes': { criterios_dx: [3], dx_diferencial: [9], criterios_tips: [9], prevencion: [3, 9] },
  // [3], 10.2. [4], art. 79: razones, dos testigos, por duplicado y uno para el usuario.
  'La hoja de egreso voluntario': { definicion: [3], criterios_dx: [3], tx_medico: [3, 4], pronostico: [3, 4] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«Nada más fírmele aquí»', p: 'Consentimiento vacío', desc: 'Detenerse, explicar y pedir que cuente con sus palabras qué se le va a hacer.' },
  { s: '«Lo que usted diga, doctor»', p: 'Puede estar delegando o tener miedo', desc: 'Preguntar qué le preocupa y a quién quiere en la conversación. Dar una recomendación.' },
  { s: '«No le diga a mi esposo»', p: 'Secreto médico', desc: 'Se respeta. Preguntar si se siente segura en casa.' },
  { s: '«Soy su jefe, ¿qué tiene?»', p: 'Tercero sin autorización', desc: 'No se confirma ni que esté internada. Se le pide a ella que decida qué informar.' },
  { s: '«Tiene demencia, que firme el hijo»', p: 'Diagnóstico no es incapacidad', desc: 'Valorar si puede tomar esta decisión. Si puede, firma ella.' },
  { s: '«Mira qué caso tan raro, te mando la foto»', p: 'Riesgo de identificarla', desc: 'Sin autorización escrita, no se comparte fuera de su atención.' }
];

export const escalaRefs = {
  '¿Puede decidir ahora? (calculadora disponible)': [1, 2, 7],
  '¿Quién autoriza? (calculadora disponible)': [2, 4],
  '¿Puedo dar esta información? (calculadora disponible)': [1, 2, 3, 4]
};
export const escalaCalc = {
  '¿Puede decidir ahora? (calculadora disponible)': 'capacidadDecidir',
  '¿Quién autoriza? (calculadora disponible)': 'quienAutoriza',
  '¿Puedo dar esta información? (calculadora disponible)': 'compartirInformacion'
};

export const compGroups = [
  { title: 'Pedir el consentimiento', items: ['Los cinco requisitos del consentimiento', 'Explicar y comprobar que entendió', 'Qué debe llevar la carta', 'Cuándo la carta es obligatoria'] },
  { title: 'Quién decide', items: ['Valorar si puede decidir', 'Alguien decide en su nombre', 'Urgencia sin nadie que autorice', 'Niñas, niños y adolescentes'] },
  { title: 'Secreto médico', items: ['Guardar el secreto', 'La familia pide información', 'Cuándo se debe informar a la autoridad', 'Riesgo para otra persona: el caso del VIH'] },
  { title: 'Papeles e imágenes', items: ['El expediente clínico', 'Fotos, mensajes y redes', 'La hoja de egreso voluntario'] }
];

export const complicacionesIntro = 'Quince fichas: cómo pedir el consentimiento, quién decide, qué se puede contar y qué se escribe. Las reglas son las de México, y cada estado puede agregar requisitos. En otro país, revisa las de ahí.';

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
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Se empieza por suponer que la persona puede decidir. Si hay duda, cuatro preguntas la aclaran. Se valora esta decisión, hoy; mañana puede ser distinto.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Valorar la capacidad' },
  { id: 'clasificacion', label: 'Guías de decisión' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Su cuerpo y su información', color: '#3d6470', target: 'definicion' },
  branches: [
    { title: 'Consentir', sub: 'Conversar, no firmar', color: '#3d6470', target: 'complicaciones', leaves: [
      { title: 'Explicar', sub: 'Y comprobar', color: '#3d6470', target: 'complicaciones' },
      { title: 'La carta', sub: 'Qué debe llevar', color: '#4a5a6b', target: 'complicaciones' }
    ] },
    { title: 'Decidir', sub: '¿Puede ahora?', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Puede', sub: 'Decide ella', color: '#3f6b52', target: 'diagnostico' },
      { title: 'No puede', sub: 'Quién autoriza', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Peligro y nadie', sub: 'Actuar y anotar', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Guardar el secreto', sub: 'Y sus excepciones', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'Familia', sub: 'Con su permiso', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Autoridad', sub: 'Cuando la ley lo pide', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Expediente', sub: 'Y redes', color: '#7a4a5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [1, 2] };
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [2, 3, 4];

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
  'requisitos': {
    titulo: 'Cinco requisitos: si falta uno, no vale',
    fuente: 'Varkey 2021 (dibujo propio).',
    html: pila('cr', 'Los cinco requisitos del consentimiento', 'Uno: puede decidir. Dos: recibió la información. Tres: la entendió. Cuatro: es libre. Cinco: acepta.', [
      ['1. Puede decidir', 'Entiende, razona y elige', AZUL],
      ['2. Recibió la información', 'Objetivo, beneficios, riesgos y alternativas', AZUL],
      ['3. La entendió', 'La explica con sus palabras', AMBAR],
      ['4. Es libre', 'Nadie la presiona', AMBAR],
      ['5. Acepta', 'Entonces firma', VERDE]
    ])
  },
  'explicar': {
    titulo: 'Explicar, preguntar, aclarar',
    fuente: 'Seely y colaboradores 2022 (dibujo propio).',
    html: pila('ex', 'Cómo comprobar que entendió', 'Explicar una idea, pedir que la cuente con sus palabras, aclarar lo que faltó y volver a preguntar hasta que quede claro.', [
      ['Explica una idea', 'Con palabras de todos los días', AZUL],
      ['«¿Cómo se lo contaría a su familia?»', 'Pide que lo diga con sus palabras', AMBAR],
      ['¿Faltó algo?', 'Acláralo y vuelve a preguntar', ROJO],
      ['Quedó claro', 'Pasa a la siguiente idea', VERDE]
    ])
  },
  'carta': {
    titulo: 'Antes de la firma, revisa',
    fuente: 'NOM-004-SSA3-2012, numeral 10.1.1 (dibujo propio).',
    html: pila('ca', 'Lo que debe llevar la carta de consentimiento', 'Hospital, título, lugar y fecha. Acto autorizado. Riesgos y beneficios. Permiso para atender urgencias derivadas del acto. Firmas de la persona, el médico y dos testigos.', [
      ['Datos', 'Hospital, título, lugar y fecha', GRIS],
      ['Qué se autoriza', 'El nombre exacto del procedimiento', AZUL],
      ['Riesgos y beneficios', 'Los de esta persona', AMBAR],
      ['Urgencias derivadas', 'Permiso para atenderlas', ROJO],
      ['Cuatro firmas', 'La persona, el médico y dos testigos', VERDE]
    ])
  },
  'capacidad': {
    titulo: 'Cuatro preguntas para esta decisión',
    fuente: 'Varkey 2021 (dibujo propio).',
    html: pila('cd', 'Cómo valorar si puede decidir', 'Preguntar qué prefiere, qué entiende de su situación, qué pasaría si no se trata y por qué elige eso.', [
      ['¿Qué prefiere?', 'Comunica una elección', AZUL],
      ['¿Qué le pasa y qué proponemos?', 'Entiende su situación', AZUL],
      ['¿Qué pasaría si no se trata?', 'Reconoce las consecuencias', AMBAR],
      ['¿Por qué elige eso?', 'Razona, aunque tú elegirías distinto', VERDE]
    ])
  },
  'excepciones': {
    titulo: '¿A quién se le puede decir?',
    fuente: 'Ley General de Salud, NOM-004 y Reglamento de atención médica (dibujo propio).',
    html: pila('se', 'A quién se le puede dar información', 'Equipo que la atiende: sí, lo necesario. Familia: si ella lo autorizó. Autoridad: si la ley lo pide, por la vía formal. Otros: no.', [
      ['Equipo que la atiende', 'Sí, lo necesario', VERDE],
      ['Familia', 'Sí, si ella lo autorizó', AMBAR],
      ['Autoridad', 'Cuando la ley lo pide y por escrito', ROJO],
      ['Jefe, curiosos o redes', 'No', GRIS]
    ])
  }
};
