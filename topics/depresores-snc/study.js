// topics/depresores-snc/study.js - banco de preguntas, caso clínico y tarjetas de repaso.
// Las cifras salen de las mismas fuentes que content.js, y cada explicación dice de cuál.
// Escrito siguiendo .claude/skills/reglas-preguntas/SKILL.md: misma categoría lógica en las cuatro
// opciones, longitudes comparables, distractores plausibles, sin absolutismos que delaten, y la
// posición de `correct` repartida sin patrón a lo largo de todo el banco.

export const quiz = [
  {
    q: 'Un hombre es llevado por somnolencia profunda. Respira 8 por minuto, tiene pupilas puntiformes y responde solo al dolor. ¿Cuál es la primera maniobra?',
    options: [
      'Administrar naloxona intravenosa de inmediato',
      'Obtener gasometría arterial y electrocardiograma',
      'Abrir la vía aérea y ventilar con bolsa y mascarilla',
      'Solicitar toxicología en orina y esperar el resultado'
    ],
    correct: 2,
    explanation: 'La secuencia correcta pone la ventilación antes que el antídoto: corrige la hipercapnia en segundos, previene la descarga simpática asociada a la reversión brusca de la apnea y tiene riesgo mínimo. En un centro de consumo supervisado, el 90 % de las sobredosis se resolvió solo con manejo de la vía aérea. La naloxona es el segundo paso, no el primero; la gasometría mide pero no trata; y la toxicología en orina no debe retrasar nada.',
    dificultad: 'facil'
  },
  {
    q: '¿Cuál es el mecanismo por el que los opioides producen la muerte en la sobredosis?',
    options: [
      'Depresión de la respuesta a la hipercapnia en el tronco encefálico',
      'Apertura directa del canal de cloro del receptor GABA-A',
      'Bloqueo de los canales de sodio del sistema de conducción cardiaco',
      'Desacoplamiento de la fosforilación oxidativa mitocondrial'
    ],
    correct: 0,
    explanation: 'Los receptores mu del tronco modulan la respuesta respiratoria a la hipercapnia y la hipoxemia; apagarlos produce hipoventilación progresiva hasta la apnea. La apertura directa del canal de cloro es el mecanismo de los barbitúricos, el bloqueo de canales de sodio el de los antidepresivos tricíclicos, y el desacoplamiento mitocondrial el de los salicilatos.',
    dificultad: 'facil'
  },
  {
    q: 'En el hospital, con vía venosa y sospecha de tolerancia a opioides, ¿cuál es la dosis inicial de naloxona recomendada?',
    options: [
      '0,4 mg por vía intravenosa',
      '0,04 mg por vía intravenosa',
      '2 mg por vía intravenosa',
      '0,8 mg por vía intramuscular'
    ],
    correct: 1,
    explanation: 'Boyer describe una escalera hospitalaria que empieza en 0,04 mg y sube cada 2 a 3 minutos: 0,5, 2, 4, 10 y 15 mg. Empezar bajo es lo que evita precipitar una abstinencia innecesaria en el paciente tolerante, y permite encontrar la dosis mínima que restaura la ventilación. Las dosis de 0,4 a 0,8 mg corresponden al escenario extrahospitalario, donde quien administra no puede titular.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la meta terapéutica de la naloxona en la sobredosis por opioides?',
    options: [
      'Que el paciente recupere la orientación y la marcha',
      'Que la pupila vuelva a su tamaño basal',
      'Que la saturación de oxígeno supere el 94 %',
      'Que la frecuencia respiratoria y la ventilación se normalicen'
    ],
    correct: 3,
    explanation: 'La meta es la ventilación, no la conciencia: una frecuencia por encima de 10 a 12 por minuto con ventilación eficaz. Perseguir el despertar con dosis crecientes es lo que produce el sobreantagonismo, sobre todo cuando la sedación restante viene de una benzodiacepina o del alcohol. La pupila no es un objetivo terapéutico, y la saturación puede ser normal con hipercapnia progresiva si hay oxígeno suplementario.',
    dificultad: 'facil'
  },
  {
    q: 'Una mujer con sobredosis de alprazolam está somnolienta pero respira a 16 por minuto y protege la vía aérea. ¿Cuál es la conducta más apropiada?',
    options: [
      'Flumazenil 0,2 mg intravenoso para revertir la sedación',
      'Intubación orotraqueal electiva por el riesgo de aspiración',
      'Carbón activado por sonda nasogástrica',
      'Observación con la vía aérea vigilada hasta que despierte'
    ],
    correct: 3,
    explanation: 'La sobredosis de benzodiacepina aislada produce sedación con respiración conservada y se resuelve sola con observación. El flumazenil no está indicado para despertar a un paciente que respira: su lugar es la reversión de la sedación iatrogénica. El carbón añade riesgo de broncoaspiración en un paciente somnoliento, y la intubación no se justifica si la ventilación es adecuada.',
    dificultad: 'facil'
  },
  {
    q: '¿Cuánto dura el efecto de una dosis de naloxona?',
    options: [
      'De 4 a 6 horas',
      'De 20 a 90 minutos',
      'De 3 a 5 minutos',
      'De 8 a 12 horas'
    ],
    correct: 1,
    explanation: 'La naloxona actúa de 20 a 90 minutos, mientras que casi todos los opioides duran más, y la metadona o un parche de fentanilo pueden sostener la toxicidad durante días. De ahí la recaída respiratoria y la regla de contar la observación desde la última dosis de antídoto: 4 a 6 horas tras un opioide de acción corta y un mínimo de 8 si fue de acción larga.',
    dificultad: 'facil'
  },
  {
    q: 'Un paciente con sobredosis mixta recibe naloxona: pasa de 6 a 16 respiraciones por minuto pero sigue dormido. ¿Qué conducta corresponde?',
    options: [
      'Repetir dosis crecientes hasta que despierte',
      'Administrar flumazenil para revertir el componente sedante',
      'Observar la sedación restante sin subir la dosis',
      'Intubar por persistencia de la alteración del estado mental'
    ],
    correct: 2,
    explanation: 'La respuesta parcial es el patrón esperable de la mezcla, no un fracaso del antídoto: la ventilación ya se corrigió y la sedación que queda es del sedante GABA, sobre el que la naloxona no actúa. Subir la dosis solo precipita abstinencia sin ganar nada. El flumazenil añade riesgo en una sobredosis mixta, y la intubación no se justifica mientras la ventilación sea adecuada.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál de estos hallazgos NO forma parte de la tríada clásica de la intoxicación por opioides?',
    options: [
      'Depresión del estado de alerta',
      'Depresión respiratoria',
      'Miosis',
      'Hipotensión arterial'
    ],
    correct: 3,
    explanation: 'La tríada descrita es estupor, depresión respiratoria y miosis. La hipotensión puede aparecer pero no define el cuadro, y es más característica de la intoxicación por barbitúricos. Conviene recordar que ninguno de los tres elementos basta por sí solo: la miosis aparece también con antipsicóticos, anticonvulsivos y etanol, y hay opioides que no la producen.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué opioides pueden cursar con pupilas normales o midriáticas en la sobredosis?',
    options: [
      'Morfina, hidromorfona y oxicodona',
      'Meperidina, propoxifeno y tramadol',
      'Fentanilo, sufentanilo y remifentanilo',
      'Codeína, metadona y buprenorfina'
    ],
    correct: 1,
    explanation: 'Boyer señala que la meperidina, el propoxifeno y el tramadol pueden no producir miosis, igual que ocurre cuando hay una coingesta simpaticomimética o anticolinérgica. Por eso unas pupilas medias o grandes no descartan la intoxicación por opioides si la respiración está deprimida: la pupila orienta, la respiración decide.',
    dificultad: 'intermedio'
  },
  {
    q: 'En la sobredosis de opioide, la eliminación del fármaco cambia de cinética. ¿En qué sentido?',
    options: [
      'Pasa de orden cero a primer orden, con eliminación proporcional',
      'La vida media se acorta por inducción enzimática aguda',
      'Aumenta el aclaramiento renal por diuresis osmótica',
      'Pasa de primer orden a orden cero, con eliminación de cantidad fija'
    ],
    correct: 3,
    explanation: 'Al saturarse las enzimas, la eliminación pasa de primer orden, donde se elimina una fracción constante, a orden cero, donde se elimina una cantidad fija por unidad de tiempo. Eso explica que un pequeño aumento de la dosis dispare la concentración y que la toxicidad dure mucho más de lo que haría pensar la vida media terapéutica del fármaco.',
    dificultad: 'dificil'
  },
  {
    q: '¿En qué situación tiene lugar el carbón activado en la intoxicación por depresores?',
    options: [
      'Ingesta en la última hora con la vía aérea protegida',
      'Cualquier ingesta en las primeras seis horas',
      'Sobredosis de liberación prolongada, sin límite de tiempo',
      'Paciente somnoliento con sonda nasogástrica colocada'
    ],
    correct: 0,
    explanation: 'El carbón se reserva para quien llega dentro de la primera hora y conserva el estado de alerta o tiene la vía aérea protegida. Pasada esa ventana, lo que quedaba ya se absorbió o está en un bezoar que el carbón no alcanza. En un paciente somnoliento es un riesgo de broncoaspiración, y además dificulta ver la anatomía si después hay que intubar.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un hombre lleva 10 horas inmóvil en el suelo tras una sobredosis. Despierta con naloxona y refiere dolor intenso en el muslo, que está firme y edematoso. ¿Cuál es la conducta?',
    options: [
      'Analgesia e hidratación, con control de creatina cinasa en 12 horas',
      'Elevación del miembro y vendaje compresivo',
      'Medición de presiones compartimentales y valoración quirúrgica',
      'Resonancia magnética del muslo para definir la extensión'
    ],
    correct: 2,
    explanation: 'Un compartimento firme, hinchado y con dolor desproporcionado tras horas de inmovilidad obliga a medir presiones y a llamar al cirujano por la posibilidad de fasciotomía. Esperar al control de creatina cinasa pierde tiempo; la compresión empeora la perfusión del compartimento, y la resonancia retrasa una decisión que es clínica y quirúrgica.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el valor de creatina cinasa que define la rabdomiólisis?',
    options: [
      'Cualquier elevación por encima del límite superior normal',
      'Dos veces el límite superior normal',
      'Diez mil unidades por litro',
      'Cinco veces el límite superior normal'
    ],
    correct: 3,
    explanation: 'Boyer define la rabdomiólisis como una creatina cinasa de cinco veces el límite superior normal. Se trata con líquidos, y el bicarbonato no mejora los desenlaces. La cifra absoluta de diez mil unidades circula como regla práctica pero no es la definición, y una elevación leve es frecuente tras cualquier periodo de inmovilidad.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente revertido con naloxona desarrolla hipoxemia y estertores que no estaban al ingreso. ¿Cuál es la explicación más probable?',
    options: [
      'El antídoto produjo edema pulmonar por descarga de catecolaminas',
      'El edema ya existía y solo se auscultó al volver el flujo de aire',
      'Se trata de una reacción anafiláctica a la naloxona',
      'La hipoxemia refleja una sobrecarga de volumen por los líquidos'
    ],
    correct: 1,
    explanation: 'El edema pulmonar estaba descrito en casi todos los casos mortales antes de que existiera la naloxona, y no aparece en quienes reciben infusiones grandes del antídoto. Lo que ocurre es que los estertores solo se oyen cuando vuelve a haber flujo de aire. Es una complicación de la sobredosis, no del tratamiento, y no se maneja con diuréticos.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuál es el tratamiento del edema pulmonar asociado a la sobredosis por opioides?',
    options: [
      'Furosemida intravenosa con restricción de líquidos',
      'Corticoides sistémicos en dosis altas',
      'Oxígeno y apoyo ventilatorio, incluida presión positiva',
      'Morfina para reducir la precarga pulmonar'
    ],
    correct: 2,
    explanation: 'El problema no es sobrecarga de volumen, así que los diuréticos no corrigen el mecanismo y además pueden empeorar la falla renal por mioglobina en el paciente con rabdomiólisis. El manejo es de soporte: oxígeno y, si hace falta, presión positiva. Los corticoides no tienen papel, y dar un opioide a quien se intoxicó con uno carece de sentido.',
    dificultad: 'intermedio'
  },
  {
    q: 'En un paciente intoxicado por opioides que llega en paro cardiaco, ¿qué intervención tiene respaldo en la evidencia?',
    options: [
      'Naloxona intraparo en dosis altas por vía intravenosa',
      'Bicarbonato de sodio por la acidosis respiratoria asociada',
      'Reanimación cardiopulmonar de alta calidad con ventilación',
      'Emulsión lipídica intravenosa como rescate'
    ],
    correct: 2,
    explanation: 'La revisión sistemática del ILCOR revisó 1051 estudios y no encontró beneficio de ninguna intervención avanzada específica del opioide, con certeza de la evidencia muy baja. De cinco estudios sobre naloxona, dos mostraron mejores desenlaces y tres no hallaron asociación; el bicarbonato se asoció a menor supervivencia al alta. Lo que salva es el algoritmo estándar con ventilación.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente con sobredosis de benzodiacepinas deja de respirar. ¿Cuál es la interpretación correcta?',
    options: [
      'Es la evolución habitual de la sobredosis de benzodiacepinas',
      'Indica que hace falta flumazenil de forma urgente',
      'Confirma que la dosis ingerida fue especialmente alta',
      'Obliga a buscar una coingesta o una causa no tóxica'
    ],
    correct: 3,
    explanation: 'Las benzodiacepinas potencian el GABA-A pero no abren el canal por sí solas, así que su efecto tiene techo y rara vez deprimen la respiración en monoterapia. Una apnea en una sobredosis presuntamente aislada señala un opioide coingerido, obstrucción de la vía aérea o una causa que no es tóxica. La dosis no cambia ese techo, y el antídoto no sustituye a la búsqueda del fármaco que falta.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué característica distingue a los barbitúricos de las benzodiacepinas en el receptor GABA-A?',
    options: [
      'Abren el canal de cloro directamente, sin techo de efecto',
      'Se unen a una subunidad distinta y bloquean el canal',
      'Actúan sobre el receptor GABA-B en vez del GABA-A',
      'Requieren la presencia de glicina como coagonista'
    ],
    correct: 0,
    explanation: 'Los barbitúricos abren el canal de cloro de forma directa, sin el techo que tienen las benzodiacepinas, y por eso sí producen depresión respiratoria e hipotensión en monoterapia. Las benzodiacepinas modulan el receptor y necesitan GABA para actuar. El receptor GABA-B es el del baclofeno, y la glicina es coagonista del receptor NMDA, no del GABA-A.',
    dificultad: 'dificil'
  },
  {
    q: 'Un joven llega en coma profundo tras una fiesta. No responde a naloxona ni a flumazenil, y a las tres horas despierta bruscamente, agitado y orientado. ¿Cuál es el diagnóstico más probable?',
    options: [
      'Intoxicación por gammahidroxibutirato',
      'Intoxicación por zolpidem',
      'Estado posictal prolongado',
      'Encefalitis viral en fase inicial'
    ],
    correct: 0,
    explanation: 'El coma del GHB es profundo, no responde a ninguno de los dos antídotos y se resuelve solo, de forma brusca y completa, en 2 a 6 horas, con despertares a veces combativos. No aparece en ninguna toxicología de rutina. El zolpidem sí responde al flumazenil; el estado posictal no se resuelve así de bruscamente, y la encefalitis no cede sola en horas.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la dosis inicial autorizada de flumazenil por vía intravenosa?',
    options: [
      '1 mg en 30 segundos',
      '0,5 mg en bolo rápido',
      '0,2 a 0,3 mg en 15 segundos',
      '0,04 mg, titulando cada 2 minutos'
    ],
    correct: 2,
    explanation: 'La dosis autorizada es de 0,2 a 0,3 mg en 15 segundos; si no hay recuperación del estado de alerta en 60 segundos, se siguen 0,1 mg cada minuto, hasta 1 mg en anestesia o 2 mg en cuidados intensivos. La dosis total habitual es de 0,3 a 0,6 mg. La escalera que empieza en 0,04 mg es la de la naloxona, no la del flumazenil.',
    dificultad: 'intermedio'
  }
  ,
  {
    q: 'Según la revisión sistemática del flumazenil, ¿con qué frecuencia aparecen convulsiones tras su administración en la sobredosis?',
    options: [
      'En menos del 2 % de los pacientes',
      'En alrededor del 10 % de los pacientes',
      'En uno de cada cuatro pacientes',
      'En menos de uno por cada mil pacientes'
    ],
    correct: 0,
    explanation: 'La revisión de Farcas y cols. encontró convulsiones en menos del 2 %, y el metaanálisis Cochrane en 3 de 498 pacientes frente a ninguno de 492 controles, sin ningún estado epiléptico refractario ni muertes. La mayoría de esas convulsiones se asoció a coingesta de antidepresivos tricíclicos, que es precisamente lo que el filtro de selección excluye.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuál es la coingesta que más se asocia a convulsiones por flumazenil y que contraindica su uso?',
    options: [
      'Etanol en concentración elevada',
      'Inhibidores selectivos de la recaptura de serotonina',
      'Antipsicóticos de segunda generación',
      'Antidepresivos tricíclicos'
    ],
    correct: 3,
    explanation: 'Los antidepresivos tricíclicos explican la mayoría de las convulsiones descritas, y por eso el electrocardiograma es obligado antes de administrar flumazenil: un QRS ancho lo contraindica. El etanol es una coingesta frecuentísima pero no es el factor que se asocia a las convulsiones, y los otros dos grupos no figuran como criterio de exclusión en las series publicadas.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la vida media de eliminación del flumazenil?',
    options: [
      'De 4 a 6 horas',
      'De 10 a 20 minutos',
      'De 40 a 80 minutos',
      'De 12 a 24 horas'
    ],
    correct: 2,
    explanation: 'La vida media del flumazenil es de 40 a 80 minutos, mucho más corta que la del diazepam, cuya acción puede llegar a 48 horas y la de su metabolito activo a 100. Por eso la re-sedación es esperable y obliga a observar al menos dos horas tras la última dosis, o a repetir el antídoto.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente epiléptico en tratamiento con clonazepam llega somnoliento tras tomar de más. ¿Qué conducta corresponde?',
    options: [
      'Flumazenil en dosis baja, con vigilancia electroencefalográfica',
      'Flumazenil solo si el electrocardiograma es normal',
      'Observación, sin administrar flumazenil',
      'Carga de levetiracetam antes de revertir la sedación'
    ],
    correct: 2,
    explanation: 'La epilepsia tratada con benzodiacepinas es uno de los criterios que excluyen al paciente del flumazenil: el antagonista retira el anticonvulsivo que lo mantiene estable y puede precipitar una crisis. La conducta es observar con la vía aérea protegida. El electrocardiograma normal no rescata a un paciente excluido por otro criterio.',
    dificultad: 'intermedio'
  },
  {
    q: 'Una mujer con uso diario de clonazepam desde hace cinco años llega sedada tras una ingesta. ¿Por qué se excluye del flumazenil?',
    options: [
      'Porque la tolerancia reduce la eficacia del antagonista',
      'Porque precipita abstinencia y puede provocar una convulsión',
      'Porque el metabolismo hepático está saturado por el uso crónico',
      'Porque el antídoto prolonga la sedación en el usuario crónico'
    ],
    correct: 1,
    explanation: 'En el paciente dependiente, el flumazenil retira bruscamente el agonista de un receptor adaptado y puede desencadenar un síndrome de abstinencia con convulsión. No es un problema de eficacia ni de metabolismo: el antídoto funciona, y precisamente por eso es peligroso aquí. La conducta es observar.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué otro grupo de fármacos revierte el flumazenil además de las benzodiacepinas?',
    options: [
      'Los barbitúricos como el fenobarbital',
      'Los agonistas alfa-2 como la dexmedetomidina',
      'Los antihistamínicos sedantes de primera generación',
      'Los agonistas no benzodiacepínicos como la zopiclona'
    ],
    correct: 3,
    explanation: 'El flumazenil antagoniza también a los agonistas no benzodiacepínicos del mismo receptor, los llamados fármacos Z, entre ellos la zopiclona y el zolpidem. Los barbitúricos actúan en otro sitio del receptor y no se revierten, y ni los antihistamínicos ni la dexmedetomidina comparten ese mecanismo.',
    dificultad: 'dificil'
  },
  {
    q: 'En la serie de Insite con el esquema de 0,4 mg, ¿qué proporción de pacientes necesitó una sola dosis de naloxona?',
    options: [
      'Cerca de la mitad',
      'Alrededor de tres de cada cuatro',
      'Casi todos, más del 95 %',
      'Menos de un tercio'
    ],
    correct: 1,
    explanation: 'Con ese esquema, el 74 % necesitó una sola dosis, el 22 % dos y el 4 % tres, y esas proporciones no cambiaron con la llegada del fentanilo al mercado ilícito. Es el dato que sostiene no empezar con dosis altas: la mayoría responde a poco, y la dosis grande solo añade riesgo de abstinencia.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué se observó al comparar 8 mg de naloxona intranasal frente a 4 mg?',
    options: [
      'Mejoró la supervivencia sin aumentar los efectos adversos',
      'No mejoró la supervivencia y sí la abstinencia precipitada',
      'Disminuyó la necesidad de intubación a la mitad',
      'Acortó el tiempo hasta la recuperación de la conciencia'
    ],
    correct: 1,
    explanation: 'La dosis alta no mejoró la supervivencia y multiplicó por 2,5 el riesgo de abstinencia precipitada. Es una de las cuatro caras del sobreantagonismo, junto con el daño físico, la fuga del paciente del servicio y la reputación del antídoto entre quienes lo han recibido.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Por encima de qué dosis acumulada de naloxona se describió un aumento de complicaciones pulmonares?',
    options: [
      'Por encima de 1 mg',
      'Por encima de 2 mg',
      'Por encima de 4,4 mg',
      'Por encima de 10 mg'
    ],
    correct: 2,
    explanation: 'Quienes recibieron más de 4,4 mg tuvieron complicaciones pulmonares en el 42 % de los casos frente al 26 % con dosis menores. El dato no dice que el antídoto cause el daño, sino que la dosis alta marca a los pacientes más graves y a los revertidos con brusquedad; en cualquier caso, apoya titular en vez de cargar.',
    dificultad: 'dificil'
  },
  {
    q: 'Tras encontrar la dosis de naloxona que restaura la ventilación, ¿cómo se calcula la infusión horaria?',
    options: [
      'La misma dosis cada hora',
      'La mitad de esa dosis cada dos horas',
      'El doble de esa dosis repartido en 24 horas',
      'Dos tercios de esa dosis por hora'
    ],
    correct: 3,
    explanation: 'La infusión horaria habitual son dos tercios de la dosis que funcionó, ajustada después por la respuesta. Se mantiene hasta que el esfuerzo respiratorio y el estado mental sean normales, y tras suspenderla se observa de 4 a 6 horas, porque la recaída puede aparecer cuando el antagonista termina de eliminarse.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuándo está indicada la infusión continua de naloxona en lugar de bolos repetidos?',
    options: [
      'En toda sobredosis de opioide que requirió más de una dosis',
      'Ante depresión respiratoria recurrente tras la reversión inicial',
      'En el paciente con antecedente de consumo crónico',
      'Cuando la toxicología confirma un opioide sintético'
    ],
    correct: 1,
    explanation: 'La depresión respiratoria recurrente es la indicación de infusión continua o, como alternativa, de intubación orotraqueal. Lo que la motiva es el desfase entre la duración del antídoto y la del opioide, no el número de dosis iniciales, ni el antecedente de consumo, ni qué molécula identifique el laboratorio.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente ingirió comprimidos de oxicodona de liberación prolongada hace cuatro horas y respondió a una dosis de naloxona. ¿Cuánto debe observarse?',
    options: [
      'Cuatro horas desde la última dosis de antídoto',
      'Dos horas, si permanece asintomático',
      'Hasta que la toxicología en orina sea negativa',
      'Un mínimo de ocho horas, y habitualmente ingreso'
    ],
    correct: 3,
    explanation: 'Las presentaciones de liberación prolongada, la metadona y los parches de fentanilo exigen un mínimo de ocho horas de observación desde la última dosis de antídoto, y en general ingreso, porque la absorción continúa mucho después de que la naloxona se haya eliminado. Los plazos de 4 a 6 horas corresponden a los opioides de acción corta.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un hombre es traído inconsciente sin antecedentes conocidos y no responde a la naloxona. Al desvestirlo, ¿dónde conviene buscar parches de fentanilo?',
    options: [
      'En la espalda y las nalgas, donde se aplican habitualmente',
      'En axilas, periné, escroto y orofaringe',
      'Solo en los brazos, siguiendo la indicación del fabricante',
      'En los pliegues abdominales y las plantas de los pies'
    ],
    correct: 1,
    explanation: 'Los parches se buscan en axilas, periné, escroto y orofaringe, que son los sitios donde pasan inadvertidos. Se retiran y se lava la piel con agua fría y jabón, porque la absorción continúa después del ingreso. Un parche ingerido puede justificar irrigación intestinal total con polietilenglicol.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué estudio de laboratorio es obligado en toda sobredosis, con independencia del fármaco que refiera el paciente?',
    options: [
      'Concentración sérica de paracetamol',
      'Toxicología completa en orina',
      'Concentración cuantitativa de opioides',
      'Perfil tiroideo con hormona estimulante'
    ],
    correct: 0,
    explanation: 'El paracetamol se pide siempre: se reporta mal, se vende combinado con opioides en los mismos productos y su hepatotoxicidad se pasa por alto con facilidad. La toxicología en orina rara vez cambia la conducta y detecta mal metadona, fentanilo e hidromorfona, y las concentraciones cuantitativas de opioide no miden la gravedad.',
    dificultad: 'facil'
  },
  {
    q: '¿Por qué no sirven las concentraciones cuantitativas de opioide para valorar la gravedad?',
    options: [
      'Porque el laboratorio tarda más de 24 horas en reportarlas',
      'Porque solo detectan morfina y sus metabolitos directos',
      'Porque la tolerancia cambia el significado de la misma cifra',
      'Porque se alteran con la administración previa de naloxona'
    ],
    correct: 2,
    explanation: 'La tolerancia hace que la misma concentración signifique cosas distintas en pacientes distintos: alguien con dosis altas prescritas puede tener cifras muy por encima del rango del laboratorio sin estar intoxicado. Lo que mide la gravedad es la exploración, sobre todo la frecuencia respiratoria y el estado de alerta.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente recibe oxígeno a alto flujo y mantiene una saturación de 98 % mientras respira 8 por minuto. ¿Cómo se interpreta?',
    options: [
      'La oxigenación adecuada descarta hipoventilación significativa',
      'La saturación normal permite diferir la ventilación asistida',
      'La saturación no descarta que la pCO2 esté subiendo sin freno',
      'El oxígeno suplementario corrige el estímulo respiratorio central'
    ],
    correct: 2,
    explanation: 'Con oxígeno suplementario la saturación puede mantenerse normal mientras la pCO2 asciende, porque la oximetría mide oxigenación y no ventilación. El dato que importa es la frecuencia respiratoria contada un minuto entero y, cuando hay duda, la pCO2 de la gasometría; la capnografía avisa antes que la oximetría.',
    dificultad: 'intermedio'
  },
  {
    q: 'En el estudio australiano, ¿qué efecto tuvo implantar una vía de vigilancia de enfermería para el intoxicado por opioides?',
    options: [
      'Redujo la mortalidad hospitalaria a la mitad',
      'Disminuyó el número de intubaciones en un tercio',
      'Acortó la estancia media en urgencias en seis horas',
      'Subió del 29 % al 67 % el uso correcto de naloxona'
    ],
    correct: 3,
    explanation: 'La vía escrita subió del 29 % al 67 % la proporción de episodios documentados de depresión respiratoria que recibieron naloxona, y de 7,5 a 12 las observaciones registradas por paciente. El hallazgo que importa es que, incluso dentro del hospital, la hipoventilación se reconocía mal antes de escribir el procedimiento.',
    dificultad: 'dificil'
  },
  {
    q: 'Una mujer con cirrosis llega confusa, taquicárdica y diaforética, 20 horas después de su última copa. ¿Cuál es el primer estudio a pie de cama?',
    options: [
      'Glucosa capilar',
      'Amonio sérico',
      'Tomografía de cráneo',
      'Electroencefalograma urgente'
    ],
    correct: 0,
    explanation: 'La glucosa capilar va primero en todo paciente con alteración del estado mental, y más aún en el bebedor desnutrido: la hipoglucemia produce un cuadro indistinguible y se corrige en segundos. El amonio no guía la conducta en urgencias, y tanto la tomografía como el electroencefalograma tienen indicación, pero después.',
    dificultad: 'facil'
  },
  {
    q: '¿En qué ventana de tiempo aparece la convulsión por abstinencia alcohólica?',
    options: [
      'En las primeras 6 horas tras el cese',
      'Entre las 8 y las 48 horas, con pico a las 24',
      'Entre el tercer y el quinto día',
      'A partir de la primera semana de abstinencia'
    ],
    correct: 1,
    explanation: 'La guía de la ASAM sitúa la convulsión por abstinencia entre las 8 y las 48 horas tras el cese o la reducción, con el pico alrededor de las 24 horas. El delirio por abstinencia es más tardío, entre las 24 y las 48 horas, y puede aparecer hasta los 3 a 5 días. Solo se diagnostica como tal si hay historia clara de cese o reducción en las 24 a 48 horas previas.',
    dificultad: 'facil'
  },
  {
    q: 'Tras una convulsión por abstinencia alcohólica en urgencias, ¿qué fármaco reduce la recurrencia?',
    options: [
      'Fenitoína intravenosa en dosis de carga',
      'Haloperidol 5 mg por vía intramuscular',
      'Levetiracetam 1 g por vía intravenosa',
      'Lorazepam 2 mg por vía intravenosa'
    ],
    correct: 3,
    explanation: 'Dos miligramos de lorazepam intravenoso bajaron la recurrencia a 6 horas del 24,4 % al 3,0 %, con razón de momios de 10,4. La fenitoína no sirve: tres ensayos no mostraron diferencia frente a placebo. El levetiracetam no tiene evidencia en esta indicación, y el haloperidol es coadyuvante del delirio, nunca el tratamiento de la convulsión.',
    dificultad: 'intermedio'
  }
  ,
  {
    q: '¿Qué dice la evidencia de urgencias sobre la fenitoína en la abstinencia alcohólica?',
    options: [
      'Previene la recurrencia tanto como las benzodiacepinas',
      'Es de elección cuando hay epilepsia conocida asociada',
      'No mostró diferencia frente a placebo en tres ensayos',
      'Reduce la progresión al delirio por abstinencia'
    ],
    correct: 2,
    explanation: 'Tres ensayos no encontraron diferencia frente a placebo en la prevención de la recurrencia de la convulsión por abstinencia. El mecanismo lo explica: la convulsión nace de un desequilibrio gabaérgico, no de un foco epiléptico, y lo que lo corrige es reponer el agonista GABA. En el paciente con epilepsia de base, su anticonvulsivo habitual se mantiene por su propia indicación.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la pauta de tiamina recomendada en el paciente con consumo crónico de alcohol?',
    options: [
      '100 mg por vía parenteral al día, de 3 a 5 días',
      '500 mg por vía intravenosa cada 8 horas durante 2 días',
      '50 mg por vía oral al día de forma indefinida',
      '1 g por vía intramuscular en dosis única'
    ],
    correct: 0,
    explanation: 'La guía de la ASAM recomienda 100 mg parenterales al día durante 3 a 5 días, con preferencia por la vía parenteral si hay desnutrición o malabsorción. Las pautas de 500 mg cada 8 horas se reservan para la encefalopatía de Wernicke establecida, la vía oral no asegura absorción en el desnutrido, y la dosis única no cubre el periodo de riesgo.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un bebedor crónico llega hipoglucémico. ¿Qué orden deben seguir la glucosa y la tiamina?',
    options: [
      'Tiamina al menos 30 minutos antes de la glucosa',
      'Glucosa primero y tiamina solo si aparece confusión',
      'Cualquier orden, o las dos a la vez',
      'Tiamina únicamente si la glucosa no corrige el estado mental'
    ],
    correct: 2,
    explanation: 'La guía de la ASAM es explícita: la tiamina y la glucosa pueden administrarse en cualquier orden o simultáneamente, y la corrección de la hipoglucemia no debe retrasarse por esperar la tiamina. La idea de que la glucosa precipita la encefalopatía de Wernicke si se da primero no sostiene retrasar un tratamiento que salva en minutos.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el puntaje máximo de la escala CIWA-Ar?',
    options: [
      '40 puntos',
      '50 puntos',
      '67 puntos',
      '100 puntos'
    ],
    correct: 2,
    explanation: 'La CIWA-Ar tiene diez ítems: nueve puntúan de 0 a 7 y el de orientación y nublamiento del sensorio de 0 a 4, con un máximo de 67. Menos de 10 es abstinencia leve, de 10 a 18 moderada y 19 o más grave, y esa franja es la que decide si el paciente puede manejarse de forma ambulatoria.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente con delirio por abstinencia está desorientado y alucinando. ¿Por qué no debe usarse el CIWA-Ar para guiar su tratamiento?',
    options: [
      'Porque sobreestima la gravedad en el paciente agitado',
      'Porque depende de síntomas que el paciente debe referir',
      'Porque no incluye los signos autonómicos del delirio',
      'Porque solo está validada en el ámbito ambulatorio'
    ],
    correct: 1,
    explanation: 'El CIWA-Ar se construye sobre síntomas que el paciente tiene que comunicar, de modo que pierde sentido cuando la atención y la conciencia están alteradas. La guía recomienda valorar al paciente con delirio mediante CAM-ICU, RASS, DDS o MINDS. Sí incluye signos autonómicos, y está validada en el hospital.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el tratamiento de primera línea del delirio por abstinencia alcohólica?',
    options: [
      'Haloperidol por vía intravenosa',
      'Dexmedetomidina en infusión continua',
      'Benzodiacepinas por vía intravenosa',
      'Propofol en infusión con intubación electiva'
    ],
    correct: 2,
    explanation: 'Las benzodiacepinas son la primera línea, preferentemente intravenosas, y la administración intermitente es tan eficaz como la infusión continua y más barata. Los antipsicóticos solo se usan como coadyuvante, nunca en monoterapia, y la guía desaconseja los alfa-2 agonistas y los betabloqueadores. Pueden hacer falta dosis muy superiores a las habituales.',
    dificultad: 'facil'
  },
  {
    q: 'En el manejo del delirio por abstinencia, ¿cuál es la meta de sedación?',
    options: [
      'Somnolencia ligera',
      'Sedación profunda sin respuesta al dolor',
      'Paciente despierto y plenamente colaborador',
      'Coma farmacológico con protección de la vía aérea'
    ],
    correct: 0,
    explanation: 'La guía fija la meta en una somnolencia ligera, no en la inconsciencia: la sedación profunda añade riesgo respiratorio y prolonga el delirio. Mantener al paciente plenamente despierto no es realista durante el episodio, y el coma farmacológico solo se contempla ante abstinencia refractaria con indicación propia de intubación.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué grupos de fármacos desaconseja explícitamente la guía en el delirio por abstinencia?',
    options: [
      'Las benzodiacepinas de vida media larga y el fenobarbital',
      'Los antihistamínicos sedantes y los opioides débiles',
      'Los antipsicóticos de segunda generación y el ácido valproico',
      'Los alfa-2 agonistas, los betabloqueadores y el paraldehído'
    ],
    correct: 3,
    explanation: 'La guía indica que los alfa-2 agonistas, los betabloqueadores y el paraldehído no deben usarse: enmascaran los signos autonómicos sin tratar el mecanismo. Las benzodiacepinas de vida media larga son de hecho una opción habitual, y los antipsicóticos se admiten como coadyuvantes junto a la benzodiacepina.',
    dificultad: 'dificil'
  },
  {
    q: 'Un delirio atribuido a abstinencia alcohólica persiste más de 72 horas pese a dosis altas de benzodiacepina. ¿Qué debe replantearse?',
    options: [
      'Que la dosis de benzodiacepina sigue siendo insuficiente',
      'Que se trata de un trastorno psicótico primario',
      'Que el paciente desarrolló encefalopatía de Wernicke irreversible',
      'Que hay delirio por fármacos o abstinencia de otro agente gabaérgico'
    ],
    correct: 3,
    explanation: 'Un delirio que se prolonga más de 72 horas obliga a pensar en delirio inducido por fármacos o en abstinencia de otro agente gabaérgico, como gabapentina o carisoprodol, y a ajustar en consecuencia. Insistir solo en subir la dosis sin revisar el diagnóstico es el error que esa recomendación busca evitar.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué diferencia a la alucinosis alcohólica del delirio por abstinencia?',
    options: [
      'Las alucinaciones son visuales y el paciente está desorientado',
      'Las alucinaciones son auditivas y el sensorio está conservado',
      'Aparece después del quinto día de abstinencia',
      'Cursa siempre con fiebre e hiperactividad autonómica'
    ],
    correct: 1,
    explanation: 'En la alucinosis alcohólica las alucinaciones son predominantemente auditivas y el sensorio está conservado, mientras que el delirio por abstinencia altera de forma global la atención y la conciencia, con alucinaciones visuales e hiperactividad autonómica. Distinguirlas cambia el nivel de vigilancia que necesita el paciente.',
    dificultad: 'intermedio'
  },
  {
    q: 'Según el metaanálisis de 2024, ¿qué resultado dio el fenobarbital frente a las benzodiacepinas en la abstinencia alcohólica en urgencias?',
    options: [
      'Redujo a la mitad el ingreso a terapia intensiva',
      'Aumentó los efectos adversos sin cambiar los ingresos',
      'No mostró diferencia en ingresos ni en efectos adversos',
      'Acortó la duración del delirio en más de un día'
    ],
    correct: 2,
    explanation: 'El metaanálisis de ocho estudios y 2012 episodios no encontró diferencia en ingreso a terapia intensiva (RR 0,92), ingreso hospitalario (0,98) ni efectos adversos (1,1). Un ensayo con 10 mg/kg intravenoso sí redujo el ingreso a terapia intensiva del 25,5 % al 7,8 %, pero los revisores lo calificaron de alto riesgo de sesgo.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué criterios permiten manejar de forma ambulatoria una abstinencia alcohólica desde urgencias?',
    options: [
      'CIWA-Ar menor de 10 y paciente no intoxicado',
      'Cualquier CIWA-Ar si el paciente acepta tratamiento del consumo',
      'CIWA-Ar menor de 25 con acompañante en el domicilio',
      'Ausencia de temblor y de diaforesis, con alcoholemia negativa'
    ],
    correct: 0,
    explanation: 'La guía exige CIWA-Ar menor de 10, o de 10 a 18 sin factores que compliquen, que el paciente no esté intoxicado, que no tenga antecedente de abstinencia complicada ni comorbilidad grave, y que pueda cumplir el seguimiento. Aceptar tratamiento es deseable pero no sustituye a los criterios de gravedad.',
    dificultad: 'intermedio'
  },
  {
    q: 'Tras una convulsión por abstinencia, ¿cuánto tiempo debe observarse al paciente?',
    options: [
      'Dos horas, si no hay recurrencia',
      'Hasta que el CIWA-Ar baje de 5 puntos',
      'Setenta y dos horas en todos los casos',
      'Veinticuatro horas, o seis como mínimo sin vigilancia continua'
    ],
    correct: 3,
    explanation: 'La guía recomienda observar 24 horas tras una convulsión por abstinencia, o un mínimo de 6 horas si no se dispone de observación continua, revalorando cada 1 a 2 horas. El riesgo de recurrencia se concentra en las primeras horas, y el puntaje del CIWA-Ar no sustituye al plazo porque la convulsión puede ocurrir sin otros signos llamativos.',
    dificultad: 'intermedio'
  },
  {
    q: '¿En qué situación está indicado el magnesio en la abstinencia alcohólica?',
    options: [
      'En todo paciente con abstinencia, como profilaxis de la convulsión',
      'Ante hipomagnesemia, arritmia o convulsión previa',
      'Solo si el CIWA-Ar supera los 19 puntos',
      'Cuando el fósforo sérico está por debajo de 1 mg/dL'
    ],
    correct: 1,
    explanation: 'El magnesio se repone ante hipomagnesemia documentada, arritmia o antecedente de convulsión por abstinencia, no de forma universal. El fósforo por debajo de 1 mg/dL es la indicación de reponer fósforo, no magnesio, y la gravedad medida por CIWA-Ar no es por sí sola un criterio de reposición.',
    dificultad: 'dificil'
  },
  {
    q: 'Un hombre de 60 años llega confuso, taquicárdico y diaforético. La familia dice que bebió hasta anoche. ¿Qué estudio distingue la intoxicación de la abstinencia?',
    options: [
      'La alcoholemia',
      'El amonio sérico',
      'La osmolaridad plasmática',
      'El magnesio sérico'
    ],
    correct: 0,
    explanation: 'La intoxicación grave imita la abstinencia, con confusión, taquicardia y diaforesis, y la alcoholemia es lo que las separa cuando la historia no alcanza. El amonio y el magnesio aportan al manejo pero no distinguen los dos cuadros, y la osmolaridad se usa para sospechar alcoholes tóxicos, no para medir etanol.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente presuntamente intoxicado por alcohol no mejora en las horas esperadas. ¿Qué debe hacerse?',
    options: [
      'Prolongar la observación y repetir la alcoholemia',
      'Administrar líquidos intravenosos para acelerar la eliminación',
      'Buscar otra causa del deterioro, incluido un hematoma subdural',
      'Iniciar tiamina en dosis altas y revalorar en 12 horas'
    ],
    correct: 2,
    explanation: 'El coma etílico es un diagnóstico de evolución: el etanol se metaboliza a velocidad casi constante, así que la curva de descenso es predecible y una recuperación más lenta de lo esperado indica otra cosa. El traumatismo craneal con hematoma subdural encabeza esa lista. Los líquidos no aceleran la sobriedad, y la tiamina no explica ni corrige el retraso.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál de estos diagnósticos se confunde con mayor frecuencia con la intoxicación etílica?',
    options: [
      'Crisis tirotóxica',
      'Hematoma subdural',
      'Porfiria aguda intermitente',
      'Insuficiencia suprarrenal aguda'
    ],
    correct: 1,
    explanation: 'El hematoma subdural es el error clásico: el paciente llega con aliento etílico, se atribuye todo al alcohol y la lesión se descubre tarde. La lista incluye además hipoglucemia, encefalopatía de Wernicke, meningitis, estado posictal e hiponatremia. Las otras tres entidades son mucho menos frecuentes en ese contexto.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué proporción de las muertes por trastornos por uso de drogas en 2019 se debió a opioides?',
    options: [
      'Alrededor del 30 %',
      'Alrededor del 50 %',
      'Alrededor del 70 %',
      'Más del 90 %'
    ],
    correct: 2,
    explanation: 'De las 128 000 muertes por trastornos por uso de drogas en 2019, cerca del 70 % correspondió a opioides. Es el dato que explica por qué el tema se organiza alrededor de la depresión respiratoria: ninguna otra familia de depresores concentra una mortalidad comparable.',
    dificultad: 'dificil'
  },
  {
    q: 'En Escocia, ¿qué papel tuvieron las benzodiacepinas en las muertes por drogas de 2021?',
    options: [
      'Estuvieron implicadas en 918 de 1330 muertes',
      'Fueron la causa única en la mayoría de los casos',
      'Aparecieron en menos del 10 % de los casos',
      'No se midieron por falta de pruebas confirmatorias'
    ],
    correct: 0,
    explanation: 'Las benzodiacepinas estuvieron implicadas en 918 de las 1330 muertes por drogas de 2021 en Escocia, sobre todo etizolam y alprazolam no autorizados, y casi siempre junto a un opioide. El dato no contradice que la sobredosis aislada sea benigna: lo que mata es la combinación.',
    dificultad: 'dificil'
  },
  {
    q: 'En los ensayos reunidos sobre flumazenil, ¿qué proporción de los pacientes con sobredosis había tomado una benzodiacepina sola?',
    options: [
      'Alrededor de dos tercios',
      'Menos del 10 %',
      'Más del 80 %',
      'Alrededor de un tercio'
    ],
    correct: 3,
    explanation: 'De 596 pacientes, solo 205, es decir el 34,4 %, habían tomado una benzodiacepina sola; 391 habían tomado varias sustancias, incluidos etanol, barbitúricos, opioides y antidepresivos tricíclicos. Esa cifra es la razón de que el filtro de selección del flumazenil deje fuera a la mayoría de los pacientes reales.',
    dificultad: 'dificil'
  },
  {
    q: 'Un niño de 3 años ingirió un comprimido de oxicodona de liberación prolongada y llega asintomático. ¿Cuál es la conducta?',
    options: [
      'Alta con vigilancia domiciliaria e indicaciones de alarma',
      'Observación de seis horas en urgencias y alta si sigue bien',
      'Ingreso hospitalario aunque esté asintomático',
      'Naloxona profiláctica intramuscular antes del alta'
    ],
    correct: 2,
    explanation: 'El niño de 3 años o menos expuesto a cualquier opioide que no sea de liberación inmediata se ingresa, aunque llegue sin síntomas: la toxicidad puede ser de inicio tardío y mucho más prolongada de lo que su dosis haría pensar. No se administra antídoto a un paciente que no tiene depresión respiratoria.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué conducta corresponde ante la ingesta de un parche de fentanilo?',
    options: [
      'Carbón activado en dosis repetidas cada 4 horas',
      'Irrigación intestinal total con polietilenglicol',
      'Endoscopia urgente para retirar el parche',
      'Lavado gástrico con sonda de grueso calibre'
    ],
    correct: 1,
    explanation: 'La irrigación intestinal total con polietilenglicol puede acelerar la salida del parche y limitar la absorción que continúa mientras permanece en el tubo digestivo. El carbón no adsorbe un reservorio sólido de ese tipo, la endoscopia rara vez lo alcanza y el lavado gástrico no está indicado en esta situación.',
    dificultad: 'dificil'
  },
  {
    q: 'Un paciente intoxicado está apneico y la ventilación con bolsa y mascarilla resulta muy difícil pese a la maniobra de mentón. ¿Qué debe sospecharse?',
    options: [
      'Rigidez de la pared torácica por fentanilo',
      'Neumotórax a tensión espontáneo',
      'Broncoespasmo por hiperreactividad bronquial',
      'Parálisis diafragmática por hipopotasemia'
    ],
    correct: 0,
    explanation: 'El llamado tórax leñoso, con rigidez de la pared torácica y laringoespasmo, aparece en minutos tras el fentanilo y hace muy difícil ventilar con bolsa. También hay que descartar obstrucción por cuerpo extraño. El neumotórax y el broncoespasmo tienen otros hallazgos, y la hipopotasemia no produce ese cuadro de forma aguda.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué alternativa legítima existe a la naloxona en el paciente con sobredosis de opioide y vómito abundante?',
    options: [
      'Flumazenil intravenoso como antagonista de respaldo',
      'Ventilación no invasiva con presión positiva de dos niveles',
      'Carbón activado protegido con antiemético',
      'Intubación orotraqueal para asegurar la ventilación'
    ],
    correct: 3,
    explanation: 'La intubación orotraqueal es una alternativa razonable a la naloxona cuando hay vómito o coingesta masiva, porque asegura la ventilación y protege de la broncoaspiración. El flumazenil no actúa sobre el receptor mu, el carbón añade riesgo, y la ventilación no invasiva es mala elección en quien no protege la vía aérea.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el inicio de acción de la naloxona por vía intravenosa?',
    options: [
      'Menos de 2 minutos',
      'De 5 a 10 minutos',
      'De 2 a 5 minutos',
      'De 15 a 20 minutos'
    ],
    correct: 0,
    explanation: 'Por vía intravenosa actúa en menos de 2 minutos; por vía intramuscular tarda de 2 a 5 y por vía intranasal de 3 a 7. Esa diferencia justifica titular cada 2 a 3 minutos por vía intravenosa y esperar un poco más antes de repetir cuando se administró por otra vía.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué ventaja teórica tiene el nalmefeno sobre la naloxona?',
    options: [
      'Menor riesgo de precipitar abstinencia',
      'Actúa también sobre el receptor GABA-A',
      'Vida media de 10 horas frente a 1,5',
      'Puede administrarse por vía oral con buena biodisponibilidad'
    ],
    correct: 2,
    explanation: 'El nalmefeno tiene una vida media cercana a 10 horas frente a 1,5 de la naloxona, lo que en teoría cubriría la recaída. Está en estudio: por vía intramuscular 1 mg superó a la naloxona intranasal de 4 mg, pero no a la naloxona intramuscular de 2 mg. Una duración mayor implica también abstinencia más prolongada, no menor.',
    dificultad: 'dificil'
  },
  {
    q: 'En un paciente con sobredosis de opioide y antecedente de dependencia, ¿está contraindicada la naloxona?',
    options: [
      'Sí, por el riesgo de abstinencia grave',
      'Sí, salvo que se administre bajo sedación',
      'No, la abstinencia que provoca es desagradable pero no mortal',
      'No, pero debe usarse solo por vía intranasal'
    ],
    correct: 2,
    explanation: 'La naloxona puede administrarse a cualquier paciente con depresión respiratoria, incluido el dependiente: la abstinencia que precipita es desagradable pero no mortal, mientras que la apnea sí lo es. Lo que la dependencia cambia es la dosis inicial, que conviene que sea baja, y la vía, que se elige por el escenario.',
    dificultad: 'facil'
  },
  {
    q: 'Al comparar vías de administración extrahospitalaria, ¿qué resultado se observó con la naloxona intramuscular frente a la intranasal?',
    options: [
      'La intranasal alcanzó concentraciones útiles antes',
      'La intramuscular de 0,8 mg superó a la intranasal de 1,4 mg',
      'Ambas vías resultaron equivalentes en el estudio',
      'La intranasal requirió menos dosis repetidas'
    ],
    correct: 1,
    explanation: 'En el trabajo de Skulberg, la vía intramuscular con 0,8 mg logró concentraciones útiles en el 97,2 % frente al 79,6 % de la intranasal con 1,4 mg. Es un argumento a favor de la vía intramuscular cuando está disponible, aunque la intranasal sigue siendo la más práctica para un respondedor no sanitario.',
    dificultad: 'dificil'
  },
  {
    q: 'Un paciente revertido con naloxona pide irse a los 40 minutos. ¿Qué debe explicársele?',
    options: [
      'Que la ley obliga a permanecer hasta completar la observación',
      'Que la toxicología en orina debe completarse antes del alta',
      'Que necesita una segunda dosis preventiva antes de salir',
      'Que el antídoto dura menos que el opioide y puede recaer'
    ],
    correct: 3,
    explanation: 'La explicación que corresponde es el reloj del antídoto: la naloxona dura de 20 a 90 minutos y el opioide casi siempre más, así que la recaída respiratoria es lo previsible. En la serie de sobredosis presuntas por fentanilo, el 10,4 % se fue antes de ser valorado y el 14,3 % contra consejo médico, y una reversión brusca contribuye a esa fuga.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué debe entregarse al alta a un paciente que sobrevivió a una sobredosis de opioide?',
    options: [
      'Naloxona para la casa con instrucciones para quien conviva con él',
      'Una receta de benzodiacepina para la ansiedad de los primeros días',
      'Un medidor domiciliario de saturación de oxígeno',
      'Una pauta descendente del opioide que venía usando'
    ],
    correct: 0,
    explanation: 'El alta incluye naloxona para la casa, con instrucciones para quien conviva con el paciente, y la oferta de tratamiento del trastorno por consumo. Una benzodiacepina sumaría el segundo freno que precisamente multiplica el riesgo, el oxímetro domiciliario no previene la apnea y la pauta descendente no corresponde a este momento.',
    dificultad: 'facil'
  },
  {
    q: '¿Por qué la toxicología en orina rara vez cambia la conducta en la sobredosis de opioide?',
    options: [
      'Porque el resultado tarda más de 12 horas en la mayoría de los hospitales',
      'Porque detecta mal metadona, fentanilo e hidromorfona',
      'Porque solo detecta consumo en las últimas 24 horas',
      'Porque los resultados falsamente positivos superan a los verdaderos'
    ],
    correct: 1,
    explanation: 'Las tiras estándar detectan mal metadona, fentanilo e hidromorfona, y el manejo cambia poco según cuál sea el opioide, así que el resultado casi nunca modifica lo que se hace. Lo decisivo es que un resultado negativo no justifica dejar de dar naloxona a un paciente apneico.',
    dificultad: 'intermedio'
  },
  {
    q: 'En un paciente con depresión respiratoria y sospecha de tóxico desconocido, ¿qué papel tiene un ensayo terapéutico con naloxona?',
    options: [
      'No está indicado sin confirmación toxicológica previa',
      'Solo si hay miosis franca en la exploración',
      'Es razonable, aunque las pupilas no sean pequeñas',
      'Debe reservarse para después de la intubación'
    ],
    correct: 2,
    explanation: 'Un ensayo terapéutico es razonable ante depresión respiratoria de causa desconocida, aunque las pupilas no sean puntiformes, porque hay opioides que no producen miosis y la respuesta al antídoto es además la prueba diagnóstica más útil a pie de cama. Esperar un resultado de laboratorio no tiene justificación.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué hallazgo gasométrico apoya que la hipoventilación es la causa del cuadro?',
    options: [
      'Acidosis respiratoria con pCO2 elevada',
      'Alcalosis respiratoria con pCO2 baja',
      'Acidosis metabólica con brecha aniónica elevada',
      'Alcalosis metabólica con bicarbonato alto'
    ],
    correct: 0,
    explanation: 'La hipoventilación produce retención de dióxido de carbono y por tanto acidosis respiratoria. Una acidosis metabólica con brecha elevada obliga a pensar en otro tóxico, como alcoholes tóxicos o salicilatos, y una alcalosis respiratoria apunta justo al mecanismo contrario, que es el del salicilato sobre el centro respiratorio.',
    dificultad: 'facil'
  },
  {
    q: 'En el paciente que estuvo horas inmóvil, ¿qué tratamiento corresponde para la rabdomiólisis?',
    options: [
      'Líquidos intravenosos, sin bicarbonato',
      'Bicarbonato de sodio para alcalinizar la orina',
      'Manitol en bolo seguido de furosemida',
      'Restricción hídrica hasta que la creatina cinasa descienda'
    ],
    correct: 0,
    explanation: 'La rabdomiólisis se trata con líquidos, y el bicarbonato no mejora los desenlaces. El manitol con furosemida no tiene respaldo y la restricción hídrica es exactamente lo contrario de lo que necesita un riñón expuesto a mioglobina. Conviene además palpar los compartimentos en cada visita.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué estudio de imagen aporta en el paciente con hipoxemia persistente tras revertir una sobredosis?',
    options: [
      'Tomografía de cráneo simple',
      'Angiotomografía pulmonar',
      'Ecografía abdominal',
      'Radiografía de tórax'
    ],
    correct: 3,
    explanation: 'La radiografía de tórax busca edema pulmonar y broncoaspiración, que son las dos complicaciones que explican la hipoxemia que persiste después del antídoto. La tomografía de cráneo se reserva para el coma inexplicado o con focalidad, y la angiotomografía solo si hay sospecha específica de embolia pulmonar.',
    dificultad: 'facil'
  },
  {
    q: 'Un paciente con sobredosis mixta tiene un QRS de 130 ms en el electrocardiograma. ¿Qué implica para el manejo?',
    options: [
      'Obliga a administrar flumazenil con vigilancia continua',
      'Contraindica el flumazenil y sugiere coingesta de tricíclicos',
      'Indica toxicidad directa de la benzodiacepina sobre la conducción',
      'Requiere marcapasos transitorio antes de cualquier antídoto'
    ],
    correct: 1,
    explanation: 'Un QRS ancho orienta a antidepresivos tricíclicos, que es la coingesta asociada a la mayoría de las convulsiones por flumazenil, y por eso lo contraindica. Las benzodiacepinas no ensanchan el QRS. El manejo pasa a ser el de la toxicidad por tricíclicos, no el del sedante, y el marcapasos no es el primer paso.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué le ocurre al paciente con consumo regular de gammahidroxibutirato cuando ingresa al hospital?',
    options: [
      'Mantiene sedación residual durante varios días',
      'Puede entrar en una abstinencia grave con delirio',
      'Desarrolla tolerancia cruzada que protege de la abstinencia',
      'Presenta hipertensión de rebote sin otros síntomas'
    ],
    correct: 1,
    explanation: 'En una serie australiana de 135 ingresos por abstinencia de GHB, el 16 % desarrolló delirio y el 30 % se fue contra consejo médico; el diazepam y el baclofeno fueron la base del manejo. Anticipar esa abstinencia al ingreso es lo que evita que el cuadro se interprete como agitación sin causa.',
    dificultad: 'dificil'
  },
  {
    q: 'En la intoxicación por barbitúricos, ¿cómo se maneja la hipotensión?',
    options: [
      'Con volumen y vasopresor si es necesario',
      'Con dopamina en dosis renales exclusivamente',
      'Con hemodiálisis urgente como primera medida',
      'Con alcalinización urinaria para acelerar la eliminación'
    ],
    correct: 0,
    explanation: 'La hipotensión del barbitúrico se trata con volumen y, si hace falta, vasopresor. La alcalinización urinaria tiene lugar en la toxicidad por fenobarbital, que es un ácido débil, pero como medida de eliminación y no como tratamiento de la hipotensión, y la depuración extracorpórea no es la primera medida.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué signo cutáneo puede aparecer en la intoxicación profunda por barbitúricos?',
    options: [
      'Eritema malar en alas de mariposa',
      'Livedo reticularis generalizada',
      'Púrpura palpable en miembros inferiores',
      'Ampollas en zonas de presión'
    ],
    correct: 3,
    explanation: 'Las ampollas en zonas de presión, descritas clásicamente en el coma barbitúrico, acompañan al coma profundo con hipotensión, hipotermia y arreflexia. Las otras tres lesiones apuntan a enfermedades autoinmunes o vasculíticas y no forman parte del cuadro tóxico.',
    dificultad: 'dificil'
  },
  {
    q: 'Un hombre con enfermedad pulmonar obstructiva crónica recibe una prescripción de opioide y otra de benzodiacepina. ¿Qué riesgo añade esa combinación?',
    options: [
      'Suma dos mecanismos distintos de depresión respiratoria',
      'Aumenta la biodisponibilidad del opioide por competencia hepática',
      'Prolonga la vida media de la benzodiacepina por saturación renal',
      'Incrementa el riesgo de arritmia por prolongación del QT'
    ],
    correct: 0,
    explanation: 'El GABA apaga la corteza y la respuesta de despertar mientras el receptor mu quita el estímulo respiratorio: dos frenos distintos que se suman, de modo que la apnea aparece con menos dosis de cada uno. El riesgo no nace de una interacción farmacocinética ni de un efecto sobre la repolarización.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué proporción de pacientes con sobredosis presunta por fentanilo abandonó el servicio antes de ser valorada por un médico?',
    options: [
      'Alrededor del 2 %',
      'Más del 40 %',
      'Alrededor del 25 %',
      'Alrededor del 10 %'
    ],
    correct: 3,
    explanation: 'En una serie de 1009 sobredosis presuntas por fentanilo, el 10,4 % se fue antes de ser valorado por un médico y el 14,3 % se retiró contra consejo tras la valoración. Es uno de los costos del sobreantagonismo: una reversión brusca y desagradable empuja al paciente a irse antes de completar la observación.',
    dificultad: 'dificil'
  },
  {
    q: 'Además de la depresión respiratoria, ¿qué explica la hipotermia frecuente en estos pacientes?',
    options: [
      'Alteración directa del centro termorregulador por el opioide',
      'Vasodilatación periférica inducida por la benzodiacepina',
      'Exposición ambiental durante las horas de inmovilidad',
      'Hipotiroidismo secundario al consumo crónico'
    ],
    correct: 2,
    explanation: 'La hipotermia suele deberse al ambiente en quien lleva horas sin moverse, y a veces a intentos de reanimación con agua fría. Importa porque enmascara la exploración neurológica y prolonga el metabolismo del tóxico. No es un efecto central del opioide ni consecuencia de una disfunción tiroidea.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué parámetro detecta la hipoventilación antes que la oximetría y antes que la clínica?',
    options: [
      'La capnografía',
      'La frecuencia cardiaca',
      'El lactato sérico seriado',
      'La presión arterial media'
    ],
    correct: 0,
    explanation: 'La capnografía avisa antes que la oximetría y que la clínica, y es especialmente útil mientras se titula el antídoto y durante la observación de quien recibió un opioide de acción larga. La frecuencia cardiaca, el lactato y la presión arterial cambian tarde y por muchas otras razones.',
    dificultad: 'intermedio'
  },
  {
    q: 'En un paciente que sobrevivió a una sobredosis, ¿por qué importa determinar el motivo del episodio?',
    options: [
      'Porque condiciona la dosis de antídoto en una recaída futura',
      'Porque distingue el intento suicida del trastorno por consumo',
      'Porque define el plazo mínimo de observación hospitalaria',
      'Porque determina si procede notificar el caso a las autoridades'
    ],
    correct: 1,
    explanation: 'Determinar por qué ocurrió es parte del alta: distingue al paciente con intento suicida, que necesita valoración de salud mental, del que necesita tratamiento del trastorno por consumo, y es la diferencia entre un alta y un episodio que se repite. El plazo de observación lo fija el fármaco, no el motivo.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué conducta preventiva corresponde a quien usa opioides tras haber estado abstinente unos días?',
    options: [
      'Reiniciar con la dosis habitual, porque la tolerancia se conserva',
      'Advertir que la tolerancia se pierde y el riesgo de sobredosis aumenta',
      'Cambiar a una presentación de liberación prolongada',
      'Añadir una benzodiacepina para controlar la ansiedad del reinicio'
    ],
    correct: 1,
    explanation: 'La tolerancia se pierde en pocos días de abstinencia, y volver a la dosis previa es una de las situaciones en que más muertes ocurren. La prevención pasa por advertirlo, por no consumir a solas y por tener naloxona en casa. Añadir una benzodiacepina suma el segundo freno, que es justo lo que hay que evitar.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente ingresa por sobredosis y, al segundo día, desarrolla temblor, diaforesis y taquicardia. ¿Qué debe considerarse primero?',
    options: [
      'Recaída de la depresión respiratoria por re-sedación',
      'Infección nosocomial de aparición temprana',
      'Reacción adversa a la naloxona administrada',
      'Abstinencia alcohólica en un bebedor no identificado'
    ],
    correct: 3,
    explanation: 'Esos tres signos en el segundo día dibujan el inicio de la abstinencia alcohólica, que es el reloj que empieza a correr mientras el paciente se despeja. La re-sedación cursa con hipoventilación y somnolencia, no con hiperactividad autonómica, y la naloxona ya habría dejado de actuar mucho antes.',
    dificultad: 'intermedio'
  },
  {
    q: 'En el paciente con abstinencia alcohólica, ¿debe retrasarse el tratamiento hasta tener los resultados de laboratorio?',
    options: [
      'Sí, hasta conocer el magnesio y las enzimas hepáticas',
      'Sí, si hay sospecha de encefalopatía hepática asociada',
      'No, el tratamiento no se retrasa esperando resultados',
      'No, salvo en el paciente con enfermedad renal conocida'
    ],
    correct: 2,
    explanation: 'La guía indica pedir biometría y química completa con enzimas hepáticas y magnesio, pero sin retrasar el tratamiento mientras llegan. En la primera convulsión o ante un patrón nuevo sí se amplía el estudio con exploración neurológica completa, imagen y, si procede, punción lumbar y electroencefalograma.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué escala predice qué paciente alcanzará un CIWA-Ar de 15 o más?',
    options: [
      'La escala PAWSS',
      'La escala CAM-ICU',
      'La escala RASS',
      'La escala AUDIT-C'
    ],
    correct: 0,
    explanation: 'La PAWSS predice quién desarrollará abstinencia grave, con sensibilidad del 93,1 % y especificidad del 99,5 % para un CIWA-Ar de 15 o más. La CAM-ICU y la RASS valoran delirio y sedación, no predicen la gravedad de la abstinencia, y la AUDIT-C es un tamizaje de consumo de riesgo.',
    dificultad: 'dificil'
  },
  {
    q: 'Al titular benzodiacepinas en dosis altas y repetidas en la abstinencia, ¿qué complicaciones metabólicas deben vigilarse?',
    options: [
      'Hipernatremia e hiperglucemia',
      'Hiponatremia y acidosis metabólica',
      'Hipercalcemia y alcalosis respiratoria',
      'Hiperpotasemia e hipofosfatemia'
    ],
    correct: 1,
    explanation: 'La guía advierte vigilar hiponatremia y acidosis metabólica con dosis altas repetidas de lorazepam o diazepam, atribuibles en parte a los excipientes de las presentaciones parenterales. Las otras combinaciones no corresponden a esa advertencia, aunque la hipofosfatemia sí se busca por el estado nutricional del bebedor.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué papel tienen los antipsicóticos en el delirio por abstinencia alcohólica?',
    options: [
      'Son alternativa a las benzodiacepinas si estas fallan',
      'Se usan solo como coadyuvante, nunca en monoterapia',
      'Están contraindicados por el descenso del umbral convulsivo',
      'Sustituyen a la benzodiacepina cuando predominan las alucinaciones'
    ],
    correct: 1,
    explanation: 'La guía los admite solo como coadyuvante de la benzodiacepina, nunca en monoterapia, porque no corrigen el desequilibrio gabaérgico que sostiene el cuadro. No están contraindicados, pero usarlos solos deja sin tratar el mecanismo, incluso cuando las alucinaciones dominan el cuadro.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente con delirio por abstinencia está muy agitado y sin acceso venoso. ¿Cuál es la prioridad?',
    options: [
      'Obtener acceso intravenoso para fármacos y líquidos',
      'Aplicar sujeción mecánica en cuatro puntos',
      'Iniciar benzodiacepina por vía oral en dosis altas',
      'Trasladar de inmediato a estudios de imagen'
    ],
    correct: 0,
    explanation: 'La guía señala el acceso intravenoso inmediato como prioridad, porque de él dependen tanto la sedación como la reposición. La sujeción se usa solo si hace falta para evitar lesiones, la vía oral no es fiable en un paciente agitado y confuso, y los estudios de imagen se realizan cuando el paciente ya está seguro y sedado.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la ventaja de la administración intermitente de benzodiacepina frente a la infusión continua en el delirio por abstinencia?',
    options: [
      'Logra concentraciones plasmáticas más estables',
      'Evita la necesidad de monitorización respiratoria',
      'Permite usar dosis totales mucho menores',
      'Es igual de eficaz y además más barata'
    ],
    correct: 3,
    explanation: 'La guía indica que la administración intermitente es tan eficaz como la infusión continua y más barata. No promete dosis totales menores ni concentraciones más estables, y en ningún caso exime de vigilar la sobresedación y la depresión respiratoria mientras se titula.',
    dificultad: 'dificil'
  },
  {
    q: 'Un paciente llega en coma con miosis y respiración conservada a 18 por minuto, tras tomar risperidona de más. ¿Qué explica la pupila?',
    options: [
      'Un opioide coingerido que todavía no se ha identificado',
      'El propio antipsicótico, que produce miosis sin deprimir la respiración',
      'Una hemorragia pontina que debe descartarse con urgencia',
      'La hipotermia asociada al coma prolongado'
    ],
    correct: 1,
    explanation: 'Antipsicóticos, anticonvulsivos, etanol y otros sedantes producen miosis y coma sin la depresión respiratoria que define la toxicidad por opioide. Por eso la miosis sola no permite inferir intoxicación por opioides: lo que sostiene ese diagnóstico es la hipoventilación, y aquí la ventilación está conservada.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué dos depresores no aparecen en una toxicología de orina de rutina y conviene recordar ante un coma inexplicado?',
    options: [
      'Morfina y codeína',
      'Fenobarbital y diazepam',
      'GHB y etizolam',
      'Etanol y metanol'
    ],
    correct: 2,
    explanation: 'El GHB no aparece en ninguna toxicología de rutina, y las benzodiacepinas nuevas o de mercado ilícito, como el etizolam, se detectan mal o no se detectan. La lista corta ante un coma sin explicación con toxicología negativa incluye además los fármacos Z y los barbitúricos.',
    dificultad: 'intermedio'
  },
  {
    q: 'Después de suspender una infusión de naloxona, ¿cuánto tiempo debe observarse al paciente?',
    options: [
      'Una hora, si la frecuencia respiratoria es normal',
      'De 4 a 6 horas',
      'Doce horas en todos los casos',
      'Hasta la mañana siguiente, con independencia del fármaco'
    ],
    correct: 1,
    explanation: 'Tras suspender la infusión se observa de 4 a 6 horas, el mismo plazo que se aplica desde la última dosis en bolo de un opioide de acción corta. La infusión se mantiene hasta que el esfuerzo respiratorio y el estado mental sean normales, y recién entonces empieza a contar ese periodo.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué hace que el salicilato de metilo y el GHB compartan un problema diagnóstico con los depresores clásicos?',
    options: [
      'Ninguno de los dos se detecta en las pruebas de orina habituales',
      'Los dos producen miosis puntiforme',
      'Los dos responden parcialmente a la naloxona',
      'Los dos cursan con acidosis respiratoria pura'
    ],
    correct: 0,
    explanation: 'La pregunta apunta al mismo hueco de siempre: las pruebas de orina habituales no detectan ni el GHB ni muchos otros tóxicos, así que un resultado negativo no descarta nada. El salicilato se mide aparte y produce alcalosis respiratoria con acidosis metabólica, no un cuadro de depresor.',
    dificultad: 'dificil'
  },
  {
    q: 'En un paciente con sobredosis de benzodiacepina aislada, sin tricíclicos, sin dependencia y sin epilepsia, ¿qué justifica usar flumazenil?',
    options: [
      'Acortar la estancia en urgencias en un paciente estable',
      'Prevenir la broncoaspiración durante la observación',
      'Confirmar el diagnóstico mediante la respuesta al antídoto',
      'Evitar una intubación que de otro modo sería necesaria'
    ],
    correct: 3,
    explanation: 'La indicación defendible en la sobredosis es el caso muy seleccionado en que el antídoto evitaría una intubación. Acortar la estancia no justifica el riesgo en un paciente que va a despertar solo, el diagnóstico no necesita confirmarse así, y la prevención de la broncoaspiración se logra con posición y vigilancia.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuál es la indicación autorizada principal del flumazenil?',
    options: [
      'La sobredosis voluntaria de benzodiacepinas',
      'El coma de origen desconocido en urgencias',
      'La reversión de la sedación iatrogénica durante un procedimiento',
      'La abstinencia de benzodiacepinas en el paciente dependiente'
    ],
    correct: 2,
    explanation: 'Su indicación autorizada es revertir la sedación iatrogénica, que es un escenario controlado, con la dosis conocida y sin coingestas. En el coma de origen desconocido el riesgo de una coingesta que contraindique el antídoto es alto, y en el paciente dependiente lo que hace es precipitar abstinencia.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente responde a 0,5 mg de naloxona y vuelve a hipoventilar a los 50 minutos. ¿Qué indica esa secuencia?',
    options: [
      'Que la dosis inicial fue insuficiente y debe duplicarse',
      'Que hay una coingesta de sedante que no responde al antídoto',
      'Que el antídoto se eliminó antes que el opioide',
      'Que apareció una complicación pulmonar sobreañadida'
    ],
    correct: 2,
    explanation: 'La recaída a los 50 minutos encaja con el desfase previsto entre la duración del antídoto, de 20 a 90 minutos, y la del opioide. La conducta es repetir la dosis e iniciar infusión o valorar intubación, no asumir que la dosis inicial fue baja: funcionó mientras hubo antagonista en el receptor.',
    dificultad: 'intermedio'
  },
  {
    q: 'Al valorar a un paciente intoxicado, ¿con qué técnica debe medirse la frecuencia respiratoria?',
    options: [
      'Contando un minuto entero',
      'Contando quince segundos y multiplicando por cuatro',
      'Tomándola del monitor de impedancia torácica',
      'Estimándola a partir de la curva de pletismografía'
    ],
    correct: 0,
    explanation: 'Se cuenta un minuto entero: las respiraciones son irregulares y con pausas, de modo que un conteo breve extrapolado puede dar una cifra tranquilizadora falsa. El monitor de impedancia confunde movimientos con respiraciones, y la pletismografía mide pulso, no ventilación. La frecuencia respiratoria fue, además, lo que peor se registraba antes de escribir una vía de vigilancia.',
    dificultad: 'facil'
  },
  {
    q: 'Una mujer de 70 años con insuficiencia renal recibe zolpidem y llega somnolienta y con caídas repetidas. ¿Qué factor explica mejor la susceptibilidad?',
    options: [
      'La interacción del zolpidem con el filtrado glomerular reducido',
      'La edad avanzada, que aumenta la sensibilidad a los sedantes',
      'La acumulación del metabolito activo en el tejido adiposo',
      'El efecto anticolinérgico asociado del fármaco'
    ],
    correct: 1,
    explanation: 'La edad avanzada es el factor de riesgo reconocido de sedación prolongada, caídas y confusión con fármacos Z y benzodiacepinas. El zolpidem no depende de forma crítica del aclaramiento renal, no se destaca un metabolito activo acumulable y su perfil no es anticolinérgico.',
    dificultad: 'intermedio'
  },
  {
    q: 'En la exploración del paciente intoxicado, ¿por qué debe desvestirse por completo?',
    options: [
      'Para medir la temperatura central con exactitud',
      'Para valorar el llenado capilar en las cuatro extremidades',
      'Para buscar parches y palpar los compartimentos musculares',
      'Para documentar lesiones con fines medicolegales'
    ],
    correct: 2,
    explanation: 'Desvestir al paciente permite encontrar parches de fentanilo en axilas, periné, escroto y orofaringe, y palpar los compartimentos en busca de la firmeza, el edema y el dolor del síndrome compartimental. Las otras razones existen, pero no son las que cambian el manejo en los primeros minutos.',
    dificultad: 'facil'
  },
  {
    q: 'Un paciente con sobredosis presenta acidosis metabólica con brecha aniónica elevada además de hipercapnia. ¿Qué obliga a considerar?',
    options: [
      'Que la hipoventilación es más grave de lo estimado',
      'Que hay otro tóxico, como alcoholes tóxicos o salicilatos',
      'Que se trata de una cetoacidosis alcohólica aislada',
      'Que la gasometría fue tomada con técnica incorrecta'
    ],
    correct: 1,
    explanation: 'La hipoventilación pura produce acidosis respiratoria; una brecha aniónica elevada añadida señala un segundo mecanismo, y ahí entran los alcoholes tóxicos, los salicilatos y la cetoacidosis o la acidosis láctica por hipoxia prolongada. Atribuirlo todo al depresor deja sin tratar la otra mitad del problema.',
    dificultad: 'dificil'
  },
  {
    q: 'En la prevención de la sobredosis en el hogar, ¿qué recomendación corresponde cuando hay niños pequeños?',
    options: [
      'Guardar los fármacos en su envase original y fuera del alcance',
      'Sustituir los opioides por analgésicos de mostrador',
      'Mantener naloxona intranasal pediátrica en el botiquín',
      'Dividir los comprimidos en pastilleros semanales rotulados'
    ],
    correct: 0,
    explanation: 'La recomendación es que ningún opioide ni sedante quede fuera de su envase ni al alcance, porque en el niño pequeño la intoxicación es más grave y más prolongada de lo que su dosis haría pensar. Los pastilleros abiertos y los envases trasvasados son justamente lo que facilita la ingesta accidental.',
    dificultad: 'facil'
  },
  {
    q: 'Un paciente que recibió flumazenil despierta y, 90 minutos después, vuelve a estar profundamente sedado. ¿Cómo se interpreta?',
    options: [
      'Como una reacción paradójica al antídoto',
      'Como efecto de una segunda ingesta oculta',
      'Como progresión a encefalopatía de otra causa',
      'Como re-sedación esperable por la vida media corta del flumazenil'
    ],
    correct: 3,
    explanation: 'La re-sedación es lo previsible: el flumazenil tiene una vida media de 40 a 80 minutos y la benzodiacepina dura mucho más, de modo que al eliminarse el antagonista el agonista vuelve a ocupar el receptor. Por eso se observa al menos dos horas tras la última dosis, o se repite el antídoto.',
    dificultad: 'intermedio'
  },
  {
    q: 'Al comparar la sobredosis de benzodiacepina con la de barbitúrico, ¿qué dato clínico las separa mejor?',
    options: [
      'El tamaño pupilar',
      'La presencia de nistagmo',
      'La hipotensión con arreflexia',
      'La duración de la amnesia'
    ],
    correct: 2,
    explanation: 'El barbitúrico abre el canal de cloro sin techo de efecto y produce coma con hipotensión, hipotermia y arreflexia, mientras la benzodiacepina rara vez llega a ese punto en monoterapia. La pupila, el nistagmo y la amnesia aparecen en ambos cuadros y no permiten distinguirlos.',
    dificultad: 'dificil'
  },
  {
    q: 'En el paciente con intoxicación etílica aguda, ¿qué intervención acelera la recuperación?',
    options: [
      'La infusión de solución salina a alto volumen',
      'La administración de fructosa intravenosa',
      'El café cargado y la estimulación física',
      'Ninguna: el etanol se metaboliza a velocidad casi constante'
    ],
    correct: 3,
    explanation: 'No se usan líquidos ni fármacos para acelerar la sobriedad porque no funcionan: el etanol se elimina a velocidad casi constante y la curva de descenso es lineal. El manejo es observación con la vía aérea protegida, tiamina parenteral, glucosa si está baja y exploración de la cabeza.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué significa que la sobredosis "solo de benzodiacepinas" deje de respirar, en términos de conducta inmediata?',
    options: [
      'Administrar flumazenil en dosis plena',
      'Ventilar y buscar el fármaco que falta',
      'Solicitar niveles séricos de benzodiacepina',
      'Iniciar infusión de naloxona de forma empírica'
    ],
    correct: 1,
    explanation: 'La conducta es ventilar, que es siempre lo primero, y buscar la coingesta, la obstrucción de la vía aérea o la causa no tóxica que explique la apnea. Los niveles séricos de benzodiacepina no se usan, y el flumazenil en una sobredosis cuyo contenido se desconoce añade riesgo sin resolver la hipoventilación.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente lleva cinco horas en observación tras responder a una sola dosis de naloxona por heroína, respira bien, el paracetamol es indetectable y ya se exploró el motivo. ¿Qué falta para el alta?',
    options: [
      'Entregar naloxona para la casa con instrucciones',
      'Repetir la gasometría antes de la salida',
      'Completar ocho horas de observación',
      'Obtener una toxicología en orina negativa'
    ],
    correct: 0,
    explanation: 'Con un opioide de acción corta, cinco horas desde la última dosis de antídoto cumplen el plazo de 4 a 6 horas. Lo que queda es entregar naloxona para la casa, con instrucciones para quien conviva con el paciente, y ofrecer tratamiento del consumo con una cita concreta. Las ocho horas corresponden a los opioides de acción larga.',
    dificultad: 'intermedio'
  },
  {
    type: 'cascade',
    vignette: 'Un hombre de 34 años es llevado por sus compañeros de trabajo, que lo encontraron dormido en el baño. Respira 7 por minuto, pupilas puntiformes, saturación 86 % al aire ambiente, glucosa capilar 104 mg/dL. No hay antecedentes conocidos.',
    steps: [
      {
        q: '¿Cuál es la primera acción?',
        options: [
          'Naloxona 2 mg intravenosos en bolo',
          'Apertura de la vía aérea y ventilación con bolsa y mascarilla',
          'Intubación orotraqueal de secuencia rápida',
          'Gasometría arterial antes de cualquier intervención'
        ],
        correct: 1
      },
      {
        q: 'Con la ventilación asistida mejora la saturación, pero sigue sin esfuerzo respiratorio propio. ¿Qué dosis de naloxona corresponde en este contexto hospitalario?',
        options: [
          '0,04 mg intravenosos, con escalada cada 2 a 3 minutos',
          '0,4 mg intramusculares, repetibles cada 5 minutos',
          '2 mg intravenosos de entrada, por la gravedad del cuadro',
          '4 mg intranasales, por ser la vía más rápida'
        ],
        correct: 0
      },
      {
        q: 'Con 0,5 mg acumulados respira a 16 por minuto y está somnoliento pero despertable. Cuarenta minutos después vuelve a respirar a 8 por minuto. ¿Qué conducta corresponde?',
        options: [
          'Repetir el bolo e iniciar infusión continua de naloxona',
          'Administrar flumazenil, por posible benzodiacepina asociada',
          'Alta con vigilancia por un acompañante responsable',
          'Observación sin nuevas dosis, esperando la recuperación'
        ],
        correct: 0
      }
    ],
    explanation: 'El caso recorre el orden del tema. Primero se ventila, porque corrige la hipercapnia de inmediato y el 90 % de las sobredosis presenciadas se resuelve solo con eso. Después se titula la naloxona desde 0,04 mg en el hospital, donde se puede subir cada 2 a 3 minutos y donde empezar bajo evita precipitar abstinencia en un paciente de tolerancia desconocida. La recaída a los 40 minutos es el reloj del antídoto, que dura de 20 a 90 minutos mientras el opioide dura más: la depresión respiratoria recurrente es la indicación de infusión continua o, como alternativa, de intubación.',
    dificultad: 'intermedio'
  },
  {
    type: 'cascade',
    vignette: 'Una mujer de 52 años llega sedada tras ingerir, según su hija, "las pastillas para dormir". Respira 15 por minuto, pupilas medias, responde a la voz con habla farfullante. Toma clonazepam a diario desde hace tres años y amitriptilina por dolor neuropático.',
    steps: [
      {
        q: '¿Qué estudio debe obtenerse antes de considerar cualquier antídoto?',
        options: [
          'Electrocardiograma de doce derivaciones',
          'Tomografía de cráneo simple',
          'Concentración sérica de benzodiacepinas',
          'Electroencefalograma urgente'
        ],
        correct: 0
      },
      {
        q: 'El electrocardiograma muestra un QRS de 128 ms. ¿Qué implica para el uso de flumazenil?',
        options: [
          'Permite usarlo si se administra con vigilancia continua',
          'No influye, porque el QRS no es criterio de exclusión',
          'Obliga a reducir la dosis a la mitad',
          'Lo contraindica, por sugerir coingesta de tricíclicos'
        ],
        correct: 3
      },
      {
        q: 'Además del QRS, ¿qué otro dato de esta paciente la excluiría del flumazenil?',
        options: [
          'La edad por encima de 50 años',
          'El habla farfullante como signo de sedación profunda',
          'El tamaño pupilar intermedio',
          'El uso diario de clonazepam desde hace tres años'
        ],
        correct: 3
      }
    ],
    explanation: 'Dos criterios del filtro se cumplen a la vez. El QRS ancho y la amitriptilina señalan coingesta de antidepresivo tricíclico, que es con lo que se asoció la mayoría de las convulsiones descritas tras flumazenil, y por eso el electrocardiograma va antes que el antídoto. El uso diario de clonazepam durante años define dependencia, en la que el antagonista retira bruscamente el agonista de un receptor adaptado y puede desencadenar una convulsión por abstinencia. Con la respiración conservada, la conducta correcta es observar con la vía aérea protegida: ni la edad, ni la disartria, ni la pupila intermedia excluyen a nadie por sí solas.',
    dificultad: 'dificil'
  },
  {
    type: 'cascade',
    vignette: 'Un hombre de 58 años ingresa por neumonía. Bebe alrededor de un litro de destilado al día desde hace veinte años, y su última copa fue la tarde previa al ingreso. Al segundo día de hospitalización está ansioso, tembloroso y diaforético, con frecuencia cardiaca de 112.',
    steps: [
      {
        q: '¿Con qué instrumento debe medirse la gravedad en este momento?',
        options: [
          'CIWA-Ar',
          'CAM-ICU',
          'Glasgow',
          'RASS'
        ],
        correct: 0
      },
      {
        q: 'El CIWA-Ar es de 21 puntos. ¿Cuál es el tratamiento de elección?',
        options: [
          'Haloperidol intravenoso, por la agitación',
          'Benzodiacepina intravenosa guiada por síntomas',
          'Clonidina para controlar la hiperactividad autonómica',
          'Fenitoína para prevenir la convulsión'
        ],
        correct: 1
      },
      {
        q: 'Horas después presenta una convulsión tonicoclónica generalizada que cede sola. ¿Qué conducta reduce la recurrencia?',
        options: [
          'Lorazepam 2 mg por vía intravenosa',
          'Carga de fenitoína intravenosa',
          'Levetiracetam oral en dos tomas diarias',
          'Aumentar la dosis de tiamina parenteral'
        ],
        correct: 0
      }
    ],
    explanation: 'El paciente comunica sus síntomas y conserva la atención, así que el CIWA-Ar es el instrumento adecuado; CAM-ICU y RASS se reservan para el paciente con delirio, donde el CIWA-Ar ya no sirve. Con 21 puntos hay abstinencia grave, y la benzodiacepina guiada por síntomas es el único tratamiento con evidencia sólida: la clonidina y los betabloqueadores están desaconsejados porque enmascaran los signos autonómicos sin tratar el mecanismo, y el haloperidol solo cabe como coadyuvante. Tras la convulsión, 2 mg de lorazepam intravenoso bajaron la recurrencia a 6 horas del 24,4 % al 3,0 %, mientras la fenitoína no mostró diferencia frente a placebo en tres ensayos.',
    dificultad: 'intermedio'
  },
  {
    type: 'cascade',
    vignette: 'Una mujer de 26 años es encontrada en su habitación tras unas doce horas sin que nadie la viera. Está estuporosa, respira 9 por minuto, tiene pupilas puntiformes y la ropa húmeda de orina. Hay un frasco vacío de oxicodona de liberación prolongada junto a la cama.',
    steps: [
      {
        q: 'Tras ventilar y administrar naloxona titulada, ¿qué estudios de laboratorio corresponden en esta paciente?',
        options: [
          'Paracetamol, creatina cinasa, función renal y gasometría',
          'Toxicología en orina ampliada y niveles de opioides',
          'Perfil tiroideo, cortisol y amonio sérico',
          'Panel viral respiratorio y procalcitonina'
        ],
        correct: 0
      },
      {
        q: 'La creatina cinasa es de 9400 U/L, seis veces el límite superior. ¿Cuál es el tratamiento?',
        options: [
          'Líquidos intravenosos, sin bicarbonato',
          'Bicarbonato de sodio para alcalinizar la orina',
          'Manitol seguido de furosemida',
          'Hemodiálisis temprana para retirar la mioglobina'
        ],
        correct: 0
      },
      {
        q: 'Respira bien tras una segunda dosis de naloxona y han pasado cinco horas desde esa dosis. ¿Puede valorarse el alta?',
        options: [
          'Sí, porque superó las cuatro horas de observación',
          'Sí, si un familiar se compromete a vigilarla',
          'No, por tratarse de un opioide de liberación prolongada',
          'No, hasta que la creatina cinasa sea normal'
        ],
        correct: 2
      }
    ],
    explanation: 'El caso reúne lo que el tema separa en tres fichas. Los estudios que cambian la conducta son el paracetamol, obligado en toda sobredosis, y la creatina cinasa con función renal en quien estuvo horas inmóvil; la toxicología en orina y los niveles cuantitativos de opioide no modifican el manejo. La rabdomiólisis, definida por una creatina cinasa de cinco veces el límite superior, se trata con líquidos, y el bicarbonato no mejora los desenlaces. Y el alta se cuenta desde la última dosis de antídoto con el plazo que corresponde al fármaco: la liberación prolongada exige un mínimo de ocho horas y habitualmente ingreso, aunque la creatina cinasa en ascenso ya sería por sí sola razón para no dejarla ir.',
    dificultad: 'intermedio'
  }
];

export const caseSteps = [
  {
    vignette: 'Un hombre de 41 años es llevado a urgencias por su pareja, que lo encontró sentado en el sillón, difícil de despertar. Es portador de dolor lumbar crónico y usa parches de fentanilo, y anoche bebió "unas cervezas" además de tomar alprazolam para dormir. Respira 8 por minuto, saturación 88 % al aire ambiente, pupilas de 2 mm, responde solo al estímulo doloroso. Glucosa capilar 96 mg/dL. ¿Cuál es la primera acción?',
    options: [
      'Administrar naloxona 2 mg intravenosos de inmediato',
      'Abrir la vía aérea y ventilar con bolsa y mascarilla',
      'Obtener gasometría arterial y electrocardiograma',
      'Administrar flumazenil por el alprazolam referido'
    ],
    correct: 1,
    explanation: 'La ventilación va antes que cualquier antídoto: corrige la hipercapnia en segundos, previene la descarga simpática asociada a la reversión brusca de la apnea y casi no tiene riesgo. En un centro de consumo supervisado, el 90 % de las sobredosis se resolvió solo con manejo de la vía aérea. El flumazenil, además, no actúa sobre el receptor mu y añadiría riesgo en una sobredosis mixta.'
  },
  {
    vignette: 'Con bolsa y mascarilla la saturación sube a 97 %, pero el esfuerzo respiratorio propio sigue siendo de 8 por minuto. Se canaliza una vía periférica. ¿Qué dosis inicial de naloxona corresponde?',
    options: [
      '0,04 mg intravenosos, subiendo cada 2 a 3 minutos',
      '0,4 mg intramusculares, repetibles cada 2 a 3 minutos',
      '2 mg intravenosos de entrada, por la gravedad',
      '4 mg intranasales, para asegurar la reversión'
    ],
    correct: 0,
    explanation: 'En el hospital, con vía venosa y un paciente que usa opioides de forma crónica, la escalera empieza en 0,04 mg y sube cada 2 a 3 minutos: 0,5, 2, 4, 10 y 15 mg. Empezar bajo encuentra la dosis mínima que restaura la ventilación y evita precipitar una abstinencia innecesaria. Las dosis de 0,4 a 0,8 mg y las vías intramuscular e intranasal corresponden al escenario extrahospitalario, donde no se puede titular.'
  },
  {
    vignette: 'Con 0,54 mg acumulados respira a 17 por minuto y mantiene la saturación sin apoyo, aunque sigue somnoliento y con habla farfullante. La pareja insiste en que "debería estar despierto ya". ¿Qué conducta corresponde?',
    options: [
      'Subir la naloxona hasta lograr que despierte por completo',
      'Administrar flumazenil para revertir el alprazolam',
      'Observar la sedación restante sin aumentar la dosis',
      'Intubar por persistencia de la alteración del estado mental'
    ],
    correct: 2,
    explanation: 'La meta de la naloxona es la ventilación, no la conciencia. La sedación que queda viene del alprazolam y del alcohol, sobre los que el antagonista mu no actúa, así que subir la dosis solo precipitaría abstinencia sin ganar nada: por encima de 4,4 mg acumulados las complicaciones pulmonares pasaron del 26 % al 42 %. El flumazenil está excluido en una sobredosis mixta, y la intubación no se justifica con la ventilación ya corregida.'
  },
  {
    vignette: 'Al desvestirlo se encuentran dos parches de fentanilo, uno en la axila y otro en el escroto. Se retiran y se lava la piel. Cuarenta minutos después de la última dosis de antídoto, la frecuencia respiratoria vuelve a 9 por minuto. ¿Qué indica esa recaída?',
    options: [
      'Que la dosis inicial de naloxona fue insuficiente',
      'Que el antídoto se eliminó antes que el opioide',
      'Que apareció una complicación pulmonar sobreañadida',
      'Que hay una lesión estructural del tronco encefálico'
    ],
    correct: 1,
    explanation: 'La naloxona dura de 20 a 90 minutos y el fentanilo transdérmico mucho más, así que la reocupación del receptor es lo previsible, no un fracaso de la dosis: funcionó mientras hubo antagonista disponible. La depresión respiratoria recurrente es la indicación de infusión continua de naloxona, calculada en dos tercios de la dosis que funcionó por hora, o de intubación orotraqueal como alternativa.'
  },
  {
    vignette: 'Se inicia infusión de naloxona. El paracetamol sérico es indetectable, la creatina cinasa de 1100 U/L y la función renal normal. A las seis horas la infusión se suspende y el paciente permanece despierto, orientado y con frecuencia respiratoria de 16. ¿Cuándo puede valorarse el alta?',
    options: [
      'De inmediato, porque la infusión ya se suspendió',
      'A las dos horas, si no hay recaída respiratoria',
      'De 4 a 6 horas después de suspender la infusión',
      'A las 24 horas, por tratarse de una sobredosis mixta'
    ],
    correct: 2,
    explanation: 'Tras suspender la infusión se observa de 4 a 6 horas, el mismo plazo que se cuenta desde la última dosis en bolo de un opioide de acción corta, y el reloj empieza cuando la infusión termina, no cuando el paciente despierta. Al alta corresponde entregar naloxona para la casa con instrucciones para quien conviva con él, explorar por qué ocurrió el episodio y dar una cita de seguimiento con fecha.'
  }
];

export const caseSummary = 'El caso recorrió el orden que ordena todo el tema: primero se ventila, porque la hipoventilación es lo que mata y la bolsa actúa antes que cualquier antídoto; después se titula la naloxona desde la dosis baja en el hospital, con la ventilación como meta y no el despertar; la sedación que queda tras recuperar la respiración es del sedante GABA y se observa, no se persigue con más antagonista; los parches se buscan con el paciente desvestido, en axilas, periné y escroto; la recaída a los 40 minutos es el reloj del antídoto, que dura menos que el opioide y por eso obliga a infusión o a intubación; y el alta se cuenta desde la última dosis de antídoto, con naloxona para la casa y el motivo del episodio explorado.';

export const flashcards = [
  { front: '¿Qué receptor usa cada familia de depresores?', back: 'Alcohol, benzodiacepinas, barbitúricos y fármacos Z: receptor <strong>GABA-A</strong>, que apaga la corteza. Opioides: receptor <strong>mu</strong>, que apaga la respuesta respiratoria del tronco. Apagar la corteza duerme; apagar el tronco mata.' },
  { front: 'La regla que ordena todo el tema', back: 'Lo que mata es la <strong>hipoventilación</strong>, no el sueño. Por eso el dato que decide es la frecuencia respiratoria, no la profundidad del coma.' },
  { front: 'Frecuencia respiratoria que orienta a opioide', back: '<strong>12 por minuto o menos</strong> en quien no está simplemente dormido, sobre todo con miosis o estupor. Se cuenta un minuto entero.' },
  { front: 'El primer paso ante un intoxicado apneico', back: '<strong>Vía aérea y ventilación con bolsa y mascarilla</strong>, antes de cualquier antídoto. En una sala de consumo supervisado, el 90 % se resolvió solo con eso.' },
  { front: 'Meta de la naloxona', back: 'Que <strong>respire</strong>: frecuencia por encima de 10 a 12 por minuto con ventilación eficaz. No que despierte, no que hable, no que se levante.' },
  { front: 'Dosis inicial de naloxona en el hospital', back: '<strong>0,04 mg IV</strong>, subiendo cada 2 a 3 minutos: 0,5, 2, 4, 10 y 15 mg. Sin respuesta a 15 mg, es poco probable que sea un opioide.' },
  { front: 'Dosis inicial de naloxona fuera del hospital', back: '<strong>0,4 a 0,8 mg</strong> equivalente intramuscular, repetible cada 2 a 3 minutos. En la serie de Insite, el 74 % necesitó una sola dosis.' },
  { front: 'Duración del efecto de la naloxona', back: '<strong>20 a 90 minutos</strong>, mucho menos que casi cualquier opioide. De ahí la re-sedación y la regla de contar la observación desde la última dosis.' },
  { front: 'Inicio de acción de la naloxona por cada vía', back: 'Intravenosa: menos de 2 minutos. Intramuscular: 2 a 5 minutos. Intranasal: 3 a 7 minutos.' },
  { front: 'Cómo se calcula la infusión de naloxona', back: '<strong>Dos tercios</strong> de la dosis que funcionó, por hora, ajustada por la respuesta. Tras suspenderla, observar de 4 a 6 horas.' },
  { front: 'Indicación de infusión continua de naloxona', back: '<strong>Depresión respiratoria recurrente</strong> tras la reversión. La alternativa legítima es la intubación orotraqueal.' },
  { front: 'Las cuatro caras del sobreantagonismo', back: 'Abstinencia precipitada; daño físico (42 % de complicaciones pulmonares por encima de 4,4 mg frente a 26 %); fuga del paciente (10,4 % se va antes de ser valorado); y mala reputación del antídoto.' },
  { front: '8 mg de naloxona intranasal frente a 4 mg', back: 'No mejoró la supervivencia y <strong>multiplicó por 2,5</strong> el riesgo de abstinencia precipitada.' },
  { front: 'Naloxona intramuscular frente a intranasal', back: '0,8 mg IM alcanzó concentraciones útiles en el <strong>97,2 %</strong> frente al 79,6 % de 1,4 mg intranasal (Skulberg).' },
  { front: '¿Se puede dar naloxona al paciente dependiente?', back: 'Sí. La abstinencia que precipita es desagradable pero <strong>no es mortal</strong>; la apnea sí. Lo que cambia es la dosis inicial, que conviene baja.' },
  { front: 'Observación tras un opioide de acción corta', back: '<strong>4 a 6 horas</strong> desde la última dosis de antídoto, no desde el ingreso.' },
  { front: 'Observación tras un opioide de acción larga', back: 'Mínimo <strong>8 horas</strong> y, por lo general, ingreso. Incluye metadona, liberación prolongada, buprenorfina y parches de fentanilo.' },
  { front: '¿Por qué cambia la cinética en la sobredosis de opioide?', back: 'Por bezoares y vaciamiento gástrico lento, por la vía de consumo, y porque las enzimas se saturan: la eliminación pasa de <strong>primer orden a orden cero</strong>.' },
  { front: 'Opioides que pueden no dar miosis', back: '<strong>Meperidina, propoxifeno y tramadol</strong>, y cualquiera con coingesta simpaticomimética o anticolinérgica. Un opioide sin miosis sigue siendo un opioide.' },
  { front: 'Fármacos que dan miosis sin deprimir la respiración', back: 'Antipsicóticos, anticonvulsivos, etanol y otros sedantes. Por eso <strong>la miosis sola no hace el diagnóstico</strong>.' },
  { front: '¿Dónde se buscan los parches de fentanilo?', back: 'En <strong>axilas, periné, escroto y orofaringe</strong>, con el paciente desvestido. Se retiran y se lava la piel con agua fría y jabón.' },
  { front: 'Parche de fentanilo ingerido', back: '<strong>Irrigación intestinal total con polietilenglicol</strong>: el carbón no adsorbe un reservorio sólido y la absorción continúa mientras esté en el tubo digestivo.' },
  { front: 'Tórax leñoso', back: 'Rigidez de la pared torácica y laringoespasmo por <strong>fentanilo</strong>, en minutos. Explica una ventilación con bolsa imposible pese a la maniobra de mentón.' },
  { front: '¿Por qué una benzodiacepina sola casi nunca mata?', back: 'Potencia el GABA-A pero <strong>no abre el canal por sí sola</strong>: su efecto tiene techo. Los barbitúricos lo abren directamente y por eso sí deprimen la respiración solos.' },
  { front: 'Sobredosis "solo de benzodiacepinas" que deja de respirar', back: '<strong>Falta un fármaco por encontrar</strong>, o hay obstrucción de la vía aérea, o la causa no es tóxica. Primero ventilar, después buscar.' },
  { front: 'Dosis autorizada de flumazenil', back: '<strong>0,2 a 0,3 mg IV en 15 segundos</strong>; si no despierta en 60 segundos, 0,1 mg cada minuto, hasta 1 mg en anestesia o 2 mg en terapia intensiva. Total habitual: 0,3 a 0,6 mg.' },
  { front: 'Vida media del flumazenil', back: '<strong>40 a 80 minutos</strong>, mucho menos que el diazepam, cuya acción puede llegar a 48 horas. La re-sedación es esperable: observar al menos 2 horas.' },
  { front: 'Riesgo de convulsión con flumazenil', back: '<strong>Menos del 2 %</strong> en la revisión sistemática, y 3 de 498 en el metaanálisis Cochrane. Ningún estado epiléptico refractario ni muertes.' },
  { front: 'Los cinco criterios que excluyen del flumazenil', back: 'Tricíclicos coingeridos o QRS ancho; dependencia a benzodiacepinas; epilepsia o benzodiacepina como anticonvulsivo; traumatismo craneal o convulsión en el episodio; y signos que no son de sedante (hiperreflexia, mioclonías, taquicardia).' },
  { front: 'Indicación autorizada principal del flumazenil', back: 'Revertir la <strong>sedación iatrogénica</strong> durante un procedimiento. En la sobredosis, su lugar es el caso muy seleccionado en que evitaría una intubación.' },
  { front: '¿Qué más revierte el flumazenil?', back: 'Los <strong>agonistas no benzodiacepínicos</strong> del mismo receptor: zolpidem y zopiclona. No revierte barbitúricos ni GHB.' },
  { front: 'El coma del GHB', back: 'Profundo, no responde ni a naloxona ni a flumazenil, y <strong>cede solo en 2 a 6 horas</strong>, con despertar brusco y a veces combativo. No aparece en ninguna toxicología de rutina.' },
  { front: 'Barbitúricos: el cuadro', back: 'Coma con <strong>hipotensión, hipotermia y arreflexia</strong>, y ampollas en zonas de presión en lo profundo. La hipotensión se trata con volumen y vasopresor.' },
  { front: 'Coma inexplicado con toxicología negativa', back: 'Lista corta: <strong>GHB, fármacos Z, benzodiacepinas nuevas y barbitúricos</strong>. Ninguno de los cuatro sale en la tira de orina.' },
  { front: '¿Qué se pide en toda sobredosis?', back: '<strong>Glucosa capilar</strong> en el primer minuto y <strong>paracetamol sérico</strong> siempre, más gasometría. La toxicología en orina casi nunca cambia la conducta.' },
  { front: '¿Por qué no sirven los niveles de opioide?', back: 'Un paciente con dosis altas prescritas puede tener cifras <strong>muy por encima del rango</strong> del laboratorio y estar bien. Lo que mide la gravedad es la exploración.' },
  { front: 'Saturación normal con oxígeno suplementario', back: 'No descarta nada: la <strong>pCO2 puede estar subiendo sin freno</strong>. La capnografía avisa antes que la oximetría, y antes que la clínica.' },
  { front: '¿Cuándo tiene lugar el carbón activado?', back: 'Solo dentro de la <strong>primera hora</strong> y con la vía aérea protegida o el estado de alerta conservado. Después dificulta además ver la anatomía al intubar.' },
  { front: 'Definición de rabdomiólisis', back: 'Creatina cinasa de <strong>cinco veces el límite superior</strong>. Se trata con líquidos, y el bicarbonato no mejora los desenlaces.' },
  { front: 'Síndrome compartimental tras la sobredosis', back: 'Compartimento firme, hinchado y con dolor desproporcionado al estiramiento pasivo. Obliga a <strong>medir presiones y llamar al cirujano</strong>.' },
  { front: '¿Causa la naloxona el edema pulmonar?', back: 'No. Estaba en casi todos los casos mortales antes de que existiera el antídoto, y no aparece con infusiones grandes. Los estertores solo <strong>se oyen cuando vuelve el flujo de aire</strong>.' },
  { front: 'Tratamiento del edema pulmonar de la sobredosis', back: 'Oxígeno y apoyo ventilatorio. <strong>No se usan diuréticos</strong>: no es sobrecarga de volumen y pueden empeorar la falla renal por mioglobina.' },
  { front: 'Paro cardiaco por opioides', back: 'Es <strong>hipóxico</strong>, con ritmo no desfibrilable. La revisión del ILCOR no halló beneficio de ninguna intervención específica, y el bicarbonato se asoció a menor supervivencia. Vale lo de siempre: compresiones y ventilación.' },
  { front: 'Coma etílico que no mejora en las horas esperadas', back: 'El alcohol no era el único problema. Primero de la lista: <strong>hematoma subdural</strong>; después hipoglucemia, Wernicke, meningitis, estado posictal e hiponatremia.' },
  { front: '¿Se puede acelerar la sobriedad?', back: 'No. El etanol se metaboliza a <strong>velocidad casi constante</strong> y ningún líquido ni fármaco lo acelera. El manejo es observar con la vía aérea protegida.' },
  { front: 'Tiamina en el bebedor', back: '<strong>100 mg parenterales al día, de 3 a 5 días</strong>. La glucosa no se retrasa esperándola: pueden darse en cualquier orden o a la vez.' },
  { front: 'Ventana de la convulsión por abstinencia alcohólica', back: 'Entre las <strong>8 y las 48 horas</strong> tras el cese o la reducción, con pico alrededor de las 24. Puede ocurrir sin ningún otro signo llamativo.' },
  { front: 'Ventana del delirio por abstinencia', back: 'Entre las <strong>24 y las 48 horas</strong>, y hasta los 3 a 5 días. Si dura más de 72 horas, pensar en fármacos o en abstinencia de otro agente gabaérgico.' },
  { front: 'Tras una convulsión por abstinencia', back: '<strong>Lorazepam 2 mg IV</strong>: bajó la recurrencia a 6 horas del 24,4 % al 3,0 %. La fenitoína no sirve, en tres ensayos. Observar 24 horas, o 6 como mínimo.' },
  { front: 'CIWA-Ar: puntaje y franjas', back: 'Diez ítems, máximo <strong>67</strong>: nueve de 0 a 7 y la orientación de 0 a 4. Menos de 10 leve, 10 a 18 moderada, 19 o más grave. <strong>No sirve en el paciente con delirio.</strong>' },
  { front: 'Escala que predice la abstinencia grave', back: '<strong>PAWSS</strong>: predice un CIWA-Ar de 15 o más con sensibilidad del 93,1 % y especificidad del 99,5 %.' },
  { front: 'Tratamiento del delirio por abstinencia', back: '<strong>Benzodiacepina IV</strong> de primera línea, intermitente (igual de eficaz y más barata), con meta de somnolencia ligera. Antipsicóticos solo como coadyuvante; alfa-2 agonistas, betabloqueadores y paraldehído, no.' },
  { front: 'Alucinosis alcohólica frente a delirio', back: 'Alucinosis: alucinaciones <strong>sobre todo auditivas con el sensorio conservado</strong>. Delirio: alteración global de la atención, alucinaciones visuales e hiperactividad autonómica.' },
  { front: 'Fenobarbital en la abstinencia alcohólica', back: 'Un ensayo con 10 mg/kg IV bajó el ingreso a terapia intensiva del 25,5 % al 7,8 %, pero el metaanálisis de 2012 episodios <strong>no encontró diferencia</strong> frente a benzodiacepinas.' },
  { front: 'Criterios de alta en la abstinencia alcohólica', back: 'CIWA-Ar menor de 10, o de 10 a 18 sin factores que compliquen; <strong>no estar intoxicado</strong>; sin abstinencia complicada previa ni comorbilidad grave; y poder cumplir el seguimiento.' },
  { front: '¿Qué se entrega al alta tras una sobredosis de opioide?', back: '<strong>Naloxona para la casa</strong> con instrucciones para quien conviva con el paciente, oferta de tratamiento del consumo y cita de seguimiento con fecha.' },
  { front: 'La pregunta que falta antes del alta', back: '<strong>¿Por qué pasó?</strong> Identifica a quien necesita valoración de salud mental y a quien necesita tratamiento del consumo. Es la diferencia entre un alta y un episodio que se repite.' },
  { front: 'El niño pequeño con un opioide', back: 'El de <strong>3 años o menos</strong> expuesto a cualquier opioide que no sea de liberación inmediata <strong>se ingresa</strong>, aunque llegue asintomático.' },
  { front: 'La mezcla, en números', back: 'De 596 pacientes con sobredosis en los ensayos de flumazenil, solo <strong>205 (34,4 %)</strong> habían tomado una benzodiacepina sola. La mezcla es la regla.' },
  { front: 'Respuesta parcial a la naloxona', back: 'Respira mejor pero sigue dormido: es el patrón <strong>esperable de la mezcla</strong>, no un fracaso. Se observa la sedación restante, no se sube la dosis.' }
];
