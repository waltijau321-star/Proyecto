// topics/pericarditis-miocarditis/content.js - Pericarditis y miocarditis. Quinto tema del bloque II
// (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md. Cubre dos items del temario:
// "Pericarditis y taponamiento cardiaco" y "Miocarditis".
//
// FUENTE UNICA:
//   [1] ESC 2025 de miocarditis y pericarditis (Schulz-Menger, Imazio), en Bibliografia/I. Sistema
//       Cardiovascular/Enfermedad valvular, pericardica y miocardica/. Es la version anticipada del
//       articulo (Eur Heart J 2025;00:1-90, doi 10.1093/eurheartj/ehaf192). Su licencia dice "for
//       personal and educational use only" y no menciona la mineria de texto ni la IA; ninguna de sus
//       tablas o figuras lleva una clausula de terceros. Introduce el termino "sindrome miopericardico
//       inflamatorio" (IMPS) como paraguas de las dos enfermedades.
//
// TABLAS Y FIGURAS LEIDAS COMO IMAGEN (en texto salen desordenadas): Tabla 4 (criterios
// diagnosticos), Figura 4 (Lake Louise actualizados), Tabla 7 (estratificacion del riesgo), Figura 12
// (triaje del taponamiento), Tablas 12, 13 y 14 (dosis).
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Pericarditis definitiva, Tabla 4: "Clinical presentation with >1 additional criterion";
//     posible: "with 1 additional criterion".
//   - Miocarditis definitiva, Tabla 4: "Clinical presentation and CMR- or EMB-proven"; resonancia
//     probada = "2 out of 2 updated LLC fulfilled".
//   - Colchicina, Tabla de recomendaciones 10: "recommended as first-line therapy ... as an adjunct to
//     aspirin/NSAID or corticosteroid therapy to reduce subsequent recurrences" (I A).
//   - Anti-IL-1: "after failure of first-line therapies and corticosteroids, and elevation of C-reactive
//     protein" (I A); con inflamacion en resonancia "regardless of C-reactive protein levels" (IIa C).
//   - Triaje del taponamiento: la Figura 12 dice "cumulative score >=6"; su leyenda, ">6 points from at
//     least two categories"; el texto de 6.3.2.1, "An overall score of >6 indicates the need for urgent
//     pericardiocentesis". El tema y la calculadora dicen las dos cosas y no eligen.
//   - Colchicina por peso: la Tabla 13 dice "<70 kg" para la dosis unica; la prevencion del sindrome
//     pospericardiotomia (11.3.2) dice "<=70 kg". Con 70 kg justos, las dos fuentes internas difieren.
//
// LO QUE NO SE ESCRIBE PORQUE LA GUIA LO DEJA EN EL SUPLEMENTO (que no esta en el repo): los estadios
// electrocardiograficos de la pericarditis (Tabla S4), los signos ecocardiograficos de constriccion
// (Figura S1, Tabla S14) y las escalas de riesgo de pericarditis complicada (Tablas S2 y S3, que la guia
// llama "investigational").
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las ONCE primeras son la
// enfermedad, sus formas y su tratamiento (campos completos); las DOS ultimas son complicaciones, y su
// `definicion` arranca diciendo de que fichas dependen. El taponamiento por diseccion aortica vive en
// `sindrome-aortico-agudo`, la tabla restrictiva contra constrictiva en `miocardiopatias`, la
// tuberculosis extrapulmonar en `tuberculosis` y el choque obstructivo en `estado-de-choque`.
//
// Texto sin acentos en los comentarios; todo el texto visible va acentuado.

export const meta = {
  id: 'pericarditis-miocarditis',
  titulo: 'Pericarditis y Miocarditis',
  subtitulo: 'Medicina Interna',
  accent: '#7a3b4f'
};

export const definicionText = `<p style="margin:0 0 14px;">La pericarditis y la miocarditis son la inflamación de dos capas del corazón que a menudo enferman juntas, comparten causas (sobre todo virus, enfermedades autoinmunes, fármacos y procedimientos) y se diagnostican con las mismas pruebas. Por eso la ESC 2025 las reúne bajo un término paraguas, el <strong>síndrome miopericárdico inflamatorio</strong>, y lo divide por la que predomina: la <strong>miopericarditis</strong> es una pericarditis con troponina elevada sin nueva disfunción del ventrículo izquierdo, y se trata como pericarditis; la <strong>perimiocarditis</strong> tiene además nueva disfunción, y se trata como miocarditis.</p>
<p style="margin:0 0 14px;">La <strong>pericarditis</strong> se diagnostica por la clínica: dolor pleurítico y posicional más de un criterio adicional (roce, cambios del ECG, PCR elevada o derrame). Su tratamiento es antiinflamatorio, aspirina o un AINE a dosis altas con <strong>colchicina</strong>, que es lo que más reduce las recurrencias. Sus complicaciones son la recurrencia (20 a 30% sin colchicina), el <strong>taponamiento</strong>, que es una urgencia que se resuelve con la pericardiocentesis, y la <strong>constricción</strong>, rara salvo en las causas bacterianas.</p>
<p style="margin:0 0 14px;">La <strong>miocarditis</strong> se confirma con <strong>resonancia cardiaca</strong>, con los criterios de Lake Louise actualizados, o con biopsia endomiocárdica. Lo que decide el manejo no es el virus sino el <strong>riesgo</strong>: las formas no complicadas, que son tres de cada cuatro, suelen remitir solas; el que llega con insuficiencia cardiaca, arritmias ventriculares o bloqueo avanzado necesita hospital, a veces biopsia y soporte, y un seguimiento con resonancia a los 6 meses antes de volver al ejercicio.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 8 y 11 (término paraguas y las dos formas mixtas) y p. 48 (miopericarditis sin nueva disfunción).
export const definicionCite = [1];
export const bibliografia = [
  'Schulz-Menger J, Collini V, Gröschel J, Adler Y, Brucato A, Christian V, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Developed by the task force for the management of myocarditis and pericarditis of the European Society of Cardiology (ESC). Eur Heart J. 2025;00:1-90. doi:10.1093/eurheartj/ehaf192.',
  'Chartwell RX. Colchicine tablets, film coated: prescribing information. DailyMed, National Library of Medicine. Revised October 2023.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Dolor torácico con sospecha de pericarditis o miocarditis',
      tituloB: 'Formas graves: taponamiento, insuficiencia cardiaca y arritmias',
      compensada: 'El síntoma más frecuente de las dos es el dolor torácico. En la pericarditis es agudo y pleurítico, mejora al sentarse inclinado hacia delante y empeora con la inspiración, el decúbito y la deglución; puede irradiarse al borde del trapecio. En la miocarditis suele parecer un infarto, con troponina elevada y a menudo elevación del ST sin coronariopatía obstructiva. Las dos suelen ir precedidas por una infección respiratoria o gastrointestinal. Las señales de alarma de la ESC 2025 (Tabla 6) orientan la sospecha: en la pericarditis, roce, fiebre, PCR elevada, derrame pericárdico o pleural y poliserositis; en la miocarditis, palpitaciones, síntomas de insuficiencia cardiaca, arritmias ventriculares, síncope y marcadores de lesión miocárdica.',
      descompensada: 'Las formas graves se reconocen por la hemodinámica. El taponamiento da la tríada de Beck (hipotensión, ingurgitación yugular y ruidos cardiacos apagados), taquicardia, pulso paradójico y alternancia eléctrica. La constricción da insuficiencia cardiaca derecha aislada con péptidos natriuréticos normales o casi. La miocarditis fulminante llega en choque cardiogénico y necesita inotrópicos o soporte mecánico; el bloqueo AV avanzado o la taquicardia ventricular sostenida la hacen de riesgo alto aunque la función esté conservada. Estos pacientes se ingresan siempre.'
    },
    laboratorio: [
      { prueba: 'Proteína C reactiva', utilidad: 'Elevada en hasta el 80% de las pericarditis y de las miocarditis agudas; en la pericarditis es criterio diagnóstico, marca la actividad y guía la duración del tratamiento. Normal no la excluye: el 10 a 20% tiene un fenotipo no inflamatorio.' },
      { prueba: 'Troponina de alta sensibilidad', utilidad: 'Indica necrosis de miocitos. Elevada en casi todas las miocarditis agudas; en la pericarditis señala afectación miocárdica (miopericarditis), que con función conservada no empeora el pronóstico.' },
      { prueba: 'NT-proBNP', utilidad: 'Recomendado al inicio en la sospecha de miocarditis, y repetible al alta y en el seguimiento: predice la insuficiencia cardiaca con FEVI normal o reducida. En la constricción suele ser normal o casi.' },
      { prueba: 'Serología viral', utilidad: 'No de rutina para buscar la causa viral (III C), salvo hepatitis C, VIH y enfermedad de Lyme.' },
      { prueba: 'Líquido pericárdico', utilidad: 'Citología para confirmar el derrame neoplásico (I C); en la purulenta, cociente de glucosa líquido/suero de alrededor de 0,3 y 92% de neutrófilos; en la tuberculosa, adenosina desaminasa (sensibilidad 90%, especificidad 86%), Xpert MTB/RIF e interferón gamma no estimulado.' },
      { prueba: 'Hemograma, creatinina, CK y transaminasas', utilidad: 'Vigilancia del tratamiento antiinflamatorio de la pericarditis, junto con la PCR y el ecocardiograma.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'En la pericarditis, descenso difuso del PR (signo precoz) y elevación difusa del ST en el 20 a 60%; como el pericardio es eléctricamente silente, esos cambios indican inflamación del miocardio subepicárdico. En la miocarditis, ST elevado en el 57,5%, otros cambios ST-T en el 23,5% y bloqueos en el 10%; normal en alrededor del 15%. Bajo voltaje y alternancia eléctrica con derrames grandes.', cutoff: 'Un ECG normal no excluye el diagnóstico' },
      { metodo: 'Criterios diagnósticos del síndrome miopericárdico (calculadora disponible)', interpretacion: 'Pericarditis definitiva: presentación clínica más de un criterio adicional; posible: uno. Miocarditis definitiva: presentación clínica con resonancia o biopsia que la prueban; posible: al menos un criterio adicional con resonancia o biopsia inciertas o no disponibles.', cutoff: 'Más de un criterio en la pericarditis' },
      { metodo: 'Holter y ergometría', interpretacion: 'En el seguimiento de la miocarditis, para documentar la remisión y estratificar el riesgo arrítmico; la TV durante una ergometría a los 6 meses del episodio cuenta como factor de riesgo.', cutoff: 'Dentro de los 6 primeros meses' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma transtorácico', hallazgos: 'Primera prueba de imagen. En la pericarditis, derrame nuevo o que empeora (hasta 60%, en general leve), su repercusión y la fisiología constrictiva. En la miocarditis, aumento del grosor y la ecogenicidad por edema, disfunción global o regional y strain longitudinal reducido incluso con FEVI conservada; derrame en hasta el 25%.' },
      { modalidad: 'Resonancia cardiaca', hallazgos: 'Recomendada en la sospecha de miocarditis con los criterios de Lake Louise actualizados (I B): un criterio T2 (edema) y un criterio T1 (mapeo T1, volumen extracelular o realce tardío de distribución no isquémica); 2 de 2 prueban la miocarditis, 1 de 2 la deja incierta. En la pericarditis, si los criterios clínicos no bastan: edema y realce pericárdico (I B). Repetida en los 6 primeros meses de la miocarditis (I C).' },
      { modalidad: 'Tomografía computarizada', hallazgos: 'Grosor y calcificación del pericardio, masas, derrames tabicados y enfermedad pleuropulmonar (I C). La angio-TC coronaria, o la coronariografía, descarta la coronariopatía obstructiva si se sospecha un SCA (I C).' },
      { modalidad: 'PET con FDG', hallazgos: 'Si el ecocardiograma y la resonancia no son concluyentes (IIa C). Es la prueba que detecta la actividad en la sarcoidosis cardiaca (I B).' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas distintas. <strong>¿Es una pericarditis o una miocarditis, y con qué certeza?</strong>: los criterios diagnósticos de la Tabla 4 y los de Lake Louise. <strong>¿Ingreso o ambulatorio?</strong>: la estratificación del riesgo de la Tabla 7 y las señales de alarma de la pericarditis de la Tabla 16. <strong>¿Cuánto y cuánto tiempo?</strong>: las dosis de la Tabla 13 y el descenso de los corticoides de la Tabla 14. <strong>¿Puncionar ya este derrame?</strong>: el triaje de la Figura 12. Y <strong>¿qué tipo de constricción?</strong>: la Tabla 18.',
    escalas: [
      { nombre: 'Criterios diagnósticos del síndrome miopericárdico (calculadora disponible)', componentes: 'Presentación clínica (dolor torácico o síntomas de infarto, arritmias, insuficiencia cardiaca, muerte súbita abortada) y criterios adicionales. Pericarditis: roce; descenso del PR y elevación difusa del ST; PCR elevada; derrame nuevo o que empeora, o edema y realce pericárdico en resonancia. Miocarditis: hallazgos clínicos inespecíficos; cambios ST-T; troponina elevada; strain, motilidad o FEVI alterados, o edema y realce miocárdico en resonancia.', formula: 'Pericarditis: definitiva con más de un criterio, posible con uno. Miocarditis: definitiva con resonancia o biopsia que la prueban, posible con al menos un criterio y resonancia o biopsia inciertas o no disponibles.', interpretacion: 'Solo la presentación clínica, sin criterios adicionales: improbable o rechazada. Si el ECG cambia, siempre considerar o descartar la miocarditis. En raras ocasiones hay casos asintomáticos, como la miocarditis por inhibidores de puntos de control.' },
      { nombre: 'Criterios de Lake Louise actualizados', componentes: 'Criterio basado en T2: imagen ponderada en T2 o mapeo T2 (edema). Criterio basado en T1: mapeo T1 nativo, mapeo T1 poscontraste (volumen extracelular) o realce tardío de gadolinio de distribución no isquémica. Criterio de apoyo: cine con disfunción o alteraciones de la motilidad; el derrame sugiere pericarditis asociada.', formula: '2 de 2 (T2 y T1): probada. 1 de 2: incierta. Negativa: rechazada.', interpretacion: 'Tener los dos aumenta la especificidad; con uno solo, en un escenario clínico adecuado, puede diagnosticarse una miocarditis posible, con menos especificidad. La inflamación puede detectarse sin contraste, lo que importa en el embarazo.' },
      { nombre: 'Estadios y terminología', componentes: 'Duración de los síntomas y respuesta al tratamiento.', formula: 'Aguda 4 semanas o menos; subaguda (incesante en la pericarditis) de más de 4 semanas a 3 meses; crónica más de 3 meses.', interpretacion: 'Miocarditis fulminante: inicio agudo con inestabilidad que necesita inotrópicos o soporte mecánico. Complicada: con FEVI por debajo de 50%, arritmias ventriculares sostenidas, bloqueo avanzado, insuficiencia cardiaca o choque. Pericarditis incesante: sin intervalo libre de síntomas de más de 4 semanas pese al tratamiento completo, incluidos corticoides, o con recaída precoz en el descenso. Recurrente: nueva tras la remisión. Miocardiopatía inflamatoria: miocarditis crónica con disfunción y remodelado.' },
      { nombre: 'Estratificación del riesgo (calculadora disponible)', componentes: 'Tabla 7 de la ESC 2025, con criterios clínicos y de imagen para cada enfermedad.', formula: 'Alto, intermedio o bajo, por el criterio más grave.', interpretacion: 'Miocarditis de riesgo alto: insuficiencia cardiaca aguda o choque, disnea III a IV refractaria, parada o síncope, FV o TV sostenida, bloqueo AV de alto grado, FEVI nueva por debajo de 40% o realce extenso. Intermedio: disnea nueva o progresiva, TV no sostenida, troponina persistente o que recae, FEVI nueva de 41 a 49% o alteraciones de la motilidad, o FEVI conservada con realce en 2 segmentos o más. Bajo: estable u oligosintomático, FEVI de 50% o más sin realce o con menos de 2 segmentos. Pericarditis de riesgo alto: taponamiento, fiebre de más de 38 °C, constricción efusiva, fracaso del AINE, incesante, derrame de más de 20 mm o realce pericárdico extenso. Intermedio: insuficiencia cardiaca derecha, derrame de 10 a 20 mm o fisiología constrictiva. Bajo: respuesta al tratamiento en 1 a 2 semanas, sin derrame o leve y sin realce pericárdico.' },
      { nombre: 'Señales de alarma en la pericarditis aguda', componentes: 'Tabla 16 de la ESC 2025: indicadores de causa no viral y de complicaciones.', formula: 'Mayores, validados en un estudio prospectivo; menores.', interpretacion: 'Mayores: fiebre de más de 38 °C (HR 3,56), inicio subagudo (HR 3,97), derrame grande de más de 20 mm (HR 2,15), taponamiento (HR 2,15) y falta de respuesta a la aspirina o el AINE tras al menos 1 semana (HR 2,50). Menores: miocarditis asociada, inmunodepresión, traumatismo y anticoagulante oral. En la práctica, alrededor del 25% de las pericarditis agudas tiene al menos un predictor de mal pronóstico y necesita ingreso.' },
      { nombre: 'Clasificación del derrame pericárdico', componentes: 'Inicio, tamaño, distribución y composición (Tabla 10).', formula: 'Tamaño por el diámetro telediastólico máximo: leve por debajo de 10 mm, moderado de 10 a 20 mm, grande de más de 20 mm.', interpretacion: 'Inicio agudo (4 semanas o menos), subagudo (hasta 3 meses) o crónico (más de 3 meses); circunferencial o tabicado; trasudado o exudado. Los derrames moderados o grandes se asocian más a una causa no idiopática.' },
      { nombre: 'Signos ecocardiográficos de taponamiento', componentes: 'Tabla 17 de la ESC 2025.', formula: 'Sensibilidad y especificidad de cada signo.', interpretacion: 'Colapso diastólico de la aurícula derecha: sensibilidad 50 a 100%, especificidad 33 a 100%; si dura más de 0,34 del ciclo, más de 90% y 100%. Colapso diastólico del ventrículo derecho: 48 a 100% y 72 a 100%. Vena cava inferior pletórica (más de 20 mm, colapso respiratorio de menos de 50%): 97% y 40%. Además, derrame grande con corazón bamboleante y variación respiratoria de la onda E mitral de más de 25 a 30% y tricuspídea de más de 40 a 60%.' },
      { nombre: 'Triaje del derrame con riesgo de taponamiento (calculadora disponible)', componentes: 'Figura 12 de la ESC 2025: etiología, presentación clínica e imagen, cada criterio con su peso.', formula: 'Suma de los puntos de las tres categorías.', interpretacion: 'La figura dice que con 6 puntos o más se hace pericardiocentesis con drenaje; su leyenda, que se considera inmediata con más de 6 puntos de al menos dos categorías; el texto, que más de 6 indica una pericardiocentesis urgente. Por debajo, se pospone y se da tratamiento antiinflamatorio empírico. Es un consenso de expertos, y en el paciente inestable la punción no espera a ninguna puntuación.' },
      { nombre: 'Dosis y duración del tratamiento de la pericarditis (calculadora disponible)', componentes: 'Tabla 13 de la ESC 2025.', formula: 'Dosis de ataque hasta la remisión y después descenso.', interpretacion: 'Aspirina 750 a 1000 mg cada 8 h, 1 a 2 semanas, bajando 250 mg cada 1 a 2 semanas. Ibuprofeno 600 a 800 mg cada 8 h, bajando 200 mg. Indometacina 25 a 50 mg cada 8 h, bajando 25 mg. Colchicina 0,5 mg al día (por debajo de 70 kg o con insuficiencia renal grave) o cada 12 h, 3 a 6 meses, sin descenso. Prednisona 0,2 a 0,5 mg/kg/día, 2 a 4 semanas, con descenso de varios meses. Solo en las recurrencias: azatioprina, IGIV, anakinra 1 a 2 mg/kg/día hasta 100 mg y rilonacept.' },
      { nombre: 'Descenso de los corticoides (calculadora disponible)', componentes: 'Tabla 14 de la ESC 2025.', formula: 'Escalón según la dosis diaria de prednisona.', interpretacion: 'Más de 50 mg: bajar 10 mg/día cada 1 a 2 semanas. De 50 a 25 mg: 5 a 10 mg/día cada 1 a 2 semanas. De 25 a 15 mg: 2,5 mg/día cada 2 a 4 semanas. Por debajo de 15 mg: 1,25 a 2,5 mg/día cada 2 a 6 semanas. Cada bajada, solo con el paciente asintomático y la PCR normal. Por debajo de 15 mg está el umbral habitual de las recurrencias.' },
      { nombre: 'Síndromes constrictivos', componentes: 'Tabla 18 de la ESC 2025.', formula: 'Transitoria, efusivo-constrictiva o crónica.', interpretacion: 'Transitoria: patrón reversible tras la recuperación espontánea o el antiinflamatorio; se tratan 3 a 6 meses antes de pensar en cirugía. Efusivo-constrictiva: la presión de la aurícula derecha no baja un 50% o por debajo de 10 mmHg tras la pericardiocentesis; también se diagnostica por imagen. Crónica: constricción que persiste tras 3 a 6 meses; pericardiectomía radical.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Pericarditis aguda: diagnóstico y estratificación',
      color: '#7a3b4f',
      definicion: 'Síndrome inflamatorio del pericardio, con o sin derrame, de 4 semanas o menos de evolución. Es definitiva con una presentación clínica compatible y más de un criterio adicional, y posible con uno solo.',
      fisiopatologia: 'El roce entre las dos hojas inflamadas explica que el dolor empeore con la inspiración, el decúbito y la deglución; el dolor en el borde del trapecio se transmite por el nervio frénico. El pericardio es eléctricamente silente: los cambios del ECG indican que el miocardio subepicárdico también está inflamado. El pericardio inflamado se neovasculariza y realza con contraste en la TC y la resonancia.',
      epidemiologia: 'Incidencia de 3 a 32 casos por 100 000 personas-año, más en varones y jóvenes. Supone el 0,2% de los ingresos cardiovasculares y el 5% de las consultas urgentes por dolor torácico. En los países desarrollados es idiopática o viral en el 50% de los pacientes ingresados y en más del 80% de los ambulatorios; donde la tuberculosis es endémica, esta causa alrededor del 70%.',
      factores_riesgo: [
        'Infección viral reciente respiratoria o gastrointestinal',
        'Intervenciones y cirugía cardiaca (síndrome poslesión cardiaca)',
        'Enfermedades inflamatorias sistémicas y autoinmunes',
        'Cáncer, sobre todo de pulmón y mama, linfomas y leucemias',
        'Tuberculosis, sobre todo con VIH en zonas endémicas',
        'Variantes genéticas autoinflamatorias, presentes en el 5 a 15% de las recurrencias'
      ],
      clinica: 'Dolor torácico en el 85 a 90%: agudo, pleurítico, que mejora sentado e inclinado hacia delante y empeora con la inspiración, el decúbito y la deglución. Roce pericárdico en hasta un tercio, que puede desaparecer al aparecer el derrame. Derrame en hasta el 60%, en general leve. El fenotipo inflamatorio añade fiebre de más de 38 °C (70%), PCR elevada (80 a 90%) y derrame pleural (alrededor del 50%). En el anciano hay más disnea, fibrilación auricular y derrame, y menos dolor, fiebre y cambios del ECG.',
      criterios_dx: 'Definitiva: presentación clínica más de un criterio adicional; posible: con uno (Tabla 4). Los criterios son el roce, el descenso del PR con elevación difusa del ST, la PCR elevada y el derrame nuevo o que empeora, o el edema y realce pericárdico en resonancia. En todos, valoración completa con historia, exploración, radiografía, troponina, PCR, NT-proBNP, ECG y ecocardiograma (I C). Resonancia si los criterios clínicos no bastan (I B). Coronariografía o angio-TC coronaria si se sospecha un SCA (I C).',
      laboratorio: 'PCR elevada en el 79 a 90%: es criterio diagnóstico, marca la actividad y guía la duración del tratamiento, pero normal no excluye. Troponina elevada si hay afectación miocárdica, la miopericarditis. Sin serología viral de rutina (III C), salvo hepatitis C, VIH y Lyme.',
      imagen: 'Ecocardiograma: derrame, su repercusión hemodinámica y la fisiología constrictiva. Resonancia: edema y realce tardío del pericardio. TC: grosor, calcificación, masas, derrames tabicados y enfermedad pleuropulmonar (I C).',
      complementarios: 'ECG con descenso difuso del PR, signo precoz, y elevación difusa del ST en hasta el 60%, sobre todo en jóvenes; un ECG normal no la excluye. La fibrilación auricular puede aparecer en predispuestos. PET con FDG si el ecocardiograma y la resonancia no concluyen (IIa C).',
      dx_diferencial: 'Síndrome coronario agudo, insuficiencia cardiaca congestiva, neumonía con pleuritis, tromboembolia pulmonar, EPOC y vasculitis. Los cambios del ECG obligan siempre a considerar o descartar una miocarditis asociada.',
      tx_medico: 'Pericarditis de riesgo alto: ingreso para vigilancia y tratamiento (I B) y búsqueda de la causa. Sin rasgos de riesgo alto: tratamiento ambulatorio empírico sin búsqueda de la causa si responde, con revisión en 1 a 2 semanas. Restricción del ejercicio hasta la remisión, al menos 1 mes (I C).',
      tx_farmacologico: 'Antiinflamatorio empírico: aspirina o AINE a dosis altas con inhibidor de la bomba de protones (I B) más colchicina (I A). Los corticoides no son la primera opción sin una indicación específica (III C). Detalle de dosis en la ficha de tratamiento.',
      tx_intervencionista: 'No aplica en la pericarditis sin derrame significativo: el drenaje se reserva para el derrame y el taponamiento.',
      criterios_uci: 'Taponamiento o inestabilidad hemodinámica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'El ingreso del paciente de riesgo alto permite reconocer y tratar pronto las complicaciones, sobre todo el taponamiento.',
      seguimiento_ambulatorio: 'Revisión en 1 a 2 semanas si se trata en casa. Tras el alta (Tabla 15): clínica, ECG, troponina y PCR en el primer mes y a los 3 a 6 meses, y clínica y ECG también a los 12 meses; ecocardiograma en el primer mes, que se repite a los 3 a 6 meses si es complicada o salió anormal.',
      pronostico: 'Remite con el tratamiento en 4 a 6 semanas. Mortalidad hospitalaria de alrededor del 1%, mayor en ancianos y con coinfecciones graves. Taponamiento y constricción en menos del 1% de las formas virales o idiopáticas.',
      algoritmo: [
        'Dolor pleurítico o posicional: historia, exploración, ECG, radiografía, laboratorio y ecocardiograma',
        'Definitiva con más de un criterio adicional; posible con uno',
        'Buscar riesgo alto: fiebre, inicio subagudo, derrame grande, taponamiento, fracaso del AINE',
        'Riesgo alto: ingreso y búsqueda de la causa',
        'Sin riesgo alto: antiinflamatorio y colchicina en casa, revisión en 1 a 2 semanas'
      ]
    },
    {
      nombre: 'Pericarditis aguda: tratamiento antiinflamatorio',
      color: '#8c3a4f',
      definicion: 'Tratamiento del primer episodio, que persigue tres cosas: aliviar el dolor, alcanzar la remisión clínica y prevenir las complicaciones, sobre todo las recurrencias y la constricción. La remisión clínica es la desaparición de los síntomas con normalización de la PCR, el ECG, el derrame y la inflamación en la resonancia.',
      fisiopatologia: 'La frecuencia cardiaca aumenta la fricción entre las hojas inflamadas, y por eso se restringe el ejercicio y se añade un betabloqueante si los síntomas persisten con frecuencia alta. La colchicina actúa sobre la vía que acaba generando interleucina 1. Omitir la colchicina y usar corticoides a dosis altas con descenso rápido son factores de riesgo de recurrencia y de evolución crónica.',
      epidemiologia: 'Sin colchicina recurre el 20 a 30%, y tras una primera recurrencia mal tratada (descenso rápido, sin colchicina o con corticoides) puede llegar al 50%.',
      factores_riesgo: [
        'No dar colchicina',
        'Corticoides a dosis altas con descenso rápido',
        'Bajar la prednisona por debajo de 15 mg/día deprisa, que es el umbral habitual de las recurrencias'
      ],
      clinica: 'Con buena respuesta, el dolor, la fiebre y la PCR ceden y la pericarditis remite en 4 a 6 semanas. La falta de respuesta a la aspirina o al AINE tras al menos 1 semana es un rasgo de riesgo alto.',
      criterios_dx: 'La dosis de ataque se mantiene hasta que ceden los síntomas y se normalizan la PCR, el ECG y el ecocardiograma; después se desciende. En los casos complicados y difíciles de tratar, la PCR y la resonancia guían la duración y miden la respuesta; en los no complicados basta el seguimiento clínico con o sin ecocardiograma.',
      laboratorio: 'PCR seriada para decidir cuándo bajar. Vigilancia con hemograma, creatinina, CK y transaminasas durante el tratamiento.',
      imagen: 'Ecocardiograma de control; resonancia en los casos difíciles, sobre todo antes de bajar o retirar el tratamiento.',
      complementarios: 'ECG de control hasta su normalización.',
      dx_diferencial: 'Si no responde, buscar una causa específica: tuberculosis, cáncer, enfermedad sistémica o miocarditis asociada.',
      tx_medico: 'Restricción del ejercicio hasta la remisión, al menos 1 mes, de forma individualizada (I C). Betabloqueante, o ivabradina si no lo tolera, si persisten los síntomas con frecuencia en reposo de más de 75 lpm pese al antiinflamatorio completo (IIa C). La miopericarditis se trata como una pericarditis.',
      tx_farmacologico: 'Aspirina 750 a 1000 mg cada 8 h o ibuprofeno 600 a 800 mg cada 8 h durante 1 a 2 semanas, con inhibidor de la bomba de protones (I B), y descenso de 250 o 200 mg cada 1 a 2 semanas. Más colchicina 0,5 mg al día por debajo de 70 kg o con insuficiencia renal grave, y 0,5 mg cada 12 h en los demás, durante al menos 3 meses (I A). <strong>Antes de darla, revisar los demás fármacos:</strong> con claritromicina o ciclosporina y daño renal o hepático está contraindicada (etiqueta de Estados Unidos, 2023). Aspirina si hay cardiopatía isquémica o ya toma antiagregantes. Si la aspirina y los AINE están contraindicados o fracasan, o hay una indicación específica (enfermedad sistémica con corticoide, síndrome pospericardiotomía, pericarditis posvacuna, insuficiencia renal grave, anticoagulante oral), prednisona 0,2 a 0,5 mg/kg/día con colchicina (IIa C), nunca como primera opción sin indicación (III C).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Cada bajada del corticoide, solo con el paciente asintomático y la PCR normal. La colchicina no se desciende: se retira la última, tras una remisión estable. Con corticoides, calcio de 1200 a 1500 mg/día y vitamina D de 800 a 1000 UI/día; bisfosfonato en varones de 50 años o más y mujeres posmenopáusicas que empiezan un tratamiento largo con 5 a 7,5 mg/día o más.',
      pronostico: 'Con aspirina o AINE más colchicina, la mayoría remite en 4 a 6 semanas; la colchicina es lo que más reduce las recurrencias.',
      figura: 'tratamiento-pericarditis',
      algoritmo: [
        'Aspirina o ibuprofeno a dosis altas cada 8 h con protector gástrico',
        'Más colchicina ajustada al peso durante al menos 3 meses',
        'Dosis plena hasta que ceda el dolor y se normalice la PCR',
        'Descender la aspirina o el AINE; la colchicina se retira la última',
        'Si fracasan o están contraindicados: corticoide a dosis baja o moderada con colchicina'
      ]
    },
    {
      nombre: 'Pericarditis incesante y recurrente',
      color: '#6b2e45',
      definicion: 'Incesante: síntomas persistentes sin un intervalo libre de más de 4 semanas pese al tratamiento completo, incluidos los corticoides, o recaída precoz durante el descenso. Recurrente: nueva pericarditis tras un primer episodio documentado, un intervalo sin síntomas y la retirada completa del tratamiento. Crónica: más de 3 meses.',
      fisiopatologia: 'En la mayoría de las recurrencias se supone una patogenia autoinflamatoria o autoinmune, por el fenotipo, la latencia de semanas desde el primer episodio, los autoanticuerpos y la respuesta a los antiinflamatorios e inmunosupresores. El fenotipo inflamatorio (fiebre, PCR elevada, derrames) responde bien a la colchicina y a los anti-IL-1; en las enfermedades autoinflamatorias, el inflamosoma produce interleucina 1 en exceso.',
      epidemiologia: 'Recurre el 15 a 30% tras un primer episodio, casi siempre en los 18 meses siguientes, y hasta el 50% tras una primera recurrencia mal tratada. Alrededor del 10% tiene síntomas continuos sin remisión. Las mujeres recurren más (HR 1,67). Hay mutaciones en el 5 a 15% de las recurrencias y casos familiares en el 4 a 10%.',
      factores_riesgo: [
        'Primer episodio tratado sin colchicina',
        'Corticoides, sobre todo a dosis altas con descenso rápido',
        'Descenso demasiado rápido del tratamiento',
        'Sexo femenino y enfermedades autoinmunes',
        'Historia familiar de pericarditis o de fiebre periódica'
      ],
      clinica: 'Los síntomas se parecen a los de los ataques previos, aunque suelen ser más leves. La incesante puede progresar directamente a constricción en pocos meses; la recurrente idiopática casi nunca lo hace.',
      criterios_dx: 'Historia familiar con genealogía en las recurrencias (I C). Estudio genético si es una recurrencia de fenotipo inflamatorio refractaria al tratamiento convencional, sobre todo con mala respuesta a la colchicina y los anti-IL-1 (IIa B). En los casos dudosos, resonancia para valorar la inflamación antes de bajar o retirar el tratamiento. Biopsia pericárdica o epicárdica en el derrame recidivante sin diagnóstico tras imagen y laboratorio (IIb C).',
      laboratorio: 'La PCR define el fenotipo: en el inflamatorio está elevada y es la que indica los anti-IL-1; en el no inflamatorio (10 a 20%) es normal o apenas alta, y esos casos son difíciles de tratar. En las enfermedades con firma de interferón tipo I, la PCR no es un marcador fiable.',
      imagen: 'Resonancia con edema o realce pericárdico: demuestra inflamación activa y permite indicar un anti-IL-1 aunque la PCR sea normal.',
      complementarios: 'Estudio genético de enfermedades autoinflamatorias si hay recurrencias múltiples, historia familiar o mala respuesta a la colchicina.',
      dx_diferencial: 'Las enfermedades autoinflamatorias monogénicas, como la fiebre mediterránea familiar (serositis de 1 a 3 días) y el TRAPS (fiebre durante semanas), y las enfermedades autoinmunes sistémicas. Una evolución con recurrencias múltiples no es la habitual de la pericarditis viral y obliga a buscar la causa.',
      tx_medico: 'Seguimiento a largo plazo (I C) y restricción del ejercicio hasta la remisión. Ante una recaída, no subir el corticoide ni reintroducirlo si se puede evitar.',
      tx_farmacologico: 'Colchicina siempre, al menos 6 meses, con aspirina o AINE (o indometacina 25 a 50 mg cada 8 h) o con corticoide a dosis baja o moderada; triple terapia en los casos difíciles, y vía intravenosa si hace falta. Si recae durante el descenso del corticoide, seguir con la colchicina y añadir un AINE en lugar de subir el corticoide. Con dependencia de corticoides, resistencia a la colchicina y PCR elevada: anakinra 1 a 2 mg/kg/día hasta 100 mg o rilonacept (I A); con inflamación en resonancia, aunque la PCR sea normal (IIa C). Hidroxicloroquina en la refractaria a corticoides y anti-IL-1 (IIb B). Azatioprina como ahorrador de corticoides e IGIV, con menos evidencia.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Seguimiento a largo plazo para detectar la progresión y nuevas complicaciones (I C). El anakinra se desciende tras la remisión durante al menos 3 a 6 meses; la colchicina se retira la última.',
      pronostico: 'Empeora mucho la calidad de vida, pero la progresión a constricción es despreciable (menos del 1%) y menor que tras un solo episodio agudo, salvo que haya una causa específica.',
      algoritmo: [
        'Recaída: confirmar con síntomas, PCR e imagen',
        'Colchicina al menos 6 meses con aspirina, AINE o corticoide a dosis baja',
        'Recaída al bajar el corticoide: añadir AINE, no subirlo',
        'Dependencia de corticoides con PCR alta o inflamación en resonancia: anakinra o rilonacept',
        'Refractaria: hidroxicloroquina, azatioprina o IGIV; buscar causa genética'
      ]
    },
    {
      nombre: 'Síndrome poslesión cardiaca',
      color: '#8a4a5c',
      definicion: 'Término paraguas para las pericarditis que siguen a una lesión del corazón: la pericarditis tardía tras el infarto (síndrome de Dressler), el síndrome pospericardiotomía y la pericarditis postraumática, con o sin sangrado, hoy a menudo iatrogénica por intervenciones cardiovasculares.',
      fisiopatologia: 'Se supone autoinmune, desencadenado por el sangrado pericárdico o la apertura de la pleura. Lo apoyan la latencia de unas semanas, la respuesta a los antiinflamatorios y la posibilidad de recurrencias.',
      epidemiologia: 'El síndrome de Dressler aparece en menos del 1% de los infartos, sobre todo los grandes o con reperfusión tardía, 1 a 2 semanas después. La pericarditis tras la ablación de la fibrilación auricular llega al 10%, y estas formas aumentan con el número de procedimientos.',
      factores_riesgo: [
        'Cirugía cardiaca con apertura del pericardio o de la pleura',
        'Infarto extenso o reperfundido tarde',
        'Implante de dispositivos y ablación de arritmias',
        'Traumatismo torácico'
      ],
      clinica: 'Afectación pleuropericárdica: fiebre, dolor pericárdico o pleurítico, roces y derrames pericárdico y pleural, a veces con infiltrados pulmonares.',
      criterios_dx: 'Al menos 2 de 5 criterios: fiebre sin otra causa, dolor pericárdico o pleurítico, roce pericárdico o pleural, derrame pericárdico y derrame pleural con PCR elevada. Demostrar la inflamación, con la PCR elevada, es imprescindible para separarlo de las consecuencias mecánicas de la cirugía.',
      laboratorio: 'PCR elevada como prueba de inflamación sistémica. Sin ella, los derrames posoperatorios no se tratan con AINE ni con colchicina.',
      imagen: 'Imagen multimodal en los casos complicados: derrames tabicados y signos de inflamación. Tras un infarto, un derrame de más de 10 mm en telediástole obliga a buscar una rotura cardiaca subaguda.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Los derrames pericárdicos y pleurales precoces tras la cirugía cardiaca, frecuentes y que suelen desaparecer solos, sin inflamación sistémica; y la rotura cardiaca subaguda tras el infarto.',
      tx_medico: 'Seguimiento cuidadoso para excluir la evolución a constricción (IIa C).',
      tx_farmacologico: 'Antiinflamatorio como en la pericarditis aguda, para acelerar la remisión y reducir las recurrencias (I B). Tras un infarto y en quien ya toma antiagregantes, aspirina a dosis altas como primera opción (I C); en la pericarditis precoz tras el infarto, 5 a 7 días de aspirina con colchicina. Anti-IL-1 en el refractario (I B). Prevención: colchicina desde 48 a 72 h antes de la cirugía cardiaca y durante 1 mes (IIa A), 0,5 mg una vez al día con 70 kg o menos y cada 12 h por encima, sin dosis de carga.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Vigilar la evolución a constricción, cuyo riesgo es intermedio (2 a 5%).',
      pronostico: 'Bueno con el tratamiento antiinflamatorio; el riesgo de constricción es intermedio, del 2 al 5%.',
      algoritmo: [
        'Fiebre, dolor o derrames semanas después de una lesión cardiaca',
        'Al menos 2 de 5 criterios con PCR elevada',
        'Aspirina a dosis altas si hubo infarto o toma antiagregantes; si no, AINE',
        'Más colchicina; anti-IL-1 si es refractario',
        'Prevenir con colchicina en la cirugía cardiaca'
      ]
    },
    {
      nombre: 'Pericarditis tuberculosa, purulenta y neoplásica',
      color: '#5c3a2e',
      definicion: 'Las tres causas no idiopáticas que más pesan en el pronóstico. Tuberculosa: definitiva con bacilos en el líquido o el tejido pericárdico, y probable con tuberculosis en otro órgano, exudado linfocítico con adenosina desaminasa o interferón gamma elevados, o respuesta al tratamiento en zona endémica. Purulenta: pus macroscópico o microscópico en el pericardio. Neoplásica: infiltración maligna confirmada por citología o biopsia; más que pericarditis, suele ser un derrame neoplásico.',
      fisiopatologia: 'La tuberculosa evoluciona en cuatro etapas consecutivas: seca, con derrame (hasta el 80%), de reabsorción y constrictiva; el tratamiento precoz puede frenar la progresión. La neoplásica se debe sobre todo a diseminación linfática (pulmón) o hematógena (mama), y también a linfomas, leucemias, melanoma o cáncer de órganos vecinos; el mesotelioma primario es raro.',
      epidemiologia: 'Tuberculosa: hasta el 4% de la enfermedad pericárdica en países de renta alta, y la causa del derrame significativo en el 90% de las personas con VIH y en el 50 a 70% sin VIH en países con mucha tuberculosis; mortalidad del 17 a 40% a los 6 meses. Purulenta: menos del 1% de las pericarditis agudas en Occidente, sobre todo por estafilococos y estreptococos, con empiema (50%) o neumonía (33%). En dos tercios de los pacientes con cáncer, la afectación pericárdica no es maligna, sino por radiación, quimioterapia o infecciones.',
      factores_riesgo: [
        'VIH y procedencia de una zona endémica de tuberculosis',
        'Inmunosupresión y cirugía torácica: Staphylococcus aureus y hongos',
        'Empiema o neumonía',
        'Cáncer de pulmón y de mama, linfomas, leucemias y melanoma'
      ],
      clinica: 'Tuberculosa: pericarditis con derrame, a menudo hemático, con fisiología efusivo-constrictiva tras el drenaje. Purulenta: enfermedad febril grave en la que puede predominar la sepsis o el choque séptico. Neoplásica: derrame moderado a grande o taponamiento, con o sin masas en la imagen.',
      criterios_dx: 'Tuberculosa: pericardiocentesis diagnóstica si las pruebas no invasivas no la confirman (I C); en zona no endémica, biopsia si lleva más de 3 semanas sin diagnóstico (IIb C). Purulenta: pericardiocentesis urgente o ventana quirúrgica ante la sospecha (I C), sea cual sea la hemodinámica. Neoplásica: citología del líquido (I C); pericardiocentesis en el derrame moderado o grande si la imagen no da el diagnóstico (IIa C), y biopsia si tampoco la citología (IIb C).',
      laboratorio: 'Tuberculosa: adenosina desaminasa (sensibilidad 90%, especificidad 86%), Xpert MTB/RIF (especificidad 100%, sensibilidad 64%, 78% en biopsia), cultivo (sensibilidad 53 a 75%, más de 3 semanas) e interferón gamma no estimulado, el más preciso. Purulenta: cociente de glucosa líquido/suero de alrededor de 0,3 y 92% de neutrófilos, frente a 0,7 y 50% en la tuberculosa y 0,8 y 55% en la neoplásica. Los marcadores tumorales del líquido no bastan para separar el derrame maligno del benigno.',
      imagen: 'TC con contraste, muy útil para la causa del derrame grande y para ver masas; ecocardiograma para guiar el drenaje y vigilar la reacumulación.',
      complementarios: 'Cultivos bacterianos, micóticos y de micobacterias del líquido, de sangre y de tejido.',
      dx_diferencial: 'Entre sí, por el líquido: glucosa, celularidad y proporción de neutrófilos.',
      tx_medico: 'Neoplásica: equipo multidisciplinar con oncología y radioterapia; la radioterapia controla bien el derrame de los tumores radiosensibles, como linfomas y leucemias.',
      tx_farmacologico: 'Tuberculosa: rifampicina, isoniazida, pirazinamida y etambutol 2 meses y luego isoniazida y rifampicina 4 meses (I C); empírico en zona endémica con derrame exudativo tras excluir otras causas (I C), pero no en zona no endémica (III C); corticoide adyuvante en VIH negativos (IIa C). Purulenta: antimicrobiano intravenoso empírico y después dirigido, al menos 3 semanas; fibrinólisis intrapericárdica (IIa B). Neoplásica: tratamiento antineoplásico sistémico (I C); intrapericárdico, como cisplatino en pulmón o tiotepa en mama, si es refractario (IIb C).',
      tx_intervencionista: 'Tuberculosa: pericardiectomía si no mejora o empeora tras 4 a 8 semanas de tratamiento (I C). Purulenta: drenaje quirúrgico completo, pericardiotomía subxifoidea con lavado, y pericardiectomía si fracasa. Neoplásica: pericardiocentesis en el taponamiento (I C), drenaje prolongado de 3 a 6 días (I B), y ventana, pericardiotomía o pericardiotomía con balón en la recidiva.',
      criterios_uci: 'Purulenta con sepsis o choque séptico; taponamiento.',
      criterios_tips: 'Pericardiotomía percutánea con balón solo en casos muy seleccionados, como el derrame neoplásico recidivante o la contraindicación absoluta de cirugía.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilar la reacumulación: el derrame purulento es tabicado y se reacumula rápido, y el neoplásico recidiva en más del 50%.',
      seguimiento_ambulatorio: 'Tuberculosa: vigilar la constricción, que antes del tratamiento eficaz aparecía en hasta el 50% a los 6 meses y hoy en el 5 a 25%.',
      pronostico: 'Riesgo de constricción del 20 a 30% en la bacteriana, sobre todo purulenta, y del 2 a 5% en la neoplásica. La neoplásica con taponamiento indica enfermedad avanzada y tiene mal pronóstico a corto plazo.',
      algoritmo: [
        'Derrame con fiebre, sepsis, cáncer o tuberculosis posible: drenaje y análisis del líquido',
        'Purulenta: drenaje quirúrgico urgente y antibiótico intravenoso al menos 3 semanas',
        'Tuberculosa: 6 meses de antituberculosos; pericardiectomía si no mejora en 4 a 8 semanas',
        'Neoplásica: citología, drenaje prolongado y tratamiento oncológico',
        'Vigilar la reacumulación y la constricción'
      ]
    },
    {
      nombre: 'Derrame pericárdico',
      color: '#2e5c6b',
      definicion: 'Aumento del líquido pericárdico por encima de los 10 a 50 mL normales. Se clasifica por inicio (agudo de 4 semanas o menos, subagudo hasta 3 meses, crónico de más de 3 meses), tamaño en telediástole (leve por debajo de 10 mm, moderado de 10 a 20 mm, grande de más de 20 mm), distribución (circunferencial o tabicado) y composición (trasudado o exudado).',
      fisiopatologia: 'La inflamación produce un exudado; la presión venosa sistémica alta de la insuficiencia cardiaca o la hipertensión pulmonar reduce la reabsorción y produce un trasudado; también puede deberse a un drenaje linfático menor. La clínica depende sobre todo de la velocidad con que se acumula.',
      epidemiologia: 'Incidencia del 3% y prevalencia del 6 a 9% en los laboratorios de ecocardiografía, y presente en el 14% de las TC de tórax. En los moderados o grandes de países desarrollados: idiopáticos hasta el 50%, cáncer del 10 a 32%, infecciones del 15 a 30%, iatrogénicos del 15 a 20% y conectivopatías del 5 a 15%; en zonas endémicas, tuberculosis en más del 60%. Hasta el 60% se asocia a una enfermedad conocida o no, como el hipotiroidismo.',
      factores_riesgo: [
        'Cáncer',
        'Infecciones, incluida la tuberculosis',
        'Intervenciones y cirugía cardiacas',
        'Conectivopatías',
        'Hipotiroidismo',
        'Insuficiencia cardiaca e hipertensión pulmonar, como trasudado'
      ],
      clinica: 'Muchos pacientes no tienen síntomas y el derrame es un hallazgo. Los síntomas clásicos son disnea de esfuerzo que progresa a ortopnea, dolor torácico y sensación de plenitud; la compresión de estructuras vecinas da náuseas, disfagia, ronquera e hipo.',
      criterios_dx: 'Ecocardiograma para el diagnóstico, el tamaño, la repercusión y el seguimiento. Triaje (Figura 19): taponamiento, o derrame moderado a grande sintomático con sospecha neoplásica o bacteriana, a pericardiocentesis con drenaje; con pericarditis, tratar como pericarditis; con una enfermedad sistémica, tratar la enfermedad; grande (más de 20 mm) y crónico (más de 3 meses) sin síntomas, seguimiento ambulatorio.',
      laboratorio: 'PCR para saber si hay inflamación: sin PCR elevada ni inflamación en la imagen, no se dan antiinflamatorios, y el derrame sin marcadores inflamatorios tiene más riesgo de causa neoplásica (razón de verosimilitud 2,9). La PCR se mide antes de la pericardiocentesis, porque sube después. Los criterios de Light del derrame pleural no sirven para el líquido pericárdico: clasifican demasiados como exudados.',
      imagen: 'Ecocardiograma como herramienta principal. TC y resonancia para la inflamación local, las masas, los derrames tabicados y las alteraciones torácicas asociadas; TC para la enfermedad pleuropulmonar (I C).',
      complementarios: 'Radiografía de tórax y ECG en la valoración inicial.',
      dx_diferencial: 'El exudado inflamatorio frente al trasudado de la insuficiencia cardiaca o la hipertensión pulmonar, y el derrame de una enfermedad sistémica no conocida.',
      tx_medico: 'Tratar la causa siempre que se pueda. El derrame grande, crónico, idiopático y con pocos o ningún síntoma, sin pericarditis, se trata de forma conservadora: el riesgo de taponamiento es de solo 2,2% al año y sin muertes. Si en el seguimiento aparecen síntomas o repercusión hemodinámica, drenaje.',
      tx_farmacologico: 'Antiinflamatorio solo si hay inflamación pericárdica, con PCR elevada o inflamación en la imagen; sin ella no se recomienda. Si se asocia a una enfermedad sistémica, su tratamiento específico.',
      tx_intervencionista: 'Pericardiocentesis guiada por ecocardiograma, TC o fluoroscopia en el taponamiento, la sospecha bacteriana o neoplásica y el derrame moderado a grande sintomático pese al tratamiento médico (I C). Drenaje quirúrgico si la percutánea no es factible o el derrame es purulento (I C). Ventana pleuropericárdica en el derrame recidivante (I C). Sin agentes esclerosantes como el talco, que inducen constricción.',
      criterios_uci: 'Taponamiento.',
      criterios_tips: 'Ventana pleuropericárdica o pericardiotomía con balón en el derrame recidivante.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Leve, idiopático y sin síntomas: sin vigilancia específica ni restricción del ejercicio si la PCR es normal. Al menos moderado y sin síntomas: cada 6 meses con ecocardiograma y PCR, idealmente en un centro especializado, y consulta si aparecen disnea, cansancio o dolor.',
      pronostico: 'Depende de la causa: el derrame es un marcador de la gravedad de la enfermedad de base. El leve, idiopático y asintomático tiene buen pronóstico.',
      algoritmo: [
        'Derrame en el ecocardiograma: tamaño, repercusión y PCR',
        'Taponamiento o sospecha bacteriana o neoplásica: pericardiocentesis con drenaje',
        'Con pericarditis: tratar como pericarditis',
        'Con enfermedad sistémica: tratar la enfermedad',
        'Grande, crónico e idiopático sin síntomas: vigilar cada 6 meses'
      ]
    },
    {
      nombre: 'Taponamiento cardiaco',
      color: '#8c2e2e',
      definicion: 'Síndrome pericárdico en el que el derrame dificulta el llenado diastólico hasta reducir el gasto cardiaco. Es un fenómeno de última gota: un pequeño aumento del volumen lo desencadena y la extracción de poco líquido mejora mucho al paciente.',
      fisiopatologia: 'El pericardio es poco distensible: si el líquido se acumula deprisa, como en el hemopericardio, bastan 200 a 300 mL; si se acumula despacio, pueden llegar a 1 o 2 litros antes del taponamiento. El pulso paradójico se debe a una interdependencia ventricular exagerada: los ventrículos no pueden expandirse y lo que gana un lado lo pierde el otro.',
      epidemiologia: 'Raro en la pericarditis aguda viral o idiopática (1 a 2%) y más frecuente cuando la causa no es idiopática (20%). Causas por frecuencia: neoplasias, iatrogenia y traumatismo, pericarditis y tuberculosis; menos a menudo, conectivopatías, síndrome poslesión cardiaca, infarto, disección aórtica, uremia, infección bacteriana y neumopericardio.',
      factores_riesgo: [
        'Cáncer con afectación pericárdica',
        'Intervenciones cardiovasculares y traumatismo',
        'Tuberculosis y pericarditis purulenta',
        'Disección aórtica e infarto',
        'Insuficiencia renal y conectivopatías'
      ],
      clinica: 'Tríada de Beck (hipotensión, ingurgitación yugular y ruidos apagados), típica del taponamiento quirúrgico agudo, que puede faltar en el médico de acumulación lenta. Taquicardia y presión sistólica por debajo de 90 mmHg en el agudo. Pulso paradójico: caída inspiratoria de la sistólica de 10 mmHg o más. Disnea, cansancio y molestia torácica. ECG con taquicardia, bajo voltaje y alternancia eléctrica; silueta cardiaca agrandada en la radiografía.',
      criterios_dx: 'Diagnóstico clínico, con historia, síntomas y signos, confirmado por ecocardiograma: colapso diastólico de la aurícula derecha (si dura más de 0,34 del ciclo, sensibilidad de más de 90% y especificidad de 100%), colapso diastólico del ventrículo derecho, variación respiratoria de la onda E mitral de más de 25 a 30% y tricuspídea de más de 40 a 60%, vena cava de más de 20 mm que colapsa menos de 50% y corazón bamboleante. La puntuación de triaje (Figura 12) ayuda a decidir si la punción es inmediata o puede esperar.',
      laboratorio: 'Análisis del líquido extraído según la sospecha: citología para el derrame maligno, cultivos y estudio de tuberculosis.',
      imagen: 'Ecocardiograma para confirmar y guiar la punción. TC con contraste para la causa del derrame grande. Radiografía con cardiomegalia.',
      complementarios: 'ECG: microvoltaje y alternancia eléctrica por el corazón que oscila dentro del derrame.',
      dx_diferencial: 'La pericarditis efusivo-constrictiva, que se descubre al drenar: la presión de la aurícula derecha no baja un 50% o por debajo de 10 mmHg. La insuficiencia tricuspídea o el fallo derecho también pueden mantenerla alta.',
      tx_medico: 'Ingreso para tratamiento y vigilancia: identifica a un paciente de riesgo alto con probable causa no viral. Evitar la ventilación con presión positiva y los diuréticos; los líquidos pueden estabilizar temporalmente mientras llega la punción urgente.',
      tx_farmacologico: 'Si la puntuación permite posponer la punción, tratamiento antiinflamatorio empírico. Después, el tratamiento de la causa: antituberculosos, antibióticos o antineoplásicos.',
      tx_intervencionista: 'Pericardiocentesis guiada por ecocardiograma, TC o fluoroscopia (I C), sin demora en el inestable, por vía subxifoidea con aguja de 16 a 20 G. Drenar menos de 500 mL de golpe para evitar el síndrome de descompresión pericárdica y dejar el catéter hasta que drene menos de 30 mL al día. Complicaciones del 4 al 10%. Drenaje quirúrgico en la purulenta o en el sangrado urgente.',
      criterios_uci: 'Inestabilidad hemodinámica; en todo taponamiento, ingreso.',
      criterios_tips: 'Ventana pericárdica si no mejora tras la pericardiocentesis con drenaje.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilar la reacumulación y retirar el catéter cuando drene menos de 30 mL al día.',
      seguimiento_ambulatorio: 'Seguimiento ambulatorio si mejora tras el drenaje, y tratamiento de la causa.',
      pronostico: 'Lo marca la causa: malo a corto plazo con cáncer metastásico, bueno en la pericarditis idiopática.',
      algoritmo: [
        'Hipotensión, ingurgitación yugular, pulso paradójico: ecocardiograma',
        'Inestable: pericardiocentesis inmediata',
        'Estable: puntuación de triaje; por encima del corte, pericardiocentesis con drenaje',
        'Por debajo: posponer y dar antiinflamatorio empírico',
        'Sin mejoría tras drenar: ventana pericárdica'
      ]
    },
    {
      nombre: 'Miocarditis aguda: diagnóstico y estratificación',
      color: '#4a3d73',
      definicion: 'Inflamación del miocardio con 4 semanas o menos de síntomas. Es definitiva con una presentación clínica y una resonancia o una biopsia que la prueban, y posible con al menos un criterio adicional y una resonancia o biopsia inciertas o no disponibles. Si la acompaña una pericarditis, predomina una u otra: miopericarditis, sin nueva disfunción del ventrículo izquierdo, y perimiocarditis, con ella.',
      fisiopatologia: 'Los virus citolíticos, como los enterovirus, destruyen los miocitos; el parvovirus B19 infecta el endotelio, y los herpesvirus linfotropos (HHV-6, Epstein-Barr) la desencadenan de forma indirecta activando el sistema inmune. También la causan enfermedades autoinmunes, fármacos y tóxicos (inhibidores de puntos de control, clozapina), la radiación y una predisposición genética, como las variantes de la desmoplakina.',
      epidemiologia: 'Incidencia de 6,3 a 8,6 por 100 000 habitantes, sobre todo en varones jóvenes. Con la resonancia, la proporción de pacientes con dolor anginoso y troponina alta diagnosticados de miocarditis pasa del 5% al 13%. Alrededor del 75% de los casos no seleccionados son no complicados y suelen remitir solos.',
      factores_riesgo: [
        'Infección viral respiratoria o gastrointestinal en las 2 a 4 semanas previas',
        'Varón joven',
        'Enfermedades autoinmunes sistémicas',
        'Inhibidores de puntos de control inmunitario y clozapina',
        'Variantes genéticas de miocardiopatía, sobre todo de la desmoplakina',
        'Enfermedad de Chagas y enfermedad de Lyme según la región'
      ],
      clinica: 'Dolor torácico en más del 80% (la forma de presentación más común, a menudo con aspecto de infarto), disnea en el 20 a 50%, y cansancio, palpitaciones o síncope en alrededor del 5%. El 80% tiene pródromos: fiebre (60%), síntomas digestivos (30%) o respiratorios (25%). Otras presentaciones: insuficiencia cardiaca, arritmias y muerte súbita.',
      criterios_dx: 'Valoración completa con historia, exploración, radiografía, troponina, PCR, NT-proBNP, ECG y ecocardiograma (I C). Resonancia con los criterios de Lake Louise actualizados (I B): un criterio T2 y uno T1 la prueban. Coronariografía o angio-TC coronaria si se sospecha un SCA (I C). Biopsia endomiocárdica en el riesgo alto, la inestabilidad o el riesgo intermedio que no responde (I C). Ingreso en el riesgo moderado y alto (I C), y considerarlo en el bajo (IIa C).',
      laboratorio: 'Troponina elevada en la mayoría de las agudas. NT-proBNP al inicio, recomendado: predice la insuficiencia cardiaca. PCR elevada en hasta el 80%. Sin serología viral de rutina (III C), salvo hepatitis C, VIH y Lyme. En la biopsia, más de 500 copias de genoma viral por µg de ADN marcan inflamación relacionada con el virus.',
      imagen: 'Ecocardiograma: grosor y ecogenicidad aumentados por edema, disfunción global o regional, strain longitudinal reducido incluso con FEVI conservada y derrame en hasta el 25%. Resonancia para el diagnóstico (I B). PET con FDG si las anteriores no concluyen (IIa C).',
      complementarios: 'ECG normal en el 15%; elevación del ST en el 57,5%, otros cambios ST-T en el 23,5%, bloqueos en el 10% y QT largo. La biopsia tiene complicaciones del 0,6 al 5%, hasta del 26% en la fulminante con soporte mecánico. Estudio genético si hay historia familiar, arritmia ventricular grave, realce septal o en anillo, disfunción persistente o recurrencia (IIa B).',
      dx_diferencial: 'El síndrome coronario agudo, que hay que descartar si se sospecha. Las miocardiopatías genéticas en "fase caliente", como la arritmogénica por desmoplakina, y la sarcoidosis cardiaca.',
      tx_medico: 'Ingreso según el riesgo; reposo en la fase aguda y restricción del ejercicio hasta la remisión, al menos 1 mes (I C).',
      tx_farmacologico: 'Con síntomas de pericarditis, AINE con protector gástrico (IIa C). Con disfunción del ventrículo izquierdo, tratamiento de la insuficiencia cardiaca (I C). La inmunosupresión no es de rutina con la función conservada (III C). Detalle en la ficha de tratamiento.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Riesgo alto: insuficiencia cardiaca aguda o choque, parada, fibrilación o taquicardia ventricular sostenida, bloqueo AV de alto grado.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Según el riesgo (Figura 5): el de riesgo alto sigue en planta o en la UCI, con biopsia y discusión en el equipo multidisciplinar; el de riesgo intermedio, en planta, con tratamiento de la insuficiencia cardiaca, antiarrítmico o de la causa; el de bajo riesgo se va de alta cuando es posible, con la resonancia hecha.',
      seguimiento_ambulatorio: 'Clínica, troponina, ECG, ergometría, Holter, ecocardiograma y resonancia en los 6 primeros meses tras el ingreso (I C).',
      pronostico: 'El de bajo riesgo, con dolor y función biventricular conservada, tiene un pronóstico benigno, y la troponina alta no lo empeora. Una resonancia normal es de buen pronóstico; el realce mesocárdico anteroseptal predice muerte cardiaca, arritmias e ingreso por insuficiencia cardiaca (OR 2,73) aun con FEVI conservada.',
      algoritmo: [
        'Dolor con troponina alta tras una infección: valoración completa',
        'Sospecha de SCA: coronariografía o angio-TC coronaria',
        'Resonancia con Lake Louise: 2 de 2 la prueban',
        'Estratificar el riesgo: bajo, intermedio o alto',
        'Riesgo alto o sin respuesta: ingreso y biopsia endomiocárdica'
      ]
    },
    {
      nombre: 'Miocarditis aguda: tratamiento, arritmias y seguimiento',
      color: '#3d4a73',
      definicion: 'Manejo de la miocarditis según su presentación, su gravedad y su causa: tratamiento de soporte (insuficiencia cardiaca), antiarrítmico y, si se identifica la causa, específico.',
      fisiopatologia: 'La fase de replicación viral dura solo unos días; después predomina la respuesta inmune. La fibrosis que deja la inflamación es un sustrato arrítmico aunque esta se resuelva: las arritmias polimórficas e irregulares predominan en la fase activa, y las monomórficas y regulares en la miocarditis curada con cicatriz.',
      epidemiologia: 'En la miocarditis diagnosticada por biopsia, hasta el 50% se recupera solo, el 25% queda con disfunción estable y el 10 a 25% progresa. Recae alrededor del 10%, el 5% en el primer año. La TV sostenida de la fase aguda recurre en el 28 a 60%.',
      factores_riesgo: [
        'Taquicardia ventricular monomórfica',
        'Miocarditis crónicamente activa',
        'Realce tardío anteroseptal',
        'FEVI reducida',
        'TV no sostenida, síncope inexplicado o estimulación ventricular programada positiva'
      ],
      clinica: 'Bloqueos AV, más típicos de las causas no virales (Chagas, Lyme, difteria) y de la sarcoidosis; arritmias ventriculares, ligadas sobre todo a la disfunción del ventrículo izquierdo pero no solo; fibrilación auricular, más frecuente si hay pericarditis y derrame.',
      criterios_dx: 'La remisión clínica exige síntomas resueltos con laboratorio, ECG, derrame y resonancia normalizados, y en la miocarditis también ergometría y Holter. Tras la fase aguda, con realce persistente, estratificación del riesgo arrítmico. La estimulación ventricular programada no se hace en la fase aguda.',
      laboratorio: 'Troponina seriada hasta su normalización; NT-proBNP al alta y en el seguimiento.',
      imagen: 'Resonancia en los 6 primeros meses (I C) para ver si el proceso está curado o activo, estratificar el riesgo y decidir la vuelta al ejercicio.',
      complementarios: 'Holter y ergometría en el seguimiento; una TV durante la ergometría a los 6 meses cuenta como factor de riesgo.',
      dx_diferencial: 'Una miocardiopatía hereditaria de base ante una presentación arrítmica, que pide estudio genético.',
      tx_medico: 'Reposo completo en la fase aguda y restricción del ejercicio hasta la remisión, al menos 1 mes (I C), con vuelta gradual y vigilada. Equipo multidisciplinar en un centro de referencia si es de riesgo alto o complicada (I C).',
      tx_farmacologico: 'AINE con protector gástrico si hay síntomas de pericarditis (IIa C) y colchicina en la miopericarditis (IIa B). Tratamiento de la insuficiencia cardiaca según la guía de la ESC si hay disfunción (I C), mantenido al menos 6 meses tras la recuperación (IIa C). Betabloqueante al menos 6 meses, sobre todo con troponina elevada (IIa C). Antiarrítmico en la TV recurrente sintomática (IIa C). La inmunosupresión no es de rutina con la FEVI conservada (III C); los corticoides pueden considerarse con la FEVI reducida refractaria (IIb C). El anakinra no mostró beneficio en el ensayo ARAMIS.',
      tx_intervencionista: 'Marcapasos transitorio con electrodo de fijación activa en los bloqueos de alto grado, como puente a la recuperación (IIa C). Desfibrilador portátil 3 a 6 meses tras una arritmia ventricular sostenida en la fase aguda (IIa C). Ablación en la TV monomórfica recurrente tras la miocarditis (IIa C).',
      criterios_uci: 'Insuficiencia cardiaca aguda o choque, arritmia ventricular sostenida o bloqueo AV avanzado.',
      criterios_tips: 'DAI de prevención secundaria tras una miocarditis no activa con TV mal tolerada (I C) o bien tolerada (IIa C); en la fase aguda con TV o FV sostenidas (IIb C). Prevención primaria a los 3 a 6 meses con factores de riesgo persistentes (IIb C). Marcapasos definitivo si el bloqueo de alto grado persiste.',
      criterios_trasplante: 'Trasplante cardiaco, asistencia ventricular duradera o corazón artificial total si no hay recuperación miocárdica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No complicada: revisiones a los 6, 12 y 24 meses. Complicada o con secuelas: seguimiento a largo plazo, de por vida (I C). La decisión de DAI se toma a los 3 a 6 meses.',
      pronostico: 'En un registro multicéntrico, la mortalidad hospitalaria fue del 8,5% en la complicada y del 0% en la no complicada, y el trasplante o la muerte del 18% a 5 años en la complicada. El pronóstico lo determinan la función ventricular basal y a los 6 meses.',
      algoritmo: [
        'Bajo riesgo: AINE si hay pericarditis, betabloqueante, reposo',
        'Disfunción: tratamiento de insuficiencia cardiaca al menos 6 meses tras recuperar',
        'Bloqueo de alto grado: marcapasos transitorio',
        'TV sostenida en fase aguda: desfibrilador portátil 3 a 6 meses',
        'A los 6 meses: resonancia, Holter y ergometría para decidir ejercicio y DAI'
      ]
    },
    {
      nombre: 'Miocarditis fulminante y formas específicas',
      color: '#5c2e6b',
      definicion: 'Miocarditis fulminante: inicio agudo con inestabilidad hemodinámica que necesita inotrópicos o soporte mecánico. Las formas específicas se reconocen por la biopsia (de células gigantes, eosinofílica, sarcoidosis) o por la causa (inhibidores de puntos de control, Chagas, Lyme), y cambian el tratamiento.',
      fisiopatologia: 'La de células gigantes es una forma autoinmune no infecciosa inducida por la miosina, con necrosis y un infiltrado de linfocitos T, macrófagos, células gigantes multinucleadas y eosinófilos. La eosinofílica se asocia a hipersensibilidad, granulomatosis eosinofílica con poliangitis, síndrome hipereosinofílico, parásitos y cáncer. Los inhibidores de puntos de control potencian los linfocitos T contra el tumor y contra el miocardio.',
      epidemiologia: 'Fulminante: 3 a 9% de las miocarditis, con mortalidad del 24% a los 60 días. Células gigantes: rarísima, con un 85% de muerte o trasplante a los 3 años. Inhibidores de puntos de control: alrededor del 1% de los tratados, mediana de 30 días desde el inicio, mortalidad de hasta el 50%. Chagas: miocarditis aguda en menos del 5% de los infectados y miocardiopatía en el 20 a 30%.',
      factores_riesgo: [
        'Combinación de inhibidores de puntos de control',
        'Enfermedades autoinmunes, presentes en el 20% de la de células gigantes',
        'Hipersensibilidad a fármacos y síndrome DRESS',
        'Clozapina',
        'Infección por Trypanosoma cruzi por vector, congénita, transfusional u oral'
      ],
      clinica: 'Fulminante: choque cardiogénico, a menudo con fallo biventricular, TV sostenida (46,9%) y muerte súbita (25,8%). Células gigantes: insuficiencia cardiaca en el 75%, arritmias intratables y bloqueo AV completo. Por inhibidores de puntos de control: muy arritmogénica, con insuficiencia cardiaca con FEVI reducida en la mitad y miositis periférica con fallo respiratorio. Eosinofílica: a menudo fulminante, con trombos ventriculares; la eosinofilia periférica falta en el 25%. Chagas: brady o taquiarritmias, aneurisma apical y tromboembolia.',
      criterios_dx: 'Biopsia precoz si se sospecha una fulminante, de células gigantes o eosinofílica, para empezar pronto la inmunosupresión y mejorar los resultados. Células gigantes: biopsia (I C) ante una insuficiencia cardiaca de 2 semanas o menos con ventrículo normal o dilatado y arritmias ventriculares nuevas, bloqueo de segundo o tercer grado, o falta de respuesta en 1 a 2 semanas; la primera biopsia tiene sensibilidad del 68%, que sube al 93% repitiéndola hasta tres veces. Por inhibidores: triaje diagnóstico en 24 horas (I C).',
      laboratorio: 'Eosinofilia periférica en la eosinofílica, aunque falta en una de cada cuatro. Chagas: PCR en la infección aguda y dos serologías con antígenos distintos en la crónica. Lyme: serología si hay bloqueo de alto grado.',
      imagen: 'Resonancia con realce en el 96% de la de células gigantes; en el Chagas, aneurisma apical con o sin trombo. Endocarditis de Loeffler en la eosinofílica.',
      complementarios: 'La biopsia se hace antes de los corticoides intravenosos, que reducen su rendimiento. Lyme: monitorización continua si hay síncope o PR de más de 300 ms.',
      dx_diferencial: 'Entre las formas específicas y frente a la sarcoidosis cardiaca, que muestra granulomas organizados.',
      tx_medico: 'Equipo de choque precoz si hay compromiso hemodinámico, para decidir el soporte y el plan (I C), y traslado a un centro terciario capaz de dar soporte mecánico y biopsia.',
      tx_farmacologico: 'Fulminante no infecciosa: corticoides (IIa C). Células gigantes: inmunosupresión combinada (I C), metilprednisolona 7 a 14 mg/kg/día 3 días y luego prednisona 1 mg/kg/día más azatioprina, micofenolato o ciclosporina; el corticoide solo no alarga la supervivencia sin trasplante. Eosinofílica: corticoide intravenoso (con cautela si es infecciosa), tratar la causa y considerar anticoagular por los trombos. Por inhibidores: suspender el inhibidor y corticoides a dosis altas (I C), metilprednisolona 500 a 1000 mg/día 3 días; segunda línea si no responde en 24 a 48 h (IIa C). Chagas: benznidazol 5 a 7 mg/kg/día 60 días o nifurtimox en las fases precoces, no de rutina en la miocardiopatía crónica. Lyme: ceftriaxona intravenosa en los trastornos de conducción.',
      tx_intervencionista: 'Soporte circulatorio mecánico temporal en el choque cardiogénico (IIa C), precoz en el refractario porque la probabilidad de recuperación es alta. El balón de contrapulsación es el primer soporte, con escalada si no mejora en 1 hora; la ECMO venoarterial es la más usada (75 a 85%), con supervivencia hospitalaria del 61 al 72%.',
      criterios_uci: 'Choque cardiogénico, arritmias ventriculares o bloqueo AV completo.',
      criterios_tips: 'En la de células gigantes puede considerarse un DAI por el riesgo de arritmias. En el Lyme, no se implanta marcapasos definitivo antes del antibiótico: el bloqueo suele ceder en 1 a 2 semanas.',
      criterios_trasplante: 'Trasplante o asistencia ventricular si no hay recuperación; en la de células gigantes, muerte, trasplante, asistencia o recurrencia en el 47% a los 5 años entre los supervivientes del primer año.',
      seguimiento_hospitalario: 'Comunicar pronto el resultado de la biopsia, que decide la inmunosupresión.',
      seguimiento_ambulatorio: 'Seguimiento de por vida, como toda miocarditis complicada.',
      pronostico: 'La fulminante, la de células gigantes, la eosinofílica y la sarcoidosis tienen peor pronóstico; también el diagnóstico y la intervención tardíos. La necesidad de soporte distinto del balón y el QRS de más de 120 ms se asocian a muerte o trasplante.',
      algoritmo: [
        'Miocarditis con choque: equipo de choque y centro terciario',
        'Inotrópicos y soporte mecánico precoz',
        'Biopsia endomiocárdica pronto, antes de los corticoides',
        'Células gigantes: inmunosupresión combinada; eosinofílica: corticoide y causa',
        'Sin recuperación: trasplante o asistencia ventricular'
      ]
    },
    {
      nombre: 'Pericarditis y miocarditis en el embarazo y la lactancia',
      color: '#8a4a7a',
      definicion: 'El derrame pericárdico es la manifestación pericárdica más frecuente del embarazo, y la pericarditis aguda la segunda. La miocarditis asociada al embarazo no se distingue de la miocardiopatía periparto y se maneja como ella.',
      fisiopatologia: 'En la miocarditis del embarazo se han propuesto déficits nutricionales, virus y autoinmunidad, y los datos recientes apoyan los cambios neurohormonales del final del embarazo y el parto y una predisposición genética.',
      epidemiologia: 'La evidencia es muy escasa: casos aislados de miocarditis y una serie de pericarditis recurrente. Los derrames del embarazo suelen ser leves o moderados, bien tolerados, y se resuelven tras el parto.',
      factores_riesgo: [
        'Pericarditis recurrente o miocarditis previas',
        'Preeclampsia, asociada al derrame pericárdico'
      ],
      clinica: 'Miocardiopatía periparto: insuficiencia cardiaca al final del embarazo o, más a menudo, en el primer mes tras el parto; una minoría con edema pulmonar, choque, arritmias graves, parada o tromboembolia.',
      criterios_dx: 'Consejo preconcepcional a la mujer con pericarditis recurrente o miocarditis, para valorar la actividad y revisar el tratamiento (I C). Ecocardiograma ante cualquier sospecha; en la miocardiopatía periparto la FEVI suele ser menor de 45% y hay que ver bien el ápex para buscar trombos.',
      laboratorio: 'BNP o NT-proBNP muy elevados en la miocardiopatía periparto.',
      imagen: 'Ecocardiograma como prueba preferida; resonancia si el ecocardiograma no basta, sin gadolinio en el embarazo: la inflamación se detecta sin contraste.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Miocardiopatía periparto, con la que la miocarditis del embarazo comparte fenotipo; y la preeclampsia ante un derrame.',
      tx_medico: 'Planear el embarazo en remisión, con equipo multidisciplinar durante toda la gestación. El parto vaginal no está contraindicado en los casos no complicados; la cesárea se reserva para la inestabilidad.',
      tx_farmacologico: 'Aspirina a dosis altas o AINE (ibuprofeno, indometacina) hasta la semana 20 (IIa C). Corticoides a la dosis mínima eficaz, mejor hasta 20 mg de prednisona, en el embarazo y la lactancia (IIa C). Colchicina, compatible con el embarazo y la lactancia, sobre todo si ya la tomaba (IIb C). Anakinra si no hay alternativa (IIb C). Azatioprina e IGIV son compatibles. En la lactancia sirven todos salvo la aspirina a dosis altas, ajustando el horario (IIa C). Miocardiopatía periparto: tratamiento de la insuficiencia cardiaca adaptado al feto, heparina de bajo peso molecular si el riesgo tromboembólico es alto y sin anticoagulantes directos.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Inestabilidad hemodinámica, choque o arritmias graves.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Equipo multidisciplinar con experiencia durante todo el embarazo. En la miocardiopatía periparto, la remisión suele llegar en 3 a 6 meses, aunque puede tardar 2 años; el consejo preconcepcional incluye el riesgo de recaída aun tras recuperarse.',
      pronostico: 'Los derrames del embarazo son benignos y se resuelven tras el parto. La miocardiopatía periparto se recupera más que otras insuficiencias con FEVI reducida, pero puede recaer.',
      algoritmo: [
        'Antes del embarazo: consejo y plan con la enfermedad en remisión',
        'Pericarditis hasta la semana 20: aspirina o AINE',
        'Después de la semana 20: corticoide a dosis mínima con colchicina',
        'Lactancia: todos salvo la aspirina a dosis altas',
        'Insuficiencia cardiaca periparto: ecocardiograma y tratamiento adaptado al feto'
      ]
    },
    {
      nombre: 'Pericarditis constrictiva',
      color: '#6b4a2e',
      definicion: 'Complicación de la pericarditis (ver las fichas de pericarditis): pericardio engrosado, fibroso y a menudo calcificado que impide el llenado diastólico. Puede ser transitoria, reversible con antiinflamatorio; efusivo-constrictiva, cuando tras la pericardiocentesis la presión de la aurícula derecha no baja un 50% o por debajo de 10 mmHg; o crónica, si persiste tras 3 a 6 meses.',
      fisiopatologia: 'No repite el mecanismo de la pericarditis. Lo propio: la inflamación crónica deja cicatriz, fibrosis y pérdida de elasticidad. En hasta el 20% el grosor pericárdico es normal, y en los casos avanzados la fibrosis o la atrofia del miocardio añaden disfunción sistólica.',
      epidemiologia: 'Su riesgo depende de la causa: 20 a 30% en la bacteriana, 2 a 5% en la inmunomediada, la poslesión y la neoplásica, y menos del 1% en la viral o idiopática. En los países desarrollados, las causas son viral o idiopática (42 a 49%), cirugía cardiaca (11 a 37%), radioterapia (9 a 31%), conectivopatías (3 a 7%) y posinfecciosa (3 a 6%). La transitoria aparece en alrededor del 10% de las pericarditis y se resuelve en más de la mitad.',
      factores_riesgo: [
        'Pericarditis bacteriana, sobre todo purulenta',
        'Tuberculosis',
        'Cirugía cardiaca previa',
        'Radioterapia torácica, sobre todo por cáncer de mama o linfoma de Hodgkin',
        'Pericarditis incesante',
        'Pericardiectomía parcial previa'
      ],
      clinica: 'Insuficiencia cardiaca derecha aislada con función biventricular conservada y péptidos natriuréticos normales o casi: congestión venosa, hepatomegalia, derrame pleural y ascitis, con disnea, edema, ortopnea y cansancio.',
      criterios_dx: 'Imagen multimodal en toda sospecha, para el diagnóstico, el engrosamiento, la calcificación y la inflamación activa (I C). Criterios ecocardiográficos de la Clínica Mayo: rebote o desplazamiento septal con e\' medial de más de 8 cm/s o cociente de flujo inverso espiratorio en las venas hepáticas de más de 0,78 (sensibilidad 87%, especificidad 91%). Cateterismo si la imagen no concluye (IIa C).',
      laboratorio: 'PCR para identificar la inflamación pericárdica, que señala una forma potencialmente reversible. Péptidos natriuréticos normales o casi, a diferencia de la insuficiencia cardiaca.',
      imagen: 'TC para el grosor y la calcificación, necesaria antes de la pericardiectomía; resonancia para el edema y el realce pericárdico de la inflamación activa y para separarla de la miocardiopatía restrictiva.',
      complementarios: 'Variación respiratoria de la onda E mitral de más de 25% y tricuspídea de más de 40%. Cateterismo cardiaco para separarla de la miocardiopatía restrictiva cuando la imagen no lo consigue.',
      dx_diferencial: 'La miocardiopatía restrictiva (ver el tema de Miocardiopatías) y, en la forma efusiva, el taponamiento.',
      tx_medico: 'En los casos avanzados, tratamiento de la congestión para los síntomas, sin retrasar nunca la cirugía.',
      tx_farmacologico: 'Antiinflamatorio en el paciente estable con constricción transitoria o recién diagnosticada e inflamación pericárdica (PCR elevada o realce en resonancia), para evitar la constricción permanente y la pericardiectomía (I C), durante 3 a 6 meses. Los antituberculosos reducen el riesgo de constricción tuberculosa de más del 80% a menos del 10%.',
      tx_intervencionista: 'Pericardiectomía radical en la constricción permanente sin inflamación activa o sin respuesta tras 3 a 6 meses de antiinflamatorio (I C), en centros de alto volumen; la cirugía en los 6 primeros meses tiene la menor mortalidad. Reparación tricuspídea si hay insuficiencia tricuspídea grave (I C). En la efusivo-constrictiva resistente, pericardiectomía visceral.',
      criterios_uci: 'Posoperatorio de la pericardiectomía.',
      criterios_tips: 'Soporte circulatorio mecánico perioperatorio en hasta el 12% de las pericardiectomías con dilatación o disfunción del ventrículo derecho.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Reevaluar a los 3 a 6 meses de antiinflamatorio: remisión, mejoría parcial o constricción persistente, que decide la cirugía.',
      pronostico: 'La pericardiectomía se ha considerado una cirugía de alto riesgo, con mortalidad del 6 al 10%, pero los resultados son mejores con cirugía precoz en centros de alto volumen; la causa idiopática tiene el menor riesgo.',
      algoritmo: [
        'Insuficiencia derecha con péptidos casi normales: imagen multimodal',
        'Confirmar constricción y buscar inflamación activa con PCR y resonancia',
        'Con inflamación y estable: antiinflamatorio 3 a 6 meses',
        'Sin inflamación o sin respuesta: pericardiectomía radical',
        'Insuficiencia tricuspídea grave: reparación en el mismo acto'
      ]
    },
    {
      nombre: 'Miocardiopatía inflamatoria y secuelas de la miocarditis',
      color: '#3d5a73',
      definicion: 'Complicación de la miocarditis (ver las fichas de miocarditis): miocarditis crónica con disfunción ventricular y remodelado, con fenotipo hipocinético dilatado o no dilatado y con o sin sustrato arrítmico. Puede ser la evolución de una miocarditis previa, tratada o no.',
      fisiopatologia: 'No repite el mecanismo de la miocarditis. Lo propio: la inflamación persistente, inmune o infecciosa, remodela el ventrículo, y la fibrosis que deja es sustrato de arritmias ventriculares aunque la inflamación se haya resuelto.',
      epidemiologia: 'La miocarditis causa alrededor del 10% de las miocardiopatías dilatadas. La recuperación de la FEVI va del 50 al 94% según la presentación inicial.',
      factores_riesgo: [
        'Presentación inicial complicada o fulminante',
        'Infección por HHV-6, sobre todo coinfectada con parvovirus B19',
        'Formas de células gigantes, eosinofílica o sarcoidosis',
        'Predisposición genética'
      ],
      clinica: 'Deterioro gradual de la FEVI con dilatación, a menudo sin síntomas hasta la insuficiencia cardiaca manifiesta; arritmias ventriculares en cualquier momento del seguimiento.',
      criterios_dx: 'Se sospecha ante una disfunción ventricular no isquémica con bajo voltaje del QRS y troponina persistentemente algo elevada, y la confirman la imagen y la biopsia, sobre todo si la resonancia muestra edema. Biopsia endomiocárdica para separar las formas negativas para virus, que pueden beneficiarse de la inmunosupresión. La PCR elevada, la troponina y el strain longitudinal reducido se asocian a inflamación demostrada por biopsia en la insuficiencia cardiaca no isquémica.',
      laboratorio: 'PCR y troponina de alta sensibilidad; PCR viral en la biopsia para decidir la inmunosupresión.',
      imagen: 'Resonancia con técnicas cuantitativas, que mejoran el rendimiento en la miocarditis crónica; ecocardiograma para la función y la dilatación.',
      complementarios: 'Biopsia endomiocárdica con histología, inmunohistología y PCR viral.',
      dx_diferencial: 'Las miocardiopatías dilatadas genéticas, con las que se solapa, y la fase caliente de la miocardiopatía arritmogénica.',
      tx_medico: 'Tratamiento de la enfermedad sistémica de base si la hay (I C). Seguimiento a largo plazo de la miocarditis complicada (I C).',
      tx_farmacologico: 'Tratamiento de la insuficiencia cardiaca según las guías, para mejorar o estabilizar la función (I C). Inmunosupresión guiada por biopsia en las formas negativas para virus (IIa B). La evidencia sobre los antivirales es limitada, y se deciden con un experto en enfermedades infecciosas.',
      tx_intervencionista: 'DAI según la estratificación del riesgo arrítmico; ablación de la TV más eficaz en la fase posinflamatoria que en la aguda.',
      criterios_uci: 'Insuficiencia cardiaca aguda, que puede ser su forma de presentación.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'Trasplante cardiaco o asistencia ventricular en la enfermedad terminal.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Ecocardiograma, resonancia y ritmo a largo plazo; la evolución puede pasar inadvertida hasta la insuficiencia cardiaca.',
      pronostico: 'Lo determinan la función ventricular basal y a los 6 meses. La disfunción biventricular es el principal predictor de muerte o trasplante.',
      algoritmo: [
        'Disfunción ventricular tras una miocarditis o sin causa clara',
        'Resonancia y biopsia con PCR viral',
        'Tratamiento de insuficiencia cardiaca según guía',
        'Negativa para virus: inmunosupresión guiada por biopsia',
        'Estratificar el riesgo arrítmico para el DAI'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que se vigila depende de la enfermedad que predomina. En la pericarditis de riesgo alto, el ingreso busca reconocer pronto el taponamiento. En la miocarditis, el ritmo y la función ventricular, porque las arritmias y el deterioro pueden llegar pronto. Y en las dos, la remisión no es solo que ceda el dolor: es la normalización de la PCR, la troponina, el ECG y la imagen.',
    parametros: [
      'Presión arterial, frecuencia cardiaca y pulso paradójico',
      'Ingurgitación yugular y signos de insuficiencia cardiaca',
      'Ritmo cardiaco continuo en la miocarditis',
      'Troponina, PCR y NT-proBNP seriados',
      'Ecocardiograma: derrame, colapso de cavidades y FEVI',
      'Drenaje diario del catéter pericárdico'
    ],
    criterios_uci_general: 'Taponamiento con inestabilidad, miocarditis fulminante o complicada con choque, arritmia ventricular sostenida o bloqueo AV avanzado.',
    criterios_tips_general: 'Pericardiocentesis, ventana pericárdica, marcapasos transitorio, desfibrilador portátil y DAI según las fichas.',
    criterios_trasplante_general: 'Soporte circulatorio mecánico temporal en el choque de la miocarditis (IIa C), y trasplante o asistencia ventricular si no hay recuperación.',
    prevencion: 'Colchicina en todo primer episodio de pericarditis para prevenir las recurrencias (I A), y antes de la cirugía cardiaca para prevenir el síndrome pospericardiotomía (IIa A). Descenso lento del tratamiento, solo con el paciente asintomático y la PCR normal. Restricción del ejercicio hasta la remisión, al menos 1 mes (I C), y consejo preconcepcional en la mujer con recurrencias o miocarditis previa (I C).'
  }
};

// Presentacion
export const compCites = {
  'Pericarditis aguda: diagnóstico y estratificación': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  // [2] apartado 4: "Patients with renal or hepatic impairment should not be given colchicine tablets in
  // conjunction with P-gp or strong CYP3A4 inhibitors"; la tabla 1 nombra ciclosporina y claritromicina.
  'Pericarditis aguda: tratamiento antiinflamatorio': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1, 2],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Pericarditis incesante y recurrente': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Síndrome poslesión cardiaca': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Pericarditis tuberculosa, purulenta y neoplásica': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Derrame pericárdico': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Taponamiento cardiaco': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Miocarditis aguda: diagnóstico y estratificación': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Miocarditis aguda: tratamiento, arritmias y seguimiento': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1],
    criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Miocarditis fulminante y formas específicas': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1],
    pronostico: [1]
  },
  'Pericarditis y miocarditis en el embarazo y la lactancia': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Pericarditis constrictiva': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Miocardiopatía inflamatoria y secuelas de la miocarditis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_uci: [1], pronostico: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante la sospecha de pericarditis o miocarditis';
export const estigmas = [
  { s: 'Dolor que mejora sentado e inclinado hacia delante', p: 'Pericarditis', desc: 'Dolor pleurítico y posicional, que empeora con la inspiración, el decúbito y la deglución; puede irradiarse al borde del trapecio por el nervio frénico.' },
  { s: 'Roce pericárdico', p: 'Pericarditis', desc: 'Sonido superficial, áspero, en hasta un tercio de los pacientes; es un criterio adicional y puede desaparecer cuando aparece el derrame.' },
  { s: 'Descenso difuso del PR y elevación difusa del ST', p: 'Pericarditis con afectación miocárdica', desc: 'El pericardio es eléctricamente silente: los cambios del ECG indican inflamación del miocardio subepicárdico y obligan a descartar una miocarditis.' },
  { s: 'Hipotensión, ingurgitación yugular y ruidos apagados', p: 'Tríada de Beck: taponamiento', desc: 'Típica del taponamiento agudo; en el de acumulación lenta puede faltar. Ecocardiograma inmediato y pericardiocentesis sin demora si está inestable.' },
  { s: 'Caída inspiratoria de la sistólica de 10 mmHg o más', p: 'Pulso paradójico: taponamiento', desc: 'Por la interdependencia ventricular exagerada; suma 2 puntos en el triaje del derrame.' },
  { s: 'Alternancia eléctrica y bajo voltaje', p: 'Derrame grande', desc: 'El corazón oscila dentro del derrame; la alternancia suma 0,5 puntos en el triaje.' },
  { s: 'Dolor con aspecto de infarto y troponina alta tras una infección, en un varón joven', p: 'Miocarditis', desc: 'La presentación más común; si se sospecha un SCA, coronariografía o angio-TC coronaria, y después resonancia.' },
  { s: 'Insuficiencia derecha con ascitis y edemas, pulmones limpios y péptidos casi normales', p: 'Constricción', desc: 'Imagen multimodal: TC para la calcificación y resonancia para la inflamación activa, que decide si se intenta el antiinflamatorio antes de la cirugía.' }
];

export const escalaRefs = {
  'Criterios diagnósticos del síndrome miopericárdico (calculadora disponible)': [1],
  'Criterios de Lake Louise actualizados': [1],
  'Estadios y terminología': [1],
  'Estratificación del riesgo (calculadora disponible)': [1],
  'Señales de alarma en la pericarditis aguda': [1],
  'Clasificación del derrame pericárdico': [1],
  'Signos ecocardiográficos de taponamiento': [1],
  'Triaje del derrame con riesgo de taponamiento (calculadora disponible)': [1],
  'Dosis y duración del tratamiento de la pericarditis (calculadora disponible)': [1],
  'Descenso de los corticoides (calculadora disponible)': [1],
  'Síndromes constrictivos': [1]
};

export const escalaCalc = {
  'Criterios diagnósticos del síndrome miopericárdico (calculadora disponible)': 'certezaMiopericardica',
  'Estratificación del riesgo (calculadora disponible)': 'riesgoMiopericardico',
  'Triaje del derrame con riesgo de taponamiento (calculadora disponible)': 'triajeTaponamiento',
  'Dosis y duración del tratamiento de la pericarditis (calculadora disponible)': 'dosisPericarditis',
  'Descenso de los corticoides (calculadora disponible)': 'descensoCorticoidePericarditis'
};

export const compGroups = [
  { title: 'Pericarditis', items: ['Pericarditis aguda: diagnóstico y estratificación', 'Pericarditis aguda: tratamiento antiinflamatorio', 'Pericarditis incesante y recurrente', 'Síndrome poslesión cardiaca', 'Pericarditis tuberculosa, purulenta y neoplásica'] },
  { title: 'Derrame y taponamiento', items: ['Derrame pericárdico', 'Taponamiento cardiaco'] },
  { title: 'Miocarditis', items: ['Miocarditis aguda: diagnóstico y estratificación', 'Miocarditis aguda: tratamiento, arritmias y seguimiento', 'Miocarditis fulminante y formas específicas'] },
  { title: 'Poblaciones especiales', items: ['Pericarditis y miocarditis en el embarazo y la lactancia'] },
  { title: 'Complicaciones', items: ['Pericarditis constrictiva', 'Miocardiopatía inflamatoria y secuelas de la miocarditis'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las ONCE primeras son la enfermedad, sus formas y su tratamiento, con los campos completos. Las DOS últimas son complicaciones: su definición dice de qué fichas dependen y su fisiopatología solo explica lo propio. El taponamiento por disección aórtica se trata en Síndrome aórtico agudo, la comparación entre constricción y miocardiopatía restrictiva en Miocardiopatías, la tuberculosis extrapulmonar en Tuberculosis y el choque obstructivo en Estado de choque.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Procedimientos y dispositivos',
  criterios_trasplante: 'Soporte avanzado',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención de las recurrencias y de las complicaciones'
};

export const diagnosticoIntro = 'La sospecha empieza en el dolor torácico, y la primera tarea es saber qué capa está inflamada y con qué certeza. La pericarditis se diagnostica por la clínica, sumando criterios. La miocarditis se confirma con la resonancia o la biopsia. Y en las dos, antes de pedir más pruebas, se estratifica el riesgo: es lo que decide si el paciente se va a casa o se queda.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Formas, tratamiento y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'PERICARDITIS Y MIOCARDITIS', color: '#7a3b4f', target: 'definicion' },
  branches: [
    { title: 'Pericarditis', sub: 'Más de un criterio adicional', color: '#8c3a4f', target: 'diagnostico', leaves: [
      { title: 'Riesgo alto', sub: 'Ingreso y causa', color: '#8c2e2e', target: 'clasificacion' },
      { title: 'Sin riesgo alto', sub: 'AINE y colchicina en casa', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Derrame', sub: 'Tamaño, causa, PCR', color: '#2e5c6b', target: 'complicaciones', leaves: [
      { title: 'Taponamiento', sub: 'Pericardiocentesis', color: '#8c2e2e', target: 'complicaciones' }
    ] },
    { title: 'Miocarditis', sub: 'Resonancia o biopsia', color: '#4a3d73', target: 'diagnostico', leaves: [
      { title: 'No complicada', sub: 'Tres de cada cuatro', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Riesgo alto', sub: 'Biopsia y soporte', color: '#8c2e2e', target: 'complicaciones' }
    ] },
    { title: 'Recurrencia', sub: 'Colchicina y anti-IL-1', color: '#6b2e45', target: 'complicaciones' },
    { title: 'Constricción', sub: 'Antiinflamatorio o cirugía', color: '#6b4a2e', target: 'complicaciones' },
    { title: 'Seguimiento', sub: 'Resonancia a los 6 meses', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = ['riesgo-miopericardico'];

export const figuras = {
  'riesgo-miopericardico': {
    titulo: 'Estratificación del riesgo en la pericarditis y la miocarditis',
    fuente: 'Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J 2025, Tabla 7 y Tablas de recomendaciones 1 y 6.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Riesgo</th><th>Pericarditis</th><th>Miocarditis</th></tr></thead>
          <tbody>
            <tr><td class="figure-org"><span class="figure-tag fail">Alto</span></td><td>Taponamiento, fiebre de más de 38 °C, constricción efusiva, fracaso del AINE, incesante; derrame de más de 20 mm o realce pericárdico extenso</td><td>Insuficiencia cardiaca aguda o choque, disnea III a IV refractaria, parada o síncope, FV o TV sostenida, bloqueo de alto grado; FEVI nueva por debajo de 40% o realce extenso</td></tr>
            <tr><td class="figure-org"><span class="figure-tag dys">Intermedio</span></td><td>Insuficiencia cardiaca derecha; derrame de 10 a 20 mm o fisiología constrictiva</td><td>Disnea nueva o progresiva, TV no sostenida, troponina persistente o que recae; FEVI de 41 a 49% o alteraciones de la motilidad; FEVI conservada con realce en 2 segmentos o más</td></tr>
            <tr><td class="figure-org"><span class="figure-tag">Bajo</span></td><td>Responde al tratamiento en 1 a 2 semanas; sin derrame o leve y sin realce pericárdico</td><td>Estable u oligosintomático; FEVI de 50% o más sin realce o con menos de 2 segmentos</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Qué se hace: la pericarditis de <strong>riesgo alto</strong> se ingresa (I B) y se le busca la causa; la de riesgo no alto se trata en casa si responde, con revisión en 1 a 2 semanas. La miocarditis de riesgo <strong>moderado o alto</strong> se ingresa (I C), y la de bajo riesgo se considera (IIa C); la <strong>biopsia endomiocárdica</strong> se recomienda en la de riesgo alto, en la inestable y en la intermedia que no responde (I C).</div>`
  },
  'tratamiento-pericarditis': {
    titulo: 'Tratamiento de la pericarditis: qué, cuánto y cuánto tiempo',
    fuente: 'Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J 2025, Tablas 13 y 14, Figura 16 y Tabla de recomendaciones 10.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Fármaco</th><th>Dosis</th><th>Duración y descenso</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Aspirina</td><td>750 a 1000 mg cada 8 h</td><td>1 a 2 semanas; bajar 250 mg cada 1 a 2 semanas</td></tr>
            <tr><td class="figure-org">Ibuprofeno</td><td>600 a 800 mg cada 8 h</td><td>1 a 2 semanas; bajar 200 mg cada 1 a 2 semanas</td></tr>
            <tr><td class="figure-org">Colchicina</td><td>0,5 mg al día por debajo de 70 kg o con insuficiencia renal grave; si no, cada 12 h</td><td><span class="figure-tag dys">3 a 6 meses</span>, al menos 6 en la recurrente; sin descenso, se retira la última</td></tr>
            <tr><td class="figure-org">Prednisona</td><td>0,2 a 0,5 mg/kg/día, solo si los anteriores fallan o están contraindicados</td><td>2 a 4 semanas; descenso de meses, lento por debajo de 15 mg</td></tr>
            <tr><td class="figure-org">Anakinra</td><td>1 a 2 mg/kg/día, hasta 100 mg</td><td><span class="figure-tag fail">solo en recurrencias</span>, al menos 6 meses</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">El orden: <strong>aspirina o AINE con protector gástrico más colchicina</strong> (I B e I A). Si fracasa, se añade o se cambia a un corticoide a dosis baja o moderada, nunca como primera opción sin una indicación (III C). Si la pericarditis recurre con dependencia de corticoides y PCR elevada, <strong>anti-IL-1</strong> (I A). La dosis de ataque se mantiene hasta que ceden los síntomas y se normaliza la PCR, y cada bajada del corticoide se hace solo con el paciente asintomático y la PCR normal.</div>`
  }
};
