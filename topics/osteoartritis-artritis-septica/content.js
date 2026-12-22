// topics/osteoartritis-artritis-septica/content.js - Osteoartritis y artritis séptica (módulo 110,
// Reumatología, "Artropatías inflamatorias"); cubre también "Artrocentesis (aspiración articular)".
//
// Fuentes, leídas antes de escribir:
//   [1] OARSI 2019 (Bannuru), en el repo, leída entera; las tablas II a IV se leyeron en la página
//       renderizada porque la extracción de texto pierde celdas de la columna de fragilidad.
//   [2] Katz, Arant y Loeser 2021, revisión del JAMA, leída entera en PubMed Central (PMC8225295):
//       presentación, exploración, tabla 1 (sensibilidad y especificidad), Kellgren-Lawrence, imagen,
//       tratamiento, reemplazo articular y pronóstico.
//   [3] EBJIS 2023, guía SANJO (Ravn), en el repo, leída entera: las 25 preguntas y la tabla 1 de Gächter.
//   [4] Thomsen 2006, N Engl J Med "Arthrocentesis of the Knee", en el repo, leído entero.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "The use of Acetaminophen/Paracetamol (APAP) was conditionally not recommended (Level 4A and
//     4B), and the use of oral and transdermal opioids was strongly not recommended (Level 5)".
//   - [1] "For individuals with cardiovascular comorbidities or frailty, use of any oral NSAID was not
//     recommended".
//   - [2] "a presumptive diagnosis of hip or knee OA can be made on the basis of the history and physical
//     exam"; "a normal radiograph does not exclude OA".
//   - [3] "Except for patients with signs of sepsis, empirical antibiotic treatment should await
//     diagnostic sampling of joint fluid to avoid false negative culture results".
//   - [3] "A synovial white blood cell count of > 50 000 cells µL-1 is suggestive of SANJO, but alone is
//     not sufficient for the diagnosis (B2)"; "< 25 000 ... decreases post-test probability, but it
//     cannot exclude SANJO (B2)".
//   - [4] "A cutoff of 2000 white cells per milliliter and 75 percent polymorphonuclear cells is
//     generally used"; "up to 33 percent of patients with septic arthritis may have white-cell counts
//     below 50,000".
// Discrepancia declarada en pantalla: [1] no recomienda el paracetamol (niveles 4A y 4B) y [2] lo
// presenta como alternativa razonable para quien no tolera los AINE; [1] desaconseja todo opioide y [2]
// prefiere el tramadol a los opioides potentes. Se dan las dos posturas con su fuente.
// Lo que NO se escribe por falta de fuente: criterios de clasificación de la osteoartritis (los ACR de
// 1986 no están abiertos); osteoartritis de mano, hombro y columna (la OARSI los excluye); epidemiología y
// microbiología de la artritis séptica del adulto (la guía SANJO no las trae); dosis de los antibióticos.

export const meta = {
  id: 'osteoartritis-artritis-septica',
  titulo: 'Osteoartritis y artritis séptica',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#6b5a3e'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>osteoartritis</strong> (artrosis) es la artritis más frecuente: una enfermedad de toda la articulación (cartílago, hueso subcondral, sinovial, menisco, ligamentos y músculo) que empieza como un trastorno molecular del metabolismo del tejido articular y termina en pérdida de cartílago, remodelado óseo, osteofitos, inflamación y pérdida de función. Ya no se entiende como simple «desgaste». Unos 240 millones de personas en el mundo tienen osteoartritis, la causa más frecuente de limitación de la actividad en el adulto; la rodilla y la cadera son las más afectadas. <strong>El diagnóstico es clínico</strong> y el tratamiento empieza por educación, ejercicio y, en la rodilla, control del peso.</p>
<p style="margin:0;">La <strong>artritis séptica de articulación nativa</strong> es lo contrario en tiempo y en riesgo: una urgencia que destruye la articulación y puede matar. Se sospecha en cualquier articulación dolorosa o inflamada, con o sin fiebre, porque <strong>ningún dato clínico ni de sangre la confirma ni la descarta</strong>: el diagnóstico sale de <strong>aspirar el líquido sinovial</strong> antes del antibiótico, salvo en la sepsis. Las dos se cruzan en la consulta: la articulación con artrosis puede infectarse, y la artrocentesis es la prueba que las separa.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: resumen (la más frecuente, 240 millones, cambios en toda la articulación, principal causa de limitación de la actividad). Sin cubrir: el inicio como trastorno molecular.
export const definicionCite = [2];
export const bibliografia = [
  'Bannuru RR, Osani MC, Vaysbrot EE, Arden NK, Bennell K, Bierma-Zeinstra SMA, et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage. 2019;27(11):1578-89. doi:10.1016/j.joca.2019.06.011',
  'Katz JN, Arant KR, Loeser RF. Diagnosis and Treatment of Hip and Knee Osteoarthritis: A Review. JAMA. 2021;325(6):568-78. doi:10.1001/jama.2020.22171',
  'Ravn C, Neyt J, Benito N, Abreu MA, Achermann Y, Bozhkova S, et al. Guideline for management of septic arthritis in native joints (SANJO). J Bone Jt Infect. 2023;8(1):29-37. doi:10.5194/jbji-8-29-2023',
  'Thomsen TW, Shen S, Shaffer RW, Setnik GS. Arthrocentesis of the Knee. N Engl J Med. 2006;354(19):e19. doi:10.1056/NEJMvcm051914'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Osteoartritis',
      tituloB: 'Artritis séptica',
      compensada: 'Dolor y rigidez en la articulación afectada. La rigidez empeora por la mañana o al levantarse tras estar sentado mucho tiempo, y cede en menos de 30 minutos. El dolor se relaciona con el uso al principio, y con el tiempo se vuelve menos predecible. En la rodilla, el derrame falta o es pequeño y frío. El diagnóstico presuntivo se hace con la historia y la exploración.',
      descompensada: 'Articulación dolorosa o inflamada (roja, caliente, tumefacta, con derrame o con drenaje purulento), con o sin fiebre. Ningún dato clínico la confirma ni la descarta, y ninguna prueba de sangre tiene la sensibilidad o la especificidad para hacerlo. Se aspira el líquido sinovial lo antes posible, y se buscan datos de sepsis o choque séptico, que exigen tratamiento inmediato.'
    },
    laboratorio: [
      { prueba: 'Líquido sinovial: Gram y cultivo', utilidad: 'La prueba fundamental de la artritis séptica, antes del antibiótico si no hay sepsis. Al menos 1 mL en tubo estéril; si sobra, se inocula en frascos de hemocultivo. Gram: sensibilidad limitada (50 a 75% en la no gonocócica) pero especificidad excelente. Cultivo: 75 a 95% en la no gonocócica.' },
      { prueba: 'Líquido sinovial: leucocitos y porcentaje de polimorfonucleares', utilidad: 'Menos de 2000 leucocitos y de 75% de polimorfonucleares: no inflamatorio (osteoartritis, trauma). Más de 50 000/µL sugiere artritis séptica pero no basta; menos de 25 000/µL baja la probabilidad pero no la descarta. Estos cortes pueden no valer en el inmunodeprimido.' },
      { prueba: 'Líquido sinovial: cristales', utilidad: 'Urato (gota) o pirofosfato cálcico (pseudogota), con microscopio de luz polarizada. Encontrar cristales no descarta una artritis séptica: pueden coexistir.' },
      { prueba: 'Dos hemocultivos', utilidad: 'Al menos dos juegos (aerobio y anaerobio) en el paciente febril o si se sospecha bacteriemia o sepsis.' },
      { prueba: 'Proteína C reactiva', utilidad: 'Una PCR normal no descarta la artritis séptica. Su evolución apoya el diagnóstico y sirve para vigilar la respuesta al tratamiento.' },
      { prueba: 'PCR molecular del líquido sinovial', utilidad: 'Si el paciente ya tomaba antibiótico al aspirar, si se sospecha un germen difícil de cultivar, o si el cultivo es negativo pese a una sospecha alta.' }
    ],
    no_invasivos: [
      { metodo: 'Exploración de la rodilla', interpretacion: 'El agrandamiento óseo es específico (95%) y poco sensible (55%), con una razón de verosimilitud de 11,0. La crepitación es sensible (89%) y poco específica (58%).', cutoff: 'Dolor de rodilla más osteofito: sensibilidad 83%, especificidad 93%' },
      { metodo: 'Exploración de la cadera', interpretacion: 'Rotación interna de menos de 15 grados: 66% y 72%. Aducción limitada: 80% y 81%. Dolor con la rotación interna: más sensible (82%) y poco específico (39%). El derrame de la cadera no se explora.', cutoff: 'Dolor de cadera más osteofito: sensibilidad 89%, especificidad 90%' },
      { metodo: 'Dolor patelofemoral', interpretacion: 'El dolor retrorrotuliano que empeora al subir y bajar escaleras o al entrar y salir del coche orienta a osteoartritis patelofemoral, que puede ir sola o con la tibiofemoral.', cutoff: 'El síndrome de dolor patelofemoral por mala alineación de la rótula es más frecuente que la osteoartritis' }
    ],
    imagen: [
      { modalidad: 'Radiografía', hallazgos: 'Osteoartritis: estrechamiento del espacio articular, esclerosis subcondral y osteofitos; la de rodilla, en bipedestación. Una radiografía normal no descarta la osteoartritis, y si la clínica la sugiere se trata igual. Artritis séptica: sirve para ver lo que ya había (fractura, osteomielitis, osteoartritis, implantes) y como referencia para el seguimiento.' },
      { modalidad: 'Ecografía', hallazgos: 'Ve el derrame y los osteofitos (sensibilidad y especificidad de más de 85% frente a la resonancia); peor que la resonancia para el espacio articular. Guía la punción de articulaciones poco accesibles y detecta abscesos alrededor.' },
      { modalidad: 'Resonancia magnética', hallazgos: 'Rara vez indicada en la osteoartritis; útil si se sospecha una fractura por insuficiencia subcondral, un tumor o una infección. En la artritis séptica puede hacer falta en articulaciones como la sacroilíaca y para la osteomielitis vecina.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Es osteoartritis?</strong>: el rendimiento de la exploración y la radiografía, y los grados de Kellgren-Lawrence. <strong>¿Qué tratamiento le toca?</strong>: la OARSI 2019 por articulación y comorbilidad. <strong>¿Es inflamatoria o séptica?</strong>: la interpretación del líquido sinovial. <strong>¿Qué tan avanzada está la infección?</strong>: los estadios de Gächter, que orientan la cirugía.',
    escalas: [
      { nombre: 'Recomendaciones OARSI 2019 por articulación y comorbilidad (calculadora disponible)', componentes: 'Tablas II a IV de la OARSI 2019: rodilla, cadera y poliarticular, cada una con cinco perfiles (sin comorbilidad, gastrointestinal, cardiovascular, fragilidad, dolor generalizado o depresión).', formula: 'Núcleo (para casi todos): educación y ejercicio terrestre estructurado; en la rodilla, con o sin control dietético del peso, y el ejercicio cuerpo y mente (tai chi, yoga) también es núcleo. Nivel 1A: recomendación fuerte (75% o más a favor). Nivel 1B: condicional con alto consenso. Nivel 2: condicional con 60 a 74% a favor. Niveles 3, 4A y 4B: no se recomiendan. Nivel 5: fuertemente en contra.', interpretacion: 'Se empieza por el núcleo, se añade un tratamiento de nivel 1A y, si no hay, uno de nivel 1B. El único nivel 1A de toda la guía es el AINE tópico en la rodilla. Las declaraciones de buena práctica matizan, no recomiendan por sí solas.' },
      { nombre: 'Grados de Kellgren-Lawrence', componentes: 'Clasificación radiográfica de la cadera y la rodilla, usada sobre todo en investigación.', formula: 'Grado 0: sin hallazgos. Grado 1: osteofitos dudosos. Grado 2: osteofitos definidos. Grado 3: estrechamiento definido del espacio articular. Grado 4: estrechamiento avanzado.', interpretacion: 'La radiografía muestra la gravedad del daño estructural y aumenta la especificidad, pero los síntomas pueden empezar antes de los osteofitos.' },
      { nombre: 'Rendimiento de la exploración y la radiografía', componentes: 'Tabla 1 de Katz 2021.', formula: 'Rodilla: agrandamiento óseo 55% y 95% (RV 11,0); crepitación 89% y 58%; osteofitos 91% y 83%; dolor más osteofito 83% y 93% (RV 11,9). Cadera: rotación interna de menos de 15 grados 66% y 72%; dolor con la rotación interna 82% y 39%; aducción disminuida 80% y 81%; osteofitos 89% y 90%; estrechamiento superior 85% y 66%; dolor más osteofito 89% y 90%.', interpretacion: 'La primera cifra es la sensibilidad y la segunda la especificidad. El diagnóstico presuntivo se hace con la historia y la exploración.' },
      { nombre: 'Interpretación del líquido sinovial (calculadora disponible)', componentes: 'Thomsen 2006 y guía SANJO 2023.', formula: 'Menos de 2000 leucocitos y menos de 75% de polimorfonucleares: no inflamatorio. Por encima: inflamatorio (séptico o por cristales). Más de 50 000/µL: sugiere artritis séptica, no basta. Menos de 25 000/µL: baja la probabilidad, no la descarta.', interpretacion: 'El recuento no separa con fiabilidad las causas inflamatorias: hasta 33% de las sépticas tienen menos de 50 000, y la gota aguda puede pasar de 100 000. Los cristales no descartan la infección. Lo que la confirma es el germen en el Gram o el cultivo.' },
      { nombre: 'Estadios de Gächter de la artritis séptica', componentes: 'Tabla 1 de la guía SANJO, según el aspecto en la artroscopia o la cirugía abierta.', formula: 'Estadio I: sinovitis, líquido turbio, posibles petequias. Estadio II: sinovitis muy inflamatoria, grumos de fibrina, pus. Estadio III: engrosamiento de la sinovial con adherencias y bolsas. Estadio IV: pannus, sinovitis agresiva, cambios radiográficos y erosiones subcondrales.', interpretacion: 'El desbridamiento artroscópico es adecuado en los estadios I, II y probablemente III; en el III y sobre todo en el IV se puede considerar la cirugía abierta. La clasificación aún no está validada para decidir el manejo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Osteoartritis de rodilla',
      color: '#6b5a3e',
      definicion: 'Osteoartritis de la articulación tibiofemoral, patelofemoral o de las dos. Es, con la cadera, la localización más frecuente, y la OARSI 2019 le dedica una tabla propia de recomendaciones.',
      fisiopatologia: 'La alineación cambia la carga: el varo la desplaza al compartimento medial y aumenta el riesgo de osteoartritis medial; el valgo, al lateral. La mala alineación es factor de riesgo de aparición y, sobre todo, de progresión. La sobrecarga ósea produce lesiones de médula ósea en la resonancia. La sinovitis, focal y con predominio de macrófagos, se ve a menudo en el fondo de saco suprarrotuliano.',
      epidemiologia: 'Casi 30% de los mayores de 45 años tienen osteoartritis radiográfica de rodilla, y la mitad de ellos tienen síntomas. El riesgo de por vida es mayor en la obesidad (19,7% frente a 10,9%), y el trauma articular previo, como la rotura del ligamento cruzado anterior, explica 12% de los casos. Es más frecuente y más grave en las mujeres.',
      factores_riesgo: [
        'Edad y sexo femenino',
        'Obesidad (IMC de 30 o más)',
        'Lesión articular previa (rotura del ligamento cruzado anterior)',
        'Mala alineación en varo o en valgo'
      ],
      clinica: 'Dolor con el uso y rigidez de menos de 30 minutos. El derrame falta o es pequeño y frío; puede haber un quiste poplíteo (de Baker). El dolor retrorrotuliano al subir y bajar escaleras orienta a la afectación patelofemoral.',
      criterios_dx: 'Diagnóstico clínico: la historia y la exploración bastan para un diagnóstico presuntivo. El agrandamiento óseo es específico (95%), la crepitación sensible (89%), y la combinación de dolor de rodilla con un osteofito en la radiografía tiene sensibilidad de 83% y especificidad de 93%. Una radiografía normal no la descarta: si la clínica es muy sugestiva, se trata.',
      laboratorio: 'No hace falta para el diagnóstico. Si hay un derrame caliente y fácil de palpar, se aspira: el líquido de la osteoartritis tiene menos de 2000 leucocitos, y uno inflamatorio obliga a pensar en infección, cristales u otra artritis inflamatoria.',
      complementarios: 'Radiografía en bipedestación para ver el estrechamiento tibiofemoral; Kellgren-Lawrence para graduarla. La resonancia rara vez está indicada.',
      dx_diferencial: 'Artritis inflamatorias (reumatoide, psoriásica), con rigidez de más de una hora; artritis séptica y por cristales, de dolor agudo y derrame caliente; bursitis anserina, extraarticular y sin derrame; rotura de menisco; síndrome de dolor patelofemoral.',
      tx_medico: 'Núcleo para todos: educación, ejercicio terrestre estructurado (fortalecimiento, cardiovascular, equilibrio o cuerpo y mente, como tai chi o yoga) y control dietético del peso. El ejercicio estructurado tiene un efecto sobre el dolor de 0,52 desviaciones estándar. Condicionales: ejercicio acuático (no en la fragilidad), ayudas para la marcha y programas de autocuidado.',
      tx_farmacologico: 'AINE tópico: recomendación fuerte (nivel 1A) sin comorbilidad, con comorbilidad gastrointestinal o cardiovascular y en la fragilidad. AINE oral: condicional sin comorbilidad (no selectivo, mejor con inhibidor de bomba, o un inhibidor de la COX-2). Corticoide intraarticular: alivio agudo (1 a 2 semanas) y a corto plazo (4 a 6 semanas); ácido hialurónico intraarticular: efecto más allá de 12 semanas y mejor perfil de seguridad que repetir el corticoide. Duloxetina solo con dolor generalizado o depresión.',
      pronostico: 'La mayoría de los pacientes refieren pocos cambios en sus síntomas en 6 años. Progresan más rápido con más edad, menos actividad física, más daño del cartílago, mala alineación y más dolor. Se calcula que más de la mitad de los que tienen osteoartritis sintomática de rodilla en Estados Unidos acabarán con un reemplazo.',
      algoritmo: [
        'Diagnóstico clínico; radiografía en bipedestación si ayuda',
        'Núcleo: educación, ejercicio, control del peso',
        'AINE tópico (nivel 1A)',
        'AINE oral o infiltración según comorbilidad',
        'Sin respuesta: dolor crónico o reemplazo'
      ]
    },
    {
      nombre: 'Osteoartritis de cadera',
      color: '#7a5a3e',
      definicion: 'Osteoartritis de la articulación coxofemoral. Tiene menos ensayos propios que la de rodilla, y la OARSI 2019 no pudo dar ninguna recomendación fuerte para ella.',
      epidemiologia: 'La prevalencia de osteoartritis de cadera sintomática y radiográfica ronda 10%. Son factores de riesgo la edad, el sexo femenino y las anomalías anatómicas congénitas o adquiridas, como la displasia de cadera.',
      factores_riesgo: [
        'Edad y sexo femenino',
        'Displasia de cadera y otras anomalías anatómicas'
      ],
      clinica: 'Dolor y rigidez de la cadera; el derrame de una articulación tan profunda no se explora.',
      criterios_dx: 'Diagnóstico clínico presuntivo con la historia y la exploración: rotación interna de menos de 15 grados (sensibilidad 66%, especificidad 72%), aducción limitada (80% y 81%) y dolor con la rotación interna (82% y 39%). Dolor de cadera más un osteofito en la radiografía: sensibilidad 89% y especificidad 90%.',
      complementarios: 'Radiografía anteroposterior y lateral, sin necesidad de carga; la lectura del estrechamiento es muy reproducible, pero radia más que la de tórax o rodilla.',
      dx_diferencial: 'Bursitis trocantérea, extraarticular y con dolor a la presión local; artritis inflamatorias, sépticas y por cristales.',
      tx_medico: 'Núcleo: educación y ejercicio terrestre estructurado. Condicionales en todos los perfiles: ejercicio cuerpo y mente (tai chi o yoga) y programas de autocuidado; ayudas para la marcha salvo en el dolor generalizado o la depresión; terapia cognitivo conductual solo con dolor generalizado o depresión. El control dietético del peso no se recomienda para los síntomas de cadera por falta de evidencia directa, aunque puede indicarse con un IMC de 30 o más como parte de un estilo de vida sano.',
      tx_farmacologico: 'AINE oral condicional sin comorbilidad y con dolor generalizado o depresión (no selectivo, mejor con inhibidor de bomba, o inhibidor de la COX-2); con comorbilidad gastrointestinal, solo inhibidor de la COX-2 o no selectivo con inhibidor de bomba. Ninguno en la comorbilidad cardiovascular ni en la fragilidad. Las infiltraciones intraarticulares no se recomiendan en la cadera; el AINE tópico sirve poco porque la articulación es profunda.',
      algoritmo: [
        'Diagnóstico clínico: rotación interna y aducción',
        'Núcleo: educación y ejercicio',
        'Cuerpo y mente, autocuidado, ayudas para la marcha',
        'AINE oral según comorbilidad; sin infiltración'
      ]
    },
    {
      nombre: 'Osteoartritis poliarticular',
      color: '#8a6a3e',
      definicion: 'Osteoartritis que afecta a varias articulaciones. La OARSI 2019 la trata como un fenotipo propio, con su tabla de recomendaciones, aunque casi no hay ensayos hechos en ella.',
      tx_medico: 'Núcleo: educación y ejercicio terrestre estructurado. Condicionales en todos los perfiles: ayudas para la marcha, ejercicio cuerpo y mente y programas de autocuidado. Control dietético del peso, con o sin ejercicio: condicional salvo en la fragilidad, por el riesgo de adelgazar. Terapia cognitivo conductual con dolor generalizado o depresión.',
      tx_farmacologico: 'AINE oral condicional sin comorbilidad y con dolor generalizado o depresión; con comorbilidad gastrointestinal, inhibidor de la COX-2 o no selectivo con inhibidor de bomba; no en la comorbilidad cardiovascular ni en la fragilidad. AINE tópico condicional sin comorbilidad, con comorbilidad gastrointestinal o cardiovascular y en la fragilidad, vigilando el número de articulaciones tratadas y la suma con un AINE oral para no pasar la dosis total. Las infiltraciones intraarticulares en general no están indicadas.',
      algoritmo: [
        'Núcleo: educación y ejercicio',
        'Marcha, cuerpo y mente, autocuidado, peso',
        'AINE oral o tópico según comorbilidad',
        'Vigilar la dosis total de AINE si se suman'
      ]
    },
    {
      nombre: 'Osteoartritis con comorbilidades: elegir el fármaco',
      color: '#8c3a34',
      definicion: 'Los cuatro perfiles de comorbilidad que la OARSI 2019 usa para ajustar el tratamiento: gastrointestinal, cardiovascular, fragilidad, y dolor generalizado o depresión. Son representaciones conceptuales, sin criterios exactos de pertenencia, y un paciente puede caber en más de uno.',
      factores_riesgo: [
        'Hemorragia digestiva por AINE: edad avanzada, comorbilidades, corticoides y anticoagulantes',
        'Toxicidad renal por AINE: enfermedad cardiovascular o renal',
        'Hepatotoxicidad por paracetamol: hepatopatía o consumo intenso de alcohol'
      ],
      tx_farmacologico: 'Gastrointestinal: inhibidor de la COX-2 o AINE no selectivo con inhibidor de bomba, por su mejor perfil digestivo; el no selectivo solo no se recomienda. Cardiovascular: ningún AINE oral, y el inhibidor de la COX-2 queda fuertemente desaconsejado. Fragilidad: ningún AINE oral. Si aun así se decide un AINE oral en un paciente de riesgo, la dosis más baja, el menor tiempo y protección gástrica con inhibidor de bomba. Con anticoagulante, si se usa un AINE, un inhibidor de la COX-2. Dolor generalizado o depresión: duloxetina (nivel 2) en la rodilla, por su efecto en los síntomas depresivos; ningún tratamiento recibió recomendación fuerte.',
      tx_medico: 'Con dolor generalizado o depresión, valorar un programa multidisciplinario de dolor crónico. En la fragilidad no se recomienda el ejercicio acuático, por el riesgo de lesión.',
      algoritmo: [
        'Gastrointestinal: COX-2 o no selectivo más inhibidor de bomba',
        'Cardiovascular o fragilidad: sin AINE oral',
        'Anticoagulado: COX-2 si hace falta un AINE',
        'Dolor generalizado o depresión: duloxetina, programa de dolor'
      ]
    },
    {
      nombre: 'Tratamientos que no se recomiendan en la osteoartritis',
      color: '#5a5e6b',
      definicion: 'Las intervenciones que la OARSI 2019 dejó en los niveles 3 a 5 (no recomendadas o fuertemente desaconsejadas), algunas de ellas muy usadas.',
      tx_farmacologico: 'Paracetamol: no recomendado (niveles 4A y 4B) en ningún fenotipo, por eficacia escasa o nula y una señal de hepatotoxicidad; la revisión de Katz, en cambio, lo considera una alternativa razonable y segura para quien no tolera los AINE, salvo hepatopatía o alcohol. Opioides orales y transdérmicos: fuertemente desaconsejados (nivel 5) por el riesgo de dependencia y su beneficio escaso; Katz prefiere el tramadol a los opioides potentes si hacen falta. Capsaicina tópica: desaconsejada. Duloxetina: no recomendada en la cadera ni en la poliarticular.',
      tx_intervencionista: 'Plasma rico en plaquetas y células madre intraarticulares: fuertemente desaconsejados, por evidencia de calidad muy baja y preparaciones no estandarizadas. Rodilleras: desaconsejadas. La artroscopia con desbridamiento no está indicada para la osteoartritis.',
      pronostico: 'Los anticuerpos contra el factor de crecimiento nervioso alivian el dolor, pero se asociaron a progresión rápida de la destrucción articular, sobre todo con AINE.',
      algoritmo: [
        'Paracetamol: OARSI no lo recomienda',
        'Opioides: fuertemente desaconsejados',
        'Plasma rico en plaquetas y células madre: no',
        'Artroscopia de desbridamiento: no'
      ]
    },
    {
      nombre: 'Reemplazo articular y cirugía en la osteoartritis',
      color: '#3d6470',
      definicion: 'Reemplazo total de rodilla o de cadera en el paciente con dolor y pérdida de función persistentes y cambios radiográficos avanzados, cuando el tratamiento conservador no basta.',
      epidemiologia: 'En Estados Unidos se hacen cada año más de 700 000 reemplazos de rodilla y 330 000 de cadera, más de 90% por osteoartritis. Las personas negras e hispanas reciben unos 25% menos reemplazos de rodilla, aun ajustando por edad y nivel socioeconómico.',
      tx_intervencionista: 'Reemplazo total de rodilla o de cadera. En la osteoartritis de un solo compartimento de la rodilla: prótesis unicompartimental u osteotomía. La meniscectomía parcial artroscópica tiene un papel limitado: osteoartritis con rotura sintomática de menisco que no mejoró con tratamiento conservador.',
      pronostico: 'Mortalidad a 90 días de menos de 1% y complicaciones graves en menos de 5%. Unos 90% de los reemplazos de cadera y 80% de los de rodilla quedan con poco o ningún dolor. Menos de 10% de las rodillas y unos 20% de las caderas se revisan en 20 años; fallan más en los jóvenes, los activos, los que tienen comorbilidades y los operados en centros de poco volumen. En un ensayo, el reemplazo de rodilla mejoró el dolor 35 puntos frente a 17 con fisioterapia intensiva.',
      algoritmo: [
        'Dolor y pérdida de función pese al tratamiento',
        'Cambios radiográficos avanzados',
        'Reemplazo total; unicompartimental si es un solo compartimento'
      ]
    },
    {
      nombre: 'Artritis séptica de articulación nativa',
      color: '#8c3a34',
      definicion: 'Infección de una articulación sin prótesis. Es una urgencia: el retraso en el diagnóstico y el tratamiento puede destruir la articulación y llevar a la muerte.',
      fisiopatologia: 'El tratamiento invasivo (artrocentesis, artroscopia o cirugía abierta) es necesario para lavar las toxinas y bajar la carga bacteriana y la presión intraarticular.',
      clinica: 'Articulación dolorosa o inflamada: roja, caliente, tumefacta, con derrame o drenaje purulento, con o sin fiebre. La historia y la exploración aportan, pero ningún dato clínico la confirma ni la descarta. Buscar sepsis o choque séptico, que exigen atención inmediata.',
      criterios_dx: 'La base es identificar el germen en el líquido sinovial o en la biopsia sinovial; los hemocultivos también pueden ser positivos. Más de 50 000 leucocitos/µL en el líquido sinovial sugiere la infección pero no basta para el diagnóstico; menos de 25 000/µL baja la probabilidad pero no la descarta, y ninguno de los dos cortes vale en el inmunodeprimido. No hay un porcentaje de polimorfonucleares que la confirme o la descarte, aunque cuanto más alto, más probable.',
      laboratorio: 'Aspirar el líquido sinovial lo antes posible y analizar, en este orden si no alcanza: identificación del germen (Gram y cultivo), leucocitos con porcentaje de polimorfonucleares y cristales. Al menos dos juegos de hemocultivos si hay fiebre o sospecha de bacteriemia. La PCR sérica normal no la descarta; su evolución sirve para el seguimiento. PCR molecular del líquido si ya tomaba antibiótico o el cultivo sale negativo con sospecha alta. Si se sospecha gonococo, cultivos de sangre y de exudado uretral, rectal u orofaríngeo: en la gonocócica el Gram del líquido rinde menos de 10% y el cultivo de 10 a 50%.',
      complementarios: 'Radiografía para lo que ya había y como referencia. Ecografía, TC o resonancia para el derrame y los abscesos; ecografía, fluoroscopia o TC para guiar la punción de articulaciones poco accesibles; resonancia para la sacroilíaca y la osteomielitis vecina.',
      dx_diferencial: 'Gota y pseudogota, que también elevan los leucocitos del líquido; los cristales no descartan la infección. Artritis tuberculosa, si el curso es subagudo o crónico. Otras artritis inflamatorias.',
      tx_farmacologico: 'Antibiótico tras aspirar el líquido sinovial y tomar hemocultivos, para no falsear el cultivo; en la sepsis o el choque séptico, de inmediato según el protocolo de sepsis. El empírico se elige por la epidemiología local, el Gram y los factores de riesgo de SARM o de gramnegativos multirresistentes. Sin esos factores y con Gram negativo: penicilina semisintética (cloxacilina o cefazolina) más ceftriaxona, o amoxicilina con clavulánico en monoterapia. Después, desescalar según el antibiograma; 1 a 2 semanas intravenoso y luego oral, 2 a 4 semanas más. Se puede suspender si aparece un diagnóstico alternativo razonable.',
      tx_intervencionista: 'Desbridamiento quirúrgico, sobre todo en las articulaciones grandes; la artroscopia es adecuada en los estadios de Gächter I, II y probablemente III, y en el III y sobre todo el IV se puede considerar la cirugía abierta. Sin sepsis, la cirugía puede esperar hasta 24 horas si ya se aspiró e irrigó la articulación, se empezó el antibiótico y la hará un cirujano experimentado. Movilizar lo antes posible una vez controlada la infección y retirados los drenajes.',
      pronostico: 'Retrasar la cirugía más de 24 a 48 horas aumenta la necesidad de repetir el desbridamiento. El resultado se mide por la erradicación, la función articular y la mortalidad a 30 días.',
      algoritmo: [
        '¿Sepsis o choque? Antibiótico inmediato',
        'Aspirar el líquido sinovial y tomar hemocultivos',
        'Gram, cultivo, leucocitos, cristales',
        'Antibiótico empírico según Gram y riesgo de resistencia',
        'Lavado y desbridamiento; movilizar pronto'
      ]
    },
    {
      nombre: 'Artrocentesis y análisis del líquido sinovial',
      color: '#3d6470',
      definicion: 'Aspiración del líquido de una articulación para establecer la causa de una monoartritis o poliartritis aguda, o para drenar un derrame grande o una hemartrosis e infiltrar fármacos. La rodilla tiene la mayor cavidad sinovial del cuerpo y es la más fácil de puncionar.',
      factores_riesgo: [
        'Celulitis sobre el sitio de punción: evitarla',
        'Absceso subcutáneo: nunca puncionar a través de él',
        'Coagulopatía o anticoagulantes: seguridad no establecida; valorar caso por caso'
      ],
      criterios_dx: 'Menos de 2000 leucocitos y de 75% de polimorfonucleares: líquido no inflamatorio (osteoartritis, trauma); por encima, inflamatorio (séptico, por cristales). El recuento no separa con fiabilidad las causas inflamatorias: hasta 33% de las artritis sépticas tienen menos de 50 000 leucocitos y la gota aguda puede pasar de 100 000. El Gram y el cultivo son la evidencia más definitiva de infección.',
      laboratorio: 'Recuento y diferencial en tubo con EDTA (basta 1 mL); cristales en tubo con heparina de litio (basta una gota): sensibilidad de 80 a 95% para la gota y de 65 a 80% para la pseudogota. Gram y cultivo en tubo estéril; si sobra, en frascos de hemocultivo. La glucosa, las proteínas y la LDH discriminan poco y no se piden de rutina según Thomsen; la guía SANJO permite considerar el lactato y la glucosa.',
      tx_intervencionista: 'Rodilla extendida o flexionada 15 a 20 grados; entrada 1 cm medial o lateral al tercio superior de la rótula, dirigida a la escotadura intercondílea. Asepsia estricta, con la piel desinfectada y seca antes de la punción; anestesia local; aguja de calibre 18 aspirando mientras se avanza, sin «caminar» por debajo de la rótula para no dañar el cartílago. Si la punción sale seca, la aguja puede estar fuera de la cápsula: probar el abordaje contrario o guiarla con ecografía, fluoroscopia o TC. No inyectar solución salina para aumentar el rendimiento del cultivo.',
      pronostico: 'Bien hecha, las complicaciones son raras: infección iatrógena, trauma local, dolor y reacumulación del derrame.',
      algoritmo: [
        'Indicación: monoartritis aguda, derrame',
        'Evitar celulitis y absceso',
        'Asepsia estricta; aguja de calibre 18',
        'Prioridad: Gram y cultivo, leucocitos, cristales'
      ]
    },
    {
      nombre: 'Fracaso del tratamiento de la artritis séptica',
      color: '#8a6a2e',
      definicion: 'Infección que no se controla con el tratamiento inicial, quirúrgico y antibiótico. Indica repetir la revisión quirúrgica.',
      clinica: 'Dolor persistente, signos locales de inflamación (incluido el drenaje purulento), signos sistémicos de infección o empeoramiento de la función articular.',
      criterios_dx: 'Datos clínicos, más PCR y leucocitos en sangre que no bajan o suben. Si la evolución es mala, se vuelve a aspirar: leucocitos y polimorfonucleares en el líquido altos o que no bajan, o cultivos que siguen positivos.',
      laboratorio: 'PCR y leucocitos en sangre seriados; nueva aspiración con recuento, diferencial y cultivo si la evolución es mala.',
      complementarios: 'La imagen puede mostrar daño de los tejidos vecinos, abscesos periarticulares u osteomielitis.',
      tx_intervencionista: 'Nueva revisión quirúrgica.',
      algoritmo: [
        'Dolor, inflamación o fiebre que persisten',
        'PCR y leucocitos que no bajan',
        'Volver a aspirar: recuento y cultivo',
        'Imagen: absceso u osteomielitis',
        'Nueva revisión quirúrgica'
      ]
    },
    {
      nombre: 'Artritis séptica tras reconstrucción del ligamento cruzado anterior',
      color: '#5a6b7a',
      definicion: 'Infección de la rodilla tras reconstruir el ligamento cruzado anterior, con un injerto y material de fijación dentro de la articulación.',
      clinica: 'Sugieren la infección: recuperación lenta del arco de movilidad, más calor o tumefacción, drenaje de la herida, artrofibrosis, dolor inusual y síntomas sistémicos como fiebre y malestar.',
      criterios_dx: 'La confirman: secreción o aspirado purulento, un trayecto fistuloso que comunica con la articulación o pus dentro de la articulación.',
      complementarios: 'La resonancia puede ayudar a encontrar la causa de una infección persistente.',
      tx_intervencionista: 'Desbridamiento artroscópico como primera opción en todos, en cuanto se sospecha, aunque los cultivos estén pendientes; permite evaluar el injerto y controla antes la infección que la cirugía abierta. Repetirlo si la evolución es desfavorable (más dolor, fiebre, PCR persistente o que vuelve a subir, drenaje por el portal). Si no mejora tras un tercer desbridamiento, considerar retirar el injerto y el material; reimplantar tras al menos 6 semanas de tratamiento, en casos seleccionados. Si no se puede operar, aspiraciones repetidas.',
      tx_farmacologico: 'De 1 a 2 semanas intravenoso y luego oral 4 a 5 semanas más, con bactericidas de buena biodisponibilidad oral, buena penetración ósea y actividad frente a biopelícula, sobre todo si quedan tejido avascular o material de fijación. Para pasar a oral: buena respuesta clínica y PCR en descenso.',
      algoritmo: [
        'Sospecha: dolor, calor, drenaje, fiebre',
        'Desbridamiento artroscópico inmediato',
        'Repetir si evoluciona mal; tras el tercero, retirar injerto',
        'Antibiótico 1 a 2 semanas IV y 4 a 5 orales'
      ]
    },
    {
      nombre: 'Artritis tuberculosa',
      color: '#6b4f3a',
      definicion: 'Artritis por Mycobacterium tuberculosis de una articulación nativa, de curso subagudo o crónico.',
      clinica: 'Artritis de semanas, meses o incluso años, sobre todo en quien vive o vivió en zonas endémicas o tiene antecedente de tuberculosis.',
      laboratorio: 'Líquido sinovial y biopsia sinovial para tinción de bacilos ácido alcohol resistentes, cultivo de micobacterias y prueba de amplificación de ácidos nucleicos.',
      tx_farmacologico: 'Rifampicina, isoniazida, etambutol y pirazinamida durante 2 meses (el etambutol puede suspenderse si el germen es sensible a los otros tres); después, isoniazida y rifampicina. Mínimo 6 meses en total si es sensible, aunque algunos expertos prefieren 9 o 12. Supervisado por un infectólogo.',
      tx_intervencionista: 'Los casos tempranos se tratan solo con fármacos. Evitar la cirugía en la fase activa salvo abscesos grandes, hueso desvitalizado o mala respuesta al tratamiento médico. Con destrucción articular, anquilosis, deformidad o dolor crónico secuelares: artroplastia de resección o artrodesis.',
      algoritmo: [
        'Monoartritis subaguda o crónica; zona endémica',
        'Líquido y biopsia: BAAR, cultivo, amplificación',
        'Cuatro fármacos 2 meses, luego dos',
        'Mínimo 6 meses; cirugía solo en casos seleccionados'
      ]
    },
    {
      nombre: 'Artritis séptica en niños',
      color: '#3b6b5a',
      definicion: 'Artritis séptica de articulación nativa en la edad pediátrica, cuyo tratamiento se ha vuelto más conservador en la última década.',
      laboratorio: 'Cultivo del líquido sinovial obtenido por artrocentesis.',
      tx_farmacologico: 'Empírico de inmediato tras los cultivos, contra Staphylococcus aureus: cefalosporina de primera generación, penicilina antiestafilocócica o clindamicina. Cubrir además Kingella kingae en los menores de 5 años, enterobacterias en los neonatos, Haemophilus influenzae y neumococo en los no vacunados, y SARM donde su prevalencia comunitaria pase de 10 a 15%. En la no complicada: al menos 2 a 4 días intravenoso y 2 a 3 semanas en total.',
      tx_intervencionista: 'Tras la artrocentesis y la irrigación, enfoque quirúrgico más conservador. Considerar la cirugía si los síntomas duraban más de 5 días, si el germen es difícil de tratar (SARM) o si fracasa el tratamiento conservador (sin progreso tras 2 o 3 aspiraciones). La artrotomía puede considerarse en los más pequeños (la guía dice «neonatos (3 a 6 meses)»).',
      algoritmo: [
        'Artrocentesis y cultivo',
        'Empírico antiestafilocócico de inmediato',
        'Kingella en menores de 5 años',
        'Cirugía si más de 5 días, SARM o fracaso'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La osteoartritis se maneja en consulta, con reevaluaciones para valorar la respuesta, la adherencia y la dosis del ejercicio. La artritis séptica se ingresa: la vigilancia busca a tiempo los signos de fracaso, que obligan a repetir la cirugía.',
    parametros: [
      'Fiebre, dolor e inflamación local',
      'Función de la articulación',
      'PCR y leucocitos seriados',
      'Drenaje purulento o por el portal',
      'Resultado del cultivo y del antibiograma'
    ],
    criterios_uci_general: 'Sepsis o choque séptico con una artritis séptica: antibiótico de inmediato según el protocolo de sepsis, sin esperar a la artrocentesis, y cirugía rápida.',
    criterios_tips_general: 'Inmunodeprimido: los cortes de leucocitos del líquido sinovial pueden no valer. Paciente con antibiótico previo: PCR molecular del líquido. Cultivo negativo a los 7 días con sospecha alta: prolongar la incubación hasta 10 a 14 días. Anticoagulado con osteoartritis que necesita un AINE: inhibidor de la COX-2.',
    criterios_trasplante_general: 'Osteoartritis avanzada sin respuesta al tratamiento: reemplazo total de rodilla o cadera, con mortalidad a 90 días de menos de 1%.',
    prevencion: 'Asepsia estricta en toda artrocentesis e infiltración, sin puncionar a través de un absceso ni, si se puede, de una celulitis. En la osteoartritis de rodilla, el control del peso con ejercicio alivia el dolor y mejora la función.'
  }
};

export const compCites = {
  'Osteoartritis de rodilla': {
    definicion: [1, 2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2],
    laboratorio: [2, 4], complementarios: [2], dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [1, 2], pronostico: [2]
  },
  'Osteoartritis de cadera': {
    definicion: [1], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], complementarios: [2],
    dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1, 2]
  },
  'Osteoartritis poliarticular': {
    definicion: [1], tx_medico: [1], tx_farmacologico: [1]
  },
  'Osteoartritis con comorbilidades: elegir el fármaco': {
    definicion: [1], factores_riesgo: [2], tx_farmacologico: [1, 2], tx_medico: [1]
  },
  'Tratamientos que no se recomiendan en la osteoartritis': {
    definicion: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], pronostico: [1, 2]
  },
  'Reemplazo articular y cirugía en la osteoartritis': {
    definicion: [2], epidemiologia: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Artritis séptica de articulación nativa': {
    definicion: [4], fisiopatologia: [3], clinica: [3], criterios_dx: [3], laboratorio: [3, 4], complementarios: [3],
    dx_diferencial: [3], tx_farmacologico: [3], tx_intervencionista: [3], pronostico: [3]
  },
  'Artrocentesis y análisis del líquido sinovial': {
    definicion: [4], factores_riesgo: [3, 4], criterios_dx: [4], laboratorio: [3, 4], tx_intervencionista: [3, 4], pronostico: [4]
  },
  'Fracaso del tratamiento de la artritis séptica': {
    definicion: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], complementarios: [3], tx_intervencionista: [3]
  },
  'Artritis séptica tras reconstrucción del ligamento cruzado anterior': {
    definicion: [3], clinica: [3], criterios_dx: [3], complementarios: [3], tx_intervencionista: [3], tx_farmacologico: [3]
  },
  'Artritis tuberculosa': {
    definicion: [3], clinica: [3], laboratorio: [3], tx_farmacologico: [3], tx_intervencionista: [3]
  },
  'Artritis séptica en niños': {
    definicion: [3], laboratorio: [3], tx_farmacologico: [3], tx_intervencionista: [3]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan ante una rodilla o una cadera dolorosa';
export const estigmas = [
  { s: 'Agrandamiento óseo de la rodilla', p: 'Osteoartritis de rodilla', desc: 'Específico (95%) aunque poco sensible (55%).' },
  { s: 'Rigidez matutina de menos de 30 minutos', p: 'Osteoartritis', desc: 'En las artritis inflamatorias la rigidez puede pasar de una hora.' },
  { s: 'Derrame pequeño y frío, con o sin quiste poplíteo', p: 'Osteoartritis de rodilla', desc: 'El derrame caliente y fácil de palpar orienta a infección, cristales u otra artritis inflamatoria.' },
  { s: 'Rotación interna de la cadera de menos de 15 grados', p: 'Osteoartritis de cadera', desc: 'Sensibilidad 66%, especificidad 72%; la aducción limitada rinde algo más.' },
  { s: 'Dolor retrorrotuliano al subir y bajar escaleras', p: 'Osteoartritis patelofemoral', desc: 'O un síndrome de dolor patelofemoral por mala alineación de la rótula.' },
  { s: 'Dolor a la presión local, sin derrame', p: 'Bursitis anserina o trocantérea', desc: 'Son extraarticulares y no producen derrame.' },
  { s: 'Articulación roja, caliente y tumefacta, con o sin fiebre', p: 'Artritis séptica hasta demostrar lo contrario', desc: 'Aspirar antes del antibiótico, salvo sepsis.' },
  { s: 'Monoartritis de meses en alguien de zona endémica', p: 'Artritis tuberculosa', desc: 'Líquido y biopsia sinovial para micobacterias.' }
];

export const escalaRefs = {
  'Recomendaciones OARSI 2019 por articulación y comorbilidad (calculadora disponible)': [1],
  'Grados de Kellgren-Lawrence': [2],
  'Rendimiento de la exploración y la radiografía': [2],
  'Interpretación del líquido sinovial (calculadora disponible)': [3, 4],
  'Estadios de Gächter de la artritis séptica': [3]
};

export const escalaCalc = {
  'Recomendaciones OARSI 2019 por articulación y comorbilidad (calculadora disponible)': 'oarsiTratamiento',
  'Interpretación del líquido sinovial (calculadora disponible)': 'liquidoSinovial'
};

export const compGroups = [
  { title: 'Osteoartritis', items: ['Osteoartritis de rodilla', 'Osteoartritis de cadera', 'Osteoartritis poliarticular', 'Osteoartritis con comorbilidades: elegir el fármaco', 'Tratamientos que no se recomiendan en la osteoartritis', 'Reemplazo articular y cirugía en la osteoartritis'] },
  { title: 'Artritis séptica', items: ['Artritis séptica de articulación nativa', 'Artrocentesis y análisis del líquido sinovial', 'Fracaso del tratamiento de la artritis séptica'] },
  { title: 'Situaciones especiales', items: ['Artritis séptica tras reconstrucción del ligamento cruzado anterior', 'Artritis tuberculosa', 'Artritis séptica en niños'] }
];

export const complicacionesIntro = 'Las seis primeras fichas son la osteoartritis: rodilla, cadera y poliarticular, cómo elegir el fármaco según la comorbilidad, lo que no se recomienda y la cirugía. Las tres siguientes son la artritis séptica, la artrocentesis que la diagnostica y el fracaso del tratamiento. Las tres últimas, las situaciones que la guía SANJO trata aparte. La gota y la pseudogota, que también dan monoartritis aguda, tienen su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo no esperar',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cirugía en la osteoartritis',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La osteoartritis se diagnostica con la historia y la exploración; la radiografía gradúa el daño, y su normalidad no la descarta. La artritis séptica no se confirma ni se descarta con la clínica ni con la sangre: se aspira el líquido sinovial, y el germen en el Gram o en el cultivo es lo que la confirma.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'OSTEOARTRITIS Y ARTRITIS SÉPTICA', color: '#6b5a3e', target: 'definicion' },
  branches: [
    { title: 'Osteoartritis', sub: 'Diagnóstico clínico', color: '#6b5a3e', target: 'complicaciones', leaves: [
      { title: 'Núcleo', sub: 'Educación, ejercicio, peso', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Fármaco según comorbilidad', sub: 'AINE tópico en rodilla (1A)', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: 'Monoartritis aguda', sub: 'Aspirar antes del antibiótico', color: '#3d6470', target: 'diagnostico', leaves: [
      { title: 'Líquido sinovial', sub: 'Gram, cultivo, leucocitos, cristales', color: '#3d6470', target: 'diagnostico' },
      { title: 'Sepsis', sub: 'Antibiótico inmediato', color: '#8c3a34', target: 'seguimiento' }
    ] },
    { title: 'Artritis séptica', sub: 'Lavado, desbridamiento, antibiótico', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Estadios de Gächter', sub: 'Artroscopia o cirugía abierta', color: '#8c3a34', target: 'clasificacion' },
      { title: 'Fracaso', sub: 'Nueva revisión quirúrgica', color: '#8a6a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [3, 4], no_invasivos: [2], imagen: [2, 3] };
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [1, 2, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
