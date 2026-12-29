// topics/sedacion-paliativa/content.js - Sedación paliativa en adultos.
// El alivio de cada síntoma antes de llegar aquí está en `sintomas-final-vida`. La futilidad y la planificación anticipada son
// entradas propias del temario. No cubre niños.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] recomendaciones alemanas 2024, [2] ESMO 2021, [3] guía de mayores de 65 años 2026, [6] revisión de Asia oriental,
//   [7] comodidad durante la sedación, [8] supervivencia, [9] familias, [10] dexmedetomidina. Pasajes leídos: [4] 1.7, 3.11 y tabla de
//   fármacos, y [5] arts. 166 Bis 8, 15, 16 y 21.
// Avisos sobre las fuentes:
//   - [1] resume en parte el marco europeo de 2024, publicado por SAGE. Ese marco NO se usó como fuente, por sus condiciones de uso.
//   - Bolo por vena: [1] da de 2,5 a 5 mg para sedación profunda. [3] da de 5 a 10 mg en sangrado masivo, con el guion perdido en el
//     texto consultado. [4] da 5 mg subcutáneos y de 0,15 a 0,25 mg/kg por vena. Aquí se sigue [1], que se puede repetir a los 5 minutos.
//   - Haloperidol como sedante: [4] lo lista con midazolam en la agitación terminal. [1] dice que trata el delirium y no se usa para sedar.
//   - Vigilancia al inicio: cada 20 minutos [1], de 15 a 30 [3], de 20 a 40 [6]. Se usa la primera.
//   - Supervivencia: todos los estudios son de observación. [1] dice que un riesgo individual pequeño no se puede excluir.
//   - [5] es el texto con reformas hasta el 15 de enero de 2026. El decreto del 22 de diciembre de 2026 no se pudo leer.
//   - La prueba de levomepromazina, fenobarbital y propofol es escasa: se presentan como decisión de especialista.

export const meta = {
  id: 'sedacion-paliativa',
  titulo: 'Sedación paliativa',
  accent: '#4a4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La sedación paliativa es <strong>bajar la conciencia a propósito para aliviar un sufrimiento que ya nada más alivia</strong>. Se hace en personas con una enfermedad que limita la vida, con la menor dosis que funcione y con vigilancia.</p>
<p style="margin:0 0 14px;">Puede ser <strong>ligera</strong>, en la que todavía responde a la voz, o <strong>profunda</strong>. También puede ser <strong>temporal</strong>, para descansar unas horas, o <strong>continua</strong>.</p>
<p style="margin:0;">No busca la muerte ni la adelanta a propósito. Tampoco es dar morfina hasta que la persona se duerma. Es el último recurso, y se decide con ella siempre que se pueda.</p>
<p style="margin:14px 0 0;">Lo clínico sirve en cualquier lugar. <strong>Las reglas legales citadas son de México</strong>: en otros países cambian el consentimiento y lo que se permite.</p>`;
export const definicionCite = [1, 2, 4];

export const bibliografia = [
  'Surges SM, Brunsch H, Przyborek M, Jaspers B, Radbruch L. Neue Empfehlungen zur palliativen Sedierung. Schmerz. 2024;38(5):365-373. doi:10.1007/s00482-024-00825-x',
  'Crawford GB, Dzierzanowski T, Hauser K, Larkin P, Luque-Blanco AI, Murphy I, et al. Care of the adult cancer patient at the end of life: ESMO Clinical Practice Guidelines. ESMO Open. 2021;6(4):100225. doi:10.1016/j.esmoop.2021.100225',
  'Li D, Yang Y, Zhang Y, Yue J, Dong B, Ge M, et al. Guideline for medication management of distressing symptoms in older patients receiving end-of-life palliative care. J Evid Based Med. 2026;19(3):e70160. doi:10.1111/jebm.70160',
  'Consejo de Salubridad General. Guía del Manejo Integral de Cuidados Paliativos. Anexo Único. Diario Oficial de la Federación. México; 14 de agosto de 2018.',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de Salud, Título Octavo Bis. Texto consolidado con reformas publicadas hasta el 15 de enero de 2026. México.',
  'Lee SH, Kwon JH, Won YW, Kang JH. Palliative Sedation in End-of-Life Patients in Eastern Asia: A Narrative Review. Cancer Res Treat. 2022;54(3):644-650. doi:10.4143/crt.2022.187',
  'Rijpstra M, Vissers K, Belar A, Van der Elst M, Surges SM, Adile C, et al. Assessment of the efficacy of palliative sedation in advanced cancer patients by evaluating discomfort levels: a prospective, international, multicenter observational study. BMC Med. 2024;22(1):608. doi:10.1186/s12916-024-03829-7',
  'Tan F, Chen S, Huang L, Chen Y, Wu Y. Continuous palliative sedation in terminally ill patients with cancer: a retrospective observational cohort study from a Chinese palliative care unit. BMJ Open. 2023;13(5):e071859. doi:10.1136/bmjopen-2023-071859',
  'Bäcklund L, Widegren M, Rejnö Å. Family members\' experiences of palliative sedation -a systematic integrative review. BMC Palliat Care. 2026;25(1):56. doi:10.1186/s12904-026-02025-z',
  'Li N, Cui M, Wang Y. Effect of Dexmedetomidine for Palliative Sedation for Refractory Dyspnoea in Patients with Terminal-Stage Cancer. Cancer Manag Res. 2023;15:291-299. doi:10.2147/CMAR.S404934'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Difícil: todavía hay algo que hacer',
      tituloB: 'Refractario: ya se puede hablar de sedación',
      compensada: 'La dosis es baja o se saltó un horario. La aguja está tapada. Tiene la vejiga llena, un tapón de heces o abstinencia. Nadie de paliativos la ha visto.',
      descompensada: 'Ya se buscó la causa. Lo que queda no aliviaría lo suficiente, no lo haría a tiempo o causaría efectos intolerables. Y la persona dice que no lo tolera.'
    },
    laboratorio: [
      { prueba: 'Laboratorio de rutina', utilidad: 'No hace falta para decidir. Pedir calcio, sodio o creatinina solo si corregirlos evitaría la sedación.' }
    ],
    no_invasivos: [
      { metodo: '¿Es un síntoma refractario? (calculadora disponible)', interpretacion: 'Lo deciden juntos: el equipo dice qué opciones quedan y la persona dice qué puede tolerar.', cutoff: 'Basta una de las tres condiciones, más sufrimiento intolerable' },
      { metodo: 'RASS-PAL y ajuste de la dosis (calculadora disponible)', interpretacion: 'Mide qué tan dormida o agitada está. Va de +4 (combativa) a −5 (no responde).', cutoff: 'Ligera: de −1 a −3. Profunda: −4 o −5' },
      { metodo: 'Comodidad observada', interpretacion: 'Mirar 5 minutos: cara, ceño, quejido, tensión y manos inquietas. Es lo que más importa.', cutoff: 'Una persona dormida puede seguir incómoda' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido de vejiga', hallazgos: 'Descarta retención en una persona agitada antes de concluir que el síntoma es refractario.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se describe con dos preguntas. <strong>¿Qué tan profunda?</strong> Ligera, si responde a la voz, o profunda, si no responde. <strong>¿Cuánto dura?</strong> Temporal, menos de 48 horas y luego se despierta, o continua, a veces hasta la muerte. Se empieza por lo más ligero y lo más corto que alivie.',
    escalas: [
      { nombre: '¿Es un síntoma refractario? (calculadora disponible)', componentes: 'Causas revisadas · tres condiciones · lo que tolera la persona · tiempo que queda', formula: 'Una de tres condiciones, más sufrimiento intolerable.', interpretacion: 'Si falta algo, todavía no es refractario: es un síntoma difícil.' },
      { nombre: 'Midazolam: dosis inicial (calculadora disponible)', componentes: 'Meta · vía · edad o fragilidad', formula: 'Ligera: 2,5 mg subcutáneos o 1,25 mg por vena. Profunda: de 5 a 10 mg subcutáneos o de 2,5 a 5 mg por vena.', interpretacion: 'Después, 1 mg por hora. En mayores de 65 años, de 0,5 a 1 mg por hora.' },
      { nombre: 'Bomba de midazolam (calculadora disponible)', componentes: 'Miligramos · volumen total · dosis por hora', formula: 'mL por hora = mg por hora ÷ (mg ÷ mL).', interpretacion: 'Ejemplo: 50 mg en 50 mL son 1 mg por mL. Para 2 mg por hora, la bomba va a 2 mL por hora.' },
      { nombre: 'RASS-PAL y ajuste de la dosis (calculadora disponible)', componentes: 'Respuesta a la voz y al tacto · comodidad · dosis actual', formula: '+4 combativa · 0 despierta y tranquila · −3 se mueve a la voz · −5 no responde.', interpretacion: 'Si está cómoda, no se sube, aunque el número no llegue a la meta.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Qué es y qué no es', color: '#4a4a7a',
      figura: 'diferencias',
      definicion: 'Bajar la conciencia lo necesario para aliviar un sufrimiento refractario. La diferencia con la eutanasia está en el fin, los medios, el resultado y el momento.',
      epidemiologia: 'Según el lugar y la definición, la reciben de 10 a 50 de cada 100 personas al final de la vida.',
      criterios_dx: 'Cuatro datos: busca aliviar, usa la dosis mínima que alivia, mide el éxito por la comodidad y reserva la forma profunda y continua para los últimos días.',
      dx_diferencial: 'La somnolencia por morfina es un efecto adverso, no una sedación paliativa. La eutanasia busca la muerte y usa dosis letales. En México está prohibida.',
      tx_medico: 'Usar el nombre correcto con la familia y en el expediente. Anotar el síntoma, lo que ya se intentó, la meta y la dosis.',
      criterios_tips: 'No decir «vamos a dormirlo» sin explicar. Tampoco sedar a escondidas, sin que la persona o la familia lo sepan.',
      pronostico: 'Principio de doble efecto: el acto es bueno, se busca el alivio, el daño no es el medio para lograrlo y el beneficio lo supera.',
      algoritmo: ['¿Para qué se da?', '¿Es la dosis mínima que alivia?', '¿Cómo se mide que funcionó?', 'Anotarlo todo']
    },
    {
      nombre: 'Síntoma refractario', color: '#8a6a2e',
      figura: 'refractario',
      definicion: 'Un sufrimiento que la persona ya no tolera y que no se puede aliviar con lo habitual. Sin esto no hay indicación de sedar.',
      epidemiologia: 'Lo más común es el delirium, la falta de aire y el dolor. Casi siempre es una suma de síntomas, no uno solo.',
      clinica: 'Preguntarle qué es lo peor, cuánto lo tolera y qué más aceptaría intentar.',
      criterios_dx: 'Una de tres: lo que queda no aliviaría lo suficiente, no aliviaría a tiempo o causaría efectos intolerables. Además, la persona lo vive como intolerable.',
      dx_diferencial: 'Dosis insuficiente, aguja tapada, vejiga llena, tapón de heces, opioide acumulado, abstinencia o una causa sin buscar.',
      tx_medico: 'Repasar el plan con alguien que no lo hizo. Pedir la opinión de paliativos, aunque sea por teléfono.',
      criterios_uci: 'Sufrimiento intenso con muerte cercana: resolverlo el mismo día.',
      criterios_tips: 'No decidirlo solo. El equipo valora lo que queda por hacer y la persona valora lo que puede tolerar.',
      algoritmo: ['Buscar lo que se corrige', '¿Cumple una de tres condiciones?', '¿Le resulta intolerable?', 'Opinión de paliativos', 'Anotar la conclusión']
    },
    {
      nombre: 'Sufrimiento existencial', color: '#6b3d5a',
      definicion: 'Miedo, vacío o pérdida de sentido ante la muerte. Es real, pero sube y baja, y puede ceder con compañía. Por eso es difícil llamarlo refractario.',
      epidemiologia: 'Rara vez es el único motivo. En un estudio europeo fue el motivo principal en 9 de 78 personas sedadas.',
      clinica: 'Preguntar qué le da miedo, qué le falta por decir y si preferiría estar muerta. Buscar depresión, dolor y soledad.',
      criterios_dx: 'Solo se considera refractario después de una valoración completa por personas con experiencia en psicología, trabajo social o apoyo espiritual.',
      dx_diferencial: 'Depresión, delirium, dolor mal tratado o sentirse una carga. Cada uno tiene su propio tratamiento.',
      tx_medico: 'Primero, acompañamiento y tratamiento de lo anterior. Si se decide sedar, empezar con una sedación temporal: a veces el descanso basta.',
      criterios_trasplante: 'Psicología, psiquiatría o apoyo espiritual en todos los casos. Comité de bioética antes de una sedación profunda y continua.',
      criterios_tips: 'No empezar con sedación profunda. No hay acuerdo entre expertos sobre sedar solo por este motivo.',
      algoritmo: ['Escuchar', 'Buscar depresión y dolor', 'Apoyo especializado', 'Sedación temporal si sigue', 'Bioética antes de la continua']
    },
    {
      nombre: 'Cuánto tiempo queda', color: '#3d5a73',
      definicion: 'El tiempo que queda no decide si se puede sedar. Decide qué tipo de sedación conviene.',
      criterios_dx: 'Profunda y continua: solo en los últimos días. Temporal: también antes. Con más de 2 semanas por delante, la sedación es discutida.',
      clinica: 'Buscar señales de los últimos días: no traga, no tiene pulso radial, casi no orina o respira con pausas.',
      tx_medico: 'Anotar en qué se basa el pronóstico. Si hay duda, elegir la forma que se puede revertir.',
      dx_diferencial: 'Una infección, el calcio alto o el exceso de opioide pueden hacer creer que quedan horas.',
      criterios_tips: 'No negar la sedación temporal solo porque la persona no se está muriendo hoy.',
      pronostico: 'En un estudio europeo, la mitad de las sedaciones duró 38 horas o menos. En uno chino, 5 días o menos.'
    },
    {
      nombre: 'Consentimiento y ley en México', color: '#4a5a6b',
      definicion: 'La ley mexicana permite dar fármacos paliativos aunque la persona pierda el estado de alerta, si el fin es aliviar. Exige su consentimiento.',
      clinica: 'Comprobar que entiende qué se le propone, que lo puede explicar con sus palabras y que decide sin presión.',
      criterios_dx: 'En México hace falta consentimiento por escrito ante dos testigos. Si no puede decidir, lo da su representante legal o la persona de su confianza.',
      tx_medico: 'Explicar para qué es, cuánto durará, qué puede salir mal y que quizá ya no pueda conversar. Buscar si dejó voluntades anticipadas y respetarlas.',
      criterios_uci: 'En una crisis, aliviar primero y completar los documentos después. Por eso conviene acordarlo antes.',
      criterios_tips: 'Nunca dar estos fármacos con el fin de acortar la vida: la ley mexicana lo prohíbe y lo sanciona.',
      criterios_trasplante: 'Comité de bioética si hay desacuerdo en la familia o en el equipo.',
      prevencion: 'Hablar de la sedación antes de la crisis, cuando la persona todavía puede decidir.',
      algoritmo: ['¿Puede decidir?', 'Explicar fin, duración y riesgos', 'Buscar voluntades anticipadas', 'Firma ante dos testigos', 'Copia en el expediente']
    },
    {
      nombre: 'Hidratación y alimentación', color: '#2e6b7a',
      definicion: 'Sedar y poner suero son dos decisiones distintas. Ninguna obliga a la otra.',
      criterios_dx: 'Decidir antes de empezar, según lo que quiere la persona, lo que le alivia y cuánto durará la sedación.',
      clinica: 'Preguntar si ya bebía poco, si tiene edema o secreciones y qué significa el suero para la familia.',
      tx_medico: 'Si la sedación es temporal, valorar mantener la hidratación, porque va a despertar. Si es continua y en los últimos días, individualizar.',
      dx_diferencial: 'La boca seca no se quita con suero: se quita humedeciéndola.',
      criterios_tips: 'No poner ni quitar el suero de forma automática por el solo hecho de sedar.',
      pronostico: 'Beber menos puede dar cansancio y boca seca, pero también menos secreciones. Si hay razones religiosas o culturales para seguir, se sigue, salvo que cause daño.',
      prevencion: 'Anotar la decisión y la razón. La ley mexicana incluye la hidratación entre los cuidados básicos.'
    },
    {
      nombre: 'Opioides y otros fármacos que siguen', color: '#4a6b5a',
      definicion: 'La sedación se suma al tratamiento del síntoma, no lo sustituye. Una persona dormida todavía puede tener dolor.',
      epidemiologia: 'En un estudio europeo, 95 de cada 100 personas sedadas siguieron con su opioide.',
      criterios_dx: 'Se conserva lo que da alivio: opioide, antiepiléptico, antiemético y el antipsicótico si hay delirium.',
      tx_farmacologico: 'Seguir con el opioide en la dosis que ya le servía, por la vía subcutánea o por vena. Subirlo solo por dolor o falta de aire.',
      dx_diferencial: 'Sacudidas o quejido con dosis altas de opioide: puede ser neurotoxicidad, no falta de sedación.',
      criterios_tips: 'No usar morfina ni haloperidol para dormir a la persona. La morfina en dosis altas puede causar más dolor, convulsiones y falta de aire.',
      tx_medico: 'Suspender lo preventivo, las tomas de muestra y las alarmas.'
    },
    {
      nombre: 'Midazolam', color: '#8c3a5a',
      figura: 'escalera',
      definicion: 'Es el fármaco de primera elección. Actúa rápido y dura poco, así que la dosis se corrige pronto.',
      epidemiologia: 'En un estudio europeo, la mitad de las personas necesitó 2,3 mg por hora o menos.',
      criterios_dx: 'Primera opción en toda sedación paliativa. Con delirium refractario o consumo de alcohol o drogas, puede empezarse con levomepromazina.',
      tx_farmacologico: 'Ligera: 2,5 mg subcutáneos o 1,25 mg por vena. Profunda: de 5 a 10 mg subcutáneos o de 2,5 a 5 mg por vena. Repetir la mitad a los 20 minutos si es subcutáneo, o a los 5 si es por vena. Infusión: 1 mg por hora; de 0,5 a 1 en mayores de 65 años.',
      tx_medico: 'Ajustar cada 1 a 2 horas. Suelen hacer falta 2 o 3 bolos en las primeras horas.',
      dx_diferencial: 'Si se agita más después de cada dosis, pensar en agitación paradójica.',
      criterios_tips: 'No subir solo la infusión si sufre ahora: tarda en hacer efecto. Primero, otro bolo.',
      pronostico: 'En una serie japonesa, 20 % tuvo presión baja o respiración lenta, y 3,9 % murió por ello. Por eso se empieza con poco y se vigila.',
      algoritmo: ['Elegir meta y vía', 'Bolo', 'Mirar a los 5 o 20 minutos', 'Medio bolo si no alivia', 'Infusión y ajuste cada 1 a 2 horas']
    },
    {
      nombre: 'Sedación ligera', color: '#3f6b52',
      figura: 'rasspal',
      definicion: 'La persona está tranquila, pero responde a la voz. Es el punto de partida, porque quizá todavía pueda despedirse y decir si algo le duele.',
      criterios_dx: 'Síntoma refractario que permite esperar una o dos horas. Meta: RASS-PAL de −1 a −3.',
      tx_farmacologico: 'Midazolam 2,5 mg subcutáneos o 1,25 mg por vena, y después 1 mg por hora. En delirium de personas mayores: de 0,5 a 1 mg por hora, con cambios de 0,5 a 1 mg por hora.',
      tx_medico: 'Vigilar también pulso, presión y saturación, dentro de los límites que se acordaron.',
      dx_diferencial: 'Si no despierta a la voz y está cómoda, quizá recibe más de lo que necesita: bajar un poco.',
      criterios_tips: 'No profundizar para tranquilizar a la familia o al equipo. Se profundiza si la persona sufre.',
      pronostico: 'En una unidad china, 93 de cada 100 sedaciones continuas fueron ligeras.'
    },
    {
      nombre: 'Sedación profunda y continua', color: '#8c2e3a',
      definicion: 'La persona no responde a la voz y se mantiene así hasta que muere. Es la forma que más dudas causa y la que exige más cuidado.',
      criterios_dx: 'Últimos días de vida, y además: la ligera no alivió, o es claro que no aliviaría a tiempo. Meta: RASS-PAL de −4 a −5.',
      tx_farmacologico: 'Midazolam de 5 a 10 mg subcutáneos o de 2,5 a 5 mg por vena, y después infusión ajustada al alivio.',
      tx_medico: 'Antes de empezar: consentimiento, despedida, decisión sobre el suero y opinión de paliativos.',
      criterios_trasplante: 'Comité de bioética si el motivo principal es existencial o si hay desacuerdo.',
      criterios_tips: 'No medir signos vitales que no cambiarían nada. Sí seguir mirando la cara, la boca, la piel y la vejiga.',
      pronostico: 'En los estudios no acortó la vida: 10 contra 9 días en uno chino y 27 contra 26 en uno japonés. Son estudios de observación, y no descartan un riesgo pequeño en una persona concreta.',
      algoritmo: ['¿Falló la ligera?', '¿Quedan días?', 'Consentimiento y despedida', 'Bolo e infusión', 'Mirar comodidad en cada turno']
    },
    {
      nombre: 'Sedación temporal', color: '#5a4a7a',
      definicion: 'Dormir a la persona por un tiempo acordado, menos de 48 horas, y despertarla. Da un descanso o tiempo para que otro tratamiento haga efecto.',
      criterios_dx: 'Síntoma refractario cuando no está en sus últimos días, espera de un tratamiento que tarda, o sufrimiento existencial.',
      clinica: 'Acordar antes cuánto durará, qué se va a revisar al despertar y qué hacer si todo sigue igual.',
      tx_farmacologico: 'Midazolam con el mismo esquema: bolo y 1 mg por hora. Al llegar la hora, bajar la infusión y dejar que despierte.',
      tx_medico: 'Mantener la hidratación que haga falta y vigilar signos vitales, porque se espera que despierte.',
      dx_diferencial: 'Si no despierta, buscar exceso de sedante, fármaco acumulado o avance de la enfermedad.',
      criterios_tips: 'No prometer que el síntoma se habrá ido. Prometer que se va a revisar con ella.',
      pronostico: 'A veces, el descanso basta para tolerar lo que antes era insoportable.'
    },
    {
      nombre: 'Sedación de urgencia', color: '#8c3a3a',
      definicion: 'Sangrado masivo, asfixia o una crisis terminal de dolor o falta de aire. El alivio se necesita en minutos.',
      clinica: 'Terror en la cara, sangre abundante, estridor o intentos de respirar que no sirven.',
      criterios_dx: 'Muerte próxima por un evento que no se puede revertir, con sufrimiento intenso.',
      tx_medico: 'No dejarla sola. Una persona la acompaña y otra trae el fármaco. Toallas oscuras si sangra. Sentarla si se ahoga.',
      tx_farmacologico: 'Midazolam de 2,5 a 5 mg por vena o de 5 a 10 mg subcutáneos. Repetir la mitad a los 5 o 20 minutos hasta que descanse. Conservar el opioide.',
      criterios_uci: 'No esperar a una junta. Si dejó dicho lo que quería, seguirlo.',
      criterios_tips: 'No trasladarla a terapia intensiva si eso no va con lo que pidió.',
      prevencion: 'En tumores de cuello o con riesgo de sangrado: hablarlo antes y dejar la dosis preparada y anotada.',
      algoritmo: ['Quedarse', 'Bolo de midazolam', 'Repetir hasta que descanse', 'Avisar a la familia', 'Hablar después con todos']
    },
    {
      nombre: 'Cuando el midazolam no basta', color: '#5a3d6b',
      definicion: 'Antes de añadir otro sedante hay que buscar una causa. Si no la hay, el siguiente paso es sumar un fármaco, no subir sin límite.',
      criterios_dx: 'Sigue sufriendo con unos 10 mg por hora de midazolam, o se agita más con cada dosis.',
      dx_diferencial: 'Vejiga llena, tapón de heces, dolor, bomba detenida, aguja fuera de lugar o abstinencia de opioide.',
      tx_farmacologico: 'Segundo paso: añadir levomepromazina de 12,5 a 25 mg cada 6 a 8 horas, subcutánea o por vena, o de 0,5 a 8 mg por hora. Tercer paso: propofol desde 1 mg/kg por hora, con aumentos de 0,5 cada 30 minutos.',
      tx_intervencionista: 'El propofol se usa solo en el hospital y por anestesiología o personal con experiencia.',
      criterios_trasplante: 'Cuidados paliativos en todos los casos. Anestesiología si se piensa en propofol.',
      criterios_tips: 'No añadir haloperidol para sedar: sirve para el delirium.',
      pronostico: 'La experiencia es corta. En una serie de 16 personas, el propofol funcionó en 12 y causó respiración lenta en 5.',
      algoritmo: ['Buscar causa', 'Revisar bomba y aguja', 'Llamar a paliativos', 'Añadir levomepromazina', 'Propofol solo con experto']
    },
    {
      nombre: 'Otras opciones: dexmedetomidina y fenobarbital', color: '#6b5a3d',
      definicion: 'Se usan poco y con pocas pruebas. Conviene conocerlas porque aparecen en guías y en algunos hospitales.',
      criterios_dx: 'Dexmedetomidina: cuando se busca que siga despertando y no deprimir la respiración. Fenobarbital: cuando fallan benzodiacepina y antipsicótico.',
      tx_farmacologico: 'Dexmedetomidina de 0,2 a 0,3 mcg/kg por hora, con ajuste entre 0,2 y 1. Fenobarbital: la guía mexicana da de 200 a 600 mg en 24 horas en infusión subcutánea.',
      tx_medico: 'Vigilar pulso y presión con dexmedetomidina: puede bajarlos.',
      criterios_tips: 'No usarlas por primera vez sin alguien con experiencia al lado.',
      pronostico: 'El estudio de dexmedetomidina para falta de aire tuvo solo 17 personas y no la comparó con midazolam.'
    },
    {
      nombre: 'Vigilar la comodidad', color: '#3d6b6b',
      definicion: 'El éxito no es que esté dormida, sino que ya no sufra. Por eso se mide la comodidad, además de la profundidad.',
      epidemiologia: 'En un estudio con 78 personas, la incomodidad bajó de 9,4 a 3,8 puntos (de 27) en las primeras 6 horas.',
      criterios_dx: 'Está cómoda si la cara y el cuerpo están relajados, sin ceño, quejido ni manos inquietas. Se mira durante 5 minutos.',
      clinica: 'Después, medir el RASS-PAL: primero hablarle, luego tocarla.',
      tx_medico: 'Cada 20 minutos hasta lograr el alivio. Después, al menos 3 veces al día. Signos vitales solo si la sedación es ligera o temporal, o si cambiarían la conducta.',
      dx_diferencial: 'El ruido al respirar no indica por sí solo que sufra. Mirar la cara.',
      criterios_tips: 'No confiar solo en la escala de sedación: algunas personas muy dormidas seguían incómodas.',
      pronostico: 'Con sedación profunda, 4 de cada 100 mediciones todavía mostraron mucha incomodidad.',
      algoritmo: ['Mirar 5 minutos', 'Hablarle y tocarla', '¿Cómoda?', 'Ajustar', 'Anotar la hora y la dosis']
    },
    {
      nombre: 'Familia y equipo', color: '#6b4a5a',
      definicion: 'La familia suele agradecer el alivio, pero también sufre: ya no puede conversar con la persona y teme haber adelantado la muerte.',
      epidemiologia: 'La angustia crece cuanto más dura la sedación. En un estudio, cerca de un tercio creyó que acortó la vida.',
      clinica: 'Preguntar qué han entendido, qué temen y quién falta por despedirse.',
      tx_medico: 'Antes: explicar para qué es, cuánto puede durar y qué van a ver, y dar tiempo para despedirse. Durante: informar cada día y decirles lo mismo entre todos. Después: buscarlos y escuchar sus dudas.',
      criterios_tips: 'No cargarles la decisión. Se les pregunta qué querría la persona; la indicación es del equipo.',
      criterios_trasplante: 'Psicología o trabajo social si hay culpa, conflicto o niños.',
      pronostico: 'También afecta al personal, sobre todo si hay desacuerdo o se alarga. Todos deben saber la razón y la meta. Reunirse antes y después.',
      prevencion: 'Decirles que pueden tocarla y hablarle, y que la enfermedad es la que causa la muerte.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La persona sedada necesita el mismo cuidado que antes, o más: ya no puede pedir nada.',
    parametros: [
      'Comodidad: cara, quejido, tensión y manos',
      'RASS-PAL y la meta que se acordó',
      'Dosis por hora y bolos de las últimas 24 horas',
      'Boca, ojos, piel, vejiga y recto',
      'Aguja y bomba en cada turno',
      'Cómo está la familia y qué dudas tiene'
    ],
    criterios_uci_general: 'Es urgente que siga sufriendo después de dos bolos, que se agite más con el midazolam o que la bomba falle. Llamar a paliativos en ese momento.',
    criterios_tips_general: 'No suspender el opioide, no retirar los cuidados de higiene y no dejar de hablarle. Quitar alarmas y estudios que no cambian lo que se hace.',
    criterios_trasplante_general: 'Cuidados paliativos en todos los casos. Comité de bioética si hay desacuerdo o si el motivo principal es existencial. Anestesiología si se piensa en propofol.',
    prevencion: '<strong>Cada día</strong>, preguntarse tres cosas: ¿está cómoda?, ¿es la dosis más baja que lo logra?, ¿sigue siendo lo que ella quería? <strong>Anotar</strong> la respuesta, la hora y la dosis.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1]: el fin, los medios, el resultado y el momento distinguen la sedación de la muerte a petición. [5], art. 166 Bis 21.
  'Qué es y qué no es': { definicion: [1], epidemiologia: [2], criterios_dx: [1], dx_diferencial: [1, 5], pronostico: [4, 6] },
  // [2]: "(i) not adequately relieve distress, (ii) not provide relief in an appropriate time frame or (iii) be associated with intolerable toxicity".
  'Síntoma refractario': { definicion: [1], epidemiologia: [1, 2], criterios_dx: [1, 2], tx_medico: [1, 2], criterios_tips: [1] },
  // [7], tabla 2: "Existential suffering 9 (12%)". [6]: "consensus has not been reached".
  'Sufrimiento existencial': { definicion: [1], epidemiologia: [1, 7], criterios_dx: [1], tx_medico: [1], criterios_trasplante: [1], criterios_tips: [1, 6] },
  // [2]: "...as is use of sedation where expected prognosis is >2 weeks". [7]: mediana de 38 h. [8]: mediana de 5 días.
  'Cuánto tiempo queda': { definicion: [1], criterios_dx: [1, 2], criterios_tips: [1], pronostico: [7, 8] },
  // [5]: arts. 166 Bis 8 (quién decide), 15 fracción II (por escrito ante dos testigos), 16 (pérdida del estado de alerta) y 21.
  'Consentimiento y ley en México': { definicion: [5], criterios_dx: [5], tx_medico: [1, 4], criterios_tips: [5], prevencion: [1, 6] },
  'Hidratación y alimentación': { definicion: [1], criterios_dx: [1], tx_medico: [1], dx_diferencial: [2], criterios_tips: [1], pronostico: [1], prevencion: [5] },
  // [7], tabla 2: opioides durante la sedación en 74 de 78. [6]: "the use of opioids is not recommended for the purposes of PS".
  'Opioides y otros fármacos que siguen': { epidemiologia: [7], criterios_dx: [1, 2], tx_farmacologico: [1, 2], criterios_tips: [1, 6] },
  // [1], tabla 1. [3]: "continuous infusion should be initiated at a low rate (e.g., 0.5-1 mg/h)". [6]: 20 % y 3,9 %.
  'Midazolam': { definicion: [1], epidemiologia: [7], criterios_dx: [1], tx_farmacologico: [1, 3], tx_medico: [1], dx_diferencial: [1, 6], pronostico: [6] },
  'Sedación ligera': { definicion: [1], criterios_dx: [1, 3], tx_farmacologico: [1, 3], tx_medico: [1], pronostico: [8] },
  // [8]: 10 y 9 días tras emparejar. [6] cita la cohorte japonesa: 27 y 26 días.
  'Sedación profunda y continua': { criterios_dx: [1], tx_farmacologico: [1], tx_medico: [1, 2, 5], criterios_trasplante: [1], criterios_tips: [1], pronostico: [1, 6, 8] },
  'Sedación temporal': { definicion: [1], criterios_dx: [1], tx_farmacologico: [1], tx_medico: [1], pronostico: [1] },
  // [4], 3.11: emergencias que justifican la sedación. [1]: profunda si la ligera no alivia a tiempo, como en urgencias.
  'Sedación de urgencia': { definicion: [2, 4], criterios_dx: [1, 4], tx_farmacologico: [1] },
  // [1], tabla 1: levomepromazina y propofol. [6]: propofol, 12 de 16 y depresión respiratoria en 5.
  'Cuando el midazolam no basta': { criterios_dx: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [6] },
  // [10]: dosis inicial de 0,2 a 0,3 y ajuste de 0,2 a 1 µg/kg·h. [4], tabla: fenobarbital "200-600 mg / 24 hrs ISCC".
  'Otras opciones: dexmedetomidina y fenobarbital': { criterios_dx: [4, 10], tx_farmacologico: [4, 10], tx_medico: [10], pronostico: [10] },
  // [7]: incomodidad de 9,4 a 3,8; con RASS-PAL de -4 o -5, 8 de 200 mediciones con incomodidad alta.
  'Vigilar la comodidad': { definicion: [1, 7], epidemiologia: [7], criterios_dx: [7], tx_medico: [1], dx_diferencial: [7], criterios_tips: [7], pronostico: [7] },
  'Familia y equipo': { definicion: [9], epidemiologia: [9], tx_medico: [1, 9], pronostico: [1] }
};

export const estigmasTitulo = 'Frases que cambian el plan';
export const estigmas = [
  { s: '«Doctor, ya duérmanlo»', p: 'Petición de la familia', desc: 'Preguntar qué ven y qué temen. Buscar lo que se corrige y averiguar qué querría la persona.' },
  { s: '«¿Eso no es eutanasia?»', p: 'Duda frecuente', desc: 'No. Se busca aliviar, con la menor dosis que funcione. La enfermedad es la que causa la muerte.' },
  { s: '«Súbele a la morfina para que se duerma»', p: 'Fármaco equivocado', desc: 'La morfina trata dolor y falta de aire. Para sedar se usa midazolam.' },
  { s: '«Ya no quiero seguir así»', p: 'Sufrimiento existencial', desc: 'Sentarse y escuchar. Buscar depresión, dolor y miedo antes de hablar de sedación.' },
  { s: '«Está bien dormida, pero frunce el ceño»', p: 'Dormida e incómoda', desc: 'Buscar dolor, vejiga llena o aguja tapada. Dar un rescate de opioide si parece dolor.' },
  { s: '«Entonces, ¿ya le quitan el suero?»', p: 'Dos decisiones distintas', desc: 'La sedación no obliga a quitarlo ni a ponerlo. Se decide aparte y se anota la razón.' }
];

export const escalaRefs = {
  '¿Es un síntoma refractario? (calculadora disponible)': [1, 2],
  'Midazolam: dosis inicial (calculadora disponible)': [1, 3],
  'RASS-PAL y ajuste de la dosis (calculadora disponible)': [1, 3, 7]
};
export const escalaCalc = {
  '¿Es un síntoma refractario? (calculadora disponible)': 'sintomaRefractario',
  'Midazolam: dosis inicial (calculadora disponible)': 'midazolamInicio',
  'Bomba de midazolam (calculadora disponible)': 'bombaMidazolam',
  'RASS-PAL y ajuste de la dosis (calculadora disponible)': 'ajusteSedacion'
};

export const compGroups = [
  { title: 'Decidir', items: ['Qué es y qué no es', 'Síntoma refractario', 'Sufrimiento existencial', 'Cuánto tiempo queda', 'Consentimiento y ley en México'] },
  { title: 'Antes de empezar', items: ['Hidratación y alimentación', 'Opioides y otros fármacos que siguen'] },
  { title: 'Sedar', items: ['Midazolam', 'Sedación ligera', 'Sedación profunda y continua', 'Sedación temporal', 'Sedación de urgencia'] },
  { title: 'Si no basta', items: ['Cuando el midazolam no basta', 'Otras opciones: dexmedetomidina y fenobarbital'] },
  { title: 'Cuidar', items: ['Vigilar la comodidad', 'Familia y equipo'] }
];

export const complicacionesIntro = 'Dieciséis fichas, desde decidir si el síntoma es refractario hasta acompañar a la familia. Son para adultos. Cómo aliviar cada síntoma antes de llegar aquí se explica en el tema de dolor y síntomas al final de la vida.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce o a quién se aplica',
  laboratorio: 'Laboratorio y mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'La pregunta no es «¿la sedamos?», sino «¿ya hicimos todo lo que podía aliviarla?». Se contesta con la persona, el equipo y alguien de cuidados paliativos.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Decidir' },
  { id: 'clasificacion', label: 'Escalas y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y familia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Sufrimiento que no cede', color: '#4a4a7a', target: 'definicion' },
  branches: [
    { title: 'Decidir', sub: 'Con la persona', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Refractario', sub: 'Una de tres condiciones', color: '#8a6a2e', target: 'diagnostico' },
      { title: 'Consentir', sub: 'Por escrito, dos testigos', color: '#4a5a6b', target: 'complicaciones' },
      { title: 'Suero', sub: 'Decisión aparte', color: '#2e6b7a', target: 'complicaciones' }
    ] },
    { title: 'Sedar', sub: 'La menor dosis que alivia', color: '#8c3a5a', target: 'clasificacion', leaves: [
      { title: 'Ligera', sub: 'Responde a la voz', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Temporal', sub: 'Menos de 48 horas', color: '#5a4a7a', target: 'complicaciones' },
      { title: 'Profunda', sub: 'Solo en los últimos días', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Cuidar', sub: 'Sigue igual que antes', color: '#3d6b6b', target: 'seguimiento', leaves: [
      { title: 'Comodidad', sub: 'Mirar 5 minutos', color: '#3d6b6b', target: 'clasificacion' },
      { title: 'Opioide', sub: 'No suspenderlo', color: '#4a6b5a', target: 'complicaciones' },
      { title: 'Familia', sub: 'Antes, durante y después', color: '#6b4a5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], no_invasivos: [1, 7] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const lineas = (y, xs, x = 22) => xs.map((t, i) => `<text x="${x}" y="${y + i * 20}" font-size="13.5" fill="var(--ink)">${t}</text>`).join('');
const marco = (x, y, w, h, t, color, xs) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="${w}" height="5" rx="2" fill="${color}"/>
  <text x="${x + 14}" y="${y + 28}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  ${lineas(y + 52, xs, x + 14)}`;
const nivel = (i, num, t, color) => `
  <rect x="6" y="${6 + i * 26}" width="44" height="22" rx="4" fill="${color}"/>
  <text x="28" y="${22 + i * 26}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${num}</text>
  <text x="62" y="${22 + i * 26}" font-size="13.5" fill="var(--ink)">${t}</text>`;

export const figuras = {
  'diferencias': {
    titulo: 'Sedación paliativa y eutanasia',
    fuente: 'Surges 2024 y Ley General de Salud de México (dibujo propio).',
    html: `<svg viewBox="0 0 480 190" role="img" aria-labelledby="sd-title sd-desc">
      <title id="sd-title">Diferencias entre sedación paliativa y eutanasia</title>
      <desc id="sd-desc">Sedación paliativa: busca aliviar, usa la dosis mínima que alivia, funcionó si hay comodidad y es legal en México. Eutanasia: busca la muerte, usa una dosis letal, funcionó si la persona muere y está prohibida en México.</desc>
      ${marco(6, 6, 228, 148, 'Sedación paliativa', VERDE, ['Fin: aliviar', 'Medio: dosis mínima', 'Éxito: está cómoda', 'México: permitida'])}
      ${marco(246, 6, 228, 148, 'Eutanasia', ROJO, ['Fin: causar la muerte', 'Medio: dosis letal', 'Éxito: la persona muere', 'México: prohibida'])}
      <text x="8" y="179" font-size="13.5" fill="var(--ink)">La diferencia se nota en la dosis y en lo que se anota.</text>
    </svg>`
  },
  'refractario': {
    titulo: '¿Difícil o refractario?',
    fuente: 'Surges 2024 y ESMO 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="rf-title rf-desc">
      <title id="rf-title">Pasos para decidir si un síntoma es refractario</title>
      <desc id="rf-desc">Uno: buscar lo que se corrige. Dos: comprobar si lo que queda no alivia lo suficiente, no alivia a tiempo o causa efectos intolerables. Tres: preguntar a la persona si lo tolera. Cuatro: pedir la opinión de paliativos.</desc>
      ${caja(6, 58, '1. Buscar lo que se corrige', 'Dosis, aguja, vejiga, recto, abstinencia', VERDE)}
      ${caja(72, 58, '2. ¿Cumple una de tres?', 'No alivia bastante, no a tiempo, o daña demasiado', AMBAR)}
      ${caja(138, 58, '3. ¿Le resulta intolerable?', 'Lo dice ella; si no puede hablar, se observa', AMBAR)}
      ${caja(204, 58, '4. Otra opinión', 'Cuidados paliativos, aunque sea por teléfono', AZUL)}
    </svg>`
  },
  'escalera': {
    titulo: 'Tres escalones',
    fuente: 'Surges 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 232" role="img" aria-labelledby="es-title es-desc">
      <title id="es-title">Orden de los fármacos en la sedación paliativa</title>
      <desc id="es-desc">Primero midazolam, bolo y 1 miligramo por hora. Segundo, añadir levomepromazina si se pasa de 10 miligramos por hora. Tercero, propofol, solo con experto y en el hospital. La morfina y el haloperidol no se usan para sedar.</desc>
      ${caja(6, 58, '1. Midazolam', 'Bolo y 1 mg por hora; ajustar cada 1 a 2 horas', VERDE)}
      ${caja(72, 58, '2. Añadir levomepromazina', 'Si se pasa de 10 mg por hora de midazolam', AMBAR)}
      ${caja(138, 58, '3. Propofol', 'Solo en el hospital y con un experto', ROJO)}
      <text x="8" y="220" font-size="13.5" fill="var(--ink)">Morfina y haloperidol siguen si hacen falta, pero no para sedar.</text>
    </svg>`
  },
  'rasspal': {
    titulo: 'RASS-PAL',
    fuente: 'Surges 2024 y Rijpstra 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="rp-title rp-desc">
      <title id="rp-title">Escala RASS-PAL</title>
      <desc id="rp-desc">De más 4, combativa, a menos 5, no responde. La sedación ligera va de menos 1 a menos 3 y la profunda, de menos 4 a menos 5.</desc>
      ${[['+4', 'Combativa', ROJO], ['+3', 'Muy agitada', ROJO], ['+2', 'Agitada', AMBAR], ['+1', 'Inquieta', AMBAR], ['0', 'Despierta y tranquila', AZUL], ['−1', 'Abre los ojos a la voz, más de 10 segundos', VERDE], ['−2', 'Abre los ojos a la voz, menos de 10 segundos', VERDE], ['−3', 'Se mueve a la voz, sin mirar', VERDE], ['−4', 'Solo responde al tacto', '#4a4a7a'], ['−5', 'No responde', '#4a4a7a']].map(([a, b, c], i) => nivel(i, a, b, c)).join('')}
      <text x="8" y="287" font-size="13.5" fill="var(--ink)">Ligera: de −1 a −3. Profunda: −4 y −5.</text>
    </svg>`
  }
};
