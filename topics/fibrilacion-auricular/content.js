// topics/fibrilacion-auricular/content.js - Fibrilacion auricular. Tercer tema del bloque II
// (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md. Cubre el item del temario
// "Fibrilacion y flutter auricular, anticoagulacion".
//
// FUENTES, las dos leidas en el PDF de Bibliografia/I. Sistema Cardiovascular/Arritmias y
// electrofisiologia/. Las dos se revisaron buscando clausulas contra la mineria de texto o el uso con
// IA: ninguna la tiene. La ESC dice "for personal and educational use only" y la AHA la formula
// habitual de copias; los aciertos de "artificial intelligence" son texto clinico sobre algoritmos de
// deteccion.
//   [1] ESC 2024 de FA (Van Gelder). Sostiene casi todo: definicion, AF-CARE, CHA2DS2-VA, dosis de los
//       ACOD (Tabla 11), frecuencia (Tabla 12), cardioversion (Tabla 13, Figura 12), antiarritmicos,
//       ablacion, terapia combinada (Figura 14) y las situaciones especiales.
//   [2] ACC/AHA/ACCP/HRS 2023 de FA (Joglar), publicada en Circulation en 2024. Se usa donde difiere o
//       aporta: estadios 1 a 4, umbrales por sexo con CHA2DS2-VASc, el corte de 48 h de la
//       cardioversion, los episodios detectados por dispositivo, los antidotos, la FA preexcitada, la
//       miocardiopatia inducida por la arritmia, la FA en la enfermedad aguda y el reinicio tras una
//       hemorragia intracraneal.
//
// TABLAS LEIDAS COMO IMAGEN, porque el texto extraido las desordena: la Tabla 11 (dosis de los ACOD),
// la 12 (farmacos para la frecuencia), la 13 (cardioversion farmacologica) y la Figura 14 de [1], y la
// Figura 4 (estadios) de [2]. La Tabla 11 imprime "creatinina >=133 mmol/L": es una errata por umol/L,
// que equivale a 1,5 mg/dL, y asi se escribe aqui.
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - CHA2DS2-VA, [1] Tabla de recomendaciones 6: "A CHA2DS2-VA score of 2 or more is recommended as an
//     indicator of elevated thromboembolic risk" (I C); "A CHA2DS2-VA score of 1 should be considered"
//     (IIa C); "Using the temporal pattern of clinical AF ... is not recommended to determine the need
//     for oral anticoagulation" (III B). El sexo sale porque es "an age-dependent stroke risk modifier
//     rather than a risk factor per se".
//   - Umbrales de [2], 6.3.1: anticoagulacion recomendada con riesgo anual >=2% "(eg, CHA2DS2-VASc
//     score of >=2 in men and >=3 in women)" (1 A) y razonable con 1 a 2% "(equivalent to CHA2DS2-VASc
//     score of 1 in men and 2 in women)" (2a A). Son los mismos escalones que el CHA2DS2-VA de la ESC.
//   - Cardioversion, [1] Tabla de recomendaciones 15: "Early cardioversion is not recommended without
//     appropriate anticoagulation or transoesophageal echocardiography if AF duration is longer than
//     24 h" (III C). [2] 8.2.1: con duracion ">=48 hours", 3 semanas de anticoagulacion o imagen (1 B-R).
//   - Escalas de sangrado, [1] Tabla 12: "Use of bleeding risk scores to decide on starting or
//     withdrawing oral anticoagulation is not recommended" (III B).
//   - FA preexcitada, [2] 10.6: los frenadores del nodo "(verapamil, diltiazem, amiodarone, digoxin,
//     adenosine, or beta blockers) are contraindicated" (3: Harm).
//
// LO QUE NO SE ESCRIBE PORQUE NO ESTA EN LAS FUENTES: la morfologia del electrocardiograma del flutter
// y de la FA preexcitada (ninguna de las dos guias la describe), y la formula del aclaramiento: la
// calculadora usa Cockcroft-Gault, la de las fichas tecnicas de las que la ESC toma la Tabla 11, igual
// que la calculadora de VPO.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las DIEZ primeras son la
// enfermedad, sus formas y su tratamiento (campos completos); las CUATRO ultimas son complicaciones, y
// su `definicion` arranca diciendo de que ficha dependen. El ictus agudo vive en
// `enfermedad-cerebrovascular`, la FA de cada miocardiopatia en `miocardiopatias` y el infarto en
// `cardiopatia-isquemica`.
//
// Texto sin acentos en los comentarios; todo el texto visible va acentuado.

export const meta = {
  id: 'fibrilacion-auricular',
  titulo: 'Fibrilación Auricular',
  subtitulo: 'Medicina Interna',
  accent: '#6a3f7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La fibrilación auricular es una arritmia supraventricular con <strong>activación auricular descoordinada</strong> que hace perder la contracción eficaz de la aurícula. En el electrocardiograma no hay ondas P discernibles y regulares, y los intervalos RR son irregulares si la conducción auriculoventricular no está alterada. Es la arritmia sostenida más frecuente del mundo, con unos 60 millones de personas afectadas en 2019, y el riesgo a lo largo de la vida llega a 1 de cada 3 en las personas mayores. Su complicación no mortal más común es la insuficiencia cardiaca, que aparece en alrededor de la mitad de los pacientes con el tiempo, y sin tratamiento multiplica por cinco el riesgo de ictus isquémico: uno de cada cinco ictus se asocia a ella.</p>
<p style="margin:0 0 14px;">El diagnóstico exige <strong>un electrocardiograma</strong>: de 12 derivaciones, o un registro de una o varias derivaciones de al menos 30 segundos, revisado por un médico. Un reloj inteligente o un pulsioxímetro pueden sugerirla, pero no la diagnostican. A partir de ahí, la ESC 2024 ordena todo el manejo en cuatro pilares, <strong>AF-CARE</strong>: C, tratar las comorbilidades y los factores de riesgo; A, evitar el ictus y la tromboembolia; R, reducir los síntomas controlando la frecuencia y el ritmo; y E, evaluar y reevaluar de forma dinámica.</p>
<p style="margin:0 0 14px;">Tres cambios de la ESC 2024 conviene tenerlos claros desde el principio. El riesgo tromboembólico se mide con el <strong>CHA₂DS₂-VA</strong>, sin el punto por sexo femenino: con 2 o más se recomienda anticoagular y con 1 debe considerarse. Los <strong>anticoagulantes directos</strong> se prefieren a la warfarina salvo con válvula mecánica o estenosis mitral moderada o grave, y a dosis completa salvo que se cumplan sus criterios de reducción. Y una FA de <strong>más de 24 horas</strong> no se cardiovierte sin 3 semanas de anticoagulación o un ecocardiograma transesofágico; la ACC/AHA 2023 mantiene el corte en 48 horas. El tipo de FA, paroxística, persistente o permanente, no decide si se anticoagula.</p>`;

// Pasajes leidos el 22 dic 2026. Van Gelder 2024, p. 12 y 13 (definicion y ECG), 28 (ictus x5, uno de cada cinco) y 59 (riesgo 1 de cada 3).
export const definicionCite = [1];

export const bibliografia = [
  'Van Gelder IC, Rienstra M, Bunting KV, Casado-Arroyo R, Caso V, Crijns HJGM, et al. 2024 ESC Guidelines for the management of atrial fibrillation developed in collaboration with the European Association for Cardio-Thoracic Surgery (EACTS). Eur Heart J. 2024;45(36):3314-3414. doi:10.1093/eurheartj/ehae176.',
  'Joglar JA, Chung MK, Armbruster AL, Benjamin EJ, Chyou JY, Cronin EM, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(1):e1-e156. doi:10.1161/CIR.0000000000001193.',
  'U.S. Food and Drug Administration. Update on the safety of Andexxa. 18 de diciembre de 2025. https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'FA estable: el síntoma, el pulso y el electrocardiograma',
      tituloB: 'FA inestable: cuándo no se espera',
      compensada: 'Los síntomas son variados y no solo palpitaciones: fatiga, disnea de esfuerzo, dolor torácico, mareo, síncope, peor tolerancia al ejercicio, ansiedad, ánimo deprimido y mal sueño. Las palpitaciones son menos frecuentes que los síntomas inespecíficos como la fatiga, pero empeoran mucho la calidad de vida. El 90% de los pacientes describe síntomas de gravedad variable, aunque algunos episodios pasan inadvertidos incluso en ellos, y tener o no síntomas no se relaciona con el ictus, la embolia ni la mortalidad. Las mujeres suelen tener más síntomas y peor calidad de vida. El impacto se gradúa con la escala mEHRA antes y después de cada cambio importante de tratamiento. En toda persona de 65 años o más se recomienda valorar el ritmo cardiaco en cada contacto sanitario (I C).',
      descompensada: 'El paciente inestable tiene inestabilidad hemodinámica causada por la arritmia o por una cardiopatía aguda, o es un enfermo grave que desarrolla FA en el contexto de una sepsis, un traumatismo o una cirugía. La sepsis, el exceso adrenérgico y las alteraciones electrolíticas favorecen su aparición, y tratando la causa el ritmo sinusal vuelve solo hasta en el 83% en 48 horas. Si la FA causa una inestabilidad aguda o que empeora, se recomienda la cardioversión eléctrica urgente (I C). La amiodarona es la segunda línea por su acción lenta, y el landiolol, un betabloqueador ultracorto, controla la FA rápida con FEVI baja e insuficiencia cardiaca descompensada con poco efecto sobre la contractilidad. La FA preexcitada con compromiso hemodinámico también va a cardioversión eléctrica inmediata.'
    },
    laboratorio: [
      { prueba: 'Analítica básica en todos', utilidad: 'Hemograma, función renal, electrolitos, función hepática, glucemia o HbA1c y función tiroidea, para detectar las enfermedades que agravan la FA o aumentan el riesgo de sangrado o de tromboembolia (Tabla 8 de la ESC 2024).' },
      { prueba: 'TSH', utilidad: 'En toda FA nueva o recurrente: el hipertiroidismo clínico y subclínico, y el hipotiroidismo subclínico, se asocian a FA, y la amiodarona altera la función tiroidea en el 15 a 20% de quienes la toman.' },
      { prueba: 'Aclaramiento de creatinina', utilidad: 'Decide la dosis de los anticoagulantes directos (Tabla 11, calculadora disponible) y se repite en el seguimiento: si la función renal mejora, se vuelve a la dosis completa.' },
      { prueba: 'INR con antivitamina K', utilidad: 'Objetivo de 2,0 a 3,0 (I B) y tiempo en rango terapéutico por encima del 70% (IIa A). Si no se mantiene, se cambia a un anticoagulante directo (I B).' },
      { prueba: 'NT-proBNP y troponina', utilidad: 'En pacientes seleccionados, para estudiar la enfermedad cardiovascular y afinar el riesgo de ictus y de sangrado. Los biomarcadores señalan riesgo residual en anticoagulados, pero no se usan aún para decidir.' },
      { prueba: 'Niveles de anticoagulante directo', utilidad: 'No de rutina. Pueden ayudar en la hemorragia grave, la cirugía urgente o la tromboembolia pese a buena adherencia: tiempo de trombina diluido o ecarina para el dabigatrán, y anti-Xa cromogénico para apixabán, rivaroxabán y edoxabán.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'Confirma el diagnóstico (I A): un registro de 12 derivaciones, o de una o varias derivaciones de al menos 30 segundos, sin ondas P repetitivas discernibles y con RR irregulares. Sirve además para medir la frecuencia ventricular y buscar cardiopatía estructural, trastornos de la conducción o isquemia. Lo revisa un médico (I B).', cutoff: '30 segundos en un registro de una o varias derivaciones' },
      { metodo: 'Dispositivos sin electrocardiograma', interpretacion: 'La fotopletismografía de relojes y teléfonos, la oscilometría de los tensiómetros o la palpación del pulso pueden sugerir FA, pero no la diagnostican: hace falta un electrocardiograma.', cutoff: 'No diagnósticos' },
      { metodo: 'Holter y monitorización ambulatoria', interpretacion: 'En pacientes seleccionados, para medir la carga de FA y comprobar el control de la frecuencia; con un betabloqueador junto a diltiazem o verapamilo, para vigilar la bradicardia. Tras un ictus embólico de origen indeterminado, monitorización prolongada (I B).', cutoff: 'Frecuencia en reposo de menos de 110 latidos por minuto' },
      { metodo: 'Ergometría', interpretacion: 'Para evaluar el control de la frecuencia con el esfuerzo o los efectos de los antiarrítmicos de clase IC.', cutoff: 'No aplica' },
      { metodo: 'Riesgo tromboembólico con el CHA₂DS₂-VA (calculadora disponible)', interpretacion: 'Con 2 o más, anticoagulación recomendada (I C); con 1, debe considerarse (IIa C). La ACC/AHA 2023 usa el CHA₂DS₂-VASc con umbrales distintos para cada sexo, que equivalen a los mismos escalones.', cutoff: '1 y 2 puntos' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma transtorácico', hallazgos: 'Recomendado cuando vaya a guiar el tratamiento (I C): cardiopatía estructural como valvulopatía o hipertrofia, función del ventrículo izquierdo para clasificar la insuficiencia cardiaca, dilatación auricular y función derecha. No debe retrasar la anticoagulación. En FA, las medidas se toman en ciclos que siguen a dos RR parecidos.' },
      { modalidad: 'Ecocardiograma transesofágico', hallazgos: 'Para descartar trombo auricular si no ha habido 3 semanas de anticoagulación y se quiere cardiovertir pronto (I B), y para estudiar las válvulas. Si hay trombo: anticoagulación al menos 4 semanas y repetir la imagen antes de cardiovertir (IIa C); la ACC/AHA habla de 3 a 6 semanas (1 C-LD).' },
      { modalidad: 'Resonancia magnética cardiaca', hallazgos: 'En pacientes seleccionados, para estudiar las miocardiopatías auriculares y ventriculares y planificar los procedimientos.' },
      { modalidad: 'Angio-TC coronaria, coronariografía o prueba de isquemia', hallazgos: 'Si se sospecha enfermedad coronaria.' },
      { modalidad: 'Imagen cerebral y valoración cognitiva', hallazgos: 'En pacientes seleccionados, por la enfermedad cerebrovascular y el riesgo de demencia: la FA se asocia a deterioro cognitivo y a demencia vascular.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas distintas. <strong>¿Qué tipo de FA es?</strong>, que es la clasificación temporal de la ESC o los estadios de la ACC/AHA. <strong>¿Cuánto le afecta?</strong>, que es la escala mEHRA. <strong>¿Anticoagulo?</strong>, que es el CHA₂DS₂-VA. <strong>¿A qué dosis?</strong>, que es la Tabla 11 de los anticoagulantes directos. <strong>¿Puedo cardiovertir ya?</strong>, que son las 24 horas de la ESC o las 48 de la ACC/AHA. Y <strong>¿cuánto dura cada antitrombótico tras un síndrome coronario?</strong>, que es la Figura 14. Ninguna escala de sangrado decide por sí sola si se anticoagula.',
    escalas: [
      { nombre: 'Clasificación temporal de la FA', componentes: 'Patrón observado de los episodios.', formula: 'Diagnosticada por primera vez, paroxística, persistente, persistente de larga duración y permanente.', interpretacion: 'DIAGNOSTICADA POR PRIMERA VEZ: no diagnosticada antes, sea cual sea su patrón. PAROXÍSTICA: termina sola en 7 días o con una intervención; la mayoría de los episodios que terminan solos duran menos de 48 horas. PERSISTENTE: no termina sola; muchos ensayos usaron 7 días como corte. PERSISTENTE DE LARGA DURACIÓN: continua al menos 12 meses, pero todavía con opción de control del ritmo. PERMANENTE: no se planean más intentos de recuperar el ritmo sinusal, por decisión compartida entre paciente y médico. Las categorías describen episodios, no el mecanismo, y no deciden la anticoagulación (III B).' },
      { nombre: 'Estadios de la FA de la ACC/AHA 2023', componentes: 'La FA entendida como un continuo, desde el riesgo hasta la forma permanente.', formula: 'Estadio 1 a 4, con cuatro subestadios en el 3.', interpretacion: '1, EN RIESGO: factores modificables (obesidad, poca forma física, hipertensión, apnea del sueño, alcohol, diabetes) y no modificables (genética, sexo masculino, edad). 2, PRE-FA: hallazgos estructurales o eléctricos que predisponen, como dilatación auricular, ectopia auricular frecuente, rachas de taquicardia auricular o flutter. 3, FA: 3A paroxística, que termina en 7 días o menos; 3B persistente, que dura más de 7 días y requiere intervención; 3C persistente de larga duración, más de 12 meses; 3D ablación eficaz. 4, PERMANENTE: sin más intentos de control del ritmo tras discutirlo. Los factores de riesgo se tratan en todos los estadios.' },
      { nombre: 'Escala de síntomas mEHRA', componentes: 'Efecto de los síntomas de la FA en la actividad diaria.', formula: '1, 2a, 2b, 3 y 4.', interpretacion: '1: sin síntomas. 2a, leve: la actividad diaria normal no se afecta. 2b, moderada: no se afecta, pero los síntomas le molestan. 3, grave: la actividad diaria se afecta. 4, incapacitante: la actividad diaria se interrumpe. Se registra al inicio y antes y después de cada cambio de tratamiento (I B); se correlaciona con la calidad de vida, como la NYHA en la insuficiencia cardiaca.' },
      { nombre: 'CHA₂DS₂-VA (calculadora disponible)', componentes: 'Insuficiencia cardiaca, hipertensión, edad de 75 o más (2), diabetes, ictus, AIT o tromboembolia arterial previos (2), enfermedad vascular, edad de 65 a 74.', formula: 'Suma de 0 a 8 puntos. Sin punto por sexo.', interpretacion: 'C: síntomas y signos de insuficiencia cardiaca con cualquier FEVI, o FEVI de 40% o menos asintomática. H: presión de más de 140/90 en al menos dos ocasiones, o tratamiento antihipertensivo. D: diabetes tipo 1 o 2 según los criterios aceptados, o en tratamiento. V: enfermedad coronaria (infarto, angina, revascularización o enfermedad significativa en imagen) o vascular periférica (claudicación, revascularización, intervención sobre la aorta abdominal o placa aórtica compleja). Además hay que valorar el cáncer, la enfermedad renal crónica, la etnia, los biomarcadores y, en grupos concretos, la dilatación auricular, la hiperlipidemia, el tabaquismo y la obesidad.' },
      { nombre: 'Umbrales para anticoagular: ESC 2024 frente a ACC/AHA 2023', componentes: 'CHA₂DS₂-VA en la ESC; CHA₂DS₂-VASc y riesgo anual en la ACC/AHA.', formula: 'ESC: 2 o más, recomendada; 1, considerar. ACC/AHA: 2% o más al año, recomendada; de 1 a 2%, razonable.', interpretacion: 'La ESC recomienda anticoagular con un CHA₂DS₂-VA de 2 o más (I C) y considerar con 1 (IIa C). La ACC/AHA recomienda anticoagular con un riesgo anual de 2% o más, equivalente a un CHA₂DS₂-VASc de 2 o más en el varón y de 3 o más en la mujer (1 A), y lo considera razonable con un riesgo de 1 a 2%, equivalente a 1 en el varón y 2 en la mujer (2a A). Como el CHA₂DS₂-VASc de la mujer es el CHA₂DS₂-VA más uno, <strong>las dos guías ponen al paciente en el mismo escalón</strong>. Con miocardiopatía hipertrófica o amiloidosis cardiaca se anticoagula sea cual sea la puntuación (I B).' },
      { nombre: 'Dosis de los anticoagulantes directos (calculadora disponible)', componentes: 'Tabla 11 de la ESC 2024: edad, peso, creatinina o aclaramiento y fármacos que interaccionan.', formula: 'Dosis completa salvo que se cumplan los criterios de reducción del fármaco.', interpretacion: 'APIXABÁN 5 mg cada 12 h; 2,5 mg si cumple 2 de 3: edad de 80 o más, peso de 60 kg o menos, creatinina de 1,5 mg/dL o más. DABIGATRÁN 150 mg cada 12 h; 110 mg recomendado con edad de 80 o más o verapamilo, y valorado individualmente con edad de 75 a 80, aclaramiento de 30 a 50, gastritis, esofagitis o reflujo, u otro riesgo hemorrágico. EDOXABÁN 60 mg al día; 30 mg con aclaramiento de 15 a 50, peso de 60 kg o menos, o ciclosporina, dronedarona, eritromicina o ketoconazol. RIVAROXABÁN 20 mg al día; 15 mg con aclaramiento de 15 a 49. Reducir sin cumplir los criterios no se recomienda (III B): aumenta el ictus sin reducir el sangrado.' },
      { nombre: 'Anticoagulación alrededor de la cardioversión (calculadora disponible)', componentes: 'Duración del episodio, anticoagulación previa y riesgo tromboembólico.', formula: 'ESC: más de 24 h exige 3 semanas de anticoagulación o ETE. ACC/AHA: 48 h o más.', interpretacion: 'Con inestabilidad, cardioversión eléctrica urgente (I C) y anticoagulación lo antes posible (IIa B). Sin inestabilidad: con 3 semanas de anticoagulación terapéutica (adherencia al anticoagulante directo o INR de 2 o más) se puede cardiovertir (I B); sin ellas, ETE para descartar trombo (I B); y con más de 24 horas, no se cardiovierte precozmente sin una de las dos (III C). Tras la cardioversión, anticoagulación al menos 4 semanas en todos (I B), y a largo plazo si hay factores de riesgo, se consiga o no el ritmo sinusal. Solo es opcional si el inicio fue con seguridad de menos de 24 horas y el riesgo es bajo. La ACC/AHA pone el corte en 48 horas (1 B-R) y admite valorar la imagen por debajo con un CHA₂DS₂-VASc de 2 o más (2b).' },
      { nombre: 'Terapia antitrombótica con síndrome coronario o angioplastia (calculadora disponible)', componentes: 'Escenario coronario, riesgo isquémico, diabetes y riesgo hemorrágico.', formula: 'Triple terapia hasta 1 semana, doble hasta 6 o 12 meses, después anticoagulante solo.', interpretacion: 'Anticoagulante directo antes que antivitamina K (I A) y clopidogrel como inhibidor del P2Y12. SÍNDROME CORONARIO AGUDO con angioplastia: aspirina como mucho 1 semana y anticoagulante con clopidogrel hasta 12 meses (I A). ANGIOPLASTIA en el síndrome crónico: lo mismo hasta 6 meses (I A). Con riesgo isquémico alto, triple terapia hasta 1 mes (IIa), y con diabetes y stent puede valer hasta 3 meses. Tratado sin revascularizar: anticoagulante con un antiagregante de 6 a 12 meses. Pasados 12 meses en el paciente estable, anticoagulante solo: añadir antiagregantes no se recomienda (III B).' },
      { nombre: 'Episodios detectados por dispositivo', componentes: 'Duración del episodio de alta frecuencia auricular y riesgo tromboembólico.', formula: 'Episodio de más de 5 minutos con frecuencia auricular de 170 o más, confirmado por un profesional.', interpretacion: 'Es FA subclínica: asintomática y detectada por un dispositivo implantado o un monitor. La ESC 2024 dice que el anticoagulante directo puede considerarse con riesgo tromboembólico elevado y sin riesgo hemorrágico alto (IIb B). La ACC/AHA 2023 lo gradúa por duración: 24 horas o más con CHA₂DS₂-VASc de 2 o más, razonable anticoagular (2a); de 5 minutos a 24 horas con 3 o más, puede ser razonable (2b); menos de 5 minutos, no (3: sin beneficio).' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Fibrilación auricular: diagnóstico y evaluación inicial',
      color: '#6a3f7a',
      definicion: 'Arritmia supraventricular con activación auricular descoordinada y pérdida de la contracción auricular eficaz; en el electrocardiograma, sin ondas P discernibles y regulares y con RR irregulares si la conducción auriculoventricular no está alterada. Se clasifica por su patrón temporal (por primera vez, paroxística, persistente, persistente de larga duración, permanente), y la ACC/AHA 2023 propone además cuatro estadios que la tratan como una enfermedad progresiva.',
      fisiopatologia: 'Las categorías temporales describen episodios, no el mecanismo. Con el tiempo, algunos pacientes desarrollan daño auricular y ventricular que vuelve inútil el control del ritmo. Muchas enfermedades cardiovasculares y no cardiovasculares confluyen en la miocardiopatía auricular: cambios estructurales, eléctricos o funcionales de la aurícula, con remodelado inflamatorio y protrombótico, activación neurohormonal y fibrosis. En lo eléctrico, la menor expresión de conexinas reduce las uniones comunicantes y hace la conducción lenta y heterogénea, con bloqueos funcionales que sostienen la reentrada.',
      epidemiologia: 'Unos 59,7 millones de personas en el mundo en 2019, con casos que se duplican cada pocas décadas por el envejecimiento, la supervivencia a otras cardiopatías y la mejor detección; el riesgo a lo largo de la vida llega a 1 de cada 3. La insuficiencia cardiaca es su complicación no mortal más frecuente, con un riesgo relativo de 4,6 a 5; le siguen el ictus isquémico (riesgo relativo 2,3) y la cardiopatía isquémica. Duplica la mortalidad total y la cardiovascular, y se asocia a deterioro cognitivo y demencia vascular. Las mujeres llegan mayores, con más hipertensión y más insuficiencia cardiaca con FEVI preservada.',
      factores_riesgo: [
        'Edad y sexo masculino',
        'Hipertensión arterial: junto con la obesidad, la causa que la aleatorización mendeliana respalda',
        'Insuficiencia cardiaca, valvulopatía, enfermedad coronaria y cardiopatía congénita',
        'Diabetes, obesidad y enfermedad renal crónica',
        'Apnea del sueño y EPOC',
        'Alcohol, tabaquismo, inactividad física y deporte de resistencia de competición',
        'Historia familiar de FA'
      ],
      clinica: 'Palpitaciones, fatiga, disnea de esfuerzo, dolor torácico, mareo o síncope, con peor tolerancia al ejercicio, ansiedad y depresión. El 90% tiene síntomas, pero hay episodios asintomáticos, y los síntomas no predicen el ictus ni la mortalidad. Las mujeres refieren más síntomas y peor calidad de vida. El impacto se mide con la escala mEHRA.',
      criterios_dx: 'Confirmación con un electrocardiograma (I A): de 12 derivaciones, o de una o varias derivaciones de al menos 30 segundos, sin ondas P repetitivas discernibles y con RR irregulares, revisado por un médico (I B). Los dispositivos sin electrocardiograma no bastan. Valorar el impacto de los síntomas antes y después de cada cambio importante de tratamiento (I B). Ecocardiograma transtorácico cuando vaya a guiar las decisiones (I C).',
      laboratorio: 'Hemograma, función renal, electrolitos, función hepática, glucemia o HbA1c y función tiroidea en todos, para encontrar lo que agrava la FA o aumenta el riesgo de sangrado o de tromboembolia; la TSH, en toda FA nueva o recurrente. NT-proBNP y troponina en pacientes seleccionados.',
      imagen: 'Ecocardiograma transtorácico (I C): cardiopatía estructural, función ventricular, dilatación auricular y función derecha; no debe retrasar la anticoagulación. ETE, resonancia, angio-TC o pruebas de isquemia según el caso.',
      complementarios: 'Electrocardiograma de 12 derivaciones en todos. Holter para la carga de FA y el control de la frecuencia, y ergometría para la frecuencia con el esfuerzo o los antiarrítmicos IC, en pacientes seleccionados. Si se busca apnea del sueño, polisomnografía o estudio domiciliario: los cuestionarios de síntomas solos no se recomiendan (III B).',
      dx_diferencial: 'El flutter auricular y la taquicardia auricular, que comparten factores de riesgo y conviven con la FA: más de la mitad de los flutter acaban en FA. Los episodios auriculares de alta frecuencia de un dispositivo, que pueden ser artefactos o falsos positivos y deben revisarse a simple vista. Y las alertas de relojes y teléfonos, que sugieren pero no diagnostican.',
      tx_medico: 'El pilar C de AF-CARE: identificar y tratar los factores de riesgo y las comorbilidades (I B). Bajar la presión en el hipertenso (I B), con un objetivo de 120 a 129/70 a 79 mmHg en la mayoría. Perder al menos el 10% del peso con sobrepeso u obesidad (I B). Programa de ejercicio adaptado en la FA paroxística o persistente (I B). Alcohol en 3 bebidas estándar o menos a la semana, 30 gramos o menos (I B). Buen control glucémico en el diabético (I C). Tratar la apnea del sueño puede considerarse (IIb B), y la cirugía bariátrica con IMC de 40 o más si se planea control del ritmo (IIb C). Educación y decisiones compartidas (I C).',
      tx_farmacologico: 'Cada pilar tiene su ficha. A: anticoagulación oral si el riesgo tromboembólico es elevado (I A), con un anticoagulante directo antes que una antivitamina K (I A). R: control de la frecuencia con betabloqueador, diltiazem, verapamilo o digoxina con FEVI de más de 40%, y con betabloqueador o digoxina con FEVI de 40% o menos (I B). C: diuréticos si hay congestión (I C), tratamiento de la insuficiencia cardiaca con FEVI reducida (I B) e iSGLT2 en la insuficiencia cardiaca con cualquier FEVI (I A). Los IECA y los ARA-II pueden prevenir mejor las recurrencias que otros antihipertensivos.',
      tx_intervencionista: 'El control del ritmo debe plantearse en todo paciente candidato, explicando beneficios y riesgos, y debe considerarse en los 12 primeros meses del diagnóstico si hay riesgo tromboembólico (IIa B): cardioversión, antiarrítmicos y ablación tienen sus fichas.',
      criterios_uci: 'Inestabilidad hemodinámica causada por la FA, que va a cardioversión eléctrica urgente, y FA preexcitada. También el enfermo grave que desarrolla FA, sobre todo en la sepsis.',
      criterios_tips: 'Procedimientos con ficha propia: ablación con catéter, cierre de la orejuela y ablación del nodo auriculoventricular con marcapasos.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica: la evaluación inicial es ambulatoria salvo inestabilidad o FA desencadenada por una enfermedad aguda.',
      seguimiento_ambulatorio: 'El pilar E: reevaluar a los 6 meses del diagnóstico y después al menos una vez al año o según la clínica, revisando los factores de riesgo, las comorbilidades y el riesgo de ictus y de sangrado. La reevaluación periódica del riesgo tromboembólico está recomendada en las dos guías (ESC I B, ACC/AHA 1 B-NR).',
      pronostico: 'Riesgo de muerte hasta doble que en ritmo sinusal, sobre todo por insuficiencia cardiaca, que es la primera causa de muerte en estos pacientes. Aun anticoagulados conservan un riesgo residual alto, por lo que las comorbilidades pesan tanto como la arritmia.',
      algoritmo: [
        'Sospecha clínica o alerta de un dispositivo: confirmar con un electrocardiograma',
        'Historia, síntomas con la mEHRA, analítica con TSH y ecocardiograma si guía el tratamiento',
        'C: tratar presión, peso, alcohol, ejercicio, diabetes e insuficiencia cardiaca',
        'A: CHA₂DS₂-VA y anticoagulante directo a dosis correcta',
        'R: frecuencia de menos de 110 y plantear el control del ritmo',
        'E: revisar a los 6 meses y después cada año'
      ]
    },
    {
      nombre: 'Flutter auricular',
      color: '#5c3d8c',
      definicion: 'Una de las taquiarritmias auriculares más frecuentes. El flutter típico depende del istmo cavotricuspídeo, que es donde se aplica la ablación. Comparte factores de riesgo, riesgo tromboembólico y manejo de las comorbilidades con la FA.',
      fisiopatologia: 'Comparte factores de riesgo con la FA, y más de la mitad de los pacientes con flutter desarrollan FA. Los antiarrítmicos de clase IC pueden transformar una FA en flutter y permitir una conducción auriculoventricular 1:1.',
      epidemiologia: 'Incidencia global de 88 por 100 000 personas-año, que sube a 317 por encima de los 50 años. El riesgo tromboembólico está elevado; algunos estudios lo encuentran igual que en la FA y otros menor, quizá por la distinta comorbilidad y porque la anticoagulación se suspende más a menudo.',
      factores_riesgo: [
        'Los mismos que la FA',
        'Tras la ablación, más riesgo de desarrollar FA con dilatación auricular, FA inducible, EPOC o insuficiencia cardiaca'
      ],
      clinica: 'La de una taquiarritmia auricular; el control de la frecuencia suele ser difícil incluso con combinaciones de fármacos.',
      criterios_dx: 'Documentación electrocardiográfica, como en la FA. El riesgo tromboembólico se valora igual que en la FA, y la anticoagulación se indica con el mismo perfil de riesgo (ESC I B, ACC/AHA 1 B-NR).',
      laboratorio: 'La misma analítica que en la FA, incluida la TSH y el aclaramiento para la dosis del anticoagulante directo.',
      imagen: 'Ecocardiograma como en la FA. Antes de una cardioversión programada de un flutter, las mismas 3 semanas de anticoagulación o el ETE (I B).',
      complementarios: 'Tras la ablación del istmo, monitorización del ritmo para detectar una FA silente en el paciente de alto riesgo que no sigue anticoagulado (ACC/AHA 1 B-NR).',
      dx_diferencial: 'La FA, con la que alterna con frecuencia, y el flutter que aparece al tratar una FA con un antiarrítmico de clase IC.',
      tx_medico: 'Manejo de las comorbilidades y los factores de riesgo igual que en la FA.',
      tx_farmacologico: 'Anticoagulación con el mismo perfil de riesgo que la FA (I B), y al menos 4 semanas tras una cardioversión o una ablación eficaces (ACC/AHA 1 C-LD). Para cardiovertir con fármacos, la ibutilida convierte el 60 a 75% de los flutter en una hora, en una unidad coronaria por el riesgo de QT largo y torsades. La flecainida y la propafenona no se usan para convertir un flutter.',
      tx_intervencionista: 'El control del ritmo suele ser la primera opción: la ablación del istmo cavotricuspídeo es superior a los antiarrítmicos. Confirmado el bloqueo bidireccional del flutter típico, las recurrencias son raras, pero del 50 al 70% desarrolla FA en el seguimiento.',
      criterios_uci: 'Inestabilidad hemodinámica: cardioversión eléctrica, como en la FA.',
      criterios_tips: 'Tras una ablación del istmo eficaz, la ACC/AHA pide seguir anticoagulando si ya se había detectado FA antes (1 A), vigilar de cerca el ritmo si el riesgo es alto y no hay FA conocida (1 B-NR), y admite anticoagular a largo plazo si el riesgo de FA es alto y el de ictus supera el 2% anual (2b).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Reevaluación dinámica a largo plazo como en la FA, buscando la FA que la mayoría acaba desarrollando.',
      pronostico: 'Bueno tras la ablación del flutter típico en cuanto a recurrencias del flutter; el pronóstico a largo plazo lo marca la FA que aparece después.',
      algoritmo: [
        'Flutter documentado: mismas comorbilidades y mismo CHA₂DS₂-VA que la FA',
        'Anticoagular con el mismo perfil de riesgo',
        'Control de la frecuencia difícil: el ritmo suele ser la primera opción',
        'Ablación del istmo cavotricuspídeo, superior a los antiarrítmicos',
        'Seguir buscando la FA tras la ablación'
      ]
    },
    {
      nombre: 'FA desencadenada por una causa aguda y FA posoperatoria',
      color: '#8a6a1f',
      definicion: 'FA nueva en relación estrecha con un factor precipitante y potencialmente reversible, antes llamada secundaria; la ESC prefiere "desencadenada" porque casi siempre hay factores de fondo que merecen todo el AF-CARE. La FA posoperatoria es la FA de nueva aparición en el posoperatorio inmediato.',
      fisiopatologia: 'Un sustrato arritmogénico previo más un desencadenante de la enfermedad aguda. En la sepsis, el grado de inflamación se correlaciona con la incidencia de FA. En la cirugía se suman los cambios intra y posoperatorios, las complicaciones perioperatorias y los factores de riesgo previos.',
      epidemiologia: 'En la sepsis, del 9 al 20%, y recurre tras el alta en un tercio a la mitad. La posoperatoria aparece en el 30 a 50% de las cirugías cardiacas y en el 5 a 30% de las no cardiacas, y multiplica por 4 o 5 la FA recurrente en los 5 años siguientes. Según la ACC/AHA, recurre en el 42 a 68% tras una enfermedad médica aguda y en el 39% tras una cirugía no cardiaca a 5 años.',
      factores_riesgo: [
        'Infecciones bacterianas y víricas, sobre todo la sepsis',
        'Pericarditis y miocarditis',
        'Quemaduras, traumatismo grave y choque',
        'Consumo excesivo de alcohol en poco tiempo',
        'Metanfetaminas, cocaína, opiáceos y cannabis',
        'Procedimientos y cirugía',
        'Enfermedades endocrinas: tiroides, suprarrenal, hipófisis'
      ],
      clinica: 'La de la enfermedad de base, con FA que puede terminar sola. Se asocia a inestabilidad hemodinámica, estancias más largas, infecciones, complicaciones renales, sangrado y más mortalidad.',
      criterios_dx: 'Los criterios electrocardiográficos de cualquier FA, y a partir de ahí el AF-CARE completo, con especial atención a los factores de riesgo y comorbilidades de fondo. Una FA hallada durante una enfermedad aguda puede ser una FA previa que se detecta por primera vez.',
      laboratorio: 'La analítica de toda FA nueva, con electrolitos y TSH, porque las alteraciones electrolíticas y las enfermedades endocrinas están entre los desencadenantes.',
      imagen: 'Ecocardiograma como en cualquier FA.',
      complementarios: 'Tras el alta, seguimiento con vigilancia del ritmo por el alto riesgo de recurrencia (ACC/AHA 2a B-NR).',
      dx_diferencial: 'Una FA previa no diagnosticada que la enfermedad aguda pone de manifiesto.',
      tx_medico: 'Tratar el desencadenante: la sepsis, la sobrecarga de volumen o el choque, antes o a la vez que la frecuencia y el ritmo. No retirar los betabloqueadores en el perioperatorio, porque aumenta la FA posoperatoria.',
      tx_farmacologico: 'Anticoagulación a largo plazo, una vez corregido el desencadenante, en los candidatos con riesgo tromboembólico elevado: debe considerarse en la desencadenada (IIa C) y en la posoperatoria de cirugía cardiaca y no cardiaca (IIa B). Durante la enfermedad crítica por sepsis, el beneficio de anticoagular es incierto (ACC/AHA 2b B-NR). Para prevenir la posoperatoria de la cirugía cardiaca, amiodarona perioperatoria si se quiere un fármaco (I A); los betabloqueadores de rutina en la cirugía no cardiaca no se recomiendan (III B).',
      tx_intervencionista: 'Pericardiotomía posterior durante la cirugía cardiaca para prevenir la FA posoperatoria (IIa B).',
      criterios_uci: 'Inestabilidad por la arritmia: cardioversión eléctrica urgente, sabiendo que recae a menudo; la amiodarona es la segunda línea. En los pacientes de UCI, la amiodarona y los betabloqueadores controlaron la frecuencia igual de bien y mejor que la digoxina y los calcioantagonistas.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Frecuencia, presión, electrolitos y el riesgo hemorrágico de los primeros días tras la cirugía antes de decidir la anticoagulación.',
      seguimiento_ambulatorio: 'Advertir del riesgo importante de recurrencia (ACC/AHA 1 B-NR) y revisar en consulta el riesgo tromboembólico y la anticoagulación (2a B-NR).',
      pronostico: 'La FA posoperatoria es un factor de riesgo de ictus, infarto, insuficiencia cardiaca y muerte. Recurrente o no, tras una enfermedad aguda se asocia a más insuficiencia cardiaca, ictus y muerte.',
      algoritmo: [
        'FA durante una enfermedad aguda o una cirugía: confirmar con electrocardiograma',
        'Tratar el desencadenante y controlar la frecuencia o el ritmo',
        'Inestable: cardioversión eléctrica',
        'Corregido el desencadenante y pasado el riesgo hemorrágico: decidir anticoagulación por CHA₂DS₂-VA',
        'Al alta: advertir de la recurrencia y vigilar el ritmo'
      ]
    },
    {
      nombre: 'FA subclínica detectada por dispositivo',
      color: '#3d5a73',
      definicion: 'Episodios asintomáticos de FA detectados por un dispositivo de monitorización continua, ya sea un dispositivo cardiaco implantado, donde la mayoría de los episodios auriculares de alta frecuencia pueden ser FA, o un monitor de consumo. Necesita la confirmación de un profesional que revise los electrogramas o el registro.',
      fisiopatologia: 'Predice la FA clínica futura. Con poca carga de FA, el riesgo de ictus es menor que en la FA clínica, y no se conoce la carga a partir de la cual se traduce en riesgo de ictus.',
      epidemiologia: 'La monitorización invasiva de varios años en población de alto riesgo la detecta en alrededor del 30%, casi siempre con poca carga. En los ensayos, con una duración mediana de 1,5 y 2,8 horas, la tromboembolia fue de alrededor del 1% al año, menos de lo esperable en una FA clínica de riesgo similar. La FA clínica aparece en el 6 a 9% al año.',
      factores_riesgo: [
        'Los componentes del CHA₂DS₂-VA',
        'Carga y duración de los episodios'
      ],
      clinica: 'Asintomática por definición.',
      criterios_dx: 'Episodios de alta frecuencia auricular de más de 5 minutos con una frecuencia auricular de 170 o más, revisados a simple vista porque algunos son artefactos, y confirmados por un profesional. La ACC/AHA pide confirmar la duración y la naturaleza del episodio más largo.',
      laboratorio: 'La valoración del riesgo hemorrágico, porque el anticoagulante directo solo se plantea sin riesgo hemorrágico alto: anemia, plaquetas, función renal y hepática.',
      imagen: 'No aplica de forma específica.',
      complementarios: 'Interrogación del dispositivo con revisión de los electrogramas.',
      dx_diferencial: 'Artefactos y falsos positivos del dispositivo, y la FA clínica documentada en un electrocardiograma, que se anticoagula por sus propios umbrales.',
      tx_medico: 'Manejo y seguimiento de todo el AF-CARE, se anticoagule o no, porque el riesgo de desarrollar FA clínica es alto.',
      tx_farmacologico: 'ESC: el anticoagulante directo puede considerarse con riesgo tromboembólico elevado, excluyendo a los de alto riesgo hemorrágico (IIb B). En el ensayo ARTESiA, el apixabán redujo el ictus o la embolia frente a la aspirina (HR 0,63) a costa de más hemorragia mayor (HR 1,36); el NOAH, con edoxabán, se detuvo por seguridad y futilidad. ACC/AHA: episodio de 24 horas o más con CHA₂DS₂-VASc de 2 o más, razonable anticoagular (2a B-NR); de 5 minutos a 24 horas con 3 o más, puede ser razonable (2b B-NR); de menos de 5 minutos sin otra indicación, no (3: sin beneficio).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Revisiones del dispositivo y del AF-CARE para detectar la FA clínica, que obligaría a reconsiderar la anticoagulación con los umbrales de la FA clínica.',
      pronostico: 'Menor riesgo de ictus que la FA clínica, que aumenta con la duración de los episodios y el riesgo de base.',
      algoritmo: [
        'Episodio de alta frecuencia en un dispositivo: revisar el electrograma',
        'Confirmado: medir la duración del episodio más largo y el riesgo tromboembólico',
        'Riesgo alto y sin riesgo hemorrágico alto: considerar el anticoagulante directo',
        'Menos de 5 minutos: no anticoagular',
        'AF-CARE y seguimiento en todos'
      ]
    },
    {
      nombre: 'Prevención del ictus: anticoagulación oral',
      color: '#8c3a34',
      definicion: 'El pilar A de AF-CARE: anticoagulación oral en todo paciente con FA clínica y riesgo tromboembólico elevado (I A), sea la FA paroxística, persistente o permanente.',
      fisiopatologia: 'La FA es un factor de riesgo mayor de tromboembolia con cualquier patrón temporal. El sexo femenino salió de la escala de la ESC porque modifica el riesgo según la edad, pero no es un factor de riesgo por sí mismo.',
      epidemiologia: 'Sin tratamiento, el riesgo de ictus isquémico se multiplica por cinco, y uno de cada cinco ictus se asocia a FA. La antivitamina K reduce el ictus un 64% y la mortalidad un 26%. Frente a la warfarina, los anticoagulantes directos a dosis completa reducen el ictus o la embolia (HR 0,81), la mortalidad (HR 0,90) y la hemorragia intracraneal a la mitad (HR 0,48), sin diferencia significativa en otras hemorragias mayores. La mayoría de las escalas ponen el umbral para anticoagular en un 0,6 a 1,0% de eventos al año.',
      factores_riesgo: [
        'Insuficiencia cardiaca o FEVI de 40% o menos',
        'Hipertensión arterial',
        'Edad de 75 años o más (2 puntos) o de 65 a 74 (1 punto)',
        'Diabetes mellitus',
        'Ictus, AIT o tromboembolia arterial previos (2 puntos)',
        'Enfermedad vascular coronaria o periférica',
        'Fuera de la escala: cáncer, enfermedad renal crónica, etnia, troponina y BNP, dilatación auricular, hiperlipidemia, tabaquismo y obesidad',
        'Para la ACC/AHA, además: más carga de FA, FA persistente, hipertensión mal controlada, filtrado por debajo de 45 y proteinuria'
      ],
      clinica: 'No tiene clínica propia: es una decisión preventiva. Tener síntomas o no tenerlos no cambia el riesgo de ictus, así que tampoco cambia la indicación.',
      criterios_dx: 'CHA₂DS₂-VA de 2 o más: anticoagulación recomendada (I C). De 1: debe considerarse (IIa C). Miocardiopatía hipertrófica o amiloidosis cardiaca: anticoagular sea cual sea la puntuación (I B). El patrón temporal no se usa para decidir (III B), y el riesgo se reevalúa periódicamente (I B). La ACC/AHA recomienda anticoagular con un riesgo de 2% o más al año, un CHA₂DS₂-VASc de 2 o más en el varón y de 3 o más en la mujer (1 A), y lo considera razonable con 1 en el varón o 2 en la mujer (2a A).',
      laboratorio: 'Edad, peso y aclaramiento de creatinina para la dosis del anticoagulante directo (Tabla 11). Hemograma y función hepática para los factores de sangrado. Con antivitamina K, INR de 2,0 a 3,0 (I B) con más del 70% del tiempo en rango (IIa A).',
      imagen: 'Ecocardiograma para identificar una estenosis mitral moderada o grave, que excluye a los anticoagulantes directos. El resto de las valvulopatías y las bioprótesis los admiten, y el término "FA valvular" está obsoleto.',
      complementarios: 'Valorar y tratar los factores de sangrado modificables en todos (I B): hipertensión, alcohol, antiagregantes y AINE innecesarios, INR lábil e interacciones. Las escalas de sangrado no se usan para decidir si se empieza o se retira el anticoagulante (III B); para la ACC/AHA, solas no deciden la elegibilidad (3: sin beneficio).',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Decisión compartida con el paciente. Control estricto de la presión, reducir el alcohol y evitar antiagregantes y antiinflamatorios innecesarios. El protector gástrico se individualiza: un ensayo con pantoprazol no redujo el sangrado digestivo alto en anticoagulados o antiagregados por enfermedad cardiovascular estable.',
      tx_farmacologico: 'Anticoagulante directo antes que antivitamina K (I A), salvo con válvula mecánica o estenosis mitral moderada o grave, donde la antivitamina K es la única opción. A dosis completa salvo que se cumplan los criterios del fármaco: reducirla sin ellos no se recomienda (III B). Apixabán 5 mg cada 12 h, dabigatrán 150 mg cada 12 h, edoxabán 60 mg al día, rivaroxabán 20 mg al día. Con antivitamina K, cambiar a anticoagulante directo si el tiempo en rango es menor del 70% (I B); con 75 años o más, polifarmacia y antivitamina K estable, puede mantenerse (IIb B). Los antiagregantes no sustituyen al anticoagulante (III A) ni se añaden para prevenir el ictus (III B). El dabigatrán está contraindicado con filtrado por debajo de 30; en Europa hay dosis reducidas aprobadas de rivaroxabán, apixabán y edoxabán con aclaramiento de 15 a 29. En la enfermedad renal terminal o la diálisis, la ACC/AHA admite la warfarina o el apixabán (2b). Con los anticoagulantes directos, la Figura 9 de la ESC pide evitar si es posible la rifampicina, la carbamazepina, la fenitoína, el ritonavir y azoles como el itraconazol o el ketoconazol.',
      tx_intervencionista: 'Cierre percutáneo de la orejuela izquierda con contraindicación para la anticoagulación a largo plazo: puede considerarse según la ESC (IIb C); la ACC/AHA lo subió a 2a. Cierre quirúrgico de la orejuela como complemento de la anticoagulación en quien se opera del corazón (I B).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Las contraindicaciones absolutas para anticoagular son raras: el tumor intracraneal primario y la hemorragia cerebral por angiopatía amiloide. La mayoría son relativas o temporales. Tras un cierre percutáneo de la orejuela, el antitrombótico se individualiza, y hay trombo sobre el dispositivo en el 1,7 a 7,2%, a veces tan tarde como al año.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Reevaluar el riesgo tromboembólico y hemorrágico, la dosis y la adherencia de forma periódica (ESC I B, ACC/AHA 1 B-NR). Repetir la función renal: si mejora, volver a la dosis completa. Con antivitamina K, INR con la frecuencia adecuada y educación del paciente.',
      pronostico: 'Los anticoagulantes directos reducen a la mitad la hemorragia intracraneal frente a la warfarina. Las hemorragias, mayores o menores, empeoran la mortalidad, pero no reanudar el anticoagulante tras una hemorragia aumenta el infarto, el ictus y la muerte.',
      algoritmo: [
        'FA clínica confirmada: calcular el CHA₂DS₂-VA',
        'Miocardiopatía hipertrófica o amiloidosis: anticoagular siempre',
        'Válvula mecánica o estenosis mitral moderada o grave: antivitamina K',
        '2 o más: anticoagular; 1: considerar; 0: reevaluar periódicamente',
        'Anticoagulante directo a dosis completa salvo criterios de reducción',
        'Tratar los factores de sangrado modificables sin usar escalas para negar el tratamiento'
      ]
    },
    {
      nombre: 'Control de la frecuencia',
      color: '#2e6b6b',
      definicion: 'Parte del pilar R de AF-CARE: limitar la taquicardia, como tratamiento inicial en la fase aguda, como complemento del control del ritmo o como estrategia única (I B). Suele bastar para mejorar los síntomas.',
      fisiopatologia: 'La frecuencia ventricular depende de la conducción por el nodo auriculoventricular. Los betabloqueadores bloquean los receptores beta-1; el diltiazem y el verapamilo enlentecen el nodo y son inótropos negativos; la digoxina inhibe la bomba de sodio y potasio y aumenta el tono parasimpático.',
      epidemiologia: 'En el ensayo RACE II, en FA permanente, el control laxo (menos de 110 en reposo) no fue inferior al estricto (menos de 80 en reposo). En el RATE-AF, la digoxina a dosis bajas y el bisoprolol dieron la misma calidad de vida a 6 meses, con menos efectos adversos y más mejoría de la mEHRA, la NYHA y el BNP con digoxina. En los ensayos, la digoxina no aumentó la mortalidad.',
      factores_riesgo: [
        'Desencadenantes que hay que tratar antes o a la vez: sepsis, sobrecarga de volumen, choque cardiogénico',
        'Sospecha de miocardiopatía por taquicardia, que pide un objetivo más estricto'
      ],
      clinica: 'Síntomas por respuesta ventricular rápida; con frecuencias mal controladas de forma mantenida hay que pensar en la miocardiopatía inducida por la arritmia.',
      criterios_dx: 'Objetivo inicial de control laxo, menos de 110 latidos por minuto en reposo (IIa B), con un control más estricto si siguen los síntomas o se sospecha una miocardiopatía por taquicardia. En esa sospecha, la ACC/AHA propone menos de 80 en reposo y menos de 110 con ejercicio moderado (2b B-NR).',
      laboratorio: 'Función renal antes de la digoxina, ajustando la dosis en la enfermedad renal; niveles de digoxina en los de más riesgo de toxicidad: mayores, insuficiencia renal o fármacos que interaccionan.',
      imagen: 'La FEVI decide el fármaco: el ecocardiograma separa la FEVI de más de 40% de la de 40% o menos.',
      complementarios: 'Holter para comprobar el control y vigilar la bradicardia, sobre todo si se combina un betabloqueador con diltiazem o verapamilo, combinación que solo se hace en atención especializada.',
      dx_diferencial: 'La FA preexcitada (ver su ficha), en la que todos los fármacos frenadores del nodo están contraindicados, incluida la amiodarona intravenosa.',
      tx_medico: 'Tratar la causa de la FA rápida a la vez que se frena: sepsis, sobrecarga de volumen o choque cardiogénico.',
      tx_farmacologico: 'FEVI DE MÁS DE 40%: betabloqueador, diltiazem, verapamilo o digoxina (I B). FEVI DE 40% O MENOS: betabloqueador o digoxina (I B); el diltiazem y el verapamilo están contraindicados (ACC/AHA 3: daño). En lo agudo se prefieren el betabloqueador y, con FEVI de más de 40%, el diltiazem o el verapamilo a la digoxina, porque actúan antes. Con inestabilidad o FEVI muy deprimida, amiodarona, digoxina, esmolol o landiolol intravenosos (IIb B). Combinar si uno no basta, evitando la bradicardia (IIa C). Dosis intravenosas (Tabla 12): metoprolol 2,5 a 5 mg en 2 minutos, hasta 15 mg; esmolol 500 µg/kg en 1 minuto y 50 a 300 µg/kg/min; landiolol 100 µg/kg en 1 minuto y 10 a 40 µg/kg/min; diltiazem 0,25 mg/kg en 5 minutos y 5 a 15 mg/h; verapamilo 2,5 a 10 mg en 5 minutos; digoxina 0,5 mg (0,75 a 1,5 mg en 24 h repartidos); amiodarona 300 mg en 30 a 60 minutos y 900 a 1200 mg en 24 h. Orales: bisoprolol 1,25 a 20 mg al día, metoprolol de liberación prolongada 50 a 200 mg al día, diltiazem de 60 mg cada 8 h a 360 mg al día, verapamilo de 40 mg cada 12 h a 480 mg al día, digoxina 0,0625 a 0,25 mg al día. El magnesio intravenoso añadido es razonable (ACC/AHA 2a A). La dronedarona no se usa para la frecuencia: en la FA permanente aumenta la insuficiencia cardiaca, el ictus y la muerte cardiovascular. La amiodarona queda como última opción a largo plazo.',
      tx_intervencionista: 'Ablación del nodo auriculoventricular con marcapasos si no responde o no es candidato a un control intensivo de la frecuencia y el ritmo (IIa B); con resincronización si la FA es permanente, muy sintomática y con al menos un ingreso por insuficiencia cardiaca (IIa B), que en el ensayo APAF-CRT redujo la mortalidad.',
      criterios_uci: 'Inestabilidad hemodinámica, que va a cardioversión, e insuficiencia cardiaca descompensada que necesita fármacos intravenosos.',
      criterios_tips: 'En la ablación del nodo, el marcapasos se implanta unas semanas antes y se programa al principio a 70 a 90 latidos por minuto. En los jóvenes solo se plantea tras considerar las demás opciones.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Frecuencia, presión, signos de insuficiencia cardiaca y bradicardia con las combinaciones.',
      seguimiento_ambulatorio: 'Comprobar el objetivo de frecuencia y los síntomas; reevaluar la FEVI si se sospecha una miocardiopatía por taquicardia, y vigilar los niveles de digoxina en los de riesgo.',
      pronostico: 'El control laxo es tan seguro como el estricto para la mayoría. El beneficio pronóstico de los betabloqueadores en la insuficiencia cardiaca con FEVI reducida y ritmo sinusal puede no darse en la FA.',
      algoritmo: [
        'FA rápida: descartar inestabilidad y preexcitación',
        'Tratar la causa: sepsis, sobrecarga de volumen, choque',
        'FEVI de más de 40%: betabloqueador, diltiazem, verapamilo o digoxina',
        'FEVI de 40% o menos: betabloqueador o digoxina',
        'Objetivo inicial: menos de 110 en reposo',
        'Si no basta: combinar evitando la bradicardia; refractario: ablación del nodo y marcapasos'
      ]
    },
    {
      nombre: 'Cardioversión y anticoagulación alrededor del procedimiento',
      color: '#9c3a52',
      definicion: 'Recuperar el ritmo sinusal con una descarga eléctrica o con fármacos: el control agudo del ritmo. La eléctrica es el tratamiento de elección con inestabilidad; en el paciente estable, las dos son seguras y eficaces.',
      fisiopatologia: 'El riesgo embólico de la cardioversión viene de un trombo ya presente, del aturdimiento de la aurícula al recuperar el ritmo y de un estado protrombótico transitorio. Por eso afecta por igual a la cardioversión eléctrica y a la farmacológica.',
      epidemiologia: 'En la FA de comienzo reciente, el 76 a 83% vuelve sola a ritmo sinusal: 10 a 18% en 3 horas, 55 a 66% en 24 y 69% en 48. Con anticoagulante directo, el compuesto de ictus, embolia, infarto o muerte cardiovascular tras la cardioversión fue de 0,42%, frente a 0,98% con antivitamina K.',
      factores_riesgo: [
        'FA de más de 24 horas (ESC) o de 48 horas o más (ACC/AHA), o de inicio desconocido',
        'Menos de 3 semanas de anticoagulación terapéutica',
        'Riesgo tromboembólico elevado',
        'Trombo en el ETE',
        'Cardiopatía congénita, donde los trombos son frecuentes'
      ],
      clinica: 'Las indicaciones: inestabilidad hemodinámica atribuida a la FA; FA persistente sintomática como parte del control del ritmo; y duda sobre si el ritmo sinusal mejora los síntomas o la función ventricular.',
      criterios_dx: 'Cardioversión eléctrica urgente con inestabilidad aguda o que empeora (I C). Sin inestabilidad, puede esperarse la conversión espontánea en 48 horas en lugar de cardiovertir de inmediato (IIa B). La cardioversión de la FA persistente sintomática debe considerarse (IIa B). Antes de una cardioversión programada, 3 semanas de anticoagulación terapéutica (I B), o ETE si no las hay (I B). Con más de 24 horas, no se cardiovierte precozmente sin una de las dos (III C). La ACC/AHA exige lo mismo con 48 horas o más (1 B-R).',
      laboratorio: 'INR de 2,0 o más si toma antivitamina K, o adherencia confirmada al anticoagulante directo. Aclaramiento antes de la flecainida, que no se usa con aclaramiento por debajo de 35.',
      imagen: 'ETE para descartar trombo si no ha habido 3 semanas de anticoagulación (I B). Si hay trombo, anticoagulación al menos 4 semanas y nuevo ETE antes de cardiovertir (IIa C); la ACC/AHA dice de 3 a 6 semanas (1 C-LD). Ecocardiograma transtorácico para conocer la cardiopatía, que decide el fármaco.',
      complementarios: 'Electrocardiograma antes de la cardioversión farmacológica: con disfunción sinusal, trastornos de la conducción auriculoventricular o QTc de más de 500 ms no se recomienda salvo valorando el riesgo de proarritmia y bradicardia (III C). Monitorización de al menos 4 horas tras la ibutilida.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Cardioversión eléctrica con sedación (midazolam, propofol o etomidato), presión y oximetría, y atropina, isoproterenol o marcapasos transcutáneo a mano por si hay bradicardia. Desfibrilador bifásico. La posición de los parches no cambia el éxito; comprimirlos sí ayuda, y las descargas de máxima energía fija funcionan mejor que la energía creciente. Puede usarse como prueba diagnóstica en la FA persistente si no está claro que el ritmo sinusal mejore los síntomas o la función ventricular (IIa C).',
      tx_farmacologico: 'Sin cardiopatía relevante: flecainida intravenosa, 1 a 2 mg/kg en 10 minutos, o propafenona, 1,5 a 2 mg/kg en 10 minutos (I A), salvo hipertrofia grave, FEVI reducida o enfermedad coronaria; o vernakalant, 3 mg/kg en 10 minutos con un máximo de 339 mg (I A), salvo síndrome coronario en el último mes, FEVI reducida, estenosis aórtica grave o sistólica por debajo de 100. Con hipertrofia grave, FEVI reducida o enfermedad coronaria: amiodarona intravenosa, 300 mg en 30 a 60 minutos (I A), aceptando que tarda más. "Pastilla en el bolsillo" con flecainida 200 a 300 mg o propafenona 450 a 600 mg en FA paroxística infrecuente, tras comprobar su seguridad en el hospital (IIa B), con un frenador del nodo para evitar el flutter 1:1. Anticoagulante directo antes que antivitamina K (I A), y anticoagulación al menos 4 semanas tras la cardioversión en todos y a largo plazo si hay factores de riesgo (I B). Con cardioversión no programada, iniciar la anticoagulación lo antes posible (IIa B).',
      tx_intervencionista: 'Cardioversión eléctrica. El pretratamiento de 3 a 4 días con flecainida, ibutilida, propafenona o amiodarona, o el vernakalant inmediato, aumentan el éxito y previenen la recurrencia precoz.',
      criterios_uci: 'Inestabilidad: cardioversión eléctrica urgente. La ibutilida se usa en una unidad coronaria por el riesgo de QT largo y torsades.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Bradicardia tras la descarga. Con los IC, suspender la infusión si el QRS se ensancha más del 25% o aparece un bloqueo de rama. Monitorización tras la ibutilida.',
      seguimiento_ambulatorio: 'Anticoagulación al menos 4 semanas en todos y a largo plazo según el riesgo, aunque se mantenga el ritmo sinusal. Valorar los síntomas antes y después para decidir el control del ritmo a largo plazo.',
      pronostico: 'Las recaídas inmediatas son frecuentes en el paciente inestable. La eléctrica es más eficaz que la farmacológica; con fármacos, el vernakalant y la flecainida intravenosa son los que más convierten en 4 horas, y la amiodarona actúa en unas 24.',
      algoritmo: [
        '¿Inestable por la FA? Cardioversión eléctrica urgente y anticoagular lo antes posible',
        'Estable: esperar hasta 48 h la conversión espontánea, o cardiovertir',
        '¿Anticoagulado 3 semanas? Cardioversión eléctrica o farmacológica',
        'No anticoagulado y más de 24 h (ESC) o 48 h (ACC/AHA): ETE o 3 semanas de anticoagulación',
        'Fármaco según la cardiopatía: IC o vernakalant sin cardiopatía; amiodarona con ella',
        'Después: anticoagulación al menos 4 semanas y a largo plazo según el riesgo'
      ]
    },
    {
      nombre: 'Control del ritmo a largo plazo: antiarrítmicos y ablación',
      color: '#4a3d73',
      definicion: 'Tratamientos para mantener el ritmo sinusal: antiarrítmicos, ablación con catéter, ablación endoscópica o híbrida y cirugía. Nunca es una estrategia aislada: siempre va dentro de AF-CARE y con la anticoagulación que dicte el riesgo, se consiga o no el ritmo.',
      fisiopatologia: 'La FA progresa y el remodelado auricular acaba haciendo inútil el control del ritmo, de ahí el interés de actuar pronto. Los antiarrítmicos no eliminan las recurrencias: si los episodios son menos frecuentes, más breves o menos sintomáticos, una recurrencia no es un fracaso. El aislamiento de las venas pulmonares es la base de la ablación.',
      epidemiologia: 'Los antiarrítmicos reducen las recurrencias un 20 a 50%. En el EAST-AFNET 4, iniciar el control del ritmo en el primer año, sobre todo con antiarrítmicos, redujo la muerte cardiovascular, el ictus y los ingresos por insuficiencia cardiaca o síndrome coronario en mayores de 75 o con enfermedad cardiovascular. El CABANA no mostró diferencias entre ablación y fármacos. Las complicaciones graves de la ablación van del 2,9 al 7,2%, con una mortalidad a 30 días de menos del 0,1%.',
      factores_riesgo: [
        'Para la recurrencia: dilatación auricular, años en FA, edad y disfunción renal',
        'Obesidad: 13% más recurrencia tras la ablación por cada 5 puntos de IMC',
        'Alcohol, con un efecto dependiente de la dosis',
        'Apnea del sueño sin tratar, diabetes y HbA1c alta'
      ],
      clinica: 'Paciente sintomático pese al control de la frecuencia. A favor de intentar el ritmo: sospecha de miocardiopatía por taquicardia, poco tiempo de FA, aurícula no dilatada y la preferencia del paciente.',
      criterios_dx: 'Decisión compartida (I C). Ablación con catéter como primera línea en la FA paroxística (I A), y en la paroxística o persistente resistente o intolerante a los antiarrítmicos (I A); como primera línea en la persistente, en pacientes seleccionados (IIb C). Con FEVI reducida y alta probabilidad de miocardiopatía por taquicardia, ablación (I B); en pacientes seleccionados con FEVI reducida, para reducir ingresos y alargar la vida (IIa B). Control del ritmo en los 12 primeros meses en pacientes seleccionados con riesgo tromboembólico (IIa B).',
      laboratorio: 'Con sotalol, potasio, función renal y QT (IIb A). Con amiodarona, vigilancia de la toxicidad extracardiaca: tiroides, hígado, pulmón y ojos. Aclaramiento antes de la flecainida.',
      imagen: 'Ecocardiograma: la cardiopatía de base decide el antiarrítmico. Imagen cardiaca antes de la ablación en los de alto riesgo embólico pese a la anticoagulación, como la amiloidosis, la cardiopatía reumática o la miocardiopatía hipertrófica (IIa B).',
      complementarios: 'Electrocardiograma para el QRS y el QT. Sin antiarrítmicos con trastornos avanzados de la conducción si no hay marcapasos (III C). Monitorización del ritmo tras la ablación.',
      dx_diferencial: 'La taquicardia auricular tras el aislamiento de las venas pulmonares, que puede dar tantos síntomas como la FA original.',
      tx_medico: 'Tratar los factores de riesgo antes y durante el control del ritmo: en el RACE 3, tratar de forma dirigida las enfermedades de base aumentó el ritmo sinusal al año (75% frente a 63%).',
      tx_farmacologico: 'La seguridad, más que la eficacia, elige el fármaco. FEVI reducida: amiodarona (I A), vigilando su toxicidad. Insuficiencia cardiaca con FEVI levemente reducida o preservada, cardiopatía isquémica o valvulopatía: dronedarona (I A), o amiodarona. Sin cardiopatía relevante: flecainida o propafenona (I A), excluida la disfunción sistólica, la hipertrofia grave o la enfermedad coronaria, con un betabloqueador, diltiazem o verapamilo para evitar el flutter 1:1 (IIa C). Sotalol con FEVI normal o enfermedad coronaria, con vigilancia estrecha (IIb A). No se combinan antiarrítmicos. La dronedarona está contraindicada en la NYHA III o IV o con una descompensación en las 4 semanas previas (ACC/AHA 3: daño). Dosis de mantenimiento: flecainida 50 a 150 mg cada 12 h, propafenona 150 a 300 mg cada 8 h, dronedarona 400 mg cada 12 h, sotalol 80 a 160 mg cada 12 h, amiodarona 200 mg al día tras la carga.',
      tx_intervencionista: 'Ablación con catéter con aislamiento de las venas pulmonares; la ablación de campo pulsado no fue inferior a la radiofrecuencia o la crioablación. Anticoagulación ininterrumpida durante la ablación (I A), al menos 3 semanas antes si el riesgo es elevado (I C), al menos 2 meses después en todos (I C) y después según el CHA₂DS₂-VA y no según el éxito aparente (I C). Repetir la ablación si la primera mejoró los síntomas (IIa B). Ablación endoscópica o híbrida en la persistente sintomática refractaria a antiarrítmicos (IIa A). Ablación quirúrgica concomitante en la cirugía mitral (I A).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Ablación para la bradicardia o las pausas al terminar la FA, para mejorar los síntomas y evitar el marcapasos (IIa C). Un antiarrítmico de 2 a 3 meses tras la ablación reduce las recurrencias precoces, pero no las tardías.',
      criterios_trasplante: 'En la insuficiencia cardiaca terminal candidata a trasplante, el CASTLE-HTx, de un solo centro, redujo con la ablación el compuesto de muerte, asistencia ventricular o trasplante urgente.',
      seguimiento_hospitalario: 'Complicaciones de la ablación, entre el 2,9 y el 7,2% de eventos graves en los registros y ensayos recientes.',
      seguimiento_ambulatorio: 'Vigilancia del ritmo, del QT y de la toxicidad del antiarrítmico. La anticoagulación sigue según el riesgo, se mantenga o no el ritmo sinusal.',
      pronostico: 'El control del ritmo mejora la calidad de vida cuando se mantiene el ritmo sinusal, y en grupos seleccionados, como la FA precoz con riesgo cardiovascular o la FEVI reducida, también la morbimortalidad. Con antiarrítmicos hay señales de más mortalidad con el sotalol y la amiodarona.',
      algoritmo: [
        'FA sintomática: decisión compartida sobre el control del ritmo',
        'Paroxística: ablación como primera línea, o antiarrítmico según la cardiopatía',
        'Sin cardiopatía: flecainida, propafenona o dronedarona',
        'Cardiopatía isquémica, valvular o FEVI levemente reducida o preservada: dronedarona o amiodarona',
        'FEVI reducida: amiodarona y ablación',
        'Si falla el fármaco: ablación; si falla la ablación: repetirla o ablación híbrida',
        'Anticoagulación según el CHA₂DS₂-VA, no según el ritmo'
      ]
    },
    {
      nombre: 'FA con síndrome coronario o angioplastia: terapia antitrombótica combinada',
      color: '#7d3c2a',
      definicion: 'Paciente con FA e indicación de anticoagular que sufre un síndrome coronario agudo o recibe una angioplastia, y necesita a la vez antiagregantes. Es la situación en la que más a menudo se combinan antitrombóticos. El tratamiento del síndrome coronario en sí está en el tema de Cardiopatía isquémica.',
      fisiopatologia: 'En el síndrome coronario agudo predomina la aterotrombosis mediada por plaquetas, que pide doble antiagregación; la FA pide anticoagulación. Cada fármaco que se suma aumenta el sangrado, así que la clave es la duración de cada combinación.',
      epidemiologia: 'La FA aparece en el 2 al 23% de los síndromes coronarios agudos, y el infarto aumenta un 60 a 77% el riesgo de FA nueva. El 10 al 15% de los pacientes con FA reciben una angioplastia. La FA es un desencadenante frecuente del infarto tipo 2. Estos pacientes reciben con menos frecuencia el antitrombótico adecuado y tienen peor evolución.',
      factores_riesgo: [
        'Riesgo isquémico alto: infarto con elevación del ST, trombosis de stent previa, procedimiento coronario complejo, inestabilidad prolongada',
        'Diabetes con stent coronario',
        'Riesgo hemorrágico alto, que acorta la triple terapia'
      ],
      clinica: 'La del síndrome coronario agudo o la enfermedad coronaria crónica.',
      criterios_dx: 'Clasificar el escenario: síndrome agudo con angioplastia, síndrome agudo tratado sin revascularizar, angioplastia en el síndrome crónico o síndrome crónico estable; y después el riesgo isquémico y el hemorrágico, con un plan de alta documentado.',
      laboratorio: 'Hemoglobina y función renal, que deciden la dosis del anticoagulante directo y pesan en el riesgo hemorrágico. Con antivitamina K combinada con antiagregantes, INR de 2,0 a 2,5.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'El infarto tipo 2 desencadenado por la FA rápida (ver la ficha de MINOCA e infarto tipo 2 del tema de Cardiopatía isquémica).',
      tx_medico: 'Protector gástrico razonable si hay riesgo de sangrado digestivo durante la combinación. Gestionar los factores de sangrado modificables.',
      tx_farmacologico: 'Anticoagulante directo antes que antivitamina K al combinar (I A), a dosis completa salvo criterios; clopidogrel como inhibidor del P2Y12. SÍNDROME AGUDO CON ANGIOPLASTIA no complicada: aspirina 1 semana o menos y anticoagulante con clopidogrel hasta 12 meses si el riesgo trombótico es bajo o el hemorrágico alto (I A). ANGIOPLASTIA no complicada en el síndrome crónico: lo mismo hasta 6 meses (I A). Con riesgo isquémico alto, triple terapia más de 1 semana, hasta 1 mes (IIa C en el agudo, IIa B en la angioplastia); con diabetes y stent, hasta 3 meses puede ser beneficioso. Síndrome agudo sin revascularizar: anticoagulante con un antiagregante de 6 a 12 meses. Si preocupa más el sangrado que la trombosis del stent o el ictus, rivaroxabán 15 mg o dabigatrán 110 mg (IIa B). Antivitamina K con INR de 2,0 a 2,5 y tiempo en rango de más del 70% (IIa C). Más allá de 12 meses en el estable, sin antiagregantes (III B).',
      tx_intervencionista: 'La angioplastia según el tema de Cardiopatía isquémica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Sangrado y función renal durante la triple terapia.',
      seguimiento_ambulatorio: 'Retirar la aspirina en la fecha prevista y el inhibidor del P2Y12 a los 6 o 12 meses; desde ahí, anticoagulante solo.',
      pronostico: 'La combinación de anticoagulante (preferiblemente directo) con un inhibidor del P2Y12 sangra menos que la triple terapia con aspirina.',
      figura: 'terapia-combinada',
      algoritmo: [
        'FA anticoagulada con síndrome coronario o angioplastia',
        'Anticoagulante directo a dosis correcta y clopidogrel',
        'Aspirina 1 semana o menos; hasta 1 mes si el riesgo isquémico es alto',
        'Anticoagulante con clopidogrel hasta 12 meses (agudo) o 6 meses (angioplastia en el crónico)',
        'Después: anticoagulante solo'
      ]
    },
    {
      nombre: 'FA en el embarazo',
      color: '#8a4a7a',
      definicion: 'Una de las arritmias más frecuentes del embarazo. La conducción auriculoventricular rápida puede tener consecuencias hemodinámicas graves para la madre y el feto, y el embarazo es un estado protrombótico.',
      fisiopatologia: 'El embarazo aumenta la coagulabilidad y el riesgo tromboembólico. La FA rápida compromete la hemodinámica de la madre y del feto.',
      epidemiologia: 'Su prevalencia aumenta por la mayor edad materna, los cambios en el estilo de vida y la supervivencia de las mujeres con cardiopatía congénita. Se asocia a un mayor riesgo de muerte.',
      factores_riesgo: [
        'Edad materna mayor',
        'Cambios en el estilo de vida',
        'Cardiopatía congénita'
      ],
      clinica: 'La de la FA, con más repercusión hemodinámica para la madre y el feto.',
      criterios_dx: 'El riesgo tromboembólico se valora con las mismas reglas que fuera del embarazo. Manejo multidisciplinar con obstetricia, neonatología, anestesia y cardiología con experiencia en medicina materna.',
      laboratorio: 'La analítica de toda FA nueva, incluida la TSH.',
      imagen: 'Ecocardiograma como en cualquier FA.',
      complementarios: 'Frecuencia cardiaca fetal vigilada durante y después de la cardioversión.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Equipo multidisciplinar. Parto vaginal en la mayoría, pero contraindicado mientras toma antivitamina K por el riesgo de hemorragia intracraneal fetal.',
      tx_farmacologico: 'Anticoagulación terapéutica con heparina de bajo peso molecular o antivitamina K, salvo la antivitamina K en el primer trimestre y desde la semana 36 (I C); las heparinas no cruzan la placenta y son las preferidas. Los anticoagulantes directos no se recomiendan en el embarazo, pero una exposición accidental no es motivo para interrumpirlo. Frecuencia: betabloqueador beta-1 selectivo (I C), nunca atenolol, que puede frenar el crecimiento intrauterino; digoxina si el betabloqueador falla o no se tolera (IIa C); verapamilo a evitar en el primer trimestre. Ibutilida o flecainida intravenosas pueden considerarse para terminar la FA en la gestante estable con corazón estructuralmente normal (IIb C), y flecainida o propafenona para el control del ritmo a largo plazo si fallan los frenadores (IIb C).',
      tx_intervencionista: 'El control del ritmo es la estrategia preferida. Cardioversión eléctrica inmediata con inestabilidad o FA preexcitada (I C), y debe considerarse en la FA persistente con miocardiopatía hipertrófica (IIa C); puede hacerse sin comprometer el flujo fetal y, en general, precedida de anticoagulación. La ablación se evita, aunque es posible sin radiación en casos refractarios.',
      criterios_uci: 'Inestabilidad hemodinámica o riesgo importante para la madre o el feto.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilancia fetal durante la cardioversión y en los cambios de anticoagulante alrededor del parto.',
      seguimiento_ambulatorio: 'Consejo antes del embarazo en toda mujer con FA en edad fértil: riesgos de la anticoagulación y de los fármacos, anticoncepción y cambio a tiempo a fármacos seguros.',
      pronostico: 'La FA en el embarazo se asocia a un mayor riesgo de muerte; el manejo multidisciplinar busca evitar las complicaciones maternas y fetales.',
      algoritmo: [
        'FA en la gestante: equipo multidisciplinar',
        'Inestable o preexcitada: cardioversión eléctrica inmediata',
        'Frecuencia: betabloqueador beta-1 selectivo (no atenolol); si falla, digoxina',
        'Anticoagular con las mismas reglas: heparina de bajo peso molecular',
        'Sin anticoagulantes directos; sin antivitamina K en el primer trimestre ni desde la semana 36'
      ]
    },
    {
      nombre: 'Ictus isquémico y embolia arterial en la FA',
      color: '#5c2e2e',
      definicion: 'Complicación de la FA (ver la ficha de anticoagulación): ictus isquémico o tromboembolia arterial por la FA. El tratamiento del ictus agudo está en el tema de Enfermedad cerebrovascular; esta ficha recoge lo propio de la FA.',
      fisiopatologia: 'No repite el mecanismo de la FA. Lo propio: un tercio de los pacientes con FA que sufren un ictus ya estaban anticoagulados, y el ictus pese al anticoagulante tiene causas heterogéneas: otro mecanismo competidor (enfermedad de gran vaso o de pequeño vaso), mala adherencia, una dosis inadecuadamente baja o tromboembolia pese a una anticoagulación suficiente.',
      epidemiologia: 'La FA multiplica por 2,3 el riesgo relativo de ictus isquémico, y uno de cada cinco ictus se asocia a ella. En el ictus embólico de origen indeterminado, la FA es el mecanismo en el 30%, la recurrencia es de 4 a 5% al año, y un monitor implantable la detecta del 2% a la semana a más del 20% a los 3 años.',
      factores_riesgo: [
        'CHA₂DS₂-VA elevado sin anticoagular',
        'Dosis inadecuadamente baja del anticoagulante directo',
        'Mala adherencia',
        'Otros mecanismos de ictus coexistentes'
      ],
      clinica: 'La del ictus agudo o la embolia arterial periférica.',
      criterios_dx: 'En el ictus embólico de origen indeterminado, monitorización prolongada del ritmo (I B); sin FA documentada, la anticoagulación no se recomienda (III A). En el ictus pese al anticoagulante, estudio completo de causas no cardioembólicas, factores de riesgo vascular, dosis y adherencia (IIa B).',
      laboratorio: 'INR o niveles del anticoagulante directo, que pueden revelar una causa corregible del ictus pese al tratamiento.',
      imagen: 'La imagen cerebral del ictus agudo, según el tema de Enfermedad cerebrovascular.',
      complementarios: 'Monitorización prolongada o monitor implantable tras un ictus embólico de origen indeterminado: cuanto más larga, más FA detecta.',
      dx_diferencial: 'Mecanismos de ictus competidores: enfermedad de gran vaso, de pequeño vaso, foramen oval permeable, valvulopatía o cáncer.',
      tx_medico: 'El manejo del ictus agudo lo coordina neurología según sus guías.',
      tx_farmacologico: 'Los ensayos no apoyan anticoagulantes ni heparina en las primeras 48 horas, y en ese plazo se sugiere aspirina a dosis baja. Inicio del anticoagulante directo: en el ELAN, empezarlo pronto (menos de 48 h en el ictus leve o moderado, días 6 a 7 en el grave) no fue peor que tarde, y en el TIMING, empezar en 4 días o menos no fue inferior a 5 a 10 días. Si ocurre pese al anticoagulante, no añadir antiagregantes (III B) ni cambiar de anticoagulante directo, o a antivitamina K, sin una indicación clara (III B).',
      tx_intervencionista: 'El tratamiento de reperfusión del ictus, según su tema. Con contraindicación para anticoagular a largo plazo, cierre de la orejuela (ver la ficha de anticoagulación).',
      criterios_uci: 'Según la gravedad del ictus.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'El del ictus agudo y el momento de iniciar el anticoagulante.',
      seguimiento_ambulatorio: 'Anticoagulación a largo plazo, factores de riesgo vascular, dosis y adherencia.',
      pronostico: 'El ictus por FA es grave, y el ictus embólico de origen indeterminado recurre un 4 a 5% al año.',
      algoritmo: [
        'Ictus en un paciente con FA: tratamiento agudo según neurología',
        'Sin FA conocida y origen embólico indeterminado: monitorización prolongada, sin anticoagular a ciegas',
        'Iniciar el anticoagulante directo pronto según la gravedad',
        'Ictus pese al anticoagulante: revisar dosis, adherencia y otros mecanismos',
        'No añadir antiagregantes ni cambiar de anticoagulante sin indicación'
      ]
    },
    {
      nombre: 'Hemorragia en el paciente anticoagulado',
      color: '#8c2e2e',
      definicion: 'Complicación de la anticoagulación oral (ver su ficha): hemorragia menor, mayor sin riesgo vital, o con riesgo vital o en un lugar crítico, que se maneja según su gravedad y el anticoagulante.',
      fisiopatologia: 'No repite el mecanismo de la FA. Lo propio: al suspenderlo, el efecto del anticoagulante baja según el INR con la antivitamina K y según la vida media de cada anticoagulante directo; los antídotos específicos lo revierten con rapidez: el idarucizumab, el del dabigatrán, y el andexanet alfa, el de los inhibidores del factor Xa, que ya no se vende en Estados Unidos.',
      epidemiologia: 'Del 2 al 4% de los anticoagulados sufre una hemorragia mayor que requiere intervención. No conseguir la hemostasia multiplica por más de 3 la mortalidad.',
      factores_riesgo: [
        'Modificables: hipertensión, alcohol, antiagregantes y AINE, INR lábil, interacciones, corticoides',
        'Anemia, plaquetas bajas o disfuncionantes, insuficiencia renal, riesgo de caídas',
        'No modificables: hemorragia mayor previa, edad, insuficiencia renal grave o diálisis, hepatopatía grave, cáncer, ictus previo, enfermedad intracraneal, deterioro cognitivo'
      ],
      clinica: 'Según el sitio y la gravedad. Hay que confirmar el sitio, la gravedad, el tipo, la dosis y la hora del último anticoagulante, otros antitrombóticos y los factores que aumentan el sangrado.',
      criterios_dx: 'Clasificar la hemorragia en menor, mayor sin riesgo vital, o con riesgo vital o en un lugar crítico (Figura 11 de la ESC). Valorar el estado hemodinámico, la coagulación básica, el hemograma y la función renal. Determinar la dosis y la hora de la última toma.',
      laboratorio: 'Hemograma, coagulación básica y función renal. INR con antivitamina K. Con anticoagulante directo, si hay disponibles: tiempo de trombina diluido, tiempo de ecarina o ensayo cromogénico de ecarina para el dabigatrán, y anti-Xa cromogénico para apixabán, rivaroxabán y edoxabán.',
      imagen: 'La que pida el sitio del sangrado.',
      complementarios: 'Intervenciones diagnósticas y terapéuticas para encontrar y tratar la causa sin demora, como la gastroscopia.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Compresión mecánica si es accesible, y en la hemorragia mayor reposición de volumen y transfusión, con un equipo multidisciplinar. Carbón activado o lavado gástrico si el anticoagulante directo se tomó en las 2 a 4 horas previas (la ACC/AHA admite el carbón hasta 6 a 8 horas). La diálisis reduce el dabigatrán.',
      tx_farmacologico: 'Interrumpir el anticoagulante e investigar la causa en todas (I C). MENOR: retrasar el anticoagulante directo 1 a 2 dosis, o más según la recuperación, o la antivitamina K hasta un INR por debajo de 2. MAYOR SIN RIESGO VITAL: reposición de volumen y transfusión; con antivitamina K, valorar vitamina K, plasma o complejo protrombínico; con anticoagulante directo, valorar el complejo protrombínico. CON RIESGO VITAL O EN SITIO CRÍTICO: con ANTIVITAMINA K, concentrado de complejo protrombínico (ESC IIa C; ACC/AHA 1 A, el de 4 factores con vitamina K intravenosa, mejor que el plasma), y plasma si no hay complejo; con DABIGATRÁN, idarucizumab, que lo revierte por completo (ESC IIa B; ACC/AHA 1 B-NR), o complejo protrombínico activado si no hay (2a); con los INHIBIDORES DEL FACTOR Xa, complejo protrombínico de 4 factores (ACC/AHA 1, que también incluía el andexanet alfa: dejó de venderse en Estados Unidos en diciembre de 2025, porque la FDA consideró que sus riesgos superan el beneficio). Si no hay antídotos, complejo protrombínico, y plaquetas cuando corresponda.',
      tx_intervencionista: 'Endoscopia o cirugía según el sitio. Con alto riesgo de recurrencia de la hemorragia intracraneal, como la angiopatía amiloide, estrategias que ahorran anticoagulante como el cierre de la orejuela (ACC/AHA 2b).',
      criterios_uci: 'Hemorragia con riesgo vital, en lugar crítico o con inestabilidad hemodinámica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Hemoglobina, hemodinámica y respuesta a la reversión. Vigilar la trombosis tras revertir: con el andexanet, el ANNEXA-4 la registró en el 18% a 30 días.',
      seguimiento_ambulatorio: 'Reanudar el anticoagulante cuando no haya contraindicación o la causa esté resuelta, revisando fármaco y dosis y con vigilancia estrecha: no hacerlo aumenta el infarto, el ictus y la muerte. Tras una hemorragia intracraneal, la ACC/AHA considera reanudarlo a las 4 a 8 semanas (2b) y antes, en 1 a 2 semanas, si el riesgo embólico es muy alto, como la válvula mecánica o la cardiopatía reumática (2a); tras una hemorragia digestiva mayor, una vez corregida la causa (2b).',
      pronostico: 'Las hemorragias, mayores y menores, empeoran la mortalidad; no reanudar la anticoagulación también.',
      algoritmo: [
        'Hemorragia en un anticoagulado: comprimir, valorar la hemodinámica y la última dosis',
        'Menor: retrasar 1 a 2 dosis el directo, o la antivitamina K hasta INR por debajo de 2',
        'Mayor sin riesgo vital: suspender, reponer volumen, transfundir y valorar el complejo protrombínico',
        'Riesgo vital o sitio crítico: antídoto o complejo protrombínico según el fármaco',
        'Resuelta la causa: reanudar el anticoagulante con decisión compartida'
      ]
    },
    {
      nombre: 'Miocardiopatía inducida por la arritmia',
      color: '#a3364a',
      definicion: 'Complicación de la FA (ver control de la frecuencia y control del ritmo): disfunción del ventrículo izquierdo e insuficiencia cardiaca causadas por una FA persistente, con o sin frecuencias rápidas, que se revierten parcial o totalmente al controlar la arritmia. La FA puede ser la única causa o agravar una cardiopatía previa.',
      fisiopatologia: 'No repite el mecanismo de la FA. Lo propio: dejar persistir la FA mucho tiempo, aun con una frecuencia razonable, puede empeorar la miocardiopatía; reducir la carga de FA favorece el remodelado inverso del ventrículo.',
      epidemiologia: 'La FA es la causa más frecuente de miocardiopatía inducida por una arritmia. En Framingham, el 37% de los pacientes con FA nueva tenía insuficiencia cardiaca, y el 57% de los que tenían insuficiencia cardiaca nueva tenía FA.',
      factores_riesgo: [
        'FA persistente de larga evolución',
        'Respuesta ventricular rápida, aunque puede aparecer sin ella'
      ],
      clinica: 'Insuficiencia cardiaca con FEVI reducida de diagnóstico reciente en un paciente con FA.',
      criterios_dx: 'Sospecharla ante una insuficiencia cardiaca con FEVI reducida nueva y FA (ACC/AHA 1 B-NR). Se confirma porque la función mejora al controlar la arritmia; la cardioversión eléctrica como prueba diagnóstica puede aclarar si el ritmo sinusal mejora la función ventricular (IIa C).',
      laboratorio: 'NT-proBNP y la analítica de la insuficiencia cardiaca, con TSH.',
      imagen: 'Ecocardiograma para la FEVI y su evolución; resonancia para estudiar otras miocardiopatías.',
      complementarios: 'Holter para el control de la frecuencia y la carga de FA.',
      dx_diferencial: 'Las miocardiopatías primarias y la isquémica, en las que la FA agrava pero no causa la disfunción (ver el tema de Miocardiopatías).',
      tx_medico: 'Euvolemia con diuréticos y tratamiento de la insuficiencia cardiaca.',
      tx_farmacologico: 'Tratamiento de la insuficiencia cardiaca con FEVI reducida (I B) e iSGLT2 (I A). Frecuencia con betabloqueador o digoxina, sin diltiazem ni verapamilo. Objetivo más estricto si se sospecha: menos de 80 en reposo y menos de 110 con ejercicio moderado (ACC/AHA 2b B-NR). Amiodarona si se necesita un antiarrítmico.',
      tx_intervencionista: 'Ablación con catéter con alta probabilidad de miocardiopatía por taquicardia, para revertir la disfunción (ESC I B). La ACC/AHA recomienda un control del ritmo precoz y agresivo (1 B-NR).',
      criterios_uci: 'Insuficiencia cardiaca descompensada con FA rápida.',
      criterios_tips: 'Si el ritmo no se controla, ablación del nodo con estimulación biventricular.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Congestión y frecuencia.',
      seguimiento_ambulatorio: 'Recuperada la función, vigilancia a largo plazo para detectar la FA recurrente, porque la miocardiopatía recae con frecuencia (ACC/AHA 2a B-NR).',
      pronostico: 'Reversible, total o parcialmente, si se controla la arritmia, pero recurre con la FA.',
      algoritmo: [
        'Insuficiencia cardiaca con FEVI reducida nueva y FA: sospecharla',
        'Tratar la insuficiencia cardiaca y controlar la frecuencia',
        'Control del ritmo precoz: ablación si la probabilidad es alta',
        'Comprobar la recuperación de la FEVI',
        'Vigilar la recurrencia de la FA a largo plazo'
      ]
    },
    {
      nombre: 'FA preexcitada (Wolff-Parkinson-White)',
      color: '#5c3d8c',
      definicion: 'Complicación de la FA en el portador de una vía accesoria entre aurícula y ventrículo: la FA se conduce rápido por la vía y puede degenerar en fibrilación ventricular y muerte súbita.',
      fisiopatologia: 'No repite el mecanismo de la FA. Lo propio: la vía accesoria está hecha de tejido auricular, que conduce más rápido que el nodo auriculoventricular y permite frecuencias muy altas. Por eso los frenadores del nodo están contraindicados: pueden precipitar la fibrilación ventricular o el deterioro hemodinámico.',
      epidemiologia: 'La FA aparece en alrededor del 15% de las personas con Wolff-Parkinson-White.',
      factores_riesgo: [
        'Vías accesorias múltiples',
        'Periodo refractario anterógrado de la vía corto, de menos de 250 ms',
        'FA en una persona joven sin comorbilidad, que puede deberse a una vía accesoria'
      ],
      clinica: 'FA con frecuencias muy rápidas, que puede llevar al compromiso hemodinámico, la fibrilación ventricular y la muerte súbita.',
      criterios_dx: 'FA con conducción anterógrada rápida por la vía accesoria. En toda FA de presentación joven, interrogar la historia familiar y buscar una enfermedad de base.',
      laboratorio: 'La de toda FA, incluida la TSH.',
      imagen: 'Ecocardiograma como en cualquier FA.',
      complementarios: 'No aplica: el tratamiento definitivo es la ablación de la vía accesoria.',
      dx_diferencial: 'La FA sin preexcitación, en la que los frenadores del nodo son el tratamiento.',
      tx_medico: 'No dar fármacos que frenen el nodo.',
      tx_farmacologico: 'Contraindicados los frenadores del nodo: verapamilo, diltiazem, amiodarona, digoxina, adenosina y betabloqueadores (ACC/AHA 3: daño). La amiodarona, además, se evita por su acción lenta. Estable: cardioversión farmacológica con ibutilida o flecainida (ESC), o con ibutilida o procainamida intravenosas (ACC/AHA 1 C-LD); la propafenona, con cautela por su efecto sobre el nodo.',
      tx_intervencionista: 'Cardioversión eléctrica inmediata con compromiso hemodinámico (ESC; ACC/AHA 1 B-NR), también en la gestante (I C). Ablación con catéter de la vía accesoria, que es el tratamiento definitivo (ACC/AHA 1 B-NR).',
      criterios_uci: 'Compromiso hemodinámico o frecuencias muy rápidas.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Monitorización hasta la cardioversión y la ablación.',
      seguimiento_ambulatorio: 'Tras la ablación de la vía, el AF-CARE habitual si la FA persiste.',
      pronostico: 'Riesgo de fibrilación ventricular y muerte súbita mientras la vía conduzca; en el joven sin otra enfermedad, la ablación de la vía es el tratamiento definitivo de la FA.',
      algoritmo: [
        'FA muy rápida en un portador de vía accesoria',
        'Inestable: cardioversión eléctrica inmediata',
        'Estable: ibutilida, flecainida o procainamida; nunca frenadores del nodo ni amiodarona',
        'Ablación de la vía accesoria'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La FA se ve sobre todo en consulta, pero en el hospital aparece en tres escenarios: la FA rápida o inestable en urgencias, la FA que surge durante una enfermedad grave o una cirugía, y la hemorragia del anticoagulado. En los tres, el orden es el mismo: estabilizar, tratar la causa, controlar la frecuencia o el ritmo, y decidir la anticoagulación cuando el riesgo hemorrágico lo permita.',
    parametros: [
      'Frecuencia cardiaca en reposo: menos de 110 como objetivo inicial',
      'Presión arterial, signos de insuficiencia cardiaca e hipoperfusión',
      'Electrocardiograma: QRS y QTc con antiarrítmicos',
      'Bradicardia con las combinaciones de frenadores',
      'Electrolitos, función renal y TSH',
      'Hemoglobina y signos de sangrado en el anticoagulado',
      'CHA₂DS₂-VA y plan de anticoagulación al alta'
    ],
    criterios_uci_general: 'Inestabilidad hemodinámica atribuida a la FA, FA preexcitada, insuficiencia cardiaca descompensada con FA rápida y hemorragia con riesgo vital o en un lugar crítico.',
    criterios_tips_general: 'Ablación con catéter, ablación del nodo con marcapasos o resincronización, y cierre percutáneo o quirúrgico de la orejuela, cada uno con su indicación en las fichas.',
    criterios_trasplante_general: 'No aplica de forma habitual; la ablación tiene datos en la insuficiencia cardiaca terminal candidata a trasplante.',
    prevencion: 'Prevención primaria de la FA: presión óptima en la población general, con IECA o ARA-II de primera línea (I B); tratamiento de la insuficiencia cardiaca con FEVI reducida (I B); peso normal, IMC de 20 a 25 (I B); vida activa, de 150 a 300 minutos semanales de actividad moderada o de 75 a 150 de vigorosa (I B); evitar los atracones de alcohol y el exceso (I B); metformina o iSGLT2 si el diabético necesita fármacos (IIa B), y perder peso en la obesidad (IIa B). Cribado: valorar el ritmo en cada contacto sanitario a partir de los 65 años (I C), y cribado poblacional prolongado con electrocardiograma a partir de los 75, o de los 65 con otros factores del CHA₂DS₂-VA (IIa B).'
  }
};

// Presentación
export const compCites = {
  'Fibrilación auricular: diagnóstico y evaluación inicial': {
    definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1],
    seguimiento_ambulatorio: [1, 2], pronostico: [1]
  },
  'Flutter auricular': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1],
    criterios_dx: [1, 2], laboratorio: [1], imagen: [1], complementarios: [2], tx_medico: [1],
    tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [2], seguimiento_ambulatorio: [1]
  },
  'FA desencadenada por una causa aguda y FA posoperatoria': {
    definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1, 2], laboratorio: [1], complementarios: [2], dx_diferencial: [2], tx_medico: [1],
    tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_uci: [1], seguimiento_ambulatorio: [2],
    pronostico: [1, 2]
  },
  'FA subclínica detectada por dispositivo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1, 2], laboratorio: [1],
    tx_medico: [1], tx_farmacologico: [1, 2], seguimiento_ambulatorio: [1], pronostico: [1, 2]
  },
  'Prevención del ictus: anticoagulación oral': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1],
    criterios_dx: [1, 2], laboratorio: [1], imagen: [1], complementarios: [1, 2], tx_medico: [1],
    tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], criterios_tips: [1],
    seguimiento_ambulatorio: [1, 2], pronostico: [1]
  },
  'Control de la frecuencia': {
    definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1, 2],
    laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Cardioversión y anticoagulación alrededor del procedimiento': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1],
    criterios_dx: [1, 2], laboratorio: [1], imagen: [1, 2], complementarios: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Control del ritmo a largo plazo: antiarrítmicos y ablación': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [1],
    criterios_trasplante: [1], seguimiento_hospitalario: [1], pronostico: [1]
  },
  'FA con síndrome coronario o angioplastia: terapia antitrombótica combinada': {
    fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1],
    tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'FA en el embarazo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1],
    complementarios: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Ictus isquémico y embolia arterial en la FA': {
    fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1],
    dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Hemorragia en el paciente anticoagulado': {
    fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2, 3], tx_intervencionista: [2],
    seguimiento_hospitalario: [2], seguimiento_ambulatorio: [1, 2], pronostico: [1]
  },
  'Miocardiopatía inducida por la arritmia': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [1, 2], criterios_dx: [1, 2], laboratorio: [1],
    imagen: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], seguimiento_ambulatorio: [2],
    pronostico: [2]
  },
  'FA preexcitada (Wolff-Parkinson-White)': {
    definicion: [1, 2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [1, 2],
    laboratorio: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], pronostico: [2]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar en el paciente con FA';
export const estigmas = [
  { s: 'Pulso irregular a partir de los 65 años', p: 'Cribado oportunista', desc: 'Se recomienda valorar el ritmo en cada contacto sanitario desde los 65 años (I C). Una irregularidad, o la alerta de un reloj, se confirma con un electrocardiograma revisado por un médico.' },
  { s: 'Frecuencia en reposo de más de 110 latidos por minuto', p: 'Control insuficiente', desc: 'El objetivo inicial es el control laxo, menos de 110 en reposo (IIa B), y uno más estricto si siguen los síntomas o se sospecha una miocardiopatía por taquicardia.' },
  { s: 'Inestabilidad hemodinámica atribuida a la FA', p: 'Cardioversión urgente', desc: 'Cardioversión eléctrica urgente (I C), comprobando y empezando la anticoagulación lo antes posible.' },
  { s: 'FA muy rápida en un portador de vía accesoria', p: 'FA preexcitada', desc: 'Todos los frenadores del nodo, incluida la amiodarona, están contraindicados. Inestable: cardioversión eléctrica; estable: ibutilida, flecainida o procainamida.' },
  { s: 'Insuficiencia cardiaca con FEVI reducida de nueva aparición', p: 'Miocardiopatía por la arritmia', desc: 'Hay que sospecharla y buscar un control del ritmo precoz; la ablación está recomendada si la probabilidad es alta.' },
  { s: 'Ictus o AIT', p: 'Complicación embólica', desc: 'Uno de cada cinco ictus se asocia a FA. Si el paciente ya estaba anticoagulado, revisar dosis, adherencia y otros mecanismos antes de cambiar de fármaco.' },
  { s: 'Sangrado en el anticoagulado', p: 'Hemorragia', desc: 'Interrumpir e investigar (I C). Con riesgo vital o en un lugar crítico, antídoto específico o complejo protrombínico según el fármaco.' }
];

export const escalaRefs = {
  'Clasificación temporal de la FA': [1],
  'Estadios de la FA de la ACC/AHA 2023': [2],
  'Escala de síntomas mEHRA': [1],
  'CHA₂DS₂-VA (calculadora disponible)': [1],
  'Umbrales para anticoagular: ESC 2024 frente a ACC/AHA 2023': [1, 2],
  'Dosis de los anticoagulantes directos (calculadora disponible)': [1],
  'Anticoagulación alrededor de la cardioversión (calculadora disponible)': [1, 2],
  'Terapia antitrombótica con síndrome coronario o angioplastia (calculadora disponible)': [1],
  'Episodios detectados por dispositivo': [1, 2]
};

export const escalaCalc = {
  'CHA₂DS₂-VA (calculadora disponible)': 'cha2ds2va',
  'Dosis de los anticoagulantes directos (calculadora disponible)': 'dosisAcod',
  'Anticoagulación alrededor de la cardioversión (calculadora disponible)': 'cardioversionFa',
  'Terapia antitrombótica con síndrome coronario o angioplastia (calculadora disponible)': 'terapiaCombinadaFa'
};

export const compGroups = [
  { title: 'La FA y sus formas', items: ['Fibrilación auricular: diagnóstico y evaluación inicial', 'Flutter auricular', 'FA desencadenada por una causa aguda y FA posoperatoria', 'FA subclínica detectada por dispositivo'] },
  { title: 'Tratamiento: evitar el ictus y reducir los síntomas', items: ['Prevención del ictus: anticoagulación oral', 'Control de la frecuencia', 'Cardioversión y anticoagulación alrededor del procedimiento', 'Control del ritmo a largo plazo: antiarrítmicos y ablación'] },
  { title: 'Situaciones especiales', items: ['FA con síndrome coronario o angioplastia: terapia antitrombótica combinada', 'FA en el embarazo'] },
  { title: 'Complicaciones', items: ['Ictus isquémico y embolia arterial en la FA', 'Hemorragia en el paciente anticoagulado', 'Miocardiopatía inducida por la arritmia', 'FA preexcitada (Wolff-Parkinson-White)'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las DIEZ primeras son la FA y sus formas, los cuatro tratamientos que ordena AF-CARE y dos situaciones especiales, con los campos completos. Las CUATRO últimas son complicaciones: su definición dice de qué ficha dependen y su fisiopatología solo explica lo propio. El ictus agudo se trata en el tema de Enfermedad cerebrovascular, la FA de cada miocardiopatía en Miocardiopatías y el síndrome coronario en Cardiopatía isquémica.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Procedimientos y dispositivos',
  criterios_trasplante: 'Soporte avanzado',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención primaria y cribado'
};

export const diagnosticoIntro = 'La FA se diagnostica con un electrocardiograma, no con un pulso ni con un reloj: de 12 derivaciones, o un registro de una o varias derivaciones de al menos 30 segundos, revisado por un médico. Confirmada, la evaluación inicial busca lo que la agrava y lo que decide el tratamiento: analítica con función renal y TSH, ecocardiograma si va a guiar las decisiones, y el riesgo tromboembólico con el CHA₂DS₂-VA.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y umbrales' },
  { id: 'complicaciones', label: 'Formas, tratamiento y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'FIBRILACIÓN AURICULAR', color: '#6a3f7a', target: 'definicion' },
  branches: [
    { title: 'Confirmar', sub: 'Electrocardiograma', color: '#3d5a73', target: 'diagnostico' },
    { title: 'C: comorbilidades', sub: 'Presión, peso, alcohol', color: '#3f6b52', target: 'complicaciones' },
    { title: 'A: evitar el ictus', sub: 'CHA₂DS₂-VA', color: '#8c3a34', target: 'clasificacion', leaves: [
      { title: '0 puntos', sub: 'Reevaluar', color: '#3d5a73', target: 'clasificacion' },
      { title: '1 punto', sub: 'Considerar', color: '#8a6a1f', target: 'clasificacion' },
      { title: '2 o más', sub: 'Anticoagular', color: '#8c3a34', target: 'clasificacion' }
    ] },
    { title: 'R: síntomas', sub: 'Frecuencia y ritmo', color: '#2e6b6b', target: 'complicaciones', leaves: [
      { title: 'Frecuencia', sub: 'Menos de 110', color: '#2e6b6b', target: 'complicaciones' },
      { title: 'Cardioversión', sub: '24 h o 3 semanas', color: '#9c3a52', target: 'clasificacion' },
      { title: 'Ablación', sub: 'Primera línea paroxística', color: '#4a3d73', target: 'complicaciones' }
    ] },
    { title: 'E: reevaluar', sub: '6 meses y cada año', color: '#6b4a2e', target: 'seguimiento' },
    { title: 'Complicaciones', sub: 'Ictus, sangrado, miocardiopatía', color: '#5c2e2e', target: 'complicaciones' }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1, 2], imagen: [1, 2] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1];
export const figurasDefinicion = ['af-care'];
export const figurasClasificacion = [];

export const figuras = {
  'af-care': {
    titulo: 'AF-CARE: los cuatro pilares del manejo de la FA',
    fuente: 'Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J 2024;45(36):3314-3414, Figura 3 y Tablas de recomendaciones 5, 6, 7 y 14.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Pilar</th><th>Qué busca</th><th>Lo que más pesa</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">C</td><td>Comorbilidades y factores de riesgo</td><td>Bajar la presión (I B), perder el 10% del peso (I B), ejercicio adaptado (I B), alcohol en 3 bebidas o menos a la semana (I B), iSGLT2 en la insuficiencia cardiaca (I A).</td></tr>
            <tr><td class="figure-org">A</td><td>Evitar el ictus y la tromboembolia</td><td>CHA₂DS₂-VA de 2 o más: <span class="figure-tag fail">anticoagular, I</span>; de 1: <span class="figure-tag dys">considerar, IIa</span>. Anticoagulante directo antes que antivitamina K (I A). Sin escalas de sangrado para negarlo (III B).</td></tr>
            <tr><td class="figure-org">R</td><td>Reducir los síntomas</td><td>Frecuencia en reposo de <span class="figure-tag">menos de 110</span> (IIa B). Control del ritmo planteado en todo candidato, con la seguridad primero: más de 24 h sin anticoagular no se cardiovierte (III C).</td></tr>
            <tr><td class="figure-org">E</td><td>Evaluar y reevaluar</td><td>Revisión a los <span class="figure-tag">6 meses</span> y después al menos cada año: riesgo de ictus y de sangrado, dosis, comorbilidades y síntomas.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">El orden no es casual. <strong>La C va primero</strong> porque todos los demás tratamientos funcionan mejor cuando se han atendido las comorbilidades. <strong>La A no depende de la R</strong>: se anticoagula según el riesgo, y se sigue anticoagulando aunque se recupere el ritmo sinusal. Y <strong>la E cierra el círculo</strong>, porque el riesgo de cada paciente cambia con los años.</div>`
  },
  'terapia-combinada': {
    titulo: 'FA con síndrome coronario o angioplastia: cuánto dura cada antitrombótico',
    fuente: 'Van Gelder IC, et al. Eur Heart J 2024;45(36):3314-3414, Figura 14 y Tabla de recomendaciones 24.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Escenario</th><th>Al principio</th><th>Después</th><th>A partir de</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Síndrome agudo con angioplastia</td><td><span class="figure-tag fail">triple, hasta 1 semana</span> I</td><td>Anticoagulante y clopidogrel, I</td><td>12 meses: anticoagulante solo</td></tr>
            <tr><td class="figure-org">Síndrome agudo, alto riesgo isquémico</td><td><span class="figure-tag dys">triple, hasta 1 mes</span> IIa</td><td>Anticoagulante y clopidogrel, I</td><td>12 meses: anticoagulante solo</td></tr>
            <tr><td class="figure-org">Síndrome agudo sin revascularizar</td><td colspan="2">Anticoagulante y un inhibidor del P2Y12</td><td>6 a 12 meses: anticoagulante solo</td></tr>
            <tr><td class="figure-org">Angioplastia en el síndrome crónico</td><td><span class="figure-tag fail">triple, hasta 1 semana</span> I</td><td>Anticoagulante y clopidogrel, I</td><td>6 meses: anticoagulante solo</td></tr>
            <tr><td class="figure-org">Síndrome crónico estable</td><td colspan="2">Anticoagulante solo</td><td>Sin antiagregantes más allá de 12 meses, III B</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Tres reglas que valen para todas las filas: <strong>anticoagulante directo</strong> antes que antivitamina K (I A) y a su dosis correcta; <strong>clopidogrel</strong> como inhibidor del P2Y12; y con antivitamina K, INR de 2,0 a 2,5. La triple terapia se alarga solo si el riesgo trombótico supera al hemorrágico: hasta 1 mes, y con diabetes y stent puede llegar a 3.</div>`
  }
};
