// topics/laberintitis/content.js - Laberintitis: vértigo y sordera a la vez, del oído o del cerebro.
//
// Alcance: el paciente con vértigo continuo Y sordera nueva. Se enlaza, sin repetirlo, con vertigo-sindrome-vestibular
//   (HINTS, maniobras, Ménière, migraña), otorrinolaringologia-basica (otitis, sordera súbita sin vértigo, dosis del corticoide),
//   infecciones-herpesvirus (zóster), infecciones-transmision-sexual (sífilis) y meningoencefalitis-infecciosa.
//
// Fuentes: [1] criterios de neuritis, [2] cohorte de laberintitis idiopática, [3] y [4] causa vascular, [5] a [7] vértigo agudo,
//   [8] sordera súbita 2026, [9] a [12] otitis con daño del oído interno, [13] a [15] meningitis y osificación, [16] zóster,
//   [17] y [18] sífilis, [19] fístula, [20] y [21] autoinmune y Cogan, [22] fármacos, [23] y [24] rehabilitación, [25] mareo persistente.
//
// Avisos de lectura:
//   - No hay criterios internacionales de laberintitis: los que se escriben son los que propuso y usó [2].
//   - Punción lumbar en la otosífilis: [17] recoge la norma de 2015 (a todos); [18], de 2021, no la recomienda si es aislada y con
//     exploración normal. Se sigue [18], igual que infecciones-transmision-sexual.
//   - Pronóstico de [2]: centro de referencia, visto en promedio 8 meses después; sobrestima las secuelas, y así se dice.
//   - Corticoide: no hay ensayos en la laberintitis. Se apoya en la sordera súbita [8] y en la neuritis [5] [24]; [6] lo juzga incierto.
//   - Corticoide por el tímpano en la otitis: [10] no halló diferencia, pero no es aleatorizado.
export const meta = {
  id: 'laberintitis',
  titulo: 'Laberintitis',
  accent: '#2e5a6b'
};

export const definicionText = `<p style="margin:0 0 14px;">La laberintitis es la inflamación del oído interno. Daña a la vez el <strong>equilibrio</strong> y la <strong>audición</strong>: la persona tiene vértigo que dura días y deja de oír bien de un lado. Si solo hay vértigo y oye igual, el nombre es <strong>neuritis vestibular</strong>.</p>
<p style="margin:0 0 14px;">Mucha gente llama «laberintitis» a cualquier mareo. Ese uso es un riesgo: el oído interno recibe sangre de una arteria del cerebelo, y un <strong>ictus</strong> puede empezar igual, con vértigo y sordera, y con la resonancia todavía normal.</p>
<p style="margin:0;">La regla del tema: <strong>vértigo con sordera nueva es un ictus hasta que se descarta</strong>. Después se busca una causa que cambia el tratamiento: otitis, meningitis, zóster o sífilis. Solo al final se le llama idiopática.</p>`;
export const definicionCite = [1, 2, 3, 5];

export const bibliografia = [
  'Strupp M, Bisdorff A, Furman J, Hornibrook J, Jahn K, Maire R, et al. Acute unilateral vestibulopathy/vestibular neuritis: diagnostic criteria. J Vestib Res. 2022;32(5):389-406. doi:10.3233/VES-220201',
  'Oussoren FK, Schermer TR, Bruintjes TD, van Leeuwen RB. Idiopathic labyrinthitis: symptoms, clinical characteristics, and prognosis. J Int Adv Otol. 2023;19(6):478-484. doi:10.5152/iao.2023.231096',
  'Kim HA, Lee H. Recent advances in understanding audiovestibular loss of a vascular cause. J Stroke. 2017;19(1):61-66. doi:10.5853/jos.2016.00857',
  'Kim SH, Kim H, Lee SU, Park E, Cho BH, Cho KH, et al. Bilaterally positive head-impulse tests can differentiate AICA infarction from labyrinthitis. Front Neurol. 2024;15:1448989. doi:10.3389/fneur.2024.1448989',
  'Tarnutzer AA, Kerkeni H, Diener S, Kalla R, Candreia C, Piantanida R, et al. Diagnosis and treatment of vertigo and dizziness: interdisciplinary guidance paper for clinical practice. HNO. 2025;73(Suppl 3):357-369. doi:10.1007/s00106-025-01599-z',
  'Vanni S, Vannucchi P, Pecci R, Pepe G, Paciaroni M, Pavellini A, et al. Consensus paper on the management of acute isolated vertigo in the emergency department. Intern Emerg Med. 2024;19(5):1181-1202. doi:10.1007/s11739-024-03664-x',
  'Baloh RW. Vestibular neuritis. N Engl J Med. 2003;348(11):1027-1032. doi:10.1056/NEJMcp021154',
  'Bahmad F Jr, Hamerschmidt R, Tsuji RK, Castilho AM, Sampaio ALL, Rangel D, et al. Clinical practice guideline: sudden hearing loss - the Brazilian taskforce (ABORL/SBO) 2026. Braz J Otorhinolaryngol. 2026;93(1):101903. doi:10.1016/j.bjorl.2026.101903',
  'Schmutzler L, Santer M, Dejaco D, Hofauer B, Schmutzhard J. Komplikationen der akuten Otitis media. HNO. 2026;74(8):554-562. doi:10.1007/s00106-026-01788-4',
  'Fischer HT, Keller F, Schmit C, Theurl F, Santer M, Hils A, et al. Does local steroid therapy improve outcomes in acute otitis media with serous labyrinthitis? A retrospective analysis. Eur Arch Otorhinolaryngol. 2026;283(12):7915-7928. doi:10.1007/s00405-026-10616-y',
  'Dogan S, Huber AM, Röösli C. Treatment of acute otitis media with inner ear involvement in adults. J Clin Med. 2023;12(24):7590. doi:10.3390/jcm12247590',
  "Maranhão AS, Godofredo VR, Penido Nde O. Suppurative labyrinthitis associated with otitis media: 26 years' experience. Braz J Otorhinolaryngol. 2016;82(1):82-87. doi:10.1016/j.bjorl.2014.12.012",
  'Jensen ES, Cayé-Thomasen P, Bodilsen J, Nielsen H, Friis-Hansen L, Christensen T, et al. Hearing loss in bacterial meningitis revisited: evolution and recovery. Open Forum Infect Dis. 2023;10(3):ofad056. doi:10.1093/ofid/ofad056',
  'Kamkari N, Chari D. Labyrinthitis ossificans in a post-splenectomy patient with meningitis: a case report and review of literature. Cureus. 2023;15(2):e34555. doi:10.7759/cureus.34555',
  'Altuntaş OM, Özkan B, Bajin D, Sennaroğlu G, Sennaroğlu L. Long-term outcome of cochlear implantation in post-meningitic deafness. J Int Adv Otol. 2021;17(6):500-507. doi:10.5152/iao.2021.21105',
  'Gross GE, Eisert L, Doerr HW, Fickenscher H, Knuf M, Maier P, et al. S2k-Leitlinie zur Diagnostik und Therapie des Zoster und der Postzosterneuralgie. GMS Infect Dis. 2020;8:Doc01. doi:10.3205/id000045',
  'Ramchandani MS, Litvack JR, Marra CM. Otosyphilis: a review of the literature. Sex Transm Dis. 2020;47(5):296-300. doi:10.1097/OLQ.0000000000001155',
  'Workowski KA, Bachmann LH, Chan PA, Johnston CM, Muzny CA, Park I, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1',
  'Sarna B, Abouzari M, Merna C, Jamshidi S, Saber T, Djalilian HR. Perilymphatic fistula: a review of classification, etiology, diagnosis, and treatment. Front Neurol. 2020;11:1046. doi:10.3389/fneur.2020.01046',
  'Diaz-Menindez M, Chindris AM, Mead-Harvey C, Li Y, Butendieck RR Jr, Chirila RM, et al. Autoimmune inner ear disease from a rheumatologic perspective. Diagnostics (Basel). 2025;15(13):1577. doi:10.3390/diagnostics15131577',
  'Mohseni MM. Acute limb ischemia in Cogan syndrome. Am J Case Rep. 2022;23:e935929. doi:10.12659/AJCR.935929',
  'Steyger PS. Mechanisms of ototoxicity and otoprotection. Otolaryngol Clin North Am. 2021;54(6):1101-1115. doi:10.1016/j.otc.2021.08.007',
  'Hall CD, Herdman SJ, Whitney SL, Anson ER, Carender WJ, Hoppes CW, et al. Vestibular rehabilitation for peripheral vestibular hypofunction: an updated clinical practice guideline from the Academy of Neurologic Physical Therapy of the American Physical Therapy Association. J Neurol Phys Ther. 2022;46(2):118-177. doi:10.1097/NPT.0000000000000382',
  'Hidayati HB, Imania HAN, Octaviana DS, Kurniawan RB, Wungu CDK, Rida Ariarini NN, et al. Vestibular rehabilitation therapy and corticosteroids for vestibular neuritis: a systematic review and meta-analysis of randomized controlled trials. Medicina (Kaunas). 2022;58(9):1221. doi:10.3390/medicina58091221',
  'Staab JP, Eckhardt-Henn A, Horii A, Jacob R, Strupp M, Brandt T, et al. Diagnostic criteria for persistent postural-perceptual dizziness (PPPD): consensus document of the committee for the Classification of Vestibular Disorders of the Bárány Society. J Vestib Res. 2017;27(4):191-208. doi:10.3233/VES-170622'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Apunta al oído',
      tituloB: 'Apunta al cerebro, o no espera',
      compensada: 'Persona joven con catarro reciente. Zumbido y oído lleno. Camina con ayuda y se va hacia un lado. El nistagmo bate siempre hacia el mismo lado. Otoscopia con otitis o vesículas que explican el cuadro.',
      descompensada: 'No puede sentarse ni caminar. Visión doble, habla arrastrada, cara o brazo débil. Nistagmo vertical o que cambia de dirección. Dolor de nuca o de cabeza nuevo e intenso. Varios factores de riesgo vascular. Fiebre con rigidez de nuca. Cara paralizada. Sordera en los dos oídos.'
    },
    laboratorio: [
      { prueba: 'Glucosa y signos vitales', utilidad: 'Antes que nada: una glucosa baja, una arritmia o una presión muy alta también marean.' },
      { prueba: 'Serología de sífilis', utilidad: 'En toda sordera nueva, súbita o que fluctúa. Prueba treponémica y no treponémica.' },
      { prueba: 'VIH', utilidad: 'Con serología de sífilis positiva o zóster del oído.' },
      { prueba: 'Punción lumbar y hemocultivos', utilidad: 'Fiebre con rigidez de nuca, confusión o cefalea intensa.' },
      { prueba: 'Serología viral', utilidad: 'No se pide: no demuestra que el virus sea la causa.' }
    ],
    no_invasivos: [
      { metodo: 'Otoscopia', interpretacion: 'Pus, perforación, masa blanquecina de colesteatoma o vesículas: la causa puede estar a la vista.', cutoff: 'En todos' },
      { metodo: 'Diapasón', interpretacion: 'Weber hacia el oído sano con Rinne positivo: daño neurosensorial. Hacia el oído enfermo: líquido o cerumen.', cutoff: 'En todos, el mismo día' },
      { metodo: 'Marcha, nistagmo e impulso cefálico', interpretacion: 'Se hacen como en el tema de Vértigo. La sordera nueva convierte un HINTS tranquilizador en sospechoso.', cutoff: 'Un solo dato central basta' },
      { metodo: 'Audiometría', interpretacion: 'Mide el daño y sirve para comparar.', cutoff: 'Caída de 30 dB o más en 3 frecuencias seguidas' },
      { metodo: 'Video del impulso cefálico y pruebas calóricas', interpretacion: 'Demuestran la pérdida de función. Alterado en los dos lados con sordera de uno: pensar en ictus.', cutoff: 'Calóricas: diferencia de 22 a 25 % o más' }
    ],
    imagen: [
      { modalidad: 'Resonancia de encéfalo con difusión y angiorresonancia', hallazgos: 'Ante vértigo con sordera nueva sin causa evidente en el oído. Puede ser normal en las primeras 24 a 48 horas: si la sospecha sigue, se repite.' },
      { modalidad: 'Resonancia de oído interno con contraste', hallazgos: 'Realce del laberinto en la fase aguda. Descarta un schwannoma. Normal no excluye la laberintitis.' },
      { modalidad: 'Tomografía de peñasco', hallazgos: 'Colesteatoma, erosión del canal lateral, fractura, aire en el laberinto y osificación.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por <strong>de dónde viene el daño</strong>. Del oído medio: serosa, si pasan toxinas, o purulenta, si entran bacterias. De las meninges: casi siempre en los dos oídos. De la sangre o de un nervio: sífilis y zóster. Del sistema inmune: primaria o con Cogan. Sin causa: idiopática. Y siempre al lado, la que no es del oído: el <strong>infarto de la arteria cerebelosa anteroinferior</strong>.',
    escalas: [
      { nombre: 'Vértigo y sordera: ¿a dónde va este paciente? (calculadora disponible)', componentes: 'Duración · audición · datos centrales · riesgo vascular · oído', formula: 'Un dato central o la sordera sin causa visible: ruta de ictus.', interpretacion: 'Da la causa que hay que descartar primero y dónde atender.' },
      { nombre: 'Audiometría: ¿es una sordera súbita? (calculadora disponible)', componentes: 'Umbral por vía ósea de cada oído en 6 frecuencias', formula: '30 dB o más de diferencia en 3 frecuencias seguidas.', interpretacion: 'Compara con el oído sano si no hay un estudio previo.' },
      { nombre: 'Otitis con vértigo o sordera: gravedad (calculadora disponible)', componentes: 'Grado de sordera · vértigo · colesteatoma · signos de extensión', formula: 'Sordera profunda, colesteatoma o extensión: tratar como purulenta.', interpretacion: 'Decide antibiótico, drenaje, imagen y prisa.' },
      { nombre: 'Rehabilitación vestibular: plan por etapa (calculadora disponible)', componentes: 'Semanas de evolución · un lado o dos · sedantes', formula: 'Aguda: 2 semanas. Subaguda: hasta 3 meses. Crónica: más de 3 meses.', interpretacion: 'Minutos al día, duración y qué lo frena.' },
      { nombre: 'Criterios propuestos de laberintitis idiopática', componentes: 'Vértigo agudo · sordera súbita · nistagmo o pérdida vestibular medida · sin causa', formula: 'Los cuatro.', interpretacion: 'Propuesta de un grupo; no hay criterios internacionales.' },
      { nombre: 'Criterios de neuritis vestibular (Bárány 2022)', componentes: 'Vértigo de 24 horas o más · nistagmo periférico · pérdida vestibular de un lado · sin datos centrales ni auditivos', formula: 'Todos.', interpretacion: 'La sordera nueva la excluye.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Primer contacto: vértigo con sordera nueva', color: '#2e5a6b',
      figura: 'camino',
      definicion: 'Vértigo continuo de horas a días con pérdida de audición que antes no estaba. Es una urgencia, aunque el paciente se vea bien.',
      clinica: 'Tres preguntas: ¿cuánto dura cada episodio?, ¿desde cuándo oye menos?, ¿qué más le pasa? Hay que preguntar por la audición y probarla: el vértigo es tan intenso que el paciente no siempre la menciona.',
      criterios_dx: 'Confirmar que el vértigo es continuo y que la sordera es neurosensorial con el diapasón. Después, marcha, nistagmo, pares craneales y otoscopia. La sordera nueva de un oído, sin causa visible, se toma como señal de ictus.',
      imagen: 'Resonancia con difusión y vasos. La tomografía simple normal no descarta un ictus de fosa posterior.',
      dx_diferencial: 'Crisis que se repiten y duran de 20 minutos a 12 horas, con sordera que va y viene: Ménière. Segundos al girar en la cama: vértigo posicional. Tapón de cerumen que coincide con una neuritis.',
      tx_medico: 'Vía venosa, control del vómito y evitar caídas. Un sedante vestibular no debe retrasar la exploración.',
      criterios_uci: 'Cualquier dato neurológico, no poder caminar, varios factores de riesgo vascular o fiebre con rigidez de nuca.',
      criterios_tips: 'No escribir «laberintitis» en el alta sin haber probado la audición y la marcha.',
      criterios_trasplante: 'Unidad de ictus si no hay causa en el oído. Otorrinolaringología el mismo día si la hay.',
      algoritmo: ['¿Continuo o por crisis?', 'Diapasón y otoscopia', 'Marcha, nistagmo y pares craneales', '¿Dato central o riesgo vascular? Ictus', '¿Otitis, vesículas o nuca rígida?', 'Sífilis y audiometría en todos']
    },
    {
      nombre: 'Ictus que se disfraza de laberintitis', color: '#8c2e3a',
      figura: 'arteria',
      definicion: 'Infarto en el territorio de la arteria cerebelosa anteroinferior. De ella sale casi siempre la arteria del oído interno, que no tiene repuesto.',
      epidemiologia: 'En una serie de 82 infartos de este territorio, 60 % tuvo pérdida auditiva y vestibular a la vez. En otra de 28, más de la mitad llegó solo con vértigo y sordera, sin otro déficit.',
      factores_riesgo: ['Edad avanzada', 'Hipertensión', 'Diabetes', 'Tabaquismo', 'Fibrilación auricular', 'Ictus previo', 'Estrechez de la arteria basilar'],
      clinica: 'Inicio brusco. De 8 a 31 % tuvo vértigo, sordera o zumbido pasajeros en los días o semanas previos. Después pueden aparecer cara débil, visión doble, torpeza de un lado o pérdida de sensibilidad.',
      criterios_dx: 'Vértigo y sordera agudos con cualquier dato central, o con varios factores de riesgo vascular. El impulso cefálico puede salir alterado, como en el oído, porque el laberinto también se infarta: no tranquiliza. Alterado en los dos lados apoya el ictus.',
      imagen: 'Resonancia con difusión y angiorresonancia, mirando la basilar. Fue falsamente negativa al inicio en 14 % de una serie. Con sospecha alta, repetir.',
      dx_diferencial: 'Una persona joven con catarro previo, zumbido y oído lleno orienta a laberintitis, pero no la demuestra.',
      tx_medico: 'Se maneja como ictus de fosa posterior desde el primer minuto. La ventana, los criterios y los fármacos están en el tema de Enfermedad cerebrovascular.',
      criterios_uci: 'Todo caso sospechoso: unidad de ictus. El edema del cerebelo puede comprimir el tronco en los días siguientes.',
      criterios_tips: 'No descartar por una resonancia normal en las primeras horas.',
      seguimiento_ambulatorio: 'Prevención secundaria del ictus, audiometría y rehabilitación.',
      algoritmo: ['Hora de inicio', 'Déficit y marcha', 'Riesgo vascular', 'Resonancia y vasos', '¿Normal y sospecha alta? Repetir', 'Unidad de ictus']
    },
    {
      nombre: 'Laberintitis idiopática', color: '#2f6673',
      definicion: 'Vértigo agudo y sordera de un lado sin causa demostrada. Antes se le decía viral, pero el virus casi nunca se identifica.',
      epidemiologia: 'Es rara: 96 personas con sordera y vértigo a la vez en 16 años de un centro de mareo, 0,39 % de sus pacientes. De ellas, 61 fueron idiopáticas.',
      clinica: 'Vértigo que dura de horas a días y luego deja inestabilidad. Sordera desde leve hasta profunda, en promedio 58 dB. Zumbido y oído lleno. Sin fiebre ni otitis.',
      criterios_dx: 'Se propone exigir cuatro cosas: vértigo agudo; sordera neurosensorial de 30 dB o más en 3 frecuencias seguidas, en 72 horas; nistagmo horizontal con torsión o pérdida vestibular medida; y ninguna otra causa.',
      laboratorio: 'Sífilis en todos. Lo demás, según el cuadro. No pedir serologías virales.',
      imagen: 'Resonancia en todos: descarta ictus y schwannoma.',
      dx_diferencial: 'Ictus, primer ataque de Ménière, otosífilis, zóster sin vesículas, fístula y enfermedad autoinmune.',
      tx_medico: 'Reposo solo mientras vomita. Después, moverse y empezar la rehabilitación. Audiometría para decidir y comparar.',
      tx_farmacologico: 'No hay ensayos en la laberintitis. Descartado el ictus y la infección, la sordera se trata como sordera súbita: prednisolona 1 mg/kg al día, tope de 60 mg, de 10 a 14 días, mejor en las primeras 2 semanas. Para el vértigo, un antiemético o dimenhidrinato 50 mg cada 4 a 8 horas, 2 o 3 días como máximo.',
      tx_intervencionista: 'Corticoide a través del tímpano al inicio, como rescate o si el sistémico está contraindicado.',
      criterios_tips: 'Sin antiviral, vasodilatadores ni trombolíticos. Sin sedantes por semanas: frenan la recuperación.',
      seguimiento_ambulatorio: 'Audiometría al terminar el corticoide y de nuevo entre los 2 y los 6 meses.',
      pronostico: 'Reservado. En un centro de referencia, 5 años después, 72 % seguía con problemas de equilibrio y solo 1 de cada 5 notó que oía mejor. Allí llegan los casos más graves, así que en la consulta general puede ser mejor.',
      algoritmo: ['Descartar ictus', 'Otoscopia normal y sífilis negativa', 'Audiometría', 'Corticoide pronto', 'Sedante 2 o 3 días', 'Rehabilitación']
    },
    {
      nombre: 'Laberintitis serosa por otitis media', color: '#3f6b52',
      figura: 'otitis',
      definicion: 'Las toxinas de una otitis media aguda pasan al oído interno por las ventanas. No hay bacterias dentro del laberinto, y por eso suele revertir.',
      clinica: 'Otitis con dolor y, además, vértigo, zumbido o una sordera mayor de lo que explica el líquido. El vértigo es variable: en una serie de 112 lo tuvo cerca de un tercio, y la sordera era mayor en ellos.',
      criterios_dx: 'Otitis media aguda con sordera neurosensorial en la audiometría: la vía ósea está baja, no solo la aérea. El diapasón puede engañar, porque se suman las dos pérdidas.',
      laboratorio: 'Cultivo del líquido del oído si se drena. Biometría y proteína C reactiva como apoyo.',
      imagen: 'Tomografía de peñasco si no mejora, si hay signos de extensión o si se sospecha colesteatoma.',
      dx_diferencial: 'Laberintitis purulenta: vértigo más intenso y sordera profunda. Otitis con líquido y vértigo posicional aparte.',
      tx_medico: 'Ingreso y valoración por otorrinolaringología el mismo día. Audiometrías seriadas.',
      tx_farmacologico: 'Antibiótico. En la serie de 112 adultos, amoxicilina con clavulanato de 7 a 14 días, junto con corticoide sistémico. La revisión de 2026 prefiere la vía intravenosa. El corticoide a través del tímpano no mostró ventaja, en un estudio sin sorteo.',
      tx_intervencionista: 'Drenar el oído medio con una incisión del tímpano, con o sin tubo, si no mejora pronto. Cirugía de la mastoides si progresa.',
      criterios_uci: 'Sordera que empeora, vértigo que aumenta, cara paralizada, cefalea intensa o nuca rígida.',
      criterios_tips: 'No atribuir el vértigo a «la fiebre» ni la sordera a «el líquido» sin audiometría.',
      pronostico: 'De 58 a 72 % recuperó la audición por completo.',
      algoritmo: ['Otitis con vértigo o sordera', 'Audiometría con vía ósea', '¿Signos de extensión?', 'Antibiótico', 'Drenaje', 'Repetir la audiometría']
    },
    {
      nombre: 'Laberintitis purulenta', color: '#8a4a2e',
      figura: 'otitis',
      definicion: 'Bacterias dentro del laberinto. Llegan desde una otitis aguda o por el hueso que erosiona un colesteatoma. Destruye la audición.',
      epidemiologia: 'Rara. En una serie de 14 casos en 26 años, 6 tenían colesteatoma, y todos menos uno tenían otra complicación: fístula del laberinto, meningitis, parálisis facial, mastoiditis o absceso.',
      factores_riesgo: ['Colesteatoma', 'Otitis crónica', 'Diabetes', 'Defensas bajas', 'Vasculitis con ANCA'],
      clinica: 'Vértigo muy intenso, vómito, nistagmo y sordera profunda en horas, en un oído que supura o duele. El vértigo puede faltar: en esa serie lo tuvo 71 %.',
      criterios_dx: 'Clínico: infección del oído medio con sordera neurosensorial intensa y vértigo. La resonancia con contraste lo confirma. Hay que buscar siempre la meningitis.',
      laboratorio: 'Hemocultivos y cultivo del pus. Punción lumbar si hay cefalea intensa, confusión o rigidez de nuca.',
      imagen: 'Tomografía de peñasco: colesteatoma y erosión del canal lateral. Resonancia: realce del laberinto y absceso.',
      tx_medico: 'Hospital y otorrinolaringología hoy.',
      tx_farmacologico: 'Antibiótico intravenoso de amplio espectro, ajustado al cultivo. En la serie, todos recibieron además corticoide sistémico. Si hay meningitis, mandan las dosis y el orden de su tema.',
      tx_intervencionista: 'Drenaje del oído medio. Mastoidectomía si no responde o si progresa, y cirugía del colesteatoma.',
      criterios_uci: 'Todo caso.',
      criterios_tips: 'No lavar el oído. No mandar a casa con gotas a quien tiene vértigo y supuración crónica.',
      criterios_trasplante: 'Centro con otología y neurocirugía si hay absceso, fístula o meningitis.',
      seguimiento_ambulatorio: 'Audiometría temprana. Audífono o implante coclear antes de que el hueso cierre la cóclea.',
      pronostico: '57 % quedó sin audición en ese oído, y el resto con pérdida importante.',
      algoritmo: ['Oído que supura y vértigo', 'Nuca, cara y conciencia', 'Cultivos y antibiótico', 'Tomografía y resonancia', 'Drenaje o cirugía', 'Audiometría temprana']
    },
    {
      nombre: 'Meningitis, sordera y osificación', color: '#5a3a7a',
      figura: 'osificacion',
      definicion: 'En la meningitis bacteriana la infección pasa del líquido cefalorraquídeo a la cóclea. La inflamación deja fibrosis y luego hueso.',
      epidemiologia: 'En adultos tratados con dexametasona, 57 % tenía sordera al alta y 61 % a los 60 días. La del neumococo es la más grave y la más duradera.',
      factores_riesgo: ['Streptococcus pneumoniae', 'Otitis media', 'Falta de bazo'],
      clinica: 'El paciente está confundido y no se queja. La familia nota después que no contesta o que se cae. Puede afectar los dos oídos.',
      criterios_dx: 'Audiometría antes del alta en toda meningitis bacteriana, y otra a los 60 días. Si no puede cooperar, emisiones otoacústicas o potenciales auditivos.',
      laboratorio: 'El de la meningitis. El germen ayuda a prever el daño: neumococo, riesgo alto.',
      imagen: 'Con sordera grave, resonancia y tomografía de oído interno sin demora. La osificación puede empezar 3 a 4 semanas después de la meningitis.',
      tx_medico: 'La audición cambia sobre todo en los primeros 3 días, así que la única oportunidad es tratar la meningitis pronto.',
      tx_farmacologico: 'Dexametasona con el antibiótico, según el tema de Meningitis. Reduce el daño, pero no lo evita. No hay un fármaco que revierta la osificación.',
      tx_intervencionista: 'Implante coclear pronto si la sordera es profunda. En una serie, la mitad ya tenía osificación; aun así, casi todos los que la tenían parcial se pudieron implantar.',
      criterios_uci: 'Sordera profunda después de una meningitis: otorrinolaringología esta semana, no en 3 meses.',
      criterios_tips: 'No atribuir la falta de respuesta solo a la confusión.',
      seguimiento_ambulatorio: 'Audiometría a los 60 días y rehabilitación del equilibrio. Vacuna contra neumococo según su esquema.',
      pronostico: 'La sordera por neumococo suele ser permanente.',
      algoritmo: ['Meningitis bacteriana', 'Dexametasona y antibiótico', 'Audiometría antes del alta', '¿Grave? Imagen del oído', 'Implante sin demora', 'Repetir a los 60 días']
    },
    {
      nombre: 'Zóster del oído con vértigo', color: '#6b5a2e',
      definicion: 'El virus varicela-zóster afecta los nervios facial y vestibulococlear. Con parálisis facial se llama síndrome de Ramsay Hunt.',
      clinica: 'Dolor de oído que quema, vesículas en el pabellón o el conducto, vértigo, sordera y cara paralizada. El dolor y el vértigo pueden ir antes que las vesículas, o las vesículas pueden faltar.',
      criterios_dx: 'Clínico. Si hay duda, PCR de una vesícula. Revisar los demás pares craneales.',
      laboratorio: 'PCR de la lesión en casos dudosos. Creatinina antes del aciclovir. VIH si es joven o el cuadro es grave.',
      dx_diferencial: 'Parálisis de Bell, otitis externa necrosante, ictus y laberintitis purulenta.',
      tx_medico: 'Proteger el ojo que no cierra. Audiometría. Otorrinolaringología y neurología.',
      tx_farmacologico: 'Aciclovir intravenoso con corticoide, y después antiviral oral por 1 a 2 semanas. Es opinión de expertos: no hay ensayos. Las dosis están en el tema de Infecciones por herpesvirus.',
      criterios_uci: 'Confusión, rigidez de nuca o varios pares craneales afectados.',
      criterios_tips: 'No dar el corticoide solo: sin antiviral favorece al virus.',
      pronostico: 'La cara se recupera peor que en la parálisis de Bell.',
      algoritmo: ['Dolor de oído y vértigo', 'Buscar vesículas y mirar la cara', 'Antiviral y corticoide hoy', 'Proteger el ojo', 'Audiometría', 'Rehabilitación']
    },
    {
      nombre: 'Otosífilis', color: '#7a4a2e',
      definicion: 'La sífilis puede dañar el oído interno en cualquier etapa. Es una causa de sordera que tiene cura.',
      epidemiologia: 'En una serie de 85 personas, 90 % tuvo sordera, 73 % zumbido y 53 % vértigo.',
      factores_riesgo: ['Sífilis reciente o sin tratar', 'VIH', 'Pareja con sífilis'],
      clinica: 'Sordera de uno o de los dos oídos, súbita o que avanza en semanas, con zumbido o vértigo. Imita a Ménière. Buscar erupción en palmas, ojo rojo y pares craneales.',
      criterios_dx: 'Sordera neurosensorial sin otra causa en una persona con sífilis activa. Una prueba treponémica positiva sola no basta: puede ser una sífilis ya tratada en alguien con sordera por ruido o por edad.',
      laboratorio: 'Prueba treponémica y no treponémica con título. VIH. Punción lumbar solo si hay otros datos neurológicos: si el oído es lo único afectado y la exploración es normal, no se recomienda.',
      dx_diferencial: 'Ménière, schwannoma, enfermedad autoinmune, Cogan e ictus.',
      tx_medico: 'Tratar sin esperar la punción. Audiometría antes y después. Avisar y estudiar a las parejas.',
      tx_farmacologico: 'Como neurosífilis: penicilina G cristalina 18 a 24 millones de unidades al día, intravenosa, de 10 a 14 días. El corticoide se usa a menudo, pero no ha demostrado beneficio.',
      criterios_uci: 'Sordera que progresa en días, visión borrosa o datos de meningitis: ingreso hoy.',
      criterios_tips: 'No tratar con penicilina benzatínica sola.',
      criterios_trasplante: 'Infectología y otorrinolaringología.',
      seguimiento_ambulatorio: 'Título no treponémico según la etapa. Audiometría al terminar.',
      algoritmo: ['Sordera nueva', 'Prueba treponémica y no treponémica', '¿Sífilis activa?', 'VIH, ojo y nervios', 'Penicilina intravenosa', 'Parejas']
    },
    {
      nombre: 'Neuritis vestibular: el mismo vértigo sin sordera', color: '#4a7a5c',
      figura: 'cuatro',
      definicion: 'Pérdida brusca de la función vestibular de un lado, con la audición intacta. La causa más probable es la reactivación del herpes simple tipo 1.',
      epidemiologia: 'De 3,5 a 15,5 casos por 100 000 personas al año. Es más frecuente entre los 30 y los 60 años.',
      clinica: 'Vértigo que crece en horas, intenso por 1 a 3 días, con vómito. Camina, pero se va hacia el lado enfermo. Oye igual que antes.',
      criterios_dx: 'Vértigo de 24 horas o más, nistagmo que bate siempre al mismo lado y aumenta sin fijar la vista, pérdida vestibular del lado contrario al que bate, y ningún dato central, auditivo ni de otitis.',
      dx_diferencial: 'Si hay sordera o zumbido nuevos ya no es neuritis: volver a la primera ficha.',
      tx_medico: 'Rehabilitación en cuanto cede el vómito. El HINTS completo y el resto del manejo están en el tema de Vértigo.',
      tx_farmacologico: 'Corticoide: se puede considerar, según las enfermedades del paciente. En ensayos mejoró antes las pruebas del laberinto, pero al año no hubo diferencia con la rehabilitación. Sedante vestibular por 2 o 3 días.',
      criterios_tips: 'No dar antiviral. No pedir serologías virales.',
      seguimiento_ambulatorio: 'Un vértigo posicional puede aparecer después: se resuelve con maniobras.',
      algoritmo: ['Vértigo de más de 24 horas', '¿Oye igual?', 'HINTS', 'Sedante 2 o 3 días', 'Rehabilitación', '¿Vuelve por segundos? Maniobra']
    },
    {
      nombre: 'Fístula perilinfática', color: '#3d5a73',
      definicion: 'Una rotura entre el oído interno y el medio deja salir líquido. Se sospecha por lo que pasó justo antes.',
      factores_riesgo: ['Golpe en la cabeza', 'Buceo o vuelo', 'Esfuerzo, estornudo o sonarse con fuerza', 'Hisopo o cirugía del oído'],
      clinica: 'Sordera, oído lleno, zumbido o vértigo inmediatamente después del suceso. Empeora con el esfuerzo, la tos o los cambios de presión.',
      criterios_dx: 'Síntomas del oído interno justo después de un trauma o un cambio de presión. Se confirma al ver la fuga y mejorar con el cierre, o con un marcador de perilinfa donde existe.',
      imagen: 'Tomografía de peñasco: fractura o aire dentro del laberinto.',
      dx_diferencial: 'Contusión del laberinto, vértigo posicional después de un golpe y Ménière.',
      tx_medico: 'Evitar todo lo que suba la presión: esfuerzos, sonarse, volar o bucear. Laxante si hay estreñimiento.',
      tx_intervencionista: 'Con causa conocida, cierre quirúrgico pronto. Sin causa conocida, primero reposo y cirugía si falla.',
      criterios_uci: 'Trauma con sordera o vértigo: tomografía y otorrinolaringología hoy. Salida de líquido claro: pensar en fuga de líquido cefalorraquídeo.',
      criterios_tips: 'No lavar el oído ni soplar por la nariz tapada.',
      algoritmo: ['¿Qué pasó justo antes?', 'Otoscopia y diapasón', 'Tomografía', 'Reposo', 'Otorrinolaringología hoy', 'Cierre']
    },
    {
      nombre: 'Causa autoinmune y síndrome de Cogan', color: '#a83a5a',
      definicion: 'Las defensas atacan el oído interno. Puede ser la única enfermedad o parte de una vasculitis.',
      epidemiologia: 'En una serie de 31 personas, la edad media fue de 48 años y 80 % tenía síntomas desde hacía semanas o meses.',
      clinica: 'Sordera que avanza en semanas o meses y puede fluctuar. Suele empezar en un oído y pasar al otro. Con ojo rojo doloroso y molestia con la luz: Cogan. Preguntar por fiebre, piel, nariz, cartílago de la oreja, orina y dolor de brazos al usarlos.',
      criterios_dx: 'Sordera neurosensorial progresiva, sin otra causa, que mejora con corticoide. En Cogan se suma inflamación de la córnea, y los dos datos aparecen en general con menos de 2 años de diferencia.',
      laboratorio: 'Sífilis primero, porque imita a Cogan. Después biometría, proteína C reactiva, creatinina, orina, ANA y ANCA según el cuadro. No hay un anticuerpo que lo confirme.',
      imagen: 'Resonancia para descartar tumor. En Cogan, vigilar la aorta: se inflama hasta en 10 %.',
      dx_diferencial: 'Otosífilis, Ménière en los dos lados, granulomatosis con poliangeítis, policondritis recidivante y síndrome de Susac.',
      tx_medico: 'Reumatología y otorrinolaringología juntas, con audiometrías seriadas.',
      tx_farmacologico: 'Prednisona hasta 1 mg/kg al día, con descenso en semanas o meses. La mejoría llega en el primer mes; si no se mantiene, se agrega un ahorrador. El metotrexato fue el más usado en la serie, y mejoraron 11 de 17.',
      tx_intervencionista: 'Corticoide a través del tímpano. Implante coclear si la sordera es profunda.',
      criterios_uci: 'Sordera que cae en días, ojo rojo con baja de visión, o una extremidad fría o sin pulso.',
      criterios_tips: 'No mantener solo corticoide por meses.',
      algoritmo: ['Sordera que avanza en semanas', 'Sífilis', '¿Ojo rojo? Cogan', 'Orina y ANCA', 'Prednisona', 'Ahorrador']
    },
    {
      nombre: 'Daño del oído por fármacos', color: '#5a6b2e',
      definicion: 'Los aminoglucósidos dañan la audición y el equilibrio; el cisplatino, sobre todo la audición.',
      factores_riesgo: ['Dosis acumulada', 'Creatinina alta', 'Edad avanzada', 'Diurético de asa o vancomicina al mismo tiempo', 'Variantes A1555G o C1494T del ADN mitocondrial'],
      clinica: 'A menudo no hay vértigo, porque se dañan los dos lados a la vez. El paciente dice que camina como borracho, que empeora a oscuras y que las letras saltan al andar.',
      criterios_dx: 'Exposición más sordera en los dos oídos, o impulso cefálico alterado en ambos lados. La audiometría puede ser normal si solo se dañó el equilibrio.',
      laboratorio: 'Creatinina y niveles del aminoglucósido.',
      dx_diferencial: 'Neuropatía, ictus cerebeloso y falta de vitamina B1 en el paciente hospitalizado que no camina.',
      tx_medico: 'Suspender o cambiar el fármaco si hay alternativa. Rehabilitación vestibular.',
      criterios_tips: 'No sumar otro fármaco tóxico para el oído. No descartar el daño porque no hay vértigo.',
      seguimiento_ambulatorio: 'Preguntar por audición y marcha en cada visita durante el tratamiento. Audiometría antes y durante los ciclos largos.',
      algoritmo: ['¿Aminoglucósido o cisplatino?', 'Marcha e impulso cefálico', 'Creatinina y niveles', 'Suspender o cambiar', 'Audiometría', 'Rehabilitación']
    },
    {
      nombre: 'Después del ataque: rehabilitación y secuelas', color: '#4a5a7a',
      figura: 'rehab',
      definicion: 'El laberinto dañado se recupera poco. Lo que mejora al paciente es que el cerebro aprende a compensar, y para eso necesita movimiento.',
      clinica: 'Inestabilidad al girar, letras que saltan al caminar, miedo a caerse. Preguntar qué dejó de hacer: evitar el movimiento prolonga el mareo.',
      criterios_dx: 'Separar cuatro problemas: compensación incompleta; vértigo posicional, con crisis de segundos; mareo perceptual persistente, con síntomas casi todos los días por 3 meses o más, que empeora de pie, al moverse y con imágenes en movimiento; y sordera sin rehabilitar.',
      tx_medico: 'Rehabilitación vestibular con un fisioterapeuta, mejor en las 2 primeras semanas. Ejercicios de fijar la vista mientras mueve la cabeza, al menos 3 veces al día y 12 minutos en total. Equilibrio y marcha.',
      tx_farmacologico: 'Retirar los sedantes vestibulares: por mucho tiempo empeoran la recuperación. No hay fármaco útil en la fase crónica.',
      criterios_uci: 'Sordera o vértigo nuevos después de haber mejorado: empezar de cero, con el ictus en primer lugar.',
      criterios_tips: 'No recetar reposo. No repetir imágenes si la exploración no cambió.',
      criterios_trasplante: 'Audiología si queda sordera: audífono, sistema CROS o implante. Salud mental si hay miedo o evitación.',
      seguimiento_ambulatorio: 'Revisar a las 2 semanas, al mes y a los 3 meses. Conducir y trabajar en alturas, solo cuando gire la cabeza sin perder la estabilidad.',
      pronostico: 'La mayoría mejora en semanas, aunque el laberinto no se recupere.',
      algoritmo: ['Quitar sedantes', 'Ejercicios desde los primeros días', '¿Crisis de segundos? Maniobra', 'Audiometría y audífono', '¿Más de 3 meses? Mareo persistente', 'Regreso gradual']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Escribe en la nota la hora de inicio, cómo oye cada oído, si camina y qué dirección tiene el nistagmo. Repite esos cuatro datos cada día: un cambio obliga a volver a pensar en el cerebro.',
    parametros: [
      'Marcha, pares craneales y habla cada turno en las primeras 72 horas',
      'Audición de cada oído, cada día, con diapasón o con voz baja',
      'Temperatura, nuca y conciencia si hay otitis',
      'Glucosa y presión con el corticoide',
      'Creatinina con aciclovir o aminoglucósido',
      'Fecha de inicio y de suspensión del sedante vestibular'
    ],
    criterios_uci_general: 'Déficit neurológico, marcha imposible, somnolencia, cefalea que aumenta, fiebre con nuca rígida, cara paralizada o sordera que empeora.',
    criterios_tips_general: 'No dar el alta con «laberintitis» sin diapasón, marcha y otoscopia. No confiar en una tomografía normal. No dejar un sedante vestibular más de 3 días.',
    criterios_trasplante_general: 'Hoy: ictus, otitis con daño del oído interno, trauma, sordera súbita. Esta semana: sordera después de meningitis. En semanas: sordera progresiva en los dos oídos, mareo que no mejora.',
    prevencion: '<strong>Vacunas:</strong> neumococo, meningococo y zóster según su esquema. <strong>Otitis crónica:</strong> operar el colesteatoma antes de que erosione. <strong>Fármacos:</strong> niveles y dosis por función renal con aminoglucósidos. <strong>Sífilis:</strong> preguntar por la audición en toda infección nueva.'
  }
};

export const compCites = {
  'Primer contacto: vértigo con sordera nueva': { criterios_dx: [3, 5], imagen: [5], tx_medico: [5], criterios_uci: [5], criterios_trasplante: [5] },
  'Ictus que se disfraza de laberintitis': { definicion: [3], epidemiologia: [3, 4], factores_riesgo: [3, 4], clinica: [3], criterios_dx: [3, 4, 5], imagen: [3, 4], dx_diferencial: [3, 4] },
  'Laberintitis idiopática': { definicion: [2], epidemiologia: [2], clinica: [2, 4], criterios_dx: [2], laboratorio: [7, 17], imagen: [8], tx_farmacologico: [5, 7, 8], tx_intervencionista: [8], criterios_tips: [5, 8], pronostico: [2] },
  'Laberintitis serosa por otitis media': { definicion: [9, 10], clinica: [10, 11], criterios_dx: [10], laboratorio: [9], dx_diferencial: [9, 12], tx_medico: [9], tx_farmacologico: [9, 10, 11], tx_intervencionista: [9, 11], pronostico: [11] },
  'Laberintitis purulenta': { definicion: [9, 12], epidemiologia: [12], factores_riesgo: [12], clinica: [12], criterios_dx: [12], laboratorio: [9], imagen: [12], tx_farmacologico: [9, 12], tx_intervencionista: [9], seguimiento_ambulatorio: [9], pronostico: [12] },
  'Meningitis, sordera y osificación': { definicion: [13, 14], epidemiologia: [13], factores_riesgo: [13, 14], criterios_dx: [13], laboratorio: [13], imagen: [13, 14], tx_medico: [13], tx_farmacologico: [13], tx_intervencionista: [14, 15], pronostico: [13] },
  'Zóster del oído con vértigo': { definicion: [16], clinica: [1, 16], criterios_dx: [16], laboratorio: [16], tx_medico: [16], tx_farmacologico: [16], criterios_tips: [16] },
  'Otosífilis': { definicion: [17], epidemiologia: [17], clinica: [17], criterios_dx: [17], laboratorio: [17, 18], dx_diferencial: [17], tx_medico: [17], tx_farmacologico: [17, 18] },
  'Neuritis vestibular: el mismo vértigo sin sordera': { definicion: [1], epidemiologia: [1], clinica: [1, 7], criterios_dx: [1], dx_diferencial: [1], tx_medico: [23], tx_farmacologico: [5, 24], criterios_tips: [7], seguimiento_ambulatorio: [1, 7] },
  'Fístula perilinfática': { definicion: [19], factores_riesgo: [19], clinica: [7, 19], criterios_dx: [19], imagen: [19], tx_medico: [19], tx_intervencionista: [19] },
  'Causa autoinmune y síndrome de Cogan': { epidemiologia: [20], clinica: [20, 21], criterios_dx: [20, 21], laboratorio: [20], imagen: [20, 21], dx_diferencial: [20, 21], tx_medico: [20], tx_farmacologico: [20], tx_intervencionista: [20] },
  'Daño del oído por fármacos': { definicion: [22], factores_riesgo: [22], criterios_dx: [22], laboratorio: [22], tx_medico: [22], criterios_tips: [22] },
  'Después del ataque: rehabilitación y secuelas': { definicion: [7], clinica: [2, 25], criterios_dx: [1, 25], tx_medico: [23], tx_farmacologico: [23], pronostico: [7] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Desde ayer todo gira y de este oído no oigo», en una persona con hipertensión y diabetes', p: 'Ictus', desc: 'Unidad de ictus. Una resonancia normal en las primeras horas no lo descarta.' },
  { s: '«Me dijeron que es laberintitis, pero oigo bien»', p: 'Neuritis u otro vértigo', desc: 'Medir cuánto dura cada episodio y volver a explorar.' },
  { s: '«Me dolía el oído y ahora vomito y todo gira»', p: 'Otitis que llegó al oído interno', desc: 'Audiometría y otorrinolaringología hoy.' },
  { s: '«Salió de la meningitis, pero no nos contesta»', p: 'Sordera por meningitis', desc: 'Audiometría ya. La cóclea puede cerrarse en semanas.' },
  { s: '«Se me torció la cara, me arde el oído y me mareo»', p: 'Zóster del oído', desc: 'Buscar vesículas. Antiviral con corticoide hoy.' },
  { s: '«Estornudé fuerte, sentí un tronido y dejé de oír»', p: 'Fístula perilinfática', desc: 'Reposo, sin esfuerzos, y otorrinolaringología.' },
  { s: '«Camino como borracho desde que me pusieron la gentamicina»', p: 'Daño vestibular de los dos lados', desc: 'Puede no haber vértigo. Suspender si hay alternativa.' }
];

export const escalaRefs = {
  'Vértigo y sordera: ¿a dónde va este paciente? (calculadora disponible)': [3, 4, 5],
  'Audiometría: ¿es una sordera súbita? (calculadora disponible)': [2, 8],
  'Otitis con vértigo o sordera: gravedad (calculadora disponible)': [9, 11, 12],
  'Rehabilitación vestibular: plan por etapa (calculadora disponible)': [23],
  'Criterios propuestos de laberintitis idiopática': [2],
  'Criterios de neuritis vestibular (Bárány 2022)': [1]
};
export const escalaCalc = {
  'Vértigo y sordera: ¿a dónde va este paciente? (calculadora disponible)': 'labRuta',
  'Audiometría: ¿es una sordera súbita? (calculadora disponible)': 'labAudio',
  'Otitis con vértigo o sordera: gravedad (calculadora disponible)': 'labOtitis',
  'Rehabilitación vestibular: plan por etapa (calculadora disponible)': 'labRehab'
};

export const compGroups = [
  { title: 'Lo primero', items: ['Primer contacto: vértigo con sordera nueva', 'Ictus que se disfraza de laberintitis'] },
  { title: 'Laberintitis por su causa', items: ['Laberintitis idiopática', 'Laberintitis serosa por otitis media', 'Laberintitis purulenta', 'Meningitis, sordera y osificación', 'Zóster del oído con vértigo', 'Otosífilis'] },
  { title: 'Lo que se le parece', items: ['Neuritis vestibular: el mismo vértigo sin sordera', 'Fístula perilinfática', 'Causa autoinmune y síndrome de Cogan', 'Daño del oído por fármacos'] },
  { title: 'Después', items: ['Después del ataque: rehabilitación y secuelas'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos. Las dos primeras se leen antes de escribir la palabra «laberintitis» en una nota.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios y medidas',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Dos minutos de exploración cambian el destino del paciente: diapasón, otoscopia, nistagmo y marcha.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Vértigo que dura horas o días', color: '#2e5a6b', target: 'definicion' },
  branches: [
    { title: 'Oye igual', sub: 'Audición intacta', color: '#4a7a5c', target: 'complicaciones', leaves: [
      { title: 'HINTS del oído', sub: 'Neuritis vestibular', color: '#4a7a5c', target: 'complicaciones' },
      { title: 'Un dato central', sub: 'Ictus', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Oye menos, oído normal', sub: 'Otoscopia limpia', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Primero siempre', sub: 'Ictus: resonancia', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Serología positiva', sub: 'Otosífilis', color: '#7a4a2e', target: 'complicaciones' },
      { title: 'Nada más explica', sub: 'Idiopática', color: '#2f6673', target: 'complicaciones' }
    ] },
    { title: 'Oye menos, causa visible', sub: 'Oído, cara o nuca', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Pus o colesteatoma', sub: 'Serosa o purulenta', color: '#8a4a2e', target: 'complicaciones' },
      { title: 'Vesículas', sub: 'Zóster', color: '#6b5a2e', target: 'complicaciones' },
      { title: 'Nuca rígida', sub: 'Meningitis', color: '#5a3a7a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [3, 4, 5], laboratorio: [5, 7, 17], no_invasivos: [2, 4, 5, 8], imagen: [1, 4, 5, 12] };
export const clasificacionCite = [3, 9, 12, 13];
export const seguimientoCite = [3, 5, 9, 23];
export const figurasDefinicion = ['cuatro'];
export const figurasClasificacion = ['otitis'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a7a', TEAL = '#2f6673';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const cel = (x, y, w, h, c, t, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c}"/><text x="${x + w / 2}" y="${y + h / 2 - 3}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${t}</text><text x="${x + w / 2}" y="${y + h / 2 + 16}" font-size="13" fill="#fff" text-anchor="middle">${s}</text>`;
// Cóclea en espiral: 2.5 vueltas. frac = parte del conducto ya ocupada, desde la base.
const coclea = (cx, cy, frac, color) => {
  const N = 90, p = i => { const a = i / N * 5 * Math.PI, r = 52 - 42 * i / N; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a) * 0.86).toFixed(1)}`; };
  const pts = (a, b) => 'M' + Array.from({ length: b - a + 1 }, (_, k) => p(a + k)).join(' L');
  const n = Math.round(N * frac);
  return `<path d="${pts(0, N)}" fill="none" stroke="var(--ink-dim)" stroke-width="13" stroke-linecap="round"/><path d="${pts(0, N)}" fill="none" stroke="#bfe0ea" stroke-width="9.5" stroke-linecap="round"/>${n ? `<path d="${pts(0, n)}" fill="none" stroke="${color}" stroke-width="9.5" stroke-linecap="round"/>` : ''}`;
};

export const figuras = {
  'cuatro': {
    titulo: 'Vértigo y audición: cuatro nombres distintos',
    fuente: 'Criterios de Bárány 2022 y cohorte de 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="lab-q-t lab-q-d">
      <title id="lab-q-t">Qué nombre lleva cada combinación de vértigo y sordera</title>
      <desc id="lab-q-d">Vértigo con audición normal: neuritis vestibular. Vértigo con sordera: laberintitis o ictus. Sin vértigo con sordera: sordera súbita. Sin vértigo ni sordera, con marcha inestable: buscar daño de los dos lados o causa cerebral.</desc>
      <text x="190" y="18" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">Oye igual</text>
      <text x="375" y="18" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">Oye menos</text>
      <text x="8" y="74" font-size="14" font-weight="700" fill="var(--ink)">Vértigo</text><text x="8" y="92" font-size="13" fill="var(--ink-dim)">de días</text>
      <text x="8" y="188" font-size="14" font-weight="700" fill="var(--ink)">Sin vértigo</text>
      ${cel(100, 30, 180, 104, '#4a7a5c', 'Neuritis vestibular', 'Rehabilitación pronto')}
      ${cel(288, 30, 186, 104, ROJO, 'Laberintitis o ictus', 'Primero, el ictus')}
      ${cel(100, 142, 180, 104, AZUL, 'Marcha inestable', 'Los dos lados o cerebro')}
      ${cel(288, 142, 186, 104, MORADO, 'Sordera súbita', 'Corticoide pronto')}
    </svg>`
  },
  'camino': {
    titulo: 'Vértigo con sordera nueva: el orden de las preguntas',
    fuente: 'Guía interdisciplinaria de 2025 y revisiones de 2017 a 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 318" role="img" aria-labelledby="lab-c-t lab-c-d">
      <title id="lab-c-t">Orden de las preguntas ante vértigo con sordera</title>
      <desc id="lab-c-d">Uno, dato central o no camina: ictus. Dos, fiebre con nuca rígida: meningitis. Tres, pus, vesículas o golpe: otitis, zóster o fístula. Cuatro, oído normal: ictus hasta tener resonancia y sífilis. Cinco, todo negativo: laberintitis idiopática.</desc>
      ${caja(4, 56, '1. ¿Dato neurológico o no camina?', 'Sí: ruta de ictus', ROJO)}
      ${caja(66, 56, '2. ¿Fiebre con rigidez de nuca?', 'Sí: tratar como meningitis', MORADO)}
      ${caja(128, 56, '3. ¿Pus, vesículas o golpe?', 'Otitis, zóster o fístula: otorrino hoy', AMBAR)}
      ${caja(190, 56, '4. ¿Oído normal?', 'Resonancia con vasos y serología de sífilis', AZUL)}
      <rect x="6" y="256" width="468" height="56" rx="7" fill="${TEAL}"/><text x="240" y="280" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">5. Todo negativo: laberintitis idiopática</text><text x="240" y="300" font-size="13.5" fill="#fff" text-anchor="middle">Corticoide, sedante breve y rehabilitación</text>
    </svg>`
  },
  'arteria': {
    titulo: 'Una sola arteria para el cerebelo y el oído',
    fuente: 'Revisión de 2017 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="lab-a-t lab-a-d">
      <title id="lab-a-t">Arteria cerebelosa anteroinferior y arteria del oído interno</title>
      <desc id="lab-a-d">De la arteria basilar sale la cerebelosa anteroinferior. De ella nace la arteria auditiva interna, que llega al laberinto y a la cóclea sin otra fuente de sangre. Un coágulo en el origen deja sin riego al oído y al cerebelo.</desc>
      <path d="M92 18 V250" stroke="#a83232" stroke-width="20" stroke-linecap="round"/>
      <path d="M96 128 C170 118 210 150 250 196 S330 246 392 240" fill="none" stroke="#a83232" stroke-width="10" stroke-linecap="round"/>
      <path d="M196 144 C240 116 268 98 306 88" fill="none" stroke="#a83232" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="112" cy="128" rx="13" ry="9" fill="#2a1414"/>
      <g transform="translate(352 76)">${coclea(0, 0, 0, '')}</g>
      <path d="M392 208 q34 -10 50 14 q18 26 -8 44 q-30 16 -56 -4 q-14 -30 14 -54z" fill="#d9b48f" stroke="var(--ink-dim)"/>
      <path d="M392 226 q22 0 38 14 M386 244 q20 2 36 12" fill="none" stroke="var(--ink-dim)"/>
      <text x="92" y="284" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">Basilar</text>
      <text x="128" y="106" font-size="13.5" font-weight="700" fill="var(--ink)">Coágulo</text>
      <text x="236" y="250" font-size="13.5" fill="var(--ink)" text-anchor="middle">Cerebelosa</text><text x="236" y="267" font-size="13.5" fill="var(--ink)" text-anchor="middle">anteroinferior</text>
      <text x="196" y="80" font-size="13.5" fill="var(--ink)">Auditiva</text><text x="196" y="97" font-size="13.5" fill="var(--ink)">interna</text>
      <text x="352" y="150" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">Oído interno</text><text x="352" y="168" font-size="13" fill="var(--ink-dim)" text-anchor="middle">Sin otra arteria</text>
      <text x="412" y="292" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">Cerebelo</text>
    </svg>`
  },
  'otitis': {
    titulo: 'Del oído medio al interno: serosa o purulenta',
    fuente: 'Revisión de 2026 y series de 2016 y 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="lab-o-t lab-o-d">
      <title id="lab-o-t">Laberintitis serosa frente a purulenta</title>
      <desc id="lab-o-d">Serosa: entran toxinas, sordera leve o moderada, vértigo variable, antibiótico y drenaje, suele recuperarse. Purulenta: entran bacterias, sordera profunda, vértigo intenso, intravenoso y cirugía, la sordera queda.</desc>
      <rect x="112" y="4" width="178" height="32" rx="6" fill="${VERDE}"/><text x="201" y="25" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Serosa</text>
      <rect x="296" y="4" width="178" height="32" rx="6" fill="${ROJO}"/><text x="385" y="25" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">Purulenta</text>
      ${[['Qué entra', 'Toxinas', 'Bacterias'], ['Sordera', 'Leve o moderada', 'Profunda, en horas'], ['Vértigo', 'Variable', 'Intenso, con vómito'], ['Se busca', 'Audiometría', 'Meningitis, absceso'], ['Se trata', 'Antibiótico, drenaje', 'Intravenoso, cirugía'], ['Queda', 'Suele recuperar', 'Sordera']].map(([a, b, c], i) => { const y = 40 + i * 33; return `<line x1="6" y1="${y + 31}" x2="474" y2="${y + 31}" stroke="var(--line)"/><text x="8" y="${y + 21}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text><text x="118" y="${y + 21}" font-size="13.5" fill="var(--ink)">${b}</text><text x="302" y="${y + 21}" font-size="13.5" fill="var(--ink)">${c}</text>`; }).join('')}
    </svg>`
  },
  'osificacion': {
    titulo: 'Después de la meningitis, la cóclea se cierra',
    fuente: 'Estudios de 2021 y 2023 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 232" role="img" aria-labelledby="lab-s-t lab-s-d">
      <title id="lab-s-t">Etapas de la osificación de la cóclea</title>
      <desc id="lab-s-d">Primeros días: líquido inflamado y conducto abierto. Semanas: fibrosis desde la base, desde la semana 3 o 4 puede empezar el hueso. Meses: hueso en la mayor parte del conducto y el implante es difícil.</desc>
      ${coclea(80, 66, 0, '')}${coclea(240, 66, 0.34, '#d2a05a')}${coclea(400, 66, 0.8, '#8a7a66')}
      ${[['Días', 'Inflamación', 'Audiometría', TEAL], ['3 a 4 semanas', 'Fibrosis y hueso', 'Implante pronto', AMBAR], ['Meses', 'Hueso', 'Implante difícil', ROJO]].map(([a, b, c, col], i) => { const x = 80 + i * 160; return `<text x="${x}" y="146" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${a}</text><text x="${x}" y="166" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">${b}</text><rect x="${x - 72}" y="180" width="144" height="36" rx="7" fill="${col}"/><text x="${x}" y="203" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">${c}</text>`; }).join('')}
    </svg>`
  },
  'rehab': {
    titulo: 'Rehabilitación vestibular por etapa',
    fuente: 'Guía de fisioterapia neurológica de 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="lab-r-t lab-r-d">
      <title id="lab-r-t">Ejercicios por etapa</title>
      <desc id="lab-r-d">Primeros días: sedante dos o tres días como máximo y levantarse con apoyo. Hasta 3 meses: fijar la vista moviendo la cabeza, 3 veces al día, 12 minutos en total. Más de 3 meses: 20 minutos al día, 4 a 6 semanas, y 20 minutos de equilibrio. Los dos lados: 20 a 40 minutos al día, 5 a 7 semanas.</desc>
      ${caja(4, 64, 'Primeros días', 'Sedante 2 o 3 días. Levantarse con apoyo', ROJO)}
      ${caja(76, 64, 'Hasta 3 meses, un lado', 'Fijar la vista: 3 veces, 12 minutos al día', AMBAR)}
      ${caja(148, 64, 'Más de 3 meses, un lado', '20 minutos al día, 4 a 6 semanas, y equilibrio', VERDE)}
      ${caja(220, 64, 'Daño de los dos lados', '20 a 40 minutos al día, 5 a 7 semanas', AZUL)}
    </svg>`
  }
};
