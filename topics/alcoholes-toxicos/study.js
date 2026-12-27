// topics/alcoholes-toxicos/study.js - banco de preguntas, caso clínico y tarjetas.
// Todos los números provienen de las fuentes citadas en content.js y coinciden con las calculadoras del tema.

export const quiz = [
  {
    q: '¿Por qué el metanol y el etilenglicol no son tóxicos por sí mismos?',
    options: [
      'Porque el riñón los elimina íntegros antes de que alcancen a producir algún daño celular',
      'Porque el daño lo hacen los ácidos en que los convierte la alcohol deshidrogenasa',
      'Porque se unen a proteínas plasmáticas y quedan inactivos en la sangre',
      'Porque el hígado los almacena y los libera de forma muy lenta'
    ],
    correct: 1,
    explanation: 'Ambos embriagan pero no envenenan: la alcohol deshidrogenasa los oxida a su aldehído y la aldehído deshidrogenasa al ácido, que es el veneno. Por eso el antídoto bloquea esa primera enzima.',
    dificultad: 'facil'
  },
  {
    q: '¿Cuál es el metabolito responsable del daño visual del metanol?',
    options: ['El ácido oxálico', 'El ácido fórmico', 'El ácido glicólico', 'El ácido láctico'],
    correct: 1,
    explanation: 'El formato inhibe la citocromo oxidasa en la retina y el nervio óptico, donde la demanda de ATP es muy alta. Al fallar la bomba de sodio y potasio se interrumpe la conducción.',
    dificultad: 'facil'
  },
  {
    q: '¿Qué metabolito del etilenglicol precipita en el túbulo renal?',
    options: ['El oxalato de calcio', 'El formato de sodio', 'El acetoacetato', 'El 2-hidroxietoxiacetato'],
    correct: 0,
    explanation: 'El oxalato precipita con el calcio en pulmón, corazón y riñón, produce necrosis tubular y consume calcio, lo que explica la hipocalcemia con tetania y QT largo.',
    dificultad: 'facil'
  },
  {
    q: 'Un hombre llega 3 horas después de beber anticongelante. ¿Qué par de brechas se espera encontrar?',
    options: [
      'Brecha osmolal normal con brecha aniónica muy elevada',
      'Brecha osmolal elevada con brecha aniónica todavía normal',
      'Ambas brechas muy elevadas desde el primer momento',
      'Ambas brechas dentro del rango normal durante las primeras 24 horas'
    ],
    correct: 1,
    explanation: 'Temprano hay alcohol sin metabolizar y poco ácido: la brecha osmolal es alta y la aniónica aún no sube. Con las horas se invierte el patrón.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la fórmula de la osmolaridad estimada que recomienda la revisión del NEJM?',
    options: [
      '(2 x Na) + (BUN/2,8) + (glucosa/18)',
      '(1,5 x Na) + (BUN/3,0) + (glucosa/20)',
      '(2 x Na) + (BUN/18) + (glucosa/2,8)',
      '(2 x K) + (BUN/2,8) + (glucosa/18)'
    ],
    correct: 0,
    explanation: 'Con sodio en mmol/L y urea nitrogenada y glucosa en mg/dL. La brecha osmolal es la diferencia entre la osmolalidad medida por crioscopía y esta estimación.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el rango que se considera normal para la brecha osmolal?',
    options: ['De 0 a 5 mOsm/kg de agua', 'Por encima de 40 mOsm/kg de agua', 'De 25 a 35 mOsm/kg de agua', 'De 10 a 20 mOsm/kg de agua'],
    correct: 3,
    explanation: 'Y hay un matiz: la basal de una persona puede ser menor de 10 o incluso negativa, de modo que una brecha "normal" puede estar escondiendo un aumento real.',
    dificultad: 'intermedio'
  },
  {
    q: 'Una brecha osmolal dentro del rango normal, en un paciente con historia sospechosa, permite:',
    options: [
      'Descartar la intoxicación por alcohol tóxico y dar de alta con cita abierta',
      'Descartarla solo si además el lactato resulta normal',
      'Nada: no descarta, porque el alcohol puede estar ya metabolizado',
      'Descartarla si han pasado menos de 6 horas de la ingesta'
    ],
    correct: 2,
    explanation: 'Hay series con pacientes intoxicados y brecha osmolal dentro del rango normal. Ninguna combinación de brechas descarta: deciden la historia, el producto al alcance y la evolución.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuánto sube la osmolalidad por cada 10 mg/dL de metanol en sangre?',
    options: ['1,31 mOsm/kg', '1,60 mOsm/kg', '3,09 mOsm/kg', '5,25 mOsm/kg'],
    correct: 2,
    explanation: 'Es el factor más alto de los cinco alcoholes, porque su peso molecular, 32,04, es el menor. El etilenglicol, con peso 62,07, solo sube 1,60.',
    dificultad: 'dificil'
  },
  {
    q: 'La brecha osmolal neta de un paciente es de 31 mOsm/kg. Si todo fuera metanol, la concentración estimada sería de aproximadamente:',
    options: ['10 mg/dL', '30 mg/dL', '310 mg/dL', '100 mg/dL'],
    correct: 3,
    explanation: 'Se divide la brecha entre el factor por mg/dL: 31 dividido entre 0,309 da alrededor de 100 mg/dL. Para el etilenglicol se divide entre 0,16.',
    dificultad: 'dificil'
  },
  {
    q: '¿Por qué hay que pedir la osmolalidad medida por descenso crioscópico y no por presión de vapor?',
    options: [
      'Porque el método de presión de vapor evapora los alcoholes y no los detecta',
      'Porque la crioscopía es más rápida y se informa en menos de 10 minutos',
      'Porque la presión de vapor solo funciona con muestras de orina',
      'Porque la crioscopía informa además la concentración exacta del metanol en la misma muestra'
    ],
    correct: 0,
    explanation: 'El osmómetro de presión de vapor pierde las moléculas volátiles, de modo que la brecha osmolal sale falsamente normal justo en el paciente que la tiene alta.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuánto aporta el etanol a la brecha osmolal por cada 10 mg/dL?',
    options: ['0,62 mOsm/kg', '1,09 mOsm/kg', '2,17 mOsm/kg', '4,34 mOsm/kg'],
    correct: 2,
    explanation: 'Por eso hay que medir etanol y restar su aporte: una etanolemia de 100 mg/dL explica por sí sola unos 21,7 mOsm/kg de brecha.',
    dificultad: 'dificil'
  },
  {
    q: 'Además de contribuir a la brecha osmolal, ¿qué otro efecto tiene el etanol coingerido?',
    options: [
      'Acelera el metabolismo del alcohol tóxico y adelanta la acidosis',
      'Impide la formación de los metabolitos tóxicos mientras dure su presencia en la sangre'
    ,
      'Aumenta la afinidad de la alcohol deshidrogenasa por el metanol',
      'Retrasa la aparición del cuadro, hasta 72 a 96 horas en el metanol'],
    correct: 3,
    explanation: 'Compite por la misma enzima, de modo que el envenenamiento se difiere. Es también la razón de que la vigilancia de 12 horas solo empiece cuando el etanol es indetectable.',
    dificultad: 'intermedio'
  },
  {
    q: '¿A partir de qué brecha aniónica considera EXTRIP que la intoxicación por metanol es grave?',
    options: ['Mayor de 16 mmol/L', 'Mayor de 20 mmol/L', 'Mayor de 24 mmol/L', 'Mayor de 32 mmol/L'],
    correct: 2,
    explanation: 'Es uno de los criterios de gravedad que indican depuración extracorpórea, junto con coma, convulsiones, déficit visual nuevo y pH menor o igual a 7,15.',
    dificultad: 'dificil'
  },
  {
    q: 'En el etilenglicol, ¿con qué brecha aniónica recomienda EXTRIP la depuración extracorpórea?',
    options: ['Mayor de 18 mmol/L', 'Mayor de 23 mmol/L', 'Mayor de 27 mmol/L', 'Mayor de 35 mmol/L'],
    correct: 2,
    explanation: 'Equivale a un glicolato mayor de 12 mmol/L. Entre 23 y 27, que corresponde a glicolato de 8 a 12, la depuración solo se sugiere.',
    dificultad: 'dificil'
  },
  {
    q: 'El gasómetro de cabecera informa lactato de 9 mmol/L y el laboratorio central de 2 mmol/L en el mismo paciente. ¿Qué sugiere esa discrepancia?',
    options: [
      'Un error de calibración que obliga a repetir ambas muestras',
      'Contaminación de la muestra con heparina de litio'
    ,
      'Acidosis láctica tipo B por hipoperfusión tisular oculta',
      'Interferencia del glicolato, que apunta a etilenglicol'],
    correct: 3,
    explanation: 'Es la llamada brecha de lactato: el glicolato interfiere con los analizadores de gases y de cabecera, de modo que el lactato sale falsamente alto en uno de los dos aparatos.',
    dificultad: 'dificil'
  },
  {
    q: '¿A partir de qué concentración de metanol o etilenglicol se indica el antídoto?',
    options: ['20 mg/dL o más', '50 mg/dL o más', '100 mg/dL o más', '300 mg/dL o más'],
    correct: 0,
    explanation: 'Que son 200 mg/L, el mismo número escrito en otra unidad. También se indica con historia de ingesta más brecha osmolal mayor de 10, o con sospecha fuerte y acidosis sin explicación.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la dosis de carga del fomepizol?',
    options: ['5 mg/kg por vía intravenosa', '10 mg/kg por vía intravenosa', '15 mg/kg por vía intravenosa', '30 mg/kg por vía intravenosa'],
    correct: 2,
    explanation: 'Después siguen cuatro dosis de 10 mg/kg cada 12 horas, y a partir de las 48 horas la dosis sube a 15 mg/kg cada 12 horas.',
    dificultad: 'facil'
  },
  {
    q: '¿Por qué la dosis de mantenimiento del fomepizol sube a 15 mg/kg después de 48 horas?',
    options: [
      'Porque el paciente desarrolla tolerancia al efecto del antídoto',
      'Porque induce su propio metabolismo por el citocromo P-450',
      'Porque la concentración del alcohol tóxico suele repuntar entonces',
      'Porque la función renal se deteriora y acelera su eliminación'
    ],
    correct: 1,
    explanation: 'La autoinducción obliga a subir la dosis para mantener el bloqueo de la alcohol deshidrogenasa.',
    dificultad: 'dificil'
  },
  {
    q: 'Durante la hemodiálisis, el intervalo entre dosis de fomepizol pasa a ser de:',
    options: ['Cada 2 horas', 'Cada 4 horas', 'Cada 8 horas', 'Cada 24 horas'],
    correct: 1,
    explanation: 'El fomepizol se dializa con cinética de primer orden y semivida cercana a 3 horas. Otra opción aceptada es reponer una dosis completa al terminar la sesión.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuántas veces mayor es la afinidad del fomepizol por la alcohol deshidrogenasa frente a la del etanol?',
    options: ['Unas 80 veces', 'Unas 800 veces', 'Unas 8000 veces', 'Unas 80 000 veces'],
    correct: 2,
    explanation: 'Esa diferencia explica que baste una concentración baja, que no haya que medirla y que los efectos adversos sean mínimos.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuál es la única contraindicación del fomepizol?',
    options: [
      'La insuficiencia renal con filtrado menor de 30 mL/min',
      'La hepatopatía crónica con bilirrubina elevada',
      'La alergia a los pirazoles',
      'La edad menor de 12 años'
    ],
    correct: 2,
    explanation: 'En pediatría se usa a las mismas dosis por kilo y es eficaz y seguro; lo que no se recomienda es su uso durante el embarazo.',
    dificultad: 'intermedio'
  },
  {
    q: 'En el ensayo sistemático que comparó antídotos, la mortalidad en la intoxicación por etilenglicol fue de:',
    options: [
      '4,1 % con fomepizol frente a 18,1 % con etanol',
      '18,1 % con fomepizol frente a 4,1 % con etanol',
      '17,1 % con fomepizol frente a 21,8 % con etanol',
      '21,8 % con fomepizol frente a 17,1 % con etanol'
    ],
    correct: 0,
    explanation: 'En el metanol la diferencia fue menor, 17,1 % con fomepizol frente a 21,8 % con etanol. Los eventos adversos también favorecen al fomepizol: 12 % frente a 57 %.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué etanolemia se busca cuando el etanol se usa como antídoto?',
    options: ['Alrededor de 50 mg/dL', 'Alrededor de 100 mg/dL', 'Alrededor de 200 mg/dL', 'Alrededor de 300 mg/dL'],
    correct: 1,
    explanation: 'Son unos 22 mmol/L, suficientes para la inhibición competitiva. Si se conoce el metanol, el etanol en molaridad debe ser al menos la cuarta parte de la suya.',
    dificultad: 'intermedio'
  },
  {
    q: 'Un paciente de 70 kg va a recibir etanol al 10 % en glucosa al 5 %. ¿Cuál es el volumen aproximado del bolo?',
    options: ['De 42 a 56 mL', 'De 140 a 180 mL', 'De 420 a 560 mL', 'De 1400 a 1800 mL'],
    correct: 2,
    explanation: 'El bolo es de 600 a 800 mg/kg, o sea de 42 000 a 56 000 mg, y la solución al 10 % tiene 100 mg por mL.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué hay que hacer con la infusión de etanol cuando el paciente entra a hemodiálisis?',
    options: [
      'Suspenderla, porque la diálisis ya retira el alcohol tóxico',
      'Reducirla a la mitad para evitar la depresión del sensorio',
      'Doblarla, porque el etanol también se dializa',
      'Dejarla igual y medir la etanolemia al terminar la sesión'
    ],
    correct: 2,
    explanation: 'Si el etanol cae durante la sesión, la alcohol deshidrogenasa se libera y el metanol vuelve a metabolizarse pese a la diálisis: la toxicidad puede empeorar.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el efecto adverso del etanol antidotal que más vigilancia exige, sobre todo en el niño?',
    options: ['La hipoglucemia', 'La hipertermia', 'La hiperpotasemia', 'La hipertensión'],
    correct: 0,
    explanation: 'Por eso el etanol obliga a glucosa capilar seriada, etanolemia cada 1 a 2 horas y cuidados intensivos, mientras que el fomepizol no requiere nada de eso.',
    dificultad: 'intermedio'
  },
  {
    q: 'Además de corregir el pH, ¿para qué sirve el bicarbonato en la intoxicación por metanol?',
    options: [
      'Para alcalinizar la orina y precipitar el oxalato de calcio',
      'Para aumentar la eliminación pulmonar del metanol que todavía no se ha metabolizado'
    ,
      'Para desplazar al metanol de su unión con la albúmina plasmática',
      'Para mantener el formato ionizado y reducir su paso al nervio óptico'],
    correct: 3,
    explanation: 'El ácido fórmico ionizado atraviesa peor las membranas: se excreta mejor por orina y entra menos a la retina y al nervio óptico.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la meta de pH al suspender la infusión de bicarbonato?',
    options: ['Mayor de 7,20', 'Mayor de 7,35', 'Mayor de 7,50', 'Mayor de 7,60'],
    correct: 1,
    explanation: 'En el metanol pueden hacer falta de 400 a 600 mEq de bicarbonato en las primeras horas para llegar ahí.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué cofactor se administra en la intoxicación por metanol?',
    options: [
      'Piridoxina, 100 mg cada 6 horas',
      'Tiamina, 500 mg cada 8 horas',
      'Ácido folínico, 1 mg/kg hasta 50 mg cada 4 horas',
      'Cianocobalamina, 1000 microgramos al día por vía intramuscular'
    ],
    correct: 2,
    explanation: 'El folínico, o el fólico a la misma dosis si no hay folínico, acelera la oxidación del formato a dióxido de carbono y agua por la vía del tetrahidrofolato.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué cofactores se usan en la intoxicación por etilenglicol?',
    options: ['Tiamina y piridoxina', 'Folínico y cianocobalamina', 'Niacina y riboflavina', 'Biotina y ácido pantoténico'],
    correct: 0,
    explanation: 'Desvían el glicolato hacia metabolitos menos tóxicos. Como en el metanol, el cofactor no sustituye al bloqueo de la enzima.',
    dificultad: 'intermedio'
  },
  {
    q: 'Según el algoritmo del NEJM, ¿qué pH indica por sí solo hemodiálisis?',
    options: ['Menor de 7,45', 'Menor de 7,30', 'Menor de 7,10', 'Menor de 6,90'],
    correct: 1,
    explanation: 'EXTRIP usa un umbral más estricto, pH menor o igual a 7,15, como criterio de gravedad. Los dos documentos no coinciden y conviene conocer ambos.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué concentración de metanol indica hemodiálisis en el algoritmo del NEJM?',
    options: ['Mayor de 20 mg/dL', 'Mayor de 300 mg/dL', 'Mayor de 150 mg/dL', 'Mayor de 50 mg/dL'],
    correct: 3,
    explanation: 'EXTRIP la ajusta según el bloqueador usado: 70 mg/dL con fomepizol, 60 con etanol y 50 sin bloqueador alguno.',
    dificultad: 'dificil'
  },
  {
    q: 'En el etilenglicol con antídoto ya administrado, ¿qué concentración indica diálisis según el NEJM?',
    options: ['Mayor de 50 mg/dL', 'Mayor de 100 mg/dL', 'Mayor de 200 mg/dL', 'Mayor de 300 mg/dL'],
    correct: 3,
    explanation: 'Sin bloqueador el umbral baja a 50 mg/dL. La diferencia refleja que, con la enzima bloqueada, el alcohol intacto es mucho menos peligroso.',
    dificultad: 'dificil'
  },
  {
    q: 'Un paciente con metanol tiene visión borrosa nueva y pH de 7,32. ¿Qué conducta corresponde?',
    options: [
      'Solo fomepizol, dado que el pH se mantiene por encima del umbral de 7,3',
      'Hemodiálisis, porque el déficit visual es indicación por sí solo',
      'Observación 12 horas y repetir la agudeza visual',
      'Bicarbonato aislado hasta que el pH suba de 7,40'
    ],
    correct: 1,
    explanation: 'Cualquier déficit visual nuevo, igual que el coma, las convulsiones y la lesión renal aguda, indica depuración extracorpórea sin esperar concentraciones.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la modalidad de depuración de elección en estas intoxicaciones?',
    options: [
      'La hemodiálisis intermitente con membrana de alto flujo',
      'La hemofiltración venovenosa continua de bajo volumen',
      'La diálisis peritoneal con recambios cada 4 horas',
      'La plasmaféresis con recambio de un volumen plasmático en 24 horas'
    ],
    correct: 0,
    explanation: 'Retira los alcoholes y sus ácidos más rápido que las modalidades continuas, que quedan como alternativa aceptable cuando no hay intermitente.',
    dificultad: 'facil'
  },
  {
    q: '¿Por qué se evita la anticoagulación sistémica durante la diálisis en la intoxicación por metanol?',
    options: [
      'Porque el fomepizol prolonga el tiempo de protrombina',
      'Porque el riesgo de trombosis del acceso vascular resulta despreciable'
    ,
      'Porque el formato inactiva la heparina en el circuito',
      'Porque puede favorecer o agravar una hemorragia intracerebral'],
    correct: 3,
    explanation: 'Es una recomendación explícita de EXTRIP: la hemorragia intracraneal es una complicación descrita de la intoxicación grave por metanol.',
    dificultad: 'dificil'
  },
  {
    q: 'Si no se puede medir metanol, ¿cuándo se detiene la hemodiálisis?',
    options: [
      'Tras 2 horas de sesión en todos los casos',
      'Cuando el pH sube por encima de 7,20 sin bicarbonato',
      'Tras al menos 8 horas o con brecha osmolal normal en dos muestras separadas una hora',
      'Cuando la diuresis se mantiene por encima de 1 mL/kg por hora durante al menos 4 horas'
    ],
    correct: 2,
    explanation: 'Con medición disponible, el punto final es metanol por debajo de 20 mg/dL con mejoría clínica. En el etilenglicol se usa brecha aniónica menor de 18 mmol/L.',
    dificultad: 'dificil'
  },
  {
    q: '¿Cuánto acorta la hemodiálisis la semivida del metanol frente al tratamiento con fomepizol solo?',
    options: [
      'De unas 71 horas a cerca de 2,5 horas',
      'De unas 16 horas a cerca de 2,7 horas',
      'De unas 24 horas a cerca de 12 horas',
      'De unas 8 horas a cerca de 4 horas'
    ],
    correct: 0,
    explanation: 'Para el etilenglicol la reducción es de unas 16 horas a 2,7. Esa diferencia en días de hospitalización es uno de los argumentos a favor de dializar.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué hace diferente al isopropanol respecto de los otros alcoholes tóxicos?',
    options: [
      'Que su metabolito es el más tóxico de todos los descritos',
      'Que se elimina por vía biliar sin pasar por el hígado'
    ,
      'Que no atraviesa la barrera hematoencefálica del paciente adulto',
      'Que es tóxico por sí mismo y su metabolito no es un ácido'],
    correct: 3,
    explanation: 'Deprime el sistema nervioso central con cerca del doble de potencia que el etanol, y su metabolito, la acetona, no acidifica.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el patrón de laboratorio típico de la intoxicación por isopropanol?',
    options: [
      'Brecha osmolal alta con brecha aniónica normal y cetonemia sin acidosis',
      'Brecha aniónica alta con brecha osmolal normal y cristaluria por oxalato',
      'Ambas brechas elevadas con hipocalcemia marcada y QT largo',
      'Ambas brechas normales con hiperlactatemia y acidosis grave'
    ],
    correct: 0,
    explanation: 'La acetona da reacción positiva del nitroprusiato para acetoacetato y, en concentraciones altas, eleva falsamente la creatinina.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Por qué están contraindicados el fomepizol y el etanol en la intoxicación por isopropanol?',
    options: [
      'Porque el isopropanol no se metaboliza por la alcohol deshidrogenasa',
      'Porque el isopropanol agota el fomepizol en menos de una hora'
    ,
      'Porque ambos antídotos precipitan en presencia de acetona',
      'Porque bloquear la enzima retrasa la eliminación del isopropanol'],
    correct: 3,
    explanation: 'Aquí el veneno es el alcohol original, así que frenar su conversión a acetona prolonga la intoxicación. Es la excepción exacta a la regla del tema.',
    dificultad: 'dificil'
  },
  {
    q: '¿A partir de qué concentración de isopropanol se considera la hemodiálisis?',
    options: ['50 mg/dL o más', '150 mg/dL o más', '300 mg/dL o más', '500 mg/dL o más'],
    correct: 3,
    explanation: 'También se dializa con hipotensión o acidosis láctica. Por encima de 50 mg/dL ya hay repercusión clínica y a partir de 150 aparece coma profundo.',
    dificultad: 'dificil'
  },
  {
    q: '¿En qué contexto se produce casi siempre la intoxicación por propilenglicol?',
    options: [
      'Tras beber líquido de frenos por error en el garaje',
      'Tras consumir bebida artesanal adulterada en una fiesta',
      'Durante una infusión prolongada de lorazepam a dosis alta',
      'Tras usar gel para manos de forma repetida sobre piel lesionada'
    ],
    correct: 2,
    explanation: 'El riesgo se concentra en quien recibe más de 10 mg por hora durante más de 48 horas, porque el propilenglicol es el diluyente del preparado intravenoso.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el tratamiento de la mayoría de los casos de intoxicación por propilenglicol?',
    options: [
      'Suspender el fármaco que lo contiene como diluyente',
      'Fomepizol en carga y mantenimiento durante 48 horas',
      'Hemodiálisis urgente en todos los casos detectados',
      'Infusión de bicarbonato hasta normalizar la brecha osmolal'
    ],
    correct: 0,
    explanation: 'Con eso suele resolverse la elevación de la osmolalidad. Si aparece acidosis láctica se ha recomendado hemodiálisis, y para el fomepizol no hay consenso.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cómo se produce habitualmente la intoxicación por dietilenglicol?',
    options: [
      'Por inhalación en talleres sin ventilación adecuada',
      'En brotes por jarabes y medicamentos con diluyente sustituido',
      'Por absorción cutánea a través de piel sana e íntegra',
      'Por el consumo de bebidas destiladas de forma artesanal en el domicilio'
    ],
    correct: 1,
    explanation: 'Se usa en lugar del propilenglicol o la glicerina. También está en líquidos de frenos e hidráulicos, y en casos raros se absorbe por piel no íntegra.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la principal causa de muerte en la intoxicación por dietilenglicol?',
    options: ['La lesión renal aguda', 'La arritmia ventricular', 'La hemorragia digestiva', 'El edema cerebral'],
    correct: 0,
    explanation: 'Aparece a las 8 a 24 horas y suele requerir diálisis. También produce pancreatitis y una neuropatía que puede llegar a la cuadriplejía.',
    dificultad: 'dificil'
  },
  {
    q: 'Un informe de laboratorio dice "metanol 450 mg/L". ¿Qué significa en mg/dL?',
    options: ['4,5 mg/dL', '45 mg/dL', '450 mg/dL', '4500 mg/dL'],
    correct: 1,
    explanation: 'Está por encima del umbral de antídoto, que son 20 mg/dL o 200 mg/L, y por debajo del umbral de diálisis por concentración del NEJM, que son 50 mg/dL.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Por qué factor se multiplica el metanol en mg/dL para pasarlo a mmol/L?',
    options: ['Por 0,1611', 'Por 0,2171', 'Por 0,3121', 'Por 0,5000'],
    correct: 2,
    explanation: 'Para el etilenglicol el factor es 0,1611, para el isopropanol 0,1664 y para el etanol 0,2171. Así, 50 mg/dL de metanol son 15,6 mmol/L.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué proporción de las intoxicaciones por metanol cursa con alteración visual?',
    options: ['Del 5 al 10 %', 'Del 15 al 25 %', 'Del 29 al 72 %', 'Del 85 al 95 %'],
    correct: 2,
    explanation: 'En los dos brotes de Riad, 7 de los 12 pacientes valorados por oftalmología, el 58 %, quedaron con secuela visual, y la mortalidad fue de 17,4 %.',
    dificultad: 'dificil'
  },
  {
    q: '¿Qué hallazgo de imagen tardío es característico de la intoxicación grave por metanol?',
    options: [
      'Necrosis bilateral del putamen',
      'Infarto del territorio de la arteria cerebral media',
      'Hidrocefalia comunicante de instalación aguda',
      'Desmielinización pontina central extensa'
    ],
    correct: 0,
    explanation: 'Puede acompañarse de hemorragia y es de mal pronóstico neurológico. En la serie de Riad, 6 pacientes tuvieron tomografía anormal.',
    dificultad: 'dificil'
  },
  {
    q: 'En el paciente asintomático con sospecha de ingesta de metanol y estado acidobásico normal, ¿cuánto dura la vigilancia?',
    options: [
      '4 horas con una sola química de control',
      '48 horas con química cada 12 horas'
    ,
      '24 horas con química cada 6 horas',
      '12 horas con química cada 2 a 4 horas'],
    correct: 3,
    explanation: 'Es el estándar aceptado, basado más en experiencia clínica que en datos, y solo empieza a contar desde que la etanolemia es indetectable.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Qué papel tiene el carbón activado en la intoxicación por alcoholes tóxicos?',
    options: [
      'Dosis única de 1 g/kg en la primera hora tras la ingesta',
      'Dosis repetidas cada 4 horas mientras persista la acidosis metabólica',
      'Ninguno: no adsorbe alcoholes y la absorción es casi inmediata',
      'Solo en el etilenglicol, porque el oxalato sí se adsorbe'
    ],
    correct: 2,
    explanation: 'El pico se alcanza en 30 a 90 minutos. Solo se considera aspiración por sonda nasogástrica si la ingesta fue grande y el paciente llegó en la primera hora.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es la dosis de metanol considerada potencialmente mortal en el adulto?',
    options: ['Cerca de 0,1 g/kg', 'Cerca de 50 g/kg', 'Cerca de 10 g/kg', 'Cerca de 1 g/kg'],
    correct: 3,
    explanation: 'La ingesta de más de 1 g/kg es además uno de los criterios que se citan para indicar hemodiálisis.',
    dificultad: 'dificil'
  },
  {
    q: 'Durante la pandemia se documentaron casos de intoxicación por metanol a partir de:',
    options: [
      'Agua embotellada contaminada en la red de distribución',
      'Gel para manos con metanol no declarado en la etiqueta',
      'Colirios fabricados con solventes industriales baratos',
      'Suplementos alimenticios vendidos por internet sin registro'
    ],
    correct: 1,
    explanation: 'El riesgo es triple: ingestión en el niño, sustitución de bebida en el adulto y absorción cutánea repetida cuando la piel ya está descamada o con dermatitis.',
    dificultad: 'intermedio'
  },
  {
    q: 'En la revisión sistemática de EXTRIP sobre etilenglicol, la mortalidad del subgrupo con glicolato de 12 mmol/L o menos fue de:',
    options: ['3,6 %', '8,4 %', '18,7 %', '27,2 %'],
    correct: 0,
    explanation: 'La mortalidad global de los 446 pacientes analizables fue de 18,7 %. En ese subgrupo, además, la depuración extracorpórea no mejoró el desenlace.',
    dificultad: 'dificil'
  },
  {
    q: 'Un paciente sobrevive a una intoxicación grave por etilenglicol con lesión renal aguda. ¿Qué seguimiento necesita?',
    options: [
      'Ninguno si la creatinina se normalizó antes del alta',
      'Control nefrológico por el riesgo de enfermedad renal crónica',
      'Solo biometría hemática cada 6 meses a lo largo de los dos años siguientes',
      'Ecografía renal anual sin necesidad de consulta médica'
    ],
    correct: 1,
    explanation: 'Los sobrevivientes de lesión renal aguda quedan con riesgo de deterioro renal progresivo, así que el seguimiento de la función renal no es un trámite.',
    dificultad: 'intermedio'
  },
  {
    q: '¿Cuál es el orden correcto de las primeras actuaciones ante la sospecha de intoxicación por metanol?',
    options: [
      'Esperar la concentración del alcohol, luego el antídoto y después el bicarbonato en infusión',
      'Vía aérea y laboratorio, antídoto sin esperar el nivel, bicarbonato y decisión de diálisis',
      'Hemodiálisis primero y antídoto solo si persiste la acidosis',
      'Carbón activado, lavado gástrico y después antídoto'
    ],
    correct: 1,
    explanation: 'El retraso en tratar empeora el desenlace, y la cromatografía suele tardar horas o días porque se envía a otra institución.',
    dificultad: 'facil'
  },
  {
    q: 'En un brote de metanol con más pacientes que máquinas, ¿qué dice EXTRIP sobre cómo priorizar?',
    options: [
      'Que debe priorizarse siempre al paciente más joven del grupo',
      'Que la importancia relativa de cada indicación individual no se conoce',
      'Que el orden lo marca la concentración de metanol medida en el momento del ingreso',
      'Que conviene dializar a todos de forma simultánea y breve'
    ],
    correct: 1,
    explanation: 'Lo reconoce de forma explícita. En ese escenario el fomepizol ayuda a ampliar la capacidad, porque permite tratar sin dializar y fuera de cuidados intensivos.',
    dificultad: 'dificil'
  },
  {
    type: 'cascade',
    vignette: 'Un hombre de 42 años llega a las 4 de la madrugada traído por su familia. Bebió "alcohol de una garrafa" en una fiesta hace unas 6 horas. Está somnoliento pero despierta, refiere que ve "como con neblina", respira a 28 por minuto y no huele a alcohol. La glucemia capilar es de 104 mg/dL.',
    steps: [
      {
        q: '¿Cuál es el primer paquete de estudios?',
        options: [
          'Solo biometría hemática y pruebas de función hepática',
          'Panel toxicológico urinario de drogas de abuso como estudio inicial, antes de nada más'
        ,
          'Tomografía de cráneo simple antes de cualquier laboratorio',
          'Electrolitos, urea, glucosa, gasometría, lactato, etanol, osmolalidad medida y orina'],
        correct: 3
      },
      {
        q: 'Resultados: sodio 141, cloro 100, bicarbonato 8, pH 7,19, glucosa 104, urea nitrogenada 14, etanol indetectable, osmolalidad medida 338. ¿Qué brechas tiene?',
        options: [
          'Brecha aniónica de 33 y brecha osmolal de unos 45 mOsm/kg',
          'Brecha aniónica de 18 y brecha osmolal de unos 12 mOsm/kg',
          'Brecha aniónica de 33 y brecha osmolal normal',
          'Brecha aniónica normal y brecha osmolal de unos 45 mOsm/kg'
        ],
        correct: 0
      },
      {
        q: 'Pesa 68 kg y no hay fomepizol en el hospital. ¿Qué antídoto se inicia y a qué dosis?',
        options: [
          'Etanol al 10 %, bolo de unos 475 mL y mantenimiento de unos 68 mL/h',
          'Etanol al 10 %, bolo de unos 68 mL y mantenimiento de unos 475 mL/h',
          'N-acetilcisteína, 140 mg/kg de carga y 70 mg/kg cada 4 horas',
          'Nada, porque sin fomepizol la indicación de antídoto desaparece del todo'
        ],
        correct: 0
      },
      {
        q: 'La visión sigue borrosa y el pH es de 7,19 pese al bicarbonato. ¿Qué sigue?',
        options: [
          'Repetir la gasometría en 6 horas antes de decidir nada',
          'Hemodiálisis intermitente, sin anticoagulación sistémica',
          'Hemofiltración venovenosa continua, que retira mejor el formato',
          'Mantener solo el etanol hasta que la visión mejore'
        ],
        correct: 1
      },
      {
        q: 'Durante la sesión, ¿qué pasa con la infusión de etanol y qué cofactor se añade?',
        options: [
          'Se suspende el etanol y se añade tiamina intravenosa',
          'Se mantiene igual y se añade piridoxina intravenosa',
          'Se reduce a la mitad y se pospone el cofactor hasta terminar la sesión'
        ,
          'Se dobla el etanol y se añade ácido folínico cada 4 horas'],
        correct: 3
      }
    ],
    explanation: 'Brecha aniónica 141 menos 100 menos 8 igual a 33 mmol/L; osmolaridad estimada 2 x 141 + 14/2,8 + 104/18 igual a 292,8, así que la brecha osmolal es de unos 45 mOsm/kg. Bolo de etanol de 600 a 800 mg/kg en 68 kg son 40 800 a 54 400 mg, o sea de 408 a 544 mL de la solución al 10 %; el mantenimiento de 66 a 154 mg/kg/h son 45 a 105 mL/h. El déficit visual y el pH que no corrige indican diálisis, el etanol se dobla durante la sesión y el folínico acelera la oxidación del formato.',
    dificultad: 'dificil'
  },
  {
    type: 'cascade',
    vignette: 'Una mujer de 29 años es traída por su pareja tras una discusión. Dice que bebió "algo del garaje". Está desorientada, con ataxia, frecuencia respiratoria de 24 y presión de 118/72. No tiene déficit visual. El gasómetro de urgencias informa lactato de 8,6 mmol/L.',
    steps: [
      {
        q: 'El laboratorio central informa lactato de 1,9 mmol/L en la misma muestra. ¿Cómo se interpreta?',
        options: [
          'Como un error de laboratorio que obliga a repetir ambas',
          'Como interferencia del glicolato, que apunta a etilenglicol',
          'Como acidosis láctica tipo A por hipoperfusión no detectada',
          'Como contaminación de la muestra en el transporte al laboratorio'
        ],
        correct: 1
      },
      {
        q: 'Sodio 138, cloro 99, bicarbonato 10. ¿Cuál es su brecha aniónica y qué implica?',
        options: [
          'De 29 mmol/L: por encima de 27, EXTRIP recomienda depurar',
          'De 29 mmol/L: está por debajo del umbral y basta el antídoto',
          'De 19 mmol/L: solo se sugiere depurar en este rango',
          'De 39 mmol/L: equivale a un glicolato menor de 8 mmol/L'
        ],
        correct: 0
      },
      {
        q: 'En el examen general de orina se informan cristales. ¿Cuáles apoyan el diagnóstico?',
        options: [
          'Cristales de ácido úrico amorfos',
          'Cristales de fosfato triple en ataúd',
          'Cristales de oxalato de calcio',
          'Cristales de cistina hexagonales'
        ],
        correct: 2
      },
      {
        q: 'Pesa 60 kg y sí hay fomepizol. ¿Cuál es la carga y el primer mantenimiento?',
        options: [
          'Carga de 300 mg y mantenimiento de 600 mg cada 12 horas',
          'Carga de 1800 mg y después 900 mg cada 6 horas durante dos días'
        ,
          'Carga de 600 mg y mantenimiento de 900 mg cada 12 horas',
          'Carga de 900 mg y mantenimiento de 600 mg cada 12 horas'],
        correct: 3
      },
      {
        q: 'Tiene calcio ionizado bajo con QT largo, sin tetania. ¿Qué conducta es la correcta?',
        options: [
          'Calcio intravenoso, que corrige el QT y no tiene inconvenientes',
          'No reponer nada hasta que el calcio total descienda por debajo de 7 mg/dL en dos muestras'
        ,
          'Magnesio en lugar de calcio, que es más seguro en esta intoxicación',
          'Calcio solo si hay síntomas, porque favorece más precipitación de oxalato'],
        correct: 3
      }
    ],
    explanation: 'Brecha aniónica 138 menos 99 menos 10 igual a 29 mmol/L, por encima de los 27 con que EXTRIP recomienda depurar en el etilenglicol, equivalente a glicolato mayor de 12 mmol/L. Fomepizol 15 mg/kg en 60 kg son 900 mg de carga y 10 mg/kg son 600 mg cada 12 horas. El QT largo con calcio bajo refleja la coprecipitación con oxalato, y reponer calcio alimenta esa precipitación, así que se reserva para los síntomas.',
    dificultad: 'dificil'
  },
  {
    type: 'cascade',
    vignette: 'Un hombre de 55 años con trastorno por consumo de alcohol es llevado a urgencias por somnolencia. Un familiar refiere que bebe "alcohol de curación". Está obnubilado, con dolor abdominal, sin déficit visual. pH 7,38, bicarbonato 23, brecha aniónica 11, cetonas en orina positivas.',
    steps: [
      {
        q: 'La osmolalidad medida es de 345 y la estimada de 295. ¿Qué cuadro sugiere este conjunto?',
        options: [
          'Metanol en fase tardía con el ácido ya formado',
          'Etilenglicol con lesión renal aguda establecida',
          'Isopropanol, por brecha osmolal alta sin acidosis',
          'Cetoacidosis alcohólica pura, sin alcohol tóxico de por medio'
        ],
        correct: 2
      },
      {
        q: 'La concentración de isopropanol es de 180 mg/dL. ¿Qué se espera clínicamente?',
        options: [
          'Un cuadro leve que permite el alta tras 2 horas',
          'Lesión renal aguda establecida a las 48 a 72 horas de la ingesta'
        ,
          'Ceguera progresiva en las siguientes 12 horas',
          'Coma profundo, porque por encima de 150 mg/dL se produce'],
        correct: 3
      },
      {
        q: '¿Qué antídoto corresponde?',
        options: [
          'Fomepizol 15 mg/kg de carga como en el metanol',
          'Etanol al 10 % en glucosa al 5 % con meta de etanolemia de 100 mg/dL',
          'Ácido folínico cada 4 horas por vía intravenosa'
        ,
          'Ninguno: los bloqueadores de la enzima están contraindicados'],
        correct: 3
      },
      {
        q: 'La creatinina llega en 1,9 mg/dL. ¿Cómo se interpreta?',
        options: [
          'Como lesión renal aguda que indica diálisis inmediata',
          'Como posible interferencia de la acetona en la medición',
          'Como enfermedad renal crónica agudizada por el consumo de alcohol',
          'Como efecto esperado del oxalato sobre el túbulo renal'
        ],
        correct: 1
      },
      {
        q: 'Desarrolla hipotensión que no responde a líquidos. ¿Qué corresponde ahora?',
        options: [
          'Hemodiálisis, que está indicada con hipotensión o acidosis láctica',
          'Iniciar fomepizol porque ya hay daño de órgano establecido',
          'Bicarbonato en infusión hasta pH mayor de 7,50',
          'Observación, dado que la hipotensión del isopropanol suele ser autolimitada'
        ],
        correct: 0
      }
    ],
    explanation: 'Brecha osmolal de 50 mOsm/kg con brecha aniónica normal y cetonas positivas sin acidosis es el patrón del isopropanol. Por encima de 50 mg/dL ya hay repercusión y a partir de 150 aparece coma profundo. Los inhibidores de la alcohol deshidrogenasa están contraindicados porque retrasan la eliminación del alcohol original, que aquí es el veneno. La acetona eleva falsamente la creatinina, y la diálisis se reserva para 500 mg/dL o más, hipotensión o acidosis láctica.',
    dificultad: 'dificil'
  },
  {
    type: 'cascade',
    vignette: 'En una sola guardia llegan tres pacientes de la misma colonia con acidosis metabólica y brecha aniónica elevada, sin fiebre ni foco infeccioso. Dos refieren haber comprado licor en el mismo puesto. El tercero no puede dar historia.',
    steps: [
      {
        q: '¿Cuál es la primera consideración de salud pública?',
        options: [
          'Que puede tratarse de un brote y hay que avisar',
          'Que conviene esperar a confirmar por cromatografía antes de avisar',
          'Que es una coincidencia estadística sin implicación práctica',
          'Que lo prioritario es descartar un brote infeccioso alimentario'
        ],
        correct: 0
      },
      {
        q: 'Solo hay una máquina de hemodiálisis disponible. ¿Qué dicen las recomendaciones?',
        options: [
          'Que se dializa primero al de menor edad cronológica',
          'Que la importancia relativa de cada indicación en una epidemia no se conoce',
          'Que se dializa primero al que tenga el pH más alto',
          'Que la diálisis se omite por igual cuando los recursos no alcanzan para todo el grupo'
        ],
        correct: 1
      },
      {
        q: '¿Qué permite el fomepizol en este escenario de recursos limitados?',
        options: [
          'Sustituir por completo a la hemodiálisis en los casos graves',
          'Tratar a varios pacientes sin dializarlos y fuera de cuidados intensivos',
          'Acortar la sesión de diálisis a menos de dos horas por paciente',
          'Normalizar la brecha aniónica dentro de la primera hora de tratamiento antidotal'
        ],
        correct: 1
      },
      {
        q: 'El tercer paciente tiene pH de 7,10, brecha aniónica de 28 y no puede referir si ve bien. ¿Qué prioridad tiene?',
        options: [
          'Baja, porque sin un déficit visual documentado no se cumple criterio',
          'Baja, porque la ausencia de historia impide tratar'
        ,
          'Intermedia, a la espera de la concentración de metanol',
          'Alta: pH y brecha aniónica ya cumplen criterios de gravedad'],
        correct: 3
      },
      {
        q: '¿Qué hay que conservar además de las muestras del paciente?',
        options: [
          'Nada más: el envase no aporta información útil',
          'Solo la ropa del paciente para estudio toxicológico',
          'El producto o envase sospechoso, para la autoridad sanitaria',
          'Una fotografía de la etiqueta del producto y la hora de la compra'
        ],
        correct: 2
      }
    ],
    explanation: 'Dos casos de acidosis con brecha elevada sin explicación en la misma guardia obligan a pensar en brote y avisar. EXTRIP reconoce que no se sabe cómo priorizar indicaciones individuales cuando la necesidad supera los recursos. El fomepizol amplía la capacidad porque evita dializar a todos. Un pH de 7,10 con brecha de 28 ya cumple criterios de gravedad por sí mismo. Conservar el envase es lo que permite identificar y retirar el lote.',
    dificultad: 'dificil'
  }
];

export const caseSteps = [
  {
    vignette: 'Un hombre de 37 años llega a las 7 de la mañana. Anoche discutió con su esposa y ella lo encontró en el garaje con una garrafa de anticongelante abierta. Está somnoliento, con habla pastosa y marcha atáxica, sin olor a alcohol. Frecuencia respiratoria 26, presión 126/78, glucemia 98 mg/dL. Han pasado unas 9 horas. ¿Cuál es el primer movimiento?',
    options: [
      'Esperar la concentración de etilenglicol antes de iniciar cualquier tratamiento',
      'Pedir el paquete completo y dar la carga del antídoto sin esperar el nivel',
      'Lavado gástrico con carbón activado y después valorar la conducta',
      'Tomografía de cráneo urgente por la alteración del estado de alerta'
    ],
    correct: 1,
    explanation: 'La cromatografía suele enviarse a otra institución y tardar horas o días. El retraso en tratar empeora el desenlace, así que la carga del antídoto se da mientras llegan los resultados.'
  },
  {
    vignette: 'Sodio 139, cloro 98, bicarbonato 9, pH 7,16, urea nitrogenada 16, glucosa 98, etanol indetectable, osmolalidad medida 312. Creatinina 1,4 mg/dL. En la orina hay cristales de oxalato de calcio. Pesa 72 kg. ¿Qué muestran las dos brechas y cómo se explican a esta hora?',
    options: [
      'Osmolal alta y aniónica normal, propio de una ingesta muy reciente',
      'Las dos dentro de rango, lo que descarta la intoxicación por etilenglicol',
      'Aniónica de 32 y osmolal de unos 28, propio de una ingesta de horas atrás',
      'Osmolal de 50 y aniónica de 12, propio de una ingesta de isopropanol'
    ],
    correct: 2,
    explanation: 'Osmolaridad estimada: 2 x 139 + 16/2,8 + 98/18 igual a 283,7, así que la brecha osmolal es de unos 28. La brecha aniónica es 139 menos 98 menos 9 igual a 32: el alcohol ya se volvió ácido. A las 9 horas eso es exactamente lo esperado.'
  },
  {
    vignette: 'La farmacia confirma que hay fomepizol. ¿Qué dosis de carga y qué mantenimiento corresponden a sus 72 kg?',
    options: [
      'Carga de 720 mg y después 1080 mg cada 12 horas',
      'Carga de 1080 mg y después 1080 mg cada 24 horas',
      'Carga de 360 mg y después 720 mg cada 8 horas en infusión',
      'Carga de 1080 mg y después 720 mg cada 12 horas'
    ],
    correct: 3,
    explanation: 'Carga de 15 mg/kg, que en 72 kg son 1080 mg, y luego 10 mg/kg, o sea 720 mg, cada 12 horas por cuatro dosis. A partir de las 48 horas el mantenimiento sube a 15 mg/kg.'
  },
  {
    vignette: 'Con bicarbonato en infusión, el pH sube solo a 7,20. La brecha aniónica sigue en 30 y la creatinina subió a 2,1 mg/dL. La diuresis es de 0,4 mL/kg por hora. ¿Hay indicación de depuración extracorpórea?',
    options: [
      'No, porque ya está recibiendo fomepizol y con eso basta',
      'Sí: brecha mayor de 27, acidosis que no corrige y lesión renal',
      'No, mientras la brecha aniónica no supere los 35 mmol/L',
      'Sí, pero solo si el etilenglicol resulta mayor de 300 mg/dL'
    ],
    correct: 1,
    explanation: 'Cualquiera de los tres bastaría. EXTRIP recomienda depurar con brecha aniónica mayor de 27 en el etilenglicol, y la lesión renal aguda y la acidosis persistente son criterios por sí mismos.'
  },
  {
    vignette: 'Entra a hemodiálisis intermitente. Tras la sesión, el pH es de 7,36 y la brecha aniónica de 16. La creatinina baja lentamente. Está despierto y orientado. ¿Qué corresponde al cerrar el episodio?',
    options: [
      'Suspender todo y dar de alta en cuanto el pH se normalice del todo',
      'Cambiar a etanol como antídoto para reducir el costo del tratamiento',
      'Mantener solo bicarbonato por vía oral durante las dos semanas siguientes',
      'Reponer fomepizol tras la sesión, dar tiamina y piridoxina, y citar nefrología'
    ],
    correct: 3,
    explanation: 'El fomepizol se repone al terminar la diálisis, los cofactores del etilenglicol son tiamina y piridoxina, y la cita con nefrología importa porque los sobrevivientes de lesión renal aguda quedan con riesgo de enfermedad renal crónica. Toda ingesta voluntaria sale con valoración de salud mental.'
  }
];

export const caseSummary = 'Nueve horas después de beber anticongelante, las brechas ya cambiaron de sitio: la osmolal bajó y la aniónica llegó a 32. El fomepizol se carga a 15 mg/kg sin esperar la concentración, el bicarbonato busca un pH mayor de 7,35 y la diálisis queda indicada por tres criterios a la vez: brecha mayor de 27, acidosis que no corrige y lesión renal aguda. Al terminar la sesión se repone el antídoto, se dan tiamina y piridoxina, y se citan nefrología y salud mental.';

export const flashcards = [
  { front: '¿Qué parte del alcohol tóxico es la que envenena?', back: 'El ácido en que lo convierte la alcohol deshidrogenasa, no el alcohol mismo. La excepción es el isopropanol, que sí es tóxico por sí mismo.' },
  { front: 'Metabolito tóxico del metanol', back: 'Ácido fórmico, que inhibe la citocromo oxidasa en la retina y el nervio óptico.' },
  { front: 'Metabolitos tóxicos del etilenglicol', back: 'Glicolato, que acidifica y se correlaciona con la gravedad, y oxalato, que precipita con calcio en el riñón.' },
  { front: 'Metabolito del isopropanol', back: 'Acetona: no es un ácido, de ahí la cetonemia sin acidosis.' },
  { front: 'Fórmula de la osmolaridad estimada', back: '2 x Na (mmol/L) + urea nitrogenada (mg/dL)/2,8 + glucosa (mg/dL)/18.' },
  { front: 'Brecha osmolal normal', back: 'De 10 a 20 mOsm/kg de agua, aunque la basal de una persona puede ser menor de 10 o negativa.' },
  { front: '¿Una brecha osmolal normal descarta la intoxicación?', back: 'No. Si el paciente llega tarde, el alcohol ya se metabolizó, y una basal baja esconde el aumento.' },
  { front: 'Factor osmolal del metanol', back: '3,09 mOsm/kg por cada 10 mg/dL, el más alto de los cinco alcoholes.' },
  { front: 'Factor osmolal del etilenglicol', back: '1,60 mOsm/kg por cada 10 mg/dL.' },
  { front: 'Aporte del etanol a la brecha osmolal', back: '2,17 mOsm/kg por cada 10 mg/dL: hay que medirlo y restarlo.' },
  { front: '¿Cómo se estima la concentración de metanol desde la brecha osmolal?', back: 'Dividiendo la brecha neta entre 0,309. Para el etilenglicol, entre 0,16.' },
  { front: '¿Por qué la osmolalidad debe medirse por crioscopía?', back: 'Porque el osmómetro de presión de vapor evapora los alcoholes y no los detecta.' },
  { front: 'Las dos brechas a lo largo del tiempo', back: 'La osmolal es alta temprano y baja después; la aniónica es normal temprano y sube después. A media evolución las dos pueden verse normales.' },
  { front: 'Efecto del etanol coingerido sobre la latencia', back: 'La alarga: hasta 72 a 96 horas en el metanol y 48 a 72 en el etilenglicol.' },
  { front: 'Brecha aniónica que EXTRIP considera grave en el metanol', back: 'Mayor de 24 mmol/L.' },
  { front: 'Brecha aniónica con que EXTRIP recomienda depurar en el etilenglicol', back: 'Mayor de 27 mmol/L, equivalente a glicolato mayor de 12 mmol/L. Entre 23 y 27 solo lo sugiere.' },
  { front: '¿Qué es la brecha de lactato?', back: 'Lactato alto en el gasómetro y normal en el laboratorio central: el glicolato interfiere con el analizador y apunta a etilenglicol.' },
  { front: 'Umbral de concentración para indicar antídoto', back: 'Metanol o etilenglicol de 20 mg/dL o más, que son 200 mg/L.' },
  { front: 'Dosis de carga del fomepizol', back: '15 mg/kg por vía intravenosa, diluidos y en 30 minutos.' },
  { front: 'Mantenimiento del fomepizol', back: '10 mg/kg cada 12 horas por cuatro dosis y después 15 mg/kg cada 12 horas.' },
  { front: '¿Por qué sube la dosis del fomepizol a las 48 horas?', back: 'Porque induce su propio metabolismo por el citocromo P-450.' },
  { front: 'Fomepizol durante la hemodiálisis', back: 'Cada 4 horas, o una dosis completa al terminar la sesión: se dializa con semivida cercana a 3 horas.' },
  { front: 'Afinidad del fomepizol por la alcohol deshidrogenasa', back: 'Unas 8000 veces la del etanol.' },
  { front: 'Única contraindicación del fomepizol', back: 'La alergia a los pirazoles. No se recomienda en el embarazo; en pediatría se usa a las mismas dosis por kilo.' },
  { front: 'Mortalidad del etilenglicol según el antídoto', back: '4,1 % con fomepizol frente a 18,1 % con etanol.' },
  { front: 'Mortalidad del metanol según el antídoto', back: '17,1 % con fomepizol frente a 21,8 % con etanol.' },
  { front: 'Eventos adversos: etanol frente a fomepizol', back: '57 % con etanol frente a 12 % con fomepizol.' },
  { front: 'Etanolemia objetivo como antídoto', back: 'Alrededor de 100 mg/dL, unos 22 mmol/L.' },
  { front: 'Dosis de etanol al 10 % en glucosa al 5 %', back: 'Bolo de 600 a 800 mg/kg y mantenimiento de 66 a 154 mg/kg por hora. La solución tiene 100 mg por mL.' },
  { front: 'Etanol durante la hemodiálisis', back: 'Se dobla el mantenimiento: si cae, el metanol vuelve a metabolizarse pese a la diálisis.' },
  { front: 'Efecto adverso del etanol que más vigilancia exige', back: 'La hipoglucemia, sobre todo en el niño: glucosa capilar seriada.' },
  { front: '¿Para qué sirve el bicarbonato en el metanol, además del pH?', back: 'Mantiene el formato ionizado: se excreta mejor por orina y entra menos al nervio óptico.' },
  { front: 'Meta de pH al suspender el bicarbonato', back: 'Mayor de 7,35. En el metanol pueden hacer falta de 400 a 600 mEq en las primeras horas.' },
  { front: 'Cofactor del metanol', back: 'Ácido folínico 1 mg/kg hasta 50 mg cada 4 horas, o fólico a la misma dosis si no hay folínico.' },
  { front: 'Cofactores del etilenglicol', back: 'Tiamina y piridoxina, que desvían el glicolato hacia metabolitos menos tóxicos.' },
  { front: 'pH que indica diálisis en el algoritmo del NEJM', back: 'Menor de 7,3. EXTRIP usa 7,15 o menos como criterio de gravedad.' },
  { front: 'Concentración de metanol que indica diálisis (NEJM)', back: 'Mayor de 50 mg/dL. EXTRIP afina: 70 con fomepizol, 60 con etanol, 50 sin bloqueador.' },
  { front: 'Concentración de etilenglicol que indica diálisis', back: 'Mayor de 50 mg/dL sin antídoto, o mayor de 300 mg/dL con antídoto ya administrado.' },
  { front: 'Criterios clínicos que indican diálisis por sí solos', back: 'Déficit visual nuevo, coma, convulsiones, lesión renal aguda y acidosis que no corrige pese a soporte y antídoto.' },
  { front: 'Modalidad de depuración de elección', back: 'Hemodiálisis intermitente con dializador de superficie grande y membrana de alto flujo.' },
  { front: '¿Por qué se evita la anticoagulación sistémica en la diálisis por metanol?', back: 'Porque puede favorecer o agravar una hemorragia intracerebral.' },
  { front: 'Punto final de la diálisis en el metanol', back: 'Metanol por debajo de 20 mg/dL con mejoría clínica; sin medición, al menos 8 horas o brecha osmolal normal en dos muestras separadas una hora.' },
  { front: 'Punto final de la diálisis en el etilenglicol', back: 'Brecha aniónica menor de 18 mmol/L o concentración menor de 4 mmol/L, unos 25 mg/dL.' },
  { front: 'Semivida del metanol con fomepizol y con diálisis', back: 'Hasta 71 horas con fomepizol solo, frente a cerca de 2,5 horas con diálisis.' },
  { front: 'Antídoto del isopropanol', back: 'Ninguno: los bloqueadores de la alcohol deshidrogenasa están contraindicados porque retrasan su eliminación.' },
  { front: 'Umbrales del isopropanol', back: 'Más de 50 mg/dL es significativo, más de 150 da coma profundo y con 500 o más se dializa.' },
  { front: 'Contexto típico del propilenglicol', back: 'Infusión de lorazepam de más de 10 mg por hora durante más de 48 horas. El tratamiento es suspender el fármaco.' },
  { front: 'Contexto típico del dietilenglicol', back: 'Brotes por jarabes o medicamentos con diluyente sustituido. La lesión renal aguda a las 8 a 24 horas es la principal causa de muerte.' },
  { front: 'Conversión de mg/dL a mmol/L', back: 'Metanol x 0,3121, etilenglicol x 0,1611, isopropanol x 0,1664, etanol x 0,2171.' },
  { front: 'Frecuencia del déficit visual en el metanol', back: 'Del 29 al 72 % de los casos. En los brotes de Riad, 58 % de los valorados quedaron con secuela.' },
  { front: 'Hallazgo de imagen tardío del metanol', back: 'Necrosis bilateral del putamen, a veces con hemorragia: mal pronóstico neurológico.' },
  { front: 'Vigilancia del asintomático con sospecha de metanol', back: '12 horas con química cada 2 a 4 horas, contadas desde que el etanol es indetectable.' }
];
