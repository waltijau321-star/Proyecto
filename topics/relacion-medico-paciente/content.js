// topics/relacion-medico-paciente/content.js - La consulta, el tratamiento que no se toma, los encuentros difíciles, los límites y el trato digno.
// El consentimiento, el rechazo informado y el secreto profesional están en `consentimiento-confidencialidad`; dar un diagnóstico
// grave, llanto e intérpretes, en `malas-noticias`.
// Fuentes (los números son los de bibliografia[]):
//   [1] Ley General de Salud, arts. 51, 51 Bis 1, 51 Bis 2, 51 Bis 3 y 54, y [2] Ley General de Responsabilidades Administrativas,
//   arts. 7 y 40. Copias en línea actualizadas al 22 de diciembre de 2026, no cotejadas con el Diario Oficial.
//   Texto o pasajes: [3], [5], [6], [7], [10], [11], [12], [13], [14], [16], [17], [18], [19], [20], [21] y [22].
//   Resumen: [4] tiempo de interrupción, [8] adherencia, [9] hipertensión en México, [15] residentes de Perú.
// Avisos sobre las fuentes:
//   - Casi todo es observacional o consejo de expertos. En [23], el conjunto de ensayos sobre comunicación y adherencia no llegó a ser
//     significativo; por eso la ficha habla de asociación.
//   - [16] y [17] son textos de Australia y Malasia. Para regalos en hospital público manda la ley mexicana [2].
//   - Las frases en español son propuesta del autor. No son citas.

export const meta = {
  id: 'relacion-medico-paciente',
  titulo: 'Relación médico-paciente',
  accent: '#2f6b6b'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>relación médico-paciente</strong> es el trato que permite que una persona te cuente lo que le pasa, entienda qué tiene y decida contigo.</p>
<p style="margin:0 0 14px;">No depende de caer bien. Depende de <strong>escuchar, explicar claro, decidir juntos y respetar límites</strong>. Todo eso se aprende.</p>
<p style="margin:0;">Su efecto en la salud es pequeño, pero real. Y no cuesta más que atención.</p>
<p style="margin:14px 0 0;">Lo clínico y lo ético sirven en cualquier lugar. <strong>Las leyes y normas citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [3, 10];

export const bibliografia = [
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, artículos 51, 51 Bis 1, 51 Bis 2, 51 Bis 3 y 54. Texto actualizado al 22 de diciembre de 2026. México.',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Responsabilidades Administrativas, artículos 7 y 40. Texto actualizado al 22 de diciembre de 2026. México.',
  'King A, Hoppe RB. "Best Practice" for Patient-Centered Communication: A Narrative Review. J Grad Med Educ. 2013;5(3):385-393. doi:10.4300/JGME-D-13-00072.1',
  'Singh Ospina N, Phillips KA, Rodriguez-Gutierrez R, Castaneda-Guarderas A, Gionfriddo MR, Branda ME, et al. Eliciting the Patient\'s Agenda- Secondary Analysis of Recorded Clinical Encounters. J Gen Intern Med. 2019;34(1):36-40. doi:10.1007/s11606-018-4540-5',
  'Mechúrová B, Pomichálková Š, Šefranková J, Loučka M. Building Trust in a Newly Established Physician-Patient Relationship: A Scoping Review. Health Expect. 2026;29(4):e70788. doi:10.1111/hex.70788',
  'Elwyn G, Durand MA, Song J, Aarts J, Barr PJ, Berger Z, et al. A three-talk model for shared decision making: multistage consultation process. BMJ. 2017;359:j4891. doi:10.1136/bmj.j4891',
  'Talevski J, Wong Shee A, Rasmussen B, Kemp G, Beauchamp A. Teach-back: A systematic review of implementation and impacts. PLoS One. 2020;15(4):e0231350. doi:10.1371/journal.pone.0231350',
  'Zolnierek KB, Dimatteo MR. Physician communication and patient adherence to treatment: a meta-analysis. Med Care. 2009;47(8):826-834. doi:10.1097/MLR.0b013e31819a5acc',
  'Peña-Valenzuela AN, Ruiz-Cervantes W, Barrios-Olán C, Chávez-Aguilasocho AI. Relación médico-paciente y adherencia terapéutica en pacientes con hipertensión arterial. Rev Med Inst Mex Seguro Soc. 2023;61(1):55-60.',
  'Kelley JM, Kraft-Todd G, Schapira L, Kossowsky J, Riess H. The influence of the patient-clinician relationship on healthcare outcomes: a systematic review and meta-analysis of randomized controlled trials. PLoS One. 2014;9(4):e94207. doi:10.1371/journal.pone.0094207',
  'Pereira Gray DJ, Sidaway-Lee K, White E, Thorne A, Evans PH. Continuity of care with doctors-a matter of life and death? A systematic review of continuity of care and mortality. BMJ Open. 2018;8(6):e021161. doi:10.1136/bmjopen-2017-021161',
  'Smith AC, Patterson DK, Holmes EG. Difficult Patient Behaviors in the Hospital Setting: A Narrative Review. J Gen Intern Med. 2026;41(6):1628-1633. doi:10.1007/s11606-025-10078-8',
  'Seiyad H, Nimako J, Singh B, Lyver B, Villavicencio S, Anderson M, et al. Verbal de-escalation techniques for the prevention and management of workplace violence in healthcare: a systematic review. Front Psychiatry. 2026;17:1819502. doi:10.3389/fpsyt.2026.1819502',
  'Caruso R, Toffanin T, Folesani F, Biancosino B, Romagnolo F, Riba MB, et al. Violence Against Physicians in the Workplace: Trends, Causes, Consequences, and Strategies for Intervention. Curr Psychiatry Rep. 2022;24(12):911-924. doi:10.1007/s11920-022-01398-1',
  'Nieto-Gutierrez W, Toro-Huamanchumo CJ, Taype-Rondan A, Timaná-Ruiz R, Alva Diaz C, Jumpa-Armas D, et al. Workplace violence by specialty among Peruvian medical residents. PLoS One. 2018;13(11):e0207769. doi:10.1371/journal.pone.0207769',
  'Lampe L, Hitching R, Hammond TE, Park J, Rich D. Being a \'good\' doctor: Understanding and managing professional boundaries is challenging and can lead to stress and burnout. Australas Psychiatry. 2023;31(6):764-767. doi:10.1177/10398562231191662',
  'Zolkefli Y. Healthcare Dilemma Towards Gift Giving by Patients. Malays J Med Sci. 2021;28(5):137-141. doi:10.21315/mjms2021.28.5.14',
  'Alhamdan MR, Aloudah NM, Alrajhi S. Examining Physicians\' Approaches to Treating Relatives in Primary Health Care Centers: Insights from a Qualitative Study. Healthcare (Basel). 2024;12(20):2021. doi:10.3390/healthcare12202021',
  'Vukušić Rukavina T, Viskić J, Machala Poplašen L, Relić D, Marelić M, Jokic D, et al. Dangers and Benefits of Social Media on E-Professionalism of Health Care Professionals: Scoping Review. J Med Internet Res. 2021;23(11):e25770. doi:10.2196/25770',
  'Himmelstein G, Bates D, Zhou L. Examination of Stigmatizing Language in the Electronic Health Record. JAMA Netw Open. 2022;5(1):e2144967. doi:10.1001/jamanetworkopen.2021.44967',
  'Chacon-Acevedo K, Castillo AM, Castro-Muñoz JA, Rojas YF, Bermudez-Rodriguez A, Rojas-Gómez AM. Implicit Bias in Health Professionals: A Scoping Review. Int J Environ Res Public Health. 2026;23(7):840. doi:10.3390/ijerph23070840',
  'Arruda RM, Ayoub IA, Nunes R, Azevedo Neto RS, Nunes MDPT. Consulting "Dr. Google": how the digital search for internet health information influences doctor-patient relationship. Cad Saude Publica. 2025;41(7):e00153623. doi:10.1590/0102-311XEN153623',
  'Keshtkar L, Ahmed S, Mohan S, Kulshrestha H, Nockels K, Harrell C, et al. Examining the relationship between healthcare practitioners\' communication and patient adherence to treatment: a systematic review. BMC Health Serv Res. 2026;26(1):458. doi:10.1186/s12913-026-14359-8'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'La relación va bien',
      tituloB: 'Algo falla',
      compensada: 'Pregunta, te corrige, cuenta lo que no hizo y sabe qué sigue.',
      descompensada: 'Dice que sí a todo, contesta corto, no vuelve o se queja con otros. Detente y pregunta qué pasó.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Qué le trae hoy? ¿Algo más?', interpretacion: 'Saca todos los motivos antes de escoger uno.', cutoff: 'Al empezar' },
      { metodo: '¿Qué cree que lo está causando?', interpretacion: 'Muestra sus miedos y lo que ya probó.', cutoff: 'Antes de explicar' },
      { metodo: '¿Qué es lo más importante para usted?', interpretacion: 'Decide entre opciones razonables.', cutoff: 'Al decidir' },
      { metodo: '¿Cuántas veces a la semana se le olvida la pastilla?', interpretacion: 'Da permiso de decir la verdad.', cutoff: 'Al revisar tratamiento' },
      { metodo: '¿Cómo se lo va a explicar a su familia?', interpretacion: 'Comprueba lo que entendió.', cutoff: 'Antes de despedirse' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Un «paciente difícil» casi siempre es un <strong>encuentro difícil</strong>: miedo, dolor, espera larga, un malentendido o el cansancio del propio médico.',
    escalas: [
      { nombre: 'Revisa tu consulta (calculadora disponible)', componentes: 'Saludo · escucha · motivos · explicación · decisión · cierre', formula: 'Sin puntaje: es una lista.', interpretacion: 'Muestra qué faltó antes de que la persona salga.' },
      { nombre: 'Encuentro difícil (calculadora disponible)', componentes: 'La situación que tienes enfrente', formula: 'Sin puntaje.', interpretacion: 'Propone una frase, qué hacer y qué evitar.' },
      { nombre: '¿Dónde está el límite? (calculadora disponible)', componentes: 'La situación · si trabajas en una institución pública', formula: 'Sin puntaje.', interpretacion: 'Dice si conviene aceptar, pensarlo o decir que no, y cómo decirlo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Empezar bien la consulta', color: '#2f6b6b',
      figura: 'consulta',
      definicion: 'Los primeros dos minutos marcan el resto.',
      clinica: '«Buenos días, soy el doctor Peña, residente de Medicina Interna. ¿Cómo le gusta que le diga?»',
      criterios_dx: 'Buen inicio: saludaste, dijiste quién eres, la miraste y preguntaste el motivo antes de abrir la computadora.',
      tx_medico: 'Leer el expediente antes de entrar. Sentarte. Decir cuánto tiempo tienen y ponerse de acuerdo en qué ver hoy.',
      criterios_tips: 'No decirle «madre», «abuelito» ni el número de cama.'
    },
    {
      nombre: 'Escuchar sin interrumpir', color: '#2f6b6b',
      definicion: 'La mayoría termina de explicar su motivo en segundos, si la dejan.',
      epidemiologia: 'En 112 consultas grabadas, solo en 36 % se preguntó el motivo. De esas, en 67 % el médico interrumpió, con una mediana de 11 segundos. Sin interrupción, la gente tardó 6 segundos.',
      clinica: '«Cuénteme.» <em>Silencio.</em> «¿Qué más?» «¿Algo más que quiera que veamos hoy?»',
      criterios_dx: 'Escuchaste si puedes decir en una frase a qué vino y qué le preocupa.',
      tx_medico: 'Pregunta abierta, silencio y resumen: «Entonces le duele desde ayer y teme que sea el corazón, ¿es así?».',
      criterios_tips: 'No teclear mientras cuenta algo que le duele.'
    },
    {
      nombre: 'Explicar y comprobar que entendió', color: '#2f6b6b',
      figura: 'explicar',
      definicion: 'Pocas ideas, palabras de todos los días y que ella te lo cuente de vuelta.',
      epidemiologia: 'Menos de la mitad de lo que se dice sobre medicinas y dieta se recuerda bien.',
      clinica: '«Quiero saber si me expliqué bien. ¿Cómo se va a tomar la pastilla?»',
      criterios_dx: 'Entendió si puede decir qué tiene, qué va a hacer y cuándo debe volver.',
      dx_diferencial: '«¿Me entendió?» no sirve: casi todos contestan que sí.',
      tx_medico: 'Tres ideas como máximo. Si algo salió mal, explicarlo de otra forma y volver a preguntar. Dejarlo por escrito.',
      criterios_tips: 'No usar siglas. «Su FEVI está en 30» no dice nada.'
    },
    {
      nombre: 'Decidir juntos', color: '#2f6b6b',
      figura: 'decidir',
      definicion: 'Tú sabes de la enfermedad. La persona sabe de su vida. Se necesitan las dos cosas.',
      clinica: '«Hay dos caminos y los dos son razonables. Le cuento cada uno y vemos cuál le acomoda.»',
      criterios_dx: 'Se decidió en conjunto si conoció las opciones, con beneficios y daños, y dijo qué le importa.',
      dx_diferencial: 'No es «haga lo que usted quiera». Puede pedir tu opinión, y la das.',
      tx_medico: 'Decir que hay opciones. Comparar con números sencillos: «de cada 100 personas, 5…». Decidir según lo que valora.',
      criterios_tips: 'No ofrecer opciones que no le sirven solo por completar la lista.',
      pronostico: 'En México tiene derecho a información suficiente, clara, oportuna y veraz, y a decidir libremente.'
    },
    {
      nombre: 'Ganar confianza desde la primera vez', color: '#2f6b6b',
      definicion: 'Se confía en quien parece preparado, explica y trata bien.',
      epidemiologia: 'En una revisión de 22 estudios, 18 asociaron ver al mismo médico con menor mortalidad. No prueba causa.',
      criterios_dx: 'La confianza baja si no hay espacio para preguntar, si se siente prisa o si hay palabras que ofenden.',
      tx_medico: 'Explicar por qué pides cada estudio y qué salió, no solo «todo bien». Despedirte con un plan y la puerta abierta para volver.',
      criterios_tips: 'No prometer lo que el hospital no tiene. Decirlo desde el principio evita el enojo.',
      pronostico: 'Si algo salió mal, una disculpa clara ayuda a recuperarla.'
    },
    {
      nombre: 'No sigue el tratamiento', color: '#8a6a2e',
      figura: 'adherencia',
      definicion: 'Casi siempre hay una razón: dinero, efectos molestos, olvido, miedo o que no entendió.',
      epidemiologia: 'En 289 personas con hipertensión de una unidad familiar en México, 57 % seguía su tratamiento. Una buena relación casi duplicó esa probabilidad.',
      clinica: '«A casi todos se nos olvidan las pastillas. ¿A usted, como cuántas veces por semana?»',
      criterios_dx: 'Encontraste la causa si puedes decir qué toma, qué dejó y por qué.',
      dx_diferencial: 'Descarta que no haya surtido la receta, delirium, depresión o que no lea bien. A veces dice que sí la toma por vergüenza.',
      tx_medico: 'Preguntar sin juzgar. Quitar lo que sobra, bajar el número de tomas, tratar el efecto molesto y acordar algo que sí pueda hacer.',
      criterios_tips: 'No regañar ni asustar. La próxima vez no te lo contará.',
      pronostico: 'Hay asociación entre comunicar mejor y seguir el tratamiento. Los ensayos aún no lo confirman con certeza.'
    },
    {
      nombre: 'Trae información de internet', color: '#8a6a2e',
      definicion: 'Buscar no es desconfiar. Muchos lo hacen y pocos se atreven a decirlo.',
      epidemiologia: 'En un hospital de Brasil, 86 % de los pacientes con internet buscaba temas de salud. Solo una cuarta parte confiaba en lo que leía.',
      clinica: '«Qué bueno que lo trae. ¿Qué fue lo que más le preocupó?»',
      criterios_dx: 'Averigua qué busca: una opinión, un estudio, otra medicina o que le quites un miedo.',
      tx_medico: 'Verlo juntos, decir qué es cierto y qué no aplica a su caso, y recomendar un sitio confiable.',
      criterios_tips: 'No burlarte ni tomarlo como un reto a tu autoridad.'
    },
    {
      nombre: 'Exige algo que no necesita', color: '#8a6a2e',
      definicion: 'Detrás de «quiero una resonancia» suele haber un miedo concreto.',
      clinica: '«¿Qué le preocupa que encontremos?» «Entiendo. Hoy no se la recomiendo, y le explico por qué.»',
      criterios_dx: 'Ya puedes responder si sabes qué espera y qué cree que pasará sin eso.',
      tx_medico: 'Reconocer la preocupación, decir la razón del no y ofrecer algo a cambio: revisión, fecha de control y señales de alarma.',
      dx_diferencial: 'A veces tiene razón. Vuelve a revisar el caso antes de negarte.',
      criterios_tips: 'No pedir un estudio inútil para terminar rápido.'
    },
    {
      nombre: 'Grita o insulta', color: '#8c2e3a',
      figura: 'escalada',
      definicion: 'Suele ser miedo, dolor o sensación de no tener control. Se baja la tensión antes de discutir el problema.',
      epidemiologia: 'En una encuesta a 1054 residentes de Perú, 34 % había sufrido violencia de pacientes o familiares.',
      clinica: '«Quiero ayudarle. Cuando grita no alcanzo a entenderle. ¿Nos sentamos?»',
      criterios_dx: 'Distingue enojo, que se puede hablar, de amenaza, que obliga a salir.',
      dx_diferencial: 'Agitación por delirium, hipoxia, hipoglucemia, abstinencia o dolor sin tratar.',
      tx_medico: 'Voz baja y lenta, manos visibles, distancia. Escuchar completo, ofrecer dos opciones y poner un límite claro.',
      criterios_uci: 'Si hay amenaza, golpes o un arma: sal, pide ayuda a seguridad y avisa. No lo detengas tú solo.',
      criterios_tips: 'No decir «cálmese», no tocarlo ni cerrarle el paso.',
      pronostico: 'Ya en calma, hablar de lo ocurrido y de lo que se espera. Reportar el incidente.'
    },
    {
      nombre: 'Divide al equipo', color: '#8c2e3a',
      definicion: '«Usted sí es buen doctor, no como la enfermera de la noche.» Para esa persona, unos son buenos y otros malos.',
      criterios_dx: 'Sospéchalo si el equipo discute entre sí por un mismo paciente o si te sientes su único salvador.',
      dx_diferencial: 'Primero revisa si la queja es cierta. Puede haber maltrato real.',
      tx_medico: 'Reunir a todos, acordar un solo plan y decírselo juntos. Mismas reglas en cada turno.',
      criterios_tips: 'No hablar mal de un compañero ni hacer excepciones a escondidas.'
    },
    {
      nombre: 'Depende mucho de ti', color: '#8c2e3a',
      definicion: 'Pide verte a cada rato, no decide nada sin ti y teme que lo dejes.',
      clinica: '«Voy a verlo todos los días a las once. Lo que no sea urgente, lo juntamos para esa hora.»',
      criterios_dx: 'Piensa en esto si las llamadas aumentan aunque su salud esté estable.',
      tx_medico: 'Calidez y horario fijo. Dar opciones pequeñas para que él decida. Sumar a familia, trabajo social o psicología.',
      criterios_tips: 'No desaparecer: aumenta el miedo. Tampoco dar tu teléfono personal.'
    },
    {
      nombre: 'Cuando a ti te cae mal', color: '#8c2e3a',
      definicion: 'Sentir enojo o rechazo es humano. El riesgo es atender peor sin darte cuenta.',
      epidemiologia: 'En un estudio, lo que mejor predijo un encuentro difícil fue el médico, no el paciente.',
      criterios_dx: 'Señales: evitas pasar a verlo, exploras de prisa, le contestas seco o quieres castigarlo.',
      dx_diferencial: 'También es alerta quererlo demasiado y darle un trato que no das a otros.',
      tx_medico: 'Ponerle nombre a lo que sientes, tomar aire antes de entrar y seguir la misma lista que con cualquiera. Comentarlo con un colega.',
      criterios_trasplante: 'Tu adscrito, si no puedes ser justo. Él decide si conviene cambiar de médico.'
    },
    {
      nombre: 'Regalos', color: '#5a4a7d',
      figura: 'limites',
      definicion: 'Un dulce puede ser cariño. Un regalo caro puede comprar un favor, aunque nadie lo diga.',
      criterios_dx: 'Pregúntate: ¿cuánto vale?, ¿cuándo lo da?, ¿qué espera?, ¿lo contaría frente al jefe de servicio?',
      dx_diferencial: 'En México, en hospital público (IMSS, ISSSTE, Secretaría de Salud) la ley prohíbe aceptar regalos. No depende del precio.',
      tx_medico: 'Agradecer el gesto y explicar la regla: «Me alegra mucho, pero no puedo recibirlo. Una carta al hospital nos ayuda más».',
      criterios_uci: 'Si eres servidor público y ya te lo dejaron, informa de inmediato al Órgano Interno de Control y entrégalo.',
      criterios_tips: 'No aceptar dinero ni regalos a mitad del tratamiento.',
      pronostico: 'Residentes y estudiantes: sigan la misma regla que su hospital.'
    },
    {
      nombre: 'Redes sociales y mensajes', color: '#5a4a7d',
      definicion: 'Lo que publicas y contestas también es parte de la relación.',
      criterios_dx: 'Hay problema si la persona, su familia o un colega podría reconocer el caso, aunque quites el nombre.',
      tx_medico: 'Cuentas personal y profesional separadas. No agregar pacientes a la personal. Para dudas médicas, el canal del hospital o una cita.',
      dx_diferencial: 'El permiso para tomar una foto clínica no es permiso para publicarla.',
      criterios_tips: 'No subir fotos de guardia con pacientes, estudios o pantallas al fondo.'
    },
    {
      nombre: 'Atender a familiares y amigos', color: '#5a4a7d',
      definicion: 'Es difícil ser objetivo con quien quieres. Se omiten preguntas incómodas y nadie lo anota.',
      clinica: '«Te quiero ayudar bien. Te acompaño a que te vea alguien que te revise completo.»',
      criterios_dx: 'Pregúntate: ¿podría interrogarlo y explorarlo a fondo?, ¿respondo por lo que decida?, ¿traerá pleitos en la familia?',
      tx_medico: 'Orientar, explicar y ayudar a conseguir cita. El tratamiento lo lleva su médico.',
      criterios_uci: 'En una urgencia, atiende. Pasa el caso en cuanto llegue otro médico.',
      criterios_tips: 'No recetar por mensaje ni cambiar lo que indicó otro colega sin hablar con él.'
    },
    {
      nombre: 'Coqueteo y contacto físico', color: '#5a4a7d',
      definicion: 'La relación no es entre iguales: tú tienes información, poder y acceso a su cuerpo. No hay lugar para lo romántico.',
      clinica: '«Le agradezco, pero soy su médico y solo eso. Sigamos con su tratamiento.»',
      criterios_dx: 'Alerta: preguntas personales que aumentan, citas fuera de hora o que hagas por alguien lo que no haces por otros.',
      dx_diferencial: 'Una mano en el hombro en un duelo puede consolar. Con alguien que coquetea, no.',
      tx_medico: 'Marcar el límite con amabilidad. Pedir que alguien más esté presente al explorar. Anotarlo y contarle a tu adscrito.',
      criterios_tips: 'No contar tu vida privada, salvo que le sirva a la persona.'
    },
    {
      nombre: 'Palabras que marcan en el expediente', color: '#3f6b52',
      figura: 'palabras',
      definicion: 'La nota la leen otros médicos y también el paciente. Una etiqueta viaja más que el diagnóstico.',
      epidemiologia: 'En 48 651 notas de ingreso de un hospital de Estados Unidos, 2,5 % tenía palabras que estigmatizan. En diabetes, 6,9 %.',
      criterios_dx: 'Prueba rápida: ¿lo escribirías si el paciente la leyera frente a ti?',
      tx_medico: 'Escribir el hecho y la causa: «Suspendió insulina hace 5 días porque no pudo comprarla».',
      criterios_tips: 'No poner «incumplido», «conflictivo», «adicto» ni «se rehúsa».'
    },
    {
      nombre: 'Prejuicios que no notamos', color: '#3f6b52',
      definicion: 'Son ideas automáticas sobre peso, origen, género, edad o pobreza. Cambian a quién le creemos el dolor.',
      epidemiologia: 'Se han asociado con dolor poco tratado, enfermedad cardiaca que pasa inadvertida en mujeres y personas con obesidad que dejan de acudir.',
      criterios_dx: 'Hazte esta pregunta: ¿haría lo mismo si fuera mi colega?',
      tx_medico: 'Usar el mismo protocolo para todos. Buscar otro diagnóstico antes de atribuirlo al peso, a los nervios o a la edad.',
      criterios_trasplante: 'Trabajo social e intérprete si la barrera es el dinero, la distancia o la lengua.',
      criterios_tips: 'No reír los chistes sobre pacientes en el pase de visita.',
      pronostico: 'En México, el trato respetuoso y digno es un derecho por ley.'
    },
    {
      nombre: 'Quiere otra opinión o quejarse', color: '#3f6b52',
      definicion: 'Las dos cosas son un derecho, no una ofensa.',
      clinica: '«Me parece bien. Le preparo un resumen para que se lo lleve.»',
      criterios_dx: 'En México, en servicios públicos, la ley pide dar facilidades para la segunda opinión y atender las quejas.',
      tx_medico: 'Escuchar, corregir lo que esté en tus manos y explicar la ruta: atención al usuario del hospital y, si no se resuelve, CONAMED o la comisión de su estado.',
      criterios_tips: 'No tratarlo distinto después ni retrasar sus papeles.',
      pronostico: 'Los médicos con más demandas también reciben más quejas por cómo se comunican.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La confianza se cuida en cada visita, sobre todo cuando cambian los turnos.',
    parametros: [
      'Cómo le gusta que le digan',
      'Qué le preocupa más',
      'Qué entendió del plan',
      'Qué se acordó y qué no quiso',
      'Barreras: dinero, distancia, lengua, vista u oído',
      'Persona de confianza y a quién se puede informar'
    ],
    criterios_uci_general: 'Amenazas o agresión: primero la seguridad de todos.',
    criterios_tips_general: 'No discutir el caso en la cama como si la persona no estuviera. No dar planes distintos en cada turno.',
    criterios_trasplante_general: 'Trabajo social por dinero o traslado. Psicología o psiquiatría si hay mucho sufrimiento. Tu adscrito si la relación se rompió.',
    prevencion: '<strong>Al entrar</strong>, preséntate y siéntate. <strong>Al salir</strong>, pregunta «¿qué duda le quedó?», en lugar de «¿tiene dudas?».'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [3], tabla 3: "Greet the patient appropriately; maintain eye contact". [5]: saludo, posture, médico preparado; computadora baja la confianza; avisar el tiempo.
  'Empezar bien la consulta': { criterios_dx: [3, 5], tx_medico: [5] },
  // [4]: 40 de 112 (36 %), 27 de 40 (67 %), 11 s y 6 s. [3]: "allow patient to complete responses", "full set of concerns".
  'Escuchar sin interrumpir': { definicion: [4], epidemiologia: [4], criterios_dx: [3], tx_medico: [3], criterios_tips: [5] },
  // [7]: "asking patients to explain in their own words"; "less than half the information provided about medication and diet is accurately recalled".
  'Explicar y comprobar que entendió': { definicion: [3, 7], epidemiologia: [7], clinica: [7], criterios_dx: [7], tx_medico: [3, 7], criterios_tips: [3] },
  // [6]: "team talk", "option talk", "decision talk"; risk communication; informed preferences. [1], arts. 51 Bis 1 y 51 Bis 2.
  'Decidir juntos': { definicion: [6], criterios_dx: [6], dx_diferencial: [5], tx_medico: [6], pronostico: [1] },
  // [5], tabla 2 y 3.1.2. [11]: 18 de 22 estudios (81.8 %).
  'Ganar confianza desde la primera vez': { definicion: [5], epidemiologia: [11], criterios_dx: [5], tx_medico: [5], criterios_tips: [5], pronostico: [5] },
  // [12], False compliance: "How often do you miss your medication dosages?"; vergüenza, efectos adversos. [9]: 57 %, OR 1,92. [8] y [23]: asociación.
  'No sigue el tratamiento': { definicion: [12], epidemiologia: [9], clinica: [12], criterios_dx: [12], dx_diferencial: [12], tx_medico: [12], pronostico: [8, 23] },
  // [22]: 85,6 % de internautas; 24,5 % confía; motivos: opinión 62 %, estudio 51,1 %, tratamiento 33,7 %; piden fuentes confiables.
  'Trae información de internet': { definicion: [22], epidemiologia: [22], criterios_dx: [22], tx_medico: [22], criterios_tips: [22] },
  // [5]: "actively enquire about patients' expectations and clearly communicate healthcare limitations". [13]: técnica 7, negociación.
  'Exige algo que no necesita': { criterios_dx: [5], tx_medico: [5, 13] },
  // [12], Acting out: hablar bajo, "I am unable to hear you when you are yelling", salir, seguridad. [13]: diez técnicas. [15]: 34,4 %.
  'Grita o insulta': { definicion: [12], epidemiologia: [15], clinica: [12], criterios_dx: [12], tx_medico: [12, 13], criterios_uci: [12], pronostico: [12, 13] },
  // [12], Splitting: "multidisciplinary team meeting", "consistent approach"; "good provider may feel special".
  'Divide al equipo': { definicion: [12], criterios_dx: [12], tx_medico: [12] },
  // [12], Dependence: opciones, límites de cuánto y cada cuándo, otras redes de apoyo; alejarse aumenta la conducta.
  'Depende mucho de ti': { definicion: [12], clinica: [12], criterios_dx: [12], tx_medico: [12], criterios_tips: [12] },
  // [12]: "the greatest predictor of experiencing a difficult patient encounter was the physician"; contratransferencia negativa y positiva.
  'Cuando a ti te cae mal': { definicion: [12], epidemiologia: [12], criterios_dx: [12], dx_diferencial: [12], tx_medico: [12] },
  // [2], art. 7, fr. II: "ni buscar o aceptar compensaciones, prestaciones, dádivas, obsequios o regalos"; art. 40: informar y entregar. [17]: tipos y momento.
  'Regalos': { definicion: [16, 17], criterios_dx: [17], dx_diferencial: [2], tx_medico: [17], criterios_uci: [2], criterios_tips: [2, 17] },
  // [19]: cinco peligros; cuentas separadas; "Friending a patient is generally not acceptable"; solo 5 % pidió permiso. [16]: amistad en redes.
  'Redes sociales y mensajes': { criterios_dx: [19], tx_medico: [16, 19], dx_diferencial: [19] },
  // [18]: "Can I undertake an intimate history and exam if needed?", conflicto familiar, responsabilidad; referir a su médico.
  'Atender a familiares y amigos': { criterios_dx: [18], tx_medico: [18], criterios_tips: [18] },
  // [12], Boundary crossing: reafirmar el límite, no contacto con quien coquetea, supervisión de un colega. [16]: poder desigual y pendiente resbaladiza.
  'Coqueteo y contacto físico': { definicion: [16], clinica: [12], criterios_dx: [12, 16], dx_diferencial: [12], tx_medico: [12], criterios_tips: [12, 16] },
  // [20]: 1197 de 48 651 (2,5 %), 599 (6,9 %) en diabetes; "noncompliant"; el paciente lee su expediente.
  'Palabras que marcan en el expediente': { definicion: [20], epidemiologia: [20], criterios_dx: [20], tx_medico: [20], criterios_tips: [20] },
  // [21]: "Racial and ethnic bias ... undertreated pain"; peso y evitar la atención; género y enfermedad cardiovascular. [1], art. 51.
  'Prejuicios que no notamos': { definicion: [21], epidemiologia: [21], criterios_dx: [21], tx_medico: [21], pronostico: [1] },
  // [1], arts. 51 Bis 2 (segunda opinión), 51 Bis 3 y 54 (quejas). [3]: quejas de comunicación y demandas.
  'Quiere otra opinión o quejarse': { definicion: [1], criterios_dx: [1], tx_medico: [1], pronostico: [3] }
};

export const estigmasTitulo = 'Frases que conviene cambiar';
export const estigmas = [
  { s: '«¿Por qué no se tomó la medicina?»', p: 'Suena a regaño', desc: 'Mejor: «¿Qué le ha complicado tomarla?».' },
  { s: '«Tiene que hacerme caso»', p: 'No es obediencia', desc: 'Mejor: «¿Qué parte sí podría hacer esta semana?».' },
  { s: '«Todo salió normal»', p: 'No explica nada', desc: 'Mejor: «Su riñón y su azúcar están bien. Falta ver la anemia».' },
  { s: '«Es de los nervios»', p: 'Cierra la búsqueda', desc: 'Mejor: «El dolor es real. Vamos a ver qué lo provoca».' },
  { s: '«Son las reglas»', p: 'Aumenta el enojo', desc: 'Mejor: «No puedo hacer eso. Lo que sí puedo es…».' },
  { s: '«El diabético de la 12»', p: 'La persona no es su enfermedad', desc: 'Mejor: «El señor Ramírez, que tiene diabetes».' }
];

export const escalaRefs = {
  'Revisa tu consulta (calculadora disponible)': [3, 7],
  'Encuentro difícil (calculadora disponible)': [12, 13],
  '¿Dónde está el límite? (calculadora disponible)': [2, 12, 16]
};
export const escalaCalc = {
  'Revisa tu consulta (calculadora disponible)': 'revisarConsulta',
  'Encuentro difícil (calculadora disponible)': 'encuentroDificil',
  '¿Dónde está el límite? (calculadora disponible)': 'dondeLimite'
};

export const compGroups = [
  { title: 'La consulta', items: ['Empezar bien la consulta', 'Escuchar sin interrumpir', 'Explicar y comprobar que entendió', 'Decidir juntos', 'Ganar confianza desde la primera vez'] },
  { title: 'El tratamiento', items: ['No sigue el tratamiento', 'Trae información de internet', 'Exige algo que no necesita'] },
  { title: 'Encuentros difíciles', items: ['Grita o insulta', 'Divide al equipo', 'Depende mucho de ti', 'Cuando a ti te cae mal'] },
  { title: 'Límites', items: ['Regalos', 'Redes sociales y mensajes', 'Atender a familiares y amigos', 'Coqueteo y contacto físico'] },
  { title: 'Trato digno', items: ['Palabras que marcan en el expediente', 'Prejuicios que no notamos', 'Quiere otra opinión o quejarse'] }
];

export const complicacionesIntro = 'Diecinueve fichas breves para la consulta, el piso y la guardia.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Cómo decirlo',
  criterios_dx: 'Cómo darte cuenta',
  laboratorio: 'Mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo actuar de inmediato',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Para recordar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué anotar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Cinco preguntas que caben en cualquier consulta, incluso con prisa.';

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
  root: { title: 'Tengo un paciente enfrente', color: '#2f6b6b', target: 'definicion' },
  branches: [
    { title: 'La consulta', sub: 'Escuchar y explicar', color: '#2f6b6b', target: 'diagnostico', leaves: [
      { title: '¿A qué vino?', sub: 'Sin interrumpir', color: '#2f6b6b', target: 'diagnostico' },
      { title: '¿Qué entendió?', sub: 'Con sus palabras', color: '#2f6b6b', target: 'clasificacion' }
    ] },
    { title: 'Se complicó', sub: 'Primero la causa', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'No toma la medicina', sub: 'Buscar la razón', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Grita o insulta', sub: 'Seguridad y calma', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Límites y respeto', sub: 'Igual para todos', color: '#5a4a7d', target: 'complicaciones', leaves: [
      { title: 'Regalos y redes', sub: 'Qué se puede y qué no', color: '#5a4a7d', target: 'clasificacion' },
      { title: 'Trato digno', sub: 'Es un derecho', color: '#3f6b52', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [3, 6, 7, 12] };
export const clasificacionCite = [12, 14];
export const seguimientoCite = [3, 5];

// Figuras: dibujo propio, 480 de ancho para que en el teléfono el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2f6b6b', MORADO = '#5a4a7d';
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
const cambio = (y, a, b, c) => `
  <text x="12" y="${y}" font-size="13" fill="var(--ink-dim)">En lugar de</text>
  <text x="108" y="${y}" font-size="15" fill="${ROJO}" text-decoration="line-through">${a}</text>
  <rect x="6" y="${y + 10}" width="468" height="${c ? 48 : 32}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y + 10}" width="5" height="${c ? 48 : 32}" rx="2" fill="${VERDE}"/>
  <text x="22" y="${y + 31}" font-size="14.5" fill="var(--ink)">${b}</text>${c ? `
  <text x="22" y="${y + 49}" font-size="14.5" fill="var(--ink)">${c}</text>` : ''}`;

export const figuras = {
  'consulta': {
    titulo: 'La consulta en seis pasos',
    fuente: 'King y Hoppe 2013 (dibujo propio).',
    html: pila('rc', 'Los seis pasos de una consulta', 'Saludar, escuchar, juntar los motivos, explicar, decidir y cerrar con un plan.', [
      ['1. Saluda y preséntate', 'Nombre, puesto y mirada', AZUL],
      ['2. Escucha completo', '«Cuénteme»', AZUL],
      ['3. Junta los motivos', '«¿Algo más que quiera ver hoy?»', AZUL],
      ['4. Explica sin siglas', 'Tres ideas como máximo', AMBAR],
      ['5. Decidan juntos', '«¿Qué es lo más importante para usted?»', MORADO],
      ['6. Cierra', 'Qué entendió, qué sigue y cuándo volver', VERDE]
    ])
  },
  'explicar': {
    titulo: 'Explica y que te lo cuente',
    fuente: 'Talevski y colaboradores 2020, método teach-back (dibujo propio).',
    html: pila('re', 'El ciclo para comprobar que entendió', 'Explicar poco, pedir que lo cuente, corregir sin regañar y repetir hasta que quede claro.', [
      ['Explica', 'Poco y con palabras comunes', AZUL],
      ['Pide que te lo cuente', '«Quiero ver si me expliqué bien»', MORADO],
      ['¿Falló algo?', 'Dilo de otra forma, sin regañar', AMBAR],
      ['Vuelve a preguntar', 'Hasta que quede claro', VERDE]
    ])
  },
  'decidir': {
    titulo: 'Tres conversaciones para decidir',
    fuente: 'Elwyn y colaboradores 2017 (dibujo propio).',
    html: pila('rd', 'Tres conversaciones para decidir juntos', 'Hacer equipo y conocer sus metas, comparar opciones con beneficios y daños, y decidir según lo que valora.', [
      ['1. Hacer equipo', '«Hay opciones. ¿Qué espera lograr?»', AZUL],
      ['2. Comparar opciones', 'Beneficios y daños, con números simples', AMBAR],
      ['3. Decidir', '«¿Qué pesa más para usted?»', VERDE]
    ])
  },
  'adherencia': {
    titulo: '¿Por qué no la toma?',
    fuente: 'Smith y colaboradores 2026, con ejemplos propios (dibujo propio).',
    html: pila('ra', 'Causas frecuentes de no seguir un tratamiento y qué hacer', 'Dinero, efectos molestos, olvido, no entendió y no cree necesitarla.', [
      ['No le alcanza', 'Genérico, farmacia del hospital, trabajo social', ROJO],
      ['Le cae mal', 'Preguntar por mareo, diarrea o vida sexual', AMBAR],
      ['Se le olvida', 'Menos tomas, pastillero, alarma', AZUL],
      ['No entendió', 'Explicar de nuevo y por escrito', MORADO],
      ['No cree necesitarla', 'Preguntar qué piensa y qué teme', VERDE]
    ])
  },
  'escalada': {
    titulo: 'Cuando sube el tono',
    fuente: 'Smith 2026 y Seiyad 2026 (dibujo propio).',
    html: pila('rs', 'Qué hacer según el nivel de agresividad', 'Si está molesto, escuchar. Si grita, bajar la voz y poner un límite. Si no cede, salir y volver. Si amenaza o golpea, salir y pedir ayuda.', [
      ['Está molesto', 'Siéntate y escucha completo', VERDE],
      ['Grita', 'Baja la voz: «Así no alcanzo a entenderle»', AMBAR],
      ['Sigue gritando', '«Salgo y vuelvo cuando podamos hablar»', AMBAR],
      ['Amenaza o golpea', 'Sal ya y llama a seguridad', ROJO],
      ['Ya en calma', 'Hablar de lo que pasó y acordar reglas', AZUL]
    ])
  },
  'limites': {
    titulo: 'Me ofrece un regalo',
    fuente: 'Ley General de Responsabilidades Administrativas, artículos 7 y 40, y Zolkefli 2021 (dibujo propio).',
    html: pila('rl', 'Qué hacer ante un regalo', 'En hospital público no se acepta. En consulta privada, depende del valor, el momento y la intención.', [
      ['Hospital público', 'No se acepta, aunque sea pequeño', ROJO],
      ['Ya lo dejaron en tu casillero', 'Informa al Órgano Interno de Control', ROJO],
      ['Privado: algo sencillo al alta', 'Agradecer y compartir con el equipo', VERDE],
      ['Privado: caro o a medio tratamiento', 'Decir que no, con amabilidad', AMBAR]
    ])
  },
  'palabras': {
    titulo: 'Escribe el hecho, no la etiqueta',
    fuente: 'Palabras señaladas por Himmelstein y colaboradores 2022; las notas son ejemplos propios.',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="rp-title rp-desc">
      <title id="rp-title">Cambios de palabras en la nota médica</title>
      <desc id="rp-desc">En lugar de incumplido, escribir que dejó la insulina cinco días por falta de dinero. En lugar de se negó, escribir que prefirió esperar porque teme la anestesia. En lugar de adicto, escribir que tiene trastorno por consumo de alcohol. En lugar de mal controlado, escribir la hemoglobina glucosilada.</desc>
      ${cambio(18, 'incumplido', 'Dejó la insulina 5 días.', 'No le alcanzó para comprarla.')}
      ${cambio(98, 'se negó', 'Prefirió esperar.', 'Le da miedo la anestesia.')}
      ${cambio(178, 'adicto', 'Tiene trastorno por consumo de alcohol.')}
      ${cambio(242, 'mal controlado', 'HbA1c de 9,8 % en noviembre.')}
    </svg>`
  }
};
