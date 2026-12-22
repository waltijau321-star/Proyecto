// topics/miopatias-inflamatorias/content.js - Miopatías inflamatorias idiopáticas (módulo 115, Reumatología,
// "Enfermedades autoinmunes sistémicas"); cubre el ítem del temario "Miopatías inflamatorias (polimiositis y
// dermatomiositis)". El enfoque de la debilidad y de la creatina cinasa elevada vive en `ela-miopatias`.
//
// Fuentes, leídas antes de escribir:
//   [1] Lundberg 2017, criterios de clasificación EULAR/ACR de las miopatías inflamatorias (Arthritis Rheumatol
//       2017;69:2271-82), en el repo, leídos enteros: tabla 2 (puntos con y sin biopsia), fórmula de
//       probabilidad (comprobada en la página renderizada: 1/[1 + exp(5,33 - puntos)], 6,49 con biopsia), cortes
//       y árbol de subclasificación con sus límites.
//   [2] Oldroyd 2022, guía de la BSR para el manejo de las miopatías inflamatorias (Rheumatology 2022;61:1760-8),
//       leída entera en PubMed Central (PMC9398208). No trata el diagnóstico ni la miositis por cuerpos de inclusión.
//   [3] Oldroyd 2023, guía internacional IMACS de cribado de cáncer en las miopatías inflamatorias (Nat Rev
//       Rheumatol 2023;19:805-17), leída entera en PubMed Central (PMC10834225): las 18 recomendaciones y la tabla 1.
//   [4] Rodziewicz 2026, guía de la BSR de enfermedad pulmonar intersticial asociada a enfermedades autoinmunes
//       sistémicas (Rheumatology 2026;65), leída la parte de miositis en PubMed Central (PMC13773556).
//   [5] Halilu y Christopher-Stine 2022, anticuerpos específicos de miositis (Rheumatol Immunol Res 2022;3:1-10),
//       leído entero en PubMed Central (PMC9524809).
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "A probability cutoff of 55%, corresponding to a score of 5.5 (6.7 with muscle biopsy) 'probable IIM' ...
//     A probability of >=90%, corresponding to a score of >=7.5 (>=8.7 with muscle biopsy), corresponds to 'definite
//     IIM.' A probability of <50%, corresponding to a score of <5.3 (<6.5 with muscle biopsy), rules out IIM";
//     "where no skin rash is present, a muscle biopsy is required for classification"; "these criteria are
//     proposed as classification criteria in research and in clinical trials, not as diagnostic criteria".
//   - [2] "Oral prednisolone at a dose of 0.5-1 mg/kg/day, usually 40-60 mg"; "Methotrexate, azathioprine,
//     tacrolimus, ciclosporin, and mycophenolate mofetil are to be considered"; "Evidence does not exist to allow
//     recommendation of specific csDMARDs as first-/second-/third-line for adults"; "Cardiac troponin I (not
//     cardiac troponin T) should be used"; "Autoantibody titres should not be used to monitor disease activity".
//   - [3] "patients with two high risk factors are deemed to have high risk, patients with one high risk factor or
//     two intermediate risk factors are deemed to have moderate risk, and the remainder have standard risk".
//   - [4] "MMF is recommended as first-line immunosuppressive treatment" (miositis con intersticial); "IIMs
//     associated with rapidly progressive ILD and, in particular, anti-MDA5 dermatomyositis should be treated with
//     glucocorticoids, cyclophosphamide and a calcineurin inhibitor".
//   - [5] "Statin exposure is a well-established risk factor, with persistence of myopathy post cessation of statins
//     being the main distinction between IMNM and self-limited statin-induced myopathy".
// Discrepancia anotada: [5] dice que los títulos de algunos anticuerpos se correlacionan con la actividad; la guía
// [2] dice que no se usen para vigilarla. El tema sigue a la guía y menciona la correlación como dato, no como uso.
// Lo que NO se escribe por falta de fuente: dosis de los inmunosupresores y de la inmunoglobulina, ritmo de
// descenso del glucocorticoide (la guía [2] dice que la evidencia no lo permite), tratamiento de la miositis por
// cuerpos de inclusión, tratamiento propio de la miopatía necrotizante, y la miositis juvenil más allá de lo que
// dicen [2] y [3].

export const meta = {
  id: 'miopatias-inflamatorias',
  titulo: 'Miopatías inflamatorias',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#6a4a63'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>miopatías inflamatorias idiopáticas</strong> (miositis) son enfermedades autoinmunes que afectan al músculo, a la piel y a otros órganos, sobre todo al pulmón. Se dividen en <strong>dermatomiositis</strong>, <strong>síndrome antisintetasa</strong>, <strong>miopatía necrotizante inmunomediada</strong>, <strong>miositis por cuerpos de inclusión</strong> y <strong>polimiositis</strong>, que hoy es un diagnóstico raro: muchos casos así etiquetados resultan ser otra de las formas.</p>
<p style="margin:0 0 14px;">Los <strong>anticuerpos específicos de miositis</strong> definen fenotipos con su propio riesgo de enfermedad intersticial y de cáncer, y por eso se piden a todos los pacientes. El tratamiento de la miositis activa empieza con glucocorticoide a dosis alta y un inmunosupresor que permita retirarlo, junto con ejercicio guiado. Las dos amenazas que más deciden el pronóstico son la <strong>enfermedad intersticial</strong> y el <strong>cáncer</strong>, que se buscan desde el diagnóstico.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 2, 4 y 7 (enfermedades heterogéneas y sus subgrupos). Sin cubrir: que la polimiositis sea hoy un diagnóstico raro.
export const definicionCite = [1];
export const bibliografia = [
  'Lundberg IE, Tjärnlund A, Bottai M, Werth VP, Pilkington C, de Visser M, et al. 2017 European League Against Rheumatism/American College of Rheumatology Classification Criteria for Adult and Juvenile Idiopathic Inflammatory Myopathies and Their Major Subgroups. Arthritis Rheumatol. 2017;69(12):2271-82. doi:10.1002/art.40320',
  'Oldroyd AGS, Lilleker JB, Amin T, Aragon O, Bechman K, Cuthbert V, et al. British Society for Rheumatology guideline on management of paediatric, adolescent and adult patients with idiopathic inflammatory myopathy. Rheumatology (Oxford). 2022;61(5):1760-8. doi:10.1093/rheumatology/keac115',
  'Oldroyd AGS, Callen JP, Chinoy H, Chung L, Fiorentino D, Gordon P, et al. International Guideline for Idiopathic Inflammatory Myopathy-Associated Cancer Screening: an International Myositis Assessment and Clinical Studies Group (IMACS) initiative. Nat Rev Rheumatol. 2023;19(12):805-17. doi:10.1038/s41584-023-01045-w',
  'Rodziewicz M, Hannah J, Ball E, Barratt SL, Carty SM, Conway R, et al. The 2026 BSR Guideline for the diagnosis and management of systemic autoimmune rheumatic disease associated interstitial lung disease (SARD-ILD). Rheumatology (Oxford). 2026;65(11). doi:10.1093/rheumatology/keag550',
  'Halilu F, Christopher-Stine L. Myositis-specific Antibodies: Overview and Clinical Utilization. Rheumatol Immunol Res. 2022;3(1):1-10. doi:10.2478/rir-2022-0001'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en miositis',
      tituloB: 'Lo que hace pensar en algo más que el músculo',
      compensada: 'Debilidad simétrica, por lo general progresiva, de las cinturas escapular y pélvica, con los flexores del cuello más débiles que los extensores y, en las piernas, lo proximal más débil que lo distal. Enzimas musculares elevadas (creatina cinasa, LDH, AST o ALT). En la dermatomiositis, exantema en heliotropo, pápulas o signo de Gottron, signo de la V y del chal.',
      descompensada: 'Disnea (enfermedad intersticial), manos de mecánico, artritis no erosiva y Raynaud (síndrome antisintetasa); disfagia; úlceras o necrosis cutáneas; pérdida de peso, fiebre o sudores nocturnos, que obligan a buscar cáncer. Una debilidad lenta, distal o asimétrica, con flexores de los dedos y cuádriceps afectados, apunta a cuerpos de inclusión.'
    },
    laboratorio: [
      { prueba: 'Enzimas musculares', utilidad: 'Creatina cinasa, LDH, AST o ALT por encima del límite normal suman en los criterios de 2017 (cuenta el valor más alto durante la enfermedad). En la miopatía necrotizante la creatina cinasa está muy elevada.' },
      { prueba: 'Anticuerpos específicos y asociados a miositis', utilidad: 'Se piden a todos: definen el fenotipo, el pronóstico y el riesgo de intersticial y de cáncer. El resultado se interpreta con el cuadro clínico, y los títulos no se usan para vigilar la actividad.' },
      { prueba: 'Troponina I', utilidad: 'Es el marcador preferido para buscar y seguir la afectación cardíaca: la troponina T puede salir del músculo esquelético en regeneración y confundir.' }
    ],
    no_invasivos: [
      { metodo: 'Pruebas de función respiratoria con difusión', interpretacion: 'Junto con la tomografía de alta resolución, para buscar enfermedad intersticial al diagnóstico según el subtipo y los anticuerpos.', cutoff: 'Cribado en los anticuerpos de riesgo: antisintetasa, MDA5, SRP y solapamiento con esclerodermia' },
      { metodo: 'Electrocardiograma y ecocardiograma', interpretacion: 'Para buscar afectación cardíaca, junto con los marcadores de daño y, si hace falta, la resonancia cardíaca.', cutoff: 'Cribado en adultos con miositis' }
    ],
    imagen: [
      { modalidad: 'Tomografía de tórax de alta resolución', hallazgos: 'Detecta la enfermedad intersticial, que puede ser la primera manifestación, sobre todo en el síndrome antisintetasa, y que en la dermatomiositis anti-MDA5 puede progresar en semanas.' },
      { modalidad: 'Tomografía de cuello, tórax, abdomen y pelvis', hallazgos: 'Forma parte del cribado ampliado de cáncer en los pacientes de riesgo moderado o alto.' },
      { modalidad: 'Biopsia muscular', hallazgos: 'Infiltrado endomisial alrededor de fibras sanas, infiltrado perimisial o perivascular, atrofia perifascicular (dermatomiositis) y vacuolas ribeteadas (cuerpos de inclusión). Sin exantema típico, los criterios exigen biopsia para clasificar.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Los criterios EULAR/ACR de 2017 suman puntos por edad, debilidad, piel, disfagia, anti-Jo-1, enzimas y, si la hay, biopsia; el total da una probabilidad de miositis. Son criterios de clasificación para investigación, no de diagnóstico. Después, los anticuerpos y la clínica separan los fenotipos, y la guía IMACS estratifica el riesgo de cáncer para decidir el cribado.',
    escalas: [
      { nombre: 'Criterios EULAR/ACR 2017 de miopatía inflamatoria (calculadora disponible)', componentes: 'Edad de inicio (18 a 39 años: 1,3; 40 o más: 2,1), debilidad proximal de brazos (0,7) y de piernas (0,8), flexores del cuello más débiles que los extensores (1,9), piernas proximal más débil que distal (0,9), heliotropo (3,1), pápulas de Gottron (2,1), signo de Gottron (3,3), disfagia (0,7), anti-Jo-1 (3,9), enzimas elevadas (1,3). Con biopsia, los pesos cambian y se suman sus hallazgos.', formula: 'Probabilidad = 1 / [1 + exp(5,33 - puntos)] sin biopsia, o con 6,49 con biopsia. Probable: 5,5 o más (6,7 con biopsia). Definida: 7,5 o más (8,7). Por debajo de 5,3 (6,5) se descarta.', interpretacion: 'El corte de 55% tuvo el mejor equilibrio: sensibilidad 87% y especificidad 82% sin biopsia, 93% y 88% con biopsia. Sin exantema típico hace falta biopsia.' },
      { nombre: 'Riesgo de cáncer IMACS 2023 (calculadora disponible)', componentes: 'Alto: dermatomiositis, anti-TIF1-gamma, anti-NXP2, inicio después de los 40 años, actividad alta persistente pese al tratamiento, disfagia moderada o grave y necrosis o úlceras cutáneas. Intermedio: dermatomiositis amiopática, polimiositis, miopatía necrotizante, anti-SAE1, anti-HMGCR, anti-Mi2, anti-MDA5 y sexo masculino.', formula: 'Alto: dos o más factores altos. Moderado: un factor alto, o dos o más intermedios. Estándar: el resto.', interpretacion: 'Estándar: cribado básico al diagnóstico. Moderado: básico y ampliado. Alto: básico y ampliado al diagnóstico y básico cada año durante 3 años.' },
      { nombre: 'Anticuerpos y su fenotipo', componentes: 'Antisintetasa (Jo-1, PL-7, PL-12 y otros): intersticial, manos de mecánico, artritis, Raynaud. MDA5: dermatomiositis amiopática con intersticial que puede ser rápidamente progresiva. TIF1-gamma y NXP2: cáncer en el adulto. Mi-2: dermatomiositis clásica de buen pronóstico. HMGCR y SRP: miopatía necrotizante.', formula: 'Específicos de miositis: casi nunca hay más de uno en el mismo paciente. Asociados (PM-Scl, U1-RNP, Ku, Ro, La): solapamiento con otras conectivopatías.', interpretacion: 'Se detecta un anticuerpo específico en 60% a 70% de los pacientes.' },
      { nombre: 'Escalones del tratamiento de la miositis (BSR 2022)', componentes: 'Inducción con glucocorticoide a dosis alta; inmunosupresor convencional para inducir y mantener la remisión y ahorrar glucocorticoide; ejercicio guiado por fisioterapia.', formula: 'Refractaria o grave: inmunoglobulina intravenosa, rituximab, ciclofosfamida intravenosa o abatacept.', interpretacion: 'No hay evidencia para ordenar los inmunosupresores convencionales en primera, segunda o tercera línea en el adulto.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Miopatías inflamatorias: qué son y sus formas',
      color: '#6a4a63',
      definicion: 'Enfermedades autoinmunes multisistémicas con inflamación del músculo, enfermedad intersticial y lesiones cutáneas. Se dividen en dermatomiositis, síndrome antisintetasa, miopatía necrotizante inmunomediada, miositis por cuerpos de inclusión y polimiositis.',
      epidemiologia: 'Incidencia de hasta 19 por millón de personas y año en el adulto y de hasta 4 en el niño. El síndrome antisintetasa es el fenotipo más frecuente en el adulto, y la dermatomiositis juvenil, la forma más frecuente en el niño.',
      dx_diferencial: 'La polimiositis verdadera es rara: muchos pacientes así etiquetados acaban con una conectivopatía, un síndrome antisintetasa sin exantema, una miopatía necrotizante o una miositis por cuerpos de inclusión. Ante una "polimiositis" se consideran también las miopatías metabólicas y las distrofias.',
      pronostico: 'El cáncer es la primera causa de muerte en el adulto con miositis, y la enfermedad intersticial aumenta la mortalidad por su carácter irreversible.',
      algoritmo: [
        'Debilidad proximal y enzimas elevadas',
        'Mirar la piel y el pulmón',
        'Pedir anticuerpos específicos',
        'Definir la forma y sus riesgos'
      ]
    },
    {
      nombre: 'Criterios EULAR/ACR de 2017',
      color: '#3d6470',
      definicion: 'Criterios de clasificación para adultos y niños, derivados de 976 pacientes con miositis y 624 con enfermedades que la imitan. Se usan cuando no hay una explicación mejor para los síntomas.',
      criterios_dx: 'Suman puntos por edad de inicio, debilidad (proximal de brazos y piernas, flexores del cuello más débiles que los extensores, piernas proximal más débil que distal), piel (heliotropo, pápulas de Gottron, signo de Gottron), disfagia, anti-Jo-1, enzimas elevadas y, si la hay, biopsia. Probable: 5,5 o más sin biopsia (6,7 con biopsia), probabilidad de 55%. Definida: 7,5 o más (8,7), 90%. Por debajo de 5,3 (6,5) se descarta. Sin exantema típico la clasificación exige biopsia.',
      laboratorio: 'Las enzimas suman 1,3 puntos sin biopsia si la creatina cinasa, la LDH, la AST o la ALT superan el límite normal (el valor más alto durante la enfermedad). El anti-Jo-1 suma 3,9: es el único anticuerpo con datos suficientes para entrar en los criterios.',
      pronostico: 'Con el corte de 55%, sensibilidad 87% y especificidad 82% sin biopsia, y 93% y 88% con biopsia. Son criterios para investigación y ensayos clínicos, no criterios diagnósticos.',
      algoritmo: [
        'No hay otra explicación mejor',
        'Sumar los puntos',
        'Sin exantema: biopsia',
        'Probable 5,5; definida 7,5'
      ]
    },
    {
      nombre: 'Subclasificación y sus límites',
      color: '#5a4a6b',
      definicion: 'Una vez clasificado como miositis (probabilidad de 55% o más), un árbol separa al adulto del niño por la edad de inicio y, en el adulto, divide entre polimiositis, cuerpos de inclusión, dermatomiositis amiopática y dermatomiositis.',
      criterios_dx: 'Edad de inicio de 18 años o más: miositis del adulto. Exantema típico con debilidad: dermatomiositis; sin debilidad: dermatomiositis amiopática. Cuerpos de inclusión: debilidad de los flexores de los dedos y falta de respuesta al tratamiento, o vacuolas ribeteadas en la biopsia. La miopatía necrotizante queda dentro de la polimiositis.',
      dx_diferencial: 'La miopatía necrotizante, la dermatomiositis hipomiopática y la polimiositis juvenil tenían muy pocos casos para separarlas. Solo el anti-Jo-1 entró en los criterios; la actualización futura debería incluir los anticuerpos más recientes.',
      pronostico: 'El árbol coincidió con el subgrupo diagnosticado por el médico en 92,6% de los casos.',
      algoritmo: [
        'Primero, clasificar como miositis',
        'Edad: adulto o juvenil',
        'Piel: dermatomiositis o amiopática',
        'Dedos y vacuolas: cuerpos de inclusión'
      ]
    },
    {
      nombre: 'Anticuerpos específicos y asociados',
      color: '#3f6b52',
      definicion: 'Los anticuerpos específicos de miositis solo aparecen en estas enfermedades y casi nunca hay más de uno por paciente; los asociados se ven también en otras conectivopatías y señalan solapamiento.',
      laboratorio: 'Se piden a todos los pacientes, porque facilitan el diagnóstico, definen el fenotipo y el pronóstico y estratifican el riesgo de cáncer. Se detecta uno en 60% a 70% de los pacientes. Las pruebas no están estandarizadas y hay falsos positivos y negativos: el resultado se interpreta con el cuadro clínico. Los títulos no se usan para vigilar la actividad.',
      clinica: 'Antisintetasa: intersticial, manos de mecánico, artritis, Raynaud. MDA5: amiopática con intersticial y úlceras cutáneas. Mi-2: dermatomiositis clásica, poca intersticial y poco cáncer. TIF1-gamma y NXP2: cáncer en el adulto. SAE: piel primero y disfagia. HMGCR y SRP: miopatía necrotizante. Asociados: PM-Scl, U1-RNP y Ku con solapamiento; anti-Ro52 frecuente junto al anti-Jo-1.',
      dx_diferencial: 'La inmunofluorescencia de anticuerpos antinucleares a menudo no detecta estos anticuerpos: hacen falta inmunoblot o técnicas específicas.',
      algoritmo: [
        'Pedirlos a todos',
        'Leerlos con la clínica',
        'Deducir riesgo de pulmón y cáncer',
        'No seguir la actividad con títulos'
      ]
    },
    {
      nombre: 'Dermatomiositis',
      color: '#7a3b4f',
      definicion: 'Miositis con lesiones cutáneas características. Es la forma con mayor riesgo de cáncer: más del doble que las otras formas.',
      clinica: 'Heliotropo (placas violáceas en los párpados, a menudo con edema), pápulas de Gottron y signo de Gottron sobre las articulaciones, signo de la V y del chal. La forma amiopática tiene la piel sin debilidad clínica, sobre todo con anti-MDA5 y anti-SAE; con anti-SAE la debilidad suele aparecer en meses.',
      criterios_dx: 'El heliotropo (3,1 puntos), las pápulas de Gottron (2,1) y el signo de Gottron (3,3) pesan tanto que el exantema típico permite clasificar sin biopsia.',
      laboratorio: 'Anti-Mi-2: creatina cinasa alta, buena respuesta y menos intersticial y cáncer. Anti-TIF1-gamma: cáncer en cerca de la mitad de los adultos, no por debajo de los 40 años ni en el niño; poca intersticial y mucha piel. Anti-NXP2: cáncer en el adulto, disfagia y edema; calcinosis en el niño.',
      tx_farmacologico: 'Piel refractaria al glucocorticoide y al inmunosupresor convencional: inmunoglobulina intravenosa o rituximab. No hay evidencia suficiente para recomendar tratamientos tópicos; el tacrolimus y los glucocorticoides tópicos pueden considerarse con dermatología.',
      tx_medico: 'Evitar el sol y usar protector de amplio espectro, porque la exposición solar se asocia a brotes de la piel y del músculo.',
      algoritmo: [
        'Heliotropo o Gottron',
        'Anticuerpos: Mi-2, TIF1-gamma, NXP2, MDA5, SAE',
        'Cribado de cáncer según riesgo',
        'Protección solar'
      ]
    },
    {
      nombre: 'Síndrome antisintetasa',
      color: '#3d6470',
      definicion: 'Miositis con anticuerpos contra las aminoacil-ARNt sintetasas (Jo-1, PL-7, PL-12, OJ, EJ, KS, Zo y Ha). Es el fenotipo más frecuente del adulto.',
      clinica: 'Enfermedad intersticial (70% a 95%), Raynaud, manos de mecánico, artritis no erosiva y a veces exantema. La intersticial fue la primera manifestación en 33%, simultánea con la miositis en 60% y posterior en solo 7%.',
      criterios_dx: 'El anti-Jo-1 suma 3,9 puntos en los criterios de 2017, el mayor peso de un solo dato.',
      laboratorio: 'Los anticuerpos antisintetasa son los específicos más frecuentes (hasta 35% a 40%); el anti-Jo-1 está en 9% a 24% de los adultos con miositis. Con anti-PL-7, anti-PL-12, anti-OJ y sobre todo anti-KS la intersticial suele ser más grave. El anti-Ro52 acompaña al anti-Jo-1 en 72% y se asocia a peor intersticial.',
      pronostico: 'El anti-Jo-1 se asocia a mejor supervivencia a 5 y 10 años que los otros, y predijo la respuesta al rituximab. La intersticial con anticuerpo antisintetasa responde mejor al glucocorticoide que sin él.',
      algoritmo: [
        'Miositis con manos de mecánico o Raynaud',
        'Buscar intersticial aunque no haya disnea',
        'Pedir el panel de sintetasas',
        'Tratar el pulmón con el especialista'
      ]
    },
    {
      nombre: 'Intersticial rápidamente progresiva y anti-MDA5',
      color: '#8c3a34',
      definicion: 'Empeoramiento de la disnea, hipoxemia y cambios radiológicos en los 3 meses siguientes al inicio, sin otra causa. Es frecuente en la dermatomiositis anti-MDA5, a menudo amiopática.',
      criterios_dx: 'Disnea, hipoxemia y progresión radiológica en menos de 3 meses sin otra explicación. Factores de riesgo de evolución rápida: anti-MDA5, fiebre, PCR y ferritina elevadas.',
      clinica: 'Además del pulmón, el anti-MDA5 se asocia a úlceras cutáneas, pápulas palmares, manos hinchadas, artritis, manos de mecánico, alopecia y úlceras orales.',
      tx_farmacologico: 'Glucocorticoide, ciclofosfamida intravenosa y un inhibidor de la calcineurina juntos desde el principio: en una cohorte japonesa anti-MDA5, supervivencia a 6 meses de 89% frente a 33% con la escalada progresiva. Pueden añadirse tofacitinib, inmunoglobulina intravenosa y, si amenaza la vida, recambio plasmático.',
      pronostico: 'Mortalidad de hasta 50%; en una serie de Asia oriental, 45% murió de insuficiencia respiratoria en los 6 meses del diagnóstico. En cohortes de Estados Unidos y Europa el anti-MDA5 no tuvo un curso tan rápido.',
      algoritmo: [
        'Disnea e hipoxemia en semanas',
        'Pensar en anti-MDA5',
        'Consulta urgente multidisciplinar',
        'Glucocorticoide, ciclofosfamida y calcineurina'
      ]
    },
    {
      nombre: 'Miopatía necrotizante inmunomediada',
      color: '#8a6a2e',
      definicion: 'Miopatía con necrosis de fibras y poco infiltrado inflamatorio, asociada a anti-HMGCR o anti-SRP.',
      criterios_dx: 'Debilidad proximal prominente, creatina cinasa muy elevada y biopsia con necrosis de fibras y escaso infiltrado. Lo que la separa de la miopatía por estatinas autolimitada es que persiste tras retirar la estatina.',
      laboratorio: 'Anti-HMGCR: exposición a estatinas en 40% a 60% de los casos, y en 92% de los mayores de 50 años de una cohorte; los títulos se correlacionan con la creatina cinasa. Anti-SRP: debilidad rápidamente progresiva e incapacitante, creatina cinasa muy alta, disfagia por dismotilidad esofágica y poca afectación cutánea.',
      dx_diferencial: 'Miopatía tóxica por estatinas, que mejora al retirarlas; distrofias musculares; miopatías metabólicas.',
      pronostico: 'El anti-HMGCR se asocia a un inicio más insidioso, con recaídas frecuentes al bajar el glucocorticoide y más refractariedad en jóvenes y en quienes nunca tomaron estatinas. El anti-SRP tiene peor pronóstico por su miopatía refractaria.',
      algoritmo: [
        'Creatina cinasa muy alta',
        'Debilidad que sigue sin la estatina',
        'Anti-HMGCR y anti-SRP',
        'Biopsia: necrosis con poco infiltrado'
      ]
    },
    {
      nombre: 'Miositis por cuerpos de inclusión',
      color: '#5a4a6b',
      definicion: 'Miopatía lentamente progresiva, distal o asimétrica, que no responde a los glucocorticoides.',
      clinica: 'Afecta sobre todo al cuádriceps, a los flexores de los dedos y a los músculos faríngeos, con disfagia. El diagnóstico suele tardar por su inicio insidioso.',
      criterios_dx: 'En los criterios de 2017 se separa por la debilidad de los flexores de los dedos con falta de respuesta al tratamiento, o por las vacuolas ribeteadas en la biopsia (3,1 puntos). Los hallazgos típicos pueden faltar al principio.',
      laboratorio: 'El anti-cN1A es el único anticuerpo reconocido: está en 37% de una cohorte europea, pero también en 36% del Sjögren primario y 20% del lupus, así que no es específico.',
      dx_diferencial: 'Se confunde con la polimiositis cuando la biopsia muestra inflamación y faltan las vacuolas; tratada con glucocorticoide como si fuera polimiositis, el curso empeora.',
      complementarios: 'El cribado de cáncer asociado no es necesario de rutina en la miositis por cuerpos de inclusión confirmada.',
      algoritmo: [
        'Debilidad lenta, distal o asimétrica',
        'Cuádriceps y flexores de los dedos',
        'Biopsia: vacuolas ribeteadas',
        'Sin respuesta al glucocorticoide'
      ]
    },
    {
      nombre: 'Tratamiento de la miositis',
      color: '#7a3b4f',
      definicion: 'Inducción con glucocorticoide a dosis alta, inmunosupresor para inducir y mantener la remisión y retirar el glucocorticoide, y ejercicio guiado. La guía de la BSR 2022 no trata la miositis por cuerpos de inclusión.',
      tx_farmacologico: 'Prednisolona oral de 0,5 a 1 mg/kg al día, por lo general 40 a 60 mg; metilprednisolona intravenosa si preocupa la absorción. Bajar según la respuesta, por lo general hacia las 6 semanas. Metotrexato, azatioprina, tacrolimus, ciclosporina o micofenolato para inducir y mantener la remisión, sin evidencia para ordenarlos. Grave o refractaria: inmunoglobulina intravenosa, rituximab, ciclofosfamida intravenosa o abatacept.',
      tx_medico: 'Programa de ejercicio seguro dirigido y vigilado por fisioterapia o terapia ocupacional especializadas: mejora la función y la calidad de vida, y es una recomendación fuerte.',
      dx_diferencial: 'No hubo evidencia suficiente para recomendar anti-TNF ni inhibidores de JAK para el músculo. Un ensayo aleatorizado publicado después del corte de la guía demostró la eficacia de la inmunoglobulina.',
      pronostico: 'El rituximab puede rendir más en quienes tienen anticuerpo específico y menos daño acumulado. La ciclofosfamida intravenosa en pulsos tiene menos leucopenia, cistitis hemorrágica y toxicidad gonadal que la oral.',
      algoritmo: [
        'Prednisolona 0,5 a 1 mg/kg',
        'Añadir un inmunosupresor convencional',
        'Ejercicio guiado desde el inicio',
        'Refractaria: inmunoglobulina, rituximab, ciclofosfamida'
      ]
    },
    {
      nombre: 'Enfermedad intersticial asociada a miositis',
      color: '#3d6470',
      definicion: 'Afectación pulmonar a menudo muy inflamatoria y sensible a la inmunosupresión; puede ser la única manifestación de la miositis.',
      complementarios: 'Cribado con tomografía de alta resolución y pruebas de función respiratoria al diagnóstico según el subtipo. Riesgo alto con anticuerpos antisintetasa, anti-MDA5, anti-SRP y solapamiento con esclerodermia (anti-PM-Scl, Ku, RNP). Con anti-TIF1-gamma, NXP2, HMGCR o Mi-2 el riesgo es bajo y no hace falta cribado sin síntomas.',
      tx_farmacologico: 'Glucocorticoide con inmunosupresión temprana. Micofenolato como primera línea; azatioprina o un inhibidor de la calcineurina si no se tolera. Rituximab o ciclofosfamida intravenosa ante enfermedad significativa, rápidamente progresiva o que empeora pese a la primera línea. Mantenimiento con micofenolato, con o sin inhibidor de la calcineurina.',
      pronostico: 'El glucocorticoide solo se asoció a más mortalidad y más recaídas que los esquemas con inmunosupresión temprana. En el ensayo RECITAL, el rituximab mejoró la función pulmonar igual que la ciclofosfamida.',
      algoritmo: [
        'Anticuerpo de riesgo: tomografía y función',
        'Glucocorticoide con inmunosupresor',
        'Micofenolato de primera línea',
        'Grave o progresiva: rituximab o ciclofosfamida'
      ]
    },
    {
      nombre: 'Cribado de cáncer asociado',
      color: '#8c3a34',
      definicion: 'El riesgo de cáncer aumenta en los 3 años antes y después del inicio de la miositis del adulto: hasta 1 de cada 4 recibe el diagnóstico de cáncer en ese plazo, y 83% de esos cánceres se detecta en estadio 3 o 4.',
      criterios_dx: 'Riesgo alto con dos o más factores altos (dermatomiositis, anti-TIF1-gamma, anti-NXP2, inicio después de los 40 años, actividad alta persistente pese al tratamiento, disfagia moderada o grave, necrosis o úlceras cutáneas). Moderado con un factor alto o dos intermedios (amiopática, polimiositis, necrotizante, anti-SAE1, anti-HMGCR, anti-Mi2, anti-MDA5, sexo masculino). Estándar, el resto.',
      laboratorio: 'Cribado básico: historia y exploración completas, hemograma, pruebas hepáticas, VSG, PCR, electroforesis de proteínas con cadenas ligeras libres, examen de orina y radiografía de tórax. Ampliado: tomografía de cuello, tórax, abdomen y pelvis, CA-125, ecografía pélvica o transvaginal, y citología cervical, mamografía, PSA y sangre oculta en heces si no forman ya parte del cribado poblacional.',
      complementarios: 'Estándar: básico al diagnóstico. Moderado: básico y ampliado al diagnóstico. Alto: los dos al diagnóstico y básico cada año durante 3 años; si no aparece cáncer, considerar PET-TC con FDG y endoscopia alta y baja. Dermatomiositis anti-TIF1-gamma de inicio después de los 40 años con otro factor alto clínico: la PET-TC puede ser la única prueba. En regiones de riesgo, nasoendoscopia. Estas pautas se aplican a quienes se diagnostican en los 3 años siguientes al inicio de los síntomas.',
      dx_diferencial: 'No hace falta cribado de rutina en la miositis juvenil ni en la de cuerpos de inclusión confirmada. Pérdida de peso, antecedente familiar de cáncer, tabaquismo, fiebre o sudores nocturnos obligan a considerar el cribado en cualquier categoría.',
      algoritmo: [
        'Contar factores altos e intermedios',
        'Estándar, moderado o alto',
        'Básico, ampliado o los dos',
        'Alto: básico anual durante 3 años'
      ]
    },
    {
      nombre: 'Corazón, deglución, hueso y embarazo',
      color: '#3f6b52',
      definicion: 'Lo que la guía de la BSR 2022 pide vigilar además del músculo, la piel y el pulmón.',
      laboratorio: 'Buscar afectación cardíaca con marcadores de daño, electrocardiograma, ecocardiograma y resonancia cardíaca si hace falta. La troponina I, no la T, es el marcador preferido: la T puede salir del músculo esquelético en regeneración.',
      clinica: 'La disfagia es frecuente, empeora la calidad de vida y puede causar pérdida de peso y neumonía por aspiración mortal; no siempre se predice por la debilidad general. Su riesgo aumenta con anti-NXP2 o con cáncer.',
      tx_farmacologico: 'Disfagia activa resistente a otros tratamientos: considerar inmunoglobulina intravenosa. Valoración de la deglución con logopedia o gastroenterología.',
      criterios_tips: 'Evaluar la salud ósea en todo adulto, con o sin glucocorticoide, y el riesgo cardiovascular de forma regular. Planear el embarazo con la enfermedad controlada, llevarlo con medicina materno-fetal y vigilar los brotes después del parto.',
      algoritmo: [
        'Preguntar por la deglución',
        'Troponina I, electrocardiograma y eco',
        'Salud ósea y riesgo cardiovascular',
        'Embarazo con la enfermedad controlada'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La miositis se sigue a la vez en el músculo, la piel, el pulmón, el corazón y la deglución, y con la vista puesta en el cáncer durante los primeros 3 años. El glucocorticoide se baja según la respuesta global, y el inmunosupresor permite retirarlo.',
    parametros: [
      'Fuerza y función',
      'Actividad en todos los dominios, sin usar títulos de anticuerpos',
      'Piel y protección solar',
      'Disnea, función respiratoria y tomografía',
      'Deglución',
      'Troponina I si hay sospecha cardíaca',
      'Calidad de vida y ánimo'
    ],
    criterios_uci_general: 'Disnea e hipoxemia que empeoran en semanas, sobre todo con anti-MDA5, fiebre, PCR o ferritina altas: intersticial rápidamente progresiva, con mortalidad de hasta 50%, que pide consulta urgente multidisciplinar y tratamiento combinado temprano. Disfagia con riesgo de aspiración.',
    criterios_tips_general: 'Miositis por cuerpos de inclusión tomada por polimiositis: el glucocorticoide no ayuda y empeora el curso. Miopatía con estatinas que no mejora al retirarlas: buscar anti-HMGCR. Troponina T elevada en una miositis: puede venir del músculo esquelético, usar la troponina I.',
    criterios_trasplante_general: 'Miositis activa pese a glucocorticoide e inmunosupresor convencional: inmunoglobulina intravenosa, rituximab, ciclofosfamida intravenosa o abatacept. Intersticial que empeora pese a la primera línea: rituximab o ciclofosfamida.',
    prevencion: 'Cribado de cáncer según el riesgo, además de los programas poblacionales por edad y sexo. Protección solar en la dermatomiositis. Evaluación ósea y cardiovascular.'
  }
};

export const compCites = {
  'Miopatías inflamatorias: qué son y sus formas': {
    definicion: [2, 5], epidemiologia: [2, 5], dx_diferencial: [5], pronostico: [3, 5]
  },
  'Criterios EULAR/ACR de 2017': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], pronostico: [1]
  },
  'Subclasificación y sus límites': {
    definicion: [1], criterios_dx: [1], dx_diferencial: [1], pronostico: [1]
  },
  'Anticuerpos específicos y asociados': {
    definicion: [5], laboratorio: [2, 5], clinica: [5], dx_diferencial: [5]
  },
  'Dermatomiositis': {
    definicion: [5, 3], clinica: [5, 1], criterios_dx: [1], laboratorio: [5], tx_farmacologico: [2], tx_medico: [2]
  },
  'Síndrome antisintetasa': {
    definicion: [5], clinica: [5], criterios_dx: [1], laboratorio: [5], pronostico: [5]
  },
  'Intersticial rápidamente progresiva y anti-MDA5': {
    definicion: [4, 5], criterios_dx: [4], clinica: [5], tx_farmacologico: [4], pronostico: [4, 5]
  },
  'Miopatía necrotizante inmunomediada': {
    definicion: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], pronostico: [5]
  },
  'Miositis por cuerpos de inclusión': {
    definicion: [5], clinica: [5], criterios_dx: [1], laboratorio: [5], dx_diferencial: [5], complementarios: [3]
  },
  'Tratamiento de la miositis': {
    definicion: [2], tx_farmacologico: [2], tx_medico: [2], dx_diferencial: [2], pronostico: [2]
  },
  'Enfermedad intersticial asociada a miositis': {
    definicion: [4, 5], complementarios: [4], tx_farmacologico: [4], pronostico: [4]
  },
  'Cribado de cáncer asociado': {
    definicion: [3], criterios_dx: [3], laboratorio: [3], complementarios: [3], dx_diferencial: [3]
  },
  'Corazón, deglución, hueso y embarazo': {
    definicion: [2], laboratorio: [2], clinica: [2], tx_farmacologico: [2], criterios_tips: [2]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Párpados violáceos, a menudo con edema', p: 'Heliotropo de la dermatomiositis', desc: 'Suma 3,1 puntos en los criterios de 2017.' },
  { s: 'Pápulas o máculas violáceas sobre los nudillos y los codos', p: 'Pápulas y signo de Gottron', desc: 'Con el heliotropo, permiten clasificar sin biopsia.' },
  { s: 'Piel agrietada e hiperqueratósica en los bordes de los dedos', p: 'Manos de mecánico', desc: 'Síndrome antisintetasa o anti-MDA5: buscar enfermedad intersticial.' },
  { s: 'Dificultad para levantar la cabeza de la almohada', p: 'Flexores del cuello más débiles que los extensores', desc: 'Suma 1,9 puntos en los criterios.' },
  { s: 'Úlceras cutáneas y pápulas en las palmas', p: 'Dermatomiositis anti-MDA5', desc: 'Vigilar una intersticial rápidamente progresiva.' },
  { s: 'Debilidad para agarrar y para subir escaleras, lenta y asimétrica', p: 'Miositis por cuerpos de inclusión', desc: 'Flexores de los dedos y cuádriceps; no responde al glucocorticoide.' },
  { s: 'Debilidad con creatina cinasa muy alta que sigue tras dejar la estatina', p: 'Miopatía necrotizante anti-HMGCR', desc: 'La miopatía tóxica por estatinas mejora al retirarlas.' },
  { s: 'Dermatomiositis después de los 40 años con disfagia', p: 'Riesgo de cáncer', desc: 'Dos factores altos de la guía IMACS: riesgo alto.' }
];

export const escalaRefs = {
  'Criterios EULAR/ACR 2017 de miopatía inflamatoria (calculadora disponible)': [1],
  'Riesgo de cáncer IMACS 2023 (calculadora disponible)': [3],
  'Anticuerpos y su fenotipo': [5, 4],
  'Escalones del tratamiento de la miositis (BSR 2022)': [2]
};

export const escalaCalc = {
  'Criterios EULAR/ACR 2017 de miopatía inflamatoria (calculadora disponible)': 'miositis2017',
  'Riesgo de cáncer IMACS 2023 (calculadora disponible)': 'cancerMiositis'
};

export const compGroups = [
  { title: 'Diagnóstico y clasificación', items: ['Miopatías inflamatorias: qué son y sus formas', 'Criterios EULAR/ACR de 2017', 'Subclasificación y sus límites', 'Anticuerpos específicos y asociados'] },
  { title: 'Las formas y sus amenazas', items: ['Dermatomiositis', 'Síndrome antisintetasa', 'Intersticial rápidamente progresiva y anti-MDA5', 'Miopatía necrotizante inmunomediada', 'Miositis por cuerpos de inclusión'] },
  { title: 'Tratamiento y vigilancia', items: ['Tratamiento de la miositis', 'Enfermedad intersticial asociada a miositis', 'Cribado de cáncer asociado', 'Corazón, deglución, hueso y embarazo'] }
];

export const complicacionesIntro = 'Las cuatro primeras fichas son el diagnóstico: qué son las miopatías inflamatorias, los criterios EULAR/ACR de 2017, cómo se subclasifican y qué dicen los anticuerpos. Las cinco siguientes, cada forma con su amenaza: la dermatomiositis, el síndrome antisintetasa, la intersticial rápidamente progresiva del anti-MDA5, la miopatía necrotizante y la miositis por cuerpos de inclusión. Las cuatro últimas, el tratamiento y lo que se vigila: el músculo, el pulmón, el cáncer y el resto de órganos.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo preocuparse',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La miositis se sospecha por debilidad proximal simétrica con enzimas elevadas o por las lesiones de la dermatomiositis. Los criterios de 2017 clasifican; los anticuerpos específicos, que se piden a todos, definen la forma y el riesgo de pulmón y de cáncer. Sin exantema típico hace falta biopsia.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'MIOPATÍAS INFLAMATORIAS', color: '#6a4a63', target: 'definicion' },
  branches: [
    { title: 'Clasificar', sub: 'Criterios 2017 y anticuerpos', color: '#3d6470', target: 'clasificacion', leaves: [
      { title: 'Con exantema', sub: 'Sin biopsia', color: '#7a3b4f', target: 'complicaciones' },
      { title: 'Sin exantema', sub: 'Biopsia', color: '#5a4a6b', target: 'complicaciones' }
    ] },
    { title: 'Buscar amenazas', sub: 'Pulmón y cáncer', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Intersticial', sub: 'Antisintetasa, MDA5', color: '#3d6470', target: 'complicaciones' },
      { title: 'Cáncer', sub: 'Riesgo IMACS', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Tratar', sub: 'Glucocorticoide e inmunosupresor', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Inducción', sub: 'Prednisolona y ejercicio', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Refractaria', sub: 'Inmunoglobulina, rituximab', color: '#8a6a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 5], no_invasivos: [4, 2], imagen: [4, 3, 1] };
export const clasificacionCite = [1, 3, 5, 2];
export const seguimientoCite = [2, 4, 3];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
