// topics/salud-mujer-climaterio/content.js - Salud de la mujer: climaterio, anticoncepción y cribado
// (Salud de la Mujer y Embarazo, módulo 139).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] NAMS 2022: la ventana de oportunidad, contraindicaciones, esquemas y los riesgos absolutos
//       de la figura 1 (WHI 50 a 59 años), leídos en la página renderizada porque son una gráfica.
//   [2] STRAW+10: los criterios de cada etapa (7 días de variación, 60 días de amenorrea, FSH 25).
//   [3] US MEC 2024 (CDC): las categorías de elegibilidad por condición y método, tabla K1.
//   [4] US SPR 2024 (CDC): cuándo empieza a proteger cada método y qué respaldo hace falta.
//   [5] OMS: MEC 6.ª edición y SPR 4.ª edición, lo que cambió en 2025.
//   [6] Recomendaciones SIM/SIGiTE 2026: síndrome genitourinario, incluida la superviviente de mama.
//   [7] Metaanálisis en red 2026: orden de los no hormonales, en mujeres con cáncer de mama.
//   [8] OASIS 1 y 2: elinzanetant frente a placebo.
//   [9] Kagan 2025: seguridad hepática de fezolinetant a 52 semanas.
//  [10] Yousefzai 2025: lo que cambia en el riesgo cardiovascular durante la transición.
//  [11] Liu 2026: el umbral de 4 mm deja escapar cánceres, y el cambio de la ACOG en abril de 2026.
// Lo que el tema resuelve así:
//   - Tres asuntos que el temario junta en un rótulo (climaterio, anticoncepción, cribado) y que
//     comparten una sola pregunta: qué hace el internista con una mujer sana de 35 a 60 años.
//   - El cribado oncológico NO se rehace aquí: vive en `tamizaje-oncologico`, y el hueso en
//     `osteoporosis`. Esta ficha enlaza y añade solo lo que allá no está.
//   - Los riesgos de la terapia hormonal se dan en eventos por 10 000 mujeres por año, no en
//     riesgos relativos, porque el relativo es lo que asustó a una generación entera.
//   - Las reglas de pastilla olvidada del SPR viven en figuras que no se pudieron leer, así que el
//     tema no las afirma: la calculadora cubre el inicio del método, que sí está en texto.

export const meta = {
  id: 'salud-mujer-climaterio',
  titulo: 'Salud de la mujer: climaterio y anticoncepción',
  accent: '#b05070'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>menopausia</strong> no es un periodo de la vida: es <strong>un día</strong>, el de la última menstruación, y solo se reconoce <strong>12 meses después</strong>, hacia atrás. Todo lo demás tiene otros nombres: la <strong>transición menopáusica</strong> antes, la <strong>posmenopausia</strong> después, y <strong>climaterio</strong> para el conjunto.</p>
<p style="margin:0 0 14px;">Importa porque el internista ve a esta mujer por otra cosa (presión, tiroides, insomnio, ánimo) y tiene delante tres decisiones que casi nadie toma: si los <strong>bochornos</strong> merecen tratamiento y cuál, si hace falta <strong>anticoncepción</strong> y cuál es segura con sus enfermedades, y qué <strong>cribado</strong> toca a esa edad. Las tres tienen respuesta con datos, y las tres se posponen por miedo heredado de un ensayo mal leído.</p>
<p style="margin:0;">La frase que ordena el tema: <strong>la terapia hormonal se juzga por la edad y por el tiempo desde la menopausia, no por el síntoma</strong>. Antes de los 60 años o dentro de los 10 años de la menopausia, el balance favorece a quien tiene síntomas molestos; fuera de esa ventana, deja de hacerlo.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'The 2022 hormone therapy position statement of The North American Menopause Society Advisory Panel. The 2022 hormone therapy position statement of The North American Menopause Society. Menopause. 2022;29(7):767-794. doi:10.1097/GME.0000000000002028',
  'Harlow SD, Gass M, Hall JE, et al. Executive summary of the Stages of Reproductive Aging Workshop + 10: addressing the unfinished agenda of staging reproductive aging. J Clin Endocrinol Metab. 2012;97(4):1159-1168. doi:10.1210/jc.2011-3362',
  'Nguyen AT, Curtis KM, Tepper NK, et al. U.S. Medical Eligibility Criteria for Contraceptive Use, 2024. MMWR Recomm Rep. 2024;73(4):1-126. doi:10.15585/mmwr.rr7304a1',
  'Curtis KM, Nguyen AT, Tepper NK, et al. U.S. Selected Practice Recommendations for Contraceptive Use, 2024. MMWR Recomm Rep. 2024;73(3):1-77. doi:10.15585/mmwr.rr7303a1',
  'Kidula N, Kiarie JN. The WHO Medical Eligibility Criteria for Contraceptive Use 6th edition and the WHO Selected Practice Recommendations 4th edition: update and future direction. BMJ Sex Reprod Health. 2025;51(Suppl 1):s1-s3. doi:10.1136/bmjsrh-2025-202836',
  'Murina F, Di Carlo C, Cagnacci A, et al. Recommendations for the diagnosis and treatment of genitourinary syndrome of menopause from the Italian Society of Menopause and the Italian Society of Gynecology of the Third Age. Healthcare (Basel). 2026;14(19):3205. doi:10.3390/healthcare14193205',
  'Liao YS, Deng YP, Song JL, et al. Comparative efficacy and safety of nonhormonal prescription drugs for vasomotor symptoms in women with breast cancer: a systematic review and network meta-analysis. Front Pharmacol. 2026;17:1952323. doi:10.3389/fphar.2026.1952323',
  'Pinkerton JV, Simon JA, Joffe H, et al. Elinzanetant for the treatment of vasomotor symptoms associated with menopause: OASIS 1 and 2 randomized clinical trials. JAMA. 2024;332(16):1343-1354. doi:10.1001/jama.2024.14618',
  'Kagan R, Cano A, Nappi RE, et al. Safety of fezolinetant for treatment of moderate to severe vasomotor symptoms due to menopause: pooled analysis of three randomized phase 3 studies. Adv Ther. 2025;42(2):1147-1164. doi:10.1007/s12325-024-03073-8',
  'Yousefzai S, Amin Z, Faizan H, et al. Cardiovascular health during menopause transition: the role of traditional and nontraditional risk factors. Methodist Debakey Cardiovasc J. 2025;21(4):121-128. doi:10.14797/mdcvj.1619',
  'Liu J, Nolin AC, Unnithan S, et al. Endometrial thickness in patients with postmenopausal bleeding and endometrial cancer: a retrospective cohort study. Gynecol Oncol Rep. 2026;66:102135. doi:10.1016/j.gore.2026.102135'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Transición que no necesita nada',
      tituloB: 'Transición que sí necesita una decisión',
      compensada: 'Ciclos que se acortan o se alargan, algún bochorno tolerable, sueño conservado, sin sequedad vaginal ni dispareunia, sin síntomas urinarios. Presión, peso y lípidos en control. Aquí el trabajo es <strong>nombrar la etapa</strong>, explicar que los bochornos duran años y no semanas, y dejar al día el cribado que toca por edad.',
      descompensada: '<strong>Bochornos que despiertan por la noche</strong>, ánimo y concentración afectados, dispareunia que ya cambió la vida sexual, infecciones urinarias de repetición, o una mujer de menos de 45 años con amenorrea. También la que necesita anticoncepción y tiene migraña con aura, hipertensión o trombofilia, donde elegir mal el método no es un detalle.'
    },
    laboratorio: [
      { prueba: 'Ninguna prueba para diagnosticar la menopausia después de los 45 años', utilidad: 'El diagnóstico es <strong>clínico y retrospectivo</strong>: 12 meses de amenorrea. Pedir FSH en una mujer de 50 años con ciclos irregulares no cambia ninguna decisión y confunde, porque en la transición la FSH sube y baja.' },
      { prueba: 'FSH', utilidad: 'Solo sirve en dos situaciones: <strong>sospecha de insuficiencia ovárica primaria</strong> antes de los 40 años y duda diagnóstica entre 40 y 45. Un valor mayor de <strong>25 UI/L</strong> en una muestra aleatoria es característico de la transición tardía.' },
      { prueba: 'Tirotropina', utilidad: 'El hipertiroidismo imita bochornos, palpitaciones, insomnio y pérdida de peso. Es la prueba que más veces cambia el diagnóstico en esta consulta.' },
      { prueba: 'Biometría hemática y ferritina', utilidad: 'El sangrado abundante de la transición es causa frecuente de anemia por deficiencia de hierro, y la paciente lo normaliza como "así son mis reglas".' },
      { prueba: 'Perfil de lípidos y glucosa', utilidad: 'No diagnostican nada del climaterio, pero la transición es cuando el colesterol LDL sube y la grasa se vuelve visceral: es el momento de recalcular el riesgo cardiovascular.' },
      { prueba: 'Presión arterial medida bien', utilidad: 'Obligada antes de prescribir un anticonceptivo combinado. Es la única prueba que el CDC exige antes de iniciarlo.' },
      { prueba: 'Prueba de embarazo', utilidad: 'La fertilidad baja pero no desaparece hasta la menopausia confirmada. En la transición con amenorrea de semanas, se descarta embarazo antes de atribuirlo a la menopausia.' },
      { prueba: 'Estradiol y antimülleriana', utilidad: 'No se usan para estadificar la transición en la práctica clínica. La antimülleriana carece de estandarización suficiente para dar criterios cuantitativos.' }
    ],
    no_invasivos: [
      { metodo: 'Patrón del ciclo menstrual', interpretacion: 'Es el estadificador real. Una <strong>diferencia persistente de 7 días o más</strong> entre ciclos consecutivos marca la transición temprana; una <strong>amenorrea de 60 días o más</strong>, la tardía.', cutoff: '7 y 60 días' },
      { metodo: 'Conteo de bochornos por 24 horas', interpretacion: 'Los ensayos usan frecuencia y severidad diarias. En la consulta basta con cuántos despiertan por la noche: es lo que mide el daño real.', cutoff: 'Moderado a grave' },
      { metodo: 'Exploración vulvovaginal', interpretacion: 'Palidez, pérdida de pliegues, introito estrecho, dolor al tacto. El síndrome genitourinario se diagnostica mirando, y se pasa por alto porque no se pregunta.', cutoff: 'Dirigida' },
      { metodo: 'Índice de salud vaginal', interpretacion: 'Puntúa elasticidad, secreción, pH, epitelio e hidratación. Útil para medir respuesta al tratamiento más que para diagnosticar.', cutoff: 'Seguimiento' },
      { metodo: 'Ultrasonido transvaginal ante sangrado posmenopáusico', interpretacion: 'Mide el grosor endometrial y busca lesión focal, pero <strong>ya no basta para descartar cáncer</strong>: con el umbral clásico de 4 mm se escapa el 5,6 % de los carcinomas con endometrio bien visualizado, y en 2026 la ACOG pasó a recomendar ultrasonido <strong>más</strong> muestra endometrial en la mayoría de los casos.', cutoff: 'Más biopsia' },
      { metodo: 'Densitometría', interpretacion: 'Indicada por los criterios de `osteoporosis`, no por estar en la menopausia. La transición es cuando más hueso se pierde, pero eso no cambia a quién se le pide.', cutoff: 'Ver osteoporosis' }
    ],
    imagen: [
      { modalidad: 'Mastografía', hallazgos: 'El cribado de mama se hace por edad y riesgo, no por estar en climaterio ni por tomar terapia hormonal. El esquema completo vive en `tamizaje-oncologico`.' },
      { modalidad: 'Ultrasonido transvaginal', hallazgos: 'Mide el grosor endometrial ante sangrado anormal y evalúa miomas y pólipos como causa del sangrado abundante de la transición.' },
      { modalidad: 'Histeroscopia con biopsia', hallazgos: 'Cuando la toma ciega es insuficiente o el sangrado persiste pese a muestra negativa: ve la lesión focal que la cánula no alcanza.' },
      { modalidad: 'Densitometría por absorciometría dual', hallazgos: 'Cuantifica la pérdida ósea de la transición. Su indicación, interpretación y tratamiento están en `osteoporosis`.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La estadificación que se usa es <strong>STRAW+10</strong>, y sirve porque cada etapa trae una conducta distinta. <strong>Etapa −3 (reproductiva tardía)</strong>: ciclos aún regulares, FSH en ascenso y variable. <strong>Etapa −2 (transición temprana)</strong>: la marca es una <strong>diferencia persistente de 7 días o más</strong> entre ciclos consecutivos, con recurrencia dentro de los 10 ciclos siguientes. <strong>Etapa −1 (transición tardía)</strong>: <strong>amenorrea de 60 días o más</strong>, FSH mayor de 25 UI/L en muestra aleatoria; dura de 1 a 3 años y es cuando aparecen los bochornos. <strong>Etapa 0</strong>: la última menstruación, reconocida a los 12 meses. <strong>Etapa +1 (posmenopausia temprana)</strong>: se divide en +1a, +1b y +1c porque la FSH sigue subiendo y el estradiol bajando hasta unos <strong>2 años</strong> después de la última regla, cuando ambos se estabilizan. <strong>Etapa +2</strong>: posmenopausia tardía, donde domina la atrofia genitourinaria. La estadificación se aplica <strong>sin importar edad, etnia, tamaño corporal ni estilo de vida</strong>.',
    escalas: [
      { nombre: 'Etapa de la transición según STRAW+10 (calculadora disponible)', componentes: 'Patrón del ciclo · meses de amenorrea · FSH si está disponible', formula: 'Traduce el patrón menstrual a la etapa y devuelve lo que corresponde hacer en ella.', interpretacion: 'Evita dos errores: pedir FSH donde no sirve y llamar menopausia a una amenorrea de tres meses.' },
      { nombre: 'Elegibilidad anticonceptiva US MEC 2024 (calculadora disponible)', componentes: 'Condición médica · método', formula: 'Devuelve la categoría 1 a 4 de la tabla del CDC para ese par.', interpretacion: 'Las categorías 3 y 4 son las que importan: la 4 es riesgo inaceptable y la 3 pide justificar por qué no hay otra opción.' },
      { nombre: '¿Terapia hormonal? La ventana (calculadora disponible)', componentes: 'Edad · años desde la menopausia · útero · contraindicaciones · síntomas', formula: 'Comprueba la ventana, descarta contraindicaciones y devuelve el esquema que corresponde.', interpretacion: 'Separa a la candidata clara de la que necesita una alternativa no hormonal.' },
      { nombre: 'Riesgo absoluto de la terapia hormonal (calculadora disponible)', componentes: 'Esquema (estrógeno solo o con progestágeno) · años de uso', formula: 'Usa los eventos por 10 000 mujeres por año del WHI en mujeres de 50 a 59 años.', interpretacion: 'Da la cifra que la paciente puede entender, con los beneficios y los riesgos en la misma escala.' },
      { nombre: 'Inicio de un método anticonceptivo (calculadora disponible)', componentes: 'Método · días desde el inicio de la menstruación', formula: 'Aplica la tabla del SPR 2024: desde cuándo protege y cuántos días de respaldo hacen falta.', interpretacion: 'Resuelve la duda operativa del consultorio: hoy mismo se puede iniciar casi cualquier método.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Estadificar la transición', color: '#b05070',
      definicion: 'Poner nombre a la etapa es el primer acto médico del tema, porque cada etapa trae una conducta distinta y porque la paciente llega sin saber dónde está.',
      fisiopatologia: 'El ovario pierde folículos, la inhibina B cae y deja de frenar a la hipófisis: la FSH sube. Mientras quedan folículos, el estradiol oscila y hasta se eleva por encima de lo normal, lo que explica que la mujer tenga a la vez bochornos y ciclos abundantes. Cuando la reserva se agota, el estradiol cae y la FSH se estabiliza alta, unos 2 años después de la última menstruación.',
      epidemiologia: 'La transición tardía (etapa −1) dura de <strong>1 a 3 años</strong> en promedio. La estadificación de STRAW+10 se aplica igual sin importar edad, etnia, tamaño corporal ni estilo de vida.',
      factores_riesgo: ['Tabaquismo, que adelanta la menopausia', 'Quimioterapia o radioterapia pélvica', 'Ooforectomía bilateral, que la vuelve quirúrgica e inmediata', 'Antecedente familiar de menopausia temprana', 'Histerectomía con conservación ovárica, que borra la referencia menstrual'],
      clinica: 'La pregunta que estadifica no es "¿ya le llegó la menopausia?" sino <strong>"¿cuánto varían sus ciclos entre uno y otro?"</strong> y <strong>"¿cuál fue el intervalo más largo sin regla?"</strong>. Con esas dos respuestas se clasifica a casi todas.',
      criterios_dx: '<strong>Etapa −2</strong>: diferencia persistente de 7 días o más entre ciclos consecutivos, con recurrencia dentro de 10 ciclos. <strong>Etapa −1</strong>: amenorrea de 60 días o más. <strong>Menopausia</strong>: 12 meses consecutivos sin menstruación, sin otra causa, reconocida de forma retrospectiva.',
      laboratorio: 'Ninguno es necesario después de los 45 años. La <strong>FSH mayor de 25 UI/L</strong> en muestra aleatoria es característica de la transición tardía y se usa cuando hay duda real, sobre todo antes de los 45 años. La antimülleriana no tiene criterios cuantitativos acordados.',
      dx_diferencial: 'Embarazo, hipertiroidismo e hipotiroidismo, hiperprolactinemia, síndrome de ovario poliquístico, amenorrea hipotalámica por ejercicio o pérdida de peso, y causas uterinas de sangrado anormal.',
      tx_medico: 'Estadificar, explicar la trayectoria esperada y tratar solo lo que molesta. Buena parte de la consulta se resuelve diciendo cuánto va a durar.',
      tx_farmacologico: 'Ninguno por el hecho de estar en transición. El tratamiento se decide por los síntomas y por la ventana de edad, no por la etapa.',
      criterios_uci: 'Sangrado abundante con repercusión hemodinámica, que es urgencia ginecológica y no un asunto del climaterio.',
      criterios_tips: 'En la histerectomizada con ovarios conservados no hay menstruación que seguir: la etapa se infiere por síntomas y, si de verdad hace falta, por FSH.',
      criterios_trasplante: 'Ginecología si el sangrado es anormal o hay sospecha de patología uterina; endocrinología solo ante amenorrea antes de los 40 años.',
      algoritmo: ['¿Cuánto varían sus ciclos?', 'Variación de 7 días o más: transición temprana', 'Amenorrea de 60 días o más: transición tardía', '12 meses sin regla: menopausia', 'Menos de 45 años: pedir FSH y tirotropina']
    },
    {
      nombre: 'Bochornos: cuánto duran y a quién tratar', color: '#c0607e',
      definicion: 'Los síntomas vasomotores son el motivo por el que la paciente consulta y el único para el que la terapia hormonal es tratamiento de primera línea aprobado.',
      fisiopatologia: 'La caída de estrógenos estrecha la zona termoneutral del hipotálamo: una variación mínima de temperatura central dispara vasodilatación cutánea y sudoración. En el núcleo infundibular las neuronas KNDy se hipertrofian y liberan neuroquinina B, que actúa sobre el receptor NK3: ese es el blanco de los fármacos nuevos.',
      epidemiologia: 'Los bochornos frecuentes persistieron en promedio <strong>7,4 años</strong> en el estudio SWAN, cifra que sorprende a la paciente y al médico. Frente a placebo, la terapia hormonal reduce la frecuencia semanal un <strong>75 %</strong> (IC 95 % 64,3 a 82,3) y baja la severidad con razón de momios de 0,13.',
      factores_riesgo: ['Inicio en la transición tardía', 'Tabaquismo', 'Obesidad', 'Ansiedad y mal dormir, que los amplifican', 'Menopausia quirúrgica, donde empiezan de golpe'],
      clinica: 'Sensación súbita de calor en cara, cuello y tórax con enrojecimiento y sudoración, seguida de escalofrío. Lo que mide la gravedad no es el número total sino cuántos <strong>despiertan por la noche</strong>: ahí se pierde sueño, concentración y ánimo.',
      criterios_dx: 'Clínico. Se considera <strong>moderado a grave</strong> cuando interrumpe la actividad o el sueño, que es el umbral con el que se seleccionaron las pacientes de los ensayos y el que justifica tratar.',
      laboratorio: 'Tirotropina para descartar hipertiroidismo. No hace falta medir estradiol ni FSH para tratar bochornos en una mujer mayor de 45 años.',
      dx_diferencial: 'Hipertiroidismo, síndrome carcinoide, feocromocitoma, infección crónica, linfoma, efecto de tamoxifeno o inhibidores de aromatasa, y abstinencia alcohólica.',
      tx_medico: 'Medidas de sentido común que ayudan poco solas: ropa en capas, ambiente fresco, evitar desencadenantes, perder peso si hay obesidad. La terapia cognitivo-conductual y la hipnosis clínica tienen evidencia de beneficio en los ensayos revisados por la guía.',
      tx_farmacologico: '<strong>Terapia hormonal</strong> si está dentro de la ventana y sin contraindicaciones: es el patrón de referencia. Si no, alternativas no hormonales, que tienen ficha propia.',
      criterios_uci: 'Ninguno. Un bochorno nunca es urgencia; lo que puede serlo es la causa alternativa que se pasó por alto.',
      criterios_tips: 'Los bochornos se asocian a peor perfil cardiovascular, óseo y cognitivo, así que la mujer que los tiene de forma frecuente merece una mirada más atenta a esos tres frentes.',
      criterios_trasplante: 'Oncología si la paciente recibe tamoxifeno o inhibidor de aromatasa, porque ahí la decisión del tratamiento cambia.',
      algoritmo: ['¿Interrumpen sueño o actividad?', 'Sí: evaluar la ventana de terapia hormonal', '¿Contraindicada o no deseada? No hormonal', '¿Síntomas solo genitourinarios? Tratamiento local', 'Reevaluar a los 3 meses'],
      figura: 'ventana-oportunidad'
    },
    {
      nombre: 'Síndrome genitourinario de la menopausia', color: '#9a4f6a',
      definicion: 'El conjunto de síntomas vulvares, vaginales y urinarios que produce el hipoestrogenismo. Es el síntoma que la paciente no cuenta y el médico no pregunta.',
      fisiopatologia: 'Sin estrógenos el epitelio vaginal se adelgaza, el glucógeno disminuye, los lactobacilos desaparecen y el pH sube. El tejido pierde elasticidad y vascularización; la uretra y el trígono, que comparten origen embriológico, sufren lo mismo, y de ahí la urgencia y las infecciones urinarias de repetición.',
      epidemiologia: 'Series ambulatorias italianas sitúan la prevalencia de atrofia vulvovaginal posmenopáusica entre el <strong>79 % y el 81 %</strong>. Cerca del <strong>65 %</strong> la tiene al año de la menopausia y el <strong>85 %</strong> a los cinco años. Se observa también en el <strong>20 % a 55 %</strong> de las mujeres de 40 a 55 años.',
      factores_riesgo: ['Posmenopausia, y cuanto más tiempo, más', 'Tratamiento con inhibidores de aromatasa o tamoxifeno', 'Menopausia quirúrgica o inducida', 'Tabaquismo', 'Ausencia de actividad sexual, que acelera la pérdida de elasticidad'],
      clinica: 'Sequedad, ardor, prurito, dispareunia, sangrado al coito, urgencia urinaria, disuria e infecciones urinarias repetidas. A diferencia de los bochornos, <strong>no mejora con el tiempo: progresa</strong>, y vuelve si se suspende el tratamiento.',
      criterios_dx: 'Clínico: síntomas compatibles más signos en la exploración (palidez, pérdida de pliegues, petequias, introito estrecho). El <strong>índice de salud vaginal</strong> ayuda a medir gravedad y respuesta, no a diagnosticar.',
      laboratorio: 'Ninguno es necesario. Un pH vaginal mayor de 5 apoya el diagnóstico; el cultivo urinario se reserva para la sospecha de infección, no para el síndrome.',
      dx_diferencial: 'Liquen escleroso, liquen plano, dermatitis de contacto, vaginitis infecciosa, vulvodinia y neoplasia vulvar, que obliga a biopsiar toda lesión que no responde.',
      tx_medico: 'Lubricantes para el coito y <strong>humectantes vaginales de uso regular</strong> son la primera línea en síntomas leves. La fisioterapia de piso pélvico se considera en casos seleccionados. Mantener actividad sexual preserva elasticidad.',
      tx_farmacologico: 'En síntomas moderados a graves, el tratamiento de elección es el <strong>estrógeno vaginal en dosis baja</strong>. La <strong>dehidroepiandrosterona vaginal</strong> y el <strong>ospemifeno</strong> oral se consideran en situaciones seleccionadas. Si la mujer no tiene indicación de terapia hormonal sistémica, no se usa sistémica para esto.',
      criterios_uci: 'Ninguno.',
      criterios_tips: 'Conviene decirle a la paciente, desde el principio, que es una condición <strong>crónica y progresiva</strong> que no se resuelve sola y que recae al suspender el tratamiento: eso evita el abandono a los tres meses.',
      criterios_trasplante: 'Ginecología ante lesión sospechosa, falta de respuesta o duda con dermatosis vulvar; urología ante incontinencia que no mejora.',
      algoritmo: ['Preguntar de forma dirigida, siempre', 'Explorar: la mirada hace el diagnóstico', 'Leve: humectante y lubricante', 'Moderado a grave: estrógeno vaginal en dosis baja', 'Sin respuesta en 12 semanas: reevaluar el diagnóstico']
    },
    {
      nombre: 'Lo que cambia en el corazón y el metabolismo', color: '#8c3f58',
      definicion: 'La transición no solo trae síntomas: cambia el perfil de riesgo cardiovascular de la mujer, y es la ventana donde la prevención rinde más.',
      fisiopatologia: 'El estrógeno sube el colesterol HDL, baja el LDL, tiene efecto antiinflamatorio y preserva la función endotelial. Al caer, la grasa se redistribuye de la periferia al centro: aumenta la grasa visceral, que libera citocinas proinflamatorias, y el predominio relativo de andrógenos refuerza ese patrón. El resultado es dislipidemia, resistencia a la insulina y aterogénesis acelerada.',
      epidemiologia: 'La transición se asocia a mayor riesgo de dislipidemia, obesidad, resistencia a la insulina y, aguas abajo, diabetes, hipertensión e ictus. Los determinantes sociales y el estrés pesan en este periodo tanto como los factores clásicos.',
      factores_riesgo: ['Aumento de grasa visceral', 'Dislipidemia que empeora en la transición', 'Hipertensión de nueva aparición', 'Sueño fragmentado por síntomas vasomotores', 'Estrés y determinantes sociales adversos', 'Antecedente de preeclampsia o diabetes gestacional'],
      clinica: 'La mujer gana peso en el abdomen pese a no cambiar su dieta, y lo atribuye a la edad. Es el momento de medir cintura, presión y lípidos, y de recalcular el riesgo: lo que vive en `factores-riesgo-cardiovascular`.',
      criterios_dx: 'No hay criterio propio: se aplican los de hipertensión, dislipidemia, prediabetes y obesidad. Lo que cambia es la <strong>probabilidad previa</strong>, y por eso conviene revisarlos en esta etapa aunque la consulta sea por bochornos.',
      laboratorio: 'Perfil de lípidos, glucosa o hemoglobina glucosilada, y presión bien medida. La transición es un buen momento para repetirlos aunque fueran normales cinco años antes.',
      dx_diferencial: 'Hipotiroidismo y síndrome de Cushing como causas tratables de aumento de peso y dislipidemia que se atribuyen a la menopausia.',
      tx_medico: 'Actividad física con componente de fuerza, dieta, sueño y abandono del tabaco. Nada de esto es exclusivo del climaterio, pero es cuando más réditos da.',
      tx_farmacologico: 'El que corresponda a cada factor según su propia guía. <strong>La terapia hormonal no se prescribe para prevenir enfermedad cardiovascular</strong>, aunque la mejore en algunos marcadores.',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'Los antecedentes obstétricos (preeclampsia, diabetes gestacional, parto pretérmino) son factores de riesgo cardiovascular que casi nunca se preguntan en la consulta de medicina interna.',
      criterios_trasplante: 'Cardiología si el riesgo calculado es alto o hay síntomas; nutrición y rehabilitación cardiaca según el caso.',
      algoritmo: ['Medir presión, cintura, lípidos y glucosa', 'Preguntar antecedentes obstétricos', 'Calcular el riesgo cardiovascular', 'Tratar cada factor por su guía', 'No usar terapia hormonal como prevención']
    },
    {
      nombre: 'La ventana de oportunidad', color: '#2f6b5a',
      definicion: 'La regla que ordena toda la prescripción hormonal: el balance depende de <strong>cuándo</strong> se empieza, no solo de <strong>a quién</strong>.',
      fisiopatologia: 'En arterias todavía sanas el estrógeno mejora la función endotelial y el perfil lipídico; sobre una placa ya establecida puede favorecer la inestabilidad y los eventos trombóticos. Ese cambio de signo con la edad arterial es lo que explica el contraste entre los subgrupos del WHI.',
      epidemiologia: 'En mujeres <strong>menores de 60 años o dentro de los 10 años del inicio de la menopausia</strong> y sin contraindicaciones, el balance es favorable para tratar síntomas vasomotores molestos y prevenir la pérdida ósea. Iniciarla más de 10 años después o después de esa edad invierte la relación. Iniciar después de los 65 años añadió <strong>23 casos de demencia por 10 000 mujeres al año</strong> en el brazo combinado del estudio de memoria del WHI.',
      factores_riesgo: ['Más de 10 años desde la menopausia', 'Edad mayor de 60 años al inicio', 'Enfermedad cardiovascular establecida', 'Riesgo cardiovascular alto no evaluado', 'Expectativa de uso prolongado sin reevaluación'],
      clinica: 'La paciente típica que sí se beneficia tiene 52 años, dos años de menopausia, bochornos que la despiertan y ningún antecedente vascular. La que no, tiene 64 años, doce años de menopausia y quiere empezar "para sentirse mejor".',
      criterios_dx: 'La indicación se establece con cuatro datos: <strong>edad</strong>, <strong>años desde la última menstruación</strong>, <strong>presencia de útero</strong> y <strong>ausencia de contraindicaciones</strong>. Las indicaciones aprobadas son síntomas vasomotores moderados a graves, síndrome genitourinario y prevención de pérdida ósea.',
      laboratorio: 'Ninguno obligatorio para indicarla. Presión arterial, perfil de lípidos y mastografía al día según la edad; no se miden niveles hormonales para titular la dosis.',
      dx_diferencial: 'Antes de atribuir los síntomas a la menopausia: hipertiroidismo, ansiedad, apnea del sueño y efectos de fármacos.',
      tx_medico: 'Decisión compartida, con los números absolutos sobre la mesa y reevaluación periódica. La duración no tiene un tope fijo: se revisa cada año contra la indicación que la sostiene.',
      tx_farmacologico: 'Estrógeno solo si no hay útero; estrógeno más progestágeno si lo hay. La dosis es <strong>la eficaz más baja</strong> para el objetivo de esa mujer.',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'Los resultados del WHI en mujeres mayores <strong>no se aplican</strong> a la insuficiencia ovárica primaria ni a la menopausia precoz, que se tratan con otra lógica.',
      criterios_trasplante: 'Ginecología u oncología ante antecedente de cáncer hormonosensible; hematología ante trombofilia conocida.',
      algoritmo: ['¿Menor de 60 años o menos de 10 años de menopausia?', 'No: buscar alternativa no hormonal', 'Sí: ¿alguna contraindicación?', '¿Tiene útero? Agregar progestágeno', 'Reevaluar cada año'],
      figura: 'ventana-oportunidad'
    },
    {
      nombre: 'Cuándo no: contraindicaciones', color: '#8c2e3a',
      definicion: 'La lista corta que hay que saber de memoria, porque es la que convierte una prescripción razonable en un error grave.',
      fisiopatologia: 'El estrógeno oral aumenta la síntesis hepática de factores procoagulantes y de proteína C reactiva por efecto de primer paso, y estimula el endometrio y el tejido mamario hormonosensible. De ahí salen casi todas las contraindicaciones.',
      epidemiologia: 'En las mujeres de 50 a 59 años del WHI el único riesgo consistentemente aumentado con estrógeno más progestágeno fue el tromboembolismo venoso. La vía transdérmica no se ha asociado a ese aumento en estudios observacionales, aunque faltan ensayos comparativos.',
      factores_riesgo: ['Tabaquismo activo con otros factores vasculares', 'Obesidad', 'Inmovilidad prolongada o cirugía mayor próxima', 'Trombofilia hereditaria', 'Migraña con aura, por el riesgo de ictus'],
      clinica: 'La pregunta que más veces evita el error: <strong>¿ha tenido alguna vez un coágulo, un infarto o un cáncer de mama?</strong> Con esa sola respuesta se descarta a la mayoría de las pacientes en las que no debe usarse.',
      criterios_dx: 'Son contraindicaciones de la terapia oral y transdérmica: <strong>sangrado vaginal no explicado</strong>, <strong>hepatopatía</strong>, <strong>cáncer sensible a estrógenos, incluido el de mama</strong>, <strong>antecedente de cardiopatía isquémica, ictus, infarto o tromboembolismo venoso</strong>, y <strong>antecedente personal o riesgo hereditario alto de enfermedad tromboembólica</strong>.',
      laboratorio: 'No existe una batería previa obligatoria. Lo que se estudia es el sangrado no explicado, antes de prescribir y no después.',
      dx_diferencial: 'Una contraindicación relativa mal entendida deja sin tratamiento a mujeres que sí pueden recibirlo: hipertensión controlada, diabetes sin complicación vascular, obesidad y antecedente familiar de cáncer de mama no son contraindicaciones absolutas.',
      tx_medico: 'Cuando hay contraindicación, el camino es no hormonal, y para los síntomas genitourinarios se valora el tratamiento local, que es un escenario distinto del sistémico.',
      tx_farmacologico: 'Si la contraindicación es solo para estrógeno sistémico, el <strong>estrógeno vaginal en dosis baja</strong> suele ser una opción, y en la superviviente de cáncer de mama se decide junto con oncología.',
      criterios_uci: 'Trombosis venosa profunda o embolia pulmonar durante el tratamiento: se suspende y se trata como cualquier evento trombótico.',
      criterios_tips: 'Los efectos adversos frecuentes no son contraindicaciones: náusea, distensión, aumento de peso, retención de líquidos, cambios de humor por el progestágeno, sangrado intermenstrual, cefalea y mastalgia.',
      criterios_trasplante: 'Hematología ante trombofilia; oncología ante antecedente de cáncer hormonosensible; hepatología ante hepatopatía activa.',
      algoritmo: ['¿Sangrado vaginal no explicado? Estudiarlo primero', '¿Cáncer de mama o estrogenodependiente? No', '¿Trombosis, infarto o ictus previos? No', '¿Hepatopatía? No', 'Ninguna: valorar la ventana y prescribir']
    },
    {
      nombre: 'Cómo se prescribe', color: '#3d7a63',
      definicion: 'Elegir tres cosas: el estrógeno y su vía, el progestágeno si hay útero, y la dosis con la que se empieza.',
      fisiopatologia: 'El estrógeno controla el síntoma; el progestágeno no trata nada vasomotor: está para <strong>proteger el endometrio</strong>, porque la exposición crónica a estrógeno sin oposición causa hiperplasia y cáncer endometrial.',
      epidemiologia: 'Las distintas formulaciones, dosis y vías tienen <strong>eficacia comparable y alta</strong> para aliviar los síntomas vasomotores, de modo que la elección se hace por riesgo y preferencia, no por potencia.',
      factores_riesgo: ['Olvidar el progestágeno en una mujer con útero', 'Usar dosis altas por costumbre', 'Vía oral en mujer con riesgo trombótico', 'No reevaluar al año', 'Suspender de golpe, con rebote de síntomas'],
      clinica: 'Un esquema razonable en la mujer con útero: estradiol transdérmico en la dosis eficaz más baja, con progesterona micronizada. Sin útero: estrógeno solo. El transdérmico evita el primer paso hepático y es la vía preferida cuando pesa el riesgo trombótico.',
      criterios_dx: 'La decisión del progestágeno no depende del síntoma ni de la dosis: depende de <strong>si hay útero</strong>. Esa es toda la regla.',
      laboratorio: 'No se titula por niveles hormonales. El seguimiento es clínico: síntomas, presión arterial, patrón de sangrado y, si aparece sangrado anormal, estudio endometrial.',
      dx_diferencial: 'El sangrado que aparece bajo tratamiento puede ser esperado en los primeros meses del esquema continuo, pero el que persiste o reaparece después obliga a descartar patología endometrial.',
      tx_medico: 'Revisión anual de la indicación, la dosis y la vía. Si la paciente quiere suspender, el descenso gradual evita el rebote, aunque no previene la recurrencia de los síntomas.',
      tx_farmacologico: 'Progestágenos usados con el estrógeno: acetato de medroxiprogesterona, acetato de noretindrona y <strong>progesterona micronizada</strong>, que es idéntica a la del cuerpo lúteo y puede ser menos trombogénica. El <strong>estrógeno conjugado con bazedoxifeno</strong> es una alternativa en mujeres con útero que no toleran el progestágeno.',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'La dosis correcta es la que controla los síntomas de <strong>esa</strong> mujer. No hay una dosis estándar que sirva para todas, y la más baja que funciona es la meta.',
      criterios_trasplante: 'Ginecología ante sangrado anormal bajo tratamiento o intolerancia al progestágeno.',
      algoritmo: ['¿Tiene útero? Sí: estrógeno más progestágeno', 'No: estrógeno solo', '¿Riesgo trombótico o migraña? Preferir transdérmico', 'Empezar con la dosis eficaz más baja', 'Reevaluar a los 3 meses y luego cada año']
    },
    {
      nombre: 'Los números del riesgo', color: '#4a6fa5',
      definicion: 'La ficha que convierte el miedo en cifras: cuántos eventos de más y de menos hay por cada 10 000 mujeres tratadas durante un año.',
      fisiopatologia: 'Los riesgos y los beneficios no se reparten igual entre los dos esquemas: el progestágeno añadido es el que mueve mama y coronariopatía, mientras el estrógeno solo conserva casi todos los beneficios.',
      epidemiologia: 'En mujeres de 50 a 59 años del WHI, por 10 000 mujeres al año. Con <strong>estrógeno solo</strong>: trombosis venosa profunda <strong>+5</strong>, embolia pulmonar <strong>+3</strong>, y a favor coronariopatía <strong>−11</strong>, ictus <strong>−1</strong>, cáncer de mama <strong>−5</strong>, cáncer colorrectal <strong>−3</strong>, todos los cánceres <strong>−8</strong>, fracturas <strong>−16</strong>, muerte por cualquier causa <strong>−11</strong> y diabetes <strong>−26</strong>. Con <strong>estrógeno más progestágeno</strong>: trombosis venosa profunda <strong>+10</strong>, embolia pulmonar <strong>+6</strong>, coronariopatía <strong>+5</strong>, ictus <strong>+5</strong>, cáncer de mama <strong>+6</strong>, y a favor fracturas <strong>−25</strong>, muerte <strong>−10</strong> y diabetes <strong>−11</strong>. Menos de 10 por 10 000 al año se considera un evento raro.',
      factores_riesgo: ['Edad mayor al inicio', 'Más años desde la menopausia', 'Esquema combinado frente a estrógeno solo', 'Duración prolongada sin reevaluación', 'Vía oral frente a transdérmica, para el riesgo trombótico'],
      clinica: 'La frase que ayuda a la paciente: el aumento del riesgo de cáncer de mama con terapia combinada es <strong>menor a un caso adicional por 1000 mujeres por año</strong>, parecido al que añaden dos copas diarias de alcohol, la obesidad o la inactividad física.',
      criterios_dx: 'Para contarlo bien hay que separar dos cosas: el <strong>riesgo relativo</strong>, que suena enorme, y el <strong>riesgo absoluto</strong>, que es lo que le pasa a la paciente. Las cifras de arriba son absolutas.',
      laboratorio: 'Ninguno predice estos riesgos. No se piden trombofilias de rutina antes de prescribir.',
      dx_diferencial: 'El riesgo atribuible al tratamiento se confunde a menudo con el riesgo basal de la edad, que es el que más pesa en términos absolutos.',
      tx_medico: 'Presentar beneficios y riesgos en la misma escala y en la misma conversación. La calculadora del tema hace exactamente eso.',
      tx_farmacologico: 'Cinco años de estrógeno con progestágeno equivalen a unos <strong>3 casos adicionales de cáncer de mama por 1000 mujeres</strong>. Con estrógeno solo, el WHI mostró menos cáncer de mama que con placebo en este grupo de edad.',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'El riesgo de ictus atribuible en menores de 60 años fue de <strong>5 por 10 000 personas-año</strong> con el esquema combinado, y no alcanzó significación estadística.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Dar siempre cifras absolutas', 'Separar estrógeno solo de combinado', 'Comparar con riesgos cotidianos', 'Revisar la indicación cada año', 'Suspender si la indicación ya no existe'],
      figura: 'balanza-whi'
    },
    {
      nombre: 'Menopausia precoz e insuficiencia ovárica primaria', color: '#2f6b5a',
      definicion: 'La excepción que invierte el razonamiento: aquí la terapia hormonal no es un tratamiento de síntomas, es una <strong>reposición</strong> de lo que esa mujer debería tener por su edad.',
      fisiopatologia: 'La pérdida folicular ocurre décadas antes de lo previsto, por causa genética, autoinmune, iatrogénica o idiopática. El organismo queda expuesto a hipoestrogenismo durante los años en que el hueso, la arteria y el cerebro más dependen del estrógeno.',
      epidemiologia: 'Estas mujeres tienen más fracturas, enfermedad cardiovascular, insuficiencia cardiaca, diabetes, mortalidad global, síntomas vasomotores persistentes, pérdida de fertilidad, síntomas genitourinarios, disfunción sexual, cambios cognitivos y del ánimo, demencia, glaucoma de ángulo abierto y depresión. En la insuficiencia ovárica primaria puede haber <strong>embarazo espontáneo en cerca del 5 %</strong>.',
      factores_riesgo: ['Ooforectomía bilateral antes de la edad habitual de la menopausia', 'Quimioterapia o radioterapia pélvica', 'Síndrome de Turner y premutación del gen FMR1', 'Enfermedad autoinmune, en especial tiroidea y suprarrenal', 'Antecedente familiar'],
      clinica: 'Amenorrea u oligomenorrea antes de los 40 años (insuficiencia ovárica primaria) o menopausia entre los 40 y los 45 años (menopausia temprana), con síntomas de hipoestrogenismo y, a menudo, un diagnóstico que tardó años.',
      criterios_dx: 'Amenorrea de al menos 4 meses antes de los 40 años con <strong>FSH en rango menopáusico en dos determinaciones separadas</strong>, tras descartar embarazo y otras causas. La estadificación de STRAW+10 no se aplica igual en este escenario.',
      laboratorio: 'FSH y estradiol repetidos, prueba de embarazo, tirotropina y anticuerpos tiroideos, cariotipo y premutación FMR1, y anticuerpos suprarrenales según el contexto.',
      dx_diferencial: 'Amenorrea hipotalámica, hiperprolactinemia, síndrome de ovario poliquístico y causas uterinas como el síndrome de Asherman.',
      tx_medico: 'Reposición hormonal <strong>al menos hasta la edad habitual de la menopausia, alrededor de los 52 años</strong>, salvo contraindicación, para tratar síntomas, mejorar la densidad ósea y reducir el riesgo de osteoporosis. Más apoyo de fertilidad y salud emocional, porque el diagnóstico pega fuerte.',
      tx_farmacologico: 'Estrógeno con progestágeno si hay útero, y a dosis <strong>mayores que en la posmenopausia habitual</strong>: las mujeres jóvenes pueden requerirlas para controlar síntomas y proteger el hueso. Los <strong>anticonceptivos orales</strong> son alternativa cuando además se busca anticoncepción, aunque la protección ósea podría ser menor.',
      criterios_uci: 'Ninguno propio; la crisis suprarrenal del síndrome poliglandular es otra entidad y tiene su tema.',
      criterios_tips: 'Los resultados del WHI, obtenidos en mujeres mayores, <strong>no se aplican</strong> a estas pacientes. Negarles la terapia hormonal por ese miedo es el error más común del tema.',
      criterios_trasplante: 'Endocrinología y ginecología; genética ante sospecha de causa hereditaria; medicina reproductiva si desea embarazo; salud mental con frecuencia.',
      algoritmo: ['Amenorrea antes de los 40: pedir FSH y descartar embarazo', 'FSH menopáusica en dos tomas: confirmar', 'Buscar causa: cariotipo, FMR1, autoinmunidad', 'Reponer hormonas hasta los 52 años', 'Anticoncepción si no desea embarazo: puede ocurrir']
    },
    {
      nombre: 'Fármacos no hormonales para los bochornos', color: '#7a5aa8',
      definicion: 'La opción para quien no puede o no quiere hormonas, que es una fracción grande de las pacientes.',
      fisiopatologia: 'Dos mecanismos distintos. Los serotoninérgicos y noradrenérgicos modulan la zona termoneutral de forma indirecta; los antagonistas del receptor de neuroquinina actúan sobre la vía KNDy del hipotálamo, que es el generador del bochorno.',
      epidemiologia: 'En un metaanálisis en red de fármacos no hormonales hecho en <strong>mujeres con cáncer de mama</strong>, el <strong>elinzanetant</strong> ofreció la evidencia más sólida entre los nuevos y la <strong>venlafaxina 75 mg</strong> fue la mejor sostenida entre los convencionales; escitalopram y desvenlafaxina quedaron prometedores pero con menos datos, gabapentina 900 mg como opción en casos seleccionados, y sertralina, bupropión, gabapentina 300 mg y clonidina en último lugar.',
      factores_riesgo: ['Uso de tamoxifeno, que desaconseja los inhibidores potentes de CYP2D6', 'Hepatopatía, por la vigilancia que exigen los antagonistas de neuroquinina', 'Polifarmacia con riesgo serotoninérgico', 'Expectativa de respuesta igual a la hormonal, que lleva al abandono'],
      clinica: 'Son el tratamiento de la mujer con cáncer de mama, con trombosis previa o que simplemente no quiere hormonas. La respuesta es real pero menor que la de la terapia hormonal.',
      criterios_dx: 'No añaden criterios diagnósticos: se indican ante síntomas vasomotores moderados a graves cuando la terapia hormonal está contraindicada, no se desea, o se prefiere evitar.',
      laboratorio: 'Con <strong>fezolinetant</strong> se vigilan las transaminasas, porque hubo elevaciones de alanina-aminotransferasa mayores de 3 veces el límite superior en el <strong>2,1 %</strong> con 45 mg y el <strong>1,3 %</strong> con 30 mg, frente al <strong>0,8 %</strong> con placebo.',
      dx_diferencial: 'Si no hay respuesta a ninguno, conviene volver al diagnóstico: hipertiroidismo, apnea del sueño o ansiedad pueden ser lo que se está tratando mal.',
      tx_medico: 'La terapia cognitivo-conductual y la hipnosis clínica tienen respaldo en la revisión de la guía y se pueden combinar con fármacos.',
      tx_farmacologico: '<strong>Elinzanetant</strong> redujo la frecuencia de bochornos frente a placebo en unos <strong>3 episodios por 24 horas</strong> a las semanas 4 y 12 en los ensayos OASIS 1 y 2. <strong>Fezolinetant</strong> mostró una diferencia global de <strong>−2,51 episodios por 24 horas</strong> con 45 mg frente a placebo, con efectos adversos comparables al placebo. Entre los convencionales, <strong>venlafaxina</strong>, escitalopram, desvenlafaxina y gabapentina.',
      criterios_uci: 'Ninguno. Una elevación de transaminasas con ictericia obliga a suspender y estudiar, no a ingresar por sí misma.',
      criterios_tips: 'En el análisis de seguridad a 52 semanas de fezolinetant <strong>no hubo casos de ley de Hy</strong>, y la mayoría de las elevaciones se resolvieron incluso continuando el tratamiento.',
      criterios_trasplante: 'Oncología cuando la paciente recibe tamoxifeno, por la interacción con los inhibidores de CYP2D6.',
      algoritmo: ['¿Hormonas contraindicadas o rechazadas?', 'Elegir según comorbilidad y costo', 'Con tamoxifeno: evitar inhibidores potentes de CYP2D6', 'Con fezolinetant: vigilar transaminasas', 'Reevaluar a las 4 a 12 semanas']
    },
    {
      nombre: 'El síndrome genitourinario en la superviviente de cáncer de mama', color: '#9a4f6a',
      definicion: 'El escenario más difícil del tema: la mujer a la que el tratamiento oncológico le provocó el síndrome y a la que se le niega el tratamiento que funciona.',
      fisiopatologia: 'La quimioterapia, el tamoxifeno y sobre todo los inhibidores de aromatasa profundizan el hipoestrogenismo genital. El resultado es un síndrome más grave y más precoz que el de la menopausia natural.',
      epidemiologia: 'Pese a su alta prevalencia, muchos oncólogos no advierten a sus pacientes de que el tratamiento del cáncer puede producir problemas genitourinarios. No existe un consenso establecido sobre cómo manejarlo en esta población.',
      factores_riesgo: ['Inhibidores de aromatasa', 'Tamoxifeno', 'Quimioterapia con falla ovárica', 'Menopausia inducida en mujer joven', 'Silencio de la consulta oncológica sobre el tema'],
      clinica: 'Sequedad y dispareunia intensas que llevan a abandonar la vida sexual y, no pocas veces, a abandonar el inhibidor de aromatasa. Es un problema de adherencia oncológica, no solo de calidad de vida.',
      criterios_dx: 'El mismo que en cualquier mujer: síntomas más signos en la exploración. Lo que cambia es la conversación sobre el tratamiento, no el diagnóstico.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Dermatosis vulvares y recurrencia local, que obligan a explorar y, ante lesión sospechosa, biopsiar.',
      tx_medico: 'Por el temor a la recurrencia y a la interferencia con el tratamiento adyuvante, <strong>la única terapia recomendada por defecto en estas pacientes son humectantes y lubricantes</strong>.',
      tx_farmacologico: 'Un metaanálisis reciente sobre supervivientes que usaron estrógenos vaginales <strong>no encontró mayor riesgo de recurrencia</strong> de cáncer de mama, lo que ha abierto la puerta a considerarlos en casos seleccionados. La decisión se toma <strong>con el oncólogo</strong>, no en solitario.',
      criterios_uci: 'Ninguno.',
      criterios_tips: 'Preguntar por estos síntomas en cada visita oncológica cambia dos cosas: la calidad de vida y la probabilidad de que la paciente siga tomando su inhibidor de aromatasa.',
      criterios_trasplante: 'Oncología siempre que se valore estrógeno vaginal; ginecología ante lesión o falta de respuesta.',
      algoritmo: ['Preguntar de forma dirigida en cada visita', 'Empezar por humectantes y lubricantes', 'Sin respuesta: discutir estrógeno vaginal con oncología', 'Documentar la decisión compartida', 'Vigilar la adherencia al tratamiento oncológico']
    },
    {
      nombre: 'Lo que se vende y lo que sostiene la evidencia', color: '#6b4f9a',
      definicion: 'La ficha que separa el producto de la prescripción, porque esta es un área con mucho mercado y poca regulación.',
      fisiopatologia: 'No hay un mecanismo único: lo que une a estos productos es que su promesa va por delante de sus datos.',
      epidemiologia: 'Entre las terapias emergentes para el síndrome genitourinario, los <strong>dispositivos basados en energía</strong> (láser), los tratamientos inyectables y el oxígeno vaginal con ácido hialurónico pueden ser opciones en pacientes seleccionadas, pero la guía señala que <strong>la evidencia todavía es insuficiente</strong>.',
      factores_riesgo: ['Promesa de "hormonas naturales a tu medida"', 'Tratamientos de costo alto sin cobertura', 'Consultas fuera del sistema de salud', 'Miedo a la terapia hormonal aprobada, que empuja a alternativas sin datos'],
      clinica: 'La paciente llega preguntando por hormonas bioidénticas compuestas, por fitoestrógenos o por láser vaginal. La respuesta útil no es un no rotundo, sino explicar qué se sabe de cada uno y qué alternativa sí tiene datos.',
      criterios_dx: 'No aplica.',
      laboratorio: 'La medición de hormonas en saliva o en sangre para "ajustar" dosis compuestas no tiene valor: la terapia hormonal no se titula por niveles.',
      dx_diferencial: 'Antes de probar alternativas, conviene confirmar que el síntoma que se quiere tratar es realmente menopáusico.',
      tx_medico: 'Ofrecer lo que sí funciona: para los síntomas vasomotores, terapia hormonal dentro de la ventana o un no hormonal con datos; para el síndrome genitourinario, humectantes, lubricantes y estrógeno vaginal en dosis baja.',
      tx_farmacologico: 'Las preparaciones hormonales compuestas a medida no tienen la vigilancia de calidad, pureza y dosificación de los productos aprobados, y <strong>la guía no las recomienda</strong> cuando existe una alternativa aprobada equivalente.',
      criterios_uci: 'Ninguno.',
      criterios_tips: 'El mejor antídoto contra el mercado es una explicación clara de riesgos absolutos: muchas pacientes eligen alternativas sin datos porque creen que la terapia aprobada es más peligrosa de lo que es.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Escuchar qué le ofrecieron y por qué le interesa', 'Explicar qué se sabe de ese producto', 'Poner los riesgos absolutos de lo aprobado sobre la mesa', 'Ofrecer la alternativa con datos', 'Dejar la puerta abierta a volver']
    },
    {
      nombre: 'Las cuatro categorías de elegibilidad', color: '#1f6f8b',
      definicion: 'El marco con el que se decide si un método es seguro para una mujer con una enfermedad: no se pregunta "¿puede tomar pastillas?", se busca la casilla.',
      fisiopatologia: 'La lógica del sistema es comparar el riesgo del método con el riesgo del embarazo que evita. Por eso muchas condiciones graves son categoría 1 o 2 para los métodos sin estrógeno: el embarazo sería peor.',
      epidemiologia: 'Las categorías son cuatro. <strong>1</strong>: sin restricción. <strong>2</strong>: las ventajas superan a los riesgos. <strong>3</strong>: los riesgos superan a las ventajas, y el método no suele recomendarse salvo que no haya otro disponible o aceptable, con juicio clínico y seguimiento. <strong>4</strong>: riesgo inaceptable para la salud.',
      factores_riesgo: ['Usar categorías pensadas para otro método', 'Olvidar que inicio y continuación pueden diferir', 'Tratar una categoría 2 como si fuera prohibición', 'Tratar una categoría 3 como si fuera trámite'],
      clinica: 'El ejemplo que ilustra todo el sistema: una mujer que fuma. Si tiene menos de 35 años, los combinados son categoría 2; si tiene 35 o más y fuma menos de 15 cigarrillos al día, categoría 3; y con 35 o más y 15 o más cigarrillos al día, <strong>categoría 4</strong> por riesgo de infarto e ictus.',
      criterios_dx: 'Para usar la tabla hacen falta dos datos y nada más: <strong>la condición</strong> de la paciente y <strong>el método</strong> que se está considerando. La calculadora del tema hace ese cruce.',
      laboratorio: 'El CDC exige muy pocos estudios antes de iniciar: <strong>medir la presión arterial</strong> antes de un combinado y hacer exploración bimanual e inspección cervical antes de colocar un dispositivo intrauterino. Para implante, inyectable y píldora de progestágeno solo, ninguno.',
      dx_diferencial: 'Las clasificaciones del CDC son para Estados Unidos; la <strong>OMS</strong> publica su propia versión, cuya sexta edición actualizó en 2025 las recomendaciones en mujeres que amamantan, el uso repetido de anticoncepción de emergencia en un mismo ciclo, las interacciones con antirretrovirales y el uso con profilaxis preexposición.',
      tx_medico: 'Elegir el método con la paciente, partiendo de lo que ella quiere y descartando después lo que su condición prohíbe. No al revés.',
      tx_farmacologico: 'Los métodos que la tabla ordena: dispositivo de cobre, dispositivo de levonorgestrel, implante, inyectable de depósito, píldora de progestágeno solo y combinados (píldora, parche y anillo).',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'Una condición grave rara vez prohíbe <strong>todos</strong> los métodos: el <strong>dispositivo de cobre es categoría 1 o 2 en casi todo</strong>, y ese es el recurso cuando el estrógeno está vetado.',
      criterios_trasplante: 'Planificación familiar o ginecología para colocación de métodos de larga duración.',
      algoritmo: ['Preguntar qué método quiere', 'Listar sus condiciones médicas', 'Buscar la categoría del par condición-método', '¿Categoría 3 o 4? Ofrecer alternativa', 'Medir la presión si va a usar combinados'],
      figura: 'semaforo-mec'
    },
    {
      nombre: 'Las condiciones que vuelven peligroso el estrógeno', color: '#8c2e3a',
      definicion: 'La lista que el internista debe reconocer sin consultar la tabla, porque son sus propias pacientes.',
      fisiopatologia: 'El etinilestradiol aumenta la síntesis hepática de factores procoagulantes. Sobre un endotelio ya dañado o un estado protrombótico, ese efecto se traduce en infarto, ictus y tromboembolismo.',
      epidemiologia: 'Categoría <strong>4</strong> para combinados: <strong>migraña con aura</strong> a cualquier edad, <strong>presión sistólica de 160 o más o diastólica de 100 o más</strong>, enfermedad vascular, <strong>trombofilia incluido el síndrome antifosfolípido</strong>, antecedente de trombosis con alto riesgo de recurrencia, ictus, cardiopatía isquémica, <strong>cáncer de mama actual</strong>, cirrosis descompensada, tumor hepático maligno, lupus con anticuerpos antifosfolípido positivos o desconocidos, fumar 15 o más cigarrillos al día a partir de los 35 años, menos de 21 días posparto, y cirugía mayor con inmovilización prolongada.',
      factores_riesgo: ['No preguntar por el aura de la migraña', 'Medir mal la presión o no medirla', 'Dar por hecho que el posparto inmediato es seguro', 'Pasar por alto los anticuerpos antifosfolípido en el lupus'],
      clinica: 'La pregunta clave en la mujer con cefalea: <strong>¿ve luces, manchas o pierde parte del campo visual antes del dolor?</strong> El aura cambia la categoría de 2 a 4 y, con ella, la conducta.',
      criterios_dx: 'Son categoría <strong>3</strong> para combinados, es decir, se evitan salvo falta de alternativa: hipertensión controlada, presión de 140 a 159 sobre 90 a 99, fumar menos de 15 cigarrillos al día a partir de los 35 años, antecedente de trombosis con bajo riesgo de recurrencia, trombosis venosa superficial, múltiples factores de riesgo cardiovascular, cirrosis descompensada en métodos de progestágeno, y <strong>fármacos inductores</strong> como fenitoína, carbamazepina, barbitúricos, primidona, topiramato, oxcarbazepina, rifampicina o rifabutina.',
      laboratorio: 'Presión arterial. Ninguna prueba de trombofilia de rutina: la historia personal y familiar es lo que decide.',
      dx_diferencial: 'Migraña sin aura (categoría 2 para combinados) frente a migraña con aura (categoría 4): la diferencia es toda la conducta.',
      tx_medico: 'Cuando el estrógeno está vetado, quedan el <strong>dispositivo de cobre</strong>, el <strong>dispositivo de levonorgestrel</strong>, el <strong>implante</strong>, la <strong>píldora de progestágeno solo</strong> y el <strong>inyectable</strong>, con sus propias categorías.',
      tx_farmacologico: 'Con un fármaco inductor, los combinados y la píldora de progestágeno solo son categoría <strong>3</strong>, el implante <strong>2</strong>, el inyectable <strong>1</strong> y ambos dispositivos intrauterinos <strong>1</strong>: los dispositivos son la respuesta limpia.',
      criterios_uci: 'Un evento trombótico o un ictus bajo anticonceptivo combinado se maneja como cualquier otro, y el método se suspende.',
      criterios_tips: 'Cáncer de mama <strong>actual</strong> es categoría 4 para todos los métodos hormonales; con enfermedad pasada y 5 años sin evidencia de actividad, baja a 3. El dispositivo de cobre sigue siendo categoría 1 en ambos casos.',
      criterios_trasplante: 'Hematología ante trombofilia; neurología ante migraña con aura de novo bajo tratamiento; reumatología en el lupus.',
      algoritmo: ['¿Migraña? Preguntar por el aura', '¿Presión? Medirla antes de prescribir', '¿Trombosis, ictus o infarto previos? Sin estrógeno', '¿Fármaco inductor? Dispositivo intrauterino', '¿Cáncer de mama actual? Solo dispositivo de cobre']
    },
    {
      nombre: 'Iniciar el método hoy mismo', color: '#1f6f8b',
      definicion: 'La duda operativa que más retrasa la anticoncepción: cuándo empezar y cuántos días hace falta otro método encima.',
      fisiopatologia: 'El respaldo depende de cuánto tarda cada método en bloquear la ovulación o en hacer hostil el moco cervical, y de en qué punto del ciclo se inicia.',
      epidemiologia: 'Todos los métodos pueden iniciarse <strong>en cualquier momento</strong> si se tiene razonable certeza de que la mujer no está embarazada. El respaldo necesario cambia según el método: dispositivo de cobre, <strong>ninguno</strong>; dispositivo de levonorgestrel, 7 días si han pasado más de 7 desde el inicio de la regla; implante, 7 días si han pasado más de 5; inyectable, 7 días si han pasado más de 7; combinados, 7 días si han pasado más de 5; píldora de noretindrona o norgestrel, <strong>2 días</strong> si han pasado más de 5; y píldora de drospirenona, 7 días si ha pasado más de 1 día.',
      factores_riesgo: ['Hacer esperar a la paciente "a la siguiente regla"', 'No indicar los días de respaldo', 'Olvidar la anticoncepción de emergencia cuando ya hubo relación', 'Pedir estudios que el CDC no exige'],
      clinica: 'La regla práctica: <strong>hoy se puede empezar casi cualquier método</strong>, y lo único que cambia es si hacen falta 2 o 7 días de condón, o ninguno con el dispositivo de cobre.',
      criterios_dx: 'La "razonable certeza de que no está embarazada" se establece con la historia y, si hace falta, una prueba. Es el único requisito común a todos los métodos.',
      laboratorio: 'Antes de iniciar: <strong>presión arterial</strong> para combinados; <strong>exploración bimanual e inspección cervical</strong> para dispositivos. Para implante, inyectable y píldora de progestágeno solo, nada.',
      dx_diferencial: 'Un sangrado irregular tras el inicio casi siempre es del método y no de una patología, pero el que persiste más allá de los primeros meses se estudia.',
      tx_medico: 'Dar el método el mismo día de la consulta, explicar el respaldo y dejar por escrito qué hacer ante un olvido y cuándo volver.',
      tx_farmacologico: 'Si hubo relación sin protección en los días previos, se valora <strong>anticoncepción de emergencia</strong> antes de iniciar el método, teniendo en cuenta que el acetato de ulipristal interactúa con el inicio inmediato de hormonales.',
      criterios_uci: 'Ninguno.',
      criterios_tips: 'El dispositivo de cobre es el único que protege desde el momento en que se coloca, y es además el método de emergencia más eficaz.',
      criterios_trasplante: 'Planificación familiar para colocación de dispositivos e implantes.',
      algoritmo: ['¿Razonable certeza de no embarazo?', 'Iniciar hoy el método elegido', 'Indicar los días de respaldo que correspondan', '¿Relación sin protección reciente? Valorar emergencia', 'Cita de seguimiento y qué hacer ante un olvido']
    },
    {
      nombre: 'Anticoncepción en la perimenopausia', color: '#b05070',
      definicion: 'La etapa en la que la mujer cree que ya no puede embarazarse y todavía puede, y en la que el método elegido además trata síntomas.',
      fisiopatologia: 'La ovulación se vuelve errática pero no desaparece: en la transición hay ciclos anovulatorios alternados con ovulatorios, y de ahí los embarazos no planeados a los 47 años.',
      epidemiologia: 'La edad por sí sola casi no restringe métodos: a partir de los 40 años los combinados son categoría <strong>2</strong>, y el inyectable de depósito es categoría <strong>2</strong> después de los 45. Los demás siguen en categoría 1.',
      factores_riesgo: ['Creencia de que la edad protege', 'Tabaquismo que ahora sí cambia la categoría de los combinados', 'Hipertensión de nueva aparición', 'Migraña con aura que aparece en la transición'],
      clinica: 'Dos ventajas prácticas: el <strong>dispositivo de levonorgestrel</strong> reduce el sangrado abundante de la transición, y los combinados regulan el ciclo y alivian bochornos. El inconveniente del combinado es que enmascara la menopausia.',
      criterios_dx: 'Cuándo suspender: la referencia habitual es mantener la anticoncepción hasta los <strong>12 meses de amenorrea</strong>; bajo anticonceptivo hormonal esa referencia se pierde, y entonces se usa la edad como criterio práctico.',
      laboratorio: 'La FSH bajo anticonceptivo hormonal <strong>no es interpretable</strong>: no sirve para decidir si ya hay menopausia.',
      dx_diferencial: 'Amenorrea por el propio método frente a menopausia: con el inyectable y el dispositivo de levonorgestrel la amenorrea es esperable y no indica nada.',
      tx_medico: 'Aprovechar el método para resolver dos problemas a la vez: anticoncepción y sangrado abundante, o anticoncepción y síntomas vasomotores.',
      tx_farmacologico: 'Si la mujer usa combinados por síntomas y llega a la edad en que conviene dejarlos, se pasa a <strong>terapia hormonal</strong> (que no es anticonceptiva) o a un método sin estrógeno, según siga o no necesitando anticoncepción.',
      criterios_uci: 'Ninguno propio.',
      criterios_tips: 'Un error frecuente: confundir terapia hormonal de la menopausia con anticoncepción. <strong>La terapia hormonal no previene el embarazo</strong>, y la mujer en transición que la recibe sigue necesitando un método.',
      criterios_trasplante: 'Ginecología si el sangrado abundante no cede con el dispositivo de levonorgestrel.',
      algoritmo: ['¿Sigue necesitando anticoncepción? Casi siempre sí', '¿Sangrado abundante? Dispositivo de levonorgestrel', '¿Bochornos y quiere anticoncepción? Combinado si es elegible', '¿35 años o más y fuma? Nada de estrógeno', 'Suspender a los 12 meses de amenorrea, o por edad']
    },
    {
      nombre: 'Cribado y sangrado posmenopáusico', color: '#4a6fa5',
      definicion: 'Lo que toca revisar en la consulta de una mujer sana de esta edad, y la bandera roja que no admite espera.',
      fisiopatologia: 'En la posmenopausia el endometrio está atrófico y no debe sangrar. Cualquier sangrado indica que algo lo está estimulando o erosionando: atrofia, pólipo, hiperplasia o carcinoma.',
      epidemiologia: 'El cribado oncológico de mama y de cuello uterino, con sus edades, intervalos y criterios de salida, vive en el tema <strong>tamizaje oncológico</strong>; la densitometría y el tratamiento del hueso, en <strong>osteoporosis</strong>. Aquí solo se enlazan para no duplicarlos ni contradecirlos. Lo que sí es propio de esta ficha es el sangrado: en una cohorte de 185 mujeres con cáncer endometrial y sangrado posmenopáusico, el <strong>5,6 %</strong> tenía un endometrio de 4 mm o menos, y el endometrio no se visualizó por completo en el <strong>34 %</strong> de los tumores no endometrioides frente al 9,1 % de los endometrioides.',
      factores_riesgo: ['Obesidad, por la conversión periférica a estrona', 'Terapia con estrógeno sin oposición en mujer con útero', 'Tamoxifeno', 'Diabetes e hipertensión', 'Nuliparidad y menopausia tardía', 'Síndrome de Lynch'],
      clinica: 'Cualquier sangrado después de 12 meses de amenorrea es <strong>sangrado posmenopáusico</strong>, incluido el manchado mínimo, y se estudia. La paciente suele restarle importancia porque "fue poquito".',
      criterios_dx: 'De 2009 a 2026 el estándar fue ultrasonido transvaginal <strong>o</strong> muestra endometrial, con biopsia solo si el endometrio medía más de 4 mm, porque un endometrio bien visualizado de 4 mm o menos tenía un valor predictivo negativo del 99 %. En <strong>abril de 2026 la ACOG cambió</strong> a un abordaje combinado, <strong>ultrasonido más muestra endometrial</strong>, en la mayoría de los sangrados posmenopáusicos: en una cohorte reciente, el 5,6 % de los cánceres tenía 4 mm o menos con el endometrio completamente visualizado, y la visualización fue incompleta en el 34 % de los tumores no endometrioides.',
      laboratorio: 'Biometría hemática si el sangrado fue abundante o repetido. La citología cervical no evalúa el endometrio y no sustituye a la biopsia.',
      dx_diferencial: 'Atrofia endometrial, que es la causa más frecuente; pólipo; hiperplasia con o sin atipia; carcinoma endometrial; y causas no uterinas como atrofia vaginal, uretra o recto, que se distinguen explorando.',
      tx_medico: 'El estudio no se posterga por la edad ni por el uso de terapia hormonal: bajo terapia hormonal, el sangrado esperado de los primeros meses se tolera, pero el que aparece después se estudia igual.',
      tx_farmacologico: 'Si la causa es atrofia, el tratamiento es el del síndrome genitourinario. Si hay hiperplasia o carcinoma, el manejo es ginecológico y oncológico.',
      criterios_uci: 'Sangrado con inestabilidad hemodinámica, que es excepcional en la posmenopausia.',
      criterios_tips: 'Un cribado que sí pertenece a esta consulta y a menudo se olvida: preguntar por violencia de pareja, por consumo de alcohol y por salud sexual, tres cosas que no aparecen en ninguna guía de tamizaje oncológico.',
      criterios_trasplante: 'Ginecología ante todo sangrado posmenopáusico; oncología ginecológica si hay carcinoma.',
      algoritmo: ['¿Sangrado después de 12 meses sin regla? Estudiar', 'Ultrasonido transvaginal y muestra endometrial', 'Endometrio fino no descarta cáncer', 'Muestra insuficiente o sangrado que recurre: histeroscopia', 'Mama, cérvix y hueso: según sus propios temas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La consulta de climaterio se resuelve con cuatro preguntas que se repiten en cada visita: ¿qué síntoma molesta hoy?, ¿sigue siendo válida la indicación del tratamiento?, ¿necesita anticoncepción?, ¿está al día el cribado que le toca por edad?',
    parametros: [
      'Síntomas vasomotores: cuántos al día y cuántos despiertan por la noche',
      'Síntomas genitourinarios, preguntados de forma dirigida porque no se cuentan solos',
      'Presión arterial en cada visita, y siempre antes de prescribir un combinado',
      'Peso, cintura, lípidos y glucosa, que es lo que cambia en la transición',
      'Patrón de sangrado: cualquier sangrado posmenopáusico se estudia',
      'Indicación vigente de la terapia hormonal, revisada al menos una vez al año',
      'Necesidad de anticoncepción hasta los 12 meses de amenorrea',
      'Cribado de mama y de cuello uterino al día, según `tamizaje-oncologico`',
      'Indicación de densitometría según `osteoporosis`, no por estar en menopausia',
      'Con fezolinetant: transaminasas según la pauta del producto'
    ],
    criterios_uci_general: 'Nada del climaterio ingresa a terapia intensiva. Lo que sí es urgente: un evento trombótico o un ictus bajo tratamiento con estrógeno, y un sangrado con repercusión hemodinámica.',
    criterios_tips_general: 'Para cerrar la consulta: la paciente sabe en qué etapa está, cuánto pueden durar los bochornos, qué tratamiento recibe y por qué, qué método anticonceptivo usa y hasta cuándo, y qué sangrado la obliga a volver antes de la cita.',
    criterios_trasplante_general: 'Ginecología ante sangrado anormal, patología uterina o colocación de métodos de larga duración. Oncología ante antecedente de cáncer de mama cuando se valora estrógeno vaginal. Hematología ante trombofilia. Endocrinología ante insuficiencia ovárica primaria. Salud mental cuando el ánimo domina el cuadro.',
    prevencion: '<strong>Lo que se previene en esta etapa no es la menopausia, es lo que viene después.</strong> Pérdida ósea: terapia hormonal dentro de la ventana en quien además tiene síntomas, con calcio, vitamina D, fuerza y, si hay indicación, el tratamiento de `osteoporosis`. Enfermedad cardiovascular: medir y tratar presión, lípidos y glucosa, dejar el tabaco, moverse, dormir; <strong>la terapia hormonal no se usa con este fin</strong>. Cáncer: mama y cuello uterino según `tamizaje-oncologico`, y endometrio protegido con progestágeno en toda mujer con útero que reciba estrógeno. Embarazo no planeado: un método elegido con la tabla de elegibilidad, iniciado el mismo día y mantenido hasta los 12 meses de amenorrea. Y una prevención que no cuesta nada: decirle cuánto va a durar esto, porque la mitad del sufrimiento de la transición es no saber que es transitoria.'
  }
};

export const compCites = {
  'Estadificar la transición': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [2], criterios_trasplante: [1] },
  'Bochornos: cuánto duran y a quién tratar': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [7] },
  'Síndrome genitourinario de la menopausia': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [1, 6], tx_farmacologico: [1, 6], criterios_tips: [6], criterios_trasplante: [6] },
  'Lo que cambia en el corazón y el metabolismo': { definicion: [10], fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [1, 10], criterios_tips: [10], criterios_trasplante: [10] },
  'La ventana de oportunidad': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Cuándo no: contraindicaciones': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 3], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1, 6], tx_farmacologico: [1, 6], criterios_tips: [1], criterios_trasplante: [1] },
  'Cómo se prescribe': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Los números del riesgo': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1] },
  'Menopausia precoz e insuficiencia ovárica primaria': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Fármacos no hormonales para los bochornos': { definicion: [1], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7, 9], clinica: [7], criterios_dx: [1], laboratorio: [9], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [7, 8, 9], criterios_tips: [9], criterios_trasplante: [7] },
  'El síndrome genitourinario en la superviviente de cáncer de mama': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6], criterios_trasplante: [6] },
  'Lo que se vende y lo que sostiene la evidencia': { definicion: [1], epidemiologia: [6], factores_riesgo: [1], clinica: [1, 6], laboratorio: [1], dx_diferencial: [1], tx_medico: [1, 6], tx_farmacologico: [1], criterios_tips: [1] },
  'Las cuatro categorías de elegibilidad': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [4], dx_diferencial: [5], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [4] },
  'Las condiciones que vuelven peligroso el estrógeno': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [4], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Iniciar el método hoy mismo': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4], criterios_tips: [3, 4], criterios_trasplante: [4] },
  'Anticoncepción en la perimenopausia': { definicion: [3], fisiopatologia: [2], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [2, 3], laboratorio: [2], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [1, 3], criterios_tips: [1], criterios_trasplante: [3] },
  'Cribado y sangrado posmenopáusico': { definicion: [11], fisiopatologia: [11], epidemiologia: [11], factores_riesgo: [11], clinica: [11], criterios_dx: [11], laboratorio: [11], dx_diferencial: [11], tx_medico: [11], tx_farmacologico: [6, 11], criterios_uci: [11], criterios_trasplante: [11] }
};

export const estigmasTitulo = 'Pistas en la consulta';
export const estigmas = [
  { s: 'Mujer de 50 años con ciclos irregulares y una FSH pedida', p: 'La prueba sobraba', desc: 'Después de los 45 el diagnóstico es clínico y retrospectivo.' },
  { s: 'Bochornos que despiertan dos veces por noche desde hace 4 años', p: 'Dentro de la ventana, tratar', desc: 'La mediana del síntoma es 7,4 años, no unos meses.' },
  { s: 'Dispareunia que nadie preguntó en tres consultas', p: 'Síndrome genitourinario', desc: 'No mejora solo: progresa y recae al suspender.' },
  { s: 'Mujer de 64 años que quiere empezar hormonas "para sentirse mejor"', p: 'Fuera de la ventana', desc: 'Más de 10 años de menopausia invierte el balance.' },
  { s: 'Estrógeno sin progestágeno en mujer con útero', p: 'Endometrio desprotegido', desc: 'Hiperplasia y cáncer endometrial: el progestágeno no es opcional.' },
  { s: 'Migraña con destellos antes del dolor y píldora combinada', p: 'Categoría 4', desc: 'El aura cambia la conducta por completo.' },
  { s: '38 años, 20 cigarrillos al día y anticonceptivo combinado', p: 'Categoría 4 a los 35', desc: 'Infarto e ictus: cambiar a un método sin estrógeno.' },
  { s: 'Manchado una vez, dos años después de la última regla', p: 'Estudiar siempre', desc: 'Un endometrio fino ya no descarta cáncer.' }
];

export const escalaRefs = {
  'Etapa de la transición según STRAW+10 (calculadora disponible)': [2],
  'Elegibilidad anticonceptiva US MEC 2024 (calculadora disponible)': [3],
  '¿Terapia hormonal? La ventana (calculadora disponible)': [1],
  'Riesgo absoluto de la terapia hormonal (calculadora disponible)': [1],
  'Inicio de un método anticonceptivo (calculadora disponible)': [4]
};
export const escalaCalc = {
  'Etapa de la transición según STRAW+10 (calculadora disponible)': 'etapaSTRAW',
  'Elegibilidad anticonceptiva US MEC 2024 (calculadora disponible)': 'elegibilidadMEC',
  '¿Terapia hormonal? La ventana (calculadora disponible)': 'ventanaTH',
  'Riesgo absoluto de la terapia hormonal (calculadora disponible)': 'riesgoTHAbsoluto',
  'Inicio de un método anticonceptivo (calculadora disponible)': 'inicioMetodo'
};

export const compGroups = [
  { title: 'La transición', items: ['Estadificar la transición', 'Bochornos: cuánto duran y a quién tratar', 'Síndrome genitourinario de la menopausia', 'Lo que cambia en el corazón y el metabolismo'] },
  { title: 'Terapia hormonal', items: ['La ventana de oportunidad', 'Cuándo no: contraindicaciones', 'Cómo se prescribe', 'Los números del riesgo', 'Menopausia precoz e insuficiencia ovárica primaria'] },
  { title: 'Sin hormonas', items: ['Fármacos no hormonales para los bochornos', 'El síndrome genitourinario en la superviviente de cáncer de mama', 'Lo que se vende y lo que sostiene la evidencia'] },
  { title: 'Anticoncepción', items: ['Las cuatro categorías de elegibilidad', 'Las condiciones que vuelven peligroso el estrógeno', 'Iniciar el método hoy mismo', 'Anticoncepción en la perimenopausia'] },
  { title: 'Cribado', items: ['Cribado y sangrado posmenopáusico'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cinco bloques: nombrar la etapa y sus síntomas, decidir la terapia hormonal con sus números absolutos, qué ofrecer cuando las hormonas no son opción, elegir anticoncepción con la tabla de elegibilidad, y el cribado que toca a esta edad con la bandera roja que no espera.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la consulta',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'A quién derivar',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita de control',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El estudio de esta consulta es breve a propósito: después de los 45 años la menopausia no se diagnostica con pruebas, y el daño de pedirlas es tratar una cifra en vez de un síntoma. Lo que sí se mide es la presión antes de un anticonceptivo combinado, la tirotropina ante un cuadro que puede ser tiroideo, y el endometrio ante un sangrado que no debería existir.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué se estudia' },
  { id: 'clasificacion', label: 'Las etapas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'La consulta' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Mujer de 40 a 60 años en la consulta', color: '#b05070', target: 'definicion' },
  branches: [
    {
      title: 'Tiene bochornos que molestan',
      sub: 'La pregunta es la ventana, no el síntoma',
      color: '#2f6b5a',
      target: 'La ventana de oportunidad',
      leaves: [
        { title: 'Menor de 60 o menos de 10 años de menopausia', sub: 'Terapia hormonal si no hay contraindicación', target: 'Cómo se prescribe' },
        { title: 'Fuera de la ventana o contraindicada', sub: 'Elinzanetant, fezolinetant, venlafaxina', target: 'Fármacos no hormonales para los bochornos' },
        { title: 'Dar cifras absolutas, no relativas', sub: 'Eventos por 10 000 mujeres al año', target: 'Los números del riesgo' }
      ]
    },
    {
      title: 'Tiene síntomas genitourinarios',
      sub: 'Progresa y recae: es crónico',
      color: '#9a4f6a',
      target: 'Síndrome genitourinario de la menopausia',
      leaves: [
        { title: 'Leves', sub: 'Humectantes y lubricantes', target: 'Síndrome genitourinario de la menopausia' },
        { title: 'Moderados a graves', sub: 'Estrógeno vaginal en dosis baja', target: 'Síndrome genitourinario de la menopausia' },
        { title: 'Superviviente de cáncer de mama', sub: 'Decidir con el oncólogo', target: 'El síndrome genitourinario en la superviviente de cáncer de mama' }
      ]
    },
    {
      title: 'Necesita anticoncepción',
      sub: 'Primero lo que quiere, luego lo que puede',
      color: '#1f6f8b',
      target: 'Las cuatro categorías de elegibilidad',
      leaves: [
        { title: 'Buscar la casilla condición-método', sub: 'Categoría 4 es riesgo inaceptable', target: 'Las condiciones que vuelven peligroso el estrógeno' },
        { title: 'Iniciar el mismo día', sub: '2 o 7 días de respaldo, según el método', target: 'Iniciar el método hoy mismo' },
        { title: 'En la transición', sub: 'Hasta los 12 meses de amenorrea', target: 'Anticoncepción en la perimenopausia' }
      ]
    },
    {
      title: 'Viene sana, a revisión',
      sub: 'Lo que toca por edad, y la bandera roja',
      color: '#4a6fa5',
      target: 'Cribado y sangrado posmenopáusico',
      leaves: [
        { title: 'Cualquier sangrado posmenopáusico', sub: 'Ultrasonido y muestra endometrial', target: 'Cribado y sangrado posmenopáusico' },
        { title: 'Riesgo cardiometabólico', sub: 'Es cuando más cambia', target: 'Lo que cambia en el corazón y el metabolismo' },
        { title: 'Menos de 45 años con amenorrea', sub: 'FSH en dos tomas: puede ser insuficiencia ovárica', target: 'Menopausia precoz e insuficiencia ovárica primaria' }
      ]
    }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [2, 4], no_invasivos: [2, 6, 11], imagen: [6, 11] };
export const clasificacionCite = [2];
export const seguimientoCite = [1, 3, 4];
export const figurasDefinicion = ['escalera-straw'];
export const figurasClasificacion = ['ventana-oportunidad'];

export const figuras = {
  'escalera-straw': {
    titulo: 'Las etapas de STRAW+10, y qué marca cada una',
    fuente: 'Criterios de la estadificación STRAW+10. La etapa 0 es la última menstruación, reconocida 12 meses después.',
    html: `<svg viewBox="0 0 470 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <text x="8" y="16" font-size="11" font-weight="700" fill="var(--ink)">De los ciclos regulares a la posmenopausia</text>
  <line x1="18" y1="92" x2="452" y2="92" stroke="var(--line)" stroke-width="2"/>
  <rect x="18" y="62" width="96" height="30" rx="4" fill="#2f6b5a" opacity="0.18"/>
  <rect x="114" y="62" width="96" height="30" rx="4" fill="#2f6b5a" opacity="0.32"/>
  <rect x="210" y="62" width="76" height="30" rx="4" fill="#b05070" opacity="0.3"/>
  <rect x="290" y="62" width="86" height="30" rx="4" fill="#4a6fa5" opacity="0.28"/>
  <rect x="376" y="62" width="76" height="30" rx="4" fill="#4a6fa5" opacity="0.16"/>
  <text x="66" y="81" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Etapa −3</text>
  <text x="162" y="81" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Etapa −2</text>
  <text x="248" y="81" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Etapa −1</text>
  <text x="333" y="81" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Etapa +1</text>
  <text x="414" y="81" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Etapa +2</text>
  <text x="66" y="54" font-size="9" text-anchor="middle" fill="var(--ink-dim)">Reproductiva tardía</text>
  <text x="162" y="54" font-size="9" text-anchor="middle" fill="var(--ink-dim)">Transición temprana</text>
  <text x="248" y="54" font-size="9" text-anchor="middle" fill="var(--ink-dim)">Transición tardía</text>
  <text x="333" y="54" font-size="9" text-anchor="middle" fill="var(--ink-dim)">Posmenopausia temprana</text>
  <text x="414" y="54" font-size="9" text-anchor="middle" fill="var(--ink-dim)">Tardía</text>
  <line x1="288" y1="36" x2="288" y2="118" stroke="#b05070" stroke-width="2"/>
  <circle cx="288" cy="92" r="5" fill="#b05070"/>
  <text x="288" y="32" font-size="10" font-weight="700" text-anchor="middle" fill="var(--ink)">Última menstruación</text>
  <text x="66" y="112" font-size="9" text-anchor="middle" fill="var(--ink)">Ciclos regulares</text>
  <text x="162" y="112" font-size="9" text-anchor="middle" fill="var(--ink)">Varían 7 días o más</text>
  <text x="248" y="112" font-size="9" text-anchor="middle" fill="var(--ink)">60 días sin regla</text>
  <text x="333" y="112" font-size="9" text-anchor="middle" fill="var(--ink)">+1a, +1b, +1c</text>
  <text x="414" y="112" font-size="9" text-anchor="middle" fill="var(--ink)">Atrofia</text>
  <line x1="18" y1="140" x2="452" y2="140" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="18" y="158" font-size="10" font-weight="700" fill="var(--ink)">Lo que decide la conducta</text>
  <text x="18" y="176" font-size="9.5" fill="var(--ink)">· Variación de 7 días o más entre ciclos consecutivos → transición temprana</text>
  <text x="18" y="192" font-size="9.5" fill="var(--ink)">· Amenorrea de 60 días o más → transición tardía, FSH mayor de 25 UI/L</text>
  <text x="18" y="208" font-size="9.5" fill="var(--ink)">· 12 meses sin regla → menopausia, y el diagnóstico siempre es hacia atrás</text>
  <text x="18" y="224" font-size="9.5" fill="var(--ink)">· Los bochornos aparecen sobre todo en la transición tardía y duran 7,4 años</text>
  <text x="18" y="240" font-size="9.5" fill="var(--ink-dim)">· Se aplica sin importar edad, etnia, peso ni estilo de vida</text>
</svg>`
  },
  'ventana-oportunidad': {
    titulo: 'La ventana: el balance cambia con el tiempo, no con el síntoma',
    fuente: 'Recomendación de la NAMS 2022: menor de 60 años o dentro de los 10 años del inicio de la menopausia.',
    html: `<svg viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <text x="8" y="16" font-size="11" font-weight="700" fill="var(--ink)">Años desde el inicio de la menopausia</text>
  <rect x="60" y="34" width="190" height="54" rx="5" fill="#2f6b5a" opacity="0.22"/>
  <rect x="250" y="34" width="190" height="54" rx="5" fill="#8c2e3a" opacity="0.2"/>
  <text x="155" y="56" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">Balance favorable</text>
  <text x="155" y="74" font-size="9.5" text-anchor="middle" fill="var(--ink)">Menor de 60 años o menos de 10 años</text>
  <text x="345" y="56" font-size="11" font-weight="700" text-anchor="middle" fill="var(--ink)">Balance desfavorable</text>
  <text x="345" y="74" font-size="9.5" text-anchor="middle" fill="var(--ink)">60 años o más, o más de 10 años</text>
  <line x1="60" y1="104" x2="440" y2="104" stroke="var(--line)" stroke-width="2"/>
  <line x1="250" y1="96" x2="250" y2="112" stroke="var(--ink)" stroke-width="2"/>
  <text x="60" y="124" font-size="9" fill="var(--ink-dim)">0</text>
  <text x="246" y="124" font-size="9" font-weight="700" fill="var(--ink)">10 años</text>
  <text x="424" y="124" font-size="9" fill="var(--ink-dim)">20</text>
  <text x="8" y="150" font-size="10" font-weight="700" fill="var(--ink)">Dentro de la ventana</text>
  <text x="8" y="166" font-size="9.5" fill="var(--ink)">· Síntomas vasomotores molestos: tratamiento de primera línea</text>
  <text x="8" y="181" font-size="9.5" fill="var(--ink)">· Prevención de pérdida ósea, con las cifras de riesgo sobre la mesa</text>
  <text x="8" y="202" font-size="10" font-weight="700" fill="var(--ink)">Fuera de la ventana</text>
  <text x="8" y="218" font-size="9.5" fill="var(--ink)">· Iniciarla después de los 65: 23 casos de demencia más por 10 000 al año</text>
</svg>`
  },
  'balanza-whi': {
    titulo: 'Eventos por 10 000 mujeres al año, de 50 a 59 años',
    fuente: 'Diferencia entre el grupo tratado y el placebo en el WHI, con estrógeno conjugado más medroxiprogesterona. Menos de 10 por 10 000 al año es un evento raro.',
    html: `<svg viewBox="0 0 460 290" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <text x="8" y="16" font-size="11" font-weight="700" fill="var(--ink)">Estrógeno + progestágeno: lo que sube y lo que baja</text>
  <line x1="178" y1="30" x2="178" y2="258" stroke="var(--line)" stroke-width="1.5"/>
  <text x="196" y="42" font-size="9" fill="var(--ink-dim)">Más eventos →</text>
  <text x="160" y="42" font-size="9" text-anchor="end" fill="var(--ink-dim)">← Menos eventos</text>
  <rect x="178" y="52" width="60" height="15" fill="#8c2e3a" opacity="0.75"/>
  <text x="174" y="64" font-size="9.5" text-anchor="end" fill="var(--ink)">Trombosis venosa</text>
  <text x="244" y="64" font-size="9.5" font-weight="700" fill="var(--ink)">+10</text>
  <rect x="178" y="74" width="36" height="15" fill="#8c2e3a" opacity="0.75"/>
  <text x="174" y="86" font-size="9.5" text-anchor="end" fill="var(--ink)">Embolia pulmonar</text>
  <text x="220" y="86" font-size="9.5" font-weight="700" fill="var(--ink)">+6</text>
  <rect x="178" y="96" width="36" height="15" fill="#8c2e3a" opacity="0.75"/>
  <text x="174" y="108" font-size="9.5" text-anchor="end" fill="var(--ink)">Cáncer de mama</text>
  <text x="220" y="108" font-size="9.5" font-weight="700" fill="var(--ink)">+6</text>
  <rect x="178" y="118" width="30" height="15" fill="#8c2e3a" opacity="0.75"/>
  <text x="174" y="130" font-size="9.5" text-anchor="end" fill="var(--ink)">Coronariopatía</text>
  <text x="214" y="130" font-size="9.5" font-weight="700" fill="var(--ink)">+5</text>
  <rect x="178" y="140" width="30" height="15" fill="#8c2e3a" opacity="0.75"/>
  <text x="174" y="152" font-size="9.5" text-anchor="end" fill="var(--ink)">Ictus</text>
  <text x="214" y="152" font-size="9.5" font-weight="700" fill="var(--ink)">+5</text>
  <rect x="28" y="168" width="150" height="15" fill="#2f6b5a" opacity="0.8"/>
  <text x="184" y="180" font-size="9.5" fill="var(--ink)">Fracturas</text>
  <text x="24" y="180" font-size="9.5" font-weight="700" text-anchor="end" fill="var(--ink)">−25</text>
  <rect x="112" y="190" width="66" height="15" fill="#2f6b5a" opacity="0.8"/>
  <text x="184" y="202" font-size="9.5" fill="var(--ink)">Diabetes</text>
  <text x="108" y="202" font-size="9.5" font-weight="700" text-anchor="end" fill="var(--ink)">−11</text>
  <rect x="118" y="212" width="60" height="15" fill="#2f6b5a" opacity="0.8"/>
  <text x="184" y="224" font-size="9.5" fill="var(--ink)">Muerte por cualquier causa</text>
  <text x="114" y="224" font-size="9.5" font-weight="700" text-anchor="end" fill="var(--ink)">−10</text>
  <line x1="238" y1="30" x2="238" y2="258" stroke="var(--ink-dim)" stroke-width="1" stroke-dasharray="4 3" opacity="0.65"/>
  <text x="242" y="246" font-size="8.5" fill="var(--ink-dim)">10 por 10 000: umbral de evento raro</text>
  <text x="8" y="276" font-size="9.5" fill="var(--ink)">Con estrógeno solo cambia el signo: mama −5, coronariopatía −11, diabetes −26, fracturas −16.</text>
</svg>`
  },
  'semaforo-mec': {
    titulo: 'Las cuatro categorías de elegibilidad anticonceptiva',
    fuente: 'Definiciones del US MEC 2024 (CDC). Los ejemplos corresponden a anticonceptivos combinados.',
    html: `<svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <rect x="10" y="12" width="440" height="48" rx="6" fill="#2f6b5a" opacity="0.2"/>
  <circle cx="34" cy="36" r="13" fill="#2f6b5a"/>
  <text x="34" y="41" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">1</text>
  <text x="58" y="31" font-size="10.5" font-weight="700" fill="var(--ink)">Sin restricción para usar el método</text>
  <text x="58" y="48" font-size="9.5" fill="var(--ink)">Epilepsia sin fármaco inductor · dispositivo de cobre en casi todo</text>
  <rect x="10" y="68" width="440" height="48" rx="6" fill="#7a8f3a" opacity="0.22"/>
  <circle cx="34" cy="92" r="13" fill="#7a8f3a"/>
  <text x="34" y="97" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">2</text>
  <text x="58" y="87" font-size="10.5" font-weight="700" fill="var(--ink)">Las ventajas superan a los riesgos</text>
  <text x="58" y="104" font-size="9.5" fill="var(--ink)">Migraña sin aura · obesidad · fumar antes de los 35 · 40 años o más</text>
  <rect x="10" y="124" width="440" height="48" rx="6" fill="#c07a2a" opacity="0.24"/>
  <circle cx="34" cy="148" r="13" fill="#c07a2a"/>
  <text x="34" y="153" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">3</text>
  <text x="58" y="143" font-size="10.5" font-weight="700" fill="var(--ink)">Los riesgos superan a las ventajas: evitar salvo que no haya otra opción</text>
  <text x="58" y="160" font-size="9.5" fill="var(--ink)">Hipertensión controlada · fumar menos de 15 al día desde los 35 · inductores</text>
  <rect x="10" y="180" width="440" height="50" rx="6" fill="#8c2e3a" opacity="0.24"/>
  <circle cx="34" cy="205" r="13" fill="#8c2e3a"/>
  <text x="34" y="210" font-size="14" font-weight="700" text-anchor="middle" fill="#ffffff">4</text>
  <text x="58" y="199" font-size="10.5" font-weight="700" fill="var(--ink)">Riesgo inaceptable para la salud</text>
  <text x="58" y="216" font-size="9.5" fill="var(--ink)">Migraña con aura · presión 160/100 o más · trombofilia · cáncer de mama actual</text>
</svg>`
  }
};
