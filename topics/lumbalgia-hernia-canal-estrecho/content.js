// topics/lumbalgia-hernia-canal-estrecho/content.js - Lumbalgia, hernia de disco y canal estrecho lumbar
// (módulo 116, Reumatología, "Reumatismos de partes blandas y síndromes regionales"); cubre los tres
// ítems del temario: "Lumbalgia", "Hernia de disco" y "Síndrome de canal estrecho lumbar".
//
// Fuentes, leídas antes de escribir:
//   [1] Qaseem 2017, guía del ACP sobre el tratamiento no invasivo, en el repo, leída entera. Es solo de
//       TRATAMIENTO: "it excludes evidence on diagnosis", y no trata los fármacos tópicos ni las
//       infiltraciones epidurales. Además, el ACP la da por retirada a los 5 años: "All ACP clinical
//       practice guidelines are considered automatically withdrawn or invalid 5 years after
//       publication or once an update has been issued". Se dice en pantalla.
//   [2] Katz, Zimmerman, Mass y Makhni 2022, revisión del JAMA sobre el canal estrecho, en el repo, leída
//       entera: clínica, rendimiento de la exploración, imagen, cola de caballo, tratamiento, cirugía.
//   [3] Downie 2013, BMJ, revisión de las señales de alarma de fractura y cáncer, leída entera en
//       PubMed Central (PMC3898572).
//   [4] Kögl 2024, Dtsch Arztebl Int, hernia de disco y momento de la cirugía, leída entera en PubMed
//       Central (PMC11465477).
//   [5] Liu 2023, BMJ, metaanálisis de cirugía frente a tratamiento conservador en la ciática, leído
//       entero en PubMed Central (PMC10498296).
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "Systemic steroids were not shown to provide benefit and should not be prescribed for
//     patients with acute or subacute low back pain, even with radicular symptoms."
//   - [1] "consider pharmacologic treatment with nonsteroidal anti-inflammatory drugs as first-line
//     therapy, or tramadol or duloxetine as second-line therapy".
//   - [2] "Patients with these findings should undergo urgent imaging with MRI or CT and surgical
//     referral" (cola de caballo).
//   - [3] "Only a history of malignancy increased the likelihood of spinal malignancy".
//   - [4] "Emergency surgery (within 24-48 hr) is indicated for patients with bladder or rectal
//     dysfunction"; "Surgery within 3 days is indicated for patients with moderate or severe paresis
//     (MRC <= 3/5)".
//   - [5] discectomía frente a tratamiento conservador: "No benefits on pain or disability were noted
//     at or after 12 months".
// Lo que NO se escribe por falta de fuente: la sensibilidad de la elevación de la pierna recta
// (Lasègue), los reflejos por raíz, las espondiloartritis como causa de lumbalgia (tienen su módulo), la
// infección vertebral y la compresión medular metastásica (esta última tiene su propio tema en
// Oncología); dosis de los fármacos.

export const meta = {
  id: 'lumbalgia-hernia-canal-estrecho',
  titulo: 'Lumbalgia, hernia de disco y canal estrecho',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#4f5d73'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>lumbalgia</strong> es una de las causas más frecuentes de consulta, y se clasifica por su duración: <strong>aguda</strong> (menos de 4 semanas), <strong>subaguda</strong> (4 a 12 semanas) y <strong>crónica</strong> (más de 12). Se separa además la <strong>lumbalgia radicular</strong>, con dolor, parestesias o debilidad de la pierna por compresión de una raíz nerviosa. La mayoría de los episodios agudos se resuelven solos, y el trabajo del médico es doble: buscar las pocas causas graves (fractura, cáncer, cola de caballo) y, si no las hay, tranquilizar, mantener al paciente activo y evitar estudios y tratamientos caros o dañinos.</p>
<p style="margin:0;">Dos causas estructurales tienen tratamiento propio. La <strong>hernia de disco</strong> produce 85 a 90% de las ciáticas; casi siempre mejora en semanas, y la cirugía se reserva para el dolor que persiste, la paresia importante y la <strong>cola de caballo</strong>, que es una urgencia quirúrgica. El <strong>canal estrecho lumbar</strong> es la causa típica del adulto mayor: dolor de nalgas y piernas al estar de pie o caminar que cede al sentarse o inclinarse hacia delante (claudicación neurógena). Aviso sobre la fuente: la guía del ACP 2017, base del tratamiento de la lumbalgia, solo trata el tratamiento no invasivo y el propio ACP considera retiradas sus guías a los 5 años de publicadas.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 (duraciones y lumbalgia radicular).
export const definicionCite = [1];
export const bibliografia = [
  'Qaseem A, Wilt TJ, McLean RM, Forciea MA; Clinical Guidelines Committee of the American College of Physicians. Noninvasive Treatments for Acute, Subacute, and Chronic Low Back Pain: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med. 2017;166(7):514-30. doi:10.7326/M16-2367',
  'Katz JN, Zimmerman ZE, Mass H, Makhni MC. Diagnosis and Management of Lumbar Spinal Stenosis: A Review. JAMA. 2022;327(17):1688-99. doi:10.1001/jama.2022.5921',
  'Downie A, Williams CM, Henschke N, Hancock MJ, Ostelo RW, de Vet HC, et al. Red flags to screen for malignancy and fracture in patients with low back pain: systematic review. BMJ. 2013;347:f7095. doi:10.1136/bmj.f7095',
  'Kögl N, Petr O, Löscher W, Liljenqvist U, Thomé C. Lumbar Disc Herniation: The Significance of Symptom Duration for the Indication for Surgery. Dtsch Arztebl Int. 2024;121(13):440-8. doi:10.3238/arztebl.m2024.0074',
  'Liu C, Ferreira GE, Abdel Shaheed C, Chen Q, Harris IA, Bailey CS, et al. Surgical versus non-surgical treatment for sciatica: systematic review and meta-analysis of randomised controlled trials. BMJ. 2023;381:e070730. doi:10.1136/bmj-2022-070730'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lumbalgia y ciática',
      tituloB: 'Canal estrecho lumbar',
      compensada: 'Dolor lumbar con o sin irradiación a la pierna. La ciática por hernia de disco irradia desde la región lumbar por el trayecto del nervio ciático y puede traer un déficit sensitivo o motor del dermatoma o miotoma de la raíz; las raíces lumbares altas duelen en la cara anterior del muslo. Lo primero es buscar las señales de alarma: cola de caballo, paresia progresiva, fractura o cáncer.',
      descompensada: 'Dolor de la región lumbar baja, las nalgas y los muslos, a veces hasta las piernas y los pies, uni o bilateral, que empeora al estar de pie y al caminar (extensión lumbar) y cede al sentarse o inclinarse hacia delante. Puede haber entumecimiento de pies y piernas y, más adelante, mal equilibrio y marcha con base amplia. Muchos caminan mejor apoyados en el carrito del supermercado.'
    },
    laboratorio: [
      { prueba: 'Ningún estudio de rutina', utilidad: 'Las causas graves son raras en atención primaria (fractura vertebral en 1 a 4%, cáncer en menos de 1%), y su baja frecuencia no justifica pedir estudios a todos. Hasta 80% de los pacientes tienen al menos una señal de alarma, casi siempre poco informativa.' },
      { prueba: 'Estudios dirigidos por la probabilidad', utilidad: 'Se decide qué y cuándo estudiar según la probabilidad que dan las señales presentes, no por la mera presencia de una. Para el cáncer, solo el antecedente de cáncer eleva la probabilidad de forma útil (a 7% en atención primaria y 33% en urgencias).' }
    ],
    no_invasivos: [
      { metodo: 'Exploración en el canal estrecho', interpretacion: 'La marcha con base amplia y el Romberg anormal son específicos (más de 90%) pero poco sensibles (40%). El dolor del muslo con la extensión lumbar: 51% y 69%. Los déficits sensitivos de L3 a S1, la debilidad de la flexión o extensión del tobillo o del dedo gordo y la pérdida del reflejo aquíleo: alrededor de 50% y 80%.', cutoff: 'No dolor al estar sentado: sensibilidad 52 a 70%, especificidad 55 a 83%' },
      { metodo: 'Fuerza muscular (escala MRC)', interpretacion: 'En la hernia de disco con paresia, la fuerza se gradúa de 0 a 5: 4/5 leve, 3/5 moderada, 2/5 o menos grave. La gravedad y la duración de la paresia deciden el momento de la cirugía.', cutoff: 'MRC de 3/5 o menos: cirugía en 3 días' },
      { metodo: 'Esfínteres y sensibilidad perineal', interpretacion: 'Retención urinaria, incontinencia fecal y entumecimiento genital, rectal y perineal (en silla de montar) sugieren un síndrome de cola de caballo.', cutoff: 'Cualquiera de ellos: resonancia urgente y valoración quirúrgica' }
    ],
    imagen: [
      { modalidad: 'Radiografía simple', hallazgos: 'En el canal estrecho, para ver una espondilolistesis o una escoliosis degenerativa que pueden cambiar el tratamiento; las placas en flexión y extensión muestran la inestabilidad. No sirve para ver la raíz ni el disco.' },
      { modalidad: 'Resonancia magnética', hallazgos: 'La modalidad de elección por cómo delimita el disco, la raíz y los ligamentos. Urgente si hay cola de caballo. En el canal estrecho se pide cuando se plantean infiltraciones o cirugía; cerca de 20% de los mayores de 60 años tienen estenosis en la imagen y más de 80% de ellos no tienen síntomas, así que el hallazgo debe concordar con la clínica.' },
      { modalidad: 'Tomografía computarizada', hallazgos: 'La alternativa cuando la resonancia está contraindicada, incluida la sospecha de cola de caballo.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Hay que actuar ya?</strong>: las señales de alarma de cola de caballo, paresia, fractura y cáncer. <strong>¿Qué tratamiento le toca?</strong>: la duración de la lumbalgia y las recomendaciones del ACP 2017. <strong>¿Cuándo operar una hernia con paresia?</strong>: la escala MRC. <strong>¿Es canal estrecho?</strong>: el rendimiento de la historia y la exploración. Y para leer los ensayos, la magnitud del efecto que usa el ACP.',
    escalas: [
      { nombre: 'Lumbalgia por duración y tratamiento del ACP 2017 (calculadora disponible)', componentes: 'Duración: aguda (menos de 4 semanas), subaguda (4 a 12) o crónica (más de 12); con o sin síntomas radiculares.', formula: 'Aguda o subaguda: tratamiento no farmacológico (calor superficial, masaje, acupuntura o manipulación); si se quiere un fármaco, AINE o relajante muscular (recomendación fuerte). Crónica: primero no farmacológico (ejercicio, rehabilitación multidisciplinaria, acupuntura, reducción del estrés basada en atención plena, tai chi, yoga y otros; fuerte). Si no basta: AINE en primera línea, tramadol o duloxetina en segunda, y opioides solo al final (débil).', interpretacion: 'Los efectos de todos los tratamientos son pequeños o moderados y apenas difieren entre sí: se elige según las preferencias del paciente, el daño y el costo. La guía se publicó en 2017 y el ACP considera retiradas sus guías a los 5 años.' },
      { nombre: 'Señales de alarma y urgencia en la lumbalgia (calculadora disponible)', componentes: 'Cola de caballo; paresia por hernia de disco graduada con la escala MRC; señales de fractura vertebral y de cáncer con su rendimiento en Downie 2013.', formula: 'Cola de caballo: resonancia urgente y cirugía en 24 a 48 horas. Fractura: edad avanzada (probabilidad tras la prueba de 9%), corticoide prolongado (33%), trauma grave (11%), contusión o abrasión (62%); tres o más de mujer, más de 70 años, trauma grave y corticoide prolongado: 90%. Cáncer: el antecedente de cáncer (7% en atención primaria, 33% en urgencias); la edad, la pérdida de peso inexplicada y la falta de mejoría al mes, menos de 3%.', interpretacion: 'La mayoría de las señales de alarma de las guías apenas cambian la probabilidad. Estudiar a todo el que tiene una sola llevaría a estudiar a casi todos.' },
      { nombre: 'Fuerza muscular MRC y momento de la cirugía en la hernia de disco', componentes: 'Escala del Medical Research Council, de 0 (sin contracción) a 5 (fuerza normal), aplicada al miotoma de la raíz comprimida.', formula: 'MRC de 3/5 o menos (paresia moderada o grave): cirugía en 3 días si es posible. MRC 4/5 (leve) con limitación funcional, como la paresia del cuádriceps: cirugía temprana. Debilidad aislada del extensor largo del dedo gordo: no es por sí sola indicación quirúrgica.', interpretacion: 'Con paresia moderada operada en 3 días se recupera la fuerza completa en 97% frente a 23% si se opera después; en la leve operada en 8 días, 98% frente a 75%. La paresia grave es el principal factor de recuperación incompleta, y los déficits de L5 y S1 quedan más a menudo.' },
      { nombre: 'Rendimiento de la historia y la exploración en el canal estrecho', componentes: 'Revisión de Katz 2022.', formula: 'No dolor al estar sentado: sensibilidad 52 a 70%, especificidad 55 a 83%. Mal equilibrio referido: 70% y 53%. Marcha con base amplia y Romberg anormal: 40% y más de 90%. Dolor del muslo con la extensión lumbar: 51% y 69%. Déficit sensitivo o motor de L3 a S1 o pérdida del reflejo aquíleo: alrededor de 50% y 80%.', interpretacion: 'Ningún dato de la historia o la exploración es a la vez muy sensible y muy específico. El diagnóstico se hace con una historia y una exploración cuidadosas, y la imagen confirma la anatomía cuando se plantean infiltraciones o cirugía.' },
      { nombre: 'Magnitud del efecto en los ensayos de lumbalgia', componentes: 'Definiciones que usa el ACP 2017 para el dolor (escala visual de 0 a 100 o numérica de 0 a 10) y la función (índice de Oswestry o cuestionario de Roland-Morris).', formula: 'Dolor: efecto pequeño, 5 a 10 puntos sobre 100 (0,5 a 1 sobre 10); moderado, más de 10 y hasta 20 (más de 1 y hasta 2 sobre 10). Función: pequeño, 5 a 10 puntos en el Oswestry o 1 a 2 en el Roland-Morris; moderado, más de 10 y hasta 20, o más de 2 y hasta 5.', interpretacion: 'Ningún tratamiento de la lumbalgia alcanzó un efecto grande. Los opioides potentes en la lumbalgia crónica mejoraron el dolor alrededor de 1 punto sobre 10.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lumbalgia aguda y subaguda',
      color: '#4f5d73',
      definicion: 'Dolor lumbar de menos de 4 semanas (aguda) o de 4 a 12 semanas (subaguda). Se clasifica también por la causa posible y por la presencia de síntomas radiculares: dolor, parestesias o debilidad de la pierna por compresión de una raíz.',
      epidemiologia: 'Una de las causas más frecuentes de consulta. Cerca de una cuarta parte de los adultos de Estados Unidos refirió al menos un día de lumbalgia en los 3 meses previos, con un costo atribuible estimado en 100 000 millones de dólares en 2006, dos tercios por pérdida de salario y productividad.',
      clinica: 'La mayoría de los episodios agudos se resuelven solos, y muchos pacientes no consultan. En los que consultan, el dolor, la discapacidad y la vuelta al trabajo mejoran rápido en el primer mes.',
      criterios_dx: 'Lo primero es buscar las pocas causas graves: en atención primaria, la fractura vertebral explica 1 a 4% de las lumbalgias y el cáncer menos de 1%. Sin señales de alarma que eleven de verdad la probabilidad, no hace falta ningún estudio de entrada: su baja frecuencia no justifica estudiar a todos.',
      tx_medico: 'Informar del pronóstico favorable, con o sin ciática, y aconsejar mantenerse activo según tolere. Tratamiento no farmacológico (recomendación fuerte): calor superficial (evidencia moderada, efecto moderado en dolor y función), masaje, acupuntura o manipulación vertebral (evidencia baja). Las fajas lumbares no añaden nada a un programa educativo.',
      tx_farmacologico: 'Si se desea un fármaco: AINE o relajante muscular (evidencia moderada, recomendación fuerte), elegidos según las preferencias y el riesgo de cada paciente. Los AINE mejoran poco el dolor y la función; antes de indicarlos, valorar el riesgo renal, vascular y digestivo, y usar la dosis eficaz más baja el menor tiempo. Los relajantes mejoran el dolor a corto plazo y dan sedación. El paracetamol no fue mejor que el placebo, y los corticoides sistémicos no se recomiendan, aun con síntomas radiculares.',
      pronostico: 'Hasta un tercio de los pacientes sigue con dolor al menos moderado 1 año después de un episodio agudo, y 1 de cada 5 con limitación importante de la actividad.',
      algoritmo: [
        'Buscar señales de alarma',
        'Tranquilizar: buen pronóstico; mantenerse activo',
        'Calor superficial, masaje, acupuntura o manipulación',
        'Si hace falta fármaco: AINE o relajante muscular',
        'Sin paracetamol ni corticoide sistémico'
      ]
    },
    {
      nombre: 'Lumbalgia crónica',
      color: '#5a6b7a',
      definicion: 'Dolor lumbar de más de 12 semanas. En ella el tratamiento no farmacológico va primero porque tiene menos daño que los fármacos.',
      tx_medico: 'De inicio, tratamiento no farmacológico (recomendación fuerte): ejercicio, rehabilitación multidisciplinaria, acupuntura y reducción del estrés basada en atención plena (evidencia moderada); tai chi, yoga, ejercicio de control motor, relajación progresiva, biorretroalimentación electromiográfica, láser de baja intensidad, terapia operante, terapia cognitivo conductual o manipulación vertebral (evidencia baja). Del ejercicio rinden más los programas individualizados, el ejercicio supervisado en casa y el grupal, y los que incluyen estiramiento y fortalecimiento. El ultrasonido, la estimulación eléctrica transcutánea y el vendaje neuromuscular no mostraron efecto.',
      tx_farmacologico: 'Si la respuesta al tratamiento no farmacológico es insuficiente (recomendación débil, evidencia moderada): AINE en primera línea (efecto pequeño a moderado en el dolor); tramadol (efecto moderado a corto plazo, con riesgo de abuso como los demás opioides) o duloxetina (efecto pequeño) en segunda línea. Los opioides solo si fracasó todo lo anterior, si el beneficio supera el riesgo y tras hablar de sus riesgos y beneficios reales: los potentes mejoraron el dolor alrededor de 1 punto sobre 10. No usar antidepresivos tricíclicos ni inhibidores selectivos de la recaptura de serotonina, que no fueron eficaces.',
      pronostico: 'Las mejorías de cualquier tratamiento son pequeñas y los ensayos cara a cara apenas muestran diferencias, así que se elige por las preferencias del paciente, minimizando daño y costo.',
      algoritmo: [
        'Primero no farmacológico: ejercicio y afines',
        'Respuesta insuficiente: AINE',
        'Segunda línea: tramadol o duloxetina',
        'Opioides solo al final y tras hablarlo',
        'Sin tricíclicos ni ISRS'
      ]
    },
    {
      nombre: 'Señales de alarma: fractura vertebral y cáncer',
      color: '#8c3a34',
      definicion: 'Datos de la historia y la exploración que buscan las causas graves de lumbalgia. Las guías no se ponen de acuerdo: ocho guías avalaban 26 señales para la fractura y 27 para el cáncer, y ninguna usaba el mismo conjunto.',
      epidemiologia: 'En atención primaria, la prevalencia mediana es de 3,6% para la fractura vertebral y de 0,2% para el cáncer vertebral; en la atención secundaria y terciaria, mayor.',
      factores_riesgo: [
        'Fractura: corticoide prolongado (probabilidad tras la prueba de 33%)',
        'Fractura: contusión o abrasión (62%)',
        'Fractura: trauma grave (11%) y edad avanzada (9%)',
        'Cáncer: antecedente de cáncer (7% en atención primaria, 33% en urgencias)'
      ],
      criterios_dx: 'Muchas señales de alarma apenas cambian la probabilidad o no se han estudiado. Fractura: la combinación de tres o más de mujer, más de 70 años, trauma grave y corticoide prolongado llevó la probabilidad a 90%. Cáncer: solo el antecedente de cáncer la eleva por encima de 7%; la edad avanzada, la pérdida de peso inexplicada y la falta de mejoría al mes dejan la probabilidad por debajo de 3%.',
      complementarios: 'Hasta 80% de los pacientes de atención primaria tienen al menos una señal de alarma, así que estudiar con imagen a todo el que tiene una sola llevaría a estudiar a casi todos. Se decide si estudiar y cuándo según la probabilidad que dan las señales presentes.',
      algoritmo: [
        'Revisar las señales de alarma informativas',
        'Fractura: corticoide, contusión, trauma, edad',
        'Cáncer: el antecedente de cáncer',
        'Estudiar según la probabilidad, no por una sola señal'
      ]
    },
    {
      nombre: 'Fármacos que no se recomiendan en la lumbalgia',
      color: '#5a5e6b',
      definicion: 'Los fármacos que el ACP 2017 encontró ineficaces o con un daño que no compensa, varios de ellos muy recetados.',
      tx_farmacologico: 'Corticoides sistémicos: sin beneficio en la lumbalgia aguda o subaguda, ni siquiera con síntomas radiculares; no prescribirlos. Paracetamol: no fue mejor que el placebo en la aguda, y la evidencia es insuficiente en la crónica; en la revisión de Katz, 4 g al día no superaron al placebo a las 12 semanas. Antidepresivos tricíclicos e inhibidores selectivos de la recaptura de serotonina: no mejoraron el dolor de la lumbalgia crónica. Opioides a largo plazo: evitarlos por la adicción y la sobredosis accidental. Benzodiacepinas: más somnolencia, fatiga y mareo; en la radicular, el diazepam alivió menos que el placebo a la semana.',
      tx_medico: 'Tampoco mostraron efecto en la lumbalgia crónica el ultrasonido, la estimulación eléctrica transcutánea ni el vendaje neuromuscular, y las fajas lumbares no se distinguen de otros tratamientos activos.',
      algoritmo: [
        'Corticoide sistémico: no, aun radicular',
        'Paracetamol: sin beneficio frente a placebo',
        'Tricíclicos e ISRS: no',
        'Opioides a largo plazo: evitar'
      ]
    },
    {
      nombre: 'Hernia de disco lumbar con ciática',
      color: '#3d6470',
      definicion: 'Dolor radicular de la pierna por compresión o inflamación de una raíz lumbar por un disco herniado, que causa 85 a 90% de las ciáticas.',
      epidemiologia: 'La ciática tiene una incidencia anual de 1 a 5% y una prevalencia de por vida de hasta 43%. La cirugía del disco es una de las operaciones de columna más frecuentes, en aumento en el mundo en los últimos 20 años.',
      clinica: 'El dolor es el síntoma principal: irradia desde la región lumbar por el trayecto del nervio ciático y puede acompañarse de un déficit sensitivo o motor del dermatoma o miotoma correspondiente. Las raíces lumbares altas dan dolor en la cara anterior del muslo, por el nervio femoral. Entre 30 y 50% de los pacientes tienen paresia al consultar.',
      criterios_dx: 'Diagnóstico clínico: dolor radicular con o sin déficit sensitivo o motor de la raíz. La resonancia confirma la hernia, y antes de plantear cirugía los hallazgos de la imagen deben concordar con los síntomas. Descartar la cola de caballo preguntando por la vejiga, el recto y la sensibilidad perineal.',
      tx_medico: 'Tratamiento conservador de 6 a 12 semanas si no hay déficit neurológico importante: reposo breve en la fase aguda y después ejercicio en la subaguda, con analgesia mantenida. El ejercicio mejora poco el dolor y la función. En la fase aguda no se aconsejan la escuela de espalda, la manipulación, la tracción, la electroterapia, el ultrasonido ni el masaje; el corsé se decide caso por caso.',
      tx_farmacologico: 'Analgésicos según la escalera de la OMS, de forma sostenida. Para la lumbalgia radicular la evidencia es insuficiente: los AINE dieron resultados inconsistentes y no se pudo establecer el efecto de los antiepilépticos (gabapentina, pregabalina). Los corticoides sistémicos no mejoraron el dolor y no se recomiendan, aun con síntomas radiculares; el diazepam alivió menos que el placebo a la semana.',
      pronostico: 'Suele ser autolimitada: la mayoría mejora mucho en 10 días y 75% en un mes; los síntomas se resuelven en 60 a 80% en 6 a 12 semanas y en 80 a 90% a largo plazo. Aun así, cerca de 30% de los no operados tienen dolor intermitente al año.',
      algoritmo: [
        'Dolor radicular: descartar cola de caballo y paresia',
        'Conservador 6 a 12 semanas',
        'Analgesia; ejercicio en la fase subaguda',
        'Sin corticoide sistémico',
        'Persiste: resonancia y valorar cirugía'
      ]
    },
    {
      nombre: 'Hernia de disco con paresia',
      color: '#6b5a3e',
      definicion: 'Hernia de disco con debilidad del miotoma de la raíz comprimida, graduada con la escala del Medical Research Council (MRC): 4/5 leve, 3/5 moderada y 2/5 o menos grave.',
      clinica: 'En la raíz L5, debilidad de la dorsiflexión del pie y del dedo gordo y de la eversión del pie, con hipoestesia del dermatoma L5 y, a veces, un signo de Trendelenburg leve. En una serie de 390 operados, la paresia era leve en 30%, moderada en 49% y grave en 21%.',
      criterios_dx: 'Se gradúa la fuerza de 0 a 5 con la escala MRC en el miotoma afectado y se confirma la hernia que comprime la raíz en la resonancia. La gravedad de la paresia y el tiempo desde su inicio son lo que decide el momento de la cirugía.',
      tx_intervencionista: 'MRC de 3/5 o menos: cirugía en 3 días si es posible. MRC 4/5 con limitación funcional (por ejemplo, del cuádriceps): cirugía temprana. La debilidad aislada del extensor largo del dedo gordo no es por sí sola indicación quirúrgica. El entrenamiento compensador del cuádriceps ayuda.',
      pronostico: 'La recuperación de la fuerza va de 30 a 75% según el momento, el tratamiento y el grado. Con paresia moderada operada en 3 días, recuperación completa en 97% frente a 23% después; con la leve operada en 8 días, 98% frente a 75%. La paresia grave es el principal factor de recuperación incompleta, y los déficits de L5 y S1 quedan más a menudo. La fuerza mejora sobre todo en 2 a 4 meses, y la que hay a los 3 meses predice la final.',
      algoritmo: [
        'Graduar la fuerza con la escala MRC',
        'MRC de 3/5 o menos: cirugía en 3 días',
        'MRC 4/5 con limitación: cirugía temprana',
        'Vigilar la fuerza a los 3 meses'
      ]
    },
    {
      nombre: 'Síndrome de cola de caballo',
      color: '#8c3a34',
      definicion: 'Compresión de las raíces sacras y lumbares bajas dentro del canal raquídeo, por debajo del final de la médula (hacia L1). Aparece en cerca de 2% de las hernias de disco lumbar, y también puede complicar el canal estrecho.',
      clinica: 'Debilidad de las piernas de progresión rápida, retención urinaria, incontinencia fecal y entumecimiento de la región genital, rectal y perineal (anestesia en silla de montar).',
      criterios_dx: 'Se sospecha por la clínica (disfunción de la vejiga o del recto, anestesia en silla de montar, debilidad rápidamente progresiva) y se confirma con resonancia urgente, o con TC si la resonancia está contraindicada.',
      complementarios: 'Resonancia magnética urgente; TC si está contraindicada.',
      tx_intervencionista: 'Urgencia quirúrgica absoluta: valoración quirúrgica urgente y descompresión inmediata, en 24 a 48 horas.',
      pronostico: 'Quedan con frecuencia secuelas: disfunción vesical en 43%, rectal en 31% y sexual en 40%. La descompresión en menos de 48 horas resolvió por completo el cuadro en 76%.',
      algoritmo: [
        'Retención urinaria, incontinencia fecal o silla de montar',
        'Resonancia urgente (TC si no se puede)',
        'Cirugía en 24 a 48 horas'
      ]
    },
    {
      nombre: 'Cirugía de la hernia de disco: cuándo y qué esperar',
      color: '#3f6b52',
      definicion: 'La discectomía (abierta, microscópica o endoscópica) es la cirugía más usada para la ciática por hernia de disco; en Estados Unidos se hacen unas 180 000 al año.',
      factores_riesgo: [
        'Edad de más de 40 años',
        'Más de 2 meses sin poder trabajar',
        'Dolor crónico, hernia recurrente o déficit neurológico',
        'Factores psicológicos, sociales y compensaciones económicas'
      ],
      tx_intervencionista: 'Considerar la cirugía si el dolor radicular persiste a las 6 a 12 semanas pese al tratamiento conservador; antes si hay un déficit neurológico que limita la función o un dolor intratable. Las urgencias son la cola de caballo (24 a 48 horas) y la paresia de MRC 3/5 o menos (3 días). Al paciente que valora sobre todo un alivio rápido se le puede ofrecer pronto, explicándole que el tratamiento conservador logra resultados parecidos aunque más lento.',
      pronostico: 'Frente al tratamiento conservador, la discectomía reduce el dolor de pierna de forma moderada a las 6 semanas y a los 3 meses, poco entre los 3 y 12 meses y de forma despreciable al año, sin beneficio en el dolor ni la discapacidad a partir de los 12 meses (evidencia de certeza baja a muy baja). En un ensayo, operar pronto aceleró la recuperación pero los resultados se igualaron al año. Complicaciones: intraoperatorias en 2,7%, sobre todo la apertura accidental de la duramadre; hernia recurrente en 1 a 27% según el tipo de hernia y el paciente; reintervención en cerca de 6,4% al año.',
      algoritmo: [
        'Urgente: cola de caballo o MRC de 3/5 o menos',
        'Dolor que persiste a las 6 a 12 semanas: valorar',
        'Explicar: alivio más rápido, igual al año',
        'Decisión compartida'
      ]
    },
    {
      nombre: 'Canal estrecho lumbar',
      color: '#4f5d73',
      definicion: 'Estrechamiento del canal raquídeo lumbar o de los agujeros de conjunción, con compresión de las raíces nerviosas y dolor lumbar y de piernas. La forma habitual es la degenerativa adquirida del adulto mayor; son raras la congénita, la de la enfermedad de Paget y la lipomatosis epidural por exceso de corticoides.',
      fisiopatologia: 'Al perder altura el disco, la carga pasa a las facetas, que forman osteofitos; el ligamento amarillo se pliega e hipertrofia, y la protrusión discal y la espondilolistesis se suman. La extensión lumbar reduce el área del canal y de los agujeros y la flexión la aumenta, lo que explica que el dolor empeore de pie y ceda al sentarse.',
      epidemiologia: 'El síndrome clínico afecta a cerca de 11% de los adultos de Estados Unidos y aumenta con la edad; se calculan 103 millones de personas con canal estrecho sintomático en el mundo. Cerca de 20% de los mayores de 60 años tienen estenosis en la imagen, y más de 80% de ellos no tienen síntomas. El nivel más afectado es L4-L5.',
      clinica: 'Dolor uni o bilateral de la región lumbar baja, las nalgas y los muslos, a veces hasta las piernas y los pies, que empeora al estar de pie y al caminar y cede al sentarse o inclinarse hacia delante (claudicación neurógena). Entumecimiento y parestesias de pies y piernas; más tarde, mal equilibrio y marcha con base amplia. La columna no suele doler a la palpación.',
      criterios_dx: 'El diagnóstico suele hacerse con una historia y una exploración cuidadosas y se confirma con resonancia o TC. Ningún dato aislado es a la vez muy sensible y muy específico: la ausencia de dolor sentado rinde 52 a 70% y 55 a 83%, y la marcha con base amplia y el Romberg anormal son específicos (más de 90%) pero poco sensibles (40%). La estenosis que solo se ve en la imagen, sin síntomas, no se trata.',
      complementarios: 'Radiografía simple para ver espondilolistesis o escoliosis, que pueden cambiar el tratamiento. Resonancia (o TC si está contraindicada) cuando se plantean infiltraciones o cirugía, o de urgencia si hay cola de caballo.',
      dx_diferencial: 'Claudicación vascular por enfermedad arterial periférica, osteoartritis de cadera y síndrome doloroso del trocánter mayor, que a menudo coexisten con el canal estrecho.',
      tx_medico: 'Explicar la relación entre la postura y los síntomas, reducir los ratos de pie o caminando, y ejercicios en flexión lumbar, como la bicicleta. La fisioterapia supervisada (con terapia manual, estiramiento y fortalecimiento) es más eficaz que los ejercicios en casa: mejoró a 63% frente a 33% a las 6 semanas.',
      tx_farmacologico: 'Hay poca investigación de fármacos en el canal estrecho. Los AINE son eficaces en la lumbalgia crónica, pero muchos pacientes mayores no los toleran por enfermedad renal o molestias gástricas. El paracetamol fue ineficaz en la lumbalgia. La gabapentina mejoró el dolor 2,1 puntos sobre 10 en un ensayo pequeño, con mareo y somnolencia en cerca de 40%. La duloxetina no se ha estudiado en el canal estrecho, y no hay ensayos de opioides.',
      pronostico: 'Sin cirugía, en 3 años cerca de un tercio mejora, la mitad sigue igual y 10 a 20% empeora. La pérdida brusca de fuerza es rara: salvo la cola de caballo, el tratamiento se guía por el dolor y la limitación y no por el miedo a un deterioro neurológico rápido.',
      algoritmo: [
        'Dolor de pie o caminando que cede al sentarse',
        'Educación, AINE si los tolera, fisioterapia',
        'Radiografía; resonancia si se plantea intervenir',
        'Sin mejoría: valoración por especialista'
      ]
    },
    {
      nombre: 'Claudicación neurógena frente a vascular y otras imitaciones',
      color: '#7a5a3e',
      definicion: 'Las causas de dolor de nalgas, muslos o piernas al caminar que se confunden con el canal estrecho y a menudo coexisten con él: la claudicación vascular, la osteoartritis de cadera y el síndrome doloroso del trocánter mayor.',
      criterios_dx: 'Claudicación neurógena: el dolor del muslo y a veces de la pierna empeora al estar de pie y cede al sentarse. Claudicación vascular: el estar de pie no la empeora; orientan el tabaquismo y un índice tobillo-brazo anormal. Síndrome del trocánter mayor: dolor a la presión directa sobre la bursa trocantérea. Osteoartritis de cadera: dolor inguinal, de la cara anterior del muslo o de la nalga que empeora con la rotación interna de la cadera flexionada.',
      dx_diferencial: 'El alivio tras infiltrar anestésico local, con o sin corticoide, en la bursa trocantérea o en la cadera ayuda a saber si el síndrome trocantéreo o la osteoartritis de cadera contribuyen a los síntomas.',
      algoritmo: [
        '¿Empeora de pie y cede al sentarse? Neurógena',
        '¿Tabaco e índice tobillo-brazo anormal? Vascular',
        '¿Duele la presión del trocánter? Trocantérea',
        '¿Duele la rotación interna? Cadera'
      ]
    },
    {
      nombre: 'Infiltraciones epidurales de corticoide',
      color: '#5a6b7a',
      definicion: 'Inyección de corticoide, con anestésico local, en el espacio epidural para aliviar el dolor radicular o de la claudicación neurógena. La guía del ACP 2017 no las evaluó.',
      tx_intervencionista: 'En el canal estrecho, un ensayo de 400 pacientes no encontró diferencia clínicamente relevante frente a la inyección de lidocaína sola a las 6 semanas, ni en el dolor de pierna a los 3 y 12 meses; pueden aliviar algo a corto plazo (3 semanas). La mejoría sostenida tras inyectar solo anestésico sugiere un efecto placebo fuerte. En la ciática por hernia de disco, la discectomía alivió más el dolor de pierna que la infiltración: mucho a las 6 semanas y poco al año.',
      pronostico: 'Complicaciones: infección grave (absceso epidural, discitis, osteomielitis, meningitis) en 0,01 a 0,1%, hematoma epidural en menos de 1 de cada 150 000 y lesión neurológica permanente rara. Hasta 10% suprime el cortisol matutino.',
      algoritmo: [
        'Canal estrecho: sin beneficio sostenido frente a anestésico',
        'Alivio posible de unas 3 semanas',
        'Riesgos: infección, hematoma, supresión del cortisol'
      ]
    },
    {
      nombre: 'Cirugía del canal estrecho: descompresión y fusión',
      color: '#3f6b52',
      definicion: 'Descompresión quirúrgica de las raíces (laminectomía o hemilaminectomía, abierta o mínimamente invasiva), a veces con fusión vertebral (artrodesis) si hay espondilolistesis o escoliosis. Se reserva para la minoría con síntomas y limitación persistentes pese al tratamiento conservador.',
      complementarios: 'Antes de operar: resonancia o TC para la anatomía, y radiografía con placas en flexión y extensión para la espondilolistesis y la inestabilidad.',
      tx_intervencionista: 'Los ensayos de descompresión frente a tratamiento conservador son mixtos pero favorecen la cirugía en pacientes seleccionados: mejoras de 7,8 puntos en el Oswestry y en el dolor corporal del SF-36 a 2 años, aunque frente a una fisioterapia rigurosa no hubo diferencia. Con espondilolistesis, añadir fusión no mejoró los resultados de forma consistente: en un ensayo de no inferioridad, 71,4% con descompresión sola y 72,9% con fusión mejoraron 30% o más el Oswestry. La decisión de fusionar se comparte con el paciente. Los espaciadores interespinosos se reoperan más (17 a 33% frente a 0 a 17%).',
      pronostico: 'A 30 días, descompresión sola frente a descompresión con fusión: mortalidad de 0,3% frente a 0,6%, reingreso de 6,6% frente a 9,4% y complicaciones de la herida de 1,8% frente a 3,3%. La fusión alarga la cirugía y aumenta el sangrado.',
      algoritmo: [
        'Síntomas y limitación pese a lo conservador',
        'Imagen: resonancia o TC y placas dinámicas',
        'Descompresión',
        'Fusión: decisión compartida si hay listesis o inestabilidad'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Casi toda la lumbalgia, la ciática y el canal estrecho se manejan en consulta, con reevaluaciones del dolor, la función y la exploración neurológica. Lo que no puede esperar es la cola de caballo y la paresia importante.',
    parametros: [
      'Dolor y capacidad para trabajar y caminar',
      'Fuerza por miotomas (escala MRC)',
      'Función de la vejiga y del recto',
      'Sensibilidad perineal',
      'Respuesta tras 6 a 12 semanas de tratamiento conservador'
    ],
    criterios_uci_general: 'Retención urinaria, incontinencia fecal o anestesia en silla de montar: resonancia urgente y cirugía en 24 a 48 horas. Paresia de MRC 3/5 o menos por hernia de disco: cirugía en 3 días. Paresia que progresa rápido: valoración quirúrgica temprana.',
    criterios_tips_general: 'Paciente con estenosis grave en la imagen: explicarle los síntomas de la cola de caballo y que, si aparecen, debe consultar de inmediato. Paciente mayor con canal estrecho: muchos no toleran los AINE por la función renal o el estómago. Antecedente de cáncer: es la única señal de alarma de cáncer que eleva de forma útil la probabilidad.',
    criterios_trasplante_general: 'Hernia de disco con dolor radicular que persiste a las 6 a 12 semanas pese al tratamiento conservador, o canal estrecho con síntomas y limitación persistentes: valoración quirúrgica y decisión compartida.',
    prevencion: 'Aconsejar mantenerse activo según tolere en la lumbalgia aguda, subaguda o crónica, y evitar los estudios y tratamientos caros o dañinos cuando no hay señales de alarma.'
  }
};

export const compCites = {
  'Lumbalgia aguda y subaguda': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [3], tx_medico: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Lumbalgia crónica': {
    definicion: [1], tx_medico: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Señales de alarma: fractura vertebral y cáncer': {
    definicion: [3], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [3], complementarios: [3]
  },
  'Fármacos que no se recomiendan en la lumbalgia': {
    definicion: [1], tx_farmacologico: [1, 2], tx_medico: [1]
  },
  'Hernia de disco lumbar con ciática': {
    definicion: [5], epidemiologia: [4, 5], clinica: [4], criterios_dx: [4, 5], tx_medico: [1, 4], tx_farmacologico: [1, 4], pronostico: [4, 5]
  },
  'Hernia de disco con paresia': {
    definicion: [4], clinica: [4], criterios_dx: [4], tx_intervencionista: [4], pronostico: [4]
  },
  'Síndrome de cola de caballo': {
    definicion: [2, 4], clinica: [2], criterios_dx: [2], complementarios: [2], tx_intervencionista: [2, 4], pronostico: [4]
  },
  'Cirugía de la hernia de disco: cuándo y qué esperar': {
    definicion: [5], factores_riesgo: [4], tx_intervencionista: [4, 5], pronostico: [4, 5]
  },
  'Canal estrecho lumbar': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], complementarios: [2],
    dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2], pronostico: [2]
  },
  'Claudicación neurógena frente a vascular y otras imitaciones': {
    definicion: [2], criterios_dx: [2], dx_diferencial: [2]
  },
  'Infiltraciones epidurales de corticoide': {
    definicion: [1, 2], tx_intervencionista: [2, 5], pronostico: [2]
  },
  'Cirugía del canal estrecho: descompresión y fusión': {
    definicion: [2], complementarios: [2], tx_intervencionista: [2], pronostico: [2]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan ante una lumbalgia o un dolor de pierna';
export const estigmas = [
  { s: 'Dolor de pierna que empeora de pie o caminando y cede al sentarse', p: 'Canal estrecho lumbar (claudicación neurógena)', desc: 'La extensión lumbar estrecha el canal; la flexión lo amplía.' },
  { s: 'Camina mejor apoyado en el carrito del supermercado', p: 'Canal estrecho lumbar', desc: 'Al flexionar la columna se alivian los síntomas.' },
  { s: 'Marcha con base amplia y Romberg anormal', p: 'Canal estrecho lumbar avanzado', desc: 'Específico (más de 90%) pero poco sensible (40%).' },
  { s: 'Retención urinaria, incontinencia fecal o anestesia en silla de montar', p: 'Síndrome de cola de caballo', desc: 'Resonancia urgente y cirugía en 24 a 48 horas.' },
  { s: 'Dolor que baja por la pierna con déficit de un dermatoma', p: 'Hernia de disco con ciática', desc: 'Entre 30 y 50% tienen paresia al consultar.' },
  { s: 'Debilidad de la dorsiflexión del pie y del dedo gordo', p: 'Compromiso de la raíz L5', desc: 'Graduar la fuerza con la escala MRC.' },
  { s: 'Dolor en la cara anterior del muslo', p: 'Compromiso de una raíz lumbar alta', desc: 'Sigue el trayecto del nervio femoral.' },
  { s: 'Contusión o abrasión en la espalda', p: 'Fractura vertebral', desc: 'Probabilidad tras la prueba de 62% en un estudio.' },
  { s: 'Dolor a la presión directa sobre el trocánter mayor', p: 'Síndrome doloroso del trocánter mayor', desc: 'Imita y a menudo acompaña al canal estrecho.' }
];

export const escalaRefs = {
  'Lumbalgia por duración y tratamiento del ACP 2017 (calculadora disponible)': [1],
  'Señales de alarma y urgencia en la lumbalgia (calculadora disponible)': [2, 3, 4],
  'Fuerza muscular MRC y momento de la cirugía en la hernia de disco': [4],
  'Rendimiento de la historia y la exploración en el canal estrecho': [2],
  'Magnitud del efecto en los ensayos de lumbalgia': [1]
};

export const escalaCalc = {
  'Lumbalgia por duración y tratamiento del ACP 2017 (calculadora disponible)': 'lumbalgiaAcp',
  'Señales de alarma y urgencia en la lumbalgia (calculadora disponible)': 'alarmaLumbalgia'
};

export const compGroups = [
  { title: 'Lumbalgia', items: ['Lumbalgia aguda y subaguda', 'Lumbalgia crónica', 'Señales de alarma: fractura vertebral y cáncer', 'Fármacos que no se recomiendan en la lumbalgia'] },
  { title: 'Hernia de disco y ciática', items: ['Hernia de disco lumbar con ciática', 'Hernia de disco con paresia', 'Síndrome de cola de caballo', 'Cirugía de la hernia de disco: cuándo y qué esperar'] },
  { title: 'Canal estrecho lumbar', items: ['Canal estrecho lumbar', 'Claudicación neurógena frente a vascular y otras imitaciones', 'Infiltraciones epidurales de corticoide', 'Cirugía del canal estrecho: descompresión y fusión'] }
];

export const complicacionesIntro = 'Las cuatro primeras fichas son la lumbalgia: aguda y subaguda, crónica, las señales de alarma y los fármacos que no se recomiendan. Las cuatro siguientes, la hernia de disco: la ciática, la paresia, la cola de caballo y la cirugía. Las cuatro últimas, el canal estrecho: el cuadro, sus imitaciones, las infiltraciones epidurales y la cirugía. La espondiloartritis axial, que también da lumbalgia, tiene su propio tema.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo no esperar',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo pensar en cirugía',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La lumbalgia se diagnostica con la historia y la exploración, y la primera tarea es buscar las pocas causas graves sin estudiar a todos. La hernia de disco se sospecha por el dolor radicular y se confirma con resonancia cuando se plantea operar; el canal estrecho, por la claudicación neurógena, y la imagen confirma la anatomía cuando se plantean infiltraciones o cirugía.';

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
  root: { title: 'LUMBALGIA, HERNIA DE DISCO Y CANAL ESTRECHO', color: '#4f5d73', target: 'definicion' },
  branches: [
    { title: 'Señales de alarma', sub: 'Cola de caballo, paresia, fractura, cáncer', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Cola de caballo', sub: 'Cirugía en 24 a 48 horas', color: '#8c3a34', target: 'seguimiento' },
      { title: 'Fractura y cáncer', sub: 'Estudiar según la probabilidad', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: 'Lumbalgia', sub: 'Aguda, subaguda o crónica', color: '#4f5d73', target: 'complicaciones', leaves: [
      { title: 'Aguda', sub: 'Calor; AINE o relajante', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Crónica', sub: 'Ejercicio primero; AINE', color: '#3d6470', target: 'clasificacion' }
    ] },
    { title: 'Dolor de pierna', sub: 'Radicular o claudicación', color: '#3d6470', target: 'diagnostico', leaves: [
      { title: 'Hernia de disco', sub: 'Conservador 6 a 12 semanas', color: '#3d6470', target: 'complicaciones' },
      { title: 'Canal estrecho', sub: 'Cede al sentarse', color: '#4f5d73', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [3], no_invasivos: [2, 4], imagen: [2] };
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [1, 2, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
