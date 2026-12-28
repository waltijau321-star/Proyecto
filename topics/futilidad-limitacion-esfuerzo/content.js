// topics/futilidad-limitacion-esfuerzo/content.js - Cuándo un tratamiento deja de ayudar, cómo decidirlo y cómo retirarlo con alivio.
// La voluntad anticipada está en `planificacion-anticipada`; la sedación, en `sedacion-paliativa`; las malas noticias son entrada propia.
// Fuentes (los números son los de bibliografia[]):
//   [1] Ley General de Salud, arts. 166 Bis 1 a 21 y 343 a 345, copia en línea actualizada al 22 de diciembre de 2026.
//   Texto o pasajes: [2] ESICM, [3] consenso indio, [4] academia brasileña, [5] DIVI y DGIIN (en alemán), [8] México, [9] desfibrilador,
//   [10] supervivencia tras extubar, [11] conflicto, [12] riñón.
//   Resumen: [6] Chang y [7] Campbell.
// Avisos sobre las fuentes:
//   - Las dosis de morfina y midazolam son del consenso indio [3], tabla 6. Empezar por la dosis baja en frágiles es criterio del autor.
//   - La ley cuenta alimentación e hidratación como cuidados básicos y no aclara si incluye la sonda. No se encontró una norma que lo resuelva.
//   - La ley solo regula esto en situación terminal (menos de 6 meses). Para lo demás se enseña la ética de [2], [3] y [4].
//   - [3] prefiere no usar la palabra futilidad con la familia; aquí se usa para el residente porque así se llama el tema.

export const meta = {
  id: 'futilidad-limitacion-esfuerzo',
  titulo: 'Futilidad terapéutica y limitación del esfuerzo terapéutico',
  accent: '#6b4a3d'
};

export const definicionText = `<p style="margin:0 0 14px;">Un tratamiento es <strong>fútil</strong> cuando no puede lograr su efecto. Si puede lograrlo, pero quizá no ayude a esta persona, es <strong>potencialmente inapropiado</strong>: eso se decide con ella o con su familia.</p>
<p style="margin:0 0 14px;"><strong>Limitar el esfuerzo</strong> es no iniciar o retirar un tratamiento que ya no la beneficia. La muerte, si ocurre, la causa la enfermedad.</p>
<p style="margin:0;">Se retiran tratamientos, nunca los cuidados. El alivio aumenta cuando el soporte disminuye.</p>
<p style="margin:14px 0 0;">Lo clínico y lo ético sirven en cualquier lugar. <strong>Las leyes y normas citadas son de México</strong>. Si trabajas en otro país, revisa las de ahí.</p>`;
export const definicionCite = [3, 4];

export const bibliografia = [
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, Título Octavo Bis, artículos 166 Bis 1 a 166 Bis 21, y artículos 343 a 345. Texto actualizado al 22 de diciembre de 2026. México.',
  'Kesecioglu J, Rusinova K, Alampi D, Arabi YM, Benbenishty J, Benoit D, et al. European Society of Intensive Care Medicine guidelines on end of life and palliative care in the intensive care unit. Intensive Care Med. 2024;50(11):1740-1766. doi:10.1007/s00134-024-07579-1',
  'Mani RK, Bhatnagar S, Butola S, Gursahani R, Mehta D, Simha S, et al. Indian Society of Critical Care Medicine and Indian Association of Palliative Care Expert Consensus and Position Statements for End-of-life and Palliative Care in the Intensive Care Unit. Indian J Crit Care Med. 2024;28(3):200-250. doi:10.5005/jp-journals-10071-24661',
  'Vidal EIO, Ribeiro SCDC, Kovacs MJ, Máximo da Silva L, Sacardo DP, Iglesias SBO, et al. Position statement of the Brazilian Palliative Care Academy on withdrawing and withholding life-sustaining interventions in the context of palliative care. Crit Care Sci. 2024;36:e20240021en. doi:10.62675/2965-2774.20240021-en',
  'Jöbges S, Seidlein AH, Knochel K, Michalsen A, Duttge G, Supady A, et al. Time-limited trials (TLT) in the intensive care unit: Recommendations from the ethics section of the DIVI and the ethics section of the DGIIN. Med Klin Intensivmed Notfmed. 2024;119(4):291-295. doi:10.1007/s00063-024-01112-4',
  'Chang DW, Neville TH, Parrish J, Ewing L, Rico C, Jara L, et al. Evaluation of Time-Limited Trials Among Critically Ill Patients With Advanced Medical Illnesses and Reduction of Nonbeneficial ICU Treatments. JAMA Intern Med. 2021;181(6):786-794. doi:10.1001/jamainternmed.2021.1000',
  'Campbell ML, Yarandi HN. Effectiveness of an Algorithmic Approach to Ventilator Withdrawal at the End of Life: A Stepped Wedge Cluster Randomized Trial. J Palliat Med. 2024;27(2):185-191. doi:10.1089/jpm.2023.0128',
  'Miranda-Ackerman RC, Ruiz-Ochoa P, López-Ramírez D, Quevedo-Barrientos JF, Plascencia-Rendón M, Landeros-Torres JL, et al. End-of-Life Practices in an Intensive Care Unit of a Private Hospital in Mexico. Palliat Med Rep. 2024;5(1):359-364. doi:10.1089/pmr.2024.0023',
  'Al Jaff AAM, Egorova AD, Yilmaz D, Schalij MJ, van Erven L. Shifting paradigms in ICD tachytherapy deactivation in the final phase of life: eighteen years of perspective. Eur Heart J Qual Care Clin Outcomes. 2026;12(5):706-714. doi:10.1093/ehjqcco/qcag038',
  'Zheng YC, Huang YM, Chen PY, Chiu HY, Wu HP, Chu CM, et al. Prediction of survival time after terminal extubation: the balance between critical care unit utilization and hospice medicine in the COVID-19 pandemic era. Eur J Med Res. 2023;28(1):21. doi:10.1186/s40001-022-00972-w',
  'Jabaley CS, Brummell Z, Benoit DD, Kentish-Barnes N, Metaxa V. Conflict in intensive care units: a conceptual framework for patient, family, team, and inter-service disagreement. Crit Care. 2026;30(1):577. doi:10.1186/s13054-026-06248-7',
  'Bergen K, Bouwmans P, van Oevelen M, Avesani CM, Jacobson SH, Wallin JM, et al. Deciding between conservative kidney management and dialysis in older people with kidney failure: a narrative review. Clin Kidney J. 2026;19(7):sfag183. doi:10.1093/ckj/sfag183'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Todavía puede ayudar',
      tituloB: 'Hay que replantear',
      compensada: 'El tratamiento puede lograr su efecto y acerca a la persona a algo que ella valora. Se continúa y se revisa cada día.',
      descompensada: 'No mejora a pesar del tratamiento, la carga crece o el mejor resultado posible es uno que ella no aceptaría. Toca reunirse.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Puede lograr su efecto?', interpretacion: 'Es una pregunta médica. Antibiótico contra una bacteria resistente: no puede.', cutoff: 'Si no puede, es fútil' },
      { metodo: '¿Ese resultado le sirve a ella?', interpretacion: 'Es una pregunta de valores. La responde la persona o quien la conoce.', cutoff: 'No la contesta el equipo solo' },
      { metodo: '¿Qué tan seguros estamos?', interpretacion: 'Combinar escalas, juicio clínico y evolución. Pedir otra opinión si hay duda.', cutoff: 'Con duda, prueba con fecha' },
      { metodo: '¿Hay algo reversible?', interpretacion: 'Sedantes, infección, falla renal, hipotiroidismo o depresión pueden simular un mal pronóstico.', cutoff: 'Corregir antes de decidir' },
      { metodo: '¿Este tratamiento la ayuda? (calculadora disponible)', interpretacion: 'Ordena las preguntas y sugiere el siguiente paso.', cutoff: 'Sin puntaje: apoya el juicio clínico' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: '<strong>No escalar</strong>: seguir igual, sin agregar soporte. <strong>No iniciar</strong>: decidir de antemano qué no se hará. <strong>Retirar</strong>: suspender lo que ya no beneficia. Las tres se deciden igual y se anotan una por una.',
    escalas: [
      { nombre: '¿Este tratamiento la ayuda? (calculadora disponible)', componentes: 'Efecto posible · valor para la persona · certeza', formula: 'Sin puntaje: son preguntas en orden.', interpretacion: 'Distingue fútil, potencialmente inapropiado y proporcionado.' },
      { nombre: 'Prueba por tiempo limitado (calculadora disponible)', componentes: 'Meta acordada · fecha · evolución', formula: 'Sin puntaje: compara la evolución con lo acordado.', interpretacion: 'Si al llegar la fecha no hay cambio, cuenta como que no funcionó.' },
      { nombre: 'Antes de retirar el ventilador (calculadora disponible)', componentes: 'Decisión anotada · familia preparada · sin relajante · alivio listo · responsable presente', formula: 'Infusión de morfina por hora = mitad del bolo que la alivió.', interpretacion: 'Si falta un punto, todavía no se empieza.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Tratamiento fútil', color: '#8c2e3a',
      figura: 'preguntas',
      definicion: 'No puede lograr su efecto en el cuerpo. No se inicia ni se mantiene, aunque alguien lo pida.',
      criterios_dx: 'Ejemplos: reanimar un paro por choque que no respondió al máximo soporte, o dar un antibiótico contra una bacteria resistente a él.',
      dx_diferencial: '«Va a quedar mal» no es futilidad. Es un juicio de valor y se conversa.',
      tx_medico: 'Explicarlo con palabras sencillas y ofrecer lo que sí ayuda. Escribir por qué no puede funcionar.',
      criterios_tips: 'No usar la palabra «fútil» con la familia: puede sonar a que su vida no vale. Mejor: «esto ya no la ayudaría».'
    },
    {
      nombre: 'Tratamiento potencialmente inapropiado', color: '#8c2e3a',
      definicion: 'Puede lograr su efecto, pero no está claro que ayude a esta persona. La respuesta depende de sus valores.',
      criterios_dx: 'Ejemplos: ventilador en cáncer con metástasis, sonda para comer en demencia avanzada o diálisis en estado vegetativo.',
      dx_diferencial: 'El mismo tratamiento puede ser correcto en uno y no en otro. Un ventilador unos días puede permitirle llegar a una boda.',
      tx_medico: 'Preguntar qué considera una vida aceptable. Dar una recomendación, no un menú.',
      criterios_tips: 'No decidir en el pase de visita sin haber preguntado.'
    },
    {
      nombre: 'Lo que dice la ley mexicana', color: '#8a6a2e',
      figura: 'ley',
      definicion: 'En situación terminal, la ley prohíbe la obstinación terapéutica y los medios extraordinarios sin consentimiento.',
      criterios_dx: 'Obstinación: medidas inútiles o desproporcionadas para alargar la vida en la agonía. Medio extraordinario: su carga es mayor que su beneficio.',
      dx_diferencial: 'No obliga a retirar todo. Un tratamiento útil y sin carga grave es un medio ordinario.',
      tx_medico: 'Anotar por qué la carga supera al beneficio en esta persona y quién dio el consentimiento.',
      criterios_tips: 'Dejar de dar cuidados básicos se sanciona: higiene, alimentación, hidratación y, si hace falta, vía aérea.',
      pronostico: 'La ley llama terminal a un pronóstico menor de 6 meses. Si no es el caso, consulta al comité de bioética.'
    },
    {
      nombre: 'No iniciar y retirar valen lo mismo', color: '#8a6a2e',
      definicion: 'Si es correcto no poner un ventilador, también lo es quitarlo cuando ya se sabe que no ayuda.',
      epidemiologia: 'En una terapia intensiva privada de México, de 297 personas que murieron, en 74,4 % no se inició algún tratamiento y solo en 2,7 % se retiró.',
      criterios_dx: 'La razón ética es la misma en ambos: el tratamiento no la beneficia o ella no lo quiere.',
      dx_diferencial: 'Retirar suele doler más a quien lo hace. Es una emoción válida, no una diferencia ética.',
      tx_medico: 'Decirlo desde el inicio: «Podemos empezar y, si no le ayuda, quitarlo». Así nadie rechaza un tratamiento útil por miedo a quedar atrapado.'
    },
    {
      nombre: 'No es eutanasia', color: '#8a6a2e',
      definicion: 'Al limitar, la enfermedad causa la muerte. En la eutanasia la causa un fármaco dado con ese fin, y en México está prohibida.',
      criterios_dx: 'Fíjate en la intención y en la dosis: aliviar un síntoma, con la dosis que lo alivia.',
      dx_diferencial: 'La morfina que quita la falta de aire no es eutanasia, aunque dé sueño. La ley mexicana permite aliviar el dolor aunque dé sueño o acorte la vida, con su consentimiento y si ese no es el fin.',
      tx_medico: 'Anotar el síntoma, la dosis y la respuesta.',
      criterios_tips: 'No subir la dosis «para que sea más rápido».'
    },
    {
      nombre: 'Cómo se toma la decisión', color: '#3d6470',
      figura: 'pasos',
      definicion: 'Primero el equipo se pone de acuerdo. Después se habla con la persona o con su familia y se decide juntos.',
      criterios_dx: 'Está bien tomada si hay pronóstico compartido por el equipo, se conocen los valores de la persona y todo está escrito.',
      dx_diferencial: 'Una escala de gravedad no decide por una persona. Se combina con el juicio clínico y la evolución.',
      tx_medico: 'Revisar lo reversible. Hablar entre servicios. Buscar voluntad anticipada y representante. Recomendar un plan.',
      criterios_tips: 'No decidir a solas ni dejar todo el peso a la familia. No sugerir el alta voluntaria para salir del problema.',
      algoritmo: ['Pronóstico honesto', 'Acuerdo del equipo', 'Reunión con la familia', 'Decisión compartida', 'Escribir', 'Aliviar y retirar', 'Acompañar']
    },
    {
      nombre: 'Reunión con la familia', color: '#3d6470',
      definicion: 'Una reunión sentada, sin prisa y con el mismo mensaje de todos. La primera, en las primeras 48 horas de terapia intensiva.',
      clinica: '«¿Cómo es ella?» «¿Qué le diría a usted si pudiera vernos hoy?» «¿Qué entiende de lo que está pasando?»',
      criterios_dx: 'Salió bien si la familia puede repetir qué pasa, qué sigue y quién los atiende.',
      dx_diferencial: 'Preguntar «¿qué quieren que hagamos?» les deja la culpa. Mejor: «¿qué querría ella?».',
      tx_medico: 'Valorar lo que dicen, reconocer la emoción, escuchar, conocer a la persona e invitar a preguntar. Entregar algo por escrito.',
      pronostico: 'Las reuniones con estructura disminuyen el estrés postraumático de la familia.'
    },
    {
      nombre: 'Prueba por tiempo limitado', color: '#3d6470',
      figura: 'prueba',
      definicion: 'Dar el tratamiento completo unos días, con una meta y una fecha para decidir. Sirve cuando el beneficio es poco probable, pero posible.',
      epidemiologia: 'En tres hospitales de California, usarla bajó la estancia de 8,7 a 7,4 días. La mortalidad no cambió.',
      criterios_dx: 'Antes de empezar se escribe: qué debe mejorar, cuándo se revisa y qué se hará si no mejora.',
      dx_diferencial: 'No sirve si ya se sabe que no hay posibilidad, ni para ganar tiempo cuando nadie se anima a hablar.',
      tx_medico: 'Metas de la persona, no solo de laboratorio: despertar o respirar sin máquina. Revisar cada día.',
      criterios_uci: 'Se adelanta la reunión si empeora claramente. Sin cambios en la fecha acordada cuenta como que no funcionó.',
      pronostico: 'En un daño cerebral agudo puede requerir más tiempo. Repetir la prueba es la excepción.'
    },
    {
      nombre: 'La familia pide que se haga todo', color: '#6b4a7a',
      definicion: '«Todo» suele significar «no la abandonen». Hay que averiguar qué temen.',
      clinica: '«Cuénteme qué significa para usted hacer todo.» «¿Qué es lo que más le preocupa?»',
      criterios_dx: 'Ubica el problema: falta información, no hay confianza o hay valores distintos. Cada uno se resuelve de otra forma.',
      dx_diferencial: 'Si no entendió el pronóstico, falta explicar. Si desconfía, falta relación, no más datos.',
      tx_medico: 'Un solo médico que informe a diario. Dar tiempo si no hay sufrimiento. Ofrecer otra opinión y una prueba con fecha.',
      criterios_trasplante: 'Comité de bioética o cuidados paliativos si el desacuerdo sigue o ya se rompió la confianza.',
      criterios_tips: 'No amenazar, no evitar a la familia ni limitar tratamientos sin decírselo.'
    },
    {
      nombre: 'El equipo no se pone de acuerdo', color: '#6b4a7a',
      definicion: 'Un servicio dice que mejora y otro que se muere. La familia lo nota y deja de confiar.',
      criterios_dx: 'Señales: notas que se contradicen, mensajes distintos según el turno o enfermería angustiada por lo que hace.',
      tx_medico: 'Reunirse antes de hablar con la familia. Oír a enfermería y a los residentes. Acordar una meta y un vocero.',
      dx_diferencial: 'Quien objeta por conciencia puede hacerse a un lado, si otro médico toma el caso a tiempo.',
      criterios_trasplante: 'Comité de bioética para moderar. Ayuda también cuando el pronóstico es incierto.',
      criterios_tips: 'No discutir en el pasillo ni en las notas.'
    },
    {
      nombre: 'Qué suspender y qué mantener', color: '#4a5a6b',
      figura: 'suspender',
      definicion: 'Se revisa cada indicación con una pregunta: ¿le da alivio o bienestar? Si no, se suspende.',
      criterios_dx: 'Suele suspenderse: laboratorios de rutina, monitoreo, alarmas, transfusiones, antibióticos, anticoagulantes y estatinas.',
      dx_diferencial: 'Aspirar secreciones puede molestar más que ayudar. Se hace solo si la alivia.',
      tx_medico: 'Mantener alivio, higiene, cuidado de la boca, cambios de posición y visitas abiertas. Pasarla a un lugar tranquilo.',
      algoritmo: ['Sin maniobras de reanimación', 'Sin estudios ni alarmas', 'Sin antibióticos ni transfusiones', 'Retirar vasopresores y diálisis', 'Retirar ventilador'],
      pronostico: 'Se va de lo sencillo a lo complejo. No hay obligación de hacerlo todo el mismo día.'
    },
    {
      nombre: 'Retirar el ventilador', color: '#4a5a6b',
      figura: 'ventilador',
      definicion: 'Es un procedimiento: se planea, se prepara el alivio y un médico con experiencia está presente hasta el final.',
      epidemiologia: 'En una serie de 140 personas, 54,3 % murió en la primera hora, pero 25 % seguía con vida después de 24 horas.',
      criterios_dx: 'Lista para empezar: decisión anotada, familia preparada, sin efecto de relajante muscular y fármacos en la cabecera.',
      dx_diferencial: 'Disminuir el soporte poco a poco o extubar de una vez: ninguna forma es obligatoria. Se elige la que dé más confort.',
      tx_medico: 'Aliviar antes de retirar. Apagar alarmas. Observar la frecuencia, el esfuerzo y la cara, no el oxímetro. No cambiar de rutina a mascarilla.',
      tx_farmacologico: 'Antes de retirar, un consenso de la India propone <strong>midazolam 2 a 4 mg</strong> y <strong>morfina 5 a 10 mg</strong> en bolo. Después, infusión por hora con la mitad del bolo de morfina. Si hay malestar, repetir el bolo y subir la infusión. En falla renal, preferir fentanilo.',
      criterios_uci: 'Si aparece dificultad para respirar: bolo de inmediato y esperar a que se alivie antes de seguir bajando.',
      criterios_tips: 'No dar relajante muscular: esconde el sufrimiento. No prometer cuánto va a vivir.',
      pronostico: 'En un ensayo, guiar el retiro con una escala de dificultad respiratoria dio más confort, con menos fármacos. En ancianos, frágiles o sin uso previo de opioide, empezar con la dosis más baja.'
    },
    {
      nombre: 'Diálisis: no empezar o suspender', color: '#4a5a6b',
      definicion: 'En una persona muy mayor y frágil, tratar la falla renal sin diálisis es una opción real, no un abandono.',
      epidemiologia: 'En la mayoría de los estudios se vive más con diálisis. Esa ventaja se reduce en los muy ancianos o frágiles.',
      criterios_dx: 'Conviene hablarlo si hay fragilidad, varias enfermedades graves o si la diálisis ya le quita más de lo que le da.',
      dx_diferencial: 'Querer dejarla puede ser depresión, dolor en las sesiones o falta de transporte. Eso se puede tratar.',
      tx_medico: 'Acordar desde el inicio cuándo se revisará. Si se suspende, planear el control de falta de aire, comezón, náusea y somnolencia.',
      criterios_trasplante: 'Nefrología y cuidados paliativos juntos, no uno después del otro.'
    },
    {
      nombre: 'Desfibrilador implantado', color: '#4a5a6b',
      definicion: 'Puede dar descargas dolorosas en las últimas horas. Se puede apagar esa función.',
      epidemiologia: 'En una serie de Países Bajos se desactivó en 42 %. De ellos, uno de cada tres, el último día de vida.',
      criterios_dx: 'Hablarlo cuando prolongar la vida ya no es la meta, sobre todo en insuficiencia cardiaca o cáncer avanzados.',
      dx_diferencial: 'Apagar las descargas no apaga el marcapasos. Tampoco causa la muerte en ese momento.',
      tx_medico: 'Preguntar por el dispositivo en todo ingreso. Pedir a cardiología que desactive las descargas, con consentimiento.',
      criterios_uci: 'Es urgente si ya recibió una descarga y la meta es el confort.'
    },
    {
      nombre: 'Alimentación e hidratación artificial', color: '#4a5a6b',
      definicion: 'Al final de la vida el hambre desaparece. No muere porque dejó de comer: deja de comer porque está muriendo.',
      criterios_dx: 'No está claro que la nutrición artificial alargue la vida en la agonía. El exceso de líquidos puede causar síntomas.',
      dx_diferencial: 'En demencia avanzada, la sonda no mostró prolongar la vida y se asocia a úlceras por presión y sujeción.',
      tx_medico: 'Ofrecer comida por gusto, a cucharadas. Hielo o sorbos, y cuidado de la boca varias veces al día.',
      criterios_tips: 'En México, alimentación e hidratación son cuidados básicos por ley y no se aclara si incluye la sonda. Antes de retirarla, consultar al comité y al área jurídica.'
    },
    {
      nombre: 'Muerte encefálica', color: '#8c2e3a',
      definicion: 'La persona ya murió, también para la ley mexicana. Quitar el ventilador no es limitar el esfuerzo.',
      criterios_dx: 'Sin conciencia, sin respiración propia y sin reflejos del tallo, todo permanente. Descartar sedantes y tóxicos. Se confirma con electroencefalograma o con un estudio que muestre ausencia de flujo cerebral.',
      dx_diferencial: 'Coma y estado vegetativo no son muerte encefálica.',
      tx_medico: 'Decir «murió», no «está muy grave». Avisar al equipo de donación antes de retirar el soporte.',
      pronostico: 'La ley mexicana permite retirar los medios artificiales con autorización de la familia: primero el cónyuge o concubino, luego hijos, padres y hermanos.'
    },
    {
      nombre: 'Acompañar después', color: '#6b4a7a',
      definicion: 'El trabajo no termina con el certificado. La familia recordará cómo se le trató ese día.',
      criterios_dx: 'El apoyo que mostró menos duelo prolongado tiene tres momentos: una reunión antes de la muerte, una visita en el cuarto y una reunión después.',
      tx_medico: 'Decir qué va a pasar, preguntar si quieren un rito y dejar que la acompañen. Dar un folleto sobre el duelo.',
      dx_diferencial: 'La carta de condolencia de rutina no ayudó en un ensayo y pudo empeorar los síntomas.',
      criterios_trasplante: 'Psicología y trabajo social para la familia. Una pausa y una plática breve para el equipo.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La decisión se revisa todos los días. Si la persona mejora o cambia de opinión, el plan también cambia.',
    parametros: [
      'Meta actual y quién la acordó',
      'Fecha de la próxima revisión',
      'Lista de lo que sí se hace y lo que no',
      'Dolor, falta de aire, agitación y secreciones',
      'Qué sabe la familia y quién la informa',
      'Dispositivos: marcapasos, desfibrilador, sondas'
    ],
    criterios_uci_general: 'Volver de inmediato si hay falta de aire, dolor o angustia. Aumentar el alivio no necesita esperar a la visita.',
    criterios_tips_general: 'No escribir solo «manejo conservador» o «LET». Anotar qué se hace, qué no y por qué. No dejar de pasar visita.',
    criterios_trasplante_general: 'Cuidados paliativos desde que hay duda, no solo al final. Comité de bioética si hay desacuerdo. Área jurídica si falta representante.',
    prevencion: '<strong>Al ingreso</strong>, preguntar qué considera una vida aceptable y quién hablaría por ella. <strong>Al iniciar un soporte</strong>, acordar cuándo se revisará si le está ayudando.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [4]: "no possibility of achieving their physiological goal"; tabla 1. [3], 1.8: "must avoid the term futility".
  'Tratamiento fútil': { definicion: [4], criterios_dx: [4], dx_diferencial: [4], criterios_tips: [3] },
  // [4], tabla 2: demencia y sonda, cáncer metastásico y ventilador, estado vegetativo y hemodiálisis. [3]: "not merely provide a menu of options".
  'Tratamiento potencialmente inapropiado': { definicion: [4], criterios_dx: [4], dx_diferencial: [4], tx_medico: [3, 4] },
  // [1], arts. 166 Bis 1 fracciones II, V, VI y VII; 17, 18 y 19.
  'Lo que dice la ley mexicana': { definicion: [1], criterios_dx: [1], dx_diferencial: [1], criterios_tips: [1], pronostico: [1] },
  // [4]: "there is no real distinction between withholding and withdrawing". [3], 1.9. [8]: 221 y 8 de 297.
  'No iniciar y retirar valen lo mismo': { definicion: [3, 4], epidemiologia: [8], criterios_dx: [4], dx_diferencial: [4], tx_medico: [4] },
  // [4]: "death is caused by the underlying disease". [1], arts. 166 Bis 16 y 21.
  'No es eutanasia': { definicion: [1, 4], criterios_dx: [1, 4], dx_diferencial: [1], criterios_tips: [1] },
  // [3], pasos 6.2.1 a 6.2.8 y declaración 1.8 (no decidir de forma unilateral, no sugerir alta voluntaria).
  'Cómo se toma la decisión': { definicion: [3], criterios_dx: [3], dx_diferencial: [3], tx_medico: [3], criterios_tips: [3] },
  // [3]: "within 48 hours". [2]: VALUE; "should probably be used to decrease post-traumatic stress disorder".
  'Reunión con la familia': { definicion: [3], criterios_dx: [2], tx_medico: [2], pronostico: [2] },
  // [5]: criterios individuales, duración, reevaluación diaria; sin cambio equivale a empeoramiento. [6]: 8,7 a 7,4 días; mortalidad 58,4 y 58,3 %.
  'Prueba por tiempo limitado': { definicion: [5], epidemiologia: [6], criterios_dx: [5], dx_diferencial: [5], tx_medico: [5], criterios_uci: [5], pronostico: [5] },
  // [11]: conflicto de tarea, de proceso y de relación; facilitación formal cuando se rompe la relación. [2]: protocolo de conflicto.
  'La familia pide que se haga todo': { criterios_dx: [11], dx_diferencial: [11], criterios_trasplante: [11] },
  // [11]: "team disagreement is often present beneath it". [3], paso 2. [4]: objeción de conciencia. [5]: comité como moderador.
  'El equipo no se pone de acuerdo': { definicion: [11], criterios_dx: [11], tx_medico: [3], dx_diferencial: [4], criterios_trasplante: [5] },
  // [3], 8.3.1 a 8.3.6 y paso 7: "from the simple ... to the more difficult".
  'Qué suspender y qué mantener': { criterios_dx: [3], dx_diferencial: [3], tx_medico: [3], pronostico: [3] },
  // [3], paso 7, tabla 6, 8.3.8 y apéndice 2 (fentanilo en falla renal). [10]: 76 y 35 de 140. [7]: menos dificultad respiratoria y menos opioide.
  'Retirar el ventilador': { definicion: [3], epidemiologia: [10], criterios_dx: [3], dx_diferencial: [2, 3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3, 7], criterios_tips: [3], pronostico: [7] },
  // [12]: ventaja "attenuated in very old or frail"; plan previo para suspender y revisar la decisión.
  'Diálisis: no empezar o suspender': { definicion: [12], epidemiologia: [12], criterios_dx: [12], tx_medico: [12] },
  // [9]: 42 % desactivado; 33 % el último día; "painful shocks".
  'Desfibrilador implantado': { definicion: [9], epidemiologia: [9], criterios_dx: [9], tx_medico: [9] },
  // [3], 8.3.5. [4], tabla 2. [1], art. 166 Bis 1 fracción II.
  'Alimentación e hidratación artificial': { definicion: [3], criterios_dx: [3], dx_diferencial: [4], tx_medico: [3], criterios_tips: [1] },
  // [1], arts. 343, 344 y 345.
  'Muerte encefálica': { definicion: [1], criterios_dx: [1], pronostico: [1] },
  // [2], secciones 3.3 y 5.3: tres reuniones, folleto de duelo y no enviar cartas de rutina.
  'Acompañar después': { criterios_dx: [2], tx_medico: [2], dx_diferencial: [2] }
};

export const estigmasTitulo = 'Palabras que conviene cambiar';
export const estigmas = [
  { s: '«Ya no hay nada que hacer»', p: 'Suena a abandono', desc: 'Mejor: «Ya no podemos curarla. Sí podemos quitarle el dolor y acompañarlos».' },
  { s: '«¿Quieren que la desconectemos?»', p: 'Carga la culpa en la familia', desc: 'Mejor: «Creemos que el ventilador ya no la ayuda. ¿Qué pensaría ella?».' },
  { s: '«Vamos a retirar el cuidado»', p: 'Falso: el cuidado sigue', desc: 'Mejor: «Vamos a retirar la máquina y a cuidar que no sufra».' },
  { s: '«Si la intubamos, ya no se puede quitar»', p: 'Falso', desc: 'Se puede retirar si no la ayuda. Creer lo contrario impide probar tratamientos útiles.' },
  { s: '«Sería un milagro»', p: 'Esperanza o fe', desc: 'No discutir la fe. «Yo también quisiera que mejorara. ¿Y si no ocurre, qué sería importante?».' },
  { s: '«LET» en el expediente', p: 'Indicación incompleta', desc: 'Cada turno la entiende distinto. Escribir la lista de lo que se hace y lo que no.' }
];

export const escalaRefs = {
  '¿Este tratamiento la ayuda? (calculadora disponible)': [3, 4],
  'Prueba por tiempo limitado (calculadora disponible)': [5],
  'Antes de retirar el ventilador (calculadora disponible)': [3]
};
export const escalaCalc = {
  '¿Este tratamiento la ayuda? (calculadora disponible)': 'tratamientoAyuda',
  'Prueba por tiempo limitado (calculadora disponible)': 'pruebaTiempoLimitado',
  'Antes de retirar el ventilador (calculadora disponible)': 'retiroVentilador'
};

export const compGroups = [
  { title: 'Entender', items: ['Tratamiento fútil', 'Tratamiento potencialmente inapropiado', 'Lo que dice la ley mexicana', 'No iniciar y retirar valen lo mismo', 'No es eutanasia'] },
  { title: 'Decidir', items: ['Cómo se toma la decisión', 'Reunión con la familia', 'Prueba por tiempo limitado', 'La familia pide que se haga todo', 'El equipo no se pone de acuerdo'] },
  { title: 'Retirar con alivio', items: ['Qué suspender y qué mantener', 'Retirar el ventilador', 'Diálisis: no empezar o suspender', 'Desfibrilador implantado', 'Alimentación e hidratación artificial'] },
  { title: 'La muerte y después', items: ['Muerte encefálica', 'Acompañar después'] }
];

export const complicacionesIntro = 'Diecisiete fichas: qué significa que un tratamiento ya no ayude, cómo decidirlo entre todos y cómo retirarlo sin que nadie sufra.';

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
  criterios_uci: 'Cuándo actuar de inmediato',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Dos preguntas separan casi todos los casos: ¿puede funcionar? y ¿le sirve a ella? La primera la contesta el equipo; la segunda, la persona.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué preguntarse' },
  { id: 'clasificacion', label: 'Guías de decisión' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: '¿Este tratamiento la ayuda?', color: '#6b4a3d', target: 'definicion' },
  branches: [
    { title: 'No puede funcionar', sub: 'Es fútil', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'No se da', sub: 'Y se explica por qué', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Sí se alivia', sub: 'El cuidado sigue', color: '#3f6b52', target: 'seguimiento' }
    ] },
    { title: 'No estamos seguros', sub: 'Meta y fecha', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Prueba con fecha', sub: 'Unos días', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Revisar a diario', sub: 'Mejora o no', color: '#4a5a6b', target: 'seguimiento' }
    ] },
    { title: 'Puede, pero ¿le sirve?', sub: 'Lo dicen sus valores', color: '#3d6470', target: 'diagnostico', leaves: [
      { title: 'Reunión', sub: '¿Qué querría ella?', color: '#3d6470', target: 'complicaciones' },
      { title: 'Retirar con alivio', sub: 'Planear y acompañar', color: '#4a5a6b', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [3, 4] };
export const clasificacionCite = [3, 4, 5];
export const seguimientoCite = [3, 5];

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
  'preguntas': {
    titulo: 'Tres situaciones, tres respuestas',
    fuente: 'Vidal y colaboradores 2024 (dibujo propio).',
    html: pila('fp', 'Cómo distinguir un tratamiento fútil de uno potencialmente inapropiado', 'Si no puede funcionar es fútil y no se da. Si puede funcionar pero quizá no le sirva, se decide según sus valores. Si puede y le sirve, se da y se revisa.', [
      ['No puede funcionar', 'Fútil: no se da y se explica', ROJO],
      ['Puede, pero quizá no le sirva', 'Se decide según lo que ella valora', AMBAR],
      ['Puede y le sirve', 'Se da y se revisa cada día', VERDE]
    ])
  },
  'ley': {
    titulo: 'La ley mexicana, en cuatro ideas',
    fuente: 'Ley General de Salud, artículos 166 Bis 1 y 166 Bis 16 a 21 (dibujo propio).',
    html: pila('fl', 'Qué permite y qué prohíbe la ley en situación terminal', 'Prohibido: obstinación terapéutica. Con consentimiento: medios extraordinarios. Permitido: aliviar, aunque dé sueño. Obligatorio: cuidados básicos.', [
      ['Prohibido', 'Obstinación terapéutica y eutanasia', ROJO],
      ['Solo si ella acepta', 'Medios extraordinarios', AMBAR],
      ['Permitido', 'Aliviar el dolor, aunque dé sueño', VERDE],
      ['Obligatorio', 'Higiene, alimentación e hidratación', AZUL]
    ])
  },
  'pasos': {
    titulo: 'Del pronóstico al acompañamiento',
    fuente: 'Mani y colaboradores 2024 (dibujo propio).',
    html: pila('fd', 'Pasos para limitar el esfuerzo terapéutico', 'Pronóstico honesto, acuerdo del equipo, reunión con la familia, decisión compartida y escrita, y retirar con alivio.', [
      ['Pronóstico honesto', 'Descarta lo reversible y admite la duda', GRIS],
      ['Acuerdo del equipo', 'Un mensaje y un vocero', GRIS],
      ['Reunión con la familia', '¿Qué querría ella?', AZUL],
      ['Decisión compartida y escrita', 'Qué se hace, qué no y por qué', AMBAR],
      ['Retirar con alivio', 'Y no dejarlos solos', VERDE]
    ])
  },
  'prueba': {
    titulo: 'Al llegar la fecha, ¿cómo está?',
    fuente: 'Jöbges y colaboradores 2024 (dibujo propio).',
    html: pila('ft', 'Cómo interpretar una prueba por tiempo limitado', 'Si mejora, continuar. Si no hay cambio, cuenta como que no funcionó. Si empeora, no esperar a la fecha. Si la duda sigue siendo grande, repetir solo como excepción.', [
      ['Mejora', 'Continuar y poner otra meta', VERDE],
      ['Sin cambios', 'No funcionó: pasar a confort', AMBAR],
      ['Empeora', 'No esperar a la fecha para reunirse', ROJO],
      ['Duda grande', 'Otra prueba, solo como excepción', GRIS]
    ])
  },
  'suspender': {
    titulo: 'Qué quitar y qué dejar',
    fuente: 'Mani y colaboradores 2024 (dibujo propio).',
    html: pila('fs', 'Qué se suspende y qué se mantiene cuando la meta es el confort', 'Se quitan estudios, alarmas y tratamientos sin beneficio. Se dejan alivio, higiene y boca. Se agregan visitas y silencio.', [
      ['Se quita', 'Estudios, alarmas, tratamientos sin beneficio', ROJO],
      ['Se deja', 'Alivio, higiene, boca y cambios de posición', VERDE],
      ['Se agrega', 'Visitas abiertas, silencio y privacidad', AZUL]
    ])
  },
  'ventilador': {
    titulo: 'Retirar el ventilador, paso a paso',
    fuente: 'Mani y colaboradores 2024 (dibujo propio).',
    html: pila('fv', 'Pasos para retirar el ventilador', 'Preparar a la familia, comprobar que no hay relajante muscular, aliviar antes, retirar y observar, y quedarse.', [
      ['Prepara a la familia', 'Qué verán y oirán; puede tardar', AZUL],
      ['Sin relajante muscular', 'Comprueba que ya no tenga efecto', ROJO],
      ['Alivia antes', 'Opioide y sedante, y espera el efecto', VERDE],
      ['Retira y observa', 'Esfuerzo y cara, no el monitor', AMBAR],
      ['Quédate', 'Bolo de inmediato si hay malestar', VERDE]
    ])
  }
};
