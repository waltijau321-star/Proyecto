// topics/desnutricion-estado-nutricional/content.js - Desnutrición del adulto: a quién buscar, cómo diagnosticar con GLIM, cómo estudiar la pérdida de peso y cómo tratar.
// La nutrición del enfermo grave, la enteral y la parenteral están en `soporte-nutricional-critico`; la sarcopenia, en `caidas-fragilidad-sarcopenia`.
// Fuentes, leídas en su texto completo (los números son los de bibliografia[]):
//   [1] GLIM 2019, PDF de Bibliografia/: tablas 3 (criterios) y 4 (gravedad). [2] GLIM, actualización de 5 años (2025): tablas 2, 3 y 4; albúmina.
//   [3] GLIM 2026, ingesta y síntomas digestivos: 15 recomendaciones; cambia el comparador a la ingesta HABITUAL.
//   [4] MUST, BAPEN. [5] Kaiser 2009, MNA-SF. [6] Gaddey 2021, pérdida de peso involuntaria.
//   [7] ESPEN geriatría 2022. [8] ESPEN polimórbido 2024. [9] AuSPEN 2025, realimentación.
//   [10] GPC IMSS-095, 2009: páginas 9, 15 a 28 y 42 a 43. [11] Avila 2021, estudio ENASEM.
// Discrepancias que el tema dice en voz alta:
//   - Suplementos orales: [6] recoge el consejo de evitarlos para la caquexia o anorexia en general; [7] y [8] los indican con desnutrición o riesgo. Lo que decide es la desnutrición.
//   - Realimentación: NICE (en `soporte-nutricional-critico`) empieza muy bajo; [9] empieza en la mitad o más de la meta y llega en 24 a 72 h, con vigilancia.
//   - Pantorrilla: GLIM usa <33 cm en hombres y <32 en mujeres; `caidas-fragilidad-sarcopenia` usa <31 para sospechar sarcopenia.
//   - Proteína en el hospitalizado: la recomendación 9 de [8] está impresa con una errata ("1.1.5 g"); se usa 1,2 a 1,5 g/kg, que es lo que da su comentario (EFFORT).
//   - La GPC de 2009 pide albúmina y prealbúmina para evaluar la nutrición; GLIM lo desaconseja. También pide 1,5 a 2 g/kg de proteína y 25 % extra de energía.

export const meta = {
  id: 'desnutricion-estado-nutricional',
  titulo: 'Desnutrición y evaluación del estado nutricional',
  accent: '#6b642e'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>desnutrición</strong> es la pérdida de peso y de músculo por comer poco, absorber mal o vivir con una enfermedad que inflama. Puede tenerla una persona delgada, una de peso normal y una con obesidad.</p>
<p style="margin:0 0 14px;">El diagnóstico se hace en dos pasos. Primero, un <strong>cribado</strong> rápido con una herramienta validada. Después, los criterios <strong>GLIM</strong>: al menos un dato del cuerpo (perdió peso, tiene un índice de masa corporal bajo o poco músculo) <strong>y</strong> al menos una causa (come menos, absorbe mal o tiene inflamación).</p>
<p style="margin:0;">No hace falta ningún análisis de sangre. La <strong>albúmina no mide la nutrición</strong>: baja con la inflamación. Basta una báscula, una cinta métrica y tres preguntas: cuánto pesaba, cuánto come ahora y qué se lo impide.</p>`;
export const definicionCite = [1, 2, 3];

export const bibliografia = [
  'Jensen GL, Cederholm T, Correia MITD, Gonzalez MC, Fukushima R, Higashiguchi T, et al. GLIM criteria for the diagnosis of malnutrition: a consensus report from the global clinical nutrition community. JPEN J Parenter Enteral Nutr. 2019;43(1):32-40. doi:10.1002/jpen.1440',
  'Jensen GL, Cederholm T, Correia MITD, Gonzalez MC, Fukushima R, Pisprasert V, et al. GLIM consensus approach to diagnosis of malnutrition: a 5-year update. JPEN J Parenter Enteral Nutr. 2025;49(4):414-427. doi:10.1002/jpen.2756',
  'Blaauw R, Keller H, Mills CM, Bischoff G, Compher C, van der Schueren M, et al. Guidance for the assessment of the dietary intake and gastrointestinal or nutrition impact symptoms etiologic criterion of Global Leadership Initiative on Malnutrition: a modified-Delphi study. JPEN J Parenter Enteral Nutr. 2026;50(5):614-624. doi:10.1002/jpen.70073',
  'Malnutrition Advisory Group, British Association for Parenteral and Enteral Nutrition. Malnutrition Universal Screening Tool (MUST). Redditch: BAPEN; 2003, revisado en 2011. https://www.bapen.org.uk/pdfs/must/must-full.pdf',
  'Kaiser MJ, Bauer JM, Ramsch C, Uter W, Guigoz Y, Cederholm T, et al. Validation of the Mini Nutritional Assessment short-form (MNA-SF): a practical tool for identification of nutritional status. J Nutr Health Aging. 2009;13(9):782-788. doi:10.1007/s12603-009-0214-7',
  'Gaddey HL, Holder KK. Unintentional weight loss in older adults. Am Fam Physician. 2021;104(1):34-40.',
  'Volkert D, Beck AM, Cederholm T, Cruz-Jentoft A, Hooper L, Kiesswetter E, et al. ESPEN practical guideline: clinical nutrition and hydration in geriatrics. Clin Nutr. 2022;41(4):958-989. doi:10.1016/j.clnu.2022.01.024',
  'Wunderle C, Gomes F, Schuetz P, Stumpf F, Austin P, Ballesteros-Pomar MD, et al. ESPEN practical guideline: nutritional support for polymorbid medical inpatients. Clin Nutr. 2024;43(3):674-691. doi:10.1016/j.clnu.2024.01.008',
  'Matthews-Rensch K, Blackwood K, Lawlis D, Breik L, McLean C, Nguyen T, et al. The Australasian Society of Parenteral and Enteral Nutrition: consensus statements on refeeding syndrome. Nutr Diet. 2025;82(2):128-142. doi:10.1111/1747-0080.70003',
  'Instituto Mexicano del Seguro Social. Guía de práctica clínica IMSS-095: evaluación y control nutricional del adulto mayor en primer nivel de atención. México; 2009. https://www.imss.gob.mx/sites/all/statics/guiasclinicas/095GER.pdf',
  'Avila JC, Samper-Ternent R, Wong R. Malnutrition risk among older Mexican adults in the Mexican Health and Aging Study. Nutrients. 2021;13(5):1615. doi:10.3390/nu13051615'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hay que preguntar',
      tituloB: 'Lo que hay que medir y mirar',
      compensada: 'Peso habitual y peso de hace 6 meses. ¿Come menos que lo habitual desde hace más de 2 semanas? ¿En la última semana comió la mitad o menos? Náusea, diarrea, dolor al comer, problemas para masticar o tragar. Fármacos nuevos, ánimo, memoria, quién cocina y si alcanza el dinero. Si no sabe su peso: ¿la ropa o el cinturón le quedan flojos?',
      descompensada: 'Peso en báscula y sin zapatos, talla, índice de masa corporal y circunferencia de pantorrilla. Boca y dentadura. Músculo en sienes, clavículas y muslos. Edema o ascitis, que esconden la pérdida de peso. Datos de cáncer, infección, tiroides o insuficiencia cardiaca.'
    },
    laboratorio: [
      { prueba: 'Ninguna prueba diagnostica desnutrición', utilidad: 'El diagnóstico es clínico. Los análisis buscan la causa y las complicaciones.' },
      { prueba: 'Albúmina y prealbúmina', utilidad: 'No usarlas para diagnosticar ni para vigilar la nutrición. Bajan con la inflamación, y avisan de mal pronóstico, no de hambre.' },
      { prueba: 'Proteína C reactiva', utilidad: 'Solo si hay duda de que exista inflamación. En una enfermedad crónica, elevada en mediciones repetidas.' },
      { prueba: 'Fósforo, potasio y magnesio', utilidad: 'Antes de alimentar a quien lleva días sin comer o perdió mucho peso, y durante los primeros 3 días.' },
      { prueba: 'Estudio de la pérdida de peso', utilidad: 'Biometría, química, glucosa, función hepática y tiroidea, proteína C reactiva, velocidad de sedimentación, deshidrogenasa láctica, ferritina, electroforesis de proteínas y examen de orina.' }
    ],
    no_invasivos: [
      { metodo: 'Criterios GLIM (calculadora disponible)', interpretacion: 'Combina peso, índice de masa corporal, músculo, ingesta e inflamación. Da el diagnóstico y la gravedad.', cutoff: 'Un dato del cuerpo más una causa' },
      { metodo: 'MNA-SF, para 65 años o más', interpretacion: 'Seis preguntas: apetito, peso, movilidad, enfermedad aguda o estrés, memoria o ánimo, e índice de masa corporal.', cutoff: '12 a 14: normal. 8 a 11: riesgo. 0 a 7: desnutrición' },
      { metodo: 'MUST, para cualquier adulto', interpretacion: 'Suma índice de masa corporal, pérdida de peso y enfermedad aguda sin comer.', cutoff: '0: bajo. 1: medio. 2 o más: alto' },
      { metodo: 'Circunferencia de pantorrilla (calculadora disponible)', interpretacion: 'Estima el músculo con una cinta métrica. Con sobrepeso u obesidad hay que restar centímetros.', cutoff: 'Menos de 33 cm en hombres o de 32 en mujeres' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax', hallazgos: 'Parte del estudio inicial de toda pérdida de peso involuntaria.' },
      { modalidad: 'Ultrasonido de abdomen', hallazgos: 'Se puede añadir al estudio inicial. La endoscopia y la tomografía se guían por los síntomas.' },
      { modalidad: 'Masa muscular con absorciometría o bioimpedancia', hallazgos: 'Más exactas que la cinta, si están disponibles. No son indispensables para el diagnóstico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas clasifican a la persona. <strong>¿Qué tan grave es?</strong> Moderada o grave, según cuánto peso perdió y su índice de masa corporal. <strong>¿Por qué?</strong> Con inflamación aguda, con inflamación crónica, por una enfermedad que impide comer o absorber, o por falta de alimento. La causa decide el tratamiento: a quien no tiene comida en casa no le sirve una receta de suplementos.',
    escalas: [
      { nombre: 'Criterios GLIM: diagnóstico (calculadora disponible)', componentes: 'Tres datos del cuerpo · dos causas', formula: 'Cuerpo: pérdida de más de 5 % en 6 meses, o más de 10 % en más tiempo; índice de masa corporal <20 (<22 desde los 70 años); o poco músculo. Causa: comer o absorber menos; o inflamación.', interpretacion: 'Uno y uno bastan. Para descartarla hay que revisar los cinco.' },
      { nombre: 'Criterios GLIM: gravedad (calculadora disponible)', componentes: 'Peso perdido · índice de masa corporal', formula: 'Grave: más de 10 % en 6 meses, más de 20 % en más tiempo, o índice <18,5 (<20 desde los 70 años). Lo demás es moderada.', interpretacion: 'Solo cuentan los datos del cuerpo. La actualización de 2025 dice que el músculo aún no tiene un corte para graduar.' },
      { nombre: 'MUST', componentes: 'Índice de masa corporal · peso perdido en 3 a 6 meses · enfermedad aguda', formula: 'Índice >20: 0; 18,5 a 20: 1; <18,5: 2. Pérdida <5 %: 0; 5 a 10 %: 1; >10 %: 2. Enfermedad aguda y más de 5 días sin comer: 2.', interpretacion: '0: repetir cada año en grupos de riesgo de la comunidad, cada semana en el hospital. 1: registrar 3 días de ingesta. 2 o más: tratar y enviar a nutrición.' },
      { nombre: 'Pérdida de peso en porcentaje (calculadora disponible)', componentes: 'Peso habitual · peso actual · tiempo', formula: '(Peso habitual − peso actual) ÷ peso habitual × 100', interpretacion: '5 % o más en 6 a 12 meses sin buscarlo obliga a estudiar la causa.' },
      { nombre: 'Metas de energía y proteína (calculadora disponible)', componentes: 'Peso · edad · función renal · lugar', formula: 'Adulto mayor: 30 kcal/kg y al menos 1 g/kg de proteína al día. Hospitalizado con varias enfermedades: 27 kcal/kg desde los 65 años y 1,2 a 1,5 g/kg. Filtrado <30 sin diálisis: 0,8 g/kg.', interpretacion: 'Son puntos de partida. Se corrigen con el peso de las semanas siguientes.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'A quién buscar: el cribado', color: '#6b642e',
      definicion: 'Preguntas rápidas para encontrar a quien ya está desnutrido o va camino a estarlo, antes de que se note a simple vista.',
      epidemiologia: 'En México, cerca de 40 % de las personas de 50 años o más está en riesgo de desnutrición. El riesgo sube con la edad, la mala salud y la baja escolaridad.',
      factores_riesgo: ['65 años o más', 'Hospitalización reciente', 'Cáncer, insuficiencia cardiaca, EPOC o enfermedad renal', 'Depresión o demencia', 'Problemas de dientes o para tragar', 'Varios medicamentos', 'Vivir solo o sin dinero suficiente', 'Comer una o dos veces al día'],
      criterios_dx: 'Todo adulto mayor, también con sobrepeso: al menos una vez al año en consulta y al ingresar al hospital. A cualquier edad: con enfermedad crónica, pérdida de peso o menos apetito.',
      laboratorio: 'No se necesita. Pesar en cada visita y anotarlo es la mejor prueba.',
      complementarios: 'MNA-SF desde los 65 años; MUST en cualquier adulto. La guía mexicana del adulto mayor recomienda el MNA.',
      dx_diferencial: 'Un cribado positivo no es el diagnóstico: indica que hay que aplicar los criterios GLIM. Un cribado negativo en quien se ve cada vez más delgado no debe tranquilizar.',
      tx_medico: 'Si es positivo: evaluación completa, plan, y cita para revisar el peso. Si es negativo: repetirlo.',
      criterios_uci: 'Preguntar por apetito, peso y ropa floja lleva un minuto y cabe en cualquier consulta.',
      pronostico: 'El error más común es no pesar. Sin un peso previo, la pérdida se descubre tarde.',
      algoritmo: ['Pesar y comparar con el peso anterior', 'Aplicar MNA-SF o MUST', 'Positivo: criterios GLIM', 'Buscar la causa', 'Negativo: repetir cada año, o antes si enferma']
    },
    {
      nombre: 'Diagnóstico con los criterios GLIM', color: '#5a5a2e',
      figura: 'glim',
      definicion: 'Consenso mundial para nombrar la desnutrición igual en todas partes. Sirve en consulta y en hospital, sin equipo especial.',
      epidemiologia: 'En personas hospitalizadas, tener desnutrición por GLIM multiplica por 2,6 el riesgo de morir en un año.',
      criterios_dx: 'Después de un cribado positivo, al menos uno de cada grupo. Cuerpo: pérdida de peso involuntaria de más de 5 % en 6 meses o de más de 10 % en más tiempo; índice de masa corporal <20 (<22 desde los 70 años); o poca masa muscular. Causa: ingesta o absorción reducida; o inflamación.',
      laboratorio: 'La proteína C reactiva se pide solo si no está claro que haya inflamación. La albúmina no forma parte de los criterios.',
      complementarios: 'Ingesta, según la precisión de 2026: comió la mitad o menos de lo habitual en la última semana, o menos de lo habitual por más de 2 semanas. También cuentan los síntomas digestivos graves. «Tengo poco apetito» no basta: hay que preguntar cuánto come.',
      dx_diferencial: 'Pérdida de peso buscada con dieta. Retención de líquidos, que oculta la pérdida. Delgadez de toda la vida con peso estable y buena ingesta: cumple el dato del cuerpo, no la causa.',
      tx_medico: 'Escribir el diagnóstico completo en el expediente: «desnutrición grave, por cáncer gástrico, con ingesta menor de 50 %». Un diagnóstico sin causa no orienta.',
      pronostico: 'Para confirmar basta con lo que se pueda medir. Para descartar hay que revisar los cinco datos.',
      algoritmo: ['Cribado positivo', '¿Perdió peso, índice bajo o poco músculo?', '¿Come o absorbe menos, o tiene inflamación?', 'Uno y uno: desnutrición', 'Graduar por peso e índice', 'Anotar la causa']
    },
    {
      nombre: 'Gravedad y masa muscular', color: '#7a5a2e',
      definicion: 'El grado avisa del riesgo y de la prisa. El músculo perdido explica la debilidad y las caídas.',
      criterios_dx: 'Grave: perdió más de 10 % en 6 meses o más de 20 % en más tiempo, o tiene índice <18,5 (<20 desde los 70 años). Moderada: cumple el diagnóstico sin llegar a esos valores.',
      laboratorio: 'Ningún análisis de sangre gradúa la desnutrición. La dan el peso perdido y el índice de masa corporal.',
      imagen: 'Absorciometría o bioimpedancia, si las hay. Una tomografía ya hecha por otra razón también permite medirlo.',
      complementarios: 'Pantorrilla: menos de 33 cm en hombres o de 32 en mujeres. Restar 3 cm si el índice está entre 25 y 30, y 7 cm si está entre 30 y 40. El edema invalida la medida.',
      dx_diferencial: 'Sarcopenia: ahí manda la fuerza. Se puede tener una sin la otra, y con frecuencia coinciden. Otras guías usan 31 cm para sospecharla.',
      tx_medico: 'Medir siempre la misma pierna, con la cinta sin apretar y en la parte más ancha. Anotar la fuerza de prensión si hay dinamómetro: no diagnostica desnutrición, pero sirve para seguir la mejoría.',
      criterios_trasplante: 'Desnutrición grave: nutriología desde la primera consulta.',
      pronostico: 'La fuerza no sustituye al músculo dentro de los criterios GLIM.',
      algoritmo: ['Calcular el porcentaje de peso perdido', 'Calcular el índice de masa corporal', '¿Algún dato en rango grave?', 'Medir la pantorrilla y ajustarla', 'Medir la fuerza para el seguimiento']
    },
    {
      nombre: 'Pérdida de peso involuntaria: el estudio', color: '#8c5a2e',
      figura: 'causas-perdida',
      definicion: 'Perder 5 % o más del peso en 6 a 12 meses sin proponérselo. Es un signo, no un diagnóstico.',
      epidemiologia: 'Después de los 65 años: cáncer en 19 a 36 %, casi siempre digestivo; enfermedad digestiva benigna en 9 a 45 %; causa psicosocial en 9 a 24 %. En 6 a 28 % no se encuentra la causa.',
      clinica: 'Preguntar por síntomas digestivos, tos, fiebre, tristeza, olvidos, alcohol, dentadura y dinero. Revisar cada fármaco: metformina, digoxina, opioides, inhibidores de la recaptación de serotonina, bisfosfonatos y anticolinérgicos quitan el apetito, el gusto o la saliva.',
      criterios_dx: 'Confirmar primero que es real: registros de peso, talla de ropa o un familiar. Sin confirmación, pesar y citar en pocas semanas.',
      laboratorio: 'Biometría, química con glucosa, función hepática y tiroidea, proteína C reactiva, velocidad de sedimentación, deshidrogenasa láctica, ferritina, electroforesis de proteínas, examen de orina y sangre oculta en heces.',
      imagen: 'Radiografía de tórax a todos. Ultrasonido de abdomen según el caso. Endoscopia y tomografía si algo las orienta.',
      dx_diferencial: 'Pierde peso y come bien: hipertiroidismo, diabetes descontrolada o malabsorción. Pierde peso y come poco: cáncer, depresión, demencia, fármacos, boca o pobreza.',
      tx_medico: 'Poner al día los tamizajes de cáncer que correspondan a su edad. Tratar la causa y, a la vez, la desnutrición: no esperar al diagnóstico para alimentar.',
      criterios_uci: 'La guía mexicana envía a segundo nivel con más de 5 % en 30 días o más de 10 % en 6 meses sin causa aparente.',
      criterios_trasplante: 'Disfagia, vómito persistente, masa, sangrado o ictericia: estudio urgente.',
      pronostico: 'Unos análisis normales tranquilizan, pero no descartan un cáncer.',
      algoritmo: ['Confirmar la pérdida con números', 'Interrogar causas y fármacos', 'Laboratorio y radiografía de tórax', 'Dirigir el resto por los hallazgos', 'Alimentar desde el primer día', 'Si todo es normal: observar de 3 a 6 meses']
    },
    {
      nombre: 'Estudio normal: observar sin olvidar', color: '#6b5a4a',
      definicion: 'Cuando historia, exploración, análisis y radiografía no muestran la causa, se vigila en lugar de pedir estudios al azar.',
      epidemiologia: 'En una serie de 2677 personas, la causa que faltaba apareció entre 6 y 28 meses después. Lo más frecuente fue un cáncer.',
      criterios_dx: 'Estudio inicial completo y normal, sin signos de alarma. Si falta una parte del estudio, no es «pérdida de peso inexplicada»: es un estudio incompleto.',
      laboratorio: 'Repetir solo lo que un síntoma nuevo justifique.',
      tx_medico: 'Pesar cada mes, revisar síntomas y volver a repasar fármacos, boca, ánimo y situación económica. Dar por escrito qué datos obligan a volver antes.',
      criterios_tips: 'En una persona muy frágil, acordar hasta dónde quiere estudiar. Alimentar y acompañar sigue siendo tratamiento.',
      criterios_trasplante: 'Si sigue perdiendo peso durante la observación: medicina interna o geriatría.',
      pronostico: 'Después de 3 a 6 meses de observación conviene revisarla al menos cada año.',
      algoritmo: ['Comprobar que el estudio está completo', 'Peso cada mes por 3 a 6 meses', 'Síntoma nuevo: estudiarlo', 'Peso estable: control anual', 'Sigue bajando: reabrir el estudio']
    },
    {
      nombre: 'Con inflamación: enfermedad y caquexia', color: '#8c3a2e',
      definicion: 'Desnutrición causada por una enfermedad que inflama. El cuerpo gasta músculo aunque la persona coma. La forma avanzada es la caquexia.',
      fisiopatologia: 'La inflamación quita el apetito y degrada músculo. Por eso la comida sola corrige menos que en el ayuno simple, y tratar la enfermedad es parte del tratamiento nutricional.',
      criterios_dx: 'Aguda: sepsis, neumonía, trauma o un brote de EPOC o de Crohn. Crónica: cáncer, insuficiencia cardiaca o enfermedad renal crónica. Con una de ellas activa, la causa de GLIM está cumplida.',
      laboratorio: 'Proteína C reactiva solo si hay duda. Más de 10 veces el límite apoya una inflamación aguda moderada o grave. Elevada en varias mediciones apoya la crónica.',
      dx_diferencial: 'Ayuno sin inflamación: responde mucho mejor a la comida.',
      tx_medico: 'Tratar la enfermedad de base, mantener energía y proteína, y añadir ejercicio de fuerza si puede. Control de dolor, náusea, estreñimiento y ánimo.',
      tx_farmacologico: 'No usar estimulantes del apetito de rutina. El megestrol da trombosis e insuficiencia suprarrenal. La mirtazapina se reserva para quien además tiene depresión: puede causar somnolencia y caídas.',
      criterios_tips: 'En la fase final de una enfermedad, la meta es la comodidad: comer lo que quiera y cuando quiera.',
      criterios_trasplante: 'Oncología, cardiología o neumología junto con nutriología, y cuidados paliativos si la enfermedad avanza.',
      pronostico: 'En un ensayo hospitalario, quienes tenían la proteína C reactiva por arriba de 100 mg/L no respondieron al apoyo nutricional. Es una guía de pronóstico, no una razón para no alimentar.',
      algoritmo: ['¿Hay una enfermedad que inflama?', 'Tratarla', 'Energía y proteína suficientes', 'Aliviar lo que impide comer', 'Ejercicio de fuerza si puede', 'Revisar metas si avanza']
    },
    {
      nombre: 'Sin inflamación: falta de comida o no poder comer', color: '#4a6a7a',
      definicion: 'La persona no come lo suficiente por pobreza, depresión, demencia, dientes, disfagia o un trastorno de la conducta alimentaria.',
      epidemiologia: 'En adultos mayores de la Ciudad de México, comer una vez al día multiplicó por 13 la posibilidad de desnutrición; los síntomas de depresión, por 5; y no tener dinero suficiente, por 2,5.',
      criterios_dx: 'Cumple un dato del cuerpo y come menos de lo habitual. No hay enfermedad inflamatoria activa. Preguntar de forma directa: «¿en el último mes le faltó dinero para comida?».',
      laboratorio: 'El que oriente la causa. Los electrolitos son indispensables si casi no come: tienen riesgo de realimentación.',
      dx_diferencial: 'Enfermedad digestiva con malabsorción: diarrea o evacuaciones grasosas aunque coma bien.',
      tx_medico: 'Resolver el obstáculo: dentadura, compañía al comer, horarios, ayuda para comprar y cocinar, apoyos sociales. Tratar la depresión. Con disfagia, texturas adaptadas.',
      criterios_uci: 'Preguntar por la pensión, quién cocina y cuántas comidas hace al día. Trabajo social forma parte del tratamiento.',
      criterios_trasplante: 'Sospecha de anorexia nerviosa: psiquiatría y nutriología. Atragantamiento o tos al comer: valoración de la deglución.',
      pronostico: 'Responde bien a la comida. Recetar un suplemento caro a quien no puede pagarlo no es tratamiento.',
      algoritmo: ['¿Qué le impide comer?', 'Boca, deglución, ánimo, memoria', 'Dinero, compras, compañía', 'Resolver el obstáculo principal', 'Revisar el peso en un mes']
    },
    {
      nombre: 'Adulto mayor', color: '#7a4a5a',
      definicion: 'Pierde apetito, músculo y sed a la vez. La desnutrición aquí se confunde con envejecer.',
      criterios_dx: 'Índice de masa corporal <22 desde los 70 años ya cuenta como bajo. La guía mexicana también toma <22 como desnutrición. Buscarla también con sobrepeso, diabetes o depresión.',
      laboratorio: 'Función renal antes de fijar la proteína. Buscar falta de vitamina B12 o de hierro si hay gastritis atrófica u otra enfermedad digestiva.',
      dx_diferencial: 'Deshidratación: baja el peso en días, no en meses. Sarcopenia y fragilidad: con frecuencia van juntas.',
      tx_medico: 'Punto de partida: 30 kcal/kg y al menos 1 g/kg de proteína al día, con líquidos (1,6 litros de bebidas en mujeres y 2 en hombres, salvo restricción). Quitar dietas sin sal, sin grasa o sin azúcar que ya no aporten. Comer acompañado y con ayuda si la necesita.',
      criterios_uci: 'La guía del IMSS (2009) propone metas más altas para recuperar peso: 30 a 35 kcal/kg más 25 %, y 1,5 a 2 g/kg de proteína. Antes de usarlas, revisar la función renal.',
      criterios_tips: 'Demencia avanzada: no se recomienda la sonda. Se ofrece comida con ayuda y a su gusto.',
      criterios_trasplante: 'La guía mexicana envía a nutrición a todo adulto mayor, y a segundo nivel con índice menor de 18 sin respuesta en 3 meses.',
      pronostico: 'Una dieta estricta para la diabetes en una persona de 82 años que está adelgazando hace más daño que la glucosa.',
      algoritmo: ['MNA-SF cada año', 'Quitar dietas innecesarias', 'Revisar fármacos y boca', '30 kcal/kg y 1 g/kg o más', 'Compañía y ejercicio', 'Pesar cada mes']
    },
    {
      nombre: 'Desnutrición con obesidad', color: '#8a5a4a',
      definicion: 'Persona con obesidad que perdió músculo o peso sin buscarlo. Se escapa porque «se ve bien» y porque a veces se le felicita.',
      criterios_dx: 'El índice de masa corporal no ayuda. Cuentan la pérdida de más de 5 % en 6 meses sin proponérselo, o el poco músculo, junto con menor ingesta o inflamación.',
      laboratorio: 'Ninguno la confirma. La albúmina no sirve para decidir. La proteína C reactiva ayuda solo si se duda de que haya inflamación.',
      complementarios: 'Restar 7 cm a la pantorrilla con índice entre 30 y 40, y 3 cm entre 25 y 30. Sin el ajuste, el músculo parece normal.',
      dx_diferencial: 'Pérdida de peso buscada, con proteína suficiente y ejercicio. También la pérdida por fármacos para bajar de peso, cuando se dejan de cubrir la proteína y las comidas.',
      tx_medico: 'Primero tratar la enfermedad y asegurar proteína. No indicar una dieta para bajar de peso durante una enfermedad aguda ni mientras pierda peso sin querer.',
      criterios_tips: 'En el adulto mayor con obesidad, la dieta para adelgazar se reserva para quien tiene problemas causados por el peso, y siempre con ejercicio.',
      criterios_trasplante: 'Cirugía bariátrica con vómito persistente: urgencias, tiamina antes de la glucosa.',
      pronostico: '«Qué bueno que bajó 12 kilos» puede ser la frase que retrase un cáncer.',
      algoritmo: ['¿Quería bajar de peso?', 'Calcular el porcentaje perdido', 'Pantorrilla con ajuste', 'Buscar la causa', 'Proteína y ejercicio de fuerza']
    },
    {
      nombre: 'Primero, la comida', color: '#3f6b52',
      figura: 'escalera',
      definicion: 'La comida habitual, enriquecida y adaptada, es el primer escalón. Funciona mejor con consejo personal que con una hoja impresa.',
      criterios_dx: 'Toda persona con desnutrición o en riesgo que pueda tragar con seguridad.',
      laboratorio: 'No hace falta para empezar, salvo electrolitos si hay riesgo de realimentación.',
      tx_medico: 'Enriquecer lo que ya come: aceite, aguacate, huevo, leche en polvo, queso, frijol. Tres comidas y dos o tres colaciones. Lo que más le guste, primero. Una sola multivitamina si la dieta es pobre; las carencias confirmadas se tratan aparte.',
      complementarios: 'Consejo de nutriología: al menos 2 sesiones, durante 8 semanas o más. Ejercicio de fuerza con energía y proteína suficientes.',
      dx_diferencial: 'Si no sube de peso, comprobar primero que coma lo planeado. Después, buscar una causa que falte.',
      criterios_uci: 'La guía mexicana también pone los alimentos antes que los suplementos: 3 comidas y 3 colaciones.',
      criterios_trasplante: 'Enfermedad renal avanzada, hepatopatía o alergias múltiples: plan con nutriología desde el inicio.',
      pronostico: 'Comer en compañía aumenta lo que se come. Es una indicación médica y se puede escribir en la receta.',
      algoritmo: ['¿Traga con seguridad?', 'Quitar restricciones innecesarias', 'Enriquecer y fraccionar', 'Nutriología: 2 sesiones o más', 'Pesar en un mes', 'Sin mejoría: suplemento oral']
    },
    {
      nombre: 'Suplementos orales', color: '#2e6b6b',
      definicion: 'Bebidas o postres con energía y proteína concentradas. Se agregan a la comida, no la sustituyen.',
      criterios_dx: 'Desnutrición o riesgo, cuando el consejo y la comida enriquecida no alcanzan. En el adulto mayor hospitalizado se ofrecen desde el ingreso y al alta.',
      laboratorio: 'Glucosa si tiene diabetes. Filtrado antes de elegir uno alto en proteína.',
      dx_diferencial: 'No son para quien come bien y solo quiere «energía», ni para tratar el cansancio.',
      tx_medico: 'Al menos 400 kcal y 30 g de proteína al día, entre comidas para no quitar el hambre. Mantenerlos un mes como mínimo. Preguntar cada mes si los toma, si le gustan y si sirven.',
      criterios_uci: 'El costo lo paga casi siempre la familia. Si no es posible, la comida enriquecida puede cubrir las mismas metas.',
      criterios_tips: 'Suspender cuando recupere el peso y coma lo suficiente, o si no los tolera ni le ayudan.',
      pronostico: 'Las fuentes parecen contradecirse. La Sociedad Americana de Geriatría aconseja evitarlos para la falta de apetito o la caquexia en general. En personas desnutridas, una revisión encontró 21 % menos muertes. Por eso se indican con diagnóstico, no por apetito bajo.',
      algoritmo: ['¿Hay desnutrición o riesgo confirmado?', 'Comida enriquecida primero', '400 kcal y 30 g de proteína al día', 'Entre comidas', 'Revisar en un mes', 'Continuar solo si sirve']
    },
    {
      nombre: 'Hospitalizado con varias enfermedades, y su alta', color: '#3d5a73',
      definicion: 'La persona internada en medicina interna come poco, ayuna por estudios y pierde músculo en días. Lo que se empieza ahí tiene que seguir en casa.',
      criterios_dx: 'Cribado al ingreso. Si hay riesgo, plan en las primeras 48 horas.',
      laboratorio: 'Fósforo, potasio y magnesio antes de alimentar a quien está en riesgo de realimentación. Filtrado para la proteína.',
      complementarios: 'Metas: 27 kcal/kg al día desde los 65 años y 1,2 a 1,5 g/kg de proteína; 0,8 g/kg con filtrado <30 sin diálisis. Con peso muy bajo, 30 kcal/kg, alcanzados despacio. Hay que cubrir al menos 75 %.',
      dx_diferencial: 'Un peso que sube 3 kg en dos días es agua, no nutrición.',
      tx_medico: 'Evitar ayunos repetidos. Ofrecer suplementos si come menos de lo previsto. Revisar interacciones entre fármacos y alimentos. Seguir la fuerza y la función, además del peso.',
      tx_intervencionista: 'Si no alcanza por boca: sonda antes que vía parenteral. Está en el tema de soporte nutricional.',
      criterios_uci: 'El enfermo grave tiene otras metas y otros tiempos: ver el tema de soporte nutricional.',
      criterios_trasplante: 'En el alta: diagnóstico, peso, plan de alimentación, suplemento con dosis y duración, y cita en un mes.',
      pronostico: 'Continuar el apoyo nutricional después del alta en mayores de 65 años reduce la mortalidad. Es lo que más se olvida en la nota de egreso.',
      algoritmo: ['Cribado al ingreso', 'Plan en 48 horas', 'Energía y proteína por peso y filtrado', 'Cubrir 75 % o más', 'Escribir el plan en el alta', 'Pesar en un mes']
    },
    {
      nombre: 'Riesgo de realimentación', color: '#8c2e3a',
      definicion: 'Caída del fósforo, y a veces de potasio y magnesio, con síntomas, en los días siguientes a volver a alimentar a quien llevaba tiempo sin comer.',
      fisiopatologia: 'Al llegar la glucosa sube la insulina, y los electrolitos entran a las células. La tiamina se gasta: por eso se da antes.',
      criterios_dx: 'En riesgo, con dos o más: pérdida de más de 10 % en 3 meses o desnutrición moderada a grave; 7 días o más casi sin comer; consumo problemático de alcohol; pérdidas digestivas. El síndrome exige comer ya la mitad de la meta, una caída del fósforo de 30 % en 72 horas y síntomas.',
      laboratorio: 'Fósforo, potasio y magnesio antes de empezar y durante los primeros 3 días, hasta que estén estables.',
      clinica: 'Debilidad, confusión, edema, arritmia o dificultad para respirar en los primeros días de alimentación.',
      dx_diferencial: 'Un fósforo bajo aislado, sin síntomas o antes de alimentar, no es el síndrome. También baja con sepsis, alcalosis y diuréticos.',
      tx_medico: 'Reponer electrolitos bajos. Si caen mucho, detener el aumento hasta estabilizarlos. Las dos guías difieren en el inicio: la australiana de 2025 empieza con la mitad o más de la meta y la alcanza en 24 a 72 horas, con vigilancia. NICE empieza con mucho menos. Sin laboratorio diario, conviene la opción lenta.',
      tx_farmacologico: 'Tiamina antes de la primera comida o de la glucosa, y por 7 a 10 días: 100 mg por vía intravenosa, o 100 a 300 mg al día por vía oral. Multivitamínico por 10 días.',
      criterios_trasplante: 'Riesgo alto: empezar en el hospital. La calculadora de riesgo está en el tema de soporte nutricional.',
      pronostico: 'El síndrome completo es raro. Dejar de alimentar por miedo a él hace más daño.',
      algoritmo: ['¿Dos o más factores?', 'Electrolitos basales', 'Tiamina primero', 'Alimentar con vigilancia', 'Electrolitos diarios por 3 días', 'Si caen: reponer y esperar']
    },
    {
      nombre: 'Sonda o vía parenteral: a quién sí y a quién no', color: '#5a4a7a',
      definicion: 'Son tratamientos médicos, no cuidados básicos. Se indican si hay una meta alcanzable y la persona los acepta.',
      criterios_dx: 'Adulto mayor con pronóstico razonable que no podrá comer por más de 3 días, o que comerá menos de la mitad de sus necesidades por más de 1 semana, a pesar de la ayuda.',
      laboratorio: 'Fósforo, potasio y magnesio, sobre todo los primeros 3 días. Reponer aunque la baja sea leve.',
      tx_medico: 'Primero la sonda; la vía parenteral, si el intestino no funciona. Subir de forma gradual en 3 días. Mantener algo por boca si es seguro.',
      tx_intervencionista: 'Sonda nasogástrica si se espera menos de 4 semanas. Gastrostomía si será más tiempo o no tolera la sonda.',
      criterios_tips: 'Demencia avanzada y fase terminal: no. No se amarra ni se seda a nadie para mantener una sonda.',
      criterios_trasplante: 'Nutriología y gastroenterología. Si hay duda sobre las metas: cuidados paliativos o geriatría.',
      pronostico: 'Conviene acordar desde el inicio cuándo se revisará si la sonda está ayudando.',
      algoritmo: ['¿Puede comer con ayuda?', '¿Hay una meta alcanzable?', '¿La persona lo acepta?', 'Intestino funcional: sonda', 'Más de 4 semanas: gastrostomía', 'Fijar fecha para revisar']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El tratamiento se juzga con la báscula, la fuerza y lo que la persona puede hacer. No con la albúmina.',
    parametros: [
      'Peso cada mes, con la misma báscula y sin zapatos',
      'Cuánto come: la mitad, tres cuartos o todo el plato',
      'Suplemento: si lo toma, si le gusta y si sirve, cada mes',
      'Fuerza de prensión, levantarse de la silla y actividades diarias',
      'Pantorrilla cada 3 a 6 meses, si no hay edema',
      'Fármacos, boca y ánimo en cada visita',
      'Cribado cada año cuando ya se recuperó'
    ],
    criterios_uci_general: 'Preguntar por dinero, compañía y número de comidas. La guía del IMSS pide registrar el peso cada mes y enviar a nutrición a todo adulto mayor.',
    criterios_tips_general: 'Cuando el tratamiento ya no puede mejorar la vida de la persona, la comida pasa a ser compañía y gusto, no una meta en calorías.',
    criterios_trasplante_general: 'Desnutrición grave, pérdida de más de 10 % sin causa clara, disfagia, riesgo de realimentación, o falta de respuesta en 3 meses.',
    prevencion: '<strong>Pesar en cada consulta</strong> es la prevención más barata. <strong>Boca y dentadura</strong> cada año. <strong>Revisar fármacos</strong> que quitan el hambre. <strong>No indicar dietas estrictas</strong> en la vejez sin una razón actual. <strong>Ejercicio de fuerza y proteína</strong> cuidan el músculo. <strong>Comer acompañado</strong>.'
  }
};

export const compCites = {
  'A quién buscar: el cribado': { epidemiologia: [11], factores_riesgo: [6, 10], criterios_dx: [7, 8], laboratorio: [2, 10], complementarios: [4, 5, 10], dx_diferencial: [1, 2], tx_medico: [7] },
  'Diagnóstico con los criterios GLIM': { definicion: [1, 2], epidemiologia: [2], criterios_dx: [1, 2], laboratorio: [2], complementarios: [3], dx_diferencial: [2], pronostico: [2] },
  'Gravedad y masa muscular': { criterios_dx: [1, 2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2], pronostico: [2] },
  'Pérdida de peso involuntaria: el estudio': { definicion: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], imagen: [6], tx_medico: [6], criterios_uci: [10], pronostico: [6] },
  'Estudio normal: observar sin olvidar': { epidemiologia: [6], criterios_dx: [6], laboratorio: [6], pronostico: [6] },
  'Con inflamación: enfermedad y caquexia': { definicion: [2, 6], fisiopatologia: [2, 8], criterios_dx: [2], laboratorio: [2], tx_medico: [7, 8], tx_farmacologico: [6], criterios_tips: [7], pronostico: [8] },
  'Sin inflamación: falta de comida o no poder comer': { definicion: [2], epidemiologia: [10], criterios_dx: [2, 3], laboratorio: [9], dx_diferencial: [1], tx_medico: [6, 7] },
  'Adulto mayor': { criterios_dx: [1, 7, 10], laboratorio: [7, 8], tx_medico: [7], criterios_uci: [10], criterios_tips: [7], criterios_trasplante: [10], pronostico: [7] },
  'Desnutrición con obesidad': { definicion: [2], criterios_dx: [2], laboratorio: [2], complementarios: [2], criterios_tips: [7] },
  'Primero, la comida': { criterios_dx: [7], laboratorio: [9], tx_medico: [7, 10], complementarios: [7], criterios_uci: [10], pronostico: [7, 10] },
  'Suplementos orales': { criterios_dx: [7, 8], laboratorio: [8], tx_medico: [7, 10], pronostico: [6, 7, 8] },
  'Hospitalizado con varias enfermedades, y su alta': { criterios_dx: [8], laboratorio: [8, 9], complementarios: [8], tx_medico: [8], tx_intervencionista: [8], pronostico: [8] },
  'Riesgo de realimentación': { definicion: [9], criterios_dx: [9], laboratorio: [9], clinica: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], pronostico: [9] },
  'Sonda o vía parenteral: a quién sí y a quién no': { definicion: [7], criterios_dx: [7], laboratorio: [7], tx_medico: [7], tx_intervencionista: [7], criterios_tips: [7] }
};

export const estigmasTitulo = 'Frases de consulta que cambian el plan';
export const estigmas = [
  { s: '«Me queda floja toda la ropa»', p: 'Pérdida de peso probable', desc: 'Pesar, buscar un peso previo y calcular el porcentaje.' },
  { s: '«Siempre he sido delgado»', p: 'Puede ser normal', desc: 'Peso estable y buena ingesta: falta la causa, no es desnutrición.' },
  { s: '«Bajé 12 kilos sin hacer nada»', p: 'Signo de alarma', desc: 'Estudiar, aunque tenga obesidad.' },
  { s: '«Casi no como porque vivo solo»', p: 'Causa tratable', desc: 'Compañía, apoyos sociales y comidas sencillas enriquecidas.' },
  { s: '«La albúmina salió baja, está desnutrido»', p: 'Conclusión equivocada', desc: 'Buscar inflamación, pérdida renal o hepatopatía. Aplicar GLIM.' },
  { s: '«Me quitaron la sal, el azúcar y la grasa»', p: 'Dieta que desnutre', desc: 'En el adulto mayor que adelgaza, retirar lo que no sea indispensable.' },
  { s: '«Lleva 10 días casi sin comer»', p: 'Riesgo de realimentación', desc: 'Electrolitos y tiamina antes de alimentar.' }
];

export const escalaRefs = {
  'Criterios GLIM: diagnóstico (calculadora disponible)': [1, 2, 3],
  'Criterios GLIM: gravedad (calculadora disponible)': [1, 2],
  'MUST': [4],
  'Pérdida de peso en porcentaje (calculadora disponible)': [6],
  'Metas de energía y proteína (calculadora disponible)': [7, 8]
};
export const escalaCalc = {
  'Criterios GLIM: diagnóstico (calculadora disponible)': 'glimDesnutricion',
  'Criterios GLIM: gravedad (calculadora disponible)': 'glimDesnutricion',
  'Pérdida de peso en porcentaje (calculadora disponible)': 'perdidaPeso',
  'Metas de energía y proteína (calculadora disponible)': 'metasNutricion'
};

export const compGroups = [
  { title: 'Encontrarla y nombrarla', items: ['A quién buscar: el cribado', 'Diagnóstico con los criterios GLIM', 'Gravedad y masa muscular'] },
  { title: 'Buscar la causa', items: ['Pérdida de peso involuntaria: el estudio', 'Estudio normal: observar sin olvidar', 'Con inflamación: enfermedad y caquexia', 'Sin inflamación: falta de comida o no poder comer'] },
  { title: 'Personas que se escapan', items: ['Adulto mayor', 'Desnutrición con obesidad'] },
  { title: 'Tratar', items: ['Primero, la comida', 'Suplementos orales', 'Hospitalizado con varias enfermedades, y su alta', 'Riesgo de realimentación', 'Sonda o vía parenteral: a quién sí y a quién no'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos: encontrar y nombrar la desnutrición, buscar su causa, reconocerla en quien no la aparenta y tratarla. El soporte del enfermo grave tiene su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  fisiopatologia: 'Por qué ocurre',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué buscar',
  criterios_dx: 'Cuándo pensarlo o confirmarlo',
  laboratorio: 'Laboratorio: qué sí y qué no',
  imagen: 'Imagen',
  complementarios: 'Medidas y puntajes',
  dx_diferencial: 'No confundir con',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos y vitaminas',
  tx_intervencionista: 'Sondas y accesos',
  criterios_uci: 'En la consulta de México',
  criterios_tips: 'Cuándo no insistir',
  criterios_trasplante: 'Cuándo derivar',
  pronostico: 'Pronóstico y errores comunes',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Cómo saber si funciona',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Se diagnostica con preguntas, báscula y cinta métrica. Primero el cribado; después, un dato del cuerpo más una causa. El laboratorio no confirma la desnutrición: ayuda a encontrar por qué ocurrió.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Evaluación' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Desnutrición', color: '#6b642e', target: 'definicion' },
  branches: [
    { title: 'Diagnosticar', sub: 'Cribado y GLIM', color: '#5a5a2e', target: 'diagnostico', leaves: [
      { title: 'Cribado', sub: 'MNA-SF o MUST', color: '#6b642e', target: 'complicaciones' },
      { title: 'Uno y uno', sub: 'Cuerpo más causa', color: '#5a5a2e', target: 'clasificacion' },
      { title: 'Gravedad', sub: 'Peso e índice', color: '#7a5a2e', target: 'clasificacion' }
    ] },
    { title: 'Buscar la causa', sub: 'La causa decide', color: '#8c5a2e', target: 'complicaciones', leaves: [
      { title: 'Con inflamación', sub: 'Cáncer, corazón, riñón', color: '#8c3a2e', target: 'complicaciones' },
      { title: 'Sin inflamación', sub: 'Dinero, ánimo, boca', color: '#4a6a7a', target: 'complicaciones' },
      { title: 'No aparece', sub: 'Observar 3 a 6 meses', color: '#6b5a4a', target: 'complicaciones' }
    ] },
    { title: 'Tratar', sub: 'De la comida a la sonda', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Comida', sub: 'Enriquecida, primero', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Suplemento', sub: '400 kcal y 30 g', color: '#2e6b6b', target: 'complicaciones' },
      { title: 'Realimentación', sub: 'Tiamina antes', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3, 6], laboratorio: [2, 6, 9], no_invasivos: [1, 2, 4, 5], imagen: [2, 6] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [7, 8, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const col = (x, titulo, color, lineas) => `
  <rect x="${x}" y="6" width="226" height="${50 + lineas.length * 22}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="6" width="226" height="5" rx="2" fill="${color}"/>
  <text x="${x + 14}" y="36" font-size="15" font-weight="700" fill="var(--ink)">${titulo}</text>
  ${lineas.map((l, i) => `<text x="${x + 14}" y="${62 + i * 22}" font-size="13.5" fill="var(--ink-dim)">${l}</text>`).join('')}`;
const franja = (y, nombre, a, b, color) => `
  <text x="6" y="${y + 15}" font-size="14" font-weight="700" fill="var(--ink)">${nombre}</text>
  <rect x="${170 + a * 5}" y="${y}" width="${(b - a) * 5}" height="20" rx="4" fill="${color}" opacity="0.85"/>
  <text x="${170 + b * 5 + 8}" y="${y + 15}" font-size="13.5" fill="var(--ink-dim)">${a} a ${b} %</text>`;

export const figuras = {
  'glim': {
    titulo: 'Uno del cuerpo y uno de la causa',
    fuente: 'Criterios GLIM 2019, actualización de 2025 y precisión sobre la ingesta de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="gl-title gl-desc">
      <title id="gl-title">Criterios GLIM de desnutrición</title>
      <desc id="gl-desc">Se necesita al menos un dato del cuerpo y al menos una causa. Cuerpo: perder más de 5 por ciento en 6 meses o más de 10 en más tiempo, índice de masa corporal menor de 20, o de 22 desde los 70 años, o poca masa muscular. Causa: comer la mitad o menos en la última semana, comer menos por más de dos semanas, síntomas digestivos graves, o inflamación aguda o crónica. Uno y uno: desnutrición.</desc>
      ${col(6, 'El cuerpo: uno', '#6b642e', ['Perdió más de 5 % en', '6 meses, o más de 10 %', 'en más tiempo', 'Índice menor de 20', '(de 22 desde los 70 años)', 'Poco músculo'])}
      ${col(248, 'La causa: una', '#8c5a2e', ['Comió la mitad o menos', 'la última semana', 'Come menos por más de', '2 semanas', 'Síntomas digestivos graves', 'Inflamación'])}
      ${caja(200, 60, 'Uno y uno: desnutrición', 'Después se gradúa por el peso perdido y el índice', ROJO)}
    </svg>`
  },
  'causas-perdida': {
    titulo: 'Qué hay detrás de una pérdida de peso después de los 65 años',
    fuente: 'Gaddey y Holder. Am Fam Physician 2021 (dibujo propio). Rangos de varios estudios.',
    html: `<svg viewBox="0 0 480 182" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Causas de pérdida de peso involuntaria en el adulto mayor</title>
      <desc id="cp-desc">Enfermedad digestiva benigna, 9 a 45 por ciento. Cáncer, 19 a 36 por ciento. Causa psicosocial, 9 a 24 por ciento. Endocrina, 4 a 11 por ciento. Sin causa encontrada, 6 a 28 por ciento.</desc>
      ${franja(8, 'Digestiva benigna', 9, 45, AMBAR)}
      ${franja(42, 'Cáncer', 19, 36, ROJO)}
      ${franja(76, 'Psicosocial', 9, 24, AZUL)}
      ${franja(110, 'Endocrina', 4, 11, VERDE)}
      ${franja(144, 'Sin causa', 6, 28, '#6b5a4a')}
    </svg>`
  },
  'escalera': {
    titulo: 'La escalera del tratamiento',
    fuente: 'Guías ESPEN 2022 y 2024 (dibujo propio). Para quien puede tragar con seguridad.',
    html: `<svg viewBox="0 0 480 258" role="img" aria-labelledby="es-title es-desc">
      <title id="es-title">Escalones del tratamiento nutricional</title>
      <desc id="es-desc">Primero, quitar lo que impide comer: fármacos, dientes, dietas estrictas y soledad. Segundo, comida enriquecida, colaciones y consejo de nutriología. Tercero, suplemento oral con al menos 400 kilocalorías y 30 gramos de proteína al día, por un mes. Cuarto, sonda o vía parenteral si no alcanza y hay una meta alcanzable.</desc>
      ${caja(6, 56, '1. Quitar lo que impide comer', 'Fármacos, dientes, dietas estrictas, soledad, dinero', VERDE)}
      ${caja(70, 56, '2. Comida enriquecida y colaciones', 'Con nutriología: 2 sesiones o más', VERDE)}
      ${caja(134, 56, '3. Suplemento oral', '400 kcal y 30 g de proteína al día, al menos 1 mes', AMBAR)}
      ${caja(198, 56, '4. Sonda o vía parenteral', 'Si no alcanza y hay una meta que se pueda lograr', ROJO)}
    </svg>`
  }
};
