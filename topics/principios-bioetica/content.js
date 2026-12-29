// topics/principios-bioetica/content.js - Principios de bioética clínica y cómo usarlos junto a la cama.
// El consentimiento y la confidencialidad a fondo, la planificación anticipada, la futilidad y las malas noticias son entradas
// propias del temario: aquí solo se tocan como conflicto entre principios.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] Varkey 2021. Artículos de ley leídos: [2] 10 Bis, 41 Bis, 51, 51 Bis 1, 51 Bis 2, 77 bis 37 y 469; [3] 166 Bis 16 a 21.
//   Resumen y pasajes: [4] protocolos de Canadá, [5] comités, [6] malestar moral, [7] alta voluntaria, [8] y [9] decir la verdad.
// Avisos sobre las fuentes:
//   - Art. 10 Bis (objeción de conciencia): sigue impreso, pero la Suprema Corte lo declaró inválido; DOF del 21 de diciembre de 2021.
//     No se buscó qué dicen las leyes estatales: se avisa en la ficha.
//   - [1], caso 1: acepta tratar en contra de su voluntad a un hombre con meningitis y somnolencia. [2], art. 51 Bis 2, dice que estar
//     «en un error» no basta para afirmar que alguien no puede consentir. Se conservan las dos ideas: la razón es la enfermedad, no el desacuerdo.
//   - [1], caso 6: da valor a los años de vida y a la profesión para repartir un ventilador, y admite que es discutible. Aquí no se enseña
//     como regla. [4] advierte que la edad y las escalas pueden perjudicar a personas con discapacidad.
//   - [7] es de Alberta, [8] de Egipto y [9] de Türkiye. No se encontró un estudio mexicano abierto para esos datos.
//   - [2] se leyó en una reproducción en línea de la ley, sin fecha de corte visible.

export const meta = {
  id: 'principios-bioetica',
  titulo: 'Principios de bioética clínica',
  accent: '#3f5a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La bioética clínica ayuda a contestar una pregunta: <strong>de todo lo que se puede hacer, ¿qué se debe hacer por esta persona?</strong></p>
<p style="margin:0 0 14px;">Usa cuatro principios. <strong>Autonomía</strong>: respetar lo que decide. <strong>Beneficencia</strong>: buscar su bien. <strong>No maleficencia</strong>: no dañarla. <strong>Justicia</strong>: tratar a todos de forma equitativa.</p>
<p style="margin:0;">Ninguno manda siempre. Cada uno obliga, salvo que choque con otro. Entonces se comparan en ese caso concreto, con los datos clínicos y con lo que la persona quiere.</p>
<p style="margin:14px 0 0;">Los principios sirven en cualquier lugar. <strong>Las leyes citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Varkey B. Principles of Clinical Ethics and Their Application to Practice. Med Princ Pract. 2021;30(1):17-28. doi:10.1159/000509119',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, artículos 10 Bis, 41 Bis, 51, 51 Bis 1, 51 Bis 2, 77 bis 37 y 469. Texto consultado en diciembre de 2026. México.',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, Título Octavo Bis. Texto consolidado con reformas publicadas hasta el 15 de enero de 2026. México.',
  'Andersen SK, Gamble N, Rewa O. COVID-19 critical care triage across Canada: a narrative synthesis and ethical analysis of early provincial triage protocols. Can J Anaesth. 2024;71(8):1126-1136. doi:10.1007/s12630-024-02744-y',
  'Crico C, Sanchini V, Casali PG, Pravettoni G. Evaluating the effectiveness of clinical ethics committees: a systematic review. Med Health Care Philos. 2021;24(1):135-151. doi:10.1007/s11019-020-09986-9',
  'Quek CWN, Ong RRS, Wong RSM, Chan SWK, Chok AK, Shen GS, et al. Systematic scoping review on moral distress among physicians. BMJ Open. 2022;12(9):e064029. doi:10.1136/bmjopen-2022-064029',
  'Kemp K, Steele B, Fairie P, Santana MJ. The experiences of patients who leave hospital against medical advice: analysis of survey data. Front Health Serv. 2025;5:1620715. doi:10.3389/frhs.2025.1620715',
  'Bendary MM, Sherif GM, Ibrahim AS, Gadallah MA. Truth-telling in Oncology: Egyptian Patients\' Attitudes and Preferences. Asian Pac J Cancer Prev. 2022;23(12):4227-4231. doi:10.31557/apjcp.2022.23.12.4227',
  'Kıraç Utku İ, Şengür E. Truth-Telling to Palliative Care Patients from the Relatives\' Point of View: A Türkiye Sample. Healthcare (Basel). 2025;13(14):1644. doi:10.3390/healthcare13141644'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Diferencia de opinión: se resuelve hablando',
      tituloB: 'Conflicto ético: hay que analizarlo',
      compensada: 'Falta información, hay miedo o se usaron palabras difíciles. Nadie ha preguntado qué quiere la persona. Con una buena conversación suele aclararse.',
      descompensada: 'Todos entienden los hechos y aun así dos deberes chocan. Por ejemplo, respetar un rechazo y evitar una muerte. O la familia y el equipo quieren cosas opuestas.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Qué tiene y qué se puede lograr?', interpretacion: 'Diagnóstico, opciones, probabilidad de éxito y daño de cada una. Sin datos clínicos claros no hay análisis ético.', cutoff: 'Principios: beneficencia y no maleficencia' },
      { metodo: '¿Qué quiere la persona?', interpretacion: 'Si puede decidir, se le pregunta. Si no, se busca lo que dijo antes y quién la representa.', cutoff: 'Principio: autonomía' },
      { metodo: '¿Qué vida considera aceptable?', interpretacion: 'Lo dice ella. El médico suele juzgar la calidad de vida con sus propios valores.', cutoff: 'Principios: beneficencia, no maleficencia y autonomía' },
      { metodo: '¿Qué influye desde fuera?', interpretacion: 'Familia, dinero, creencias, ley, recursos y conflictos de interés del propio equipo.', cutoff: 'Principio: justicia' },
      { metodo: 'Rechaza un tratamiento (calculadora disponible)', interpretacion: 'Ordena los pasos según si puede decidir y si hay peligro inmediato.', cutoff: 'Pensar distinto al médico no es incapacidad' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'Los problemas se agrupan según lo que choca. <strong>Autonomía contra beneficencia</strong>: rechaza algo que la salvaría. <strong>Autonomía contra no maleficencia</strong>: pide algo que la dañaría. <strong>Beneficencia contra justicia</strong>: lo que le sirve a una le falta a otra.',
    escalas: [
      { nombre: 'Rechaza un tratamiento (calculadora disponible)', componentes: 'Puede decidir · peligro inmediato · información · libertad · deseos previos · representante', formula: 'Sin puntaje: son pasos en orden.', interpretacion: 'Si puede decidir, está informada y es libre, se respeta. Si no puede y hay peligro, se actúa.' },
      { nombre: 'Cuatro preguntas para un conflicto (calculadora disponible)', componentes: 'Datos clínicos · deseos · calidad de vida · contexto', formula: 'Sin puntaje: muestra qué falta preguntar.', interpretacion: 'Si ya se contestaron las cuatro y no hay acuerdo, se pide ayuda al comité de bioética.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Autonomía', color: '#3f5a7a',
      figura: 'principios',
      definicion: 'La persona decide sobre su cuerpo y su vida, aunque otros no estén de acuerdo. De aquí nacen el consentimiento, decir la verdad y guardar el secreto.',
      clinica: '¿Qué ha entendido? ¿Qué le importa más? ¿Cuánto quiere saber? ¿Quiere decidir sola o con alguien?',
      criterios_dx: 'Hay una decisión autónoma cuando la persona entiende, razona, elige y nadie la obliga.',
      dx_diferencial: 'Respetar la autonomía no es entregar una lista de opciones y dejar sola a la persona. También se aconseja.',
      tx_medico: 'Dar información suficiente, clara y veraz, y una recomendación. En la lengua de la persona: en México es un derecho de los pueblos indígenas y afromexicanos.',
      criterios_tips: 'No pasar por encima de quien puede decidir, ni siquiera por su bien: eso es paternalismo y no se justifica.',
      pronostico: 'Tiene límites: no permite dañar a otros y no obliga al médico a dar algo que no sirve.'
    },
    {
      nombre: 'Beneficencia', color: '#3f6b52',
      definicion: 'Actuar por el bien de la persona. No basta con evitar daños: hay que prevenir, aliviar y ayudar.',
      clinica: '¿Qué espera lograr? ¿Qué sería para ella un buen resultado?',
      criterios_dx: 'Un tratamiento beneficia si acerca a una meta que a la persona le importa.',
      dx_diferencial: 'Mejorar un número del laboratorio no siempre es un beneficio para ella.',
      tx_medico: 'Acordar la meta antes que el procedimiento. Revisarla cuando la enfermedad cambia.',
      criterios_tips: 'No decidir qué es «lo mejor» sin haberle preguntado.',
      pronostico: 'Si la persona no puede decidir, buscar su bien pesa más, siempre según sus valores.'
    },
    {
      nombre: 'No maleficencia', color: '#8a6a2e',
      definicion: 'No causar daño que se pueda evitar. En la práctica es comparar el beneficio con la carga de cada estudio y de cada tratamiento.',
      criterios_dx: 'Hay que replantear un tratamiento cuando su carga supera lo que puede lograr.',
      clinica: '¿Qué es lo que más le pesa del tratamiento? ¿Volvería a pasar por esto?',
      dx_diferencial: 'Causar un daño menor para lograr un bien mayor es válido: la punción duele, pero salva.',
      tx_medico: 'Preguntarse qué pasa si no se hace nada. Quitar lo que daña y no ayuda.',
      pronostico: 'Doble efecto: aliviar dolor o falta de aire intensos es correcto aunque se prevea un daño, si no es lo que se busca y no se usa como medio.',
      criterios_tips: 'No confundir «no dañar» con «no hacer nada».'
    },
    {
      nombre: 'Justicia', color: '#6b4a7a',
      definicion: 'Repartir de forma equitativa el tiempo, las camas, los estudios y los fármacos. Quien necesita más puede recibir más.',
      criterios_dx: 'Es injusta una diferencia de trato que no se explica por la necesidad médica.',
      clinica: 'Preguntarse: ¿haría lo mismo si fuera otra persona? ¿Gano algo con esta decisión?',
      tx_medico: 'Usar el mismo criterio con todos. Elegir el fármaco más barato si es igual de eficaz.',
      dx_diferencial: 'Tratar a todos exactamente igual no siempre es justo: las necesidades son distintas.',
      criterios_tips: 'No elegir un tratamiento porque le conviene al médico o al hospital.',
      pronostico: 'En México, la ley dice que tener pocos ingresos no puede limitar el acceso a los servicios gratuitos de salud.'
    },
    {
      nombre: 'Cuatro preguntas para analizar un caso', color: '#3d6b6b',
      figura: 'preguntas',
      definicion: 'Un orden fijo para pensar, parecido al de la historia clínica. Evita discutir de valores cuando todavía faltan datos.',
      criterios_dx: 'Se contestan cuatro: qué tiene y qué se puede lograr, qué quiere ella, qué vida considera aceptable y qué influye desde fuera.',
      tx_medico: 'Escribir las cuatro respuestas. Nombrar qué principios chocan. Decidir cuál pesa más en este caso y por qué.',
      dx_diferencial: 'Muchos «problemas éticos» son falta de información: no se sabía el pronóstico o nadie había preguntado.',
      criterios_tips: 'No empezar por la ley ni por la opinión de la familia: primero, los hechos y la persona.',
      criterios_trasplante: 'Comité de bioética si las cuatro están contestadas y sigue el desacuerdo.',
      algoritmo: ['¿Qué tiene y qué se puede lograr?', '¿Qué quiere ella?', '¿Qué vida acepta?', '¿Qué influye desde fuera?', 'Comparar, decidir y anotar']
    },
    {
      nombre: 'Rechaza un tratamiento que la salvaría', color: '#8a4a3d',
      figura: 'rechazo',
      definicion: 'El choque más difícil: autonomía contra beneficencia. Lo que decide es si la persona puede decidir, no si su decisión parece buena.',
      clinica: 'Pedirle que explique qué tiene, qué pasa si no se trata y por qué lo rechaza. Preguntar qué teme.',
      criterios_dx: 'Se respeta si puede decidir, está informada y es libre. La ley mexicana reconoce el derecho a rechazar un tratamiento.',
      dx_diferencial: 'Fiebre, somnolencia, falta de oxígeno, depresión grave o drogas pueden quitar la capacidad por un tiempo. Un error de juicio no basta para decir que no puede decidir.',
      tx_medico: 'Explicar de nuevo, ofrecer alternativas y una segunda opinión. Si mantiene su decisión, seguir atendiéndola.',
      criterios_uci: 'Con peligro inmediato y una enfermedad que le impide razonar, tratar es defendible. Por ejemplo, meningitis con somnolencia.',
      criterios_tips: 'No amenazar con darla de alta. No llamar a psiquiatría solo porque dijo que no.',
      algoritmo: ['¿Puede decidir?', '¿Entendió?', '¿Es libre?', 'Alternativas y segunda opinión', 'Respetar, acompañar y anotar']
    },
    {
      nombre: 'Quiere irse del hospital', color: '#6b5a3d',
      definicion: 'El alta voluntaria suele ser señal de algo que el hospital no resolvió, no un acto de rebeldía.',
      epidemiologia: 'En una encuesta de Canadá, solo 40 % de quienes se fueron así se sintió incluido en las decisiones. Entre los demás fue 69 %.',
      clinica: '«¿Qué lo hace querer irse hoy?» Buscar dolor, abstinencia, trabajo, hijos solos, dinero o maltrato.',
      criterios_dx: 'Puede irse si puede decidir y entiende el riesgo. El hospital no es una cárcel.',
      tx_medico: 'Resolver la causa si se puede. Si aun así se va: el mejor plan posible, receta, datos de alarma y cita.',
      criterios_uci: 'Confusión o delirium: no es un alta voluntaria. Es una urgencia médica.',
      criterios_tips: 'No castigarla con negarle la receta o la cita. La firma no sustituye la conversación.',
      algoritmo: ['Preguntar el motivo', 'Resolver lo que se pueda', '¿Puede decidir?', 'Plan, receta y cita', 'Puede volver']
    },
    {
      nombre: 'La familia pide ocultar el diagnóstico', color: '#7a4a5a',
      definicion: 'La familia quiere proteger. La persona tiene derecho a saber, y también a decir que no quiere saber.',
      epidemiologia: 'En Egipto, 90 de cada 100 personas con cáncer querían conocer su diagnóstico. En Türkiye, 67 de cada 100 familiares preferían no informar, pero 71 querrían saberlo si fueran ellos.',
      clinica: 'A la familia: «¿Qué teme que pase si lo sabe?» A la persona: «¿Cuánto quiere saber? ¿Prefiere que hable con alguien más?».',
      criterios_dx: 'Decide la persona: puede pedir toda la información, una parte o que se le dé a un familiar.',
      tx_medico: 'Explicar a la familia que no se le dirá nada a la fuerza, pero que no se le mentirá. Después, preguntarle a ella.',
      dx_diferencial: 'Que delegue por voluntad propia es autonomía. Que otros decidan por ella sin preguntarle no lo es.',
      criterios_tips: 'No usar a un hijo como intérprete para esta conversación. No prometer a la familia que se guardará el secreto.',
      pronostico: 'Ocultarlo le quita la oportunidad de despedirse, ordenar sus asuntos y elegir cómo vivir.',
      algoritmo: ['Escuchar a la familia', 'Preguntar a la persona cuánto quiere saber', 'Respetar su respuesta', 'Informar con tacto', 'Seguir juntos']
    },
    {
      nombre: 'Piden algo que no va a ayudar', color: '#5a3d6b',
      definicion: 'La autonomía permite rechazar cualquier tratamiento, pero no obliga a dar uno que no puede lograr su meta.',
      criterios_dx: 'Es inútil en sentido estricto cuando el tratamiento no puede producir su efecto en el cuerpo. Fuera de eso, el término se discute.',
      clinica: '«¿Qué espera que pase si lo hacemos?» Casi siempre hay una meta detrás, como llegar a una boda.',
      dx_diferencial: '«No sirve» puede esconder «no vale la pena», que es un juicio de valor y le toca a la persona.',
      tx_medico: 'Hablar de metas, no de aparatos. Explicar por qué no funcionaría. Ofrecer lo que sí ayuda.',
      criterios_trasplante: 'Cuidados paliativos. Comité de bioética si no hay acuerdo.',
      criterios_tips: 'No decir «ya no hay nada que hacer». Siempre hay algo que hacer por su comodidad.',
      pronostico: 'En la etapa terminal, la ley mexicana prohíbe usar medios extraordinarios sin su consentimiento.'
    },
    {
      nombre: 'No puede decidir', color: '#4a5a6b',
      definicion: 'La persona no deja de tener valores porque esté inconsciente. Alguien habla en su nombre, según lo que ella querría.',
      clinica: 'Preguntar al familiar: «Si pudiera hablar, ¿qué nos diría?».',
      criterios_dx: 'Orden para decidir: lo que dejó dicho; si no se sabe, lo que ella habría elegido según sus valores; si tampoco se sabe, lo que más la beneficia.',
      tx_medico: 'Autoriza el familiar que la acompaña o su representante legal. Corregir antes lo que se pueda: a veces recupera la capacidad.',
      criterios_uci: 'Peligro inminente, sin voluntad anticipada y sin nadie que autorice: actuar para salvarla. Después, anotarlo e informar al comité de ética y a la autoridad judicial.',
      dx_diferencial: 'Demencia, psicosis o edad avanzada no significan por sí solas que no pueda decidir.',
      criterios_tips: 'No preguntar «¿qué quiere que hagamos?», porque carga a la familia con la decisión.',
      algoritmo: ['¿Dejó algo dicho?', '¿Quién la representa?', '¿Qué elegiría ella?', '¿Qué la beneficia más?', 'Anotar quién y por qué']
    },
    {
      nombre: 'Hubo un error', color: '#8c2e3a',
      definicion: 'Si un error causó daño, la persona tiene derecho a saberlo, aunque el daño ya se haya corregido.',
      criterios_dx: 'Se informa cuando el error tuvo consecuencias: más días de hospital, otra cirugía, dolor o gasto.',
      tx_medico: 'Atender el daño. Decir los hechos conocidos, qué efecto tuvieron y qué se hará. Disculparse. Reportarlo al hospital.',
      clinica: 'Preguntar qué dudas tiene y quién quiere que esté presente.',
      dx_diferencial: 'Una complicación conocida no siempre es un error. También se explica.',
      criterios_tips: 'No alterar el expediente. No culpar a otra persona. No esperar a que lo pregunten.',
      pronostico: 'La honestidad reduce el riesgo de demanda, aunque no lo elimina.',
      algoritmo: ['Atender el daño', 'Reunir los hechos', 'Decirlo y disculparse', 'Reportarlo', 'Contar qué cambió']
    },
    {
      nombre: 'Un recurso no alcanza para todos', color: '#7a5a2e',
      definicion: 'Una cama de terapia intensiva y dos personas. Aquí la justicia pesa más de lo habitual y ninguna salida deja tranquilo a nadie.',
      epidemiologia: 'Canadá escribió 8 protocolos en 2020. Ninguno se llegó a usar, y pocos se hicieron públicos.',
      criterios_dx: 'Criterios aceptados: necesidad, probabilidad de recuperarse y salvar al mayor número posible, iguales para todos.',
      dx_diferencial: 'La edad y las escalas de gravedad predicen mal y pueden perjudicar a personas con discapacidad o a grupos ya excluidos.',
      tx_medico: 'Pedir camas o traslado antes de elegir. Seguir el protocolo escrito. Dar cuidados y alivio a quien no recibe el recurso.',
      criterios_tips: 'No decidir por dinero, posición social ni orden de llegada. No decidir solo junto a la cama si hay un equipo para eso.',
      criterios_trasplante: 'Un comité o equipo distinto del que atiende: protege a la persona y también al médico.',
      pronostico: 'Expertos discrepan sobre dar prioridad a los años de vida o a la profesión. No hay una regla única.'
    },
    {
      nombre: 'Objeción de conciencia', color: '#5a5a3d',
      definicion: 'El profesional pide no participar en un acto legal porque va contra sus convicciones profundas. Es del profesional, no del hospital, y se refiere a un acto, no a una persona.',
      dx_diferencial: 'No es objeción negarse por prejuicio, por cansancio o por miedo a una demanda.',
      tx_medico: 'Avisar con tiempo a la jefatura, informar a la persona de todas sus opciones y asegurar que otro la atienda.',
      criterios_uci: 'Con la vida en peligro no se puede negar la atención. Negarla en una urgencia notoria es delito.',
      criterios_tips: 'No usarla para retrasar, sermonear ni ocultar opciones.',
      pronostico: 'En México, el artículo 10 Bis de la Ley General de Salud, que la regulaba, fue declarado inválido por la Suprema Corte en 2021, aunque todavía aparece impreso. Consulta la norma de tu estado y de tu hospital.'
    },
    {
      nombre: 'Comité de bioética', color: '#3d5a5a',
      definicion: 'Un grupo de varias profesiones y de personas ajenas a la medicina que ayuda a pensar casos difíciles. La ley mexicana pide que los hospitales lo tengan, según su función y complejidad.',
      epidemiologia: 'Entre los estudios que midieron la satisfacción de quienes lo usan, 94 % encontró una opinión favorable. No hay una forma única de medir si funciona.',
      criterios_dx: 'Llamarlo cuando hay desacuerdo que no cede, duda sobre quién decide, o una decisión grave sin deseos conocidos.',
      dx_diferencial: 'No es el comité de ética en investigación, que revisa protocolos. Tampoco es un tribunal ni el área jurídica.',
      tx_medico: 'Llevar un resumen: las cuatro respuestas, qué principios chocan, qué se intentó y la pregunta concreta.',
      criterios_tips: 'No usarlo para quitarse la responsabilidad: apoya la decisión, pero no trata a la persona.',
      prevencion: 'Consultarlo pronto, antes de que el conflicto se haga personal.'
    },
    {
      nombre: 'Malestar moral del equipo', color: '#6b3d4a',
      definicion: 'La angustia de sentir que la atención de una persona se vio o se puede ver comprometida, o de no poder hacer lo que uno cree correcto.',
      clinica: '«¿Qué caso no se me quita de la cabeza?» Enojo, culpa, distancia con los pacientes o ganas de renunciar.',
      criterios_dx: 'Viene de un conflicto de valores, no solo de exceso de trabajo. Los médicos jóvenes lo reportan más.',
      dx_diferencial: 'Agotamiento laboral, depresión o duelo. Pueden ir juntos y necesitan su propia atención.',
      tx_medico: 'Nombrarlo y hablar del caso en equipo. Pedir orientación o consejería. Llevar el conflicto al comité si sigue abierto.',
      criterios_uci: 'Ideas de hacerse daño: pedir ayuda ese mismo día.',
      criterios_tips: 'No tratarlo como debilidad personal.',
      prevencion: 'Que los residentes participen en las decisiones difíciles y sepan la razón de cada una.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una decisión ética no termina cuando se toma. La enfermedad cambia, y también lo que la persona quiere.',
    parametros: [
      'Qué entendió la persona y qué quiere hoy',
      'Si todavía puede decidir',
      'Quién la representa y cómo localizarlo',
      'Meta del tratamiento y si se está logrando',
      'Qué se decidió, quién lo decidió y por qué',
      'Cómo está el equipo después de un caso difícil'
    ],
    criterios_uci_general: 'Es urgente cuando la vida corre peligro y no se sabe si la persona puede decidir. Valorar, llamar a otro médico y al familiar, y no retrasar lo que la salva.',
    criterios_tips_general: 'No esconder un desacuerdo en el expediente. Escribir hechos y razones, no juicios como «paciente difícil».',
    criterios_trasplante_general: 'Comité de bioética si hay desacuerdo que no cede. Psicología o trabajo social si hay miedo, presión o problemas económicos. Área jurídica si interviene la autoridad.',
    prevencion: '<strong>Al ingreso</strong>, preguntar tres cosas: ¿qué le importa más?, ¿quién hablaría por usted?, ¿hay algo que no quiera? <strong>Anotarlo</strong> evita la mayoría de los conflictos de madrugada.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1]: "The principle of autonomy does not extend to persons who lack the capacity". [2], art. 51 Bis 1: información y lengua.
  'Autonomía': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], tx_medico: [2], criterios_tips: [1], pronostico: [1] },
  'Beneficencia': { definicion: [1], criterios_dx: [1], tx_medico: [1] },
  // [1]: "weigh the benefits against burdens of all interventions and treatments"; doctrina del doble efecto.
  'No maleficencia': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], pronostico: [1] },
  // [2], art. 77 bis 37, fracción I: el ingreso no puede limitar el acceso.
  'Justicia': { definicion: [1], criterios_dx: [1], tx_medico: [1], criterios_tips: [1], pronostico: [2] },
  // [1], tabla 2, a partir de Jonsen.
  'Cuatro preguntas para analizar un caso': { definicion: [1], criterios_dx: [1], tx_medico: [1], criterios_trasplante: [1, 2] },
  // [1], casos 1 y 2. [2], art. 51 Bis 2: "tiene el derecho de aceptarlos o rechazarlos".
  'Rechaza un tratamiento que la salvaría': { definicion: [1], criterios_dx: [1, 2], dx_diferencial: [1, 2], tx_medico: [1, 2], criterios_uci: [1] },
  // [7]: 39,8 % y 69,0 % en participación. "often not impulsive decisions but reflect deeper issues within the hospital environment".
  'Quiere irse del hospital': { definicion: [7], epidemiologia: [7], clinica: [7], criterios_dx: [1, 2], tx_medico: [7] },
  // [8]: 89,5 %. [9]: 67 % y 71 %. [1], caso 4.
  'La familia pide ocultar el diagnóstico': { definicion: [1], epidemiologia: [8, 9], criterios_dx: [1], tx_medico: [1], dx_diferencial: [1], pronostico: [1] },
  // [1], caso 3: "futility is open to different definitions". [3], art. 166 Bis 17: medios extraordinarios.
  'Piden algo que no va a ayudar': { criterios_dx: [1], tx_medico: [1], criterios_trasplante: [1], pronostico: [3] },
  // [2], art. 51 Bis 2: familiar o representante; sin nadie, actuar e informar a los comités de ética y a la autoridad judicial.
  'No puede decidir': { criterios_dx: [1], tx_medico: [2], criterios_uci: [2] },
  // [1], caso 5.
  'Hubo un error': { definicion: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [4]: "poor predictive accuracy ... or unfairly and systematically disadvantage groups". "No protocols were ever implemented".
  'Un recurso no alcanza para todos': { epidemiologia: [4], criterios_dx: [1, 4], dx_diferencial: [4], criterios_tips: [1], criterios_trasplante: [1, 4], pronostico: [1, 4] },
  // [2], art. 469: negarse a asistir en urgencia notoria. Art. 10 Bis: inválido, DOF 21-12-2021. La definición y la conducta son del autor.
  'Objeción de conciencia': { criterios_uci: [2], pronostico: [2] },
  // [5]: "33% of studies considered user satisfaction ... with 94% of them reporting an average positive perception". [2], art. 41 Bis.
  'Comité de bioética': { definicion: [2], epidemiologia: [5], criterios_dx: [2, 5], dx_diferencial: [2, 5] },
  'Malestar moral del equipo': { definicion: [6], criterios_dx: [6], tx_medico: [6], prevencion: [6] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«No le diga que es cáncer»', p: 'La familia protege', desc: 'Preguntar qué temen. Después, preguntarle a la persona cuánto quiere saber.' },
  { s: '«Haga todo lo posible»', p: 'Falta conocer la meta', desc: '«Todo» puede significar curarla, que no sufra o que alguien alcance a despedirse. Preguntar.' },
  { s: '«Ya firmó, que se vaya»', p: 'La firma no basta', desc: 'Preguntar por qué se va, darle plan, receta y cita. Puede volver.' },
  { s: '«Está mal de la cabeza, no quiere operarse»', p: 'Rechazo no es incapacidad', desc: 'Pedirle que explique su situación y su razón. Si puede hacerlo, decide ella.' },
  { s: '«Nadie se dio cuenta, no lo digas»', p: 'Error con daño', desc: 'Se informa y se reporta, aunque el daño ya se haya corregido.' },
  { s: '«Llegó primero, la cama es suya»', p: 'Reparto injusto', desc: 'El orden de llegada no mide necesidad ni probabilidad de recuperarse.' }
];

export const escalaRefs = {
  'Rechaza un tratamiento (calculadora disponible)': [1, 2],
  'Cuatro preguntas para un conflicto (calculadora disponible)': [1, 2]
};
export const escalaCalc = {
  'Rechaza un tratamiento (calculadora disponible)': 'rechazoTratamiento',
  'Cuatro preguntas para un conflicto (calculadora disponible)': 'analizarConflicto'
};

export const compGroups = [
  { title: 'Los cuatro principios', items: ['Autonomía', 'Beneficencia', 'No maleficencia', 'Justicia'] },
  { title: 'Cómo analizar un caso', items: ['Cuatro preguntas para analizar un caso'] },
  { title: 'Conflictos con la persona', items: ['Rechaza un tratamiento que la salvaría', 'Quiere irse del hospital', 'No puede decidir'] },
  { title: 'Conflictos con la familia', items: ['La familia pide ocultar el diagnóstico', 'Piden algo que no va a ayudar'] },
  { title: 'Médico, equipo y hospital', items: ['Hubo un error', 'Un recurso no alcanza para todos', 'Objeción de conciencia', 'Comité de bioética', 'Malestar moral del equipo'] }
];

export const complicacionesIntro = 'Quince fichas: primero los cuatro principios, luego un método para pensar y después los conflictos que un residente enfrenta en una guardia.';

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

export const diagnosticoIntro = 'Cuatro preguntas ordenan casi cualquier conflicto: qué tiene, qué quiere, qué vida acepta y qué influye desde fuera. Primero los hechos; después, los valores.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Analizar un caso' },
  { id: 'clasificacion', label: 'Guías de decisión' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: '¿Qué se debe hacer?', color: '#3f5a7a', target: 'definicion' },
  branches: [
    { title: 'Los hechos', sub: 'Primero', color: '#3f6b52', target: 'diagnostico', leaves: [
      { title: 'Qué tiene', sub: 'Y qué se puede lograr', color: '#3f6b52', target: 'diagnostico' },
      { title: 'Urgencia', sub: '¿Hay peligro ya?', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'La persona', sub: 'Decide ella', color: '#3f5a7a', target: 'complicaciones', leaves: [
      { title: 'Puede decidir', sub: 'Respetar y acompañar', color: '#3f5a7a', target: 'clasificacion' },
      { title: 'No puede', sub: 'Qué habría querido', color: '#4a5a6b', target: 'complicaciones' },
      { title: 'Qué quiere saber', sub: 'Preguntarle', color: '#7a4a5a', target: 'complicaciones' }
    ] },
    { title: 'El conflicto', sub: 'Dos principios chocan', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Comparar', sub: 'En este caso', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Comité', sub: 'Si no hay acuerdo', color: '#3d5a5a', target: 'complicaciones' },
      { title: 'Anotar', sub: 'Decisión y razón', color: '#3d6b6b', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3f5a7a', MORADO = '#6b4a7a';
const caja = (x, y, w, h, t1, t2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

export const figuras = {
  'principios': {
    titulo: 'Los cuatro principios',
    fuente: 'Varkey 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 172" role="img" aria-labelledby="pb-title pb-desc">
      <title id="pb-title">Los cuatro principios de la bioética clínica</title>
      <desc id="pb-desc">Autonomía: respetar lo que decide. Beneficencia: buscar su bien. No maleficencia: no dañar. Justicia: tratar con equidad. Ninguno manda siempre.</desc>
      ${caja(6, 6, 228, 62, 'Autonomía', 'Respetar lo que decide', AZUL)}
      ${caja(246, 6, 228, 62, 'Beneficencia', 'Buscar su bien', VERDE)}
      ${caja(6, 78, 228, 62, 'No maleficencia', 'No dañarla', AMBAR)}
      ${caja(246, 78, 228, 62, 'Justicia', 'Tratar con equidad', MORADO)}
      <text x="8" y="163" font-size="13.5" fill="var(--ink)">Ninguno manda siempre: si chocan, se comparan en ese caso.</text>
    </svg>`
  },
  'preguntas': {
    titulo: 'Cuatro preguntas, en este orden',
    fuente: 'Varkey 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Cuatro preguntas para analizar un caso</title>
      <desc id="cp-desc">Uno: qué tiene y qué se puede lograr. Dos: qué quiere la persona. Tres: qué vida considera aceptable. Cuatro: qué influye desde fuera.</desc>
      ${caja(6, 6, 468, 58, '1. ¿Qué tiene y qué se puede lograr?', 'Beneficencia y no maleficencia', VERDE)}
      ${caja(6, 72, 468, 58, '2. ¿Qué quiere la persona?', 'Autonomía', AZUL)}
      ${caja(6, 138, 468, 58, '3. ¿Qué vida considera aceptable?', 'Lo dice ella, no el médico', AMBAR)}
      ${caja(6, 204, 468, 58, '4. ¿Qué influye desde fuera?', 'Justicia: familia, dinero, ley y recursos', MORADO)}
    </svg>`
  },
  'rechazo': {
    titulo: 'Dijo que no: ¿y ahora?',
    fuente: 'Varkey 2021 y Ley General de Salud de México (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="rz-title rz-desc">
      <title id="rz-title">Qué hacer cuando la persona rechaza un tratamiento</title>
      <desc id="rz-desc">Si puede decidir, está informada y es libre: respetar y seguir atendiéndola. Si hay duda: valorar y corregir lo que nubla su mente. Si no puede decidir y hay peligro: actuar con el familiar, o solo si no hay nadie.</desc>
      ${caja(6, 6, 468, 62, 'Puede decidir, entiende y es libre', 'Respetar, ofrecer otras opciones y no abandonarla', VERDE)}
      ${caja(6, 78, 468, 62, 'Hay duda', 'Valorar ahora y corregir lo que nubla su mente', AMBAR)}
      ${caja(6, 150, 468, 62, 'No puede y hay peligro inmediato', 'Actuar: autoriza el familiar; si no hay nadie, tratar', ROJO)}
      <text x="8" y="230" font-size="13.5" fill="var(--ink)">Pensar distinto al médico no es incapacidad.</text>
    </svg>`
  }
};
