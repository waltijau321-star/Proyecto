// topics/gota-cristales/content.js - Gota y enfermedad por depósito de cristales.
// Segundo tema del bloque de Reumatología (módulo 109 de .claude/reumatologia-fuentes.md).
// Cubre el ítem del temario "Gota y enfermedad por depósito de cristales": la gota entera y la
// enfermedad por depósito de pirofosfato cálcico (CPPD) como segunda artropatía por cristales.
//
// FUENTES (índices de compCites, base 1):
//   [1] Guía ACR 2020 de manejo de la gota (FitzGerald, Arthritis Care Res 2020;72:744-60), en
//       Bibliografia/VIII. Reumatologia/Artropatias inflamatorias/. Es el manuscrito de autor de PMC.
//       Leída completa: texto y tablas 1 a 8 (las recomendaciones con su fuerza).
//   [2] Criterios de clasificación ACR/EULAR 2015 de gota (Neogi, Ann Rheum Dis 2015;74:1789-98).
//       NO está en el repo: PubMed Central PMC4602275, leído completo (tablas 1, 2 y 3).
//   [3] Criterios de clasificación ACR/EULAR 2023 de la CPPD (Abhishek, Ann Rheum Dis
//       2023;82:1248-57). NO está en el repo: PubMed Central PMC10529191, leído completo (tabla 2).
//   [4] EULAR 2011 de manejo de la CPPD, parte II (Zhang, Ann Rheum Dis 2011;70:571-5). NO es de
//       acceso abierto y NO está en el repo: SOLO SE LEYÓ EL RESUMEN de PubMed (PMID 21257614). Se
//       cita únicamente para lo que el resumen dice con todas sus letras, y nada más.
//
// PASAJES QUE SOSTIENEN LAS CITAS MÁS DELICADAS (frase de la fuente):
//   - Indicaciones de hipouricemiante, ACR tabla 1: "1 or more subcutaneous tophi", "radiographic
//     damage (any modality) attributable to gout", "frequent gout flares (>=2/year)" (fuertes);
//     ">1 flare but ... infrequent flares (<2/year)" (condicional a favor); primer brote,
//     condicional en contra salvo "CKD stage >=3, SU >9 mg/dl, or urolithiasis".
//   - Hiperuricemia asintomática: el texto dice "SU concentration of >=6.8 mg/dl with no prior gout
//     flares or subcutaneous tophi" y la tabla 1, ">6.8". DISCREPANCIA de la propia guía: el tema usa
//     el texto ("6,8 mg/dl o más"). "24 patients would need to be treated with ULT for 3 years to
//     prevent a single (incident) gout flare"; con más de 9 mg/dl "only 20% went on to develop gout
//     within 5 years".
//   - Alopurinol: "preferred first-line agent ... including for those with moderate-to-severe CKD";
//     "often required doses >300 mg/day ... up to the maximum FDA-approved dose of 800 mg/day";
//     inicio "<=100 mg/day and lower in patients with CKD"; "Even lower initial allopurinol doses
//     (e.g., <=50 mg/day) should be considered in patients with CKD".
//   - Profilaxis: "at least 3-6 months after ULT initiation was recommended because shorter durations
//     were associated with flares upon cessation of prophylaxis".
//   - Ajuste: "weeks to months, not years"; "The 2012 ACR Guidelines ... recommended titration every
//     2-5 weeks"; "SU concentrations should be checked after each dose titration".
//   - Colchicina en el brote: "1.2 mg immediately followed by 0.6 mg an hour later, with ongoing
//     antiinflammatory therapy until the flare resolves".
//   - Febuxostat: CARES, "higher risk of CVD-related death and all-cause mortality ... compared with
//     allopurinol", sin diferencia en el objetivo primario.
//   - Uricosúricos: "patients with known renal calculi or moderate-to-severe CKD (stage >=3) should
//     not be treated with uricosurics".
//   - Criterios 2015: "A threshold score of >=8 classifies an individual as having gout"; máximo 23;
//     "classification criteria are not intended for use in making a diagnosis in a clinical setting
//     ... joint or tophus aspiration remains an essential component of establishing a diagnosis".
//   - CPPD 2023: "a score >56 points"; "Imaging of at least one symptomatic joint by CR, US, CT, or
//     DECT is required"; "joint aspiration remains important for a clinical diagnosis of CPPD disease
//     in practice and to exclude mimicking conditions including gout and septic arthritis".
//   - EULAR 2011 (resumen): "cool packs, temporary rest and joint aspiration combined with steroid
//     injection are often sufficient"; "oral non-steroidal anti-inflammatory drugs with
//     gastroprotective treatment and/or low-dose colchicine 0.5-1.0 mg daily"; "low-dose
//     corticosteroid, methotrexate or hydroxychloroquine for chronic inflammatory arthritis with
//     CPPD"; "Asymptomatic CPPD requires no treatment".
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE LEÍDA:
//   - Dosis de colchicina, AINE o glucocorticoide ajustadas a la función renal: la ACR 2020 no las da.
//     Las interacciones de la colchicina salen de su etiqueta [5], apartado 4: "Patients with renal or
//     hepatic impairment should not be given colchicine tablets in conjunction with P-gp or strong
//     CYP3A4 inhibitors ... life-threatening and fatal colchicine toxicity has been reported with
//     colchicine taken in therapeutic doses". Su tabla 1 nombra ciclosporina y claritromicina.
//   - Cuadro clínico del síndrome de hipersensibilidad al alopurinol: la guía habla de su riesgo y
//     de cómo prevenirlo, no de cómo se presenta.
//   - Litiasis úrica como enfermedad propia y nefropatía por urato: la guía no las trata.
//   - El diagnóstico de la CPPD fuera de los criterios (EULAR 2011 parte I, no abierta).
//
// JERARQUÍA DE LAS FICHAS, según el esquema universal de enfermedad: la primera es la gota con los
// campos completos; dos formas clínicas; tres situaciones especiales; la CPPD como la otra
// artropatía por cristales; y las DOS últimas son complicaciones del tratamiento.

export const meta = {
  id: 'gota-cristales',
  titulo: 'Gota y enfermedad por depósito de cristales',
  subtitulo: 'Reumatología',
  accent: '#7d4e24'
};

export const definicionText = `<p style="margin:0 0 14px;">La gota es la artritis inflamatoria más frecuente: el <strong>urato monosódico monohidratado</strong> se deposita en el líquido sinovial y en otros tejidos. Afecta a 3,9% de los adultos de Estados Unidos. Es una enfermedad <strong>episódica</strong>, con brotes de dolor máximo en menos de 24 horas que se resuelven en 2 semanas, y con predilección por el pie, sobre todo la <strong>primera metatarsofalángica</strong>. Con los años pueden aparecer los tofos y el daño articular, que junto con los brotes frecuentes son las indicaciones fuertes de bajar el urato.</p>
<p style="margin:0 0 14px;">El diagnóstico de certeza es ver los cristales en el líquido sinovial o en un tofo con el microscopio de luz polarizada. Los criterios <strong>ACR/EULAR 2015</strong> clasifican sin cristales con 8 puntos o más, pero son para estudios: en la práctica, la aspiración sigue siendo esencial. El tratamiento tiene dos tiempos distintos: apagar el brote con <strong>colchicina, AINE o glucocorticoide</strong>, y bajar el urato a <strong>menos de 6 mg/dl</strong> con alopurinol, empezando con dosis bajas, subiendo según la uricemia y protegiendo los primeros meses con profilaxis antiinflamatoria.</p>
<p style="margin:0;">La otra artropatía por cristales es la <strong>enfermedad por depósito de pirofosfato cálcico</strong> (CPPD), de personas mayores, con predilección por la rodilla y la muñeca. El tema sigue la guía ACR 2020 de manejo de la gota, los criterios ACR/EULAR 2015 de gota, los criterios ACR/EULAR 2023 de la CPPD y, para el tratamiento de la CPPD, la EULAR 2011, de la que solo se leyó el resumen.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 4 y 7 (la más frecuente, 3,9%, indicaciones fuertes), y 2 (patrón del brote).
export const definicionCite = [1, 2];
export const bibliografia = [
  'FitzGerald JD, Dalbeth N, Mikuls T, Brignardello-Petersen R, Guyatt G, Abeles AM, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res (Hoboken). 2020;72(6):744-760. doi:10.1002/acr.24180.',
  'Neogi T, Jansen TL, Dalbeth N, Fransen J, Schumacher HR, Berendsen D, et al. 2015 Gout classification criteria: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Ann Rheum Dis. 2015;74(10):1789-1798. doi:10.1136/annrheumdis-2015-208237.',
  'Abhishek A, Tedeschi SK, Pascart T, Latourte A, Dalbeth N, Neogi T, et al. The 2023 ACR/EULAR classification criteria for calcium pyrophosphate deposition disease. Ann Rheum Dis. 2023;82(10):1248-1257. doi:10.1136/ard-2023-224575.',
  'Zhang W, Doherty M, Pascual E, Barskova V, Guerne PA, Jansen TL, et al. EULAR recommendations for calcium pyrophosphate deposition. Part II: management. Ann Rheum Dis. 2011;70(4):571-575. doi:10.1136/ard.2010.139360.',
  'Chartwell RX. Colchicine tablets, film coated: prescribing information. DailyMed, National Library of Medicine. Revised October 2023.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo sospecharla',
      tituloB: 'Qué buscar en cada visita',
      compensada: 'Episodios de dolor, hinchazón o sensibilidad de una articulación periférica o una bolsa, con un patrón estereotipado: dolor máximo en menos de 24 horas, resolución en 14 días o menos y vuelta completa a la normalidad entre episodios. Predilección por el pie: primera metatarsofalángica, tobillo o mediopié, como monoartritis u oligoartritis. Durante el episodio, eritema sobre la articulación, no tolerar el roce y gran dificultad para caminar. Los tofos, nódulos subcutáneos con aspecto de tiza bajo una piel transparente, en orejas, bursa olecraniana, pulpejos y tendones.',
      descompensada: 'En quien ya tiene gota y recibe hipouricemiante: la uricemia tras cada ajuste de dosis hasta llegar a menos de 6 mg/dl, los brotes desde la última visita, los tofos que no se reducen, la tolerancia y la adherencia. Y los fármacos que suben el urato: la hidroclorotiazida se cambia si es posible, y el losartán es el antihipertensivo preferible.'
    },
    laboratorio: [
      { prueba: 'Líquido sinovial o aspirado de tofo con microscopio de luz polarizada', utilidad: 'Cristales de urato monosódico en una articulación o bolsa sintomática o en un tofo: criterio suficiente, clasifica la gota sin puntuar nada más. La debe leer un observador entrenado. Un líquido sin cristales resta 2 puntos, porque baja la probabilidad, aunque no la descarta.' },
      { prueba: 'Uricemia (método de la uricasa)', utilidad: 'Para clasificar, el valor más alto registrado sin hipouricemiante, idealmente medido a más de 4 semanas del inicio de un episodio; con 10 mg/dl o más no hace falta repetirla. Menos de 4 mg/dl resta 4 puntos. En tratamiento, guía el ajuste hasta menos de 6 mg/dl.' },
      { prueba: 'HLA-B*5801', utilidad: 'Antes del alopurinol en personas de ascendencia del sudeste asiático (china han, coreana, tailandesa) y en afroamericanos: el alelo eleva mucho el riesgo de hipersensibilidad. No se pide de forma universal en el resto.' },
      { prueba: 'Líquido sinovial: cristales de pirofosfato cálcico', utilidad: 'En una articulación inflamada, cualquier cantidad de cristales de pirofosfato basta para clasificar la CPPD. Se buscan con microscopio de luz polarizada compensada; tienen birrefringencia débil o nula y la prueba tiene muchos falsos negativos.' }
    ],
    no_invasivos: [
      { metodo: 'Criterios ACR/EULAR 2015 de gota', interpretacion: 'Puntúan el patrón articular, las características y el curso de los episodios, los tofos, la uricemia, el líquido sinovial y la imagen. La uricemia es obligatoria para calcularlos.', cutoff: '8 puntos o más (máximo 23): se clasifica como gota' },
      { metodo: 'Criterios ACR/EULAR 2023 de la CPPD', interpretacion: 'Entrada, exclusión, dos criterios suficientes (odontoides coronada o cristales de pirofosfato) y, si no los hay, ocho dominios ponderados. Exigen imagen de al menos una articulación sintomática.', cutoff: 'Más de 56 puntos: se clasifica como CPPD' }
    ],
    imagen: [
      { modalidad: 'Ecografía', hallazgos: 'Signo del doble contorno: realce hiperecogénico irregular sobre la superficie del cartílago hialino que no cambia con el ángulo de insonación (el artefacto sí desaparece al inclinar la sonda). Suma 4 puntos en una articulación o bolsa sintomática.' },
      { modalidad: 'TC de doble energía', hallazgos: 'Urato codificado en color en sitios articulares o periarticulares, adquirido a 80 y 140 kV con software específico. No cuentan los artefactos de lecho ungueal, piel, movimiento, endurecimiento del haz, vasos ni los depósitos submilimétricos.' },
      { modalidad: 'Radiografía de manos y pies', hallazgos: 'Erosión gotosa: rotura cortical con margen esclerótico y borde sobresaliente. Se excluyen las interfalángicas distales y la imagen en «ala de gaviota», propias de la artrosis. Suma 4 puntos y es indicación fuerte de hipouricemiante.' },
      { modalidad: 'Radiografía, ecografía, TC o TC de doble energía en la CPPD', hallazgos: 'Calcificación lineal o puntiforme del fibrocartílago o del cartílago hialino (no de la sinovial, la cápsula ni los tendones). La ecografía y la TC son más sensibles que la radiografía. En el cuello, la TC muestra la calcificación del ligamento transverso del atlas de la odontoides coronada.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas del tema contestan preguntas en orden. <strong>¿Es gota?</strong>: los cristales, y si no los hay, los criterios ACR/EULAR 2015. <strong>¿Es CPPD?</strong>: los criterios ACR/EULAR 2023. <strong>¿Cómo trato el brote?</strong>: colchicina, AINE o glucocorticoide. <strong>¿Necesita hipouricemiante?</strong>: las indicaciones de la ACR 2020. <strong>¿Con qué y cómo empiezo?</strong>: alopurinol a dosis baja, profilaxis y objetivo de menos de 6 mg/dl. <strong>¿Y si no llega al objetivo?</strong>: cambiar de inhibidor de la xantina oxidasa y, en la enfermedad grave, pegloticasa.',
    escalas: [
      { nombre: 'Criterios de clasificación ACR/EULAR 2015 de gota (calculadora disponible)', componentes: 'Tabla 2 de Neogi 2015. Entrada: al menos un episodio de hinchazón, dolor o sensibilidad de una articulación periférica o una bolsa. Suficiente: cristales de urato en una articulación o bolsa sintomática o en un tofo.', formula: 'Patrón: tobillo o mediopié sin la primera metatarsofalángica 1, primera metatarsofalángica 2 (como mono u oligoartritis). Características (eritema, no tolera el roce, gran dificultad para caminar): una 1, dos 2, tres 3. Curso (episodio típico: 2 de dolor máximo en menos de 24 h, resolución en 14 días o menos y resolución completa entre episodios): un episodio típico 1, recurrentes 2. Tofo 4. Uricemia: menos de 4 mg/dl −4; 4 a menos de 6, 0; 6 a menos de 8, 2; 8 a menos de 10, 3; 10 o más, 4. Líquido sinovial sin cristales −2. Doble contorno o TC de doble energía 4. Erosión radiográfica 4.', interpretacion: 'Se clasifica como gota con 8 puntos o más; el máximo es 23. Cada dominio puntúa su categoría más alta en toda la historia del paciente, y la imagen no hecha cuenta 0. Sensibilidad de 0,92 y especificidad de 0,89; solo con datos clínicos, 0,85 y 0,78. No sirven para diagnosticar: en la práctica la aspiración sigue siendo esencial.' },
      { nombre: 'Criterios de clasificación ACR/EULAR 2023 de la CPPD (calculadora disponible)', componentes: 'Tabla 2 de Abhishek 2023. Entrada: algún episodio de dolor, hinchazón o sensibilidad articular. Exclusión: todos los síntomas se explican mejor por otra enfermedad. Suficientes: odontoides coronada, o cristales de pirofosfato en el líquido de una articulación sintomática.', formula: 'A, inicio a los 60 años o menos 0, después 4. B, artritis inflamatoria: persistente 9, un episodio agudo típico 12, más de uno 16. C, sitio de los episodios típicos: primera metatarsofalángica −6, otra articulación 5, muñeca 8, rodilla 9. D, enfermedad metabólica asociada 6. E, líquido sinovial sin cristales de pirofosfato: una vez −1, dos o más −7. F, artrosis de mano o muñeca: radiocarpianas bilaterales 2; 2 o más de escafotrapeciotrapezoidea sin primera carpometacarpiana, segunda o tercera metacarpofalángica, 7. G, imagen de CPPD en una articulación sintomática: ausente en ecografía, TC o TC de doble energía −4, ausente solo en radiografía 0, presente 16. H, articulaciones con CPPD en imagen: 1, 16; 2 a 3, 23; 4 o más, 25.', interpretacion: 'Más de 56 puntos clasifican la CPPD. Hace falta imagen de al menos una articulación sintomática. En cada dominio puntúa solo el nivel más alto que haya ocurrido. Sensibilidad de 99,2% y especificidad de 92,5% en la validación.' },
      { nombre: 'Cuándo empezar el hipouricemiante (calculadora disponible)', componentes: 'Tabla 1 de la ACR 2020.', formula: 'Tofos subcutáneos, daño radiográfico atribuible a la gota, brotes por año, brotes previos, enfermedad renal crónica estadio 3 o más, uricemia de más de 9 mg/dl y urolitiasis.', interpretacion: 'Fuerte a favor: 1 tofo o más, daño radiográfico o 2 brotes o más al año. Condicional a favor: más de un brote previo pero menos de 2 al año. Primer brote: condicional en contra, salvo enfermedad renal crónica estadio 3 o más, uricemia de más de 9 mg/dl o urolitiasis. Hiperuricemia asintomática: condicional en contra.' },
      { nombre: 'Elección e inicio del hipouricemiante', componentes: 'Tablas 2, 3 y 4 de la ACR 2020.', formula: 'Alopurinol de primera línea para todos, también con enfermedad renal crónica estadio 3 o más (fuerte), a 100 mg/día o menos (y menos en la enfermedad renal: considerar 50 mg/día o menos); febuxostat a 40 mg/día o menos; probenecid a 500 mg una o dos veces al día (condicional). Profilaxis con colchicina, AINE o prednisona (fuerte) durante 3 a 6 meses (fuerte).', interpretacion: 'Objetivo de uricemia de menos de 6 mg/dl, ajustando la dosis según uricemias seriadas (fuerte), en semanas o meses y no en años, con una uricemia tras cada ajuste. El alopurinol a menudo necesita más de 300 mg/día, hasta 800. Se mantiene de forma indefinida (condicional). La pegloticasa no es de primera línea (fuerte en contra).' },
      { nombre: 'Cuándo cambiar de estrategia', componentes: 'Tabla 5 de la ACR 2020.', formula: 'Primer inhibidor de la xantina oxidasa a la dosis máxima tolerada o aprobada, uricemia de más de 6 mg/dl y brotes frecuentes o tofos que no se resuelven.', interpretacion: 'Cambiar a otro inhibidor de la xantina oxidasa mejor que añadir un uricosúrico (condicional). Si fracasan los inhibidores, los uricosúricos y lo demás: pegloticasa con brotes frecuentes (2 o más al año) o tofos que no se resuelven (fuerte a favor), y no con brotes infrecuentes y sin tofos (fuerte en contra).' },
      { nombre: 'Tratamiento del brote', componentes: 'Tabla 6 de la ACR 2020.', formula: 'Colchicina oral, AINE o glucocorticoide (oral, intraarticular o intramuscular), elegidos según el paciente (fuerte). Colchicina a dosis baja: 1,2 mg y 0,6 mg una hora después (fuerte).', interpretacion: 'Sin vía oral: glucocorticoide intramuscular, intravenoso o intraarticular (fuerte). Si los anteriores no sirven, no se toleran o están contraindicados: inhibidor de la IL-1 (condicional). Hielo local como adyuvante (condicional).' },
      { nombre: 'Estilo de vida y fármacos concomitantes', componentes: 'Tablas 7 y 8 de la ACR 2020. Todas condicionales.', formula: 'Limitar el alcohol, las purinas y el jarabe de maíz alto en fructosa; bajar de peso con sobrepeso u obesidad; no añadir vitamina C. Cambiar la hidroclorotiazida y preferir el losartán cuando sea posible; no suspender la aspirina a dosis baja; no añadir ni cambiar a fenofibrato.', interpretacion: 'La dieta cambia poco la uricemia (una cerveza, 0,16 mg/dl), pero desencadena brotes: más de 1 o 2 bebidas en 24 horas, 40% más riesgo de brote. Se habla sin culpar al paciente: la gota tiene un fuerte componente genético.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Gota',
      color: '#7d4e24',
      definicion: 'Artritis por depósito de urato monosódico monohidratado en el líquido sinovial y en otros tejidos; es la artritis inflamatoria más frecuente (ACR/EULAR 2015). Se manifiesta por brotes, tofos y daño articular, que son las indicaciones del tratamiento hipouricemiante (ACR 2020).',
      fisiopatologia: 'El urato monosódico se deposita en el líquido sinovial y otros tejidos (ACR/EULAR 2015). La hiperuricemia y la gravedad de la gota tienen un fuerte componente genético; la dieta cambia poco la uricemia pero puede desencadenar los brotes. Bajar la uricemia acelera la resolución de los tofos y se asocia a menos brotes (ACR 2020).',
      epidemiologia: 'Prevalencia de 3,9% en Estados Unidos (unos 9,2 millones de adultos), 0,9% en Francia, 1,4 a 2,5% en el Reino Unido, 1,4% en Alemania y de 3,2% (ascendencia europea) a 6,1% (maorí) en Nueva Zelanda. La mayoría se atiende en atención primaria o urgencias, donde rara vez se aspira la articulación (ACR/EULAR 2015).',
      factores_riesgo: [
        'Uricemia de más de 9 mg/dl: más progresión de la gota',
        'Enfermedad renal crónica estadio 3 o más: más progresión y más tofos',
        'Alcohol: más de 1 o 2 bebidas en 24 horas, 40% más riesgo de brote',
        'Ingesta de purinas y de jarabe de maíz alto en fructosa',
        'Obesidad: más gota incidente; ganar más de 5% de IMC, más brotes',
        'Hidroclorotiazida, que sube la uricemia',
        'Componente genético de la hiperuricemia'
      ],
      clinica: 'Enfermedad episódica de rasgos estereotipados con predilección por las articulaciones de las piernas, sobre todo la primera metatarsofalángica. El episodio típico alcanza el dolor máximo en menos de 24 horas, se resuelve en 14 días o menos y deja la articulación como estaba. Durante el brote: eritema sobre la articulación, no tolerar el roce ni la presión y gran dificultad para caminar. El tofo es un nódulo subcutáneo que drena o tiene aspecto de tiza bajo una piel transparente, a menudo con vasos visibles, en articulaciones, orejas, bursa olecraniana, pulpejos y tendones como el de Aquiles (ACR/EULAR 2015).',
      criterios_dx: 'Los cristales de urato en el líquido sinovial de una articulación o bolsa sintomática, o en un tofo, son el estándar de oro y bastan para clasificar. Sin cristales, los criterios ACR/EULAR 2015 clasifican la gota con 8 puntos o más de 23 (sensibilidad 0,92, especificidad 0,89; solo con datos clínicos, 0,85 y 0,78). Son criterios de clasificación, no de diagnóstico: en la práctica, aspirar la articulación o el tofo sigue siendo esencial (ACR/EULAR 2015).',
      laboratorio: 'Líquido sinovial o aspirado de tofo con microscopio de luz polarizada, leído por un observador entrenado; sin cristales resta 2 puntos. Uricemia por el método de la uricasa: el valor más alto sin hipouricemiante, idealmente a más de 4 semanas del inicio de un episodio; menos de 4 mg/dl resta 4 puntos y 10 o más suma 4 (ACR/EULAR 2015). En tratamiento, uricemias seriadas hasta menos de 6 mg/dl, y HLA-B*5801 antes del alopurinol en ascendencia del sudeste asiático o afroamericana (ACR 2020).',
      imagen: 'Ecografía con signo del doble contorno o TC de doble energía con urato en una articulación o bolsa sintomática, y erosión gotosa en la radiografía de manos o pies (rotura cortical con margen esclerótico y borde sobresaliente, fuera de las interfalángicas distales). La RM y la TC convencional no tenían datos suficientes para entrar en los criterios (ACR/EULAR 2015).',
      complementarios: 'HLA-B*5801 antes del alopurinol en personas de ascendencia china han, coreana o tailandesa y en afroamericanos (condicional), y no en el resto. Antes de un uricosúrico no se mide el ácido úrico en orina (condicional en contra) (ACR 2020).',
      dx_diferencial: 'La afectación de la primera metatarsofalángica dentro de una poliartritis es poco específica, porque se ve en la artritis reumatoide; las erosiones de las interfalángicas distales y en «ala de gaviota» son de la artrosis (ACR/EULAR 2015). La gota es el cuadro que más imita a la CPPD, y la aspiración también sirve para descartar la artritis séptica (ACR/EULAR 2023 de CPPD).',
      tx_medico: 'Educación, decisiones compartidas y un protocolo de tratamiento por objetivo, que puede llevar personal no médico, enfermería o farmacia (condicional). Limitar el alcohol, las purinas y el jarabe de maíz alto en fructosa, y bajar de peso con sobrepeso u obesidad (condicionales); no añadir vitamina C. Hablar de la dieta sin culpar al paciente (ACR 2020).',
      tx_farmacologico: 'Brote: colchicina a dosis baja, AINE o glucocorticoide oral, intraarticular o intramuscular (fuerte). Hipouricemiante con 1 tofo o más, daño radiográfico o 2 brotes o más al año (fuerte). Alopurinol de primera línea, también con enfermedad renal crónica, empezando a 100 mg/día o menos (fuerte), con profilaxis antiinflamatoria de 3 a 6 meses (fuerte) y ajuste hasta uricemia de menos de 6 mg/dl (fuerte); a menudo necesita más de 300 mg/día, hasta 800. Puede empezarse durante el brote (condicional) y se mantiene de forma indefinida (condicional) (ACR 2020).',
      tx_intervencionista: 'Glucocorticoide intraarticular en el brote, de primera línea junto con las opciones orales, y de elección con el intramuscular o el intravenoso cuando el paciente no puede tomar nada por boca (ACR 2020).',
      criterios_tips: 'Febuxostat con enfermedad cardiovascular o un evento nuevo: cambiar a otro hipouricemiante si es posible (condicional); en CARES tuvo más muerte cardiovascular y total que el alopurinol. Hidroclorotiazida: cambiarla por otro antihipertensivo si se puede, y preferir el losartán. Aspirina a dosis baja con indicación: no suspenderla. No añadir ni cambiar a fenofibrato (todas condicionales) (ACR 2020).',
      criterios_trasplante: 'Primer inhibidor de la xantina oxidasa a dosis máxima, sin llegar al objetivo y con brotes frecuentes o tofos: cambiar a otro inhibidor antes que añadir un uricosúrico. Tras fracasar todo, pegloticasa solo si hay 2 brotes o más al año o tofos que no se resuelven (ACR 2020).',
      seguimiento_ambulatorio: 'Uricemia tras cada ajuste de dosis; el ajuste se hace en semanas o meses, no en años (la guía de 2012 lo hacía cada 2 a 5 semanas). Profilaxis de 3 a 6 meses, prolongada si siguen los brotes. En remisión clínica (sin brotes en 1 año o más y sin tofos), mantener el hipouricemiante: al suspenderlo, solo 13% de quienes seguían con menos de 7 mg/dl pasaron 5 años sin brotes (ACR 2020).',
      pronostico: 'Con hipouricemiante y objetivo de uricemia hay menos brotes, se reducen los tofos y mejora la calidad de vida. Una uricemia de más de 9 mg/dl y la enfermedad renal crónica se asocian a más progresión, y retirar el tratamiento devuelve los brotes, más cuanto más sube el urato (ACR 2020).',
      algoritmo: [
        'Mono u oligoartritis del pie con dolor máximo en menos de 24 horas',
        'Aspirar: cristales de urato en el líquido sinovial o en el tofo',
        'Sin cristales: criterios ACR/EULAR 2015, 8 puntos o más',
        'Brote: colchicina a dosis baja, AINE o glucocorticoide',
        '¿Indicación de hipouricemiante? Tofos, daño radiográfico o 2 brotes al año',
        'Alopurinol de 100 mg/día o menos, con profilaxis de 3 a 6 meses',
        'Ajustar hasta uricemia de menos de 6 mg/dl y mantener de forma indefinida'
      ]
    },
    {
      nombre: 'Crisis aguda de gota',
      color: '#9a5b2a',
      definicion: 'Episodio sintomático de hinchazón, dolor o sensibilidad de una articulación periférica o una bolsa. Es típico cuando cumple 2 de estos 3 rasgos, con o sin tratamiento: dolor máximo en menos de 24 horas, resolución en 14 días o menos y resolución completa entre episodios (ACR/EULAR 2015).',
      fisiopatologia: 'Son desencadenantes el alcohol (más de 1 o 2 bebidas en las 24 horas previas, 40% más riesgo, con relación dosis respuesta) y la ingesta de purinas, también con relación dosis respuesta. El inicio del hipouricemiante desencadena brotes, y una dosis inicial baja reduce ese riesgo (ACR 2020). En el líquido sinovial hay cristales de urato monosódico (ACR/EULAR 2015).',
      epidemiologia: 'Es la forma en que se presenta la gota: los criterios de clasificación solo se aplican a quien ha tenido al menos un episodio sintomático (ACR/EULAR 2015).',
      factores_riesgo: [
        'Alcohol en las 24 horas previas',
        'Ingesta alta de purinas',
        'Inicio del hipouricemiante sin profilaxis o a dosis alta',
        'Suspensión de la profilaxis antes de 3 meses',
        'Aumento de peso: más de 5% de IMC, 60% más probabilidad de brote'
      ],
      clinica: 'Monoartritis u oligoartritis de la primera metatarsofalángica, o del tobillo o el mediopié. Eritema sobre la articulación, no tolera el roce ni la presión, y gran dificultad para caminar o usar la articulación. Dolor máximo en menos de 24 horas y resolución en 14 días o menos (ACR/EULAR 2015).',
      criterios_dx: 'Los cristales de urato en el líquido de la articulación sintomática confirman la gota y son suficientes para clasificarla. Sin ellos, puntúan el patrón, las tres características del episodio y su curso en los criterios ACR/EULAR 2015 (8 puntos o más). Aspirar sigue siendo esencial para el diagnóstico (ACR/EULAR 2015).',
      laboratorio: 'Líquido sinovial con microscopio de luz polarizada. La uricemia para clasificar se mide idealmente a más de 4 semanas del inicio del episodio y sin hipouricemiante; si se midió en el brote, se repite en esas condiciones cuando sea posible, salvo que sea de 10 mg/dl o más (ACR/EULAR 2015).',
      imagen: 'Ecografía de la articulación sintomática: el doble contorno indica depósito de urato (ACR/EULAR 2015).',
      dx_diferencial: 'Artritis séptica y artritis aguda por pirofosfato cálcico, que prefiere la rodilla y la muñeca: la aspiración es la que las separa (ACR/EULAR 2023 de CPPD). La afectación del pie dentro de una poliartritis orienta más a artritis reumatoide (ACR/EULAR 2015).',
      tx_medico: 'Tratar pronto: la colchicina, los AINE y los glucocorticoides funcionan mejor cuanto antes se den. Estrategia de «medicación en el bolsillo» para quien reconoce el inicio del brote. Hielo local como adyuvante (condicional) (ACR 2020).',
      tx_farmacologico: 'Colchicina oral, AINE o glucocorticoide oral, intraarticular o intramuscular como primera línea, elegidos según el paciente, sin preferencia entre ellos (fuerte). Colchicina a dosis baja, igual de eficaz y con menos efectos adversos: 1,2 mg y 0,6 mg una hora después, siguiendo con antiinflamatorio hasta que el brote ceda (fuerte). Sin vía oral: glucocorticoide intramuscular, intravenoso o intraarticular (fuerte). Inhibidor de la IL-1 si lo anterior no sirve, no se tolera o está contraindicado (condicional) (ACR 2020). <strong>Antes de dar colchicina, revisar los demás fármacos:</strong> con claritromicina o ciclosporina y daño renal o hepático está contraindicada, porque puede ser mortal (etiqueta de Estados Unidos, 2023).',
      tx_intervencionista: 'Glucocorticoide intraarticular, de primera línea y útil cuando no hay vía oral (ACR 2020).',
      criterios_tips: 'Si el hipouricemiante está indicado, puede empezarse durante el brote en lugar de esperar a que ceda (condicional): no alarga ni agrava el brote de forma significativa (ACR 2020).',
      pronostico: 'La duración y la dosis del tratamiento se guían por la gravedad del brote. Con 2 brotes o más al año está indicado el hipouricemiante (ACR 2020).',
      algoritmo: [
        'Mono u oligoartritis aguda del pie, con eritema y dolor al roce',
        'Aspirar si se puede: cristales de urato; descartar infección',
        'Colchicina 1,2 mg y 0,6 mg a la hora, o AINE, o glucocorticoide',
        'Sin vía oral: glucocorticoide intramuscular, intravenoso o intraarticular',
        'Hielo local; valorar si está indicado el hipouricemiante'
      ]
    },
    {
      nombre: 'Gota tofácea y artropatía gotosa',
      color: '#6b3f1c',
      definicion: 'Gota con tofos subcutáneos o con daño articular por imagen. El tofo es un nódulo subcutáneo que drena o tiene aspecto de tiza bajo una piel transparente; la erosión gotosa es una rotura cortical con margen esclerótico y borde sobresaliente (ACR/EULAR 2015).',
      fisiopatologia: 'Depósito acumulado de urato monosódico en los tejidos. La uricemia más baja acelera la resolución de los tofos (ACR 2020); el daño articular refleja un proceso biológico activo (ACR 2020).',
      epidemiologia: 'La enfermedad renal crónica estadio 3 o más y la uricemia de más de 9 mg/dl se asocian a más progresión y más tofos clínicos (ACR 2020).',
      factores_riesgo: [
        'Enfermedad renal crónica estadio 3 o más',
        'Uricemia de más de 9 mg/dl',
        'Gota sin hipouricemiante o sin llegar al objetivo'
      ],
      clinica: 'Nódulos en articulaciones, orejas, bursa olecraniana, pulpejos de los dedos y tendones como el de Aquiles, a menudo con vasos visibles sobre ellos; pueden drenar un material como tiza (ACR/EULAR 2015).',
      criterios_dx: 'El tofo clínico suma 4 puntos y la erosión radiográfica otros 4 en los criterios ACR/EULAR 2015; los cristales de urato en el aspirado del tofo bastan para clasificar la gota (ACR/EULAR 2015).',
      laboratorio: 'Aspirado del tofo con microscopio de luz polarizada: cristales de urato. Uricemia (ACR/EULAR 2015).',
      imagen: 'Radiografía de manos o pies con erosión gotosa, excluidas las interfalángicas distales; TC de doble energía, que muestra el urato también en tendones como el de Aquiles; ecografía con doble contorno (ACR/EULAR 2015).',
      dx_diferencial: 'Otros nódulos subcutáneos: la definición precisa del tofo (aspecto y localización) se hizo para separarlos (ACR/EULAR 2015). Las erosiones de las interfalángicas distales y en «ala de gaviota» son de la artrosis (ACR/EULAR 2015).',
      tx_farmacologico: 'Hipouricemiante con 1 tofo o más (fuerte) o con daño radiográfico atribuible a la gota (fuerte). Objetivo de menos de 6 mg/dl: una uricemia más baja resuelve antes los tofos, pero la guía no fija un objetivo distinto por falta de ensayos. Tofos que no se resuelven pese a inhibidores de la xantina oxidasa y uricosúricos: pegloticasa (fuerte) (ACR 2020).',
      seguimiento_ambulatorio: 'Uricemias seriadas y tamaño de los tofos; los pacientes notan que sus tofos cambian con la uricemia, lo que refuerza la adherencia (ACR 2020).',
      pronostico: 'En los ensayos, el hipouricemiante redujo los tofos, y con pegloticasa en la gota tofácea grave mejoraron los tofos y la calidad de vida (ACR 2020).',
      algoritmo: [
        'Nódulo con aspecto de tiza en oreja, codo, pulpejo o tendón',
        'Aspirar: cristales de urato; radiografía de manos y pies',
        'Hipouricemiante (fuerte), alopurinol a dosis baja con profilaxis',
        'Uricemia de menos de 6 mg/dl; tofos que no ceden, valorar pegloticasa'
      ]
    },
    {
      nombre: 'Hiperuricemia asintomática',
      color: '#8a6a2e',
      definicion: 'Uricemia de 6,8 mg/dl o más sin brotes ni tofos previos. Quien tiene depósitos de urato en la ecografía o la TC de doble energía sigue siendo asintomático si nunca ha tenido un brote ni un tofo (ACR 2020). No es gota: los criterios de clasificación solo se aplican a quien ha tenido síntomas (ACR/EULAR 2015).',
      epidemiologia: 'Con uricemia de más de 9 mg/dl, solo 20% desarrolla gota en 5 años. En los ensayos, la gota incidente en 3 años fue de menos de 1% con hipouricemiante y de 5% con placebo: hay que tratar 24 personas 3 años para evitar un brote (ACR 2020).',
      criterios_dx: 'Uricemia elevada sin ningún episodio de dolor, hinchazón o sensibilidad articular y sin tofos. Los criterios ACR/EULAR 2015 exigen como entrada un episodio sintomático, así que no se aplican (ACR/EULAR 2015).',
      laboratorio: 'Uricemia; un valor de 6,8 mg/dl o más define la hiperuricemia (ACR 2020).',
      tx_farmacologico: 'No iniciar alopurinol, febuxostat ni probenecid (condicional en contra), tampoco con enfermedad renal crónica, enfermedad cardiovascular, urolitiasis o hipertensión, ni con depósitos de urato en la imagen: el beneficio no compensa costos y riesgos en tantas personas que no llegarán a tener gota (ACR 2020).',
      pronostico: 'La mayoría no progresa a gota, ni siquiera con uricemias de más de 9 mg/dl (ACR 2020).'
    },
    {
      nombre: 'Gota con enfermedad renal crónica',
      color: '#5c4a6b',
      definicion: 'Gota en un paciente con enfermedad renal crónica moderada a grave, estadio 3 o más (ACR 2020).',
      fisiopatologia: 'La función renal peor solo reduce de forma modesta el descenso del urato con alopurinol; un tamaño corporal mayor y los diuréticos piden dosis más altas (ACR 2020).',
      epidemiologia: 'Con enfermedad renal crónica estadio 3 o más es más probable la progresión de la gota y la aparición de tofos, y las opciones para tratar el brote son más limitadas (ACR 2020).',
      factores_riesgo: [
        'Dosis inicial alta de alopurinol: riesgo de hipersensibilidad',
        'Diuréticos: más dosis de alopurinol para llegar al objetivo'
      ],
      criterios_dx: 'Los mismos que en cualquier gota: cristales o criterios ACR/EULAR 2015 (ACR/EULAR 2015).',
      laboratorio: 'Uricemia seriada tras cada ajuste para llegar a menos de 6 mg/dl (ACR 2020).',
      tx_farmacologico: 'Hipouricemiante ya desde el primer brote (condicional). Alopurinol de primera línea también aquí (fuerte), con un inicio más bajo, de 50 mg/día o menos; puede necesitar más de 300 mg/día y el aumento progresivo es seguro. Alopurinol o febuxostat antes que probenecid (fuerte): los uricosúricos no se usan en la enfermedad renal crónica estadio 3 o más (ACR 2020). La colchicina está contraindicada si además toma claritromicina o ciclosporina (etiqueta de Estados Unidos, 2023).',
      criterios_tips: 'El beneficio posible de bajar el urato sobre la progresión renal es otro motivo para tratar tras el primer brote, aunque la guía no aborda el efecto de la gota sobre la enfermedad renal (ACR 2020).',
      seguimiento_ambulatorio: 'Ajuste del alopurinol por uricemia: aun con enfermedad renal puede necesitar más de 300 mg/día para llegar a menos de 6 mg/dl (ACR 2020).',
      pronostico: 'Mayor probabilidad de progresión y de tofos que sin enfermedad renal (ACR 2020).'
    },
    {
      nombre: 'Gota que no llega al objetivo',
      color: '#8c3a34',
      definicion: 'Paciente con su primer inhibidor de la xantina oxidasa a la dosis máxima tolerada o aprobada que sigue con uricemia de más de 6 mg/dl y con brotes frecuentes o tofos que no se resuelven (ACR 2020).',
      fisiopatologia: 'Un tamaño corporal mayor y el uso de diuréticos piden dosis más altas de alopurinol para bajar el urato. El tratamiento con dosis fija, más frecuente en la atención habitual, consigue menos adherencia y uricemias más altas que el tratamiento por objetivo (ACR 2020).',
      epidemiologia: 'En el ensayo británico, el tratamiento por objetivo dirigido por enfermería logró más adherencia, uricemias más bajas, menos tofos y menos brotes frecuentes a los 24 meses que la atención habitual (ACR 2020).',
      criterios_dx: 'Dosis máxima tolerada o aprobada del primer inhibidor de la xantina oxidasa, uricemia persistente de más de 6 mg/dl, y brotes frecuentes o tofos que no se resuelven (ACR 2020).',
      laboratorio: 'Uricemias seriadas. No se mide el ácido úrico en orina antes ni durante un uricosúrico (condicional en contra) (ACR 2020).',
      tx_medico: 'Revisar la adherencia y el protocolo de ajuste: el tratamiento por objetivo con educación y decisiones compartidas, llevado por enfermería o farmacia, mejora la adherencia (ACR 2020).',
      tx_farmacologico: 'Cambiar a otro inhibidor de la xantina oxidasa antes que añadir un uricosúrico (condicional). Añadir un uricosúrico a un inhibidor con respuesta parcial puede mejorar el control. Probenecid a 500 mg una o dos veces al día con ajuste; con uricosúricos se aconseja hidratación, sin alcalinizar la orina, y no se usan con litiasis renal ni enfermedad renal crónica estadio 3 o más. Si todo fracasa: pegloticasa con 2 brotes o más al año o tofos que no se resuelven (fuerte a favor), y no con brotes infrecuentes y sin tofos (fuerte en contra) (ACR 2020).',
      tx_intervencionista: 'La pegloticasa se da en infusiones dos veces al mes, es cara y puede causar reacciones alérgicas graves (ACR 2020).',
      criterios_tips: 'Entre los extremos (enfermedad grave o leve), la decisión de escalar se deja al juicio clínico y a las preferencias del paciente: el tratamiento por objetivo no se persigue «a cualquier costo» (ACR 2020).',
      pronostico: 'En los ensayos con pegloticasa mejoraron la uricemia, los brotes, los tofos y la calidad de vida en la gota grave (ACR 2020).',
      algoritmo: [
        'Uricemia de más de 6 mg/dl con dosis máxima del primer inhibidor',
        'Revisar adherencia y protocolo de ajuste',
        'Cambiar a otro inhibidor de la xantina oxidasa',
        'Uricosúrico añadido si no hay litiasis ni enfermedad renal estadio 3 o más',
        'Fracaso de todo con brotes frecuentes o tofos: pegloticasa'
      ]
    },
    {
      nombre: 'Enfermedad por depósito de pirofosfato cálcico',
      color: '#3d5a73',
      definicion: 'Artritis sintomática frecuente por depósito de cristales de pirofosfato cálcico. Se presenta como artritis aguda por cristales de pirofosfato, artritis inflamatoria crónica, artrosis con depósito de pirofosfato o síndrome de la odontoides coronada: dolor cervical alto agudo o subagudo, intenso, con reactantes elevados, rotación limitada y a menudo fiebre, con calcificación del ligamento transverso del atlas en la TC (ACR/EULAR 2023).',
      fisiopatologia: 'Depósito de cristales de pirofosfato cálcico en el fibrocartílago y el cartílago hialino. Se asocian enfermedades metabólicas que lo predisponen: hemocromatosis hereditaria, hiperparatiroidismo primario, hipomagnesemia, síndrome de Gitelman e hipofosfatasia, además del antecedente familiar (ACR/EULAR 2023).',
      epidemiologia: 'La condrocalcinosis radiográfica va de 4% a 10% o más de los adultos mayores; la prevalencia de la enfermedad sintomática no está bien definida. En las cohortes de los criterios, los síntomas empezaron a los 60 años o después en 76 a 80% de los casos (ACR/EULAR 2023).',
      factores_riesgo: [
        'Edad: inicio después de los 60 años',
        'Hemocromatosis hereditaria',
        'Hiperparatiroidismo primario',
        'Hipomagnesemia y síndrome de Gitelman',
        'Hipofosfatasia',
        'Antecedente familiar de CPPD'
      ],
      clinica: 'Artritis inflamatoria de personas mayores, típicamente aguda (inicio o empeoramiento agudo del dolor con hinchazón o calor, que cede con o sin tratamiento) y a veces persistente, con predilección por la rodilla y la muñeca; un episodio en la primera metatarsofalángica orienta en contra. Artrosis de la mano en sitios atípicos: escafotrapeciotrapezoidea sin primera carpometacarpiana, radiocarpiana, segunda y tercera metacarpofalángicas. En el cuello, la odontoides coronada (ACR/EULAR 2023).',
      criterios_dx: 'Criterios ACR/EULAR 2023: entrada (algún episodio de dolor, hinchazón o sensibilidad articular), exclusión (todo se explica mejor por otra enfermedad) y dos criterios suficientes, la odontoides coronada (clínica más TC) o los cristales de pirofosfato en el líquido de una articulación sintomática. Si no hay ninguno, más de 56 puntos en ocho dominios, con imagen obligatoria de al menos una articulación sintomática. Sensibilidad de 99,2% y especificidad de 92,5% en la validación (ACR/EULAR 2023).',
      laboratorio: 'Líquido sinovial con microscopio de luz polarizada compensada, leído por alguien entrenado: los cristales de pirofosfato son pequeños, de birrefringencia débil o nula, y la prueba tiene muchos falsos negativos y variabilidad entre observadores. Un líquido sin cristales resta 1 punto, y dos o más, 7. En la odontoides coronada, reactantes de fase aguda elevados (ACR/EULAR 2023).',
      imagen: 'Radiografía, ecografía, TC o TC de doble energía: calcificación lineal o puntiforme del fibrocartílago o del cartílago hialino, no de la sinovial, la cápsula ni los tendones. La ecografía y la TC son más sensibles que la radiografía; una imagen avanzada sin depósito resta 4 puntos. En la odontoides coronada, TC con calcificación del ligamento transverso, a menudo como dos líneas paralelas en los cortes axiales (ACR/EULAR 2023).',
      complementarios: 'Las enfermedades metabólicas asociadas (hemocromatosis hereditaria, hiperparatiroidismo primario, hipomagnesemia, síndrome de Gitelman, hipofosfatasia o antecedente familiar) suman 6 puntos en los criterios (ACR/EULAR 2023).',
      dx_diferencial: 'Gota, artritis reumatoide, artrosis, artritis psoriásica, polimialgia reumática y artritis séptica fueron los cuadros que la imitaron en las cohortes. La aspiración sirve para excluir la gota y la artritis séptica. La odontoides coronada obliga a excluir polimialgia reumática y meningitis. En la imagen puede confundirse con el depósito de fosfato cálcico básico (ACR/EULAR 2023).',
      tx_medico: 'Se combinan medidas farmacológicas y no farmacológicas. En la artritis aguda, frío local, reposo temporal y aspiración articular. La CPPD asintomática no requiere tratamiento (EULAR 2011).',
      tx_farmacologico: 'Artritis aguda: aspiración con inyección de glucocorticoide suele bastar; glucocorticoide parenteral u oral en quien no responde o no es candidato a otras medidas. Profilaxis o artritis crónica: AINE oral con gastroprotección o colchicina a dosis baja, 0,5 a 1 mg al día, o ambos. Artritis inflamatoria crónica: glucocorticoide a dosis baja, metotrexato o hidroxicloroquina (EULAR 2011).',
      tx_intervencionista: 'Aspiración articular con inyección de glucocorticoide en la artritis aguda (EULAR 2011).',
      criterios_tips: 'Puede coexistir con la artrosis o la artritis reumatoide: los criterios solo excluyen a quien tiene todos los síntomas explicados por otra enfermedad. Los cristales de pirofosfato en el cartílago de una artrosis terminal no clasifican la CPPD si la artrosis lo explica todo (ACR/EULAR 2023).',
      algoritmo: [
        'Artritis aguda de rodilla o muñeca en una persona mayor',
        'Aspirar: cristales de pirofosfato; excluir gota e infección',
        'Sin cristales: imagen de la articulación sintomática y criterios 2023',
        'Enfermedad metabólica asociada: hemocromatosis, hiperparatiroidismo, hipomagnesemia',
        'Aguda: frío, reposo, aspiración e infiltración de glucocorticoide',
        'Crónica o recurrente: colchicina 0,5 a 1 mg/día o AINE con gastroprotección'
      ]
    },
    {
      nombre: 'Síndrome de hipersensibilidad al alopurinol',
      color: '#8c3a34',
      definicion: 'Reacción de hipersensibilidad grave al alopurinol. Complicación del tratamiento de la gota (ficha Gota), que la guía previene con la dosis inicial baja y el cribado de HLA-B*5801 (ACR 2020).',
      fisiopatologia: 'El alelo HLA-B*5801 se asocia a un riesgo muy elevado del síndrome; las dosis iniciales altas y la enfermedad renal crónica también se asocian a él (ACR 2020).',
      epidemiologia: 'HLA-B*5801 en 7,4% de las personas de ascendencia china han, coreana o tailandesa, 3,8% de los afroamericanos y 0,7% de blancos e hispanos. Los pacientes asiáticos y afroamericanos con alopurinol tienen 3 veces más riesgo del síndrome que los blancos (ACR 2020).',
      factores_riesgo: [
        'HLA-B*5801',
        'Ascendencia asiática o afroamericana: 3 veces más riesgo',
        'Dosis inicial alta de alopurinol',
        'Enfermedad renal crónica'
      ],
      laboratorio: 'HLA-B*5801 antes de empezar el alopurinol en ascendencia del sudeste asiático y en afroamericanos (condicional), y no de forma universal (condicional en contra) (ACR 2020).',
      tx_medico: 'Prevención: empezar a 100 mg/día o menos, y menos con enfermedad renal crónica, y subir según la uricemia (fuerte) (ACR 2020).',
      tx_farmacologico: 'Tras una reacción alérgica previa al alopurinol, en quien no puede recibir otro hipouricemiante oral: desensibilización (condicional, evidencia muy baja; pocos reumatólogos tienen experiencia con estos protocolos). (ACR 2020).',
      criterios_tips: 'En una persona HLA-B*5801 positiva el riesgo es muy alto; la guía considera costo-efectivo el cribado en asiáticos y afroamericanos (ACR 2020).',
      pronostico: 'La dosis inicial baja con aumento progresivo reduce el riesgo de hipersensibilidad y de brote, y el aumento posterior es seguro aun con enfermedad renal (ACR 2020).'
    },
    {
      nombre: 'Brotes al iniciar el hipouricemiante',
      color: '#a34a5e',
      definicion: 'Brotes de gota que aparecen al empezar a bajar el urato. Complicación del tratamiento hipouricemiante (ficha Gota) que se previene con la dosis inicial baja y la profilaxis antiinflamatoria (ACR 2020).',
      fisiopatologia: 'Una dosis inicial más baja de cualquier hipouricemiante reduce el riesgo de brote al iniciar; la profilaxis de menos de 3 meses se asocia a brotes al suspenderla (ACR 2020).',
      epidemiologia: 'Ocho ensayos y dos estudios observacionales sostienen con certeza moderada la profilaxis al iniciar el hipouricemiante (ACR 2020).',
      factores_riesgo: [
        'Dosis inicial alta de alopurinol o febuxostat',
        'Iniciar sin profilaxis antiinflamatoria',
        'Profilaxis de menos de 3 meses'
      ],
      clinica: 'Brote típico de gota en las primeras semanas o meses del hipouricemiante, o al suspender la profilaxis (ACR 2020).',
      tx_medico: 'Dosis inicial baja y aumento progresivo: los pacientes prefieren pautas más seguras aunque exijan más análisis y más visitas. Ver la propia uricemia refuerza la adherencia (ACR 2020).',
      tx_farmacologico: 'Profilaxis con colchicina, AINE o prednisona o prednisolona, elegida según el paciente (fuerte), durante 3 a 6 meses y no menos de 3 (fuerte), prolongada si siguen los brotes. Dosis inicial baja: alopurinol a 100 mg/día o menos y febuxostat a 40 mg/día o menos (fuerte) (ACR 2020). Si toma colchicina, avisar que no agregue claritromicina ni ciclosporina sin revisarlo antes: con daño renal o hepático está contraindicado (etiqueta de Estados Unidos, 2023).',
      criterios_tips: 'Empezar el hipouricemiante durante un brote no lo alarga ni lo agrava de forma significativa según dos ensayos pequeños (ACR 2020).',
      seguimiento_ambulatorio: 'Tras retirar la profilaxis, vigilar los brotes y volver al antiinflamatorio si reaparecen (ACR 2020).',
      pronostico: 'La guía acorta la profilaxis a 3 a 6 meses frente a recomendaciones previas, pero la prolonga si los brotes continúan (ACR 2020).'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La gota se lleva en la consulta, con un circuito que se repite: brote tratado, indicación de hipouricemiante, inicio a dosis baja con profilaxis, uricemia tras cada ajuste y mantenimiento indefinido.',
    parametros: [
      'Uricemia tras cada ajuste de dosis, hasta menos de 6 mg/dl',
      'Ajustes en semanas o meses, no en años (la guía de 2012: cada 2 a 5 semanas)',
      'Brotes desde la última visita y tofos que crecen o se reducen',
      'Profilaxis de 3 a 6 meses, prolongada si siguen los brotes',
      'Fármacos que suben el urato: hidroclorotiazida',
      'Enfermedad cardiovascular en quien toma febuxostat'
    ],
    criterios_uci_general: 'El paciente ingresado que no puede tomar nada por boca y tiene un brote: glucocorticoide intramuscular, intravenoso o intraarticular, mejor que un inhibidor de la IL-1 o la ACTH (fuerte). Ante una monoartritis aguda, aspirar para separar la gota de la artritis séptica y de la CPPD.',
    criterios_tips_general: 'Hiperuricemia asintomática: no se trata. Enfermedad renal crónica estadio 3 o más: alopurinol a dosis más baja, sin uricosúricos. Enfermedad cardiovascular: evitar el febuxostat si hay alternativa. No suspender la aspirina a dosis baja indicada.',
    criterios_trasplante_general: 'Sin llegar al objetivo con la dosis máxima del primer inhibidor y con brotes frecuentes o tofos: cambiar de inhibidor; si todo fracasa, pegloticasa solo en la enfermedad grave.',
    prevencion: 'Lo que se previene son los brotes y el daño: tratar por objetivo, mantener el hipouricemiante, limitar el alcohol, las purinas y el jarabe de maíz alto en fructosa, bajar de peso y revisar los fármacos que suben el urato. En la CPPD asintomática no se hace nada.'
  }
};

export const compCites = {
  'Gota': {
    definicion: [2, 1], fisiopatologia: [2, 1], epidemiologia: [2], factores_riesgo: [1], clinica: [2],
    criterios_dx: [2], laboratorio: [2, 1], imagen: [2], complementarios: [1], dx_diferencial: [2, 3],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1],
    criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Crisis aguda de gota': {
    definicion: [2], fisiopatologia: [1, 2], epidemiologia: [2], factores_riesgo: [1], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [3, 2], tx_medico: [1],
    tx_farmacologico: [1, 5], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Gota tofácea y artropatía gotosa': {
    definicion: [2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_farmacologico: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Hiperuricemia asintomática': {
    definicion: [1, 2], epidemiologia: [1], criterios_dx: [2], laboratorio: [1], tx_farmacologico: [1],
    pronostico: [1]
  },
  'Gota con enfermedad renal crónica': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [2],
    laboratorio: [1], tx_farmacologico: [1, 5], criterios_tips: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'Gota que no llega al objetivo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Enfermedad por depósito de pirofosfato cálcico': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3],
    criterios_dx: [3], laboratorio: [3], imagen: [3], complementarios: [3], dx_diferencial: [3],
    tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [3]
  },
  'Síndrome de hipersensibilidad al alopurinol': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], laboratorio: [1],
    tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1]
  },
  'Brotes al iniciar el hipouricemiante': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    tx_medico: [1], tx_farmacologico: [1, 5], criterios_tips: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar en un paciente con gota o con sospecha de artritis por cristales';
export const estigmas = [
  { s: 'Primera metatarsofalángica roja, que no tolera ni la sábana, con dolor máximo en horas', p: 'Brote de gota', desc: 'El patrón y las tres características del episodio suman en los criterios; aspirar si se puede y tratar pronto con colchicina, AINE o glucocorticoide.' },
  { s: 'Nódulo con aspecto de tiza bajo piel fina en la oreja, el codo o un pulpejo', p: 'Tofo', desc: 'Suma 4 puntos en los criterios y es indicación fuerte de hipouricemiante; el aspirado muestra los cristales de urato.' },
  { s: 'Erosión con margen esclerótico y borde sobresaliente en la radiografía del pie', p: 'Artropatía gotosa', desc: 'Daño radiográfico atribuible a la gota: indicación fuerte de hipouricemiante.' },
  { s: 'Uricemia de 9 mg/dl sin brotes ni tofos', p: 'Hiperuricemia asintomática', desc: 'No se trata: solo 20% de quienes tienen más de 9 mg/dl desarrolla gota en 5 años.' },
  { s: 'Monoartritis aguda de rodilla o muñeca en una persona de más de 60 años', p: 'Artritis aguda por pirofosfato', desc: 'Aspirar para ver cristales de pirofosfato y excluir gota e infección; buscar condrocalcinosis en la imagen.' },
  { s: 'Dolor cervical alto intenso con fiebre, PCR alta y rotación limitada en un adulto mayor', p: 'Odontoides coronada', desc: 'TC con calcificación del ligamento transverso del atlas; excluir polimialgia reumática y meningitis. Es criterio suficiente de CPPD.' },
  { s: 'Paciente de ascendencia china, coreana, tailandesa o afroamericana que va a empezar alopurinol', p: 'Riesgo de hipersensibilidad', desc: 'HLA-B*5801 antes de iniciar, y siempre dosis inicial de 100 mg/día o menos.' },
  { s: 'Gotoso hipertenso con hidroclorotiazida', p: 'Fármaco que sube el urato', desc: 'Cambiarla por otro antihipertensivo si se puede; el losartán es el preferible.' }
];

export const escalaRefs = {
  'Criterios de clasificación ACR/EULAR 2015 de gota (calculadora disponible)': [2],
  'Criterios de clasificación ACR/EULAR 2023 de la CPPD (calculadora disponible)': [3],
  'Cuándo empezar el hipouricemiante (calculadora disponible)': [1],
  'Elección e inicio del hipouricemiante': [1],
  'Cuándo cambiar de estrategia': [1],
  'Tratamiento del brote': [1],
  'Estilo de vida y fármacos concomitantes': [1]
};

export const escalaCalc = {
  'Criterios de clasificación ACR/EULAR 2015 de gota (calculadora disponible)': 'criteriosGota2015',
  'Criterios de clasificación ACR/EULAR 2023 de la CPPD (calculadora disponible)': 'criteriosCppd2023',
  'Cuándo empezar el hipouricemiante (calculadora disponible)': 'indicacionHipouricemiante'
};

export const compGroups = [
  { title: 'La enfermedad', items: ['Gota'] },
  { title: 'Formas clínicas', items: ['Crisis aguda de gota', 'Gota tofácea y artropatía gotosa'] },
  { title: 'Situaciones especiales', items: ['Hiperuricemia asintomática', 'Gota con enfermedad renal crónica', 'Gota que no llega al objetivo'] },
  { title: 'Otra artropatía por cristales', items: ['Enfermedad por depósito de pirofosfato cálcico'] },
  { title: 'Complicaciones del tratamiento', items: ['Síndrome de hipersensibilidad al alopurinol', 'Brotes al iniciar el hipouricemiante'] }
];

export const complicacionesIntro = 'Las fichas van en niveles. La primera es la gota, con los campos completos. Dos son sus formas clínicas: el brote y la gota tofácea. Tres son situaciones especiales: la hiperuricemia sin gota, la enfermedad renal crónica y la gota que no llega al objetivo. Una es la otra artropatía por cristales, la enfermedad por depósito de pirofosfato cálcico, con el síndrome de la odontoides coronada. Las DOS últimas son complicaciones del tratamiento: su definición dice de qué ficha dependen.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'El brote en el hospital',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El circuito del tratamiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico de la gota es ver los cristales de urato en el líquido sinovial o en un tofo, y por eso se aspira la articulación siempre que se pueda. Sin cristales, el patrón del brote, los tofos, la uricemia y la imagen (doble contorno, TC de doble energía, erosión) permiten clasificarla. La uricemia sola no hace el diagnóstico, porque hay hiperuricemia sin gota, y para clasificar se usa la más alta sin tratamiento, idealmente lejos del brote. La CPPD se separa por los cristales de pirofosfato y la calcificación del cartílago en la imagen.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Formas y complicaciones' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'GOTA Y CRISTALES', color: '#7d4e24', target: 'definicion' },
  branches: [
    { title: 'Diagnóstico', sub: 'Cristales o criterios 2015', color: '#7d4e24', target: 'diagnostico' },
    { title: 'Brote', sub: 'Colchicina, AINE o glucocorticoide', color: '#9a5b2a', target: 'complicaciones' },
    { title: 'Hipouricemiante', sub: 'Indicación, inicio y objetivo', color: '#6b3f1c', target: 'clasificacion', leaves: [
      { title: 'Indicación', sub: 'Tofos, daño o 2 brotes al año', color: '#7a4a2b', target: 'clasificacion' },
      { title: 'Inicio', sub: 'Alopurinol 100 mg o menos y profilaxis', color: '#5a3a1f', target: 'clasificacion' },
      { title: 'Objetivo', sub: 'Uricemia de menos de 6 mg/dl', color: '#3f6b52', target: 'seguimiento' }
    ] },
    { title: 'Situaciones especiales', sub: 'Asintomática, renal, refractaria', color: '#5c4a6b', target: 'complicaciones' },
    { title: 'Pirofosfato cálcico', sub: 'Rodilla, muñeca y odontoides', color: '#3d5a73', target: 'complicaciones' },
    { title: 'Seguridad', sub: 'HLA-B*5801 y febuxostat', color: '#8c3a34', target: 'complicaciones' }
  ]
};

export const diagCites = { laboratorio: [2, 1, 3], no_invasivos: [2, 3], imagen: [2, 3] };
export const clasificacionCite = [2, 3, 1];
export const seguimientoCite = [1, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
