// topics/depresores-snc/content.js - Intoxicación por depresores del sistema nervioso central
// (Farmacología Clínica y Toxicología, módulo 139). Benzodiacepinas, opioides y alcohol.
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Boyer 2012, NEJM: el PDF del repo, revisado y sin cláusula contra el uso con IA. Toxicocinética de
//       la sobredosis, el toxíndrome y sus excepciones, la escalera de naloxona desde 0,04 mg, la duración
//       de 20 a 90 minutos, el carbón solo en la primera hora, el edema pulmonar que no causa la naloxona,
//       la rabdomiólisis con CK cinco veces el límite y las 4 a 6 horas de observación.
//   [2] Gonzalez Utrilla y cols. 2025, Addiction: la naloxona en la era del fentanilo. El 90 % resuelto solo
//       con vía aérea, la serie de Insite (74 % con una sola dosis), el sobreantagonismo con sus cuatro caras,
//       las cifras de Farkas y Kummer sobre edema pulmonar, Skulberg IM contra intranasal, y el nalmefeno.
//   [3] Farcas, Schölin y Eddleston 2025, Basic Clin Pharmacol Toxicol: la revisión sistemática del flumazenil.
//       Dosis autorizada, vida media de 40 a 80 minutos, convulsiones por debajo del 2 %, los tricíclicos como
//       el factor que las explica, y el filtro de Rasimas que vuelve seguro el antídoto.
//   [4] ASAM 2020: la guía de manejo de la abstinencia alcohólica, PDF del repo. Tiamina 100 mg parenteral,
//       la glucosa que no hay que retrasar, los tiempos de la convulsión y del delirio, el CIWA-Ar que no sirve
//       en el paciente con delirio, y los criterios de alta desde urgencias.
//   [5] Koh y cols. 2021, BMC Emerg Med: revisión rápida de la abstinencia en urgencias. Lorazepam 2 mg tras la
//       convulsión, la fenitoína que no sirve, y el fenobarbital que la evidencia de urgencias no respalda.
//   [6] Lee y cols. 2024, Acad Emerg Med: metaanálisis de fenobarbital contra benzodiacepinas, sin diferencia.
//   [7] Grunau y cols. 2025, Resusc Plus (ILCOR): nada específico del opioide demostró beneficio en el paro.
//   [8] Isoardi y cols. 2023, Emerg Med Australas: lo que cambia tener una vía de vigilancia escrita.
//   [9] Siefried y cols. 2023, Psychopharmacology: el GHB, el depresor que nadie busca.
// Lo que el tema resuelve así:
//   - El trastorno por consumo de opioides y de alcohol ya vive en `sueno-adicciones-suicidio`. Aquí se trata
//     el envenenamiento agudo: reconocerlo, ventilarlo, antagonizarlo con medida y decidir el alta.
//   - Las dos dosis iniciales de naloxona publicadas (0,04 mg [1] y 0,4 a 0,8 mg [2]) no coinciden. Se muestran
//     las dos con su escenario, porque la diferencia no es un error sino el lugar donde se da el antídoto.
//   - El flumazenil tiene ficha propia y se escribe con su filtro, no como antídoto de rutina ni como tabú.
//   - La abstinencia entra como complicación del manejo, no como tema de adicciones: es el reloj que corre
//     mientras el paciente se despeja.

export const meta = {
  id: 'depresores-snc',
  titulo: 'Intoxicación por depresores del SNC',
  accent: '#4a4e8c'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres familias y <strong>dos frenos distintos</strong>. Las benzodiacepinas, el alcohol y los barbitúricos abren el canal de cloro del receptor <strong>GABA-A</strong> y apagan la corteza: el paciente se duerme. Los opioides actúan en el receptor <strong>mu</strong> del tronco, donde vive la respuesta al dióxido de carbono: el paciente deja de respirar. Por eso el coma se parece y el desenlace no.</p>
<p style="margin:0 0 14px;">De ahí sale la regla que ordena todo el tema: <strong>lo que mata es la hipoventilación, no el sueño</strong>. Una benzodiacepina sola casi nunca deprime la respiración; un opioide solo lo hace siempre que la dosis alcance. Y la mezcla, que es lo habitual, suma los dos mecanismos.</p>
<p style="margin:0;">El tratamiento tiene ese mismo orden: <strong>primero se ventila</strong>, con bolsa y mascarilla, maniobra de mentón y vía aérea permeable; después se antagoniza, con la dosis justa y no con la más grande; y al final se vigila, porque el antídoto dura menos que el tóxico y porque el paciente que se despeja puede entrar en abstinencia.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Boyer EW. Management of Opioid Analgesic Overdose. N Engl J Med. 2012;367(2):146-155. doi:10.1056/NEJMra1202561',
  'Gonzalez Utrilla M, Chesney E, Neale J, et al. Naloxone dosing in the era of synthetic opioids: Applying the Goldilocks principle. Addiction. 2025;120(11):2165-2172. doi:10.1111/add.70060',
  'Farcas I, Scholin L, Eddleston M. Could Flumazenil Be Used Pre-hospital by Intramuscular Injection for Coma due to Mixed Drug Overdose Not Responding to Naloxone? A Systematic Review of the Evidence. Basic Clin Pharmacol Toxicol. 2025;136(3):e70007. doi:10.1111/bcpt.70007',
  'American Society of Addiction Medicine. The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. J Addict Med. 2020;14(3S Suppl 1):1-72. doi:10.1097/ADM.0000000000000668',
  'Koh JJ, Malczewska M, Doyle-Waters MM, Moe J. Prevention of alcohol withdrawal seizure recurrence and treatment of other alcohol withdrawal symptoms in the emergency department: a rapid review. BMC Emerg Med. 2021;21(1):131. doi:10.1186/s12873-021-00524-1',
  'Lee CM, Dillon DG, Tahir PM, Murphy CE. Phenobarbital treatment of alcohol withdrawal in the emergency department: A systematic review and meta-analysis. Acad Emerg Med. 2024;31(5):515-524. doi:10.1111/acem.14825',
  'Grunau B, O\u0027Neil BJ, Giustini D, Drennan IR, Lavonas EJ. Opioid-associated cardiac arrest: A systematic review of intra-arrest naloxone and other opioid-specific advanced life-support therapies. Resusc Plus. 2025;22:100906. doi:10.1016/j.resplu.2025.100906',
  'Isoardi K, Learmont B, Horan B, Isbister G. Dedicated nursing care pathway improved management of opioid-poisoned patients in the emergency department: A before-after observational study. Emerg Med Australas. 2023;35(1):69-73. doi:10.1111/1742-6723.14056',
  'Siefried KJ, Freeman G, Roberts DM, et al. Inpatient GHB withdrawal management in an inner-city hospital in Sydney, Australia: a retrospective medical record review. Psychopharmacology (Berl). 2023;240(1):127-135. doi:10.1007/s00213-022-06283-6'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'El paciente que no respira',
      tituloB: 'El paciente que solo duerme',
      compensada: '<strong>Frecuencia respiratoria baja, estupor y pupilas pequeñas.</strong> Es el cuadro del opioide, y la respiración es la parte que importa: una frecuencia de <strong>12 por minuto o menos</strong> en alguien que no está simplemente dormido orienta con fuerza, sobre todo con miosis o estupor. Puede haber apnea franca, cianosis, hipotermia por el ambiente y, al despertar, estertores de edema pulmonar que antes no se oían porque no había flujo de aire.',
      descompensada: '<strong>Somnolencia o coma con respiración conservada.</strong> Es el cuadro del sedante puro: benzodiacepina, alcohol o fármaco Z. El paciente ronca, responde al dolor, tiene reflejos presentes y los gases no muestran hipercapnia importante. Las pupilas pueden ser pequeñas y el enfermo estar en coma, pero la depresión respiratoria que define al opioide <strong>no está</strong>. Si ese paciente deja de respirar, lo que hay que buscar es la coingesta, la obstrucción de la vía aérea o una causa que no es tóxica.'
    },
    laboratorio: [
      { prueba: 'Glucosa capilar, en el minuto uno', utilidad: 'Antes de cualquier antídoto. La hipoglucemia produce un coma indistinguible y se corrige en segundos. <strong>La tiamina no retrasa la glucosa</strong>: pueden darse en cualquier orden o a la vez.' },
      { prueba: 'Paracetamol sérico', utilidad: 'En toda sobredosis, aunque el paciente nombre otro fármaco. Los opioides se venden combinados con paracetamol y la hepatotoxicidad se pasa por alto con facilidad.' },
      { prueba: 'Gasometría venosa o arterial', utilidad: 'Es la prueba que separa los dos cuadros. La <strong>hipercapnia</strong> confirma la hipoventilación y mide su magnitud; la acidosis respiratoria pura orienta a opioide, y una acidosis metabólica con brecha elevada obliga a pensar en otra cosa, como alcoholes tóxicos o salicilatos.' },
      { prueba: 'Alcoholemia', utilidad: 'Útil cuando el cuadro no cuadra con la cifra. Sirve también para el problema inverso: <strong>la intoxicación grave imita la abstinencia</strong>, con confusión, delirio, taquicardia y diaforesis, y la alcoholemia es lo que las distingue cuando la historia no alcanza.' },
      { prueba: 'Toxicología en orina', utilidad: 'Casi nunca cambia la conducta. <strong>La naloxona no se retrasa nunca por esperar un resultado</strong>, el manejo varía poco entre opioides, y las tiras estándar detectan mal metadona, fentanilo e hidromorfona. Las concentraciones cuantitativas de opioide no sirven: el paciente con dosis altas prescritas puede tener cifras muy por encima del rango del laboratorio y estar bien.' },
      { prueba: 'Creatina cinasa', utilidad: 'En todo el que estuvo inmóvil. Rabdomiólisis es una CK de <strong>cinco veces el límite superior</strong>; se trata con líquidos, y el bicarbonato no mejora los desenlaces.' },
      { prueba: 'Electrolitos, magnesio y función hepática', utilidad: 'En el bebedor: magnesio si hay hipomagnesemia, arritmia o antecedente de convulsión por abstinencia, y fósforo si está por debajo de 1 mg/dL. El tratamiento de la abstinencia no se retrasa esperando resultados.' }
    ],
    no_invasivos: [
      { metodo: 'Frecuencia respiratoria contada un minuto entero', interpretacion: 'El dato más barato del tema y el que peor se anota. Una vía de vigilancia escrita subió de <strong>29 % a 67 %</strong> la proporción de episodios de depresión respiratoria que recibieron naloxona, y de 7,5 a 12 las observaciones registradas por paciente.', cutoff: '12 por minuto o menos' },
      { metodo: 'Oximetría de pulso con oxígeno suplementario', interpretacion: 'Engaña. Con oxígeno a alto flujo la saturación puede ser normal mientras la pCO2 sube sin freno. <strong>La saturación no sustituye a contar la respiración</strong>, y menos aún a la gasometría.', cutoff: 'No descarta hipoventilación' },
      { metodo: 'Capnografía, donde la haya', interpretacion: 'Detecta la hipoventilación antes que la oximetría y antes que la clínica. Es especialmente útil mientras se titula el antídoto y durante la observación del que recibió un opioide de acción larga.', cutoff: 'Tendencia al alza' },
      { metodo: 'Exploración completa, con el paciente desvestido', interpretacion: 'Busca <strong>parches de fentanilo</strong> en axilas, periné, escroto y orofaringe, y palpa los compartimentos musculares: la firmeza, el edema y el dolor del síndrome compartimental obligan a medir presiones.', cutoff: 'Siempre' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax', hallazgos: 'Busca <strong>edema pulmonar</strong> y broncoaspiración, las dos complicaciones que explican la hipoxemia que persiste después del antídoto.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'No diagnostica la intoxicación. Se pide cuando el coma no se explica, no mejora con el antídoto o hay focalidad, y en la primera convulsión del bebedor.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Dos frenos, un solo coma', color: '#4a4e8c', figura: 'dos-frenos',
      definicion: 'Los depresores del sistema nervioso central son tres familias que producen un cuadro parecido por <strong>dos mecanismos distintos</strong>: el receptor GABA-A y el receptor mu. Esa diferencia decide quién se muere.',
      fisiopatologia: 'El alcohol, las benzodiacepinas y los barbitúricos potencian el <strong>GABA-A</strong>, el principal freno inhibidor del cerebro, y apagan la corteza. Los opioides actúan en receptores acoplados a proteína G, sobre todo el <strong>mu</strong>: los del tronco modulan la respuesta respiratoria a la hipercapnia y la hipoxemia, y los del núcleo de Edinger-Westphal cierran la pupila. Apagar la corteza duerme; apagar el tronco mata.',
      epidemiologia: 'Los opioides son la causa dominante de muerte por intoxicación en el mundo: de las 128 000 muertes por trastornos por uso de drogas en 2019, el <strong>70 %</strong> se debió a opioides. Y la mezcla es lo habitual: en los ensayos reunidos en la revisión del flumazenil, de 596 pacientes con sobredosis solo <strong>205 (34,4 %)</strong> habían tomado una benzodiacepina sola.',
      factores_riesgo: ['Dosis alta o presentación de liberación prolongada', 'Volver a usar tras un periodo de abstinencia', 'Mezcla de opioide con benzodiacepina o alcohol', 'Enfermedad psiquiátrica o dolor crónico', 'Enfermedad respiratoria o apnea del sueño previas'],
      clinica: 'Somnolencia, estupor o coma, con habla farfullante, ataxia y pupilas que varían según la familia. La diferencia útil está en la respiración y en la respuesta al antídoto, no en la profundidad del coma.',
      criterios_dx: 'Es un diagnóstico clínico: <strong>depresión del estado de alerta con depresión respiratoria</strong> en el contexto adecuado, con glucosa normal. No hay prueba confirmatoria urgente y no se espera ninguna para tratar.',
      laboratorio: 'Glucosa capilar, gasometría, paracetamol y, según el caso, alcoholemia, creatina cinasa y función renal. La toxicología en orina rara vez cambia algo.',
      dx_diferencial: 'Hipoglucemia, evento vascular del tronco, estado posictal, encefalopatía hepática o urémica, hipotermia, hipotiroidismo grave, infección del sistema nervioso y los otros tóxicos sedantes: antipsicóticos, anticonvulsivos, clonidina y GHB.',
      tx_medico: 'Vía aérea, ventilación y oxígeno, en ese orden, antes que cualquier antídoto. Glucosa si está baja, calor si hay hipotermia, y vigilancia continua.',
      tx_farmacologico: '<strong>Naloxona</strong> cuando la respiración está deprimida y se sospecha un opioide. El flumazenil solo en el candidato muy seleccionado. Para el resto de los sedantes no hay antídoto: se sostiene la ventilación y se espera.',
      criterios_uci: 'Necesidad de ventilación mecánica, infusión de naloxona, opioide de acción larga, o coma que no se explica tras el antídoto.',
      criterios_tips: 'La pregunta que ordena la cabecera no es "¿qué tomó?" sino "<strong>¿cómo respira?</strong>". Con esa respuesta se decide todo lo demás, incluso antes de saber el tóxico.',
      criterios_trasplante: 'Toda ingesta voluntaria sale con valoración de salud mental. Quien sobrevivió a una sobredosis de opioide sale con naloxona para la casa y con la oferta de tratamiento.',
      algoritmo: ['Vía aérea y ventilación', 'Glucosa capilar', '¿Respira mal? Naloxona titulada', 'Buscar parches y coingestas', 'Paracetamol y creatina cinasa', 'Observar según el fármaco']
    },
    {
      nombre: 'La respiración es la que decide', color: '#8c2e3a', figura: 'respiracion-decide',
      definicion: 'El signo que separa un envenenamiento peligroso de uno que solo asusta es la <strong>hipoventilación</strong>, no el nivel de conciencia.',
      fisiopatologia: 'El opioide quita el estímulo central: baja la frecuencia, baja el volumen corriente y sube la pCO2 hasta la apnea. El sedante GABA, en cambio, produce sueño con una ventilación que casi siempre basta, salvo que la vía aérea se obstruya por la lengua o por vómito, o que haya un opioide encima.',
      epidemiologia: 'En una vía clínica australiana, la depresión respiratoria <strong>se reconocía mal incluso dentro del hospital</strong>: antes de la vía escrita, solo el 29 % de los episodios documentados recibió naloxona.',
      factores_riesgo: ['Opioide, solo o en mezcla', 'Tolerancia perdida tras una pausa', 'Apnea del sueño o enfermedad pulmonar', 'Obesidad', 'Edad avanzada'],
      clinica: '<strong>Frecuencia de 12 por minuto o menos</strong> en quien no está dormido, respiración superficial, pausas, cianosis. La saturación con oxígeno suplementario puede ser normal: no tranquiliza.',
      criterios_dx: 'Se mide: frecuencia respiratoria contada <strong>un minuto entero</strong>, y gasometría para ver la pCO2. La capnografía, cuando existe, adelanta el aviso.',
      laboratorio: 'Gasometría con pCO2. La acidosis respiratoria aislada apoya el diagnóstico; una acidosis metabólica con brecha elevada obliga a buscar otro tóxico.',
      dx_diferencial: 'Obstrucción de la vía aérea, broncoaspiración, estado posictal, lesión del tronco, miastenia o síndrome de Guillain-Barré avanzados, hipotermia profunda.',
      tx_medico: '<strong>Bolsa y mascarilla, maniobra de mentón y tracción mandibular.</strong> Ventilar corrige la hipercapnia y previene la descarga simpática que se cree responsable del edema pulmonar al revertir la apnea.',
      tx_farmacologico: 'Naloxona titulada si la causa probable es un opioide. Si la respiración mejora con la ventilación y no hay opioide en juego, no hace falta antídoto.',
      criterios_uci: 'Hipercapnia que no cede, necesidad de ventilación mecánica o episodios repetidos de apnea.',
      criterios_tips: 'En un centro de consumo supervisado, el <strong>90 % de las sobredosis se resolvió solo con manejo de la vía aérea</strong>, sin antídoto. Ese dato describe el orden correcto de las maniobras.',
      criterios_trasplante: 'No dar de alta a quien sigue hipoventilando, aunque esté despierto y pida irse.',
      algoritmo: ['Contar la respiración un minuto', 'Abrir la vía aérea', 'Ventilar con bolsa y mascarilla', 'Gasometría', 'Antídoto si procede', 'Revalorar la frecuencia, no la saturación']
    },
    {
      nombre: 'La miosis que no basta', color: '#2e5c7a',
      definicion: 'La tríada clásica de <strong>apnea, estupor y miosis</strong> sugiere opioide, pero las tres no siempre están, y ninguna sola basta para diagnosticar ni para descartar.',
      fisiopatologia: 'La miosis la produce el estímulo mu en el núcleo de Edinger-Westphal. Algunos opioides no la dan: la <strong>meperidina, el propoxifeno y el tramadol</strong> pueden dejar pupilas normales o midriáticas, y lo mismo ocurre cuando hay una coingesta simpaticomimética o anticolinérgica.',
      epidemiologia: 'El error contrario es más frecuente: atribuir al opioide una miosis que viene de otro lado. <strong>Antipsicóticos, anticonvulsivos, etanol y otros sedantes producen miosis y coma</strong>, pero sin la depresión respiratoria que define la toxicidad por opioide.',
      factores_riesgo: ['Sobredosis de varias sustancias', 'Tramadol, meperidina o propoxifeno', 'Coingesta de estimulantes', 'Lesión estructural del puente, que también da miosis'],
      clinica: 'Pupilas puntiformes reactivas en el opioide puro. Pupilas medias o grandes no descartan nada si la respiración está deprimida.',
      criterios_dx: 'La miosis sola es <strong>insuficiente</strong> para inferir intoxicación por opioides. Lo que sostiene el diagnóstico es la depresión respiratoria, y en último término la respuesta a la naloxona.',
      laboratorio: 'No hay prueba de pupila. La respuesta al antídoto es la prueba diagnóstica más útil a pie de cama.',
      dx_diferencial: 'Hemorragia pontina, síndrome de Horner bilateral, colinérgicos como los organofosforados, clonidina, antipsicóticos y la propia ancianidad, que achica la pupila basal.',
      tx_medico: 'No cambia: vía aérea y ventilación primero. La pupila orienta, no decide.',
      tx_farmacologico: 'Un ensayo terapéutico con naloxona es razonable ante depresión respiratoria de causa desconocida, aunque las pupilas no sean pequeñas.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Dos frases que conviene memorizar juntas: la miosis sola no hace el diagnóstico, y <strong>un opioide sin miosis sigue siendo un opioide</strong>.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Mirar la pupila', 'Contar la respiración', 'Pesar más la respiración que la pupila', 'Naloxona si hay hipoventilación', 'Si no responde, buscar otra causa']
    },
    {
      nombre: 'Opioides: la cinética que se rompe', color: '#8c2e3a',
      definicion: 'En la sobredosis, la farmacocinética conocida del opioide <strong>deja de aplicar</strong>, y por eso la duración de la intoxicación sorprende.',
      fisiopatologia: 'Tres cosas la alteran. Los <strong>bezoares</strong> de comprimidos y el enlentecimiento del vaciamiento gástrico que el propio opioide produce prolongan y vuelven errática la absorción. Las conductas de uso, como inhalar o inyectar comprimidos molidos, calentar un parche de fentanilo o pegarse varios, la aceleran de forma impredecible. Y en la sobredosis las enzimas se saturan: la eliminación pasa de primer orden a <strong>orden cero</strong>, así que un pequeño aumento de la dosis dispara la concentración y se elimina una cantidad fija por unidad de tiempo, no una fracción.',
      epidemiologia: 'La duración del efecto varía muchísimo entre presentaciones: la <strong>metadona</strong> y los parches de fentanilo pueden sostener la toxicidad días, mientras la naloxona dura de 20 a 90 minutos.',
      factores_riesgo: ['Metadona', 'Parches de fentanilo, incluso ingeridos', 'Oxicodona de liberación prolongada', 'Buprenorfina', 'Ingesta masiva de comprimidos'],
      clinica: 'Toxicidad que puede ser grave, de inicio tardío y mucho más prolongada de lo que haría pensar la vida media terapéutica del fármaco.',
      criterios_dx: 'Clínico. Las concentraciones cuantitativas no sirven: alguien con dosis altas prescritas puede tener cifras muy por encima del rango del laboratorio sin estar intoxicado.',
      laboratorio: 'Paracetamol en todos. Función renal, transaminasas y creatina cinasa según el tiempo de inmovilidad.',
      dx_diferencial: 'Una recaída respiratoria tardía puede ser también broncoaspiración, edema pulmonar o un segundo tóxico, no solo el fin del efecto del antídoto.',
      tx_medico: 'Vigilancia prolongada y búsqueda activa de la fuente: desvestir al paciente y buscar parches en axilas, periné, escroto y orofaringe, retirarlos y lavar la piel con agua fría y jabón.',
      tx_farmacologico: 'Un parche ingerido puede justificar <strong>irrigación intestinal total con polietilenglicol</strong> para acelerar su salida.',
      criterios_uci: 'Opioide de acción larga o de liberación prolongada, recaída respiratoria, infusión de naloxona o intubación.',
      criterios_tips: 'La pregunta que cambia el plan de observación no es cuánto tomó, sino <strong>cuál</strong>: metadona, parche o liberación prolongada obligan a contar las horas de otra manera.',
      criterios_trasplante: 'El niño de 3 años o menos expuesto a cualquier opioide que no sea de liberación inmediata se ingresa, aunque llegue asintomático.',
      algoritmo: ['Identificar la presentación', 'Desvestir y buscar parches', '¿Acción larga?', 'Prolongar la observación', 'Infusión en vez de bolos repetidos']
    },
    {
      nombre: 'Benzodiacepinas: casi nunca matan solas', color: '#4a4e8c',
      definicion: 'La sobredosis de benzodiacepina aislada produce <strong>sedación con respiración conservada</strong> y se maneja con observación. El peligro aparece en la mezcla.',
      fisiopatologia: 'Potencian el GABA-A sin abrir el canal por sí solas: su efecto tiene techo. Los barbitúricos, en cambio, abren el canal directamente y no tienen ese techo, y por eso sí deprimen la respiración solos.',
      epidemiologia: 'Donde se vigila, las muertes con benzodiacepinas implicadas suben: en Escocia, <strong>918 de 1330 muertes por drogas en 2021</strong> involucraron una benzodiacepina, sobre todo etizolam y alprazolam no autorizados. Casi siempre junto a un opioide.',
      factores_riesgo: ['Opioide, alcohol o barbitúrico en la misma ingesta', 'Benzodiacepinas no autorizadas de mercado ilícito', 'Edad avanzada', 'Enfermedad pulmonar o apnea del sueño', 'Administración intravenosa rápida'],
      clinica: 'Somnolencia, ataxia, habla farfullante, nistagmo y amnesia anterógrada. En el anciano, caídas y confusión prolongada. La respiración suele ser normal o apenas lenta.',
      criterios_dx: 'Clínico. Un coma profundo con pupilas medias y respiración conservada en alguien con antecedente de consumo apoya el diagnóstico, pero <strong>un coma que no encaja obliga a buscar otra cosa</strong>.',
      laboratorio: 'La toxicología en orina detecta mal las benzodiacepinas modernas y las no autorizadas, y un resultado negativo no descarta. Las concentraciones séricas no se usan.',
      dx_diferencial: 'Alcohol, fármacos Z, GHB, antipsicóticos sedantes, anticonvulsivos, hipotiroidismo grave y encefalopatía metabólica.',
      tx_medico: '<strong>Observación con la vía aérea protegida</strong>, posición lateral y vigilancia respiratoria. La inmensa mayoría se despierta sola.',
      tx_farmacologico: 'El flumazenil existe, pero no es de rutina: ficha aparte. Para la gran mayoría, no hace falta ningún antídoto.',
      criterios_uci: 'Necesidad de intubación, coingesta de opioide o de un fármaco cardiotóxico, o coma que se prolonga sin explicación.',
      criterios_tips: 'La frase útil es: si una sobredosis "solo de benzodiacepinas" deja de respirar, <strong>falta un fármaco por encontrar</strong>.',
      criterios_trasplante: 'Antes del alta, revisar quién prescribe y cuánto, y conciliar la lista completa: la duplicación es común.',
      algoritmo: ['Proteger la vía aérea', 'Vigilar la respiración', 'Buscar la coingesta', 'Observar hasta que despierte', 'Conciliar la prescripción']
    },
    {
      nombre: 'Alcohol: el coma etílico y lo que lo imita', color: '#7a4a2e',
      definicion: 'La intoxicación etílica aguda es el depresor más frecuente de cualquier urgencia, y su riesgo principal es lo que se le parece y <strong>se diagnostica como ella por error</strong>.',
      fisiopatologia: 'El etanol potencia el GABA-A y bloquea el receptor NMDA. Se metaboliza a velocidad casi constante, así que la curva de descenso es lineal y predecible, y una alcoholemia que no baja como debería indica otra cosa.',
      epidemiologia: 'En Estados Unidos las visitas a urgencias por alcohol agudo <strong>subieron 40 % entre 2006 y 2014</strong>; en Ontario, las visitas relacionadas con alcohol crecieron 4,4 veces más rápido que el total de visitas entre 2003 y 2016.',
      factores_riesgo: ['Consumo rápido de destilados', 'Bebedor novato sin tolerancia', 'Mezcla con benzodiacepinas u opioides', 'Traumatismo craneal asociado', 'Hipoglucemia en el bebedor desnutrido'],
      clinica: 'Desinhibición, ataxia, disartria, nistagmo, vómito y, con dosis altas, estupor y coma con hipotermia e hipoglucemia. El aliento etílico <strong>no mide nada</strong> y no autoriza a dejar de buscar.',
      criterios_dx: 'La alcoholemia confirma la exposición, no explica el coma por sí sola: una cifra alta en un bebedor tolerante puede acompañar a un paciente despierto, y una cifra moderada no justifica un coma profundo.',
      laboratorio: 'Glucosa capilar siempre. Alcoholemia cuando la historia no alcanza. Electrolitos, magnesio y función hepática en el bebedor crónico. Si hay acidosis con brecha elevada, pensar en cetoacidosis alcohólica o en alcoholes tóxicos.',
      dx_diferencial: '<strong>Lo que se confunde con el borracho</strong>: traumatismo craneoencefálico con hematoma subdural, hipoglucemia, encefalopatía de Wernicke, meningitis, estado posictal, hiponatremia, encefalopatía hepática, y la propia abstinencia grave, que cursa con confusión, taquicardia y diaforesis.',
      tx_medico: 'Observación hasta que el paciente camine y se valga, con la vía aérea protegida y la cabeza explorada. No se usan líquidos ni fármacos para "acelerar" la sobriedad: no funcionan.',
      tx_farmacologico: '<strong>Tiamina 100 mg por vía intravenosa o intramuscular al día, de 3 a 5 días</strong>, preferida la vía parenteral si hay desnutrición o malabsorción. La glucosa <strong>no se retrasa</strong> esperando la tiamina: pueden administrarse en cualquier orden o a la vez.',
      criterios_uci: 'Coma con pérdida de reflejos protectores, necesidad de intubación, hipotermia grave o traumatismo asociado.',
      criterios_tips: 'El coma etílico es un diagnóstico de evolución: si el paciente <strong>no mejora en las horas esperadas</strong>, el alcohol no era el único problema. Esa es la regla que evita el subdural que se descubre tarde.',
      criterios_trasplante: 'El alta exige marcha segura, estado mental propio y un lugar adonde ir. Es también el momento de ofrecer tratamiento del consumo.',
      algoritmo: ['Glucosa capilar', 'Explorar la cabeza', 'Posición lateral y vigilancia', 'Tiamina parenteral', 'Revalorar la mejoría esperada', 'Si no mejora, buscar otra causa']
    },
    {
      nombre: 'Barbitúricos, fármacos Z y GHB', color: '#5c3a6e',
      definicion: 'Los depresores que ya casi nadie busca, y que explican el coma cuando la toxicología sale limpia.',
      fisiopatologia: 'Los <strong>barbitúricos</strong> abren directamente el canal de cloro, sin techo de efecto, y por eso deprimen la respiración y la presión arterial por sí solos. Los <strong>fármacos Z</strong>, zolpidem y zopiclona, actúan en el mismo receptor GABA-A y <strong>también los antagoniza el flumazenil</strong>. El <strong>GHB</strong> produce un coma profundo que se resuelve solo en pocas horas, con despertares bruscos y combativos.',
      epidemiologia: 'En una serie australiana de abstinencia de GHB, 135 ingresos, el <strong>16 % desarrolló delirio</strong> y el 30 % se fue contra consejo médico: el diazepam y el baclofeno fueron la base del manejo.',
      factores_riesgo: ['Fenobarbital o primidona prescritos', 'Zolpidem o zopiclona en el anciano', 'Consumo recreativo de GHB o sus precursores', 'Mezcla con alcohol'],
      clinica: 'En el barbitúrico: coma, hipotensión, hipotermia, ausencia de reflejos y, en lo profundo, ampollas cutáneas en zonas de presión. En el GHB: coma que no responde ni a la naloxona ni al flumazenil y que <strong>cede solo, bruscamente, en 2 a 6 horas</strong>. En los fármacos Z: sedación con sonambulismo y amnesia.',
      criterios_dx: 'Clínico y por contexto. El coma del GHB se reconoce por su curso: profundo, con reflejo nauseoso a veces conservado, y resolución rápida y completa.',
      laboratorio: 'El GHB no aparece en ninguna toxicología de rutina. Las concentraciones de barbitúrico se miden en algunos centros y orientan en el fenobarbital.',
      dx_diferencial: 'Opioide que no responde a la naloxona, encefalitis, estado epiléptico no convulsivo, intoxicación por otros sedantes.',
      tx_medico: 'Soporte respiratorio y hemodinámico. <strong>En el barbitúrico, la hipotensión se trata con volumen y vasopresor</strong>; la alcalinización urinaria tiene lugar solo en el fenobarbital, un ácido débil.',
      tx_farmacologico: 'No hay antídoto para el GHB ni para los barbitúricos. Despertar a golpes de estímulo a un paciente con GHB puede desencadenar agitación: se vigila, no se provoca.',
      criterios_uci: 'Coma con necesidad de ventilación, hipotensión que requiere vasopresor, o coma de causa no aclarada.',
      criterios_tips: 'Ante un coma sin explicación con toxicología negativa, la lista corta es: <strong>GHB, fármacos Z, benzodiacepinas nuevas y barbitúricos</strong>. Ninguno de los cuatro sale en la tira de orina.',
      criterios_trasplante: 'Quien usa GHB de forma regular puede entrar en abstinencia grave al ingresar: se anticipa y se vigila.',
      algoritmo: ['Soporte y vía aérea', 'Descartar opioide con naloxona', 'Valorar el curso temporal', 'Vigilar la agitación al despertar', 'Anticipar la abstinencia']
    },
    {
      nombre: 'La mezcla es la regla', color: '#8c2e3a',
      definicion: 'La sobredosis de un solo depresor es la excepción. La combinación de opioide con benzodiacepina o alcohol <strong>multiplica el riesgo de muerte</strong> y cambia el manejo.',
      fisiopatologia: 'Dos frenos distintos se suman: el GABA apaga la corteza y la respuesta de despertar, y el mu quita el estímulo respiratorio. El resultado es una apnea con menos dosis de cada uno de los dos que la que haría falta por separado.',
      epidemiologia: 'En los ensayos reunidos por la revisión del flumazenil, <strong>391 de 596 pacientes (65,6 %) habían tomado varias sustancias</strong>, incluidos etanol, barbitúricos, opioides y antidepresivos tricíclicos. Los sedantes hipnóticos se asocian con fuerza a la muerte por sobredosis de opioide.',
      factores_riesgo: ['Prescripción simultánea de opioide y benzodiacepina', 'Alcohol añadido a cualquiera de los dos', 'Comprimidos de procedencia ilícita con fentanilo oculto', 'Dolor crónico con enfermedad psiquiátrica'],
      clinica: 'Un cuadro intermedio: coma más profundo de lo que explicaría el opioide, con una respuesta parcial a la naloxona. <strong>El paciente respira mejor pero sigue sin despertar</strong>, y eso es lo esperable, no un fracaso del antídoto.',
      criterios_dx: 'Se sospecha siempre. La respuesta incompleta a la naloxona es la pista más útil a pie de cama.',
      laboratorio: 'Paracetamol obligado. Electrocardiograma, porque el antidepresivo tricíclico coingerido cambia por completo la conducta y contraindica el flumazenil.',
      dx_diferencial: 'Opioide solo con lesión cerebral asociada, hipoglucemia, hipercapnia profunda.',
      tx_medico: 'Ventilar y observar. La meta sigue siendo la respiración.',
      tx_farmacologico: 'Naloxona titulada hasta que respire. <strong>No se persigue el despertar con dosis crecientes</strong> cuando la sedación restante es de la benzodiacepina o del alcohol: eso solo precipita abstinencia sin ganar nada.',
      criterios_uci: 'Coma persistente, necesidad de ventilación o de infusión de antídoto.',
      criterios_tips: 'El objetivo de la naloxona es la <strong>ventilación, no la conciencia</strong>. Un paciente que respira bien y sigue dormido por la benzodiacepina se observa; no se le sube la dosis.',
      criterios_trasplante: 'Al alta, hablar de la combinación concreta que lo trajo: es el punto donde una indicación cambia conductas.',
      algoritmo: ['Asumir mezcla', 'Ventilar', 'Naloxona hasta que respire', 'No perseguir el despertar', 'Electrocardiograma', 'Observar la sedación restante']
    },
    {
      nombre: 'Ventilar antes que antagonizar', color: '#2e7a5c',
      definicion: 'La primera maniobra del tema no es un fármaco. Es <strong>bolsa, mascarilla y vía aérea abierta</strong>.',
      fisiopatologia: 'Ventilar corrige la hipercapnia, restaura la oxigenación y previene la descarga simpática que se postula como causa del edema pulmonar cuando se revierte bruscamente una apnea. El riesgo de hacerlo es mínimo.',
      epidemiologia: 'El dato que mejor lo resume: en una sala de consumo supervisado, el <strong>90 % de los episodios se resolvió solo con manejo de la vía aérea</strong>, antes de administrar naloxona.',
      factores_riesgo: ['Vómito y broncoaspiración', 'Obstrucción por la lengua en el paciente en decúbito supino', 'Dentadura postiza', 'Obesidad y cuello corto'],
      clinica: 'Apnea o respiración lenta y superficial que mejora de inmediato con la maniobra de mentón y la tracción mandibular.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Si la ventilación con bolsa es difícil o imposible, pensar en obstrucción por cuerpo extraño, laringoespasmo o <strong>tórax leñoso</strong> por fentanilo, con rigidez de la pared torácica.',
      tx_medico: 'Posición, aspiración, cánula orofaríngea si la tolera, y ventilación con bolsa y mascarilla a frecuencia normal. La intubación orotraqueal es una alternativa legítima a la naloxona, sobre todo si hay vómito o coingesta masiva, porque asegura la ventilación y protege de la broncoaspiración.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Todo paciente intubado por esta causa.',
      criterios_tips: 'Un residente que empieza por la naloxona en un paciente apneico <strong>pierde los primeros dos minutos</strong>, que son los que más valen. El antídoto tarda; la bolsa no.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Abrir la vía aérea', 'Aspirar si hace falta', 'Bolsa y mascarilla', 'Oxígeno', 'Después, el antídoto']
    },
    {
      nombre: 'Naloxona: la dosis justa', color: '#8c2e3a', figura: 'naloxona-dosis',
      definicion: 'El antídoto del opioide, un antagonista competitivo del receptor mu. La discusión actual <strong>no es si darlo, sino cuánto</strong>.',
      fisiopatologia: 'Compite con el opioide por el receptor. La dosis eficaz depende de cuánto opioide hay, de su afinidad, del peso y de la tolerancia del paciente, datos que casi nunca se conocen: por eso la dosis se encuentra probando, no calculando. Inicio menor de 2 minutos por vía intravenosa, de 2 a 5 por vía intramuscular y de 3 a 7 por vía intranasal.',
      epidemiologia: 'Dos escenarios y dos escalas, las dos publicadas. En el <strong>hospital</strong>, con vía venosa y con un paciente posiblemente tolerante, se empieza en <strong>0,04 mg</strong> y se sube cada 2 a 3 minutos: 0,5, 2, 4, 10 y 15 mg; sin respuesta a 15 mg, es poco probable que sea un opioide. <strong>Fuera del hospital</strong>, con un respondedor no médico, la dosis inicial razonable es de <strong>0,4 a 0,8 mg</strong> equivalente intramuscular, repetible cada 2 a 3 minutos. En la serie de Insite, con ese esquema el <strong>74 % necesitó una sola dosis</strong>, el 22 % dos y el 4 % tres, sin que la llegada del fentanilo cambiara esas proporciones.',
      factores_riesgo: ['Tolerancia alta, en la que una dosis grande precipita abstinencia', 'Fentanilo y nitazenos, que pueden exigir más dosis', 'Opioide de acción larga, que sobrevive al antídoto'],
      clinica: 'La meta es que <strong>respire</strong>: frecuencia por encima de 10 a 12 por minuto y ventilación eficaz. No es que despierte, ni que hable, ni que se levante.',
      criterios_dx: 'La respuesta al antídoto apoya el diagnóstico de intoxicación por opioides, aunque no lo prueba.',
      laboratorio: 'No se espera ningún resultado para administrarla.',
      dx_diferencial: 'Falta de respuesta: coingesta de sedantes, lesión cerebral, hipoglucemia, hipoxia prolongada, o que simplemente no era un opioide.',
      tx_medico: 'Ventilación primero y durante. Vigilancia continua después, porque toda dosis única puede ser transitoria.',
      tx_farmacologico: 'Titular con incrementos de <strong>0,1 a 0,2 mg cada 2 a 3 minutos</strong> una vez iniciada, vigilando frecuencia respiratoria, estado de alerta, pupila y frecuencia cardiaca. Puede darse a cualquier paciente, incluido el dependiente: la abstinencia que provoca es desagradable pero no mortal. El <strong>nalmefeno</strong>, con vida media de 10 horas frente a 1,5, está en estudio: por vía intramuscular 1 mg superó a la naloxona intranasal de 4 mg, pero no a la naloxona intramuscular de 2 mg.',
      criterios_uci: 'Necesidad de infusión continua o de intubación.',
      criterios_tips: 'El <strong>sobreantagonismo</strong> tiene cuatro caras, y todas cuestan: abstinencia precipitada; daño físico, con complicaciones pulmonares en el 42 % de los que recibieron más de 4,4 mg frente al 26 % con menos; conducta, con un 10,4 % que se marcha antes de ser valorado y un 14,3 % contra consejo médico; y reputación, porque quien lo vivió no quiere volver a recibirlo. Con 8 mg intranasal frente a 4 mg, el riesgo de abstinencia se multiplicó por <strong>2,5 sin mejorar la supervivencia</strong>.',
      criterios_trasplante: 'Todo paciente revertido sale con naloxona para la casa, con instrucciones para quien conviva con él y con la oferta de tratamiento.',
      algoritmo: ['Ventilar', 'Elegir la dosis según el escenario', 'Subir cada 2 a 3 minutos', 'Meta: que respire', 'Vigilar la recaída', 'Naloxona para la casa al alta']
    },
    {
      nombre: 'Re-sedación: el reloj del antídoto', color: '#2e5c7a',
      definicion: 'La naloxona dura <strong>de 20 a 90 minutos</strong>; casi todos los opioides duran más. La recaída respiratoria no es una complicación rara: es lo previsible.',
      fisiopatologia: 'Cuando el antagonista se elimina, el opioide que sigue en el cuerpo vuelve a ocupar el receptor. Con metadona, parches de fentanilo y presentaciones de liberación prolongada, esa reocupación puede ocurrir varias veces.',
      epidemiologia: 'Es la razón por la que el esquema de observación depende del fármaco y no del paciente.',
      factores_riesgo: ['Metadona', 'Parche de fentanilo, puesto o ingerido', 'Oxicodona u otro opioide de liberación prolongada', 'Buprenorfina', 'Bezoar de comprimidos'],
      clinica: 'El paciente mejora, conversa, y 40 minutos después vuelve a hipoventilar.',
      criterios_dx: 'Se detecta vigilando la frecuencia respiratoria, no la saturación. La capnografía la anticipa.',
      laboratorio: 'Gasometría si hay duda sobre la ventilación.',
      dx_diferencial: 'Broncoaspiración, edema pulmonar, un segundo tóxico que aparece más tarde.',
      tx_medico: 'Observación programada. Tras un opioide de acción corta, <strong>4 a 6 horas</strong> desde la última dosis de antídoto; si fue de acción larga o de liberación prolongada, un mínimo de <strong>8 horas</strong> y, por lo general, ingreso.',
      tx_farmacologico: 'La depresión respiratoria recurrente es indicación de <strong>infusión continua de naloxona</strong> o de intubación orotraqueal. La infusión se mantiene hasta que el esfuerzo respiratorio y el estado mental sean normales, y después se observa de 4 a 6 horas tras suspenderla.',
      criterios_uci: 'Toda infusión de naloxona, todo opioide de acción larga con recaída, y toda intubación.',
      criterios_tips: 'El alta se cuenta desde la <strong>última dosis de antídoto</strong>, no desde la llegada ni desde que el paciente dice estar bien.',
      criterios_trasplante: 'Un paciente que insiste en irse antes de tiempo necesita que se le explique este reloj, no que se le deje firmar el alta voluntaria sin más.',
      algoritmo: ['¿Qué opioide fue?', 'Contar desde la última naloxona', 'Corta: 4 a 6 horas', 'Larga: 8 horas o ingreso', '¿Recaída? Infusión o intubación']
    },
    {
      nombre: 'Flumazenil: a quién sí y a quién no', color: '#4a4e8c', figura: 'flumazenil-filtro',
      definicion: 'El antagonista competitivo del receptor de benzodiacepinas. Existe, funciona, y <strong>casi nunca hace falta</strong>: la decisión es de selección, no de dosis.',
      fisiopatologia: 'Se une al GABA-A entre las subunidades alfa y gamma-2, cerca del sitio de la benzodiacepina, y antagoniza también a los agonistas no benzodiacepínicos como la zopiclona. Inicio de 1 a 2 minutos por vía intravenosa, vida media de eliminación de <strong>40 a 80 minutos</strong>: mucho más corta que la del diazepam, cuya acción puede llegar a 48 horas y la de su metabolito activo a 100.',
      epidemiologia: 'El miedo está medido y es menor de lo que se cree: en la revisión sistemática, las <strong>convulsiones aparecieron en menos del 2 %</strong>, y en el metaanálisis Cochrane en 3 de 498 pacientes (0,6 %) frente a ninguno de 492 controles. Ningún estado epiléptico refractario, ninguna muerte. Los efectos adversos frecuentes fueron agitación y síntomas digestivos; los graves, arritmias supraventriculares y taquicardia (7 frente a 2).',
      factores_riesgo: ['<strong>Coingesta de antidepresivos tricíclicos</strong>, que es con lo que se asociaron la mayoría de las convulsiones', 'Dependencia a benzodiacepinas, en quien precipita abstinencia y convulsión', 'Epilepsia tratada con benzodiacepinas', 'Traumatismo craneal previo', 'Signos que no son de sedante: hiperreflexia, mioclonías o taquicardia'],
      clinica: 'Revierte la sedación en 1 o 2 minutos cuando funciona. La <strong>re-sedación</strong> es esperable y obliga a observar o a repetir dosis.',
      criterios_dx: 'El candidato razonable es el paciente con <strong>sedación por benzodiacepina conocida y aislada</strong>, sin tricíclicos, sin dependencia, sin epilepsia, sin convulsión previa y sin ninguno de los signos que no son de sedante. La serie de 731 pacientes que no tuvo arritmias ni convulsiones excluyó exactamente a esos.',
      laboratorio: '<strong>Electrocardiograma antes de administrarlo.</strong> Un QRS ancho o cualquier dato de tricíclico lo contraindica.',
      dx_diferencial: 'Si el coma no es de benzodiacepina, el flumazenil no hará nada y habrá añadido un riesgo sin beneficio.',
      tx_medico: 'Para la inmensa mayoría de las sobredosis de benzodiacepina, la conducta correcta es <strong>observar con la vía aérea protegida</strong>. También es la indicación de elección para revertir una sedación iatrogénica durante un procedimiento, que es para lo que está autorizado.',
      tx_farmacologico: 'Dosis autorizada: <strong>0,2 a 0,3 mg por vía intravenosa en 15 segundos</strong>; si no recupera el estado de alerta en 60 segundos, 0,1 mg cada minuto, hasta 1 mg en anestesia o 2 mg en cuidados intensivos. La dosis total habitual es de 0,3 a 0,6 mg. La biodisponibilidad oral es del 0,17 %, así que la vía oral no sirve.',
      criterios_uci: 'Quien lo recibe necesita vigilancia prolongada por la re-sedación, y quien convulsiona, manejo en área de choque.',
      criterios_tips: 'La regla práctica: el flumazenil <strong>no es para despertar a un paciente que respira</strong>. Su lugar es la sedación iatrogénica y, como mucho, el caso muy seleccionado en que evitaría una intubación.',
      criterios_trasplante: 'Observar al menos dos horas tras la última dosis, porque la benzodiacepina sobrevive al antídoto.',
      algoritmo: ['¿Es benzodiacepina aislada?', 'Electrocardiograma', 'Descartar tricíclicos y dependencia', '0,2 mg en 15 segundos', '0,1 mg cada minuto', 'Vigilar la re-sedación']
    },
    {
      nombre: 'El paro por opioides', color: '#8c2e3a',
      definicion: 'El paro cardiaco de la sobredosis es <strong>hipóxico</strong>: el corazón se detiene porque el paciente dejó de respirar, no por una arritmia primaria.',
      fisiopatologia: 'Minutos de apnea producen hipoxemia e hipercapnia profundas, y el ritmo inicial suele ser no desfibrilable. Por eso la ventilación tiene aquí un papel mayor que en el paro de origen cardiaco.',
      epidemiologia: 'La revisión sistemática del grupo de soporte vital avanzado del ILCOR revisó 1051 estudios y encontró 6 observacionales: <strong>ninguna intervención avanzada específica del opioide demostró beneficio</strong>, con certeza de la evidencia muy baja. De cinco estudios sobre naloxona, dos mostraron mejores desenlaces y tres no encontraron asociación. El <strong>bicarbonato se asoció a menor supervivencia</strong> al alta hospitalaria.',
      factores_riesgo: ['Tiempo prolongado hasta el primer auxilio', 'Consumo a solas', 'Fentanilo y análogos', 'Mezcla con sedantes'],
      clinica: 'Paciente sin pulso tras un periodo de apnea, habitualmente en asistolia o actividad eléctrica sin pulso.',
      criterios_dx: 'El de cualquier paro. El antecedente orienta, no cambia el algoritmo.',
      laboratorio: 'Lo del paro: gasometría, potasio, glucosa.',
      dx_diferencial: 'Otras causas de paro con ritmo no desfibrilable: hipoxia de otro origen, hipovolemia, intoxicación por otro tóxico.',
      tx_medico: '<strong>Reanimación cardiopulmonar de alta calidad y ventilación</strong>, exactamente como en cualquier otro paro. Es lo único con evidencia.',
      tx_farmacologico: 'La naloxona intraparo no tiene evidencia de beneficio y no debe retrasar ni sustituir las compresiones ni la ventilación. El bicarbonato no se usa.',
      criterios_uci: 'Todo retorno de circulación espontánea, con cuidados posparo.',
      criterios_tips: 'La conclusión que conviene llevar a la guardia: en el paro por opioides, <strong>lo que salva es lo de siempre</strong>, no un antídoto. La naloxona pertenece al momento previo, cuando todavía hay pulso y falta la respiración.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Reconocer el paro', 'Compresiones y ventilación', 'Vía aérea avanzada temprana', 'Seguir el algoritmo estándar', 'Cuidados posparo']
    },
    {
      nombre: 'Lo que se pide y lo que no', color: '#2e5c7a',
      definicion: 'Tres estudios cambian la conducta, uno rara vez, y una trampa de laboratorio se repite en todas las guardias.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'La toxicología en orina sigue pidiéndose de rutina y casi nunca modifica el tratamiento.',
      factores_riesgo: ['Esperar un resultado antes de ventilar', 'Confiar en una toxicología negativa', 'Tomar una concentración de opioide como medida de gravedad'],
      clinica: 'No aplica.',
      criterios_dx: 'Lo que decide es la exploración: frecuencia respiratoria, estado de alerta, pupila y glucosa capilar.',
      laboratorio: '<strong>Glucosa capilar</strong> en todos y en el primer minuto. <strong>Paracetamol sérico</strong> en todos, por los productos combinados y porque su hepatotoxicidad se pasa por alto. <strong>Gasometría</strong> para medir la hipoventilación. Creatina cinasa, función renal y transaminasas según el tiempo de inmovilidad y la hipoxemia. Electrocardiograma si se contempla el flumazenil o hay sospecha de tricíclicos. La <strong>toxicología en orina casi nunca cambia nada</strong>, y las concentraciones cuantitativas de opioide no sirven.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'No aplica.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La trampa: una tira de orina negativa para opioides <strong>no descarta fentanilo ni metadona</strong>, que las pruebas estándar detectan mal. Un resultado negativo nunca justifica no dar naloxona a un paciente apneico.',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['Glucosa capilar', 'Paracetamol', 'Gasometría', 'Creatina cinasa si estuvo inmóvil', 'Electrocardiograma si se piensa en flumazenil']
    },
    {
      nombre: 'Descontaminar: casi nunca', color: '#5c3a6e',
      definicion: 'El carbón activado tiene un lugar <strong>estrecho</strong> en este tema, y fuera de él hace daño.',
      fisiopatologia: 'Adsorbe el tóxico que sigue en el tubo digestivo. Pasada la primera hora, lo que quedaba ya se absorbió o está en un bezoar que el carbón no alcanza.',
      epidemiologia: 'No aplica.',
      factores_riesgo: ['Estado de alerta deprimido, que es la regla en este tema', 'Vómito', 'Necesidad previsible de intubación'],
      clinica: 'No aplica.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'El carbón se reserva para quien llega <strong>dentro de la primera hora</strong> tras la ingesta y tiene la vía aérea protegida o el estado de alerta conservado. Fuera de esa ventana no aporta nada y, además, <strong>dificulta ver la anatomía durante la intubación</strong>. En el paciente que ingirió un parche de fentanilo, la irrigación intestinal total con polietilenglicol puede acelerar su eliminación.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En un intoxicado somnoliento, el carbón es un riesgo de broncoaspiración disfrazado de tratamiento. La pregunta previa no es "¿cuánto tiempo pasó?" sino "<strong>¿este paciente protege su vía aérea?</strong>".',
      criterios_trasplante: 'No aplica.',
      algoritmo: ['¿Menos de una hora?', '¿Protege la vía aérea?', 'Si ambas, carbón', 'Si no, soporte', 'Parche ingerido: irrigación intestinal']
    },
    {
      nombre: 'Las complicaciones de estar tirado', color: '#7a4a2e',
      definicion: 'El daño que no produce el fármaco sino las horas de inmovilidad, y que aparece cuando el paciente ya está despierto.',
      fisiopatologia: 'Un músculo comprimido contra el suelo se necrosa y libera mioglobina, que precipita en el túbulo renal. La fascia no cede, así que la presión dentro del compartimento sube hasta cerrar la perfusión. El frío ambiental enfría a quien no se mueve.',
      epidemiologia: 'Son las complicaciones que explican la mayor parte del daño orgánico de quien sobrevivió a la sobredosis.',
      factores_riesgo: ['Horas en el suelo o en una misma posición', 'Peso del propio cuerpo sobre un compartimento', 'Ambiente frío', 'Hipoxemia prolongada'],
      clinica: '<strong>Rabdomiólisis</strong>: orina oscura, dolor muscular, elevación de creatina cinasa. <strong>Síndrome compartimental</strong>: compartimento firme, hinchado y doloroso, con dolor desproporcionado al estiramiento pasivo. <strong>Hipotermia</strong>, a veces por el ambiente y a veces por intentos de "despertarlo" con agua fría. <strong>Edema pulmonar</strong>: hipoxemia que persiste tras el antídoto y estertores que aparecen cuando vuelve el flujo de aire.',
      criterios_dx: 'Rabdomiólisis es una creatina cinasa de <strong>cinco veces el límite superior</strong>. El síndrome compartimental se confirma midiendo presiones, y esa decisión es quirúrgica.',
      laboratorio: 'Creatina cinasa, función renal, electrolitos con potasio y calcio, examen general de orina, transaminasas y paracetamol.',
      dx_diferencial: 'La hipoxemia persistente puede ser edema pulmonar, broncoaspiración o neumonía. La elevación de transaminasas puede ser hipoxémica o por paracetamol.',
      tx_medico: '<strong>Líquidos</strong> para la rabdomiólisis, sin bicarbonato, porque no mejora los desenlaces. Interconsulta quirúrgica urgente ante sospecha de síndrome compartimental, por posible fasciotomía. Recalentamiento si hay hipotermia.',
      tx_farmacologico: 'N-acetilcisteína si el paracetamol o las transaminasas lo indican. En el edema pulmonar, <strong>no se usan diuréticos</strong>: el problema no es sobrecarga de volumen, y pueden empeorar la falla renal por mioglobina.',
      criterios_uci: 'Hipoxemia grave que requiere presión positiva, falla renal, o inestabilidad.',
      criterios_tips: 'La naloxona <strong>no causa edema pulmonar</strong>: estaba presente en casi todos los casos mortales ya antes de que el antídoto existiera, y no aparece en quienes reciben infusiones grandes. Lo que ocurre es que los estertores solo se oyen cuando vuelve a haber flujo de aire.',
      criterios_trasplante: 'Un paciente con creatina cinasa en ascenso no se va a casa aunque esté despierto y tranquilo.',
      algoritmo: ['Palpar los compartimentos', 'Creatina cinasa y función renal', 'Líquidos sin bicarbonato', 'Radiografía si persiste la hipoxemia', 'Cirugía si hay compartimental']
    },
    {
      nombre: 'Abstinencia alcohólica: el otro reloj', color: '#7a4a2e', figura: 'reloj-abstinencia',
      definicion: 'Mientras el paciente se despeja de la intoxicación, empieza a correr el reloj de la abstinencia. Es la complicación que <strong>aparece en el turno siguiente</strong>.',
      fisiopatologia: 'El cerebro adaptado al alcohol compensa la inhibición crónica con menos actividad GABA y más glutamatérgica. Al retirarlo, esa compensación queda al descubierto y produce hiperexcitabilidad.',
      epidemiologia: 'La <strong>convulsión por abstinencia aparece entre las 8 y las 48 horas</strong> tras el cese o la reducción, con el pico alrededor de las <strong>24 horas</strong>. Solo se diagnostica como tal si hay historia clara de cese o reducción en las 24 a 48 horas previas.',
      factores_riesgo: ['Convulsión previa por abstinencia', 'Delirio por abstinencia previo', 'Consumo diario alto y prolongado', 'Enfermedad médica aguda concomitante', 'Hipomagnesemia'],
      clinica: 'Temblor, ansiedad, diaforesis, taquicardia e hipertensión; después, alucinosis o convulsión tonicoclónica generalizada. La convulsión puede ocurrir <strong>sin ningún otro signo llamativo de abstinencia</strong>.',
      criterios_dx: 'Clínico, con un instrumento validado para medir la gravedad. El <strong>CIWA-Ar</strong> es el habitual. La escala PAWSS predice quién llegará a un CIWA-Ar de 15 o más, con sensibilidad del 93,1 % y especificidad del 99,5 %.',
      laboratorio: 'Biometría y química completa con enzimas hepáticas y magnesio. <strong>El tratamiento no se retrasa esperando resultados.</strong> Primera convulsión o patrón nuevo: exploración neurológica completa, imagen y, si procede, punción lumbar y electroencefalograma.',
      dx_diferencial: 'Intoxicación grave, que imita la abstinencia con confusión, taquicardia y diaforesis; infección; hipoglucemia; hipertiroidismo; abstinencia de benzodiacepinas; síndrome serotoninérgico.',
      tx_medico: 'Ambiente tranquilo, hidratación y reposición de electrolitos. <strong>Magnesio</strong> si hay hipomagnesemia, arritmia o convulsión previa por abstinencia; fósforo si está por debajo de 1 mg/dL. Tras una convulsión, observar <strong>24 horas</strong>, o un mínimo de 6 si no hay observación continua, revalorando cada 1 a 2 horas.',
      tx_farmacologico: '<strong>Benzodiacepinas</strong>, el único tratamiento con evidencia sólida en urgencias: tras una convulsión por abstinencia, 2 mg de lorazepam intravenoso bajaron la recurrencia a 6 horas de <strong>24,4 % a 3,0 %</strong>, con razón de momios de 10,4. Ninguna benzodiacepina ha demostrado ser superior a otra. <strong>La fenitoína no sirve</strong>: tres ensayos no mostraron diferencia frente a placebo. La <strong>tiamina</strong>, 100 mg parenteral al día de 3 a 5 días, previene la encefalopatía de Wernicke y puede administrarse con la glucosa en cualquier orden.',
      criterios_uci: 'Abstinencia grave con necesidad de dosis altas repetidas, delirio, inestabilidad o compromiso respiratorio.',
      criterios_tips: 'Sobre el <strong>fenobarbital</strong>: un ensayo con 10 mg/kg intravenoso redujo el ingreso a terapia intensiva del 25,5 % al 7,8 %, pero los revisores lo calificaron de alto riesgo de sesgo, y el metaanálisis de ocho estudios y 2012 episodios <strong>no encontró diferencia</strong> frente a benzodiacepinas en ingreso a terapia intensiva (RR 0,92), ingreso hospitalario (0,98) ni efectos adversos (1,1). Se usa, pero no porque la evidencia de urgencias lo respalde.',
      criterios_trasplante: 'El alta a manejo ambulatorio exige CIWA-Ar menor de 10, o de 10 a 18 sin factores que compliquen, <strong>no estar intoxicado</strong>, sin antecedente de abstinencia complicada ni comorbilidad grave, y poder cumplir el seguimiento.',
      algoritmo: ['Fechar la última copa', 'Medir con CIWA-Ar', 'Benzodiacepina guiada por síntomas', 'Tiamina parenteral', 'Magnesio si procede', 'Observar 24 horas tras una convulsión']
    },
    {
      nombre: 'Delirio por abstinencia', color: '#8c2e3a',
      definicion: 'La forma grave de la abstinencia alcohólica: delirio con hiperactividad autonómica. Aparece <strong>24 a 48 horas</strong> tras el cese, y puede hacerlo hasta 3 a 5 días después.',
      fisiopatologia: 'La misma hiperexcitabilidad, llevada al extremo, con alteración global de la atención y de la conciencia.',
      epidemiologia: 'Quien ya tuvo una convulsión por abstinencia tiene más riesgo de otra y de progresar al delirio.',
      factores_riesgo: ['Convulsión por abstinencia en este episodio', 'Delirio por abstinencia previo', 'Enfermedad aguda concomitante', 'Edad avanzada', 'Alteración hidroelectrolítica'],
      clinica: 'Desorientación, alucinaciones visuales, agitación, fiebre, taquicardia, hipertensión y diaforesis profusa. Conviene distinguirlo de la <strong>alucinosis alcohólica</strong>, que son alucinaciones sobre todo auditivas con el sensorio conservado.',
      criterios_dx: 'Se usa una escala estructurada: <strong>CAM-ICU, RASS, DDS o MINDS</strong>. Y una advertencia explícita: <strong>el CIWA-Ar no sirve en el paciente con delirio</strong>, porque depende de síntomas que el paciente debe referir.',
      laboratorio: 'Lo de cualquier delirio, más glucosa, electrolitos, magnesio, fósforo y una búsqueda activa de infección.',
      dx_diferencial: 'Encefalopatía hepática, infección del sistema nervioso, hipoglucemia, cetoacidosis, trastorno psicótico inducido por sustancias y delirio por otra causa.',
      tx_medico: '<strong>Acceso intravenoso inmediato</strong> para fármacos y líquidos. Sujeción solo si hace falta para evitar lesiones. La meta de sedación es una <strong>somnolencia ligera</strong>, no la inconsciencia.',
      tx_farmacologico: '<strong>Benzodiacepinas de primera línea</strong>, por vía intravenosa cuando se pueda; la administración intermitente es tan eficaz como la infusión continua y más barata. Pueden hacer falta dosis muy superiores a las habituales y no debe dudarse en darlas, vigilando sobresedación y depresión respiratoria. Los <strong>antipsicóticos</strong> solo como coadyuvante, nunca en monoterapia. Los <strong>alfa-2 agonistas, los betabloqueadores y el paraldehído no deben usarse</strong>. Con dosis altas repetidas de lorazepam o diazepam, vigilar hiponatremia y acidosis metabólica.',
      criterios_uci: 'Casi siempre: por la dosis de sedante, por la vigilancia respiratoria y por la inestabilidad autonómica.',
      criterios_tips: 'Si el delirio dura más de <strong>72 horas</strong>, hay que pensar en delirio por fármacos o en abstinencia de otro agente gabaérgico, como gabapentina o carisoprodol, y ajustar en consecuencia.',
      criterios_trasplante: 'El paciente que sale de un delirio por abstinencia necesita plan de tratamiento del consumo antes del alta, no solo la receta del sedante.',
      algoritmo: ['Reconocerlo con una escala estructurada', 'Acceso intravenoso', 'Benzodiacepina hasta somnolencia ligera', 'Antipsicótico solo como coadyuvante', 'Buscar la causa médica añadida', '¿Más de 72 horas? Replantear']
    },
    {
      nombre: 'El alta: cuándo y con qué', color: '#2e7a5c',
      definicion: 'La decisión final del tema, y la que más se equivoca: <strong>el paciente despierto no es el paciente dado de alta</strong>.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'Una parte importante de los pacientes revertidos se marcha antes de tiempo: en una serie de 1009 sobredosis presuntas por fentanilo, el <strong>10,4 % se fue antes de ser valorado</strong> por un médico y el 14,3 % se retiró contra consejo tras la valoración. Una reversión brusca y desagradable contribuye a esa fuga.',
      factores_riesgo: ['Abstinencia precipitada por una dosis excesiva de antídoto', 'Opioide de acción larga no identificado', 'Falta de domicilio o de acompañante', 'Intento suicida no explorado'],
      clinica: 'Despierto, orientado, con signos vitales normales y <strong>frecuencia respiratoria normal mantenida</strong> durante todo el periodo de observación.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Antes del alta deben estar resueltos: glucosa, paracetamol y creatina cinasa si se pidió.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tras un opioide de acción corta, observar <strong>4 a 6 horas</strong> desde la última dosis de naloxona. Si fue de acción larga, liberación prolongada o parche, un mínimo de <strong>8 horas</strong> y habitualmente ingreso. Tras una infusión, 4 a 6 horas desde que se suspendió. En la abstinencia alcohólica, los criterios son los de la guía: CIWA-Ar menor de 10, o de 10 a 18 sin complicaciones, <strong>no intoxicado</strong>, sin antecedente de abstinencia complicada, sin comorbilidad grave y capaz de acudir al seguimiento.',
      tx_farmacologico: 'Al alta: <strong>naloxona para la casa</strong> con instrucciones para quien conviva con el paciente, y oferta de tratamiento del trastorno por consumo. En la abstinencia controlada que se va a casa, puede darse una receta corta, de 1 o 2 días, hasta la consulta de seguimiento.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Determinar <strong>por qué</strong> ocurrió la sobredosis es parte del alta: identifica a quien necesita valoración psiquiátrica o tratamiento del consumo, y es la diferencia entre un alta y un episodio que se repite.',
      criterios_trasplante: 'Prevención, en una frase por grupo: en quien usa opioides, naloxona en casa y no consumir a solas; en quien toma benzodiacepinas, revisar la indicación y no sumarlas al alcohol; en quien bebe, anticipar la abstinencia antes de que ocurra, no cuando ya ocurrió.',
      algoritmo: ['Contar desde la última dosis de antídoto', 'Verificar la respiración en todo el periodo', 'Resolver paracetamol y creatina cinasa', '¿Por qué pasó?', 'Naloxona para la casa', 'Cita de seguimiento']
    }
  ],
  clasificacion: {
    compensada_descompensada: 'Las cifras que gobiernan el tema, con su fuente. <strong>Frecuencia respiratoria de 12 por minuto o menos</strong> en quien no está dormido: el umbral que define la intoxicación por opioides. <strong>Naloxona</strong>: 0,04 mg de inicio en el hospital, hasta 15 mg en total, frente a 0,4 a 0,8 mg de inicio fuera del hospital, y una duración de 20 a 90 minutos que obliga a observar 4 a 6 horas, u 8 si el opioide fue de acción larga. <strong>Flumazenil</strong>: 0,2 a 0,3 mg en 15 segundos, hasta 1 o 2 mg, con convulsiones en menos del 2 %. <strong>Abstinencia</strong>: convulsión entre las 8 y las 48 horas con pico a las 24, delirio entre las 24 y las 48 y hasta los 3 a 5 días, y un CIWA-Ar menor de 10 que autoriza el manejo ambulatorio. Donde dos fuentes no coinciden, como en la dosis inicial de naloxona, aparecen las dos con su escenario.',
    escalas: [
      { nombre: '¿Cuál depresor domina?', componentes: 'Frecuencia respiratoria · pupilas · reflejos · curso · respuesta al antídoto', formula: 'Cruza los hallazgos que separan el patrón del opioide del patrón del sedante GABA, con el peso que cada uno tiene.', interpretacion: 'Dice qué patrón domina y, sobre todo, cuándo el cuadro no encaja con ninguno y hay que buscar otra causa. No sustituye a la exploración: la ordena.' },
      { nombre: 'Naloxona: dosis y escalera', componentes: 'Escenario · peso · sospecha de tolerancia · opioide implicado', formula: 'Elige la escalera del hospital, que empieza en 0,04 mg, o la extrahospitalaria, que empieza en 0,4 a 0,8 mg, y calcula la infusión a partir de la dosis que funcionó.', interpretacion: 'Imprime la secuencia completa con los tiempos, la dosis total máxima y el momento en que la falta de respuesta deja de apoyar el diagnóstico.' },
      { nombre: 'Flumazenil: ¿es candidato?', componentes: 'Benzodiacepina aislada · tricíclicos · dependencia · epilepsia · signos no sedantes', formula: 'Aplica el filtro de las series publicadas: cada contraindicación presente excluye al paciente.', interpretacion: 'Responde sí o no, dice cuál criterio lo excluyó y, cuando procede, imprime la dosis autorizada con su tiempo de observación.' },
      { nombre: 'CIWA-Ar', componentes: 'Diez ítems de abstinencia alcohólica', formula: 'Suma los diez ítems, de 0 a 7 cada uno salvo la orientación, que va de 0 a 4, para un máximo de 67 puntos.', interpretacion: 'Menos de 10 es leve, de 10 a 18 moderada y 19 o más grave. Da también la conducta y recuerda que no debe usarse en el paciente con delirio.' },
      { nombre: 'Observación y alta', componentes: 'Tóxico · antídoto usado · hora de la última dosis · estado actual', formula: 'Cuenta desde la última dosis de antídoto, no desde el ingreso, y aplica el plazo que corresponde al fármaco.', interpretacion: 'Dice a qué hora puede valorarse el alta y qué requisitos faltan, incluidos los de la guía de abstinencia.' }
    ]
  },
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas cada vez que se entra al cuarto: ¿cómo respira?, ¿cuánto falta para que el antídoto deje de actuar? y ¿ya empezó la abstinencia?',
    parametros: [
      'Frecuencia respiratoria contada un minuto entero, cada 15 minutos mientras se titula el antídoto y cada hora después',
      'Capnografía donde la haya, sobre todo tras un opioide de acción larga: avisa antes que la oximetría',
      'Estado de alerta en cada valoración, con una escala estable; la somnolencia que progresa es recaída hasta demostrar lo contrario',
      'Hora exacta de la última dosis de antídoto, anotada en el expediente: es desde ahí que se cuenta el alta',
      'Glucosa capilar si reaparece la confusión, en todo bebedor y en todo paciente que no despierta como se esperaba',
      'Signos de abstinencia desde el primer turno en el bebedor: temblor, diaforesis, taquicardia, ansiedad',
      'CIWA-Ar seriado cuando hay abstinencia alcohólica, salvo si el paciente tiene delirio, donde se usa CAM-ICU o RASS',
      'Creatina cinasa y diuresis en quien estuvo inmóvil, con los compartimentos palpados en cada visita',
      'Resultado de paracetamol revisado antes del alta, siempre'
    ],
    criterios_uci_general: 'Necesidad de ventilación mecánica o de infusión de naloxona; opioide de acción larga con recaída respiratoria; delirio por abstinencia; dosis altas repetidas de benzodiacepina; hipoxemia que requiere presión positiva; inestabilidad hemodinámica, y coma que no se explica tras el antídoto.',
    criterios_tips_general: 'Tres atajos que se repiten en cada guardia: la meta de la naloxona es la respiración y no el despertar; el alta se cuenta desde la última dosis de antídoto; y una sobredosis "solo de benzodiacepinas" que deja de respirar tiene un fármaco por encontrar.',
    criterios_trasplante_general: 'Antes del alta: naloxona para la casa en quien usa opioides, con instrucciones para su familia; valoración de salud mental en toda ingesta voluntaria; oferta de tratamiento del trastorno por consumo; conciliación de la prescripción de benzodiacepinas; y cita de seguimiento con fecha, no con una recomendación general.',
    prevencion: 'En quien usa opioides: naloxona en casa, no consumir a solas, y saber que la tolerancia se pierde en pocos días de abstinencia, que es cuando ocurren muchas muertes. En quien toma benzodiacepinas: revisar si la indicación sigue vigente, evitar la prescripción simultánea con opioides y no sumar alcohol. En quien bebe: anticipar la abstinencia en cada ingreso, pautar tiamina sin esperar a que haya síntomas, y aprovechar la visita a urgencias para ofrecer tratamiento. Y en la casa con niños: ningún opioide ni sedante fuera de su envase ni al alcance, porque en el niño pequeño la intoxicación es más grave y más prolongada de lo que su dosis haría pensar.'
  }
};

export const compCites = {
  'Dos frenos, un solo coma': { definicion: [1], fisiopatologia: [1], epidemiologia: [3], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [2], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_trasplante: [1, 2] },
  'La respiración es la que decide': { definicion: [1], fisiopatologia: [1], epidemiologia: [8], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [2], criterios_tips: [2] },
  'La miosis que no basta': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1] },
  'Opioides: la cinética que se rompe': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_trasplante: [1] },
  'Benzodiacepinas: casi nunca matan solas': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], clinica: [3], criterios_dx: [1], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [1] },
  'Alcohol: el coma etílico y lo que lo imita': { definicion: [4], epidemiologia: [5], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4], criterios_trasplante: [4] },
  'Barbitúricos, fármacos Z y GHB': { definicion: [3], fisiopatologia: [3], epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], criterios_trasplante: [9] },
  'La mezcla es la regla': { definicion: [1], fisiopatologia: [1], epidemiologia: [3], clinica: [2], criterios_dx: [2], laboratorio: [1, 3], tx_medico: [1], tx_farmacologico: [2], criterios_tips: [2] },
  'Ventilar antes que antagonizar': { definicion: [1], fisiopatologia: [1], epidemiologia: [2], dx_diferencial: [2], tx_medico: [1] },
  'Naloxona: la dosis justa': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1, 2], clinica: [2], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [2] },
  'Re-sedación: el reloj del antídoto': { definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1] },
  'Flumazenil: a quién sí y a quién no': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'El paro por opioides': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], criterios_dx: [7], laboratorio: [7], tx_medico: [7], tx_farmacologico: [7], criterios_tips: [7] },
  'Lo que se pide y lo que no': { definicion: [1], epidemiologia: [1], criterios_dx: [1, 4], laboratorio: [1, 4], criterios_tips: [1] },
  'Descontaminar: casi nunca': { definicion: [1], fisiopatologia: [1], tx_medico: [1], criterios_tips: [1] },
  'Las complicaciones de estar tirado': { definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Abstinencia alcohólica: el otro reloj': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4, 5], criterios_tips: [5, 6], criterios_trasplante: [4] },
  'Delirio por abstinencia': { definicion: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], criterios_uci: [4], criterios_tips: [4] },
  'El alta: cuándo y con qué': { definicion: [1], epidemiologia: [2], clinica: [1], laboratorio: [1], tx_medico: [1, 4], tx_farmacologico: [2, 4], criterios_tips: [1], criterios_trasplante: [2, 4] }
};

export const estigmasTitulo = 'Signos a pie de cama';
export const estigmas = [
  { s: '12', p: 'o menos', desc: 'Frecuencia respiratoria por minuto en quien no está dormido: el umbral que orienta con fuerza a intoxicación por opioides, sobre todo con miosis o estupor.' },
  { s: '👁', p: 'Miosis', desc: 'Pupila puntiforme reactiva. Apoya, pero <strong>sola no basta</strong>: tramadol, meperidina y propoxifeno pueden no darla, y antipsicóticos, anticonvulsivos y etanol sí la dan sin depresión respiratoria.' },
  { s: '😴', p: 'Coma que ronca', desc: 'Sedante GABA puro: duerme profundo con respiración conservada. Si ese paciente deja de respirar, falta un fármaco por encontrar o la vía aérea está obstruida.' },
  { s: '🩹', p: 'Parche oculto', desc: 'Fentanilo transdérmico en axila, periné, escroto u orofaringe. Se busca con el paciente desvestido, también cuando nadie sospecha fentanilo.' },
  { s: '🫁', p: 'Tórax rígido', desc: 'Rigidez de la pared torácica y laringoespasmo por fentanilo, el llamado tórax leñoso: aparece en minutos y hace muy difícil ventilar con bolsa.' },
  { s: '💧', p: 'Estertores nuevos', desc: 'Edema pulmonar que solo se oye cuando vuelve el flujo de aire tras revertir la apnea. No lo causa la naloxona, y no se trata con diuréticos.' },
  { s: '🦵', p: 'Compartimento duro', desc: 'Masa muscular firme, hinchada y dolorosa en quien pasó horas inmóvil. Obliga a medir presiones y a llamar al cirujano.' },
  { s: '🥶', p: 'Hipotermia', desc: 'Por el ambiente o por intentos de reanimar al paciente con agua fría. Enmascara el examen neurológico y prolonga el metabolismo del tóxico.' },
  { s: '🤲', p: 'Temblor distal', desc: 'Primer signo de abstinencia alcohólica en el bebedor que lleva horas sin beber. Aparece mientras el paciente se despeja, y anuncia el otro reloj.' },
  { s: '👀', p: 'Alucinosis', desc: 'Alucinaciones, sobre todo auditivas, con el sensorio conservado. No es delirio por abstinencia, pero avisa de que puede venir.' }
];

export const escalaRefs = {
  '¿Cuál depresor domina?': [1],
  'Naloxona: dosis y escalera': [1, 2],
  'Flumazenil: ¿es candidato?': [3],
  'CIWA-Ar': [4],
  'Observación y alta': [1, 4]
};
export const escalaCalc = {
  '¿Cuál depresor domina?': 'cualDepresor',
  'Naloxona: dosis y escalera': 'naloxonaDosis',
  'Flumazenil: ¿es candidato?': 'flumazenilCandidato',
  'CIWA-Ar': 'ciwaAr',
  'Observación y alta': 'observacionAlta'
};

export const compGroups = [
  { titulo: 'Dos frenos y un solo coma', desc: 'Qué comparten las tres familias, qué las separa y por qué la respiración es el dato que decide.', items: ['Dos frenos, un solo coma', 'La respiración es la que decide', 'La miosis que no basta'] },
  { titulo: 'Cada familia con su cara', desc: 'El opioide, la benzodiacepina, el alcohol y los depresores que nadie busca; y la mezcla, que es lo normal.', items: ['Opioides: la cinética que se rompe', 'Benzodiacepinas: casi nunca matan solas', 'Alcohol: el coma etílico y lo que lo imita', 'Barbitúricos, fármacos Z y GHB', 'La mezcla es la regla'] },
  { titulo: 'Ventilar, antagonizar, vigilar', desc: 'El orden de las maniobras, las dos escaleras de la naloxona, el filtro del flumazenil y el paro.', items: ['Ventilar antes que antagonizar', 'Naloxona: la dosis justa', 'Re-sedación: el reloj del antídoto', 'Flumazenil: a quién sí y a quién no', 'El paro por opioides'] },
  { titulo: 'Lo que se pide y el daño que ya está hecho', desc: 'Los estudios que cambian la conducta, el carbón que casi nunca toca, y lo que dejan las horas de inmovilidad.', items: ['Lo que se pide y lo que no', 'Descontaminar: casi nunca', 'Las complicaciones de estar tirado'] },
  { titulo: 'El otro reloj', desc: 'La abstinencia que empieza mientras el paciente se despeja, su forma grave, y la decisión del alta.', items: ['Abstinencia alcohólica: el otro reloj', 'Delirio por abstinencia', 'El alta: cuándo y con qué'] }
];

export const complicacionesIntro = '<p style="margin:0 0 10px;">Diecinueve fichas en cinco bloques. Los tres primeros son el camino de la guardia: reconocer el patrón, ventilar, antagonizar con medida y vigilar la recaída. Los dos últimos son lo que se olvida cuando el paciente ya despertó: el daño que dejaron las horas en el suelo, y la abstinencia que empieza justo entonces.</p>';

export const modalLabels = {
  criterios_uci: 'Cuándo sube de nivel',
  criterios_tips: 'La perla',
  criterios_trasplante: 'Antes del alta'
};

export const diagnosticoIntro = '<p style="margin:0 0 10px;">Dos cuadros que se parecen y se manejan distinto. La columna de la izquierda es el paciente que no respira, que es el que mata; la de la derecha, el que solo duerme. La diferencia se mide contando la respiración un minuto entero, no mirando la saturación.</p>';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocerlo' },
  { id: 'clasificacion', label: 'Umbrales' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Depresión del estado de alerta', color: '#4a4e8c', target: 'definicion' },
  branches: [
    { title: '¿Respira mal?', sub: '12 por minuto o menos', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Bolsa y mascarilla', sub: 'Antes que el antídoto', color: '#2e7a5c', target: 'complicaciones' },
      { title: 'Naloxona titulada', sub: 'Meta: que respire', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Sin respuesta a 15 mg', sub: 'Buscar otro depresor', color: '#5c3a6e', target: 'complicaciones' }
    ] },
    { title: '¿Solo duerme?', sub: 'Respiración conservada', color: '#4a4e8c', target: 'diagnostico', leaves: [
      { title: 'Observar y vigilar', sub: 'La mayoría despierta sola', color: '#4a4e8c', target: 'complicaciones' },
      { title: 'Flumazenil con filtro', sub: 'Sin tricíclicos ni dependencia', color: '#4a4e8c', target: 'clasificacion' }
    ] },
    { title: 'Ya despertó', sub: 'Corren los dos relojes', color: '#7a4a2e', target: 'seguimiento', leaves: [
      { title: 'Reloj del antídoto', sub: 'Recaída respiratoria', color: '#2e5c7a', target: 'complicaciones' },
      { title: 'Reloj de la abstinencia', sub: 'Temblor, convulsión, delirio', color: '#7a4a2e', target: 'complicaciones' },
      { title: 'Decidir el alta', sub: 'Desde la última dosis', color: '#2e7a5c', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = {
  clinica: [1],
  laboratorio: [1, 4],
  no_invasivos: [1, 8],
  imagen: [1]
};
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [1, 2, 4];

export const figurasDefinicion = ['dos-frenos'];
export const figurasClasificacion = ['naloxona-dosis'];

const INDIGO = '#4a4e8c';
const ROJO = '#8c2e3a';
const AZUL = '#2e5c7a';
const VERDE = '#2e7a5c';
const TIERRA = '#7a4a2e';
const MORA = '#5c3a6e';

export const figuras = {
  'dos-frenos': {
    titulo: 'Dos frenos, dos desenlaces',
    fuente: 'Boyer, N Engl J Med 2012; Farcas y cols., Basic Clin Pharmacol Toxicol 2025.',
    html: `<svg viewBox="0 0 480 300" width="100%" role="img" aria-label="El receptor GABA-A apaga la corteza y el receptor mu apaga el centro respiratorio del tronco">
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">DOS RECEPTORES, UN SOLO COMA</text>
      <rect x="18" y="34" width="208" height="30" rx="7" fill="${INDIGO}"/>
      <text x="122" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">Receptor GABA-A</text>
      <rect x="254" y="34" width="208" height="30" rx="7" fill="${ROJO}"/>
      <text x="358" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">Receptor mu</text>
      <text x="122" y="80" text-anchor="middle" font-size="11" fill="var(--ink)">Alcohol · benzodiacepinas</text>
      <text x="122" y="94" text-anchor="middle" font-size="11" fill="var(--ink)">barbitúricos · fármacos Z</text>
      <text x="358" y="80" text-anchor="middle" font-size="11" fill="var(--ink)">Morfina · fentanilo · metadona</text>
      <text x="358" y="94" text-anchor="middle" font-size="11" fill="var(--ink)">tramadol · codeína</text>
      <path d="M122 100 L122 118" stroke="${INDIGO}" stroke-width="2"/>
      <path d="M358 100 L358 118" stroke="${ROJO}" stroke-width="2"/>
      <rect x="40" y="118" width="164" height="46" rx="7" fill="none" stroke="${INDIGO}" stroke-width="1.6"/>
      <text x="122" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Apaga la CORTEZA</text>
      <text x="122" y="154" text-anchor="middle" font-size="11" fill="var(--ink)">Entra cloro, la neurona calla</text>
      <rect x="276" y="118" width="164" height="46" rx="7" fill="none" stroke="${ROJO}" stroke-width="1.6"/>
      <text x="358" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Apaga el TRONCO</text>
      <text x="358" y="154" text-anchor="middle" font-size="11" fill="var(--ink)">Se pierde la respuesta al CO2</text>
      <path d="M122 164 L122 182" stroke="${INDIGO}" stroke-width="2"/>
      <path d="M358 164 L358 182" stroke="${ROJO}" stroke-width="2"/>
      <rect x="40" y="182" width="164" height="34" rx="7" fill="${INDIGO}" opacity="0.14"/>
      <text x="122" y="203" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">DUERME</text>
      <rect x="276" y="182" width="164" height="34" rx="7" fill="${ROJO}" opacity="0.14"/>
      <text x="358" y="203" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">DEJA DE RESPIRAR</text>
      <rect x="40" y="230" width="400" height="26" rx="6" fill="var(--line)" opacity="0.3"/>
      <text x="240" y="247" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">La mezcla suma los dos: apnea con menos dosis de cada uno</text>
      <text x="240" y="276" text-anchor="middle" font-size="11.5" fill="var(--ink)">Antídoto del GABA-A: flumazenil, casi nunca indicado</text>
      <text x="240" y="292" text-anchor="middle" font-size="11.5" fill="var(--ink)">Antídoto de mu: naloxona, titulada hasta que respire</text>
    </svg>`
  },
  'respiracion-decide': {
    titulo: 'El dato que decide a pie de cama',
    fuente: 'Boyer, N Engl J Med 2012; Isoardi y cols., Emerg Med Australas 2023.',
    html: `<svg viewBox="0 0 480 300" width="100%" role="img" aria-label="Árbol de decisión a partir de la frecuencia respiratoria en el paciente con depresión del estado de alerta">
      <rect x="110" y="8" width="260" height="36" rx="8" fill="${AZUL}"/>
      <text x="240" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">PACIENTE SOMNOLIENTO O EN COMA</text>
      <text x="240" y="39" text-anchor="middle" font-size="10.5" fill="#dbe8f0">Glucosa capilar primero, siempre</text>
      <path d="M240 44 L240 58 M120 58 L360 58 M120 58 L120 72 M360 58 L360 72" stroke="${AZUL}" stroke-width="1.8" fill="none"/>
      <rect x="18" y="72" width="204" height="32" rx="7" fill="${ROJO}"/>
      <text x="120" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Frecuencia 12 o menos</text>
      <text x="120" y="99" text-anchor="middle" font-size="10.5" fill="#f3dde0">o pausas, o apnea</text>
      <rect x="258" y="72" width="204" height="32" rx="7" fill="${INDIGO}"/>
      <text x="360" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Respiración conservada</text>
      <text x="360" y="99" text-anchor="middle" font-size="10.5" fill="#dcdef0">ronca, responde al dolor</text>
      <path d="M120 104 L120 118" stroke="${ROJO}" stroke-width="1.8"/>
      <path d="M360 104 L360 118" stroke="${INDIGO}" stroke-width="1.8"/>
      <rect x="18" y="118" width="204" height="30" rx="6" fill="none" stroke="${ROJO}" stroke-width="1.5"/>
      <text x="120" y="137" text-anchor="middle" font-size="11.5" fill="var(--ink)">1. Bolsa y mascarilla</text>
      <rect x="18" y="152" width="204" height="30" rx="6" fill="none" stroke="${ROJO}" stroke-width="1.5"/>
      <text x="120" y="171" text-anchor="middle" font-size="11.5" fill="var(--ink)">2. Naloxona titulada</text>
      <rect x="18" y="186" width="204" height="30" rx="6" fill="none" stroke="${ROJO}" stroke-width="1.5"/>
      <text x="120" y="205" text-anchor="middle" font-size="11.5" fill="var(--ink)">3. Vigilar la recaída</text>
      <rect x="258" y="118" width="204" height="30" rx="6" fill="none" stroke="${INDIGO}" stroke-width="1.5"/>
      <text x="360" y="137" text-anchor="middle" font-size="11.5" fill="var(--ink)">Observar, vía aérea libre</text>
      <rect x="258" y="152" width="204" height="30" rx="6" fill="none" stroke="${INDIGO}" stroke-width="1.5"/>
      <text x="360" y="171" text-anchor="middle" font-size="11.5" fill="var(--ink)">Buscar la coingesta</text>
      <rect x="258" y="186" width="204" height="30" rx="6" fill="none" stroke="${INDIGO}" stroke-width="1.5"/>
      <text x="360" y="205" text-anchor="middle" font-size="11.5" fill="var(--ink)">Antídoto casi nunca</text>
      <rect x="18" y="232" width="444" height="26" rx="6" fill="${ROJO}" opacity="0.13"/>
      <text x="240" y="249" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">La saturación con oxígeno puede ser normal mientras sube la pCO2</text>
      <text x="240" y="277" text-anchor="middle" font-size="11" fill="var(--ink)">Contar la respiración un minuto entero, no diez segundos por cuatro</text>
      <text x="240" y="293" text-anchor="middle" font-size="11" fill="var(--ink)">Una vía de vigilancia escrita subió del 29 % al 67 % el uso correcto de naloxona</text>
    </svg>`
  },
  'naloxona-dosis': {
    titulo: 'Las dos escaleras de la naloxona',
    fuente: 'Boyer, N Engl J Med 2012; Gonzalez Utrilla y cols., Addiction 2025.',
    html: `<svg viewBox="0 0 480 320" width="100%" role="img" aria-label="Escalera hospitalaria desde 0,04 mg y escalera extrahospitalaria desde 0,4 mg, con la zona de sobreantagonismo">
      <text x="240" y="16" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">LA META ES QUE RESPIRE, NO QUE DESPIERTE</text>
      <rect x="14" y="28" width="216" height="26" rx="6" fill="${ROJO}"/>
      <text x="122" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">EN EL HOSPITAL, con vía venosa</text>
      <rect x="250" y="28" width="216" height="26" rx="6" fill="${VERDE}"/>
      <text x="358" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">FUERA DEL HOSPITAL</text>
      <text x="122" y="72" text-anchor="middle" font-size="11" fill="var(--ink)">Posible tolerancia: empezar bajo</text>
      <text x="358" y="72" text-anchor="middle" font-size="11" fill="var(--ink)">Un solo intento: empezar útil</text>
      <rect x="40" y="84" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.18"/>
      <text x="122" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">0,04 mg</text>
      <rect x="40" y="110" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.26"/>
      <text x="122" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">0,5 mg</text>
      <rect x="40" y="136" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.34"/>
      <text x="122" y="151" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">2 mg</text>
      <rect x="40" y="162" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.42"/>
      <text x="122" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">4 mg</text>
      <rect x="40" y="188" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.5"/>
      <text x="122" y="203" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">10 mg</text>
      <rect x="40" y="214" width="164" height="22" rx="5" fill="${ROJO}" opacity="0.58"/>
      <text x="122" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">15 mg</text>
      <text x="122" y="252" text-anchor="middle" font-size="10.5" fill="var(--ink)">Cada 2 a 3 minutos</text>
      <text x="122" y="266" text-anchor="middle" font-size="10.5" fill="var(--ink)">Sin respuesta a 15 mg:</text>
      <text x="122" y="279" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">probablemente no es un opioide</text>
      <rect x="276" y="84" width="164" height="30" rx="5" fill="${VERDE}" opacity="0.22"/>
      <text x="358" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">0,4 a 0,8 mg IM</text>
      <path d="M358 114 L358 126" stroke="${VERDE}" stroke-width="2"/>
      <rect x="276" y="126" width="164" height="22" rx="5" fill="${VERDE}" opacity="0.3"/>
      <text x="358" y="141" text-anchor="middle" font-size="11" fill="var(--ink)">Repetir cada 2 a 3 min</text>
      <text x="358" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">En 1061 reversiones:</text>
      <text x="358" y="181" text-anchor="middle" font-size="11" fill="var(--ink)">74 % con una sola dosis</text>
      <text x="358" y="195" text-anchor="middle" font-size="11" fill="var(--ink)">22 % con dos · 4 % con tres</text>
      <rect x="276" y="208" width="164" height="72" rx="6" fill="none" stroke="${MORA}" stroke-width="1.6"/>
      <text x="358" y="225" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">SOBREANTAGONISMO</text>
      <text x="358" y="240" text-anchor="middle" font-size="10.5" fill="var(--ink)">Más de 4,4 mg: 42 % de</text>
      <text x="358" y="253" text-anchor="middle" font-size="10.5" fill="var(--ink)">complicaciones pulmonares</text>
      <text x="358" y="266" text-anchor="middle" font-size="10.5" fill="var(--ink)">frente a 26 % con menos</text>
      <text x="358" y="277" text-anchor="middle" font-size="10" fill="var(--ink)">y 2,5 veces más abstinencia</text>
      <rect x="14" y="290" width="452" height="24" rx="6" fill="var(--line)" opacity="0.3"/>
      <text x="240" y="306" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Dura 20 a 90 minutos: el opioide casi siempre dura más</text>
    </svg>`
  },
  'flumazenil-filtro': {
    titulo: 'El filtro que vuelve seguro el flumazenil',
    fuente: 'Farcas, Schölin y Eddleston, Basic Clin Pharmacol Toxicol 2025.',
    html: `<svg viewBox="0 0 480 290" width="100%" role="img" aria-label="Los cinco criterios que excluyen al paciente del uso de flumazenil y la dosis autorizada">
      <rect x="100" y="8" width="280" height="32" rx="7" fill="${INDIGO}"/>
      <text x="240" y="29" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">¿SEDACIÓN POR BENZODIACEPINA?</text>
      <path d="M240 40 L240 54" stroke="${INDIGO}" stroke-width="2"/>
      <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Cada casilla marcada lo EXCLUYE</text>
      <rect x="30" y="78" width="420" height="24" rx="5" fill="${ROJO}" opacity="0.14"/>
      <text x="44" y="95" font-size="11.5" fill="var(--ink)">✕  Antidepresivo tricíclico coingerido, o QRS ancho en el electrocardiograma</text>
      <rect x="30" y="106" width="420" height="24" rx="5" fill="${ROJO}" opacity="0.14"/>
      <text x="44" y="123" font-size="11.5" fill="var(--ink)">✕  Dependencia a benzodiacepinas, actual o reciente</text>
      <rect x="30" y="134" width="420" height="24" rx="5" fill="${ROJO}" opacity="0.14"/>
      <text x="44" y="151" font-size="11.5" fill="var(--ink)">✕  Epilepsia, o benzodiacepina usada como anticonvulsivo</text>
      <rect x="30" y="162" width="420" height="24" rx="5" fill="${ROJO}" opacity="0.14"/>
      <text x="44" y="179" font-size="11.5" fill="var(--ink)">✕  Traumatismo craneal, o convulsión en este episodio</text>
      <rect x="30" y="190" width="420" height="24" rx="5" fill="${ROJO}" opacity="0.14"/>
      <text x="44" y="207" font-size="11.5" fill="var(--ink)">✕  Signos que no son de sedante: hiperreflexia, mioclonías, taquicardia</text>
      <path d="M240 214 L240 228" stroke="${VERDE}" stroke-width="2"/>
      <rect x="30" y="228" width="420" height="28" rx="6" fill="${VERDE}" opacity="0.18"/>
      <text x="240" y="247" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">Ninguna marcada: 0,2 a 0,3 mg IV en 15 s, luego 0,1 mg cada minuto</text>
      <text x="240" y="272" text-anchor="middle" font-size="11" fill="var(--ink)">Convulsiones en menos del 2 % · vida media 40 a 80 min: vigilar la re-sedación</text>
      <text x="240" y="286" text-anchor="middle" font-size="11" fill="var(--ink)">Para la mayoría de las sobredosis, la conducta correcta sigue siendo observar</text>
    </svg>`
  },
  'reloj-abstinencia': {
    titulo: 'El reloj de la abstinencia alcohólica',
    fuente: 'ASAM, J Addict Med 2020; Koh y cols., BMC Emerg Med 2021.',
    html: `<svg viewBox="0 0 480 250" width="100%" role="img" aria-label="Línea de tiempo de la abstinencia alcohólica desde la última copa hasta el delirio">
      <text x="240" y="18" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">HORAS DESDE LA ÚLTIMA COPA</text>
      <line x1="30" y1="60" x2="450" y2="60" stroke="var(--line)" stroke-width="3"/>
      <circle cx="30" cy="60" r="5" fill="${TIERRA}"/>
      <text x="30" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">0</text>
      <text x="62" y="46" text-anchor="middle" font-size="10.5" fill="var(--ink)">6-8 h</text>
      <text x="170" y="46" text-anchor="middle" font-size="10.5" fill="var(--ink)">24 h</text>
      <text x="300" y="46" text-anchor="middle" font-size="10.5" fill="var(--ink)">48 h</text>
      <text x="430" y="46" text-anchor="middle" font-size="10.5" fill="var(--ink)">5 días</text>
      <rect x="55" y="88" width="120" height="26" rx="5" fill="${TIERRA}" opacity="0.2"/>
      <text x="115" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Temblor y ansiedad</text>
      <path d="M62 60 L62 88" stroke="${TIERRA}" stroke-width="1.6"/>
      <rect x="85" y="122" width="230" height="26" rx="5" fill="${ROJO}" opacity="0.2"/>
      <text x="200" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Convulsión: 8 a 48 h, pico a las 24</text>
      <path d="M170 60 L170 122" stroke="${ROJO}" stroke-width="1.6" stroke-dasharray="3 3"/>
      <rect x="215" y="156" width="235" height="26" rx="5" fill="${MORA}" opacity="0.2"/>
      <text x="332" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">Delirio: 24 a 48 h, hasta 3 a 5 días</text>
      <path d="M300 60 L300 156" stroke="${MORA}" stroke-width="1.6" stroke-dasharray="3 3"/>
      <rect x="30" y="194" width="420" height="24" rx="5" fill="${VERDE}" opacity="0.16"/>
      <text x="240" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Tras una convulsión: lorazepam 2 mg IV baja la recurrencia de 24,4 % a 3,0 %</text>
      <text x="240" y="234" text-anchor="middle" font-size="11" fill="var(--ink)">La fenitoína no sirve · tiamina 100 mg parenteral, de 3 a 5 días</text>
      <text x="240" y="248" text-anchor="middle" font-size="11" fill="var(--ink)">Observar 24 h tras la convulsión, o 6 h como mínimo si no hay vigilancia continua</text>
    </svg>`
  }
};
