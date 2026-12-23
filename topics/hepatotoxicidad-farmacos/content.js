// topics/hepatotoxicidad-farmacos/content.js - Daño hepático por fármacos, hierbas y suplementos (DILI), con la intoxicación por paracetamol.
// Fuentes, leídas en su página o en su texto completo (los números son los de bibliografia[]):
//   [1] Chalasani 2021, guía ACG: tabla 6 (patrón y latencia por fármaco), figura 1 (algoritmo), tiempos para la biopsia, ley de Hy y NAC.
//   [2] Fontana 2023, guía AASLD: criterios de DILI significativo, tablas 9 y 10 (tratamiento y NAC), vigilancia y suplementos.
//   [3] Danan 2016, RUCAM actualizado: tablas 2 y 3, puntaje completo. [4] Brahmer 2021, SITC: hepatitis por inmunoterapia.
//   [5] Chiew 2020, Australia y Nueva Zelanda: cuadros 1 a 8 (dosis tóxicas, nomograma, NAC en dos bolsas, trasplante).
//   [6] Nahid 2016, ATS/CDC/IDSA, página e169: cuándo suspender y cómo reintroducir los antituberculosos.
//   [7] Fontana 2026, registro DILIN 2004-2024: SOLO EL RESUMEN es accesible.
// Discrepancias que el tema dice en voz alta o resuelve así:
//   - RUCAM: la tabla de [1] imprime «edad de 50 años o más»; el RUCAM actualizado [3] usa 55, y es el que se sigue.
//   - Ley de Hy: ALT >3 y bilirrubina >2 veces el límite en [1]; [2] la enuncia con bilirrubina >2,5 mg/dL. Se usa [1].
//   - Paracetamol, NAC: dos bolsas en [5]; tres en [2]. Las dos suman 300 mg/kg. Carbón: 2 h (4 h si son más de 30 g) en [5]; 4 h en [2].
//   - Paracetamol, dosis tóxica: 10 g o 200 mg/kg en [5]; [2] habla de más de 4 g en 24 h como dosis supraterapéutica.
//   - Inmunoterapia grado 3: metilprednisolona 1 a 2 mg/kg/día en [4]; 1 a 1,5 en [2].

export const meta = {
  id: 'hepatotoxicidad-farmacos',
  titulo: 'Daño hepático por fármacos (DILI)',
  accent: '#8a4a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>daño hepático por fármacos</strong> (DILI, por sus siglas en inglés) es la lesión del hígado causada por un medicamento, una hierba o un suplemento, cuando no hay otra causa que la explique mejor. No existe una prueba que lo confirme: es un <strong>diagnóstico de exclusión</strong> que se arma con las fechas, el patrón de las enzimas y lo que pasa al suspender el producto.</p>
<p style="margin:0 0 14px;">Hay tres formas. La <strong>directa</strong> depende de la dosis y es previsible: el paracetamol es el ejemplo. La <strong>idiosincrática</strong> es rara, ocurre con dosis habituales y tarda de días a meses. La <strong>indirecta</strong> aparece porque el fármaco altera la inmunidad: la hepatitis por inmunoterapia o la reactivación de la hepatitis B.</p>
<p style="margin:0;">Tres preguntas ordenan el caso: ¿<strong>qué tomó</strong> en los últimos 180 días?, ¿<strong>qué patrón</strong> tienen las enzimas? y ¿<strong>es grave</strong>? La ictericia con transaminasas altas anuncia una mortalidad cercana a 10 %. El INR alargado con encefalopatía es una falla hepática aguda. El primer tratamiento es siempre el mismo: suspender el fármaco.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Chalasani NP, Maddur H, Russo MW, Wong RJ, Reddy KR. ACG clinical guideline: diagnosis and management of idiosyncratic drug-induced liver injury. Am J Gastroenterol. 2021;116(5):878-898. doi:10.14309/ajg.0000000000001259',
  'Fontana RJ, Liou I, Reuben A, Suzuki A, Fiel MI, Lee W, et al. AASLD practice guidance on drug, herbal, and dietary supplement-induced liver injury. Hepatology. 2023;77(3):1036-1065. doi:10.1002/hep.32689',
  'Danan G, Teschke R. RUCAM in drug and herb induced liver injury: the update. Int J Mol Sci. 2016;17(1):14. doi:10.3390/ijms17010014',
  'Brahmer JR, Abu-Sbeih H, Ascierto PA, Brufsky J, Cappelli LC, Cortazar FB, et al. Society for Immunotherapy of Cancer (SITC) clinical practice guideline on immune checkpoint inhibitor-related adverse events. J Immunother Cancer. 2021;9(6):e002435. doi:10.1136/jitc-2021-002435',
  'Chiew AL, Reith D, Pomerleau A, Wong A, Isoardi KZ, Soderstrom J, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand. Med J Aust. 2020;212(4):175-183. doi:10.5694/mja2.50428',
  'Nahid P, Dorman SE, Alipanah N, Barry PM, Brozek JL, Cattamanchi A, et al. Official American Thoracic Society/Centers for Disease Control and Prevention/Infectious Diseases Society of America clinical practice guidelines: treatment of drug-susceptible tuberculosis. Clin Infect Dis. 2016;63(7):e147-e195. doi:10.1093/cid/ciw376',
  'Fontana RJ, et al. Drug-Induced Liver Injury Network registry, 2004-2024. Hepatology. 2026. doi:10.1097/HEP.0000000000001894'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sin datos de gravedad',
      tituloB: 'Con datos de gravedad',
      compensada: 'Muchos casos no dan síntomas y se descubren por una ALT alta. Cuando los hay: cansancio, náusea, dolor en el hipocondrio derecho y prurito. Preguntar por todo lo tomado en los últimos 180 días: recetas, antibióticos ya terminados, analgésicos de venta libre, tés, suplementos del gimnasio y productos para bajar de peso.',
      descompensada: 'Ictericia, INR alargado, somnolencia o asterixis: hospital y contacto con un centro de trasplante. Fiebre, exantema, edema facial y adenopatías: hipersensibilidad o DRESS. Una ALT de miles con acidosis en pocos días: paracetamol o isquemia.'
    },
    laboratorio: [
      { prueba: 'ALT, AST, fosfatasa alcalina y bilirrubinas', utilidad: 'Con los valores del primer día se calcula R y se define el patrón. Después se repiten hasta que sean normales.' },
      { prueba: 'INR y albúmina', utilidad: 'Miden la función. Un INR de 1,5 o más cambia el lugar de atención.' },
      { prueba: 'IgM anti-VHA, HBsAg, IgM anti-HBc y RNA del VHC', utilidad: 'Van en todo patrón hepatocelular o mixto. El anti-VHC puede ser negativo al inicio: por eso se pide el RNA.' },
      { prueba: 'ANA, anticuerpos contra músculo liso e IgG', utilidad: 'Buscan hepatitis autoinmune. Títulos menores de 1:80 orientan poco: cerca de 30 % de los adultos los tiene.' },
      { prueba: 'IgM anti-VHE, CMV, EBV y herpes simple', utilidad: 'Segundo paso, sobre todo si hay viaje, inmunosupresión, fiebre, adenopatías o linfocitos atípicos.' },
      { prueba: 'Ceruloplasmina', utilidad: 'En menores de 40 años con patrón hepatocelular: descarta enfermedad de Wilson.' },
      { prueba: 'Biometría con diferencial', utilidad: 'La eosinofilia orienta a hipersensibilidad.' },
      { prueba: 'Creatina cinasa', utilidad: 'Si la AST domina sin otro dato hepático: puede venir del músculo.' },
      { prueba: 'Concentración de paracetamol', utilidad: 'En toda intoxicación y en toda falla hepática aguda. Una cifra indetectable no lo descarta si la toma fue de varios días.' }
    ],
    no_invasivos: [
      { metodo: 'Valor R (calculadora disponible)', interpretacion: 'Divide la ALT entre la fosfatasa, cada una en veces su límite superior. Se calcula con el primer laboratorio alterado, porque el patrón cambia con los días.', cutoff: '≥5 hepatocelular; >2 y <5 mixto; ≤2 colestásico' },
      { metodo: 'Ley de Hy (calculadora disponible)', interpretacion: 'Daño hepatocelular con ictericia, sin colestasis inicial ni otra causa. Identifica a quien puede morir.', cutoff: 'ALT o AST >3 veces y bilirrubina >2 veces el límite: mortalidad cercana a 10 %' },
      { metodo: 'RUCAM (calculadora disponible)', interpretacion: 'Ordena la sospecha y obliga a buscar otras causas. No basta por sí solo para decidir.', cutoff: '≤0 excluido; 1 a 2 improbable; 3 a 5 posible; 6 a 8 probable; ≥9 muy probable' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido abdominal', hallazgos: 'En todos los patrones. Descarta obstrucción biliar, cirrosis y lesiones focales. En el colestásico es lo primero.' },
      { modalidad: 'Tomografía o colangiorresonancia', hallazgos: 'Patrón colestásico con dudas después del ultrasonido.' },
      { modalidad: 'Colangiografía endoscópica', hallazgos: 'Solo si la imagen no logra descartar un cálculo, una colangitis esclerosante o un tumor.' },
      { modalidad: 'Ultrasonido con Doppler', hallazgos: 'Ascitis o hepatomegalia dolorosa: buscar síndrome de Budd-Chiari u obstrucción sinusoidal.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se clasifica de tres maneras y las tres sirven. Por <strong>mecanismo</strong>: directa, idiosincrática o indirecta. Por <strong>patrón</strong>, con el valor R: hepatocelular, mixto o colestásico; decide qué otras causas buscar. Y por <strong>gravedad</strong>: la ictericia, el INR y la encefalopatía mandan más que la cifra de ALT.',
    escalas: [
      { nombre: 'Patrón y gravedad del daño (calculadora disponible)', componentes: 'ALT · AST · fosfatasa alcalina · bilirrubina · INR · encefalopatía', formula: 'R = (ALT ÷ su límite superior) ÷ (fosfatasa ÷ su límite superior).', interpretacion: 'R de 5 o más es hepatocelular; de 2 o menos, colestásico; entre ambos, mixto. La calculadora también revisa la ley de Hy y la falla hepática aguda.' },
      { nombre: 'Cuándo es DILI clínicamente significativo', componentes: 'Basta uno de tres', formula: 'ALT o AST >5 veces el límite, o fosfatasa >2 veces, en dos ocasiones. O bilirrubina >2,5 mg/dL con enzimas altas. O INR >1,5 con enzimas altas.', interpretacion: 'Si las enzimas ya estaban altas antes del fármaco, se compara con ese valor basal. Por debajo de esas cifras puede ser una adaptación pasajera que cede sin suspender, como ocurre con la isoniazida.' },
      { nombre: 'RUCAM actualizado: causalidad (calculadora disponible)', componentes: 'Latencia · evolución al suspender · riesgo · otros fármacos · otras causas · antecedente del fármaco · reexposición', formula: 'Una tabla para el patrón hepatocelular y otra para el colestásico o mixto.', interpretacion: 'De 6 a 8 es probable y 9 o más, muy probable. Se hace un puntaje por cada producto sospechoso. No se diseñó para el daño crónico.' },
      { nombre: 'Evolución al suspender el fármaco (calculadora disponible)', componentes: 'Patrón · días sin el fármaco · pico y valor actual', formula: 'Hepatocelular: la ALT debe caer más de 50 % en 30 a 60 días. Colestásico: la fosfatasa o la bilirrubina, más de 50 % en 180 días.', interpretacion: 'Si no caen, hay que dudar del diagnóstico y valorar la biopsia. Se adelanta si las enzimas siguen subiendo.' },
      { nombre: 'Paracetamol: ¿acetilcisteína? (calculadora disponible)', componentes: 'Horas desde la toma · concentración · ALT · peso · dosis', formula: 'Línea de tratamiento: 150 mg/L a las 4 horas; baja a la mitad cada 4 horas.', interpretacion: 'Sirve para una sola toma de liberación inmediata con hora conocida. Pasadas 8 horas se inicia sin esperar el resultado.' },
      { nombre: 'Hepatitis por inmunoterapia: grado y conducta (calculadora disponible)', componentes: 'ALT o AST · bilirrubina', formula: 'Grado 1: ALT hasta 3 veces el límite. Grado 2: 3 a 5. Grado 3: 5 a 20. Grado 4: más de 20.', interpretacion: 'Grado 1, seguir con vigilancia. Grado 2, pausar y dar prednisona. Grado 3 o 4, suspender para siempre y dar metilprednisolona.' },
      { nombre: 'RECAM', componentes: 'Versión informática y simplificada del RUCAM', formula: 'De −3 a 3 posible; 4 a 7 probable; 8 o más, muy probable.', interpretacion: 'Más reproducible, pero aún le falta validación.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'DILI idiosincrático: sospecha y diagnóstico', color: '#8a4a2e',
      figura: 'suspender-y-seguir',
      definicion: 'Daño hepático raro e imprevisible, con dosis habituales, en una persona susceptible.',
      fisiopatologia: 'El fármaco o un metabolito se une a proteínas del hepatocito y despierta una respuesta inmune en quien tiene predisposición genética. La dosis diaria alta, la grasa en que se disuelve el fármaco y su metabolismo hepático suben el riesgo.',
      epidemiologia: 'De 14 a 19 casos por 100 000 personas al año. En América Latina predominan amoxicilina con clavulanato, nitrofurantoína, diclofenaco y los antituberculosos. En el registro de Estados Unidos (1983 casos), los antibióticos sumaron 41 %.',
      factores_riesgo: ['Dosis diaria mayor de 50 a 100 mg', 'Edad, según el fármaco: isoniazida y amoxicilina con clavulanato en mayores; valproato y minociclina en jóvenes', 'Predisposición genética (algunos HLA)', 'Hepatopatía previa: sobre todo empeora el pronóstico', 'El alcohol suma riesgo con paracetamol, metotrexato e isoniazida, no con todos los fármacos'],
      clinica: 'De ningún síntoma a ictericia con prurito. La latencia va de días a 6 meses en la mayoría. Puede aparecer semanas después de terminar el fármaco.',
      criterios_dx: 'Exposición con fechas compatibles, daño significativo (ALT >5 veces el límite, fosfatasa >2 veces, o bilirrubina >2,5 mg/dL con enzimas altas), otras causas descartadas y mejoría al suspender. El RUCAM ordena estos datos, pero no se usa solo.',
      laboratorio: 'ALT, AST, fosfatasa, bilirrubinas, INR y albúmina. Si R es mayor de 2: IgM anti-VHA, HBsAg, IgM anti-HBc, RNA del VHC, ANA, músculo liso e IgG. Si es de 2 o menos: primero la vía biliar.',
      imagen: 'Ultrasonido en todos.',
      dx_diferencial: 'Hepatitis viral, hepatitis autoinmune, hepatitis por alcohol, isquemia hepática, obstrucción biliar, colangitis biliar primaria, Wilson, sepsis e insuficiencia cardiaca.',
      tx_medico: 'Suspender el fármaco sospechoso y todos los suplementos. Hidratación, control del prurito y de la náusea. Repetir las enzimas hasta la normalidad.',
      tx_farmacologico: 'No hay antídoto fuera de casos concretos. Prurito intenso: ácido ursodesoxicólico, 10 a 15 mg/kg al día; parece seguro, pero no se ha probado que cure antes. Dolor: paracetamol, máximo 2 g al día. Leflunomida con colestasis persistente: colestiramina, un sobre cada 6 a 8 horas por 14 días.',
      tx_intervencionista: 'Biopsia si la hepatitis autoinmune sigue siendo posible, si empeora pese a suspender o si no mejora en el plazo esperado. No hace falta en el caso leve que se resuelve.',
      criterios_uci: 'Ingresar con ictericia e INR de 1,5 o más, deshidratación o encefalopatía.',
      criterios_tips: 'No reintroducir el fármaco, sobre todo si hubo ictericia o ALT mayor de 5 veces el límite. La excepción es una enfermedad que amenaza la vida y no tiene alternativa.',
      criterios_trasplante: 'Enzimas alteradas a los 6 meses: estudiar daño crónico u otra hepatopatía.',
      pronostico: 'Cerca de 80 % se recupera en 6 meses. Alrededor de 10 % muere o necesita trasplante.',
      algoritmo: ['Listar todo lo tomado en 180 días, con fechas', 'Suspender lo sospechoso', 'Calcular R con el primer laboratorio', 'R mayor de 2: virus y autoinmunidad; R de 2 o menos: vía biliar', 'Ultrasonido', 'Buscar ictericia, INR alto y encefalopatía', 'Repetir enzimas y comprobar que bajan', 'Registrar el fármaco en el expediente y dárselo por escrito al paciente']
    },
    {
      nombre: 'Daño hepatocelular con ictericia: la ley de Hy', color: '#8c2e3a',
      definicion: 'Daño hepatocelular por un fármaco que ya produce ictericia. Hyman Zimmerman observó que cerca de 1 de cada 10 de estos pacientes muere.',
      fisiopatologia: 'La bilirrubina sube cuando se ha perdido tanto hepatocito que el hígado no alcanza a eliminarla. Por eso, sin obstrucción, mide función y no solo daño.',
      epidemiologia: 'El criterio detecta a quien está en riesgo, pero la mayoría se recupera: entre 8 y 20 % de quienes lo cumplen evolucionan mal.',
      factores_riesgo: ['Isoniazida, extracto de té verde y otros fármacos de patrón hepatocelular', 'Hepatopatía previa', 'Otras enfermedades importantes', 'Albúmina baja al inicio'],
      clinica: 'Ictericia, náusea y cansancio. Buscar en cada visita somnolencia, inversión del sueño y asterixis.',
      criterios_dx: 'Los tres: ALT o AST mayor de 3 veces el límite; bilirrubina mayor de 2 veces el límite sin colestasis inicial (fosfatasa menor de 2 veces el límite); y ninguna otra causa.',
      laboratorio: 'Bilirrubinas, INR, creatinina y sodio para el MELD, y albúmina. Un MELD de 19 o más separa bien a los de mal pronóstico. Repetir a diario mientras el INR suba.',
      imagen: 'Ultrasonido para descartar obstrucción: con vía biliar obstruida la ley no se aplica.',
      dx_diferencial: 'Hepatitis viral aguda, hepatitis autoinmune, isquemia, obstrucción por un cálculo y síndrome de Gilbert con otra causa de ALT alta.',
      tx_medico: 'Suspender el fármaco el mismo día. Ingresar si el INR es de 1,5 o más o si no tolera la vía oral. Evitar sedantes.',
      tx_farmacologico: 'N-acetilcisteína IV si aparece falla hepática aguda en un adulto. Corticoide solo con datos de autoinmunidad, DRESS o inmunoterapia: en los demás no se ha demostrado beneficio.',
      tx_intervencionista: 'Biopsia transyugular si el diagnóstico decide un corticoide y el INR está alargado.',
      criterios_uci: 'Cualquier grado de encefalopatía.',
      criterios_tips: 'La cifra de ALT no mide la gravedad: 2 000 U/L con bilirrubina e INR normales es menos grave que 400 U/L con ictericia e INR de 2.',
      criterios_trasplante: 'INR de 1,5 o más con encefalopatía: traslado a un centro de trasplante.',
      pronostico: 'La mortalidad a 6 meses se estima con el MELD, la albúmina y las otras enfermedades (índice de Charlson).',
      algoritmo: ['ALT >3 veces y bilirrubina >2 veces el límite', '¿Fosfatasa menor de 2 veces el límite y vía biliar libre?', 'Suspender el fármaco', 'INR, MELD y albúmina', 'INR ≥1,5: ingresar y vigilar la conciencia', 'Encefalopatía: falla hepática aguda']
    },
    {
      nombre: 'Daño colestásico y mixto', color: '#8a6a2e',
      definicion: 'DILI con R de 2 o menos (colestásico) o entre 2 y 5 (mixto). Domina la fosfatasa alcalina.',
      fisiopatologia: 'El fármaco daña el colangiocito o bloquea el transporte de bilis. Si destruye los conductos pequeños, la colestasis se vuelve crónica.',
      epidemiologia: 'Amoxicilina con clavulanato es la causa típica. También trimetoprima con sulfametoxazol, anabolizantes y algunos anticonvulsivos.',
      factores_riesgo: ['Edad avanzada', 'Sexo masculino con amoxicilina con clavulanato', 'Anabolizantes para el gimnasio'],
      clinica: 'Prurito e ictericia, a veces con dolor. Con frecuencia el antibiótico terminó semanas antes y el paciente no lo menciona.',
      criterios_dx: 'Fosfatasa alcalina mayor de 2 veces el límite de origen hepático, R menor de 5, vía biliar sin obstrucción y un fármaco compatible.',
      laboratorio: 'Fosfatasa con GGT para confirmar que viene del hígado. Bilirrubina directa e INR. Anticuerpos antimitocondriales si la imagen no muestra enfermedad biliar.',
      imagen: 'Ultrasonido en todos. Colangiorresonancia si persiste la duda.',
      dx_diferencial: 'Coledocolitiasis, tumor de páncreas o de vía biliar, colangitis biliar primaria, colangitis esclerosante, sepsis, nutrición parenteral e insuficiencia cardiaca.',
      tx_medico: 'Suspender el fármaco. Tratar el prurito. Vigilar vitaminas liposolubles si la colestasis se prolonga.',
      tx_farmacologico: 'Ácido ursodesoxicólico, 10 a 15 mg/kg al día en dosis divididas, para el prurito intenso. No está demostrado que acorte el cuadro. El corticoide no tiene papel aquí.',
      tx_intervencionista: 'Colangiografía endoscópica solo si la imagen no descarta una obstrucción.',
      criterios_uci: 'Fiebre con ictericia y dolor: tratar como colangitis hasta descartarla.',
      criterios_tips: 'Tarda más en resolverse que el hepatocelular. Una mejoría lenta pero constante permite esperar.',
      criterios_trasplante: 'Fosfatasa que no cae 50 % a los 180 días: biopsia, en busca de pérdida de conductos.',
      pronostico: 'Menos muertes, pero más del doble de riesgo de cronicidad. Menos de 1 % pierde los conductos biliares.',
      algoritmo: ['R menor de 5 con fosfatasa alta', 'Ultrasonido el mismo día', 'Vía biliar libre: anticuerpos antimitocondriales', 'Preguntar por antibióticos de los últimos 2 meses', 'Suspender y tratar el prurito', 'Control mensual; biopsia si no cede a los 180 días']
    },
    {
      nombre: 'Intoxicación por paracetamol', color: '#8c2e3a',
      figura: 'nomograma-paracetamol',
      definicion: 'Daño directo, dependiente de la dosis. Es la primera causa de falla hepática aguda en Estados Unidos y la que mejor responde a un antídoto.',
      fisiopatologia: 'Una parte del paracetamol se convierte en NAPQI, un metabolito tóxico que el glutatión neutraliza. Con una sobredosis el glutatión se agota y el NAPQI destruye al hepatocito alrededor de la vena central. La acetilcisteína repone el glutatión.',
      epidemiologia: 'Muchas sobredosis son involuntarias: dolor crónico o gripe, con varios productos que contienen paracetamol.',
      factores_riesgo: ['Toma única de 10 g o más, o 200 mg/kg o más (lo que sea menor)', 'Varios días: 10 g o 200 mg/kg en 24 horas, o 12 g o 300 mg/kg en 48 horas', 'Ayuno y desnutrición', 'Alcohol y fármacos inductores', 'Mezcla de productos con paracetamol'],
      clinica: 'Primer día: náusea o nada. De 24 a 72 horas: la ALT pasa de 1 000 U/L y sube el INR. De 72 a 96 horas: pico, y luego recuperación rápida o falla hepática.',
      criterios_dx: 'Dosis tóxica referida y concentración en sangre. Con toma única de liberación inmediata y hora conocida se usa el nomograma, desde las 4 horas. No sirve en la toma de varios días, que se trata con ALT de 50 U/L o más o paracetamol de 20 mg/L o más. Tampoco en la liberación prolongada, que se trata según la dosis.',
      laboratorio: 'Concentración de paracetamol a las 4 horas o después, ALT, INR, creatinina, glucosa, fosfato, pH y lactato. Bilirrubina muy alta con ALT modesta sugiere otra causa. Repetir la ALT 2 horas antes de terminar la infusión.',
      imagen: 'No es necesaria para decidir el tratamiento.',
      dx_diferencial: 'Isquemia hepática, hepatitis viral aguda, hepatitis autoinmune, otros fármacos e intoxicación por setas.',
      tx_medico: 'Preguntar por la intención y valorar el riesgo suicida en toda toma deliberada. No esperar la concentración si pasaron más de 8 horas: iniciar la acetilcisteína. Vigilar glucosa.',
      tx_farmacologico: 'Carbón activado, 50 g, en las primeras 2 horas (hasta 4 si fueron 30 g o más, o liberación prolongada), con el paciente despierto. En la liberación prolongada de 30 g o 500 mg/kg o más puede servir aún después: la absorción dura hasta 24 horas. Acetilcisteína IV en dos bolsas: 200 mg/kg en 4 horas y 100 mg/kg en 16 horas. El peso se redondea hacia arriba a la decena, con máximo de 110 kg. Alternativa en tres bolsas: 150 mg/kg en 1 hora, 50 mg/kg en 4 horas y 100 mg/kg en 16 horas. Si la concentración es de más del doble de la línea, la bolsa de 16 horas sube a 200 mg/kg.',
      tx_intervencionista: 'Trasplante hepático en la falla que no se recupera.',
      criterios_uci: 'Acidosis, encefalopatía, hipoglucemia, hipotensión o lesión renal.',
      criterios_tips: 'Liberación prolongada, 10 g o más: ciclo completo sin importar la concentración, y doble segunda bolsa desde 30 g o 500 mg/kg. Más de 50 g o 1 g/kg: consultar con toxicología.',
      criterios_trasplante: 'Llamar con cualquiera: INR >3 a las 48 horas o >4,5 en cualquier momento; creatinina >200 µmol/L (2,3 mg/dL) u oliguria; pH <7,3 o lactato >3 mmol/L; presión sistólica <80 mmHg pese a líquidos; hipoglucemia; plaquetas muy bajas; o encefalopatía. No dar plasma si no sangra.',
      pronostico: 'Dentro de las primeras 8 horas, menos de 1 % desarrolla daño hepático. Después aún ayuda, también con falla ya establecida.',
      algoritmo: ['Hora, dosis, presentación e intención', 'Menos de 2 horas y despierto: carbón', 'De 4 a 8 horas: concentración y nomograma', 'Más de 8 horas: iniciar acetilcisteína y medir después', 'Revisar ALT 2 horas antes de terminar', 'ALT >50 y subiendo, o paracetamol >10 mg/L: continuar', 'Suspender cuando ALT baja, INR <2 y el paciente está bien']
    },
    {
      nombre: 'Hepatotoxicidad por antituberculosos', color: '#5a6b2e',
      definicion: 'Daño, casi siempre hepatocelular, por pirazinamida, isoniazida o rifampicina.',
      fisiopatologia: 'La isoniazida genera metabolitos reactivos, y la rifampicina puede aumentar ese efecto. La rifampicina sola causa daño con menos frecuencia y a veces colestásico.',
      epidemiologia: 'Hasta 20 % de quienes toman los cuatro fármacos tiene una ALT alta sin síntomas, que casi siempre cede sola.',
      factores_riesgo: ['Edad mayor de 35 años', 'Alcohol', 'Hepatitis B o C', 'VIH', 'Embarazo y puerperio', 'Otros fármacos hepatotóxicos', 'Enzimas alteradas antes de empezar'],
      clinica: 'Náusea, vómito, dolor abdominal, cansancio y orina oscura. Los síntomas aparecen antes que la ictericia: ese es el momento de suspender.',
      criterios_dx: 'ALT de 3 veces el límite o más con síntomas, o de 5 veces o más sin ellos. En los dos casos se suspenden los hepatotóxicos y se buscan otras causas.',
      laboratorio: 'ALT, AST, bilirrubina, fosfatasa e INR al inicio. Control mensual si hay un factor de riesgo. Al sospechar daño: hepatitis A, B y C, y preguntar por alcohol y paracetamol.',
      imagen: 'Ultrasonido si domina la fosfatasa o hay dolor biliar.',
      dx_diferencial: 'Hepatitis viral, alcohol, otros fármacos (antirretrovirales, anticonvulsivos), tuberculosis hepática y colestasis por rifampicina.',
      tx_medico: 'Suspender isoniazida, rifampicina y pirazinamida. Seguir ALT e INR hasta que vuelvan al valor basal. Educar: ante náusea o ictericia, dejar de tomarlos y acudir el mismo día.',
      tx_farmacologico: 'Reintroducir cuando la ALT baje de 2 veces el límite, uno por uno: rifampicina primero; si a la semana la ALT no sube, isoniazida; una semana después, pirazinamida. Si recaen los síntomas o la ALT, se retira el último añadido. Tras un daño grave que toleró rifampicina e isoniazida, la pirazinamida no se repone.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'INR alargado con encefalopatía: falla hepática aguda. La hepatitis por isoniazida con ictericia puede ser mortal.',
      criterios_tips: 'Tuberculosis grave que no puede esperar: esquema con fármacos poco hepatotóxicos mientras se recupera el hígado, decidido con un experto. Sin pirazinamida, el tratamiento suele alargarse a 9 meses.',
      criterios_trasplante: 'ALT que no baja después de suspender: hepatología.',
      pronostico: 'Bueno si se suspende antes de la ictericia. La mejor forma de reintroducir los fármacos no está establecida.',
      algoritmo: ['Síntomas y ALT ≥3 veces, o ALT ≥5 veces sin síntomas', 'Suspender los tres hepatotóxicos', 'Virus, alcohol y otros fármacos', 'Esperar ALT <2 veces el límite', 'Rifampicina, luego isoniazida, luego pirazinamida, con una semana entre cada una', 'ALT antes de cada paso']
    },
    {
      nombre: 'Daño por otros antibióticos', color: '#3d5a73',
      definicion: 'Los antimicrobianos son la primera causa de DILI idiosincrático. Cada uno tiene una firma que ayuda a reconocerlo.',
      fisiopatologia: 'Respuesta inmune en personas con ciertos HLA. Por eso no depende de la dosis dentro del rango habitual.',
      epidemiologia: 'Amoxicilina con clavulanato es el fármaco más frecuente en Occidente.',
      factores_riesgo: ['Amoxicilina con clavulanato: varón mayor de edad', 'Nitrofurantoína: mujer con profilaxis prolongada', 'Minociclina: joven tratado por acné', 'Daño previo con el mismo fármaco'],
      clinica: 'Amoxicilina con clavulanato: ictericia y prurito días o semanas después de terminarla. Trimetoprima con sulfametoxazol: fiebre y exantema. Quinolonas y macrólidos: inicio rápido, de 3 a 30 días.',
      criterios_dx: 'Fechas y firma compatibles, con otras causas descartadas. Amoxicilina con clavulanato y trimetoprima con sulfametoxazol: colestásico. Macrólidos: hepatocelular. Quinolonas: cualquier patrón. Nitrofurantoína y minociclina: parecen hepatitis autoinmune.',
      laboratorio: 'R del primer laboratorio, bilirrubinas, INR y eosinófilos. Con nitrofurantoína o minociclina: ANA, músculo liso e IgG.',
      imagen: 'Ultrasonido, sobre todo si es colestásico.',
      dx_diferencial: 'La propia infección: sepsis, colangitis, hepatitis por Epstein-Barr o por citomegalovirus.',
      tx_medico: 'Suspender y elegir un antibiótico de otra familia. Anotar la reacción como alergia o contraindicación.',
      tx_farmacologico: 'De soporte: ácido ursodesoxicólico, 10 a 15 mg/kg al día, si el prurito es intenso. Corticoide solo si hay hipersensibilidad grave o rasgos de autoinmunidad en la biopsia: prednisona de 40 a 60 mg al día, con retiro en 1 a 3 meses.',
      tx_intervencionista: 'Biopsia si parece hepatitis autoinmune y se piensa tratar.',
      criterios_uci: 'Ictericia con INR de 1,5 o más.',
      criterios_tips: 'La nitrofurantoína puede dañar después de meses o años de uso continuo. La minociclina, después de más de un año.',
      criterios_trasplante: 'Enzimas altas a los 6 meses: buscar daño crónico.',
      pronostico: 'La mayoría se recupera por completo. La reexposición puede ser más rápida y más grave.',
      algoritmo: ['Preguntar por antibióticos de los últimos 180 días', 'Calcular R', 'Comparar con la firma del fármaco', 'Descartar vía biliar o virus', 'Suspender y no repetir', 'Control hasta la normalidad']
    },
    {
      nombre: 'Hierbas y suplementos', color: '#3f6b52',
      definicion: 'Daño por productos que el paciente no considera medicamentos: tés, extractos para bajar de peso, polvos del gimnasio y remedios herbales.',
      fisiopatologia: 'Depende del producto. Muchos llevan mezclas, dosis no declaradas o fármacos ocultos. No se les exige demostrar seguridad antes de venderse.',
      epidemiologia: 'Cerca de 20 % de los casos en Estados Unidos, y va en aumento.',
      factores_riesgo: ['Productos con varios ingredientes', 'Extracto de té verde en quien tiene HLA-B*35:01', 'Anabolizantes', 'Compra por internet', 'Usar varios a la vez'],
      clinica: 'El paciente no lo menciona si no se le pregunta de forma directa y sin juzgar. Anabolizantes: ictericia y prurito que duran meses. Extracto de té verde: hepatitis aguda.',
      criterios_dx: 'El mismo camino que con un fármaco: fechas, patrón y otras causas descartadas. Extracto de té verde, garcinia, cúrcuma y escutelaria: hepatocelular. Anabolizantes: colestásico. Kratom: mixto. Polygonum: hepatocelular o mixto.',
      laboratorio: 'R, bilirrubinas, INR, virus y autoanticuerpos. Pedir que traiga los envases o fotos de las etiquetas.',
      imagen: 'Ultrasonido. Ascitis y hepatomegalia dolorosa tras una planta con alcaloides de pirrolizidina: Doppler, por obstrucción sinusoidal.',
      dx_diferencial: 'Hepatitis viral, autoinmune y otro fármaco que se toma a la vez. El RUCAM funciona peor con mezclas de composición desconocida.',
      tx_medico: 'Suspender todos los suplementos, no solo el sospechoso. No volver a usarlos.',
      tx_farmacologico: 'De soporte. N-acetilcisteína IV si hay falla hepática aguda en el adulto. Ácido ursodesoxicólico, 10 a 15 mg/kg al día, para el prurito de la colestasis por anabolizantes, sin beneficio demostrado en la duración.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Ictericia con patrón hepatocelular por extracto de té verde: puede terminar en trasplante.',
      criterios_tips: '«Natural» no significa seguro. Los anabolizantes también se asocian a peliosis y carcinoma hepatocelular.',
      criterios_trasplante: 'Colestasis por anabolizantes: ictericia larga con recuperación completa habitual; no suele necesitar trasplante.',
      pronostico: 'La mayoría se recupera al suspenderlos.',
      algoritmo: ['Preguntar por nombre: tés, polvos, gotas, cápsulas', 'Pedir etiquetas', 'Suspender todos', 'Mismo estudio que con un fármaco', 'Vigilar bilirrubina e INR', 'Notificar el caso']
    },
    {
      nombre: 'Hepatitis por inmunoterapia', color: '#4a5a8c',
      definicion: 'Hepatitis causada por inhibidores de puntos de control: ipilimumab, nivolumab, pembrolizumab, atezolizumab y otros. Es DILI indirecto.',
      fisiopatologia: 'El fármaco quita el freno a los linfocitos T para que ataquen al tumor. Sin ese freno, también atacan al hígado.',
      epidemiologia: 'Cerca de 5 % con un solo fármaco y 19 % con la combinación (9 % grado 3 o más). Suele aparecer de 6 a 12 semanas después de empezar.',
      factores_riesgo: ['Combinación de dos inhibidores', 'Enfermedad autoinmune previa', 'Hepatopatía previa'],
      clinica: 'Casi siempre es un hallazgo de laboratorio antes de cada ciclo. Con ictericia el pronóstico cambia. Buscar otros órganos afectados: colon, tiroides, piel y pulmón.',
      criterios_dx: 'Enzimas en ascenso durante el tratamiento, sin otra causa. Grado 1: ALT de 1 a 3 veces el límite. Grado 2: de 3 a 5. Grado 3: de 5 a 20, o bilirrubina de 3 a 10 veces. Grado 4: por encima. Los autoanticuerpos suelen ser negativos.',
      laboratorio: 'Enzimas y bilirrubina antes de cada ciclo. Hepatitis B y C antes de empezar. Al subir: virus, otros fármacos, ultrasonido, y metástasis si hay lesiones.',
      imagen: 'Ultrasonido o tomografía: metástasis, trombosis portal y obstrucción biliar.',
      dx_diferencial: 'Reactivación de hepatitis B, progresión tumoral, otros fármacos, colangitis esclerosante por inmunoterapia y citomegalovirus.',
      tx_medico: 'Grado 1: seguir y repetir enzimas cada semana. Grado 2: pausar la inmunoterapia. Grado 3 o 4: suspenderla para siempre e ingresar si hay ictericia. Decidir con oncología.',
      tx_farmacologico: 'Grado 2: prednisona, 0,5 a 1 mg/kg al día. Grado 3 o 4: metilprednisolona IV, 1 a 2 mg/kg al día. Retiro en 4 a 6 semanas al volver a grado 1. Sin respuesta en 10 a 14 días: micofenolato, 1 a 2 g al día en dos dosis. El infliximab no se usa: es hepatotóxico.',
      tx_intervencionista: 'Biopsia si no responde al corticoide o si hay duda sobre la causa.',
      criterios_uci: 'Ictericia, INR alargado o encefalopatía.',
      criterios_tips: 'En la carcinomatosis hepática o la enzima basal alta, comparar con el valor previo. Sin respuesta al micofenolato: descartar citomegalovirus y valorar tacrolimus.',
      criterios_trasplante: 'Tras grado 3 o 4 no se repite el mismo fármaco.',
      pronostico: 'Menos de 1 % muere, casi siempre con ictericia. Vigilar cada 2 a 4 semanas al retirar el corticoide, por el riesgo de rebote.',
      algoritmo: ['Enzimas antes de cada ciclo', 'Graduar con ALT y bilirrubina', 'Descartar virus, tumor y otros fármacos', 'Grado 1: continuar', 'Grado 2: pausar y prednisona', 'Grado 3 o 4: suspender y metilprednisolona', 'Sin mejoría en 10 a 14 días: micofenolato y biopsia']
    },
    {
      nombre: 'Hepatitis autoinmune inducida por fármacos', color: '#6b4a8c',
      definicion: 'DILI con autoanticuerpos, IgG alta o biopsia de hepatitis autoinmune. El reto es saber si el fármaco la imita o la desencadenó.',
      fisiopatologia: 'El fármaco modifica proteínas del hepatocito y rompe la tolerancia inmune.',
      epidemiologia: 'Los ejemplos clásicos son nitrofurantoína y minociclina. También diclofenaco y los fármacos contra el factor de necrosis tumoral.',
      factores_riesgo: ['Uso prolongado de nitrofurantoína o minociclina', 'Fármacos contra el factor de necrosis tumoral', 'Sexo femenino'],
      clinica: 'Como una hepatitis aguda o crónica. A veces artralgias, fiebre o exantema.',
      criterios_dx: 'Patrón hepatocelular con ANA o anticuerpos contra músculo liso, IgG alta y biopsia compatible, en quien toma un fármaco conocido por causarla. La biopsia sola no las separa: comparten la hepatitis de interfase. La fibrosis apoya una hepatitis autoinmune previa.',
      laboratorio: 'ANA, músculo liso e IgG, con títulos. Menos de 1:80 aporta poco. Repetir las enzimas cada semana después de suspender.',
      imagen: 'Ultrasonido: descartar cirrosis, que apunta a una enfermedad previa.',
      dx_diferencial: 'Hepatitis autoinmune clásica, hepatitis viral, enfermedad de Wilson e inmunoterapia, que suele no tener autoanticuerpos.',
      tx_medico: 'Suspender el fármaco. Si las enzimas bajan y no hay ictericia, vigilar sin corticoide.',
      tx_farmacologico: 'Si es grave o no mejora: prednisona, 40 a 60 mg al día, con retiro en 1 a 3 meses. No hay ensayos que fijen la dosis ni la duración.',
      tx_intervencionista: 'Biopsia antes de iniciar un inmunosupresor.',
      criterios_uci: 'Ictericia con INR en ascenso.',
      criterios_tips: 'La clave llega al final: en la forma inducida, el corticoide casi siempre se retira sin recaída. En la clásica, la mayoría recae.',
      criterios_trasplante: 'Recaída al retirar el corticoide, sin el fármaco: tratar como hepatitis autoinmune.',
      pronostico: 'Bueno si se reconoce y no se repite el fármaco.',
      algoritmo: ['Hepatitis con autoanticuerpos: revisar los fármacos', 'Suspender', 'Biopsia si se piensa en corticoide', 'Prednisona si es grave o no mejora', 'Retirar en 1 a 3 meses', 'Vigilar la recaída']
    },
    {
      nombre: 'Hipersensibilidad y DRESS', color: '#a8562a',
      definicion: 'DILI con fiebre, exantema o eosinofilia. En su forma más grave es el DRESS: reacción con eosinofilia y síntomas sistémicos.',
      fisiopatologia: 'Respuesta de linfocitos T contra el fármaco, que afecta la piel, el hígado y otros órganos.',
      epidemiologia: 'Causas típicas: fenitoína, carbamazepina, lamotrigina, alopurinol y trimetoprima con sulfametoxazol.',
      factores_riesgo: ['Reacción previa a otro anticonvulsivo', 'Alopurinol', 'Sulfonamidas', 'Reexposición: aparece en 24 a 72 horas'],
      clinica: 'Fiebre, exantema extenso, edema facial y adenopatías. El hígado puede empeorar después de suspender el fármaco.',
      criterios_dx: 'Exantema con fiebre, eosinofilia o linfocitos atípicos, y daño hepático o de otro órgano, tras un fármaco compatible. El patrón puede ser hepatocelular, mixto o colestásico.',
      laboratorio: 'Biometría con diferencial, enzimas, bilirrubina, INR, creatinina y examen de orina. Virus de hepatitis, Epstein-Barr y citomegalovirus.',
      imagen: 'Ultrasonido. Electrocardiograma y ecocardiograma si hay datos de miocarditis.',
      dx_diferencial: 'Mononucleosis, sepsis, linfoma, enfermedad de Still y síndrome de Stevens-Johnson.',
      tx_medico: 'Suspender el fármaco de inmediato. Hospitalizar si hay daño de órganos. Dermatología. En la epilepsia, elegir el sustituto con neurología: hay reacción cruzada entre anticonvulsivos.',
      tx_farmacologico: 'Corticoide sistémico en la hipersensibilidad grave y el DRESS: prednisona, 40 a 60 mg al día, con retiro lento en 1 a 3 meses. Sin ensayos controlados.',
      tx_intervencionista: 'Biopsia hepática rara vez necesaria. Los granulomas y los eosinófilos orientan a esta causa.',
      criterios_uci: 'INR alargado con encefalopatía, choque o falla de otro órgano.',
      criterios_tips: 'La piel se trata en el tema de farmacodermias: aquí importa que el hígado se vigila aunque el exantema mejore.',
      criterios_trasplante: 'Nunca reexponer: la reacción es más rápida y puede matar.',
      pronostico: 'Los eosinófilos y los granulomas en la biopsia se asocian a mejor evolución; la necrosis y la fibrosis, a peor.',
      algoritmo: ['Fiebre, exantema y enzimas altas', 'Suspender el fármaco', 'Eosinófilos, creatinina e INR', 'Buscar otros órganos', 'Corticoide si hay daño grave', 'Retiro lento con laboratorio', 'Anotar la contraindicación, también para fármacos con reacción cruzada']
    },
    {
      nombre: 'Falla hepática aguda por fármacos', color: '#7a1f2e',
      definicion: 'INR de 1,5 o más con encefalopatía de cualquier grado, en quien no tenía cirrosis, causada por un fármaco.',
      fisiopatologia: 'Se pierde tanto hepatocito que fallan la síntesis y la depuración de amonio. El paracetamol lo hace en días; el DILI idiosincrático, en semanas.',
      epidemiologia: 'La sufre cerca de 10 % de los casos de DILI idiosincrático que llegan a los registros.',
      factores_riesgo: ['Patrón hepatocelular con ictericia', 'Seguir tomando el fármaco con síntomas', 'Isoniazida, extracto de té verde, anticonvulsivos', 'Hepatopatía previa'],
      clinica: 'Somnolencia, confusión o asterixis en un paciente con ictericia. Hipoglucemia, infección y edema cerebral.',
      criterios_dx: 'INR de 1,5 o más y encefalopatía, con menos de 26 semanas de evolución y sin cirrosis. Con INR alto sin encefalopatía hay lesión hepática aguda grave: misma vigilancia.',
      laboratorio: 'INR, bilirrubina, creatinina, sodio, glucosa, lactato, pH, amonio, paracetamol, virus, autoanticuerpos y ceruloplasmina en jóvenes.',
      imagen: 'Ultrasonido con Doppler. Tomografía de cráneo si el deterioro sugiere sangrado.',
      dx_diferencial: 'Hepatitis A, B y E, hepatitis autoinmune, Wilson, Budd-Chiari, isquemia, sepsis e infiltración tumoral.',
      tx_medico: 'Terapia intensiva y contacto temprano con el centro de trasplante. Suspender todo fármaco no esencial. Vigilar la glucosa. No corregir el INR sin sangrado: es el mejor marcador de la evolución.',
      tx_farmacologico: 'N-acetilcisteína IV en el adulto, por 72 horas: 150 mg/kg en 1 hora, 12,5 mg/kg/h por 4 horas y 6,25 mg/kg/h por 67 horas. En el daño idiosincrático sirve con encefalopatía grado 1 o 2: sobrevivieron sin trasplante 52 % contra 30 % con placebo. No se recomienda en niños. El corticoide no ha demostrado beneficio.',
      tx_intervencionista: 'Trasplante hepático. Terapia de reemplazo renal continua si hay lesión renal o hiperamonemia.',
      criterios_uci: 'Todos.',
      criterios_tips: 'El manejo del edema cerebral está en el tema de hepatitis virales.',
      criterios_trasplante: 'Llamar desde el diagnóstico: en el DILI idiosincrático solo 25 % sobrevive sin trasplante.',
      pronostico: 'En el DILI idiosincrático, 40 % recibe un trasplante y 42 % muere. Por paracetamol el pronóstico es mejor.',
      algoritmo: ['INR ≥1,5 con encefalopatía', 'Terapia intensiva y llamada al centro de trasplante', 'Acetilcisteína IV sin esperar la causa', 'Glucosa, sodio y estado mental cada pocas horas', 'Buscar causas con tratamiento propio', 'Trasplante si no mejora']
    },
    {
      nombre: 'DILI crónico', color: '#5a3a5a',
      definicion: 'Enzimas o bilirrubina que no vuelven a la normalidad después de 6 a 12 meses.',
      fisiopatologia: 'La inflamación persiste, los conductos no se regeneran o ya hay fibrosis. En el colestásico, la pérdida de conductos se llama síndrome de los conductos evanescentes.',
      epidemiologia: 'De 10 a 20 % de los casos, más en el patrón colestásico.',
      factores_riesgo: ['Patrón colestásico', 'Haber seguido con el fármaco', 'Daño inicial grave'],
      clinica: 'Prurito y cansancio, o ningún síntoma. Pocos avanzan a cirrosis.',
      criterios_dx: 'Alteración que persiste más de 6 meses desde el inicio, sin el fármaco y sin otra causa. Obliga a repetir el estudio: hepatitis autoinmune, colangitis biliar primaria, colangitis esclerosante e infiltración.',
      laboratorio: 'Enzimas, bilirrubina, albúmina, INR y plaquetas. Autoanticuerpos, antimitocondriales e IgG.',
      imagen: 'Ultrasonido, y colangiorresonancia en el colestásico.',
      dx_diferencial: 'Una hepatopatía previa que el DILI dejó ver: hígado graso, autoinmune, hepatitis B o C.',
      tx_medico: 'Confirmar que no sigue tomando el producto, incluidos suplementos. Hepatología.',
      tx_farmacologico: 'Ácido ursodesoxicólico, 10 a 15 mg/kg al día, para el prurito, sin beneficio demostrado sobre la duración. Corticoide solo si la biopsia muestra rasgos autoinmunes.',
      tx_intervencionista: 'Biopsia: se sugiere cuando la alteración pasa de 180 días, sobre todo con síntomas.',
      criterios_uci: 'Ascitis, encefalopatía o hemorragia variceal: manejo de cirrosis.',
      criterios_tips: 'Una caída lenta pero sostenida permite esperar antes de la biopsia.',
      criterios_trasplante: 'Pérdida grave de conductos o cirrosis descompensada.',
      pronostico: 'Menos de 1 % desarrolla el síndrome de los conductos evanescentes, que es el de peor evolución.',
      algoritmo: ['Alteración a los 180 días', 'Confirmar que no hay exposición', 'Repetir el estudio de otras causas', 'Imagen de la vía biliar', 'Biopsia', 'Seguimiento cada 3 a 6 meses']
    },
    {
      nombre: 'Esteatosis, fibrosis y daño vascular por fármacos', color: '#7a5c2e',
      definicion: 'Formas que no parecen una hepatitis: grasa, fibrosis silenciosa o daño de los vasos del hígado.',
      fisiopatologia: 'Unos fármacos dañan la mitocondria (valproato), otros favorecen la grasa y la fibrosis (metotrexato, amiodarona) y otros lesionan el endotelio de los sinusoides (busulfán, alcaloides de pirrolizidina).',
      epidemiologia: 'Poco frecuentes. Suelen aparecer tras meses o años de uso, salvo la obstrucción sinusoidal, que llega en semanas.',
      factores_riesgo: ['Metotrexato: diabetes, obesidad, alcohol y hepatitis viral', 'Tamoxifeno: obesidad', 'Trasplante de médula ósea', 'Azatioprina y oxaliplatino: hiperplasia nodular'],
      clinica: 'Metotrexato y amiodarona: sin síntomas. Valproato: somnolencia y vómito. Obstrucción sinusoidal: aumento de peso, hepatomegalia dolorosa, ascitis e ictericia.',
      criterios_dx: 'Metotrexato y amiodarona: esteatosis o fibrosis en la elastografía o la biopsia. Valproato: amonio alto con encefalopatía, aun con ALT normal. Obstrucción sinusoidal: cuadro clínico tras quimioterapia intensa o una planta con pirrolizidinas. Azatioprina: hipertensión portal sin cirrosis.',
      laboratorio: 'Metotrexato: enzimas cada 2 a 4 semanas los primeros 3 meses, cada 8 a 12 semanas hasta el sexto y después cada 12. Valproato: amonio ante cualquier cambio del estado mental.',
      imagen: 'Metotrexato: elastografía basal y anual si hay factores de riesgo, y en todos tras 3,5 a 4 g acumulados. Obstrucción sinusoidal: Doppler.',
      dx_diferencial: 'Hígado graso metabólico, alcohol, cirrosis por otra causa y síndrome de Budd-Chiari.',
      tx_medico: 'Suspender o sustituir el fármaco con quien lo indicó. Corregir peso, diabetes y alcohol. No suspender la amiodarona sin cardiología.',
      tx_farmacologico: 'Valproato con hiperamonemia: L-carnitina, 100 mg/kg de carga y 50 mg/kg cada 8 horas (datos en niños hospitalizados). Obstrucción sinusoidal grave tras trasplante de médula ósea: defibrotida, 6,25 mg/kg IV cada 6 horas por 21 días o más, hasta 60.',
      tx_intervencionista: 'Biopsia si la elastografía es anormal o las enzimas siguen altas con metotrexato.',
      criterios_uci: 'Encefalopatía por valproato, u obstrucción sinusoidal con falla de otro órgano.',
      criterios_tips: 'El valproato puede causar encefalopatía con enzimas normales: si no se pide el amonio, no se encuentra.',
      criterios_trasplante: 'Hipertensión portal que progresa pese a suspender el fármaco.',
      pronostico: 'La esteatosis suele revertir. La fibrosis avanzada puede quedarse.',
      algoritmo: ['Fármaco de uso prolongado', 'Enzimas y elastografía basales si hay riesgo', 'Vigilancia según el fármaco', 'Alteración persistente: elastografía o biopsia', 'Sustituir el fármaco']
    },
    {
      nombre: 'Fármacos en quien ya tiene hepatopatía', color: '#3d6b6b',
      definicion: 'Cómo prescribir en hígado graso, hepatitis viral o cirrosis. El riesgo de DILI no sube con todos los fármacos, pero las consecuencias son peores.',
      fisiopatologia: 'Hay menos reserva: el mismo daño deja menos función. En la cirrosis avanzada también cambian la depuración y la unión a proteínas.',
      epidemiologia: 'En un registro, la mortalidad por DILI fue de 16 % con hepatopatía previa y de 5,2 % sin ella.',
      factores_riesgo: ['Hepatitis B o C con isoniazida o antirretrovirales', 'Hígado graso con metotrexato', 'Cirrosis descompensada', 'Varios fármacos a la vez'],
      clinica: 'Un empeoramiento puede ser el fármaco o la enfermedad de base. Comparar con las enzimas previas.',
      criterios_dx: 'Si la ALT basal ya era alta, el daño se mide contra ese valor y no contra el límite normal. Descartar antes un brote de la enfermedad de base, alcohol, carcinoma hepatocelular y trombosis portal.',
      laboratorio: 'Enzimas, bilirrubina e INR antes de empezar. Con un fármaco hepatotóxico: cada 4 a 6 semanas los primeros 6 meses.',
      imagen: 'Ultrasonido con Doppler si hay descompensación.',
      dx_diferencial: 'Brote de hepatitis B, hepatitis por alcohol, isquemia, trombosis portal y sepsis.',
      tx_medico: 'Elegir el fármaco con menos riesgo, explicar los síntomas de alarma y fijar la fecha del laboratorio. No negar un tratamiento necesario solo por una ALT alta.',
      tx_farmacologico: 'Estatinas: se dan en el hígado graso y en la cirrosis compensada, con enzimas basales y sin controles de rutina; en la descompensada se decide caso por caso. Paracetamol: hasta 2 g al día. Inhibidores de proteasa de hepatitis C: no en la descompensada.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Ascitis, encefalopatía o ictericia nuevas tras empezar un fármaco: suspenderlo e ingresar.',
      criterios_tips: 'Antes de un anti-CD20, quimioterapia o corticoide prolongado: HBsAg y anti-HBc, por el riesgo de reactivación.',
      criterios_trasplante: 'Descompensación que no cede al suspender: valorar el trasplante.',
      pronostico: 'Depende de la reserva previa. La diabetes duplicó el riesgo de muerte o trasplante en un registro.',
      algoritmo: ['Enzimas e INR basales', '¿Cirrosis compensada o descompensada?', 'Elegir la opción de menor riesgo', 'Control cada 4 a 6 semanas si es hepatotóxico', 'Comparar con el valor basal', 'Suspender ante ictericia o INR en ascenso']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Suspender el fármaco es la mitad del tratamiento. La otra mitad es comprobar que el hígado se recupera y que el paciente no vuelve a tomarlo.',
    parametros: [
      'Ictericia o INR alargado: enzimas, bilirrubina, INR y estado mental a diario',
      'Sin ictericia: enzimas cada semana al inicio, después cada mes hasta que sean normales',
      'Hepatocelular: la ALT debe caer más de 50 % en 30 a 60 días',
      'Colestásico: la fosfatasa debe caer más de 50 % en 180 días',
      'Paracetamol: ALT 2 horas antes de terminar la acetilcisteína, y seguir si pasa de 50 U/L y sube',
      'Inmunoterapia: enzimas antes de cada ciclo, y cada 2 a 4 semanas al retirar el corticoide',
      'A los 6 meses: si algo sigue alterado, estudiar daño crónico'
    ],
    criterios_uci_general: 'Encefalopatía de cualquier grado, INR en ascenso, hipoglucemia, acidosis, choque o lesión renal.',
    criterios_tips_general: 'Antes del alta: el nombre del fármaco por escrito, en la receta y en el expediente. Preguntar otra vez por suplementos. En una intoxicación deliberada, valoración de salud mental antes de salir.',
    criterios_trasplante_general: 'INR de 1,5 o más con encefalopatía, o cualquiera de los criterios del paracetamol: INR >3 a las 48 horas, pH <7,3, lactato >3 mmol/L o creatinina >2,3 mg/dL.',
    prevencion: '<strong>Explicar los síntomas</strong>: ante náusea, orina oscura, prurito o ictericia, dejar el fármaco y acudir. Es más útil que el laboratorio de rutina. <strong>Isoniazida</strong>: enzimas basales, y mensuales con alcohol, hepatitis viral, VIH, embarazo, puerperio o enzimas alteradas. <strong>Metotrexato</strong>: calendario de enzimas y elastografía. <strong>Estatinas</strong>: enzimas basales, sin controles de rutina. <strong>Paracetamol</strong>: máximo 4 g al día en el adulto sano, contando todos los productos que lo contienen. <strong>Antes de inmunosuprimir</strong>: HBsAg y anti-HBc. <strong>Notificar</strong> los casos a farmacovigilancia.'
  }
};

export const compCites = {
  'DILI idiosincrático: sospecha y diagnóstico': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [2, 7], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1], dx_diferencial: [1, 2], tx_medico: [1, 2], tx_farmacologico: [2], tx_intervencionista: [1, 2], criterios_tips: [1, 2], criterios_trasplante: [1], pronostico: [2], algoritmo: [1, 2] },
  'Daño hepatocelular con ictericia: la ley de Hy': { definicion: [1, 2], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_trasplante: [2], pronostico: [1] },
  'Daño colestásico y mixto': { definicion: [1, 2], epidemiologia: [1], factores_riesgo: [2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1], imagen: [1], tx_medico: [1, 2], tx_farmacologico: [2], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1, 2] },
  'Intoxicación por paracetamol': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 5], clinica: [2], criterios_dx: [5], laboratorio: [2, 5], tx_medico: [5], tx_farmacologico: [2, 5], criterios_tips: [5], criterios_trasplante: [5], pronostico: [2, 5], algoritmo: [5] },
  'Hepatotoxicidad por antituberculosos': { epidemiologia: [6], factores_riesgo: [2], criterios_dx: [6], laboratorio: [2, 6], tx_medico: [2, 6], tx_farmacologico: [6], criterios_tips: [6], criterios_trasplante: [6], pronostico: [6], algoritmo: [6] },
  'Daño por otros antibióticos': { definicion: [1, 2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [2], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1, 2] },
  'Hierbas y suplementos': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [2], dx_diferencial: [1], tx_medico: [1, 2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [2], pronostico: [2] },
  'Hepatitis por inmunoterapia': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [2, 4], clinica: [4], criterios_dx: [1, 2, 4], laboratorio: [2, 4], tx_medico: [2, 4], tx_farmacologico: [2, 4], tx_intervencionista: [2, 4], criterios_tips: [4], criterios_trasplante: [2, 4], pronostico: [2], algoritmo: [2, 4] },
  'Hepatitis autoinmune inducida por fármacos': { epidemiologia: [1], criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [1], algoritmo: [1, 2] },
  'Hipersensibilidad y DRESS': { epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [2], pronostico: [2] },
  'Falla hepática aguda por fármacos': { definicion: [1, 2], epidemiologia: [1, 2], criterios_dx: [1, 2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_trasplante: [2], pronostico: [1, 2] },
  'DILI crónico': { definicion: [1, 2], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [2], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1, 2] },
  'Esteatosis, fibrosis y daño vascular por fármacos': { definicion: [2], fisiopatologia: [1, 2], factores_riesgo: [2], criterios_dx: [1, 2], laboratorio: [2], imagen: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [1] },
  'Fármacos en quien ya tiene hepatopatía': { definicion: [1, 2], epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [2], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2], pronostico: [1, 2] }
};

export const estigmasTitulo = 'Pistas que señalan al culpable';
export const estigmas = [
  { s: 'Ictericia y prurito semanas después de un antibiótico', p: 'Amoxicilina con clavulanato', desc: 'Patrón colestásico. Ultrasonido para descartar un cálculo.' },
  { s: 'ALT de miles, INR alto y bilirrubina poco elevada', p: 'Paracetamol o isquemia', desc: 'Concentración en sangre y acetilcisteína sin demora.' },
  { s: 'Fiebre, exantema, edema facial y eosinofilia', p: 'DRESS', desc: 'Anticonvulsivo, alopurinol o sulfonamida.' },
  { s: 'Ictericia larga en quien va al gimnasio', p: 'Anabolizantes', desc: 'Colestasis que dura meses y se recupera.' },
  { s: 'ANA e IgG altos con profilaxis urinaria o acné', p: 'Nitrofurantoína o minociclina', desc: 'Parece hepatitis autoinmune. Suspender antes de tratar.' },
  { s: 'Confusión con ALT normal en quien toma un anticonvulsivo', p: 'Valproato', desc: 'Medir el amonio.' },
  { s: 'ALT que sube entre dos ciclos de inmunoterapia', p: 'Hepatitis por inmunoterapia', desc: 'Graduar y pausar desde el grado 2.' }
];

export const escalaRefs = {
  'Patrón y gravedad del daño (calculadora disponible)': [1, 2],
  'Cuándo es DILI clínicamente significativo': [2],
  'RUCAM actualizado: causalidad (calculadora disponible)': [1, 3],
  'Evolución al suspender el fármaco (calculadora disponible)': [1],
  'Paracetamol: ¿acetilcisteína? (calculadora disponible)': [5],
  'Hepatitis por inmunoterapia: grado y conducta (calculadora disponible)': [2, 4],
  'RECAM': [2]
};
export const escalaCalc = {
  'Patrón y gravedad del daño (calculadora disponible)': 'patronDili',
  'RUCAM actualizado: causalidad (calculadora disponible)': 'rucamCompleto',
  'Evolución al suspender el fármaco (calculadora disponible)': 'evolucionDili',
  'Paracetamol: ¿acetilcisteína? (calculadora disponible)': 'paracetamolNac',
  'Hepatitis por inmunoterapia: grado y conducta (calculadora disponible)': 'hepatitisInmunoterapia'
};

export const compGroups = [
  { title: 'Reconocer el patrón', items: ['DILI idiosincrático: sospecha y diagnóstico', 'Daño hepatocelular con ictericia: la ley de Hy', 'Daño colestásico y mixto'] },
  { title: 'Según el producto', items: ['Intoxicación por paracetamol', 'Hepatotoxicidad por antituberculosos', 'Daño por otros antibióticos', 'Hierbas y suplementos', 'Hepatitis por inmunoterapia'] },
  { title: 'Formas especiales', items: ['Hepatitis autoinmune inducida por fármacos', 'Hipersensibilidad y DRESS', 'Esteatosis, fibrosis y daño vascular por fármacos'] },
  { title: 'Evolución y prevención', items: ['Falla hepática aguda por fármacos', 'DILI crónico', 'Fármacos en quien ya tiene hepatopatía'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Primero, el patrón: cómo sospecharlo, cuándo es grave y la forma colestásica. Después, los productos que más lo causan, con el paracetamol y los antituberculosos al frente. Siguen las formas que se confunden con otra enfermedad. Al final, la falla hepática aguda, el daño crónico y cómo prescribir en quien ya tiene hepatopatía.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante o cambio de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Ante unas enzimas altas, la lista de fármacos es parte del estudio. Anota todo lo que tomó en 180 días, con fecha de inicio y de fin. Calcula R con el primer laboratorio: decide si buscas virus y autoinmunidad, o una obstrucción biliar. Y revisa siempre los tres datos de gravedad: ictericia, INR y estado mental.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Daño hepático por fármacos', color: '#8a4a2e', target: 'definicion' },
  branches: [
    { title: 'Patrón', sub: 'Valor R del primer día', color: '#8a4a2e', target: 'clasificacion', leaves: [
      { title: 'Hepatocelular', sub: 'Virus y autoinmunidad', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Colestásico', sub: 'Primero la vía biliar', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Hipersensibilidad', sub: 'Fiebre, piel y eosinófilos', color: '#a8562a', target: 'complicaciones' }
    ] },
    { title: 'Producto', sub: 'Cada uno tiene su firma', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Paracetamol', sub: 'Nomograma y acetilcisteína', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Antituberculosos', sub: '3 veces con síntomas, 5 sin', color: '#5a6b2e', target: 'complicaciones' },
      { title: 'Suplementos', sub: 'Preguntar por nombre', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Inmunoterapia', sub: 'Conducta según el grado', color: '#4a5a8c', target: 'complicaciones' }
    ] },
    { title: 'Gravedad', sub: 'Más que la cifra de ALT', color: '#7a1f2e', target: 'complicaciones', leaves: [
      { title: 'Ley de Hy', sub: 'Mortalidad cercana a 10 %', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Falla hepática', sub: 'INR ≥1,5 y encefalopatía', color: '#7a1f2e', target: 'complicaciones' },
      { title: 'Daño crónico', sub: 'Más de 6 meses', color: '#5a3a5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 2, 5], no_invasivos: [1, 3], imagen: [1] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2, 4, 5];
export const figurasDefinicion = [];
export const figurasClasificacion = ['valor-r'];

// Las tres figuras son dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const flecha = y => `<path d="M240 ${y} v14 m-5 -5 l5 6 l5 -6" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>`;
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';

// Nomograma: línea de tratamiento de [5], cuadro 2. La línea impresa pasa por 150 a las 4 h, cerca de 53 a las 10 h, 19 a las 16 h
// y 5 a las 24 h: es una recta en escala logarítmica con semivida de 4 h, 150 × 2^(-(t-4)/4).
const px = h => 46 + h * 17.4;
const py = c => 262 - c * 1.5;
const curva = (() => { let d = ''; for (let h = 4; h <= 24; h += 0.5) d += `${h === 4 ? 'M' : 'L'}${px(h).toFixed(1)} ${py(150 * Math.pow(2, -(h - 4) / 4)).toFixed(1)} `; return d; })();
const ejeX = [0, 4, 8, 12, 16, 20, 24].map(h => `<line x1="${px(h)}" y1="262" x2="${px(h)}" y2="267" stroke="var(--ink-dim)"/><text x="${px(h)}" y="282" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${h}</text>`).join('');
const ejeY = [0, 50, 100, 150].map(c => `<line x1="46" y1="${py(c)}" x2="464" y2="${py(c)}" stroke="var(--line)"/><text x="40" y="${py(c) + 4}" text-anchor="end" font-size="13" fill="var(--ink-dim)">${c}</text>`).join('');

export const figuras = {
  'valor-r': {
    titulo: 'El valor R decide qué buscar primero',
    fuente: 'Chalasani et al. ACG 2021, figura 1 (dibujo propio). R se calcula con el primer laboratorio alterado.',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="vr-title vr-desc">
      <title id="vr-title">Qué estudiar según el valor R</title>
      <desc id="vr-desc">R es la ALT en veces su límite dividida entre la fosfatasa en veces su límite. R de 5 o más, hepatocelular: hepatitis A, B y C, autoanticuerpos y ultrasonido. Entre 2 y 5, mixto: el mismo estudio y la vía biliar. R de 2 o menos, colestásico: ultrasonido primero y anticuerpos antimitocondriales si la vía biliar es normal. Ejemplo: ALT 400 con límite 40 y fosfatasa 240 con límite 120 da R de 5.</desc>
      <text x="6" y="20" font-size="15.5" font-weight="700" fill="var(--accent-fg)">R = (ALT ÷ límite) ÷ (fosfatasa ÷ límite)</text>
      ${caja(34, 72, 'R de 5 o más: hepatocelular', 'Hepatitis A, B y C, ANA, músculo liso, IgG y ultrasonido', ROJO)}
      ${caja(114, 72, 'R entre 2 y 5: mixto', 'El mismo estudio, sin olvidar la vía biliar', AMBAR)}
      ${caja(194, 72, 'R de 2 o menos: colestásico', 'Ultrasonido primero; después, antimitocondriales', AZUL)}
      <text x="6" y="294" font-size="13.5" font-weight="700" fill="var(--ink)">Ejemplo</text>
      <text x="6" y="315" font-size="13.5" fill="var(--ink-dim)">ALT 400 (límite 40) = 10 veces. Fosfatasa 240 (límite 120) = 2 veces.</text>
      <text x="6" y="336" font-size="13.5" fill="var(--ink-dim)">R = 10 ÷ 2 = 5: hepatocelular.</text>
    </svg>`
  },
  'nomograma-paracetamol': {
    titulo: 'Paracetamol: la línea que decide la acetilcisteína',
    fuente: 'Chiew et al. Med J Aust 2020, cuadros 2 y 3 (dibujo propio). Solo para una toma única de liberación inmediata con hora conocida.',
    html: `<svg viewBox="0 0 480 350" role="img" aria-labelledby="np-title np-desc">
      <title id="np-title">Nomograma del paracetamol</title>
      <desc id="np-desc">Eje horizontal: horas desde la toma. Eje vertical: paracetamol en miligramos por litro. La línea de tratamiento empieza en 150 a las 4 horas, pasa por 75 a las 8 y por 19 a las 16. En la línea o por encima se da acetilcisteína. Antes de las 4 horas la concentración no se interpreta.</desc>
      <text x="6" y="18" font-size="13.5" fill="var(--ink-dim)">Paracetamol (mg/L)</text>
      ${ejeY}
      <rect x="46" y="${py(150)}" width="${px(4) - 46}" height="${262 - py(150)}" fill="var(--ink-dim)" opacity="0.15"/>
      <text x="${(46 + px(4)) / 2}" y="140" text-anchor="middle" font-size="12.5" fill="var(--ink)">No</text>
      <text x="${(46 + px(4)) / 2}" y="156" text-anchor="middle" font-size="12.5" fill="var(--ink)">medir</text>
      <line x1="46" y1="262" x2="464" y2="262" stroke="var(--ink-dim)"/>
      <path d="${curva}" fill="none" stroke="${ROJO}" stroke-width="3"/>
      <circle cx="${px(4)}" cy="${py(150)}" r="5" fill="${ROJO}"/><text x="${px(4) + 12}" y="${py(150) + 6}" font-size="13.5" font-weight="700" fill="var(--ink)">150 a las 4 h</text>
      <circle cx="${px(8)}" cy="${py(75)}" r="5" fill="${ROJO}"/><text x="${px(8) + 12}" y="${py(75) - 4}" font-size="13.5" font-weight="700" fill="var(--ink)">75 a las 8 h</text>
      <text x="300" y="92" font-size="14" font-weight="700" fill="var(--ink)">En la línea o arriba:</text>
      <text x="300" y="111" font-size="14" fill="var(--ink)">acetilcisteína</text>
      ${ejeX}
      <text x="255" y="302" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Horas desde la toma</text>
      <text x="6" y="328" font-size="13.5" fill="var(--ink)">Más de 8 horas: iniciar la acetilcisteína y medir después.</text>
    </svg>`
  },
  'suspender-y-seguir': {
    titulo: 'Después de suspender: qué esperar y cuándo dudar',
    fuente: 'Chalasani et al. ACG 2021 y Fontana et al. AASLD 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 400" role="img" aria-labelledby="ss-title ss-desc">
      <title id="ss-title">Seguimiento después de suspender el fármaco</title>
      <desc id="ss-desc">Día 0: suspender el fármaco y medir enzimas, bilirrubina e INR. Primeras semanas: si aparece ictericia con INR de 1,5 o más, ingresar. Días 30 a 60: en el patrón hepatocelular la ALT debe haber caído más de la mitad. Día 180: en el colestásico la fosfatasa debe haber caído más de la mitad. Más de 180 días con alteración: daño crónico, valorar biopsia.</desc>
      ${caja(6, 56, 'Día 0: suspender', 'Enzimas, bilirrubina e INR. Todos los suplementos también', AZUL)}
      ${flecha(64)}
      ${caja(82, 56, 'Primeras semanas', 'Ictericia con INR de 1,5 o más: ingresar', ROJO)}
      ${flecha(140)}
      ${caja(158, 56, 'Días 30 a 60, hepatocelular', 'La ALT debe haber caído más de 50 %', AMBAR)}
      ${flecha(216)}
      ${caja(234, 56, 'Día 180, colestásico', 'La fosfatasa debe haber caído más de 50 %', AMBAR)}
      ${flecha(292)}
      ${caja(310, 56, 'Sigue alterado', 'Repetir el estudio de otras causas y valorar biopsia', ROJO)}
      <text x="6" y="390" font-size="13.5" fill="var(--ink-dim)">Si las enzimas suben sin el fármaco, la biopsia no espera.</text>
    </svg>`
  }
};
