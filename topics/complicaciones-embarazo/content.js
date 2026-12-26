// topics/complicaciones-embarazo/content.js - Complicaciones médicas del embarazo y cáncer ginecológico (Salud de la Mujer y Embarazo, módulo 139).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] ACOG Practice Bulletin 222 (2020), en Bibliografia/: criterios (cuadros 1 a 4), aspirina (tabla 1),
//       magnesio (tabla 2), antihipertensivos (tabla 3), momento del nacimiento, posparto y riesgo cardiovascular.
//   [2] CHAP, Tita 2022: tratar la hipertensión crónica leve con meta menor de 140/90 mejora el desenlace.
//   [3] Giannubilo 2024: HELLP y su diferencial con las demás microangiopatías del embarazo.
//   [4] Zarni 2025: hígado graso agudo del embarazo, criterios de Swansea y manejo.
//   [5] Ngan 2025, actualización FIGO: enfermedad trofoblástica gestacional y su neoplasia.
// Lo que el tema resuelve así:
//   - El eje es la decisión del internista: clasificar el trastorno hipertensivo, decidir magnesio y decidir el nacimiento.
//   - La preeclampsia ya no necesita proteinuria: los cinco criterios sin proteinuria de [1] abren el tema.
//   - El CHAP [2] cambió la meta de la hipertensión crónica leve, y eso contradice lo que enseñaban los textos previos.
//   - El HELLP se presenta junto a lo que lo imita: púrpura trombocitopénica trombótica, síndrome urémico hemolítico
//     atípico e hígado graso agudo [3,4], porque el error diagnóstico es el que mata.
//   - El componente oncológico es la enfermedad trofoblástica [5], que es el cáncer propio del embarazo.
//   - El tamizaje de mama y cérvix vive en `tamizaje-oncologico`, la diabetes gestacional en `diabetes-mellitus`
//     y el lupus del embarazo en `lupus-eritematoso-sistemico`: aquí solo se nombran.

export const meta = {
  id: 'complicaciones-embarazo',
  titulo: 'Complicaciones médicas del embarazo y cáncer ginecológico',
  accent: '#9a4f6a'
};

export const definicionText = `<p style="margin:0 0 14px;">Una embarazada con cifras altas de presión obliga a responder tres preguntas en ese orden: <strong>qué trastorno hipertensivo es</strong>, <strong>si lleva sulfato de magnesio</strong> y <strong>cuándo debe nacer</strong>. Todo lo demás se acomoda alrededor.</p>
<p style="margin:0 0 14px;">Hay cuatro categorías. <strong>Hipertensión crónica</strong> si las cifras altas ya estaban antes de la semana 20. <strong>Hipertensión gestacional</strong> si aparecen después de la 20 sin nada más. <strong>Preeclampsia</strong> si se suman proteinuria o daño de órgano, y <strong>eclampsia</strong> cuando hay convulsión. La preeclampsia <em>ya no requiere proteinuria</em>: plaquetas bajas, creatinina alta, transaminasas al doble, edema pulmonar o cefalea nueva que no cede bastan para nombrarla.</p>
<p style="margin:0;">El error que más cuesta no es clasificar mal sino <strong>confundir el HELLP con lo que lo imita</strong>: púrpura trombocitopénica trombótica, síndrome urémico hemolítico atípico e hígado graso agudo del embarazo. Los cuatro dan anemia, plaquetas bajas y daño de órgano, y el tratamiento de cada uno es distinto.</p>`;
export const definicionCite = [1, 3];

export const bibliografia = [
  'American College of Obstetricians and Gynecologists. Gestational hypertension and preeclampsia. ACOG Practice Bulletin No. 222. Obstet Gynecol. 2020;135(6):e237-e260. doi:10.1097/AOG.0000000000003891',
  'Tita AT, Szychowski JM, Boggess K, et al. Treatment for mild chronic hypertension during pregnancy. N Engl J Med. 2022;386(19):1781-1792. doi:10.1056/NEJMoa2201295',
  'Giannubilo SR, Marzioni D, Tossetta G, Montironi R, Meccariello ML, Ciavattini A. HELLP syndrome and differential diagnosis with other thrombotic microangiopathies in pregnancy. Diagnostics (Basel). 2024;14(4):352. doi:10.3390/diagnostics14040352',
  'Zarni S, Viegas A. Acute fatty liver in pregnancy: literature review. Cureus. 2025;17(10):e94576. doi:10.7759/cureus.94576',
  'Ngan HYS, Seckl MJ, Berkowitz RS, et al. Diagnosis and management of gestational trophoblastic disease: 2025 update. Int J Gynaecol Obstet. 2025;170(3):1-14. doi:10.1002/ijgo.70275'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sin datos de severidad',
      tituloB: 'Con datos de severidad',
      compensada: 'Presión de <strong>140 a 159 sobre 90 a 109 mmHg</strong> en dos tomas separadas al menos 4 horas, después de la semana 20. La paciente suele estar asintomática y el hallazgo es de consulta. Puede haber edema y aumento rápido de peso, que no son criterio.',
      descompensada: '<strong>Cefalea nueva que no cede al paracetamol</strong>, escotomas o visión borrosa, dolor epigástrico o en el hipocondrio derecho que no cede a analgésicos repetidos, disnea por edema pulmonar, o presión de 160 sobre 110 mmHg o más. Cualquiera de ellos cambia el manejo esa misma hora.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática con plaquetas', utilidad: 'Plaquetas <strong>menores de 100 000</strong> hacen el diagnóstico de preeclampsia con datos de severidad aunque no haya proteinuria. Por debajo de 30 000 hay que pensar en púrpura trombocitopénica trombótica, y la hemoglobina baja de 8 g/dL apunta a síndrome urémico hemolítico atípico más que a HELLP.' },
      { prueba: 'Creatinina sérica', utilidad: '<strong>Mayor de 1,1 mg/dL</strong> o el doble de la basal, sin otra nefropatía, es criterio de severidad. Por arriba de 2 mg/dL, o si sigue subiendo más de 72 horas después del parto, el cuadro deja de parecer HELLP y hay que buscar síndrome urémico hemolítico atípico.' },
      { prueba: 'Transaminasas', utilidad: 'AST o ALT <strong>al doble del límite superior normal</strong> es criterio de severidad; para el HELLP el umbral que se usa es mayor de 70 U/L. Un AST mayor de 2000 U/L anuncia mortalidad alta.' },
      { prueba: 'Deshidrogenasa láctica y frotis', utilidad: 'DHL <strong>mayor de 600 U/L</strong> con esquistocitos y haptoglobina baja confirma la hemólisis del HELLP. Valores mayores de 1000 U/L son comunes en el síndrome urémico hemolítico atípico y poco frecuentes en el HELLP.' },
      { prueba: 'Proteinuria', utilidad: '<strong>300 mg o más en 24 horas</strong>, cociente proteína sobre creatinina de 0,3 o más, o tira reactiva con 2 cruces cuando no hay nada mejor. Una vez establecido el diagnóstico no hace falta repetirla: su aumento no predice el desenlace ni cambia la conducta.' },
      { prueba: 'Glucosa, bilirrubina y tiempos de coagulación', utilidad: '<strong>Hipoglucemia con INR largo</strong> y transaminasas solo moderadas separan el hígado graso agudo del HELLP. La bilirrubina alta con amonio elevado apoya el mismo diagnóstico.' },
      { prueba: 'Ácido úrico', utilidad: 'Solo cuando hay duda diagnóstica, por ejemplo al valorar preeclampsia sobreagregada a hipertensión crónica. No forma parte de los criterios.' },
      { prueba: 'ADAMTS13', utilidad: 'Se pide cuando las plaquetas están por debajo de 70 000. Es la única prueba que descarta la púrpura trombocitopénica trombótica, y la muestra debe tomarse <strong>antes</strong> de infundir plasma.' }
    ],
    no_invasivos: [
      { metodo: 'Toma correcta de la presión', interpretacion: 'Brazalete de longitud 1,5 veces la circunferencia del brazo, paciente sentada tras 10 minutos de reposo, sin tabaco ni cafeína en los 30 minutos previos. Un brazalete pequeño inventa hipertensión.', cutoff: '140/90' },
      { metodo: 'Confirmación de la cifra severa', interpretacion: 'La cifra de 160 sobre 110 mmHg o más se confirma en minutos, no en 4 horas, y se trata si persiste 15 minutos o más.', cutoff: '15 min' },
      { metodo: 'Vigilancia fetal', interpretacion: 'Ultrasonido para crecimiento cada 3 a 4 semanas, líquido amniótico al menos una vez por semana y prueba sin estrés una a dos veces por semana en el manejo expectante.', cutoff: 'Semanal' },
      { metodo: 'Interrogatorio dirigido de severidad', interpretacion: 'Cefalea, cambios visuales, dolor epigástrico y disnea, preguntados en cada visita. Predicen complicaciones graves mejor que el empeoramiento del laboratorio.', cutoff: 'Cada visita' },
      { metodo: 'Cociente sFlt-1 sobre PlGF', interpretacion: 'Donde está disponible, un valor mayor de 85 antes de la semana 34 o mayor de 110 después apoya el origen hipertensivo de una microangiopatía y ayuda a descartar púrpura o síndrome urémico hemolítico.', cutoff: '85 / 110' }
    ],
    imagen: [
      { modalidad: 'Resonancia o tomografía de cráneo', hallazgos: 'No se pide en la eclampsia típica. Sí cuando la convulsión es focal, hay déficit neurológico, no cede al magnesio o se repite: busca síndrome de encefalopatía posterior reversible, hemorragia o trombosis venosa.' },
      { modalidad: 'Ultrasonido hepático', hallazgos: 'Ante dolor intenso del hipocondrio derecho con hipotensión y anemia: hematoma subcapsular hepático. La tomografía o la resonancia lo definen mejor.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Edema pulmonar, que por sí solo es criterio de severidad y motivo para terminar el embarazo.' },
      { modalidad: 'Ultrasonido pélvico', hallazgos: 'En la sospecha de mola: ausencia de partes fetales con placenta de aspecto quístico. La imagen clásica en panal de abeja casi no se ve ya, porque el diagnóstico se hace en el primer trimestre.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las cuatro categorías se separan por <strong>el momento en que aparecen las cifras altas</strong> y por lo que las acompaña. Antes de la semana 20: hipertensión crónica. Después de la 20 sin proteinuria ni daño de órgano: hipertensión gestacional, que progresa a preeclampsia hasta en la mitad de los casos, y más si aparece antes de la semana 32. Con proteinuria o con cualquiera de los cinco datos de laboratorio: preeclampsia. Con convulsión: eclampsia. Sobre una hipertensión crónica puede montarse una preeclampsia sobreagregada, que es la situación de peor pronóstico. <strong>La hipertensión gestacional con cifras en rango severo se maneja igual que la preeclampsia severa</strong>, aunque no haya proteinuria.',
    escalas: [
      { nombre: 'Clasificación del trastorno hipertensivo (calculadora disponible)', componentes: 'Semanas · cifras · proteinuria · plaquetas · creatinina · transaminasas · síntomas', formula: 'Reúne los criterios del cuadro 2 y los datos de severidad del cuadro 3 de la guía y devuelve la categoría.', interpretacion: 'Decide tres cosas a la vez: si se interna, si lleva magnesio y en qué semana debe nacer.' },
      { nombre: 'Elegibilidad de aspirina (calculadora disponible)', componentes: 'Factores de alto riesgo · factores de riesgo moderado · semanas', formula: 'Un factor de alto riesgo, o más de uno de riesgo moderado, indican aspirina de dosis baja.', interpretacion: '81 mg al día desde la semana 12 a la 28, idealmente antes de la 16, y hasta el nacimiento.' },
      { nombre: 'Sulfato de magnesio (calculadora disponible)', componentes: 'Vía · creatinina · diuresis · nivel sérico', formula: 'Carga de 4 a 6 g intravenosos en 20 a 30 minutos y mantenimiento de 1 a 2 g por hora, con ajuste si hay falla renal.', interpretacion: 'Devuelve también el nivel en que se pierde el reflejo patelar, el de paro respiratorio y la dosis de gluconato de calcio.' },
      { nombre: 'HELLP: clase de Mississippi (calculadora disponible)', componentes: 'Plaquetas · DHL · transaminasas · creatinina · hemoglobina', formula: 'Clase 1 con plaquetas de 50 000 o menos, clase 2 entre 50 000 y 100 000, clase 3 entre 100 000 y 150 000, siempre con DHL y transaminasas altas.', interpretacion: 'Además avisa cuando los números apuntan a púrpura trombocitopénica trombótica o a síndrome urémico hemolítico atípico en lugar de HELLP.' },
      { nombre: 'Puntaje FIGO de neoplasia trofoblástica (calculadora disponible)', componentes: 'Edad · embarazo previo · intervalo · hCG · tamaño · sitio y número de metástasis · quimioterapia previa', formula: 'Suma de ocho factores pronósticos de la Organización Mundial de la Salud, adoptada por FIGO.', interpretacion: 'Menos de 7 es bajo riesgo y se trata con un solo fármaco; 7 o más es alto riesgo y lleva esquema múltiple; 13 o más es riesgo ultraalto.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Las cuatro categorías', color: '#9a4f6a',
      definicion: 'Antes de cualquier tratamiento hay que poner nombre al cuadro, porque de ese nombre dependen el magnesio, el lugar de atención y la semana del nacimiento.',
      fisiopatologia: 'La preeclampsia nace de una placentación anormal: las arterias espirales no se remodelan, la perfusión uteroplacentaria cae y el trofoblasto libera factores antiangiogénicos, sobre todo sFlt-1 soluble y endoglina, que secuestran al factor de crecimiento endotelial vascular y al placentario. El endotelio materno deja de responder y aparecen hipertensión, proteinuria por endoteliosis glomerular y daño de varios órganos.',
      epidemiologia: 'La preeclampsia complica del <strong>2 al 8 %</strong> de los embarazos en el mundo y causa cerca del <strong>26 % de las muertes maternas en América Latina</strong>. La hipertensión crónica aparece en 2 % o más de los embarazos y multiplica por tres a cinco el riesgo de preeclampsia.',
      factores_riesgo: ['Preeclampsia en un embarazo previo', 'Embarazo múltiple', 'Hipertensión crónica', 'Diabetes tipo 1 o tipo 2', 'Nefropatía', 'Enfermedad autoinmune, como lupus o síndrome antifosfolípido', 'Primer embarazo', 'Edad de 35 años o más', 'Índice de masa corporal mayor de 30'],
      clinica: 'La mayoría de las pacientes llegan sin síntomas y con una cifra alta tomada en consulta. Los síntomas que importan son los de severidad, no el edema ni el aumento de peso.',
      criterios_dx: '<strong>Hipertensión crónica</strong>: cifras de 140 sobre 90 mmHg o más antes de la semana 20, o tratamiento antihipertensivo previo. <strong>Hipertensión gestacional</strong>: esas cifras después de la semana 20, en dos tomas separadas al menos 4 horas, sin proteinuria ni datos de severidad. <strong>Preeclampsia</strong>: lo anterior más proteinuria o cualquiera de los cinco criterios sin proteinuria. <strong>Eclampsia</strong>: convulsión que no se explica por otra cosa.',
      laboratorio: 'La evaluación inicial de toda cifra alta después de la semana 20: biometría con plaquetas, creatinina, DHL, AST, ALT y proteinuria. El ácido úrico solo si hay duda diagnóstica.',
      dx_diferencial: 'Hipertensión de bata blanca, hipertensión crónica no diagnosticada que se descubre tarde porque la presión baja de forma fisiológica en la primera mitad del embarazo, y feocromocitoma o coartación en la hipertensión que empieza joven y grave.',
      tx_medico: 'Clasificar decide el resto: hospitalización para toda paciente con datos de severidad, y manejo ambulatorio posible solo sin ellos y con vigilancia frecuente.',
      tx_farmacologico: 'La categoría no se trata con fármacos por sí misma. Los antihipertensivos entran por cifras severas o por hipertensión crónica, y el magnesio por datos de severidad o eclampsia.',
      criterios_uci: 'Edema pulmonar, evento vascular cerebral, infarto, eclampsia o coagulación intravascular diseminada.',
      criterios_tips: 'La hipertensión gestacional con cifras en rango severo se maneja como preeclampsia severa, sin esperar la proteinuria.',
      criterios_trasplante: 'Toda mujer con un trastorno hipertensivo del embarazo necesita seguimiento cardiovascular a largo plazo, no solo puerperal.',
      algoritmo: ['Cifra alta confirmada con técnica correcta', '¿Antes o después de la semana 20?', 'Antes: hipertensión crónica', 'Después: pedir proteinuria y laboratorio', '¿Proteinuria o daño de órgano?', 'Sí: preeclampsia. No: hipertensión gestacional']
    },
    {
      nombre: 'Preeclampsia sin proteinuria', color: '#8c2e3a',
      definicion: 'El cambio de criterio que más se olvida: desde hace años <strong>no hace falta proteinuria</strong> para diagnosticar preeclampsia. Esperarla retrasa el tratamiento.',
      fisiopatologia: 'La proteinuria es una manifestación más del daño endotelial, no su medida. La lesión renal, hepática, hematológica, pulmonar y neurológica pueden aparecer sin que el glomérulo filtre proteína en cantidad medible.',
      epidemiologia: 'Hasta uno de cada cinco casos de HELLP cursa <strong>sin hipertensión ni proteinuria</strong>, y en una serie británica el 38 % de las eclampsias no tenía hipertensión ni proteinuria documentadas antes de la convulsión.',
      factores_riesgo: ['Los mismos de la preeclampsia', 'Pedir solo tira reactiva y darla por negativa', 'Dar de alta a una paciente sintomática porque la proteinuria salió normal'],
      clinica: 'Cefalea nueva que no responde al paracetamol, escotomas, dolor epigástrico, disnea. La presión puede estar apenas elevada.',
      criterios_dx: 'Hipertensión de nueva aparición después de la semana 20 más <strong>cualquiera de estos cinco</strong>: plaquetas menores de 100 000; creatinina mayor de 1,1 mg/dL o el doble de la basal sin otra nefropatía; transaminasas al doble del límite normal; edema pulmonar; o cefalea nueva que no cede al paracetamol y sin otra explicación, o alteraciones visuales. El dolor persistente e intenso del hipocondrio derecho o del epigastrio, sin otra causa, cuenta como dato de severidad.',
      laboratorio: 'Los cinco criterios son de laboratorio o de imagen salvo los síntomas neurológicos. Por eso el laboratorio se pide siempre, aunque la tira reactiva sea negativa.',
      dx_diferencial: 'Trombocitopenia gestacional, que es leve y no se acompaña de hemólisis ni de daño hepático. Nefropatía previa con creatinina basal alta. Migraña, que no es nueva ni refractaria.',
      tx_medico: 'Con cualquiera de los cinco, la paciente se interna y se maneja como preeclampsia con datos de severidad.',
      tx_farmacologico: 'Sulfato de magnesio para prevenir la convulsión y antihipertensivos si la cifra es severa.',
      criterios_uci: 'Edema pulmonar o creatinina que sigue subiendo pese al nacimiento.',
      criterios_tips: 'Una cifra de 160 sobre 100 mmHg sin síntomas, sin proteinuria y sin laboratorio alterado no basta para llamarla preeclampsia con datos de severidad: así se definió en el ensayo CHAP.',
      criterios_trasplante: 'Documentar en el expediente cuál de los cinco criterios se cumplió: de eso dependerá la conducta del siguiente turno.',
      algoritmo: ['Hipertensión después de la semana 20', 'Tira reactiva negativa no cierra nada', 'Pedir plaquetas, creatinina y transaminasas', 'Preguntar cefalea, visión, epigastrio y disnea', 'Uno solo de los cinco basta', 'Internar y tratar como severa']
    },
    {
      nombre: 'Datos de severidad', color: '#8c2e3a',
      definicion: 'La lista que decide si la paciente nace esta semana o espera, y si lleva magnesio.',
      fisiopatologia: 'Cada dato marca un órgano ya dañado: cerebro, pulmón, hígado, riñón o médula. Su aparición indica que la enfermedad avanzó más allá del endotelio y que el único tratamiento definitivo, el nacimiento, se vuelve urgente.',
      epidemiologia: 'Sin profilaxis, la tasa de convulsión en la preeclampsia con datos de severidad es <strong>cuatro veces mayor</strong> que sin ellos, 4 por cada 200 frente a 1 por cada 200.',
      factores_riesgo: ['Inicio antes de la semana 34', 'Hipertensión crónica de base', 'Nefropatía o diabetes previas', 'Embarazo múltiple'],
      clinica: 'Cefalea refractaria, alteraciones visuales, dolor epigástrico o del hipocondrio derecho que no cede a analgésicos repetidos, disnea, estado mental alterado.',
      criterios_dx: 'Presión sistólica de 160 mmHg o más, o diastólica de 110 mmHg o más, confirmada en minutos; plaquetas menores de 100 000; transaminasas al doble del normal o dolor intenso persistente del hipocondrio derecho o del epigastrio sin otra causa; creatinina mayor de 1,1 mg/dL o el doble de la basal; edema pulmonar; cefalea nueva que no cede al paracetamol y sin otra explicación; alteraciones visuales. <strong>La restricción del crecimiento fetal ya no es dato de severidad.</strong>',
      laboratorio: 'Biometría, creatinina y transaminasas al menos semanales durante el manejo expectante, y antes si el cuadro empeora.',
      dx_diferencial: 'El dolor epigástrico también puede ser gastritis, colecistitis o pancreatitis, pero en una embarazada hipertensa se asume preeclampsia hasta demostrar lo contrario.',
      tx_medico: 'Hospitalización, vigilancia materna y fetal estrecha, y decisión sobre el nacimiento según la semana.',
      tx_farmacologico: 'Magnesio para la convulsión y antihipertensivo intravenoso u oral para la cifra severa, dentro de los primeros 30 a 60 minutos.',
      criterios_uci: 'Cualquiera de las condiciones del cuadro 4 de la guía: cifras severas que no responden, cefalea refractaria, déficit motor, evento vascular cerebral, infarto, HELLP, edema pulmonar, eclampsia o desprendimiento.',
      criterios_tips: 'Los síntomas predicen las complicaciones graves mejor que el empeoramiento del laboratorio: una paciente que refiere cefalea y escotomas es más peligrosa que una con plaquetas que bajaron un poco.',
      criterios_trasplante: 'Revalorar los datos de severidad en cada visita, porque la progresión desde la preeclampsia sin ellos puede ocurrir en días.',
      algoritmo: ['Revisar la lista completa en cada visita', 'Confirmar la cifra severa en minutos', 'Tratar en 30 a 60 minutos', 'Iniciar magnesio', '¿34 semanas o más?', 'Sí: nacer. No: valorar manejo expectante']
    },
    {
      nombre: 'Hipertensión gestacional', color: '#a8562a',
      definicion: 'Cifras altas después de la semana 20 sin proteinuria ni daño de órgano. No es un diagnóstico tranquilizador: es una preeclampsia que todavía no se declara.',
      fisiopatologia: 'Comparte el mecanismo placentario de la preeclampsia. El fenotipo sin proteinuria refleja un punto más temprano del mismo proceso, no una enfermedad distinta.',
      epidemiologia: 'Hasta la <strong>mitad</strong> de las pacientes progresan a preeclampsia, con más probabilidad si el diagnóstico se hizo antes de la semana 32. La progresión suele tardar de 1 a 3 semanas, mientras que desde una preeclampsia sin datos de severidad puede ocurrir en días.',
      factores_riesgo: ['Diagnóstico antes de la semana 32', 'Obesidad', 'Primer embarazo', 'Antecedente familiar'],
      clinica: 'Asintomática por definición. El seguimiento consiste en buscar lo que la convierte en preeclampsia.',
      criterios_dx: 'Presión de 140 sobre 90 mmHg o más en dos tomas separadas al menos 4 horas, después de la semana 20, en una mujer previamente normotensa, sin proteinuria y sin datos de severidad.',
      laboratorio: 'Plaquetas, creatinina y transaminasas cada semana, y además proteinuria semanal, que es lo que la distingue del seguimiento de la preeclampsia ya establecida.',
      dx_diferencial: 'Hipertensión crónica enmascarada por el descenso fisiológico de la presión en el segundo trimestre, que se revela después de la semana 20 y se confirma cuando persiste más allá de las 12 semanas posparto.',
      tx_medico: 'Manejo ambulatorio posible, con al menos una visita presencial por semana, ultrasonido de crecimiento cada 3 a 4 semanas, líquido amniótico semanal y prueba sin estrés una a dos veces por semana.',
      tx_farmacologico: 'No se tratan las cifras no severas en la hipertensión gestacional. Si llega a rango severo, se trata como preeclampsia severa, con antihipertensivo y magnesio.',
      criterios_uci: 'Aparición de cualquier dato de severidad.',
      criterios_tips: 'El aumento de la proteinuria durante el seguimiento no predice el desenlace perinatal y no debe cambiar la conducta: una vez hecho el diagnóstico de preeclampsia, no hace falta volver a cuantificarla.',
      criterios_trasplante: 'Nacimiento a las 37 semanas 0 días, no antes, si no aparece nada más.',
      algoritmo: ['Confirmar cifras en dos tomas', 'Descartar proteinuria y daño de órgano', 'Vigilancia semanal materna y fetal', 'Educar sobre síntomas de alarma', '¿Aparece severidad?', 'No: nacer a las 37 semanas']
    },
    {
      nombre: 'Hipertensión crónica: lo que cambió el CHAP', color: '#2e5c7a',
      definicion: 'Durante años se dejaba sin tratar la hipertensión crónica leve del embarazo por miedo a restringir el crecimiento fetal. Un ensayo de 2022 mostró que tratarla es mejor.',
      fisiopatologia: 'Bajar la presión reduce la sobrecarga del ventrículo izquierdo y el riesgo de crisis hipertensiva sin comprometer el flujo uteroplacentario en el rango de cifras leves, que es lo que se temía.',
      epidemiologia: 'En el ensayo CHAP, con <strong>2408 mujeres</strong> con hipertensión crónica leve y feto único antes de la semana 23, el desenlace primario compuesto ocurrió en <strong>30,2 % con tratamiento frente a 37,0 % sin él</strong> (riesgo relativo ajustado 0,82; intervalo de confianza del 95 % de 0,74 a 0,92). El número necesario a tratar fue de <strong>14,7</strong>. El peso menor del percentil 10 fue de 11,2 % frente a 10,4 %, sin diferencia.',
      factores_riesgo: ['Hipertensión crónica previa al embarazo', 'Obesidad, presente en más de dos tercios de las participantes del ensayo', 'Diabetes mellitus', 'Suspender el antihipertensivo al saberse embarazada'],
      clinica: 'Cifras altas antes de la semana 20 o tratamiento antihipertensivo previo. Lo relevante en consulta es detectar la preeclampsia sobreagregada, que es la complicación temida.',
      criterios_dx: 'Presión de 140 sobre 90 mmHg o más en dos ocasiones separadas al menos 4 horas antes de la semana 20, o hipertensión ya conocida. Se llama <strong>leve</strong> cuando es menor de 160 sobre 110 mmHg, que es el 70 a 80 % de los casos.',
      laboratorio: 'Creatinina, proteinuria y plaquetas basales al inicio del embarazo: sirven de comparación cuando después haya que decidir si hay preeclampsia sobreagregada.',
      dx_diferencial: 'Hipertensión secundaria, que se excluyó del ensayo y obliga a un abordaje propio. La preeclampsia sobreagregada se distingue por el deterioro de laboratorio o la aparición de síntomas, no por la cifra sola.',
      tx_medico: 'Meta de presión <strong>menor de 140 sobre 90 mmHg</strong>, incluida la continuación del tratamiento que la paciente ya tomaba. Vigilancia de crecimiento fetal.',
      tx_farmacologico: 'Primera línea en el ensayo: <strong>labetalol</strong>, usado en 61,7 % de las pacientes, y <strong>nifedipino de liberación prolongada</strong>, en 35,6 %. También se aceptaron amlodipino y metildopa por preferencia de la paciente. Se sube la dosis de uno antes de agregar el segundo. Aspirina de dosis baja en paralelo, porque la hipertensión crónica es por sí sola un factor de alto riesgo.',
      criterios_uci: 'Crisis hipertensiva, edema pulmonar o preeclampsia sobreagregada con datos de severidad.',
      criterios_tips: 'Los inhibidores de la enzima convertidora de angiotensina y los antagonistas del receptor de angiotensina no se usan en el embarazo. Si la paciente llega tomándolos, se cambian, no se suspenden sin sustituto.',
      criterios_trasplante: 'Seguimiento posparto estrecho: la hipertensión crónica no desaparece con el nacimiento y el riesgo cardiovascular posterior es alto.',
      algoritmo: ['Hipertensión antes de la semana 20', '¿Menor de 160/110?', 'Sí: tratar con meta menor de 140/90', 'Labetalol o nifedipino de liberación prolongada', 'Agregar aspirina 81 mg', 'Vigilar preeclampsia sobreagregada']
    },
    {
      nombre: 'Aspirina: a quién y cuándo', color: '#3f6b52',
      definicion: 'La única intervención preventiva con evidencia sólida. Se indica por factores de riesgo de la historia clínica, no por estudios especiales.',
      fisiopatologia: 'A dosis bajas, la aspirina inhibe de forma preferente el tromboxano A2 plaquetario y deja relativamente intacta la prostaciclina endotelial, corrigiendo en parte el desequilibrio que favorece la vasoconstricción y la agregación en la placenta.',
      epidemiologia: 'En un metaanálisis de 45 ensayos, iniciarla <strong>antes de la semana 16</strong> redujo la preeclampsia severa (riesgo relativo 0,47; intervalo de 0,26 a 0,83) y la restricción del crecimiento (0,56; de 0,44 a 0,70). Un ensayo con 150 mg al día desde las semanas 11 a 14 redujo la preeclampsia pretérmino de 4,3 % a 1,6 %.',
      factores_riesgo: ['Alto riesgo: preeclampsia previa, embarazo múltiple, hipertensión crónica, diabetes tipo 1 o 2, nefropatía, enfermedad autoinmune', 'Riesgo moderado: primer embarazo, obesidad, antecedente familiar en madre o hermana, edad de 35 años o más, características sociodemográficas, bajo peso al nacer propio o desenlace adverso previo, intervalo mayor de 10 años entre embarazos'],
      clinica: 'Se decide en la primera consulta prenatal, revisando la historia. No hace falta Doppler de arterias uterinas para indicarla.',
      criterios_dx: 'Se recomienda con <strong>un solo factor de alto riesgo</strong>, y se considera con <strong>más de uno de riesgo moderado</strong>. Con un embarazo previo de término sin complicaciones y nada más, no se indica.',
      laboratorio: 'No requiere ninguno. La indicación es clínica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Se mantiene hasta el nacimiento. No contraindica la anestesia neuroaxial.',
      tx_farmacologico: '<strong>81 mg al día</strong>, iniciados entre la semana 12 y la 28, idealmente antes de la 16, y continuados hasta el parto. La metformina, el sildenafil y las estatinas con esta indicación siguen siendo experimentales y no se usan fuera de un ensayo.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El reposo en cama no previene nada y no debe indicarse de rutina.',
      criterios_trasplante: 'Anotar en el expediente por qué se indicó: el factor que la justificó suele ser el mismo que obliga a vigilancia estrecha.',
      algoritmo: ['Primera consulta prenatal', 'Revisar factores de alto riesgo', '¿Alguno?', 'Sí: aspirina 81 mg', 'No: contar los de riesgo moderado', 'Más de uno: considerarla igual']
    },
    {
      nombre: 'Crisis hipertensiva del embarazo', color: '#8c2e3a',
      definicion: 'Presión de 160 sobre 110 mmHg o más que persiste 15 minutos o más. Es una urgencia con reloj: el objetivo es tratarla dentro de los primeros 30 a 60 minutos.',
      fisiopatologia: 'El objetivo no es normalizar la presión sino evitar la hemorragia cerebral, el infarto, el edema agudo pulmonar y la lesión renal. La autorregulación cerebral se pierde por encima de ese umbral.',
      epidemiologia: 'El evento vascular cerebral y la eclampsia del puerperio suelen avisar: la mayoría de las pacientes tienen síntomas durante horas o días antes de presentarse.',
      factores_riesgo: ['Preeclampsia con datos de severidad', 'Hipertensión crónica mal controlada', 'Puerperio inmediato', 'Suspensión del antihipertensivo al alta'],
      clinica: 'Cefalea intensa, visión borrosa, dolor torácico o disnea. También puede ser asintomática y detectarse en una toma de rutina.',
      criterios_dx: 'Sistólica de 160 mmHg o más, diastólica de 110 mmHg o más, o ambas, <strong>confirmadas como persistentes a los 15 minutos</strong>. No se espera a repetir la toma a las 4 horas, como sí se hace para diagnosticar hipertensión no severa.',
      laboratorio: 'El mismo panel de severidad: plaquetas, creatinina, transaminasas y DHL. No retrasan el tratamiento.',
      dx_diferencial: 'Dolor, ansiedad y vejiga llena elevan la presión de forma transitoria. Hay que confirmar con técnica correcta, pero sin perder los primeros minutos.',
      tx_medico: 'Vía intravenosa, monitorización materna y fetal, y tratamiento en la primera hora. Puede empezarse por vía oral si no hay acceso venoso.',
      tx_farmacologico: 'Tres opciones equivalentes. <strong>Labetalol</strong>: 10 a 20 mg intravenosos, luego 20 a 80 mg cada 10 a 30 minutos hasta un acumulado de 300 mg, o infusión de 1 a 2 mg por minuto; inicio en 1 a 2 minutos; se evita en asma, cardiopatía descompensada, bloqueo y bradicardia. <strong>Hidralazina</strong>: 5 mg intravenosos o intramusculares, luego 5 a 10 mg cada 20 a 40 minutos hasta 20 mg, o infusión de 0,5 a 10 mg por hora; inicio en 10 a 20 minutos; más hipotensión y cefalea que las otras. <strong>Nifedipino de liberación inmediata</strong>: 10 a 20 mg por vía oral, repetible a los 20 minutos, luego 10 a 20 mg cada 2 a 6 horas, máximo 180 mg al día; inicio en 5 a 10 minutos. Para continuar: labetalol oral 200 mg cada 12 horas, hasta 800 mg cada 8 a 12 horas, con un máximo de 2400 mg al día.',
      criterios_uci: 'Edema pulmonar, déficit neurológico, dolor torácico o cifras que no responden a dosis plenas.',
      criterios_tips: 'En el puerperio, los antiinflamatorios no esteroideos se siguen prefiriendo a los opioides: en una comparación con paracetamol, el ibuprofeno no prolongó la duración de las cifras severas.',
      criterios_trasplante: 'Al alta, instrucciones escritas sobre los síntomas que obligan a volver: la mayoría de las eclampsias del puerperio los tuvieron antes.',
      algoritmo: ['Cifra severa en consultorio o piso', 'Repetir a los 15 minutos', 'Persiste: tratar ya', 'Labetalol, hidralazina o nifedipino', 'Meta: salir del rango severo', 'Iniciar magnesio si hay preeclampsia']
    },
    {
      nombre: 'Sulfato de magnesio', color: '#5a4a7a',
      definicion: 'El fármaco que previene y trata la convulsión. No es un antihipertensivo y no sustituye al tratamiento de la presión.',
      fisiopatologia: 'Actúa como relajante del músculo liso y modulador de la excitabilidad neuronal. Sus efectos adversos graves, depresión respiratoria y paro cardiaco, derivan de la misma acción.',
      epidemiologia: 'En el estudio Magpie, con 10 110 participantes, el magnesio <strong>redujo a menos de la mitad</strong> la tasa de convulsión. En la revisión sistemática que lo incluye, el riesgo relativo de eclampsia fue de 0,41 (intervalo de 0,29 a 0,58) y el de desprendimiento placentario de 0,64. El número necesario a tratar es de <strong>129 en pacientes asintomáticas y 36 en sintomáticas</strong>.',
      factores_riesgo: ['Falla renal, que eleva los niveles con rapidez', 'Oliguria menor de 30 mL por hora durante más de 4 horas', 'Índice de masa corporal mayor de 35, en quienes el nivel puede quedar bajo hasta 18 horas', 'No vigilar reflejos ni diuresis'],
      clinica: 'Los efectos adversos esperables son bochornos, náusea y somnolencia, referidos por una de cada cuatro pacientes. La pérdida del reflejo patelar es el primer signo de toxicidad.',
      criterios_dx: 'Se indica en la <strong>hipertensión gestacional con datos de severidad, la preeclampsia con datos de severidad y la eclampsia</strong>. En la preeclampsia sin datos de severidad no hay consenso y la decisión es del médico o de la institución: dos ensayos pequeños, con 357 pacientes en total, no encontraron ningún caso de eclampsia en el grupo placebo.',
      laboratorio: 'Creatinina al inicio. Si hay disfunción renal, niveles séricos cada 4 horas; por arriba de 9,6 mg/dL se suspende la infusión y se mide cada 2 horas, y se reinicia a menor velocidad cuando baja de 8,4 mg/dL.',
      dx_diferencial: 'La fenitoína, el diazepam y el nimodipino son <strong>inferiores</strong> al magnesio. Solo se justifican cuando el magnesio está contraindicado o no hay: miastenia grave, hipocalcemia, falla renal moderada o grave, isquemia cardiaca, bloqueo o miocarditis.',
      tx_medico: 'Vigilar en cada visita: reflejos osteotendinosos, frecuencia respiratoria y diuresis horaria. Mientras haya reflejo patelar, la toxicidad grave es improbable.',
      tx_farmacologico: 'Esquema habitual: carga de <strong>4 a 6 g intravenosos en 20 a 30 minutos</strong> y mantenimiento de <strong>1 a 2 g por hora</strong>, continuado 24 horas después del parto. Sin acceso venoso: 10 g intramusculares de carga, 5 g en cada glúteo, y luego 5 g cada 4 horas, mezclados con 1 mL de lidocaína al 2 % porque la inyección duele. Con creatinina de 1,0 a 1,5 mg/dL u oliguria: misma carga y mantenimiento de <strong>solo 1 g por hora</strong>. Si la convulsión se repite, 2 a 4 g más en 5 minutos. Antídoto: <strong>gluconato de calcio al 10 %, 10 mL intravenosos en 3 minutos</strong>, con furosemida para acelerar la excreción urinaria.',
      criterios_uci: 'Frecuencia respiratoria baja, pérdida de reflejos con nivel alto, o necesidad de intubación.',
      criterios_tips: 'Los niveles de toxicidad: el reflejo patelar se pierde por arriba de 9 mg/dL, la parálisis respiratoria aparece por arriba de 12 mg/dL y el paro cardiaco por arriba de 30 mg/dL. El rango terapéutico citado, de 5 a 9 mg/dL, es discutible: hay convulsiones con niveles terapéuticos y ensayos que redujeron la eclampsia con infusiones de 1 g por hora y niveles subterapéuticos.',
      criterios_trasplante: 'En cesárea programada, la infusión se inicia antes de la cirugía y <strong>no se suspende durante ella</strong>: la vida media es de 5 horas, así que interrumpirla baja poco el nivel y sí aumenta el riesgo de convulsión.',
      algoritmo: ['Indicación: severidad o eclampsia', 'Carga 4 a 6 g en 20 a 30 min', 'Mantenimiento 1 a 2 g por hora', 'Revisar creatinina y diuresis', 'Vigilar reflejo patelar', '24 horas después del parto se suspende']
    },
    {
      nombre: 'Eclampsia', color: '#8c2e3a',
      definicion: 'Convulsión tónico-clónica, focal o multifocal en una embarazada o puérpera, sin otra causa que la explique. Es un diagnóstico clínico y una urgencia.',
      fisiopatologia: 'La pérdida de la autorregulación cerebral y el edema vasogénico producen el mismo patrón del síndrome de encefalopatía posterior reversible. Hasta en una cuarta parte de las pacientes queda pérdida de sustancia blanca visible en resonancia años después.',
      epidemiologia: 'Del <strong>78 al 83 %</strong> de las pacientes tienen signos premonitorios, pero del <strong>20 al 38 %</strong> no presentan los signos clásicos de preeclampsia antes de la convulsión, y en una serie británica el 38 % no tenía hipertensión ni proteinuria documentadas.',
      factores_riesgo: ['Preeclampsia con datos de severidad no tratada', 'Cefalea refractaria y alteraciones visuales', 'Puerperio, sobre todo las primeras 48 horas', 'Falta de control prenatal'],
      clinica: 'Cefalea intensa, visión borrosa, fotofobia, hiperreflexia y dolor epigástrico preceden a la convulsión. Durante la crisis hay desaceleraciones prolongadas de la frecuencia cardiaca fetal, y después taquicardia y variabilidad disminuida, que se corrigen al estabilizar a la madre.',
      criterios_dx: 'Convulsión de nueva aparición en el contexto de un trastorno hipertensivo del embarazo, sin otra causa. No requiere proteinuria ni hipertensión previas documentadas.',
      laboratorio: 'El panel de severidad completo tras estabilizar. No se espera a ningún resultado para dar magnesio.',
      dx_diferencial: 'Epilepsia previa, síndrome de encefalopatía posterior reversible por otra causa, síndrome de vasoconstricción cerebral reversible, hemorragia, trombosis venosa cerebral, hipoglucemia e intoxicación. La convulsión focal, el déficit persistente o la que no cede obligan a imagen.',
      tx_medico: 'Primero lo básico: pedir ayuda, evitar que se lesione, decúbito lateral, prevenir la broncoaspiración, oxígeno y vigilar signos vitales con oximetría. <strong>Solo después</strong> se piensa en el magnesio. La mayoría de las convulsiones ceden solas. El nacimiento se decide una vez estabilizada la madre, nunca durante la crisis, porque el trazo fetal suele normalizarse al reanimarla.',
      tx_farmacologico: 'Magnesio con el esquema habitual; no sirve para detener la convulsión en curso sino para prevenir la siguiente. Si se repite, 2 a 4 g intravenosos en 5 minutos. Refractaria, es decir que sigue convulsionando a los 20 minutos del bolo o con más de dos recurrencias: amobarbital sódico 250 mg intravenosos en 3 minutos, tiopental o fenitoína 1250 mg a 50 mg por minuto, con intubación y terapia intensiva. Para la paciente muy agitada, clonazepam 1 mg, diazepam 10 mg o midazolam, con cautela porque inhiben los reflejos laríngeos.',
      criterios_uci: 'Convulsión refractaria, necesidad de intubación o déficit neurológico persistente.',
      criterios_tips: '<strong>La eclampsia no es por sí sola indicación de cesárea.</strong> Una vez estabilizada la paciente, la vía se decide por semanas, presentación y condiciones cervicales. Por debajo de 30 semanas con cérvix desfavorable y sin trabajo de parto, la cesárea suele ser preferible.',
      criterios_trasplante: 'Imagen de cráneo en la refractaria: la mayoría de esos casos tienen hallazgos anormales.',
      algoritmo: ['Pedir ayuda y proteger a la paciente', 'Decúbito lateral y oxígeno', 'Magnesio: carga y mantenimiento', 'Controlar la presión', 'Estabilizar antes de pensar en el nacimiento', 'Imagen solo si es atípica o refractaria']
    },
    {
      nombre: 'Cuándo nacer', color: '#a8562a',
      definicion: 'El nacimiento es el único tratamiento definitivo. La decisión equilibra el riesgo materno de seguir embarazada contra el riesgo neonatal de nacer antes de tiempo.',
      fisiopatologia: 'Mientras la placenta siga ahí, la cascada antiangiogénica continúa. Por eso ningún tratamiento revierte la enfermedad y la mejoría llega después del alumbramiento.',
      epidemiologia: 'En el ensayo HYPITAT, inducir después de la semana 36 en hipertensión gestacional o preeclampsia sin datos de severidad redujo el desenlace materno adverso compuesto (riesgo relativo 0,71; intervalo de 0,59 a 0,86), sin aumentar las complicaciones neonatales ni las cesáreas. El manejo expectante de la preeclampsia severa temprana prolonga el embarazo de <strong>1 a 2 semanas</strong>.',
      factores_riesgo: ['Diagnóstico antes de la semana 34', 'Recursos neonatales limitados, donde el beneficio del manejo expectante desaparece', 'Falta de adherencia a la vigilancia'],
      clinica: 'La decisión se revisa cada día: cualquiera de las condiciones que impiden el manejo expectante obliga a terminar el embarazo tras estabilizar a la madre.',
      criterios_dx: 'Hipertensión gestacional o preeclampsia <strong>sin</strong> datos de severidad: nacer a las <strong>37 semanas 0 días</strong>. <strong>Con</strong> datos de severidad: nacer a partir de las <strong>34 semanas 0 días</strong>, tras estabilizar o con trabajo de parto o ruptura de membranas. Antes de la 34: manejo expectante posible solo con criterios estrictos, en un centro con recursos, y nunca cuando no se espera supervivencia neonatal.',
      laboratorio: 'Biometría con plaquetas, transaminasas y creatinina en serie durante el manejo expectante.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Corticoides para maduración pulmonar si el nacimiento se anticipa antes de la semana 34, pero <strong>sin retrasar el nacimiento</strong> en el pretérmino tardío para completarlos. El deterioro materno o fetal puede impedir terminar el esquema.',
      tx_farmacologico: 'Magnesio durante el trabajo de parto y 24 horas después, y antihipertensivos según la cifra.',
      criterios_uci: 'Las condiciones del cuadro 4: cifras severas que no responden, cefalea refractaria, dolor epigástrico que no cede, alteraciones visuales o déficit motor, evento vascular cerebral, infarto, HELLP, disfunción renal nueva o que empeora, edema pulmonar, eclampsia, sospecha de desprendimiento o sangrado sin placenta previa. Del lado fetal: prueba anormal, muerte fetal, feto sin expectativa de supervivencia o flujo diastólico reverso persistente en la arteria umbilical.',
      criterios_tips: 'La vía de nacimiento se decide por criterios obstétricos. La cesárea llega a 97 % por debajo de la semana 28 y a 65 % entre las 28 y las 32, pero eso describe lo que ocurre, no lo que debe indicarse: la inducción es razonable incluso en la preeclampsia severa lejos del término.',
      criterios_trasplante: 'La anestesia neuroaxial se considera aceptable con plaquetas de <strong>70 000 o más</strong>, si son estables, no hay otra coagulopatía ni antiagregantes ni anticoagulantes, y la función plaquetaria es normal. El riesgo de hematoma epidural es entonces menor de 0,2 %.',
      algoritmo: ['Clasificar severidad', 'Sin severidad: 37 semanas', 'Con severidad y 34 semanas o más: nacer', 'Menos de 34: ¿criterios estrictos y centro con recursos?', 'Sí: expectante con vigilancia diaria', 'Cualquier criterio del cuadro 4: nacer']
    },
    {
      nombre: 'Síndrome de HELLP', color: '#5a4a7a',
      definicion: 'Hemólisis, enzimas hepáticas elevadas y plaquetas bajas. Pertenece al espectro de la preeclampsia, pero es la única de sus formas con hemólisis microangiopática.',
      fisiopatologia: 'El mismo origen placentario de la preeclampsia, con una respuesta inflamatoria hepática excesiva y una activación de la coagulación mayor. La fragmentación de los eritrocitos al pasar por el endotelio dañado produce la hemólisis, y las plaquetas se consumen al adherirse a ese endotelio.',
      epidemiologia: 'Complica del <strong>0,1 al 0,2 %</strong> de los embarazos y del 10 al 20 % de las preeclampsias con datos de severidad. El <strong>69 % se presenta antes del parto y el 31 % después</strong>, casi siempre en las primeras 48 horas. Del 10 al 20 % cursa <strong>sin hipertensión ni proteinuria</strong>. Las pacientes suelen ser mayores y multíparas.',
      factores_riesgo: ['Preeclampsia con datos de severidad', 'Multiparidad', 'Edad materna mayor', 'Antecedente de HELLP', 'Aumento rápido de peso y edema generalizado, que preceden a cerca de la mitad de los casos'],
      clinica: 'Dolor epigástrico o del hipocondrio derecho, náusea y vómito. El malestar precede al cuadro durante días y se parece a un síndrome viral. Del 30 al 60 % tienen cefalea y cerca del 20 % escotomas. Los síntomas empeoran de noche.',
      criterios_dx: 'Los tres componentes juntos: <strong>hemólisis</strong> con frotis alterado, bilirrubina total de 1,2 mg/dL o más, o DHL mayor de 600 U/L; <strong>AST o ALT mayores de 70 U/L</strong>; y <strong>plaquetas menores de 100 000</strong>. Las formas parciales, que cumplen solo uno o dos componentes, dan menos síntomas y menos complicaciones, pero pueden evolucionar a la forma completa.',
      laboratorio: 'Muestreo cada <strong>12 horas</strong>: biometría con plaquetas, frotis, AST y ALT, DHL, bilirrubina, creatinina, glucosa y haptoglobina si está disponible. La hemoglobinemia y la hemoglobinuria macroscópica se ven en 10 % de los casos.',
      dx_diferencial: 'Púrpura trombocitopénica trombótica, síndrome urémico hemolítico atípico, hígado graso agudo del embarazo, hepatitis viral, síndrome antifosfolípido catastrófico y crisis renal esclerodérmica. Es el diferencial que decide el tratamiento.',
      tx_medico: 'Traslado a un centro de segundo o tercer nivel con terapia intensiva de adultos y neonatal, vigilancia semiintensiva y nacimiento. Se prefiere la vía vaginal en trabajo de parto, con membranas rotas o con feto en presentación cefálica. Tras la cesárea, algunos autores dejan un drenaje pélvico 48 horas por el riesgo de hematoma subfascial.',
      tx_farmacologico: 'Magnesio a cualquier edad gestacional, también por neuroprotección fetal entre las semanas 24 y 32, y antihipertensivos si la presión pasa de 160 sobre 110 mmHg. <strong>Los corticoides a dosis altas no cambian la mortalidad ni la morbilidad</strong>: en una revisión Cochrane de 11 ensayos con 550 mujeres, el único efecto demostrado fue el aumento del conteo plaquetario. Se usan para maduración pulmonar fetal antes de la semana 34, no para tratar el síndrome.',
      criterios_uci: 'Sepsis, edema pulmonar, hipertensión que no responde, anuria, convulsiones repetidas, sangrado masivo con coagulación intravascular diseminada, disfunción neurológica que requiere ventilación o abdomen crítico.',
      criterios_tips: 'La transfusión profiláctica de plaquetas no hace falta por arriba de 50 000 sin sangrado. Por debajo de 20 000 se transfunde antes del parto vaginal, y algunos autores llevan a 50 000 antes de una cesárea.',
      criterios_trasplante: 'Vigilancia al menos 48 horas después del parto: el síndrome alcanza su máxima intensidad en los dos primeros días y el nadir de plaquetas ocurre a las 23 horas de media.',
      algoritmo: ['Dolor epigástrico en embarazada', 'Pedir plaquetas, DHL, AST, ALT y frotis', '¿Los tres componentes?', 'Internar y dar magnesio', 'Controlar la presión', 'Nacimiento tras estabilizar']
    },
    {
      nombre: 'HELLP: curso y recurrencia', color: '#5a4a7a',
      definicion: 'Lo que pasa después del diagnóstico: cómo se mueven los números, qué puede romperse y qué decirle a la paciente sobre su siguiente embarazo.',
      fisiopatologia: 'Hay una relación inversa entre plaquetas y enzimas hepáticas: durante el agravamiento las plaquetas caen cerca de 40 % al día mientras las transaminasas suben. Con solo soporte, el 90 % de las pacientes recupera plaquetas por arriba de 100 000 y revierte las enzimas en los 7 días siguientes al parto, a veces con un rebote de hasta 871 000.',
      epidemiologia: 'Mortalidad materna de cerca del <strong>1 %</strong>. Complicaciones: coagulación intravascular diseminada <strong>15 %</strong>, desprendimiento placentario 9 %, edema pulmonar 8 %, falla renal aguda 3 %, falla y hemorragia hepática 1 %, y menos de 1 % cada uno para síndrome de dificultad respiratoria del adulto, sepsis y evento vascular cerebral. La mortalidad perinatal va del 7,4 al 34 %.',
      factores_riesgo: ['HELLP del segundo trimestre, que recurre más', 'Desprendimiento, hemorragia posparto o muerte fetal, que suman coagulación intravascular diseminada', 'Transfusión abundante con función renal alterada, que lleva a edema pulmonar'],
      clinica: 'La ruptura de un hematoma subcapsular hepático se presenta con dolor del hipocondrio derecho que irradia a la espalda y al hombro derecho, anemia e hipotensión. Ocurre en 1 de cada 40 000 a 250 000 embarazos y del 1 al 2 % de esos casos tienen HELLP; con ruptura, la mortalidad llega al 80 %.',
      criterios_dx: 'Si las plaquetas siguen bajando y las enzimas subiendo <strong>más de 4 días después del parto</strong>, hay que dudar del diagnóstico inicial y buscar otra microangiopatía.',
      laboratorio: 'Laboratorio cada 12 horas hasta que la tendencia se invierta, con vigilancia de líquidos y función renal.',
      dx_diferencial: 'La persistencia de las alteraciones más allá de 72 horas posparto, sin desprendimiento, hemorragia ni sepsis que lo expliquen, apunta al síndrome urémico hemolítico atípico.',
      tx_medico: 'Soporte: balance hídrico cuidadoso para no provocar edema pulmonar, terapia de reemplazo renal si hace falta y vigilancia de la trombocitopenia neonatal, que ocurre en 15 a 38 % de los recién nacidos y es factor de riesgo de hemorragia intraventricular.',
      tx_farmacologico: 'En el puerperio se continúa la profilaxis con magnesio, igual que durante el embarazo, porque el síndrome puede debutar después del parto.',
      criterios_uci: 'Los mismos criterios de la ficha anterior. La necesidad de diálisis es una de las razones más frecuentes.',
      criterios_tips: 'Enseñar a la paciente y a su familia los signos tempranos: el debut posparto puede ocurrir desde unas horas hasta 7 días después del nacimiento.',
      criterios_trasplante: 'Para el siguiente embarazo: recurrencia de HELLP del <strong>7 %</strong>, preeclampsia posterior 18 % e hipertensión gestacional 18 %, con un riesgo global de 20 % de desarrollar alguna forma de preeclampsia. A largo plazo, el riesgo de cardiopatía, evento cerebrovascular y enfermedad arterial periférica temprana se duplica.',
      algoritmo: ['Laboratorio cada 12 horas', 'Esperar el nadir a las 23 horas posparto', '¿Mejora en 72 horas?', 'Sí: vigilancia y alta', 'No: buscar otra microangiopatía', 'Consejería para el siguiente embarazo']
    },
    {
      nombre: 'Púrpura y síndrome urémico frente a HELLP', color: '#2e5c7a',
      figura: 'diferencial-microangiopatias',
      definicion: 'Las tres microangiopatías mayores del embarazo se parecen y se tratan distinto. Confundirlas cuesta órganos y vidas.',
      fisiopatologia: 'La púrpura trombocitopénica trombótica se debe casi siempre a autoanticuerpos contra ADAMTS13, y rara vez a una mutación del gen; el embarazo la favorece porque el factor de von Willebrand aumenta y la actividad de ADAMTS13 baja de forma fisiológica. El síndrome urémico hemolítico atípico es una enfermedad del complemento: hay mutaciones reguladoras en más del 60 % de los casos, y el embarazo amplifica la activación del complemento.',
      epidemiologia: 'Las microangiopatías del embarazo son raras, con una incidencia de <strong>1 por cada 25 000 nacimientos</strong>, y representan del 8 al 18 % de todas las microangiopatías. El síndrome urémico hemolítico aporta del 16 al 20 % de ellas, y del 10 al 20 % de los diagnósticos de la forma atípica ocurren en el embarazo, sobre todo al final del tercer trimestre o en el puerperio. Bajo bloqueo del complemento terminal, del 10 al 12 % llegan a enfermedad renal terminal.',
      factores_riesgo: ['Antecedente personal o familiar de síndrome urémico hemolítico', 'Deficiencia genética de ADAMTS13, que da 100 % de riesgo de púrpura durante el embarazo', 'Lupus o síndrome antifosfolípido', 'Hemorragia posparto, desprendimiento o muerte fetal'],
      clinica: 'La púrpura da isquemia de órgano, sobre todo neurológica, cardiaca o renal. El síndrome urémico atípico da lesión renal casi siempre, con cefalea, confusión, convulsiones, dolor abdominal o diarrea. La diarrea hemorrágica apunta a la forma típica por toxina Shiga.',
      criterios_dx: 'Lo que inclina cada diagnóstico: plaquetas <strong>menores de 30 000</strong> o afección de un órgano vital apuntan a púrpura, y se pide ADAMTS13 cuando están por debajo de 70 000. Creatinina mayor de <strong>2 mg/dL</strong>, o que sigue elevada por encima de 1,1 mg/dL más de 72 horas después del parto, o un ascenso rápido a 3 o 4 mg/dL, apuntan al síndrome urémico atípico, igual que hemoglobina menor de 8 g/dL y DHL mayor de 1000 U/L. Antes de la semana 20 o más de 48 a 72 horas posparto, el HELLP se vuelve improbable. <strong>Ningún parámetro descarta la púrpura: solo ADAMTS13.</strong>',
      laboratorio: 'ADAMTS13 tomado <strong>antes</strong> de cualquier plasma. Estudio funcional y genético del complemento en las microangiopatías asociadas a lupus o síndrome antifosfolípido. Anticuerpos antifosfolípido. Biopsia renal, si se necesita, después del parto. Una caída de plaquetas mayor del 25 % respecto a lo normal, sea cual sea el valor absoluto, obliga a buscar hemólisis microangiopática.',
      dx_diferencial: 'Hígado graso agudo del embarazo, síndrome antifosfolípido catastrófico, crisis renal esclerodérmica, y la seudomicroangiopatía por deficiencia de vitamina B12, que se reconoce por reticulocitos bajos, macrocitosis y homocisteína alta y se trata solo con reposición parenteral.',
      tx_medico: 'El parto resuelve el HELLP y no resuelve las otras dos. Si hay sospecha de púrpura con afección de un órgano vital, se inicia recambio plasmático sin esperar el resultado. Con ADAMTS13 normal, el recambio plasmático <strong>no</strong> es el tratamiento de primera línea.',
      tx_farmacologico: 'Púrpura inmune: recambio plasmático con corticoides. Púrpura congénita: infusiones profilácticas de plasma antes y durante el siguiente embarazo, según la guía de la Sociedad Internacional de Trombosis y Hemostasia. Síndrome urémico hemolítico atípico: <strong>eculizumab</strong>, aprobado desde 2011; los corticoides y la plasmaféresis, que suelen intentarse primero por el retraso diagnóstico, tienen poco efecto y retrasan el tratamiento correcto. Forma típica por toxina Shiga: solo soporte. Cuidado con transfundir plaquetas en la púrpura con deficiencia grave de ADAMTS13: puede provocar trombosis y empeorar los síntomas neurológicos; si es imprescindible, se acompaña de plasma.',
      criterios_uci: 'Afección neurológica o cardiaca, anuria o necesidad de recambio plasmático.',
      criterios_tips: 'Las transaminasas altas no descartan púrpura ni síndrome urémico atípico: hay series de la forma atípica en el embarazo con elevaciones iguales a las del HELLP.',
      criterios_trasplante: 'Hematología y nefrología desde la sospecha. En la púrpura congénita, consejería antes del siguiente embarazo.',
      algoritmo: ['Anemia con esquistocitos y plaquetas bajas', '¿Plaquetas menores de 30 000?', 'Sí: pensar púrpura y pedir ADAMTS13', '¿Creatinina mayor de 2 o que no mejora posparto?', 'Sí: pensar síndrome urémico atípico', 'Tratar según el mecanismo, no según el nombre']
    },
    {
      nombre: 'Hígado graso agudo del embarazo', color: '#8a6a2e',
      definicion: 'Falla hepática aguda del tercer trimestre por esteatosis microvesicular. Es rara y es una urgencia obstétrica y médica a la vez.',
      fisiopatologia: 'Un defecto de la betaoxidación mitocondrial de los ácidos grasos, clásicamente la deficiencia fetal de <strong>3-hidroxiacil-CoA deshidrogenasa de cadena larga</strong>. Los ácidos grasos de cadena larga 3-hidroxilados pasan a la circulación materna, se acumulan en la mitocondria del hepatocito y generan esteatosis microvesicular y radicales libres. La función hepática mejora rápido tras expulsar al feto y la placenta, lo que confirma su papel.',
      epidemiologia: 'Incidencia de <strong>1 por cada 7000 a 20 000 embarazos</strong>. Se presenta entre las semanas 28 y 36, con mediana de 36, y hasta el <strong>26 % se diagnostica en el puerperio</strong>. Afecta sobre todo a primigestas, con feto masculino, embarazo múltiple o índice de masa corporal bajo. El retraso del nacimiento o de la referencia se asocia a falla multiorgánica en cerca del 38,6 %.',
      factores_riesgo: ['Primer embarazo', 'Feto masculino', 'Embarazo múltiple', 'Hígado graso agudo previo', 'Índice de masa corporal bajo', 'Feto con defecto de la betaoxidación de ácidos grasos'],
      clinica: 'Náusea y vómito en cerca del <strong>70 %</strong>, dolor abdominal en 30 a 70 % y fatiga o polidipsia en cerca del 30 %. Luego ictericia, encefalopatía con asterixis, hipoglucemia, ascitis, sangrado digestivo y pancreatitis. La progresión a falla hepática toma una a dos semanas.',
      criterios_dx: 'Criterios de <strong>Swansea</strong>: 6 o más de 14 puntos entre vómito, dolor abdominal, polidipsia o poliuria, encefalopatía, bilirrubina alta, hipoglucemia, urea alta, leucocitosis, ascitis o hígado brillante en el ultrasonido, transaminasas altas, amonio alto, creatinina alta, coagulopatía y esteatosis microvesicular en la biopsia. Su sensibilidad es del 100 % y su especificidad del 57 %, con valor predictivo negativo del 100 %. La biopsia casi nunca se hace.',
      laboratorio: '<strong>Hipoglucemia y coagulopatía con transaminasas solo moderadamente elevadas y bilirrubina alta</strong>: ese es el perfil que lo separa del HELLP, donde hay hemólisis y plaquetas bajas, y de la hepatitis viral, donde las transaminasas son muy altas y la glucosa normal. También amonio y leucocitos altos.',
      dx_diferencial: 'HELLP, preeclampsia, hepatitis viral, hepatitis por fármacos y colestasis intrahepática del embarazo. El solapamiento con el HELLP es tan frecuente que ambos pueden coexistir.',
      tx_medico: 'El tratamiento es <strong>nacer</strong> sin demora, más soporte intensivo. Antes del nacimiento: corregir hipoglucemia, equilibrar líquidos y electrolitos, y corregir la coagulopatía con plasma fresco, crioprecipitado, fibrinógeno y plaquetas. Prevenir la hemorragia posparto. La vía vaginal se prefiere si el parto será rápido; la cesárea se indica por sufrimiento, cérvix desfavorable o imposibilidad de nacer pronto. La recuperación materna llega en 5 a 7 días.',
      tx_farmacologico: 'Vitamina K empírica para la coagulopatía, y hemoderivados según el sangrado y el laboratorio, no según un umbral fijo, porque la coagulación es la base del pronóstico y transfundir sin hemorragia activa lo enmascara. <strong>La lactulosa y la rifaximina no sirven</strong> en la falla hepática aguda. La N-acetilcisteína puede considerarse en los casos moderados a graves. No hay evidencia para antiepilépticos profilácticos ni para antibióticos profilácticos, aunque el umbral para iniciarlos ante hipotensión o encefalopatía que progresa debe ser bajo. Para el edema cerebral: cabecera a 30 grados, sedación con propofol en el intubado, evitar la hipercapnia y solución salina hipertónica o manitol, con osmolalidad por debajo de 320 mOsm/L.',
      criterios_uci: 'Encefalopatía, hipoglucemia que no se controla, coagulopatía grave, falla renal o inestabilidad hemodinámica. Meta de presión intracraneal menor de 20 mmHg y de perfusión cerebral mayor de 50 mmHg.',
      criterios_tips: 'La anestesia se elige por la coagulación: con INR de 1,2 o menos cabe la neuroaxial; entre 1,2 y 1,5, bloqueo espinal único o local; con 1,5 o más, o inestabilidad, anestesia general.',
      criterios_trasplante: 'Referencia temprana a un centro de trasplante cuando la falla hepática no revierte tras el nacimiento: indicaciones son coagulopatía persistente, encefalopatía, falla renal y alteraciones metabólicas refractarias pese al soporte máximo. La supervivencia temprana y tardía es comparable a la de otras causas, aunque la supervivencia del injerto a 5 años fue de 54 % frente a 70 % en la falla por paracetamol. <strong>Hay que estudiar al recién nacido</strong> en busca de deficiencia de 3-hidroxiacil-CoA deshidrogenasa de cadena larga.',
      algoritmo: ['Vómito y malestar en el tercer trimestre', 'Glucosa, INR, bilirrubina y transaminasas', 'Aplicar los criterios de Swansea', '6 o más puntos: tratar como tal', 'Estabilizar y nacer sin demora', 'Estudiar al recién nacido']
    },
    {
      nombre: 'El puerperio y el futuro', color: '#3f6b52',
      definicion: 'La enfermedad no termina con el parto: una parte de las eclampsias, de los HELLP y de los eventos cerebrovasculares ocurren después, y el riesgo cardiovascular se queda para siempre.',
      fisiopatologia: 'La disfunción endotelial ligada a la aterosclerosis persiste años después del embarazo afectado. No está claro si el embarazo desencadena ese daño o si solo revela una predisposición que ya existía: cerca de la mitad del exceso de hipertensión futura se explica por factores previos al embarazo.',
      epidemiologia: 'El antecedente de preeclampsia <strong>duplica</strong> la probabilidad de cardiopatía isquémica, insuficiencia cardiaca, evento vascular cerebral, enfermedad arterial periférica y muerte cardiovascular. El riesgo crece con la gravedad: leve 2,00, moderada 2,99 y grave 5,36. En la preeclampsia recurrente es de 4 a 8 veces, y todos los trastornos hipertensivos del embarazo, no solo la preeclampsia, se asocian a una tasa cinco veces mayor de hipertensión posterior.',
      factores_riesgo: ['Preeclampsia recurrente', 'Inicio temprano o nacimiento pretérmino por la enfermedad', 'Preeclampsia grave', 'Factores de riesgo cardiovascular previos al embarazo'],
      clinica: 'La hipertensión posparto puede ser persistencia, exacerbación o aparición nueva. Hay que enseñar a la paciente a buscar atención ante cefalea, alteraciones visuales, disnea o convulsión.',
      criterios_dx: 'No hay criterios distintos a los del embarazo: las mismas cifras y los mismos datos de severidad se aplican en el puerperio.',
      laboratorio: 'Biometría, creatinina y transaminasas si aparecen síntomas o cifras altas tras el alta.',
      dx_diferencial: 'La cefalea del puerperio también puede ser pospunción, migraña, trombosis venosa cerebral o hemorragia. La que no cede y se acompaña de cifras altas se trata como preeclampsia hasta demostrar otra cosa.',
      tx_medico: 'Revisar los fármacos que elevan la presión por retención de volumen, activación simpática o vasoconstricción directa. Seguimiento a largo plazo con estilo de vida: peso, ejercicio, dieta y dejar de fumar.',
      tx_farmacologico: '<strong>Los antiinflamatorios no esteroideos se siguen prefiriendo a los opioides</strong> para la analgesia del puerperio, también en la preeclampsia con datos de severidad: no prolongaron las cifras severas en un ensayo contra paracetamol, ni se asociaron a elevación de la presión en una cohorte de 399 pacientes, ni cambiaron los requerimientos de antihipertensivo en quienes recibían magnesio. En la hipertensión crónica puede hacer falta vigilar más de cerca y ajustar el esquema mientras los toman.',
      criterios_uci: 'Eclampsia posparto, encefalopatía hipertensiva, edema pulmonar o evento vascular cerebral.',
      criterios_tips: 'La mayoría de las pacientes que presentan eclampsia o evento vascular cerebral en el puerperio tuvieron síntomas durante horas o días antes: el aviso suele estar ahí y se pierde si nadie pregunta.',
      criterios_trasplante: 'Entregar por escrito el diagnóstico del embarazo y su gravedad, porque es un factor de riesgo cardiovascular que la paciente llevará toda la vida y que su médico de primer contacto debe conocer.',
      algoritmo: ['Alta con instrucciones escritas', 'Toma de presión en la primera semana', '¿Cifras altas o síntomas?', 'Sí: valorar como preeclampsia', 'Analgesia con antiinflamatorios, no opioides', 'Seguimiento cardiovascular de por vida']
    },
    {
      nombre: 'Mola hidatidiforme', color: '#9a4f6a',
      definicion: 'Placenta anormal de origen genético, premaligna. Es el cáncer propio del embarazo, y el internista la ve cuando da hipertiroidismo, hiperémesis o preeclampsia antes de la semana 20.',
      fisiopatologia: 'La mola completa es típicamente diploide y de origen paterno, sin genoma materno expresado, lo que se refleja en la tinción negativa para p57; la parcial es triploide diándrica. El genotipado por repeticiones cortas en tándem confirma cuál es cuál.',
      epidemiologia: 'La incidencia varía mucho: de <strong>11,5 por cada 1000 partos en Indonesia a menos de 1 por cada 1000 en Estados Unidos</strong>, con cifras más altas en Asia, África y América Central. Las adolescentes y las mujeres mayores de 35 años tienen el doble de riesgo que entre los 20 y 35 años, y de 5 a 7 veces por arriba de los 40. La recurrencia tras una mola completa es de cerca del 1 %, y de 0,6 a 2 % tras una sola mola de cualquier tipo.',
      factores_riesgo: ['Edad menor de 20 o mayor de 35 años', 'Mola previa', 'Mutaciones de NLRP7 o KHDC3L, en las molas familiares recurrentes biparentales'],
      clinica: 'Como el diagnóstico se hace hoy por ultrasonido del primer trimestre, la hiperémesis, la preeclampsia temprana y el hipertiroidismo son mucho menos frecuentes que antes. Puede haber expulsión de vesículas.',
      criterios_dx: 'La histología después de la evacuación es indispensable, tanto si se sospechaba mola como si se trató de un aborto espontáneo. La inmunohistoquímica para <strong>p57</strong> separa la mola completa de la parcial y de las gestaciones no molares, aunque no distingue la parcial de una gestación anormal no molar.',
      laboratorio: 'Gonadotropina coriónica humana cuantitativa, biometría, función tiroidea y grupo con Rh. El ensayo de hCG debe detectar todas sus formas, de preferencia también las hiperglucosiladas.',
      dx_diferencial: 'Aborto hidrópico, gestación no molar temprana con hiperplasia florida del trofoblasto y las lesiones vellosas anormales no molares que introdujo la quinta edición de la clasificación de la Organización Mundial de la Salud, que tienen el mismo riesgo bajo de neoplasia que cualquier gestación no molar.',
      tx_medico: 'Evacuación por <strong>aspiración</strong>, idealmente guiada por ultrasonido, con cánula del 7 al 12. La resección histeroscópica de restos sirve como complemento. El legrado repetido no se hace de rutina y solo se considera ante sangrado con imagen de restos. En quienes ya no desean embarazos, la histerectomía con conservación de ovarios es alternativa. <strong>La inducción del trabajo de parto y la histerotomía no se usan</strong>: aumentan la morbilidad y la neoplasia posmolar.',
      tx_farmacologico: 'Infusión de oxitocina desde el inicio del procedimiento y durante algunas horas después, para favorecer la contracción y reducir el sangrado. <strong>Inmunoglobulina anti-D</strong> a las mujeres Rh negativas en el momento de la evacuación. La quimioterapia profiláctica reduce la neoplasia posmolar del 3 al 8 %, pero se reserva para el riesgo muy alto o cuando no es posible el seguimiento con hCG.',
      criterios_uci: 'Hemorragia masiva, crisis tirotóxica o insuficiencia respiratoria por embolización trofoblástica.',
      criterios_tips: 'La mola que coexiste con un embarazo normal termina en nacido vivo del 40 al 60 % de las veces, pero el riesgo de neoplasia sube del 15 a 20 % hasta el 27 a 46 %. Sin complicaciones y con estudios típicos, el embarazo puede continuar.',
      criterios_trasplante: 'Seguimiento con hCG cada 1 a 2 semanas. Tras una mola <strong>parcial</strong>, basta una sola prueba confirmatoria un mes después de la normalización; tras una <strong>completa</strong>, se sigue cada mes durante 6 meses. La anticoncepción hormonal es segura durante ese periodo.',
      algoritmo: ['Ultrasonido del primer trimestre', 'Evacuación por aspiración con ultrasonido', 'Oxitocina y anti-D si es Rh negativa', 'Histología siempre, con p57', 'hCG cada 1 a 2 semanas', 'Seguimiento 6 meses si fue completa']
    },
    {
      nombre: 'Neoplasia trofoblástica gestacional', color: '#8c2e3a',
      definicion: 'El grupo maligno: mola invasora, coriocarcinoma, tumor del sitio placentario y tumor trofoblástico epitelioide. Casi todas las pacientes se curan si el manejo es correcto.',
      fisiopatologia: 'La hCG funciona como marcador casi perfecto de carga, respuesta y vigilancia, salvo en el tumor del sitio placentario y el epitelioide, que la producen de forma variable. Por eso una meseta o un ascenso de hCG detectan la progresión antes de cualquier síntoma.',
      epidemiologia: 'Progresan a neoplasia del <strong>13 al 20 % de las molas completas y del 0,5 al 5 % de las parciales</strong>. El coriocarcinoma tiene una prevalencia de 3 por cada 100 000 partos en Estados Unidos y Europa, frente a 23 por cada 100 000 en el sudeste asiático. Cerca del <strong>75 %</strong> surge tras una mola y el resto tras aborto, embarazo ectópico o, rara vez, un embarazo de término. El tumor del sitio placentario y el epitelioide son el 0,2 % de toda la enfermedad trofoblástica.',
      factores_riesgo: ['Mola completa', 'Mola coexistente con embarazo normal', 'Intervalo mayor de 2,8 años desde el embarazo antecedente', 'Metástasis hepáticas o cerebrales', 'Puntaje FIGO de 13 o más'],
      clinica: 'La posmolar suele diagnosticarse por vigilancia, sin síntomas. La que sigue a un embarazo no molar se presenta con sangrado posparto anormal o con sangrado desde una metástasis en hígado, bazo, intestino, pulmón o cerebro, y con síntomas respiratorios o neurológicos. <strong>Hay que medir hCG en toda mujer en edad reproductiva con un cuadro atípico de ese tipo.</strong>',
      criterios_dx: 'Criterios FIGO de neoplasia posmolar: <strong>meseta de hCG en cuatro mediciones a lo largo de 3 semanas o más</strong> (días 1, 7, 14 y 21); <strong>ascenso de hCG en tres mediciones semanales consecutivas</strong> durante al menos 2 semanas (días 1, 7 y 14); o <strong>diagnóstico histológico de coriocarcinoma</strong>.',
      laboratorio: 'hCG seriada. Ante un valor bajo persistente hay que descartar falso positivo con otro ensayo o con hCG urinaria, y seguir vigilando porque algunas progresan.',
      dx_diferencial: 'Embarazo nuevo, hCG falsamente positiva por anticuerpos heterófilos, tumor de células germinales y carcinoma somático con diferenciación trofoblástica: el genotipado identifica los alelos paternos y aclara el origen.',
      tx_medico: 'Estadificación con ultrasonido pélvico y radiografía de tórax como estudios básicos; en la radiografía se cuentan las metástasis para el puntaje, y si se usa tomografía solo cuentan las de 1 cm o más. Una metástasis pulmonar de 1 cm o más obliga a resonancia contrastada de cerebro, pelvis y abdomen o a tomografía abdominal. La cirugía sirve para el sangrado uterino incontrolable, que muchas veces se evita con embolización de arterias uterinas, para resecar focos resistentes y para la urgencia neuroquirúrgica. La radioterapia solo tiene papel en las metástasis cerebrales.',
      tx_farmacologico: '<strong>Bajo riesgo</strong>, puntaje menor de 7: un solo agente. Metotrexato con ácido folínico de 8 días, 50 mg intramusculares los días 1, 3, 5 y 7 con 15 mg de ácido folínico 24 horas después, cada 2 semanas; o metotrexato 0,4 mg/kg, máximo 25 mg, por 5 días cada 2 semanas; o actinomicina D en pulso de 1,25 mg/m2 cada 2 semanas. La actinomicina tiene mayor tasa de remisión completa, 80,2 % frente a 65,1 %, y más náusea y alopecia. Cerca del 30 % desarrolla resistencia y se cambia al otro agente, con respuesta del 76 al 87 %. <strong>Alto riesgo</strong>, puntaje de 7 o más: <strong>EMA-CO</strong>, con etopósido, metotrexato, actinomicina D, ciclofosfamida y vincristina. <strong>Riesgo ultraalto</strong>, puntaje de 13 o más: inducción suave con etopósido 100 mg/m2 y cisplatino 20 mg/m2 los días 1 y 2, semanal durante 1 a 3 semanas, antes de la dosis plena, para evitar el colapso tumoral con hemorragia, acidosis y falla multiorgánica. Metástasis cerebrales: metotrexato a 1 g/m2 para cruzar la barrera, con metotrexato intratecal de 12,5 mg en algunos centros. Tras normalizar la hCG se dan 2 a 3 ciclos más, y 4 en el alto riesgo.',
      criterios_uci: 'Hemorragia desde una metástasis, hipertensión intracraneal o falla multiorgánica tras la primera dosis en un tumor extenso.',
      criterios_tips: 'La supervivencia global roza el <strong>100 % en el bajo riesgo</strong> y pasa del 96 % en el alto riesgo. El tumor del sitio placentario y el epitelioide responden mal a la quimioterapia y se tratan con histerectomía, incluso con metástasis; en ellos el intervalo mayor de 48 meses desde el embarazo antecedente y el estadio IV pesan más que el puntaje FIGO.',
      criterios_trasplante: 'Vigilancia con hCG mensual durante al menos 12 meses tras el tratamiento, con anticoncepción confiable todo ese tiempo. La fertilidad y los embarazos posteriores no suelen afectarse. La atención centralizada en un centro de referencia cambia el desenlace de una enfermedad tan rara.',
      algoritmo: ['Meseta o ascenso de hCG tras una mola', 'Estadificar: ultrasonido y radiografía de tórax', 'Calcular el puntaje FIGO', 'Menor de 7: un solo agente', '7 o más: EMA-CO', '13 o más: inducción suave primero']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas en cada visita a la cama: ¿apareció algún dato de severidad?, ¿sigue indicado el magnesio y está bien vigilado?, ¿ya hay motivo para que nazca?',
    parametros: [
      'Presión arterial con técnica correcta y brazalete del tamaño adecuado',
      'Los cuatro síntomas de severidad: cefalea, visión, dolor epigástrico y disnea',
      'Reflejo patelar, frecuencia respiratoria y diuresis horaria mientras pase magnesio',
      'Biometría con plaquetas, creatinina, AST, ALT y DHL, cada 12 horas en el HELLP y semanal en el manejo expectante',
      'Balance hídrico, por el riesgo de edema pulmonar',
      'Vigilancia fetal: crecimiento cada 3 a 4 semanas, líquido semanal y prueba sin estrés una a dos veces por semana',
      'Revisión del esquema antihipertensivo y de la aspirina',
      'Glucosa e INR si se sospecha hígado graso agudo'
    ],
    criterios_uci_general: 'Eclampsia, edema pulmonar, evento vascular cerebral, infarto, coagulación intravascular diseminada, falla renal que requiere diálisis, hemorragia hepática o cifras severas que no responden a dosis plenas.',
    criterios_tips_general: 'Para el alta: cifras fuera del rango severo con esquema oral, sin síntomas de severidad, laboratorio con tendencia a la mejoría e instrucciones escritas sobre los síntomas que obligan a volver y la toma de presión en la primera semana.',
    criterios_trasplante_general: 'Medicina materno-fetal y terapia intensiva desde el ingreso en la preeclampsia severa lejos del término. Hematología y nefrología ante la sospecha de púrpura o síndrome urémico atípico. Hepatología y centro de trasplante en el hígado graso que no revierte. Oncología ginecológica y centro de referencia en la enfermedad trofoblástica. Seguimiento cardiovascular de por vida para toda paciente con un trastorno hipertensivo del embarazo.',
    prevencion: '<strong>Antes del embarazo</strong>: revisar los antihipertensivos, cambiar los inhibidores de la enzima convertidora y los antagonistas del receptor de angiotensina, y controlar peso, diabetes y nefropatía. <strong>Durante</strong>: aspirina de 81 mg al día desde la semana 12 a la 28, idealmente antes de la 16, con un factor de alto riesgo o más de uno de riesgo moderado, y hasta el nacimiento; tratar la hipertensión crónica leve con meta menor de 140 sobre 90 mmHg; control prenatal con toma correcta de presión y educación sobre síntomas de alarma. El <strong>reposo en cama no sirve</strong> y no debe indicarse. La metformina, el sildenafil y las estatinas no se usan para prevenir preeclampsia fuera de un ensayo. <strong>Después</strong>: toma de presión en la primera semana del puerperio, analgesia con antiinflamatorios y no con opioides, y seguimiento cardiovascular a largo plazo.'
  }
};

export const compCites = {
  'Las cuatro categorías': { definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Preeclampsia sin proteinuria': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 3], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1, 3], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [1] },
  'Datos de severidad': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [3], criterios_trasplante: [1] },
  'Hipertensión gestacional': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Hipertensión crónica: lo que cambió el CHAP': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [1, 2], criterios_dx: [2], laboratorio: [1], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Aspirina: a quién y cuándo': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Crisis hipertensiva del embarazo': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Sulfato de magnesio': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Eclampsia': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Cuándo nacer': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Síndrome de HELLP': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [1, 3] },
  'HELLP: curso y recurrencia': { definicion: [1], fisiopatologia: [1], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [1], laboratorio: [1], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Púrpura y síndrome urémico frente a HELLP': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Hígado graso agudo del embarazo': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [3, 4], tx_medico: [4], tx_farmacologico: [4], criterios_uci: [4], criterios_tips: [4], criterios_trasplante: [4] },
  'El puerperio y el futuro': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Mola hidatidiforme': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], tx_medico: [5], tx_farmacologico: [5], criterios_uci: [5], criterios_tips: [5], criterios_trasplante: [5] },
  'Neoplasia trofoblástica gestacional': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], tx_medico: [5], tx_farmacologico: [5], criterios_uci: [5], criterios_tips: [5], criterios_trasplante: [5] }
};

export const estigmasTitulo = 'Pistas en la cabecera';
export const estigmas = [
  { s: 'Cefalea que no cede al paracetamol, con cifras altas', p: 'Dato de severidad', desc: 'Basta para tratar como preeclampsia severa.' },
  { s: 'Dolor epigástrico en una embarazada hipertensa', p: 'HELLP hasta demostrar lo contrario', desc: 'Pedir plaquetas, DHL y transaminasas.' },
  { s: 'Plaquetas menores de 30 000', p: 'Púrpura trombocitopénica trombótica', desc: 'ADAMTS13 antes de dar plasma.' },
  { s: 'Creatinina que sigue subiendo 72 horas después del parto', p: 'Síndrome urémico hemolítico atípico', desc: 'El HELLP ya debería estar mejorando.' },
  { s: 'Hipoglucemia con INR largo y transaminasas solo moderadas', p: 'Hígado graso agudo del embarazo', desc: 'Criterios de Swansea; nacer sin demora.' },
  { s: 'Convulsión sin hipertensión ni proteinuria previas', p: 'Eclampsia igual', desc: 'El 38 % de una serie no las tenía.' },
  { s: 'Hipertiroidismo y hiperémesis antes de la semana 20', p: 'Mola hidatidiforme', desc: 'Ultrasonido y hCG cuantitativa.' },
  { s: 'Sangrado posparto anormal con hCG que no baja', p: 'Neoplasia trofoblástica gestacional', desc: 'Meseta o ascenso en las mediciones seriadas.' }
];

export const escalaRefs = {
  'Clasificación del trastorno hipertensivo (calculadora disponible)': [1],
  'Elegibilidad de aspirina (calculadora disponible)': [1],
  'Sulfato de magnesio (calculadora disponible)': [1],
  'HELLP: clase de Mississippi (calculadora disponible)': [3],
  'Puntaje FIGO de neoplasia trofoblástica (calculadora disponible)': [5]
};
export const escalaCalc = {
  'Clasificación del trastorno hipertensivo (calculadora disponible)': 'clasificaHTAEmbarazo',
  'Elegibilidad de aspirina (calculadora disponible)': 'aspirinaProfilaxis',
  'Sulfato de magnesio (calculadora disponible)': 'magnesioEsquema',
  'HELLP: clase de Mississippi (calculadora disponible)': 'hellpMississippi',
  'Puntaje FIGO de neoplasia trofoblástica (calculadora disponible)': 'figoNTG'
};

export const compGroups = [
  { title: 'Clasificar', items: ['Las cuatro categorías', 'Preeclampsia sin proteinuria', 'Datos de severidad', 'Hipertensión gestacional', 'Hipertensión crónica: lo que cambió el CHAP'] },
  { title: 'Tratar', items: ['Aspirina: a quién y cuándo', 'Crisis hipertensiva del embarazo', 'Sulfato de magnesio', 'Eclampsia', 'Cuándo nacer'] },
  { title: 'Microangiopatías e hígado', items: ['Síndrome de HELLP', 'HELLP: curso y recurrencia', 'Púrpura y síndrome urémico frente a HELLP', 'Hígado graso agudo del embarazo'] },
  { title: 'Después, y el cáncer del embarazo', items: ['El puerperio y el futuro', 'Mola hidatidiforme', 'Neoplasia trofoblástica gestacional'] }
];

export const complicacionesIntro = 'Diecisiete fichas: las cuatro categorías y cómo se clasifican, lo que se hace con cada una, las microangiopatías que imitan al HELLP, el puerperio y la enfermedad trofoblástica, que es el cáncer propio del embarazo.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la cabecera',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita diaria',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico se arma con una cifra bien tomada y seis estudios. La proteinuria ya no es indispensable, y el laboratorio sirve tanto para clasificar la severidad como para separar el HELLP de lo que lo imita.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocerlo' },
  { id: 'clasificacion', label: 'Clasificar' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Cifra alta en el embarazo', color: '#9a4f6a', target: 'definicion' },
  branches: [
    { title: 'Antes de la semana 20', sub: 'Hipertensión crónica', color: '#2e5c7a', target: 'complicaciones', leaves: [
      { title: 'Leve', sub: 'Meta menor de 140/90', color: '#2e5c7a', target: 'complicaciones' },
      { title: 'Sobreagregada', sub: 'Laboratorio o síntomas nuevos', color: '#8c2e3a', target: 'diagnostico' }
    ] },
    { title: 'Después de la semana 20', sub: 'Pedir proteinuria y laboratorio', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Sin nada más', sub: 'Gestacional: nacer a las 37', color: '#a8562a', target: 'complicaciones' },
      { title: 'Con daño de órgano', sub: 'Preeclampsia: magnesio', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Anemia y plaquetas bajas', sub: 'Microangiopatía', color: '#5a4a7a', target: 'complicaciones', leaves: [
      { title: 'HELLP', sub: 'Mejora al nacer', color: '#5a4a7a', target: 'complicaciones' },
      { title: 'Púrpura o urémico atípico', sub: 'No mejora al nacer', color: '#2e5c7a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 3, 4], no_invasivos: [1, 3], imagen: [1, 3, 5] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 3];
export const figurasDefinicion = ['categorias-hipertension-embarazo'];
export const figurasClasificacion = ['escalera-nacimiento'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VINO = '#9a4f6a', ROJO = '#8c2e3a', AZUL = '#2e5c7a', NARANJA = '#a8562a', MORADO = '#5a4a7a', VERDE = '#3f6b52', AMBAR = '#8a6a2e';
const fila = (y, t, s, a, b, color) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="6" y="${y}" width="8" height="54" rx="4" fill="${color}"/>
  <text x="24" y="${y + 23}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="24" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="222" y="${y + 23}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text>
  <text x="222" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${b}</text>`;
const peldano = (x, y, w, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="${color}"/>
  <text x="${x + 12}" y="${y + 24}" font-size="13.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + 12}" y="${y + 40}" font-size="12.5" fill="var(--ink-dim)">${s}</text>`;

export const figuras = {
  'categorias-hipertension-embarazo': {
    titulo: 'Las cuatro categorías, y qué decide cada una',
    fuente: 'ACOG Practice Bulletin 222 (2020) y Tita 2022 (dibujo propio). Orientan; la clínica decide.',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="che-title che-desc">
      <title id="che-title">Las cuatro categorías de hipertensión del embarazo</title>
      <desc id="che-desc">Hipertensión crónica antes de la semana 20: meta de presión menor de 140 sobre 90 y aspirina. Hipertensión gestacional después de la semana 20 sin proteinuria ni daño de órgano: vigilancia semanal y nacimiento a las 37 semanas. Preeclampsia con proteinuria o daño de órgano: magnesio y nacimiento según la severidad. Eclampsia con convulsión: magnesio y estabilizar antes de decidir el nacimiento.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Cuándo y con qué</text>
      <text x="222" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Qué decide</text>
      ${fila(26, 'Antes de la semana 20', 'Cifras ya presentes', 'Meta menor de 140/90', 'Aspirina de dosis baja', AZUL)}
      ${fila(88, 'Después de la 20, sola', 'Sin proteinuria ni daño', 'Vigilancia semanal', 'Nacer a las 37 semanas', NARANJA)}
      ${fila(150, 'Con daño de órgano', 'O con proteinuria', 'Magnesio', 'Nacer según severidad', ROJO)}
      ${fila(212, 'Con convulsión', 'Eclampsia', 'Magnesio y soporte', 'Estabilizar antes de nacer', VINO)}
    </svg>`
  },
  'escalera-nacimiento': {
    titulo: 'La escalera del nacimiento',
    fuente: 'ACOG Practice Bulletin 222 (2020), cuadro 4 y resumen de recomendaciones (dibujo propio).',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="en-title en-desc">
      <title id="en-title">Cuándo debe nacer</title>
      <desc id="en-desc">Sin datos de severidad, el nacimiento es a las 37 semanas 0 días. Con datos de severidad, a partir de las 34 semanas 0 días tras estabilizar a la madre. Antes de las 34 semanas, manejo expectante solo con criterios estrictos y en un centro con recursos. Cualquier condición del cuadro 4, como eclampsia, HELLP, edema pulmonar o prueba fetal anormal, obliga a terminar el embarazo a cualquier edad gestacional.</desc>
      ${peldano(10, 174, 300, 'Sin datos de severidad', 'Nacer a las 37 semanas 0 días', NARANJA)}
      ${peldano(60, 118, 300, 'Con datos de severidad', 'Nacer desde las 34 semanas 0 días', ROJO)}
      ${peldano(110, 62, 320, 'Menos de 34 semanas', 'Expectante solo con criterios estrictos', AMBAR)}
      ${peldano(150, 6, 324, 'Eclampsia, HELLP o edema pulmonar', 'Nacer ya, a cualquier semana', VINO)}
      <text x="10" y="232" font-size="12.5" fill="var(--ink-dim)">Los corticoides no retrasan el nacimiento en el pretérmino tardío.</text>
    </svg>`
  },
  'diferencial-microangiopatias': {
    titulo: 'Cuatro cuadros que se parecen',
    fuente: 'Giannubilo 2024 y Zarni 2025 (dibujo propio). Los umbrales orientan, no diagnostican.',
    html: `<svg viewBox="0 0 480 266" role="img" aria-labelledby="dm-title dm-desc">
      <title id="dm-title">Diferencial de las microangiopatías del embarazo</title>
      <desc id="dm-desc">HELLP: plaquetas menores de 100 000, transaminasas mayores de 70 unidades, mejora al nacer. Púrpura trombocitopénica trombótica: plaquetas muy bajas, por debajo de 30 000, con isquemia de órgano, se confirma con ADAMTS13 y se trata con recambio plasmático. Síndrome urémico hemolítico atípico: creatinina mayor de 2 miligramos por decilitro que no mejora tras el parto, deshidrogenasa láctica mayor de 1000, se trata con eculizumab. Hígado graso agudo: hipoglucemia y coagulopatía con transaminasas solo moderadas, se trata naciendo.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Lo que destaca</text>
      <text x="222" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Qué hacer</text>
      ${fila(26, 'HELLP', 'Plaquetas bajas, AST mayor de 70', 'Nacer', 'Mejora en 48 a 72 horas', MORADO)}
      ${fila(88, 'Púrpura trombótica', 'Plaquetas menores de 30 000', 'Recambio plasmático', 'ADAMTS13 antes del plasma', AZUL)}
      ${fila(150, 'Urémico atípico', 'Creatinina mayor de 2, DHL alta', 'Eculizumab', 'No mejora al nacer', VERDE)}
      ${fila(212, 'Hígado graso agudo', 'Hipoglucemia con INR largo', 'Nacer sin demora', 'Swansea 6 de 14', AMBAR)}
    </svg>`
  }
};
