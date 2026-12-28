// topics/hemorragia-digestiva/content.js - Hemorragia digestiva alta y baja (Gastroenterología, "Tubo digestivo alto y
// bajo"); cubre el ítem del temario "Hemorragia digestiva alta y baja".
//
// Fuentes, leídas antes de escribir. [1] y [2] enteras; de [3], el resumen, los métodos y las diez declaraciones de la
// hemorragia aguda (no la parte de endoscopia electiva); de [4], la tabla de declaraciones y su discusión; de [5], el
// apartado de hemorragia variceal aguda y la tabla 5; de [6], la tabla de esquemas y la prueba de curación; [7], entera.
//   [1] Laine 2021, guía ACG de la hemorragia digestiva alta y por úlcera, en el repo. Pasajes:
//         - Tabla 2, puntaje de Glasgow-Blatchford (comprobada en la página renderizada).
//         - "Glasgow-Blatchford score = 0-1 ... be discharged with outpatient follow-up" (condicional, muy baja).
//         - Transfusión con hemoglobina menor de 7; "it is reasonable to transfuse hypotensive patients before hemoglobin
//           levels reach 7 g/dL"; 8 con enfermedad cardiovascular previa; más de 8 en el síndrome coronario agudo.
//         - Eritromicina: "Infusion of 250 mg of erythromycin 20-90 minutes before endoscopy".
//         - IBP antes de la endoscopia: "We could not reach a recommendation for or against".
//         - IBP después: "80-mg bolus followed by 8-mg/hr infusion", o "80-mg bolus followed by 40 mg 2-4 times daily".
//           OJO: el pie de la figura 3 dice "8-mg/min"; es una errata, el texto y los ensayos dicen 8 mg por HORA.
//         - Figura 3: conducta según el aspecto endoscópico de la úlcera.
//   [2] Sengupta 2023, guía ACG de la hemorragia digestiva baja, en el repo. Alcance: origen colorrectal; el intestino
//       delgado es otra entidad y la hemorroidal no se trata. Pasajes:
//         - Tabla 3, puntaje de Oakland (comprobada en la página renderizada). La tabla escribe ">70", ">110", ">160" y
//           ">16.0" tras filas que acaban en 69, 109, 159 y 15.9: se leen como "70 o más", "110 o más", etc.
//         - Figura 1 (hematoquecia grave), figura 2 (endoscopia según la causa) y figura 3 (reversión).
//         - "We recommend against administration of antifibrinolytic agents such as tranexamic acid" (fuerte).
//         - "performing an urgent colonoscopy within 24 hours has not been shown to improve clinical outcomes" (fuerte).
//         - "resumption within 7 days of the bleeding event is typically recommended".
//   [3] Abraham 2022, guía ACG-CAG de anticoagulantes y antiagregantes (PMC8966740, abierta). Declaraciones 1 a 10.
//       Define la hemorragia que amenaza la vida: choque o hipotensión grave con vasopresor o cirugía, caída de la
//       hemoglobina de más de 5 g/dL, 5 o más unidades de concentrado eritrocitario, o muerte.
//   [4] Barkun 2019, consenso internacional de la hemorragia alta no variceal (PMC7233308). Se usa para lo que [1] no trata:
//       H. pylori (D5, D6), antiinflamatorios y antiagregantes tras la úlcera (E1 a E5), estancia de 72 horas (D2) y dieta (D1).
//   [5] Kaplan 2024, guía AASLD de hipertensión portal y varices, en el repo (es la [23] de cirrosis-hepatica).
//   [6] Chey 2024, guía ACG de H. pylori, en el repo: cuádruple con bismuto 14 días y prueba de curación.
//   [7] Antunes, Tian y Copelin 2024, StatPearls NBK470300: causas y su frecuencia, clínica y causas raras.
//
// Dónde NO coinciden las fuentes, y qué se hizo:
//   - Umbral de transfusión: 7 g/dL en [1], [2] y [5]; menos de 8 en [4]. Se enseña 7 y la ficha dice que [4] usa 8.
//   - Eritromicina: [1] y [5] la sugieren; [4] dice que no de rutina (declaración de 2010, sin revisar). Se enseña [1].
//   - TC-325: [1] lo sugiere en la úlcera que sangra; [4], solo como medida temporal. Se dicen las dos cosas.
//   - Reversores: [3] sugiere no usarlos de rutina, y [2] los reserva para la hemorragia que amenaza la vida. No se
//     contradicen: [3] también los admite en ese caso si el fármaco se tomó en las últimas 24 horas.
//   - Plasma: [2] lo deja de segunda línea tras el complejo protrombínico; en la variceal, [5] no lo quiere.
// La hemorragia variceal lleva aquí solo las primeras horas: la profilaxis, las varices gástricas y la TIPS están en el tema
// de cirrosis.

export const meta = {
  id: 'hemorragia-digestiva',
  titulo: 'Hemorragia digestiva alta y baja',
  accent: '#9a3b2f'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>hemorragia digestiva aguda</strong> se divide por su origen. Es <strong>alta</strong> cuando viene del esófago, el estómago o el duodeno, y se manifiesta con hematemesis (sangre roja o en posos de café), melena o, si es muy intensa, hematoquecia. Es <strong>baja</strong>, para la guía del American College of Gastroenterology, cuando la hematoquecia o la sangre roja por el recto vienen del colon o del recto; la del intestino delgado se considera aparte. La causa más frecuente de la alta es la <strong>úlcera péptica</strong>, y la de la baja, el <strong>sangrado diverticular</strong>. Las primeras decisiones son las mismas en las dos: reanimar, transfundir con un umbral restrictivo de 7 g/dL, ver quién puede irse a casa y qué hacer con los antitrombóticos. Después se separan: en la alta, endoscopia en las primeras 24 horas; en la baja, angiotomografía si el sangrado grave sigue activo y colonoscopia sin urgencia si ya cedió. Una hematoquecia con inestabilidad hemodinámica puede ser una hemorragia alta.</p>`;

// Definición, comprobada en la fuente: 1, p. 899 (alta, manifestaciones) y p. 899 (úlcera, la causa más frecuente); 2, p. 208
// (baja: origen colorrectal; intestino delgado aparte), p. 211 (diverticular, la más frecuente) y p. 210 (concepto clave 3).
export const definicionCite = [1, 2];
export const bibliografia = [
  'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. Am J Gastroenterol. 2021;116(5):899-917. doi:10.14309/ajg.0000000000001245',
  'Sengupta N, Feuerstein JD, Jairath V, Shergill AK, Strate LL, Wong RJ, et al. Management of patients with acute lower gastrointestinal bleeding: an updated ACG guideline. Am J Gastroenterol. 2023;118(2):208-231. doi:10.14309/ajg.0000000000002130',
  'Abraham NS, Barkun AN, Sauer BG, Douketis J, Laine L, Noseworthy PA, et al. American College of Gastroenterology-Canadian Association of Gastroenterology clinical practice guideline: management of anticoagulants and antiplatelets during acute gastrointestinal bleeding and the periendoscopic period. Am J Gastroenterol. 2022;117(4):542-558. doi:10.14309/ajg.0000000000001627',
  'Barkun AN, Almadi M, Kuipers EJ, Laine L, Sung J, Tse F, et al. Management of nonvariceal upper gastrointestinal bleeding: guideline recommendations from the International Consensus Group. Ann Intern Med. 2019;171(11):805-822. doi:10.7326/M19-1795',
  'Kaplan DE, Bosch J, Ripoll C, Thiele M, Fortune BE, Simonetto DA, Garcia-Tsao G. AASLD Practice Guidance on risk stratification and management of portal hypertension and varices in cirrhosis. Hepatology. 2024;79(5):1180-1211.',
  'Chey WD, Howden CW, Moss SF, Morgan DR, Greer KB, Grover S, Shah SC. ACG clinical guideline: treatment of Helicobacter pylori infection. Am J Gastroenterol. 2024;119(9):1730-1753. doi:10.14309/ajg.0000000000002968',
  'Antunes C, Tian C, Copelin EL II. Upper gastrointestinal bleeding. En: StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; 2024. Bookshelf ID: NBK470300',
  'U.S. Food and Drug Administration. Update on the safety of Andexxa. 18 de diciembre de 2025. https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/update-safety-andexxa'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que apunta a un origen alto',
      tituloB: 'Lo que apunta a un origen bajo',
      compensada: 'Hematemesis o vómito en posos de café, y melena: heces negras, pegajosas, alquitranadas y de olor característico. Antecedente de úlcera, dolor epigástrico, uso de antiinflamatorios o aspirina, o estigmas de hepatopatía avanzada. Una hematoquecia con inestabilidad hemodinámica también puede ser alta: 15 % de 85 pacientes con hematoquecia y datos de alto riesgo tenía un origen proximal. El hierro, el bismuto y el regaliz dan heces negras sin sangrado.',
      descompensada: 'Hematoquecia o sangre roja por el recto con estabilidad hemodinámica. Los coágulos en las heces bajan mucho la probabilidad de un origen alto (razón de verosimilitud de 0,05). Indolora y abundante: sangrado diverticular. Los cambios del hábito intestinal, la pérdida de peso o la ferropenia obligan a buscar una neoplasia colorrectal. Un procedimiento endoscópico reciente en el colon: sangrado pospolipectomía. El tacto rectal busca un origen anorrectal y melena.'
    },
    laboratorio: [
      { prueba: 'Hemoglobina', utilidad: 'Guía la transfusión, pero en el paciente hipotenso baja después de la reanimación con líquidos aunque no siga sangrando: no esperar a que llegue a 7 g/dL para transfundirlo.' },
      { prueba: 'Nitrógeno ureico y creatinina', utilidad: 'Una relación nitrógeno ureico/creatinina mayor de 30 apoya un origen alto (razón de verosimilitud de 7,5). Es poco sensible: una relación normal no lo descarta. El nitrógeno ureico entra en el puntaje de Glasgow-Blatchford.' },
      { prueba: 'Plaquetas', utilidad: 'En la hemorragia baja grave, transfundir para mantenerlas por encima de 30 × 10⁹/L, y por encima de 50 × 10⁹/L si se necesita un procedimiento endoscópico.' },
      { prueba: 'INR', utilidad: 'Con 2,5 o menos, la hemostasia endoscópica es segura y eficaz. En la hemorragia variceal el INR no predice la hemostasia y no se corrige con plasma.' },
      { prueba: 'Tiempo de protrombina y tromboplastina parcial con un anticoagulante oral directo', utilidad: 'Un valor normal no excluye concentraciones importantes de apixabán o rivaroxabán.' },
      { prueba: 'Prueba de H. pylori', utilidad: 'En toda úlcera sangrante. Si sale negativa durante la hemorragia aguda, se repite después.' }
    ],
    no_invasivos: [
      { metodo: 'Glasgow-Blatchford (hemorragia alta)', interpretacion: 'Identifica a quien puede irse a casa desde urgencias: sensibilidad de 99 % para intervención hospitalaria o muerte, con especificidad de 27 a 40 %.', cutoff: '0 a 1 puntos' },
      { metodo: 'Oakland (hemorragia baja)', interpretacion: 'Predice un alta segura con 95 % de probabilidad. Complementa el juicio clínico, no lo sustituye.', cutoff: '8 puntos o menos' },
      { metodo: 'Índice de choque', interpretacion: 'Frecuencia cardiaca entre presión sistólica. Ayuda a predecir un sangrado activo en la angiotomografía, pero no predice bien el desenlace.', cutoff: '1 o más' },
      { metodo: 'Aspirado nasogástrico', interpretacion: 'No se recomienda de rutina para buscar un origen alto: en pacientes con melena, su sensibilidad fue de 28 %.', cutoff: 'Un aspirado limpio no descarta' }
    ],
    imagen: [
      { modalidad: 'Endoscopia alta', hallazgos: 'En las primeras 24 horas de la llegada en toda hemorragia alta ingresada, después de reanimar; en las primeras 12 si se sospechan varices. Adelantarla a menos de 6 horas de la consulta no redujo el resangrado ni la muerte en pacientes de alto riesgo.' },
      { modalidad: 'Angiotomografía', hallazgos: 'Primer estudio en la hematoquecia activa con repercusión hemodinámica: sensibilidad de 90 % y especificidad de 92 %. No necesita preparación. Rinde más en las primeras 4 horas tras la hematoquecia y muy poco si el sangrado ya cedió.' },
      { modalidad: 'Colonoscopia', hallazgos: 'Para la mayoría de los ingresados por hemorragia baja, con preparación y sin urgencia. Hacerla antes de 24 horas no mejora el resangrado ni la mortalidad.' },
      { modalidad: 'Arteriografía con embolización', hallazgos: 'Cuanto antes si la angiotomografía muestra extravasación: en los primeros 90 minutos tuvo 9 veces más probabilidad de detectarla. En la úlcera, tras el fracaso de la endoscopia.' },
      { modalidad: 'Gammagrafía con eritrocitos marcados', hallazgos: 'Solo si la angiotomografía no está disponible o está contraindicada: tarda mucho y no localiza con precisión.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Por el origen: alta (esófago, estómago y duodeno), baja (colon y recto) y de intestino delgado, que tiene su propio algoritmo. La alta se separa además en variceal y no variceal, porque cambia el tratamiento desde la llegada: con hepatopatía avanzada conocida o sospechada se trata como de origen portal hasta que la endoscopia diga otra cosa. Por la gravedad, la guía ACG-CAG llama hemorragia que amenaza la vida a la que causa choque hipovolémico o hipotensión grave con necesidad de vasopresores o cirugía, una caída de la hemoglobina de más de 5 g/dL, o la transfusión de 5 o más concentrados eritrocitarios. La úlcera se clasifica por su aspecto endoscópico (Forrest): sangrado en chorro (Ia), en capa (Ib), vaso visible sin sangrado (IIa), coágulo adherido (IIb), mancha plana (IIc) y base limpia (III).',
    escalas: [
      { nombre: 'Glasgow-Blatchford: ¿puede irse a casa? (calculadora disponible)', componentes: 'Nitrógeno ureico, hemoglobina según el sexo, presión sistólica, frecuencia cardiaca, melena, síncope, hepatopatía e insuficiencia cardiaca. Máximo 23 puntos.', formula: 'Nitrógeno ureico (mg/dL): 18,2 a <22,4, 2; 22,4 a <28, 3; 28 a <70, 4; 70 o más, 6. Hemoglobina (g/dL): varón 12 a <13, 1; 10 a <12, 3; mujer 10 a <12, 1; <10 en ambos, 6. Sistólica: 100 a 109, 1; 90 a 99, 2; <90, 3. Frecuencia de 100 o más, 1. Melena, 1. Síncope, 2. Hepatopatía, 2. Insuficiencia cardiaca, 2.', interpretacion: '0 a 1: riesgo muy bajo, alta desde urgencias con seguimiento ambulatorio si no hay otro motivo de ingreso. 2 o más: ingreso y endoscopia en 24 horas. No sirve para decidir una endoscopia antes de 24 horas: con 12 o más, la urgente no fue mejor.' },
      { nombre: 'Oakland: ¿puede irse a casa? (calculadora disponible)', componentes: 'Edad, sexo, ingreso previo por hemorragia baja, sangre en el tacto rectal, frecuencia cardiaca, presión sistólica y hemoglobina.', formula: 'Edad: 40 a 69, 1; 70 o más, 2. Varón, 1. Ingreso previo, 1. Sangre al tacto, 1. Frecuencia: 70 a 89, 1; 90 a 109, 2; 110 o más, 3. Sistólica: 50 a 89, 5; 90 a 119, 4; 120 a 129, 3; 130 a 159, 2; 160 o más, 0. Hemoglobina (g/dL): 3,6 a 6,9, 22; 7 a 8,9, 17; 9 a 10,9, 13; 11 a 12,9, 8; 13 a 15,9, 4; 16 o más, 0.', interpretacion: '8 o menos: candidato a alta temprana y estudio ambulatorio. Más de 8: ingreso. Con una hemoglobina menor de 11 el resultado ya pasa de 8.' },
      { nombre: 'Úlcera sangrante según su aspecto endoscópico (calculadora disponible)', componentes: 'Sangrado activo, vaso visible, coágulo adherido que resiste el lavado, mancha plana o base limpia.', formula: 'Sangrado activo o vaso visible: tratamiento endoscópico e IBP a dosis alta 3 días. Coágulo adherido: la guía ACG no se pronuncia sobre el tratamiento endoscópico; IBP a dosis alta. Mancha plana o base limpia: sin tratamiento endoscópico, IBP a dosis estándar.', interpretacion: 'Sin tratamiento endoscópico, la úlcera con sangrado en capa vuelve a sangrar o sigue sangrando en 39 %. La base limpia permite el alta temprana.' },
      { nombre: 'Antitrombóticos: suspender, revertir y reanudar (calculadora disponible)', componentes: 'Fármaco, gravedad de la hemorragia, INR, última toma y motivo de la indicación.', formula: 'Anticoagulante: suspenderlo en la hemorragia que lleva al hospital; revertirlo solo si amenaza la vida. Aspirina por prevención secundaria: no suspenderla. Aspirina por prevención primaria: suspenderla, quizá para siempre.', interpretacion: 'Ni plasma ni vitamina K de rutina con warfarina. Ni transfusión de plaquetas por tomar un antiagregante.' },
      { nombre: 'Umbral de transfusión de concentrado eritrocitario', componentes: 'Hemoglobina, estabilidad hemodinámica y enfermedad cardiovascular.', formula: 'Estable: transfundir por debajo de 7 g/dL. Enfermedad cardiovascular previa: 8 g/dL. Síndrome coronario agudo: puede considerarse un umbral mayor de 8. Hipotensión o hemorragia masiva: transfundir sin esperar al umbral.', interpretacion: 'Frente a un umbral de 9, el de 7 redujo la muerte (5 frente a 9 %) y el resangrado (10 frente a 16 %). El consenso internacional de 2019 usa 8 g/dL también sin enfermedad cardiovascular.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Hemorragia digestiva alta: de la llegada a la endoscopia',
      color: '#9a3b2f',
      definicion: 'Hematemesis, melena o hematoquecia por una lesión del esófago, el estómago o el duodeno. Las primeras horas son iguales sea cual sea la causa, salvo que se sospechen varices.',
      epidemiologia: 'Incidencia anual de unos 80 a 150 por 100 000 habitantes, mayor en varones y con la edad. Úlcera péptica, 32 a 36 % en las series recientes; esofagitis, 24 %; gastritis, 18 a 22 %; duodenitis, 13 %; varices, 11 %; desgarro de Mallory-Weiss, 5 a 15 %. La mortalidad es cercana a 2 % en Estados Unidos.',
      factores_riesgo: [
        'Infección por H. pylori',
        'Antiinflamatorios no esteroideos',
        'Aspirina, más aún con un inhibidor de P2Y12 o un anticoagulante',
        'Hepatopatía crónica con hipertensión portal',
        'Edad avanzada'
      ],
      clinica: 'Hematemesis roja o en posos de café, melena, y hematoquecia si el sangrado es intenso. Síncope, hipotensión ortostática, fatiga o debilidad por la pérdida de sangre. Buscar estigmas de hepatopatía y revisar los fármacos. Dolor abdominal con rebote o defensa: pensar en perforación.',
      criterios_dx: 'Hemorragia alta manifiesta (hematemesis, melena o hematoquecia) con la lesión en la endoscopia. En una hematoquecia grave, la sospecha de origen alto obliga a una endoscopia alta: úlcera previa, hipertensión portal, aspirina o antiinflamatorios, o una relación nitrógeno ureico/creatinina mayor de 30.',
      laboratorio: 'Biometría, nitrógeno ureico, creatinina e INR, y calcular el puntaje de Glasgow-Blatchford. Con 0 a 1 puntos, alta y seguimiento ambulatorio: la sensibilidad es de 99 % para necesitar una intervención hospitalaria o morir.',
      dx_diferencial: 'Heces negras por hierro, bismuto, regaliz o alimentos. Hemorragia baja con sangre oscura.',
      tx_medico: 'Reanimar antes de la endoscopia y atender las comorbilidades. Dos accesos venosos periféricos gruesos. Concentrado eritrocitario por debajo de 7 g/dL; de 8 con enfermedad cardiovascular previa; antes en el hipotenso. Proteger la vía aérea si hay hematemesis grave que no cede o si el paciente no puede protegerla.',
      tx_farmacologico: 'Eritromicina 250 mg IV en 20 a 30 minutos, 20 a 90 minutos antes de la endoscopia: reduce la segunda endoscopia (razón de momios de 0,51) y la estancia. Puede prolongar el QT: cuidado con un QT largo, alteraciones electrolíticas o fármacos que lo alargan. IBP antes de la endoscopia: la guía ACG no lo recomienda ni lo desaconseja; reduce la necesidad de tratamiento endoscópico (19 frente a 28 %), pero no el resangrado ni la muerte. Tiene más sentido si la endoscopia va a retrasarse. Metoclopramida: sin evidencia que la apoye.',
      tx_intervencionista: 'Endoscopia en las primeras 24 horas de la llegada, con el paciente ya reanimado. En 516 pacientes con Glasgow-Blatchford de 12 o más, hacerla en menos de 6 horas de la consulta no redujo el resangrado (10,9 frente a 7,8 %) ni la muerte (8,9 frente a 6,6 %).',
      criterios_uci: 'Choque con hipotensión que no se estabiliza con la reanimación inicial: necesita endoscopia o radiología intervencionista urgentes, sin esperar a las 24 horas. Este grupo quedó fuera de los ensayos.',
      pronostico: 'La mayoría muere por sus comorbilidades y no por el sangrado. La endoscopia controla la hemorragia en 80 a 90 %; 10 a 20 % vuelve a sangrar.',
      algoritmo: [
        'Hematemesis, melena o hematoquecia con inestabilidad',
        'Reanimar; transfundir con hemoglobina menor de 7 g/dL',
        'Glasgow-Blatchford 0 a 1: alta con seguimiento',
        '¿Hepatopatía avanzada? Tratar como variceal desde ya',
        'Eritromicina y endoscopia en las primeras 24 horas'
      ]
    },
    {
      nombre: 'Úlcera péptica sangrante',
      color: '#a8562a',
      figura: 'ulcera-estigmas',
      definicion: 'Hemorragia por una úlcera gástrica o duodenal, la causa más frecuente de la hemorragia digestiva alta.',
      fisiopatologia: 'La mucosa pierde su defensa frente al ácido, la pepsina y la bilis. Las dos causas principales son H. pylori, que inflama y daña el epitelio, y los antiinflamatorios no esteroideos, que bloquean la ciclooxigenasa 1 y la síntesis de las prostaglandinas que protegen la mucosa. Subir el pH gástrico favorece la formación y la estabilidad del coágulo.',
      factores_riesgo: [
        'H. pylori',
        'Antiinflamatorios no esteroideos',
        'Aspirina y otros antiagregantes',
        'Úlcera o hemorragia previas'
      ],
      clinica: 'La de toda hemorragia alta: hematemesis, melena o ambas, a veces con dolor epigástrico o antecedente de úlcera.',
      criterios_dx: 'Úlcera en la endoscopia. Su aspecto decide el tratamiento: sangrado activo en chorro o en capa, vaso visible sin sangrado, coágulo adherido que resiste el lavado enérgico, mancha pigmentada plana o base limpia.',
      laboratorio: 'Prueba de H. pylori en toda úlcera sangrante. Una prueba negativa tomada durante la hemorragia aguda se repite. Tras erradicarlo se comprueba la curación con prueba del aliento, antígeno fecal o biopsia, al menos 4 semanas después de terminar el tratamiento y 2 semanas sin IBP. La serología no sirve para esto.',
      tx_farmacologico: 'Tras la hemostasia endoscópica, IBP a dosis alta 3 días (fuerte): bolo de 80 mg y 8 mg por hora, o bolo de 80 mg y 40 mg 2 a 4 veces al día por vía oral o IV; reduce el resangrado (riesgo relativo de 0,43) y la muerte (0,41). Después, dos veces al día hasta completar 2 semanas desde la endoscopia, y luego una vez al día. Coágulo adherido: dosis alta aunque no se trate por endoscopia. Mancha plana o base limpia: dosis estándar una vez al día. Los antagonistas H2, la somatostatina y el octreótido no se recomiendan para la úlcera. H. pylori: cuádruple con bismuto 14 días (IBP dos veces al día, bismuto y tetraciclina 500 mg cuatro veces al día, metronidazol 500 mg tres o cuatro veces al día).',
      tx_intervencionista: 'Sangrado en chorro, en capa o vaso visible: tratamiento endoscópico (fuerte); el número necesario a tratar para evitar que siga o vuelva a sangrar es de 2 en el sangrado activo y de 5 en el vaso visible. Electrocoagulación bipolar, sonda térmica o inyección de etanol absoluto (fuerte); clips, argón plasma o electrocoagulación monopolar suave (condicional). La adrenalina nunca sola: siempre con otro método (fuerte). Polvo hemostático TC-325 en la úlcera que sangra activamente; el consenso internacional lo deja como medida temporal. Coágulo adherido: puede tratarse o dejarse solo con IBP.',
      tx_medico: 'Tras la hemostasia de un estigma de alto riesgo, hospitalizar al menos 72 horas. Con bajo riesgo tras la endoscopia, dieta en las primeras 24 horas y alta temprana. No se recomienda una segunda endoscopia de rutina.',
      criterios_tips: 'Si necesita un antiinflamatorio después: un inhibidor de la COX-2 con un IBP es la combinación de menor riesgo, y aun así no lo elimina. Si necesita un antiagregante o un anticoagulante: añadir un IBP. Aspirina por prevención secundaria: no suspenderla, o reanudarla el día en que la endoscopia confirma la hemostasia.',
      pronostico: 'El resangrado es más probable con hipotensión y con úlceras mayores de 2 cm. Erradicar H. pylori y retirar los antiinflamatorios reduce la recurrencia.',
      algoritmo: [
        'Endoscopia: mirar el aspecto de la úlcera',
        'Sangrado activo o vaso visible: tratamiento endoscópico',
        'IBP: bolo de 80 mg y dosis alta 3 días',
        'IBP dos veces al día hasta las 2 semanas',
        'Buscar y erradicar H. pylori; retirar antiinflamatorios'
      ]
    },
    {
      nombre: 'Úlcera que vuelve a sangrar o no se controla',
      color: '#7a2e2e',
      definicion: 'Dos situaciones distintas. Resangrado: la úlcera sangra de nuevo tras una hemostasia endoscópica exitosa. Fracaso: el sangrado persiste a pesar de la endoscopia, o reaparece después de un segundo tratamiento endoscópico.',
      epidemiologia: 'En el ensayo que comparó las opciones, un segundo tratamiento endoscópico controló de forma duradera a cerca de tres cuartas partes de los pacientes que resangraron.',
      factores_riesgo: [
        'Hipotensión en el momento del resangrado',
        'Úlcera de más de 2 cm'
      ],
      clinica: 'Hematemesis o melena nuevas, caída de la hemoglobina o inestabilidad después de una hemostasia que había funcionado.',
      criterios_dx: 'Endoscopia que confirma el sangrado de la úlcera ya tratada.',
      tx_farmacologico: 'Mantener el IBP a dosis alta: 80 mg al día o más durante 3 días o más tras cada hemostasia endoscópica.',
      tx_intervencionista: 'Primer resangrado: repetir la endoscopia (condicional), mejor que operar o embolizar. Frente a la cirugía resangró más (22,9 frente a 6,8 %), pero tuvo menos complicaciones (14,6 frente a 36,4 %) y una mortalidad sin diferencia significativa. El clip sobre el endoscopio es útil aquí: 15,2 % de resangrado frente a 57,6 % con el tratamiento estándar. Fracaso de la endoscopia: embolización arterial (condicional); resangra más que la cirugía, con menos complicaciones y sin diferencia en la mortalidad. La cirugía queda como alternativa.',
      criterios_tips: 'Si la primera vez se usó un método térmico, conviene cambiar de método: cerca de la mitad de las perforaciones con sonda térmica ocurrió tras dos tratamientos seguidos. La embolización preventiva tras una endoscopia exitosa no se recomienda.',
      criterios_uci: 'Hipotensión con resangrado: es el grupo en el que más falla repetir la endoscopia. Valorar directamente la embolización o la cirugía.',
      pronostico: 'En el ensayo del resangrado murió 10,4 % con la endoscopia y 18,2 % con la cirugía.',
      algoritmo: [
        'Sangra de nuevo tras una hemostasia exitosa',
        'Reanimar y repetir la endoscopia',
        'Cambiar de método si antes fue térmico',
        '¿Falla? Embolización arterial',
        'Cirugía si no se puede o no basta'
      ]
    },
    {
      nombre: 'Hemorragia variceal: las primeras horas',
      color: '#6b2e4a',
      definicion: 'Hemorragia por la rotura de una variz gastroesofágica en un paciente con hipertensión portal. Con hepatopatía avanzada conocida o sospechada, toda hemorragia digestiva se trata como de origen portal hasta que la endoscopia lo confirme o lo descarte. El tema de cirrosis desarrolla las varices, la profilaxis y la derivación portosistémica.',
      fisiopatologia: 'La variz se rompe cuando su pared no resiste la tensión: más presión, más diámetro y una pared más delgada. Transfundir de más puede subir la presión portal y empeorar el sangrado.',
      clinica: 'Hemorragia alta con estigmas de hepatopatía: ascitis, ictericia, telangiectasias en araña, eritema palmar o ginecomastia.',
      criterios_dx: 'Varices con sangrado activo o con signos de sangrado reciente en una endoscopia hecha en las primeras 12 horas de la llegada, una vez reanimado.',
      laboratorio: 'El INR no predice el fallo de la hemostasia en la cirrosis: ni el plasma ni las plaquetas se transfunden para alcanzar una meta. Hemoglobina: meta cercana a 7 g/dL, más alta con cardiopatía isquémica o inestabilidad.',
      tx_farmacologico: 'Desde la llegada, sin esperar a la endoscopia, un vasoactivo durante 2 a 5 días: octreótido, bolo de 50 µg y 25 a 50 µg por hora; somatostatina, bolo de 250 µg y 250 a 500 µg por hora; o terlipresina 2 mg IV cada 4 a 6 horas las primeras 24 a 48 horas y luego 1 mg cada 4 a 6 horas. Y un antibiótico IV: ceftriaxona 1 g cada 24 horas, hasta 5 días como máximo. Eritromicina 125 a 250 mg IV, 30 a 120 minutos antes de la endoscopia. Retirar el IBP cuando se confirme que la causa es variceal, si no tiene otra indicación.',
      tx_intervencionista: 'Ligadura con bandas en las varices esofágicas. Si no se controla: intubación y taponamiento con balón (24 horas como máximo) o prótesis esofágica (hasta una semana), como puente a la derivación portosistémica (TIPS). TIPS preventiva en las primeras 24 a 72 horas con Child-Pugh B de más de 7 puntos y sangrado activo en la endoscopia, o Child-Pugh C de 10 a 13.',
      criterios_uci: 'Ingreso en una unidad de cuidados intensivos o similar. Intubar antes de la endoscopia si hay alteración del estado mental o riesgo de aspiración, y extubar en cuanto sea seguro. Evitar la sonda nasogástrica de rutina.',
      pronostico: 'Mortalidad de 10 a 15 % a las 6 semanas, concentrada en Child-Pugh C. Sin profilaxis, hasta 60 % vuelve a sangrar en un año: empezar un betabloqueador no selectivo al retirar el vasoactivo, y repetir la ligadura cada 2 a 4 semanas.',
      algoritmo: [
        'Hemorragia digestiva con hepatopatía avanzada',
        'Vasoactivo y ceftriaxona desde la llegada',
        'Hemoglobina cerca de 7 g/dL, sin plasma por el INR',
        'Endoscopia en 12 horas y ligadura',
        'Child-Pugh C o B con sangrado activo: TIPS preventiva'
      ]
    },
    {
      nombre: 'Otras causas de hemorragia alta',
      color: '#8a6d3b',
      definicion: 'Las que no son úlcera ni varices: esofagitis, gastritis y duodenitis, desgarro de Mallory-Weiss, lesión de Dieulafoy, ectasias vasculares, neoplasias, gastropatía por hipertensión portal, fístula aortoentérica, hemobilia y hemorragia por el conducto pancreático.',
      epidemiologia: 'Esofagitis, 24 %; gastritis, 18 a 22 %; duodenitis, 13 %; Mallory-Weiss, 5 a 15 %; ectasias vasculares, 5 %. Las demás son poco frecuentes.',
      clinica: 'Fístula aortoentérica: melena centinela seguida de una hemorragia masiva en un paciente con una prótesis o un procedimiento de la aorta. Hemobilia y hemorragia pancreática: sangre que sale por la ampolla de Vater, difícil de ver. Neoplasia: buscarla según los antecedentes.',
      criterios_dx: 'Endoscopia alta. Si no encuentra la lesión, o si una cirugía previa impide llegar, angiotomografía para localizar el sangrado. En un paciente con una prótesis aórtica, la fístula aortoentérica se busca y se descarta.',
      tx_intervencionista: 'Mallory-Weiss sin sangrado activo: hallazgo de bajo riesgo que permite el alta con seguimiento. Ectasias vasculares: coagulación con argón plasma. Tumor que sangra: el polvo hemostático logró más hemostasia inicial y menos resangrado a 30 días que el tratamiento estándar.',
      criterios_uci: 'La fístula aortoentérica es una urgencia que amenaza la vida: la melena puede ser el aviso previo a una hemorragia masiva.',
      algoritmo: [
        'Hemorragia alta sin úlcera ni varices',
        '¿Prótesis aórtica? Buscar una fístula aortoentérica',
        'Endoscopia sin lesión: angiotomografía',
        'Tratar según la lesión'
      ]
    },
    {
      nombre: 'Hemorragia digestiva baja: evaluación inicial',
      color: '#2e5a6b',
      definicion: 'Hematoquecia o sangre roja por el recto de origen colorrectal. La del intestino delgado se estudia aparte.',
      epidemiologia: 'Incidencia de 33 a 87 por 100 000. El paciente es mayor que en la alta: mediana de 74 años frente a 68. El divertículo es la primera causa (26 a 64 % según la serie); siguen la colitis isquémica, las hemorroides, las angiectasias, la neoplasia colorrectal, el sangrado pospolipectomía, las colitis, las úlceras rectales y la proctopatía por radiación.',
      factores_riesgo: [
        'Aspirina y otros antiinflamatorios no esteroideos',
        'Inhibidores de P2Y12, como el clopidogrel',
        'Anticoagulante más antiagregante, la combinación de mayor riesgo',
        'Edad avanzada'
      ],
      clinica: 'Hematoquecia. Preguntar por el dolor abdominal, los cambios del hábito intestinal, la pérdida de peso, las cirugías digestivas y los antitrombóticos. El tacto rectal es obligado: busca un origen anorrectal y melena.',
      criterios_dx: 'Lesión sangrante o causa probable en la colonoscopia, con intubación del íleon terminal si el colon no la explica. Hacen falta preparación y colonoscopia completa: la rectosigmoidoscopia flexible no se recomienda de rutina, salvo que se sepa que el origen es distal.',
      laboratorio: 'Biometría, nitrógeno ureico, creatinina y coagulación si toma anticoagulantes, y calcular el puntaje de Oakland. Con 8 o menos, alta temprana y estudio ambulatorio (sensibilidad de 98 % para un alta segura). Una relación nitrógeno ureico/creatinina mayor de 30 obliga a pensar en un origen alto.',
      dx_diferencial: 'Hemorragia alta intensa, sobre todo con inestabilidad, úlcera previa o hepatopatía.',
      tx_medico: 'Cristaloides hasta normalizar la presión y la frecuencia antes de cualquier procedimiento. Transfundir por debajo de 7 g/dL si está estable; 8 con enfermedad cardiovascular; antes si hay choque o sangrado activo importante. Preparación: polietilenglicol en dosis divididas; para la colonoscopia urgente, 4 a 6 L en 3 a 4 horas.',
      tx_farmacologico: 'El ácido tranexámico no se administra (fuerte): en más de 12 000 pacientes con hemorragia digestiva no redujo la muerte y aumentó la trombosis venosa y las convulsiones. Plaquetas por encima de 30 × 10⁹/L en la hemorragia grave, y de 50 × 10⁹/L si se necesita un procedimiento endoscópico.',
      tx_intervencionista: 'Colonoscopia para la mayoría de los ingresados (fuerte), en el siguiente turno disponible sin urgencia: antes de 24 horas no mejora el resangrado ni la mortalidad (fuerte). Puede omitirse si el sangrado cedió y hubo una colonoscopia de buena calidad en los últimos 12 meses con divertículos y sin neoplasia. Si se ve sangrado activo o un estigma, se trata sea cual sea la causa.',
      pronostico: 'La mayoría cede sola. Resangró 13,6 % en la auditoría del Reino Unido, con una mediana de 3 días. Una hemorragia baja que aparece al empezar un anticoagulante puede descubrir un cáncer colorrectal.',
      algoritmo: [
        'Hematoquecia: estabilidad, tacto rectal y fármacos',
        'Oakland de 8 o menos: alta y estudio ambulatorio',
        '¿Inestable? Descartar un origen alto',
        'Sangrado cedido: preparación y colonoscopia sin urgencia',
        'Sangrado grave activo: angiotomografía'
      ]
    },
    {
      nombre: 'Hematoquecia grave con sangrado activo',
      color: '#8c2e3a',
      definicion: 'Hematoquecia que continúa y causa repercusión hemodinámica a pesar de la reanimación inicial. Aquí la angiotomografía va antes que la colonoscopia.',
      factores_riesgo: [
        'Angiotomografía positiva: hecha en las primeras 4 horas de la hematoquecia',
        'Angiotomografía positiva: más de 3 concentrados eritrocitarios',
        'Angiotomografía positiva: taquicardia o hipotensión',
        'Angiotomografía positiva: antiagregante o anticoagulante oral directo',
        'Angiotomografía positiva: resección intestinal o procedimiento endoscópico reciente'
      ],
      clinica: 'Hematoquecia abundante que no cede, con taquicardia, hipotensión o necesidad de transfusión. Un índice de choque de 1 o más apoya que hay sangrado activo.',
      criterios_dx: 'Extravasación de contraste en la angiotomografía, con sensibilidad de 90 % y especificidad de 92 %. Antes, valorar un origen alto: si la sospecha es alta, endoscopia alta urgente. Si la extravasación está en el tracto superior, también.',
      laboratorio: 'Hemoglobina seriada, INR y cruce de sangre, y no esperar a los 7 g/dL si hay choque: el umbral restrictivo se probó en pacientes estables.',
      imagen: 'Angiotomografía multifásica, sin preparación intestinal y en minutos. Si es negativa, casi 80 % no vuelve a sangrar y la arteriografía inmediata no aporta: pasar a la colonoscopia sin urgencia. La gammagrafía queda para cuando no hay angiotomografía o está contraindicada.',
      tx_medico: 'Reanimación con líquidos y sangre. Avisar a radiología intervencionista al pedir la angiotomografía, para que la arteriografía no se retrase.',
      tx_intervencionista: 'Con extravasación: arteriografía cuanto antes y embolización superselectiva (fuerte). En los primeros 90 minutos tuvo 9 veces más probabilidad de ver el sangrado. Con cianoacrilato, éxito técnico de 98 % y complicaciones mayores en 4,6 %; la más frecuente, el infarto o la úlcera intestinal. En un centro con experiencia, colonoscopia urgente tras la preparación rápida como alternativa. Sin radiología intervencionista: colonoscopia pronta tras reanimar. Cirugía solo si fallan las dos, y con el sitio localizado: la hemicolectomía a ciegas resangra más.',
      criterios_uci: 'Hemorragia que amenaza la vida en un paciente anticoagulado: revertir según el fármaco (ficha del anticoagulante).',
      pronostico: 'Tras la embolización con cianoacrilato, 15,7 % resangró y 12,7 % murió a los 30 días en un metaanálisis. Solo 0,2 % necesitó cirugía en la auditoría del Reino Unido.',
      algoritmo: [
        'Hematoquecia con inestabilidad: reanimar',
        '¿Datos de origen alto? Endoscopia alta urgente',
        'Sigue activo: angiotomografía',
        'Extravasación: arteriografía y embolización pronto',
        'Sin extravasación: colonoscopia sin urgencia'
      ]
    },
    {
      nombre: 'Hemorragia diverticular',
      color: '#3f6b52',
      definicion: 'Hemorragia arterial del cuello o del fondo de un divertículo del colon. Es la causa más frecuente de hemorragia digestiva baja.',
      fisiopatologia: 'La mucosa se erosiona dentro del divertículo y la arteria se rompe hacia la luz. Los antiinflamatorios y la aspirina favorecen esa ulceración.',
      epidemiologia: 'En personas con divertículos asintomáticos, el riesgo acumulado de sangrar fue de 0,21 % al año, 2,2 % a los 5 años y 9,5 % a los 10. Es mayor después de los 70 años y con divertículos en los dos lados del colon.',
      factores_riesgo: [
        'Antiinflamatorios no esteroideos y aspirina',
        'Inhibidores de P2Y12',
        'Más de 70 años',
        'Divertículos en el colon derecho y el izquierdo'
      ],
      clinica: 'Hematoquecia indolora, a menudo abundante, que suele ceder sola y puede ser intermitente.',
      criterios_dx: 'Definitiva: sangrado activo, vaso visible o coágulo adherido en un divertículo. Probable: divertículos sin otra causa en una colonoscopia adecuada.',
      tx_farmacologico: 'Suspender los antiinflamatorios no esteroideos (fuerte) y la aspirina de prevención primaria (condicional). Seguir con la aspirina si hay enfermedad cardiovascular (condicional): aumenta el resangrado (cociente de riesgo de 2,76) pero reduce los eventos cardiovasculares graves (0,59) y la muerte (0,33). Inhibidor de P2Y12: decidirlo en equipo con cardiología.',
      tx_intervencionista: 'Con un estigma visible, ligadura con bandas, clip o coagulación (fuerte). Las tres logran la hemostasia inicial en 99 a 100 %, pero el resangrado temprano fue menor con la ligadura (8 %) que con el clip (19 %). El clip va directo sobre el vaso; la coagulación, en el cuello del divertículo.',
      criterios_tips: 'Si resangra estando estable y con una colonoscopia reciente, puede observarse. Si no, repetir la colonoscopia, y embolización si persiste.',
      pronostico: 'Tras el primer episodio, la hemorragia recurre en 4,7 % al año, 8,3 % a los 2 años y 15,7 % a los 5.',
      algoritmo: [
        'Hematoquecia indolora y abundante',
        'Cede: colonoscopia sin urgencia',
        'Estigma visible: ligadura, clip o coagulación',
        'Suspender antiinflamatorios y aspirina primaria',
        'Mantener la aspirina de prevención secundaria'
      ]
    },
    {
      nombre: 'Angiectasias del colon',
      color: '#5a4a7a',
      definicion: 'Dilataciones vasculares de la mucosa del colon que sangran de forma oculta o visible.',
      epidemiologia: 'Sangran más con la edad avanzada y con los anticoagulantes.',
      clinica: 'Lo típico es la anemia ferropénica por sangrado oculto; también puede dar una hematoquecia aguda.',
      criterios_dx: 'Se ven en la colonoscopia. Se tratan solo si hay datos de sangrado agudo o crónico: un hallazgo incidental no se toca.',
      tx_intervencionista: 'Coagulación con argón plasma, de primera elección, a 20 a 40 W y 0,8 a 1 L/min. En las grandes del colon derecho, inyección submucosa antes para reducir el riesgo de perforación. Clips en el sangrado refractario.',
      pronostico: 'Recurren en alrededor de 34 % en un metaanálisis de estudios sin control, que incluyó angiodisplasias del colon y del intestino delgado.',
      algoritmo: [
        'Ferropenia o hematoquecia en un paciente mayor',
        'Colonoscopia: angiectasia',
        '¿Hay sangrado agudo o crónico? Si no, no tratar',
        'Argón plasma; inyección submucosa si es grande y derecha'
      ]
    },
    {
      nombre: 'Sangrado pospolipectomía',
      color: '#7a5a2e',
      definicion: 'Hemorragia del sitio de resección después de una polipectomía colonoscópica.',
      factores_riesgo: [
        'Sangrado activo en la colonoscopia: anticoagulantes',
        'Sangrado activo en la colonoscopia: pólipo del lado izquierdo',
        'Sangrado activo en la colonoscopia: pólipo pediculado',
        'Sangrado activo en la colonoscopia: uso previo de electrocauterio'
      ],
      clinica: 'Hematoquecia tras una polipectomía reciente.',
      criterios_dx: 'Sangrado activo o un estigma en el sitio de la resección. Es una de las pocas situaciones en las que tiene sentido una colonoscopia urgente, por la probabilidad alta de encontrar el sitio y tratarlo.',
      tx_intervencionista: 'Colonoscopia si el sangrado continúa o hay repercusión hemodinámica. Clips, muy eficaces; método térmico directo, argón plasma, clip sobre el endoscopio y polvo hemostático como alternativas.',
      pronostico: 'En una serie multicéntrica, 43 % no necesitó hemostasia endoscópica, y en ellos fue muy raro resangrar o necesitar transfusión.',
      algoritmo: [
        'Hematoquecia tras una polipectomía',
        '¿Cedió y está estable? Observar',
        'Sigue o hay inestabilidad: colonoscopia',
        'Clip en el sitio de la resección'
      ]
    },
    {
      nombre: 'Hemorragia digestiva con un anticoagulante',
      color: '#3a5a7a',
      definicion: 'Hemorragia alta o baja en un paciente con warfarina o con un anticoagulante oral directo. La decisión depende de la gravedad: casi todos se manejan con suspender el fármaco, reanimar y tratar la lesión, sin revertir.',
      epidemiologia: 'Los antagonistas de la vitamina K triplican el riesgo de hemorragia digestiva frente a placebo. El dabigatrán y el rivaroxabán tienen más riesgo de hemorragia digestiva que la warfarina y que los otros directos.',
      criterios_dx: 'Amenaza la vida si hay choque o hipotensión grave con vasopresores o cirugía, una caída de la hemoglobina de más de 5 g/dL, o 5 o más concentrados eritrocitarios.',
      laboratorio: 'INR con warfarina: con 2,5 o menos, la hemostasia endoscópica es segura y eficaz, y el valor no predice el resangrado. Con un directo, un tiempo de protrombina o de tromboplastina normal no excluye una concentración importante; el anti-factor Xa ayuda si está disponible. Importa la hora de la última toma.',
      tx_medico: 'Hemorragia menor de bajo riesgo (Oakland de 8 o menos): puede seguir el anticoagulante si hace falta. Hemorragia que lleva al hospital: suspenderlo al ingreso. No retrasar la endoscopia por estar anticoagulado.',
      tx_farmacologico: 'Warfarina: ni plasma ni vitamina K de rutina (condicional); la vitamina K tarda 24 a 48 horas y dificulta volver a anticoagular. Si amenaza la vida o el INR está muy por encima del rango: concentrado de complejo protrombínico de cuatro factores antes que plasma, porque corrige más rápido y con menos volumen. Directos: esperar a que el efecto pase. Solo si amenaza la vida, no responde a la reanimación y la última toma fue en las últimas 24 horas: idarucizumab para el dabigatrán. Para el apixabán y el rivaroxabán puede considerarse el complejo protrombínico, con poca evidencia. La guía de 2022 sugería el andexanet alfa, pero dejó de venderse en Estados Unidos en diciembre de 2025: la FDA consideró que sus riesgos superan el beneficio.',
      criterios_trasplante: 'Reanudarlo cuando el sangrado cesa (fuerte en la hemorragia baja): reduce la tromboembolia y la muerte. El momento óptimo no se conoce; se suele recomendar dentro de los 7 días. En la hemorragia diverticular, no reanudarlo se asoció con más ictus isquémico (cociente de riesgo de 1,93), y reanudarlo no aumentó la recurrencia. Tras una úlcera, con un IBP.',
      algoritmo: [
        'Hemorragia con un anticoagulante: ¿qué gravedad?',
        'Menor: puede continuar. Con ingreso: suspender',
        'No amenaza la vida: sin reversión',
        'Amenaza la vida: complejo protrombínico o antídoto',
        'Reanudar en 7 días cuando cese'
      ]
    },
    {
      nombre: 'Hemorragia digestiva con un antiagregante',
      color: '#5a6b2e',
      definicion: 'Hemorragia alta o baja en un paciente con aspirina, un inhibidor de P2Y12 o los dos. La pregunta que decide es para qué lo toma: prevención primaria, prevención secundaria o una endoprótesis coronaria reciente.',
      fisiopatologia: 'La aspirina, el clopidogrel y el prasugrel bloquean la plaqueta los 7 a 10 días de su vida; el ticagrelor, 3 a 5 días. Suspenderlos no cambia el sangrado del primer día, y sí quita la protección cardiovascular si se alarga.',
      criterios_dx: 'Definir la indicación: aspirina de prevención primaria (sin enfermedad cardiovascular establecida), secundaria, o doble antiagregación con la fecha de la endoprótesis.',
      laboratorio: 'La cuenta de plaquetas. Con plaquetas normales no se transfunden por tomar un antiagregante; en la hemorragia grave con trombocitopenia, mantenerlas por encima de 30 × 10⁹/L, o de 50 × 10⁹/L para un procedimiento endoscópico.',
      tx_medico: 'No transfundir plaquetas para revertir el efecto (condicional): en una cohorte de hemorragia digestiva sin trombocitopenia, se asoció con más mortalidad y no redujo el sangrado.',
      tx_farmacologico: 'Aspirina de prevención secundaria: no suspenderla (condicional), salvo una hemorragia grave que continúa. Si se interrumpió, reanudarla el día en que la endoscopia confirma la hemostasia: en un ensayo con úlcera de alto riesgo, la mortalidad a 8 semanas fue de 1,3 % con aspirina y de 10,3 % con placebo. Aspirina de prevención primaria: suspenderla, quizá para siempre. Doble antiagregación: seguir con la aspirina y suspender el inhibidor de P2Y12; si la endoprótesis tiene menos de un año, reanudarlo en 5 días como máximo y decidirlo con cardiología. Tras una úlcera sangrante, añadir un IBP.',
      criterios_tips: 'Endoprótesis coronaria de menos de un año: no suspender nada sin cardiología, por el riesgo de trombosis de la endoprótesis.',
      pronostico: 'En la hemorragia baja, los antiagregantes aumentaron el resangrado frente a los anticoagulantes, sin aumentar la mortalidad.',
      algoritmo: [
        '¿Para qué toma el antiagregante?',
        'Prevención primaria: suspender la aspirina',
        'Prevención secundaria: mantenerla o reanudarla el mismo día',
        'Doble: seguir aspirina y pausar el P2Y12, 5 días como máximo',
        'Sin transfusión de plaquetas'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Se van a casa desde urgencias los de riesgo muy bajo: Glasgow-Blatchford de 0 a 1 en la hemorragia alta y Oakland de 8 o menos en la baja, sin otro motivo de ingreso. Los demás se vigilan hasta controlar el sangrado, y la úlcera con un estigma de alto riesgo tratado, al menos 72 horas.',
    parametros: [
      'Signos vitales, hematemesis, melena o hematoquecia nuevas',
      'Hemoglobina seriada: baja al reponer líquidos aunque no siga sangrando',
      'Umbral de transfusión: 7 g/dL, u 8 con enfermedad cardiovascular',
      'Fase del IBP: 3 días a dosis alta, luego dos veces al día hasta las 2 semanas',
      'Fecha y plan para reanudar el antiagregante o el anticoagulante'
    ],
    criterios_uci_general: 'Hipotensión que no se estabiliza con la reanimación inicial, hemorragia variceal, hematemesis grave que obliga a proteger la vía aérea, o hemorragia que amenaza la vida en un paciente anticoagulado.',
    criterios_tips_general: 'Con hepatopatía avanzada, tratar como variceal desde la llegada: vasoactivo y antibiótico antes de la endoscopia. Con una prótesis aórtica, buscar una fístula aortoentérica. Con enfermedad cardiovascular, umbral de transfusión de 8 g/dL y no suspender la aspirina de prevención secundaria.',
    criterios_trasplante_general: 'Úlcera que resangra: repetir la endoscopia; si falla, embolización. Hemorragia baja que resangra: colonoscopia o embolización según la estabilidad, y cirugía solo con el sitio localizado.',
    prevencion: 'Tras una úlcera: buscar y erradicar H. pylori, comprobar la curación, retirar los antiinflamatorios y dar un IBP si necesita un antitrombótico. Tras una hemorragia diverticular: sin antiinflamatorios y sin aspirina de prevención primaria. Tras una variceal: betabloqueador no selectivo y ligadura repetida. En todos, dejar escrito cuándo se reanuda el antitrombótico. Antes de empezar un anticoagulante, o poco después, poner al día el cribado de cáncer colorrectal.'
  }
};

// Citas por campo. En los comentarios, lo que se comprobó además de lo dicho en la cabecera:
//   - "La mayoría muere por sus comorbilidades": 7, "the vast majority of patients presenting with peptic ulcer bleeding die of
//     other causes".
//   - Somatostatina, octreótido y antagonistas H2 en la úlcera: 4, declaraciones C1 y C2.
//   - 72 horas de hospitalización y dieta en 24: 4, declaraciones D2 y D1. Sin segunda endoscopia de rutina: 4, B12.
//   - Plaquetas y antiagregante: 3, declaración 8 (razón de momios de muerte de 5,57).
//   - "No retrasar la endoscopia por estar anticoagulado": 4, declaración A6.
export const compCites = {
  'Hemorragia digestiva alta: de la llegada a la endoscopia': {
    definicion: [1, 7], epidemiologia: [1, 7], clinica: [1, 7], criterios_dx: [1, 2], laboratorio: [1, 7], dx_diferencial: [7], tx_medico: [1, 7], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], pronostico: [7]
  },
  'Úlcera péptica sangrante': {
    definicion: [1, 7], fisiopatologia: [1, 7], clinica: [7], criterios_dx: [1], laboratorio: [4, 6], tx_farmacologico: [1, 4, 6], tx_intervencionista: [1, 4], tx_medico: [4], criterios_tips: [3, 4], pronostico: [1, 7]
  },
  'Úlcera que vuelve a sangrar o no se controla': {
    definicion: [1], epidemiologia: [1], criterios_dx: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_uci: [1], pronostico: [1]
  },
  'Hemorragia variceal: las primeras horas': {
    definicion: [5], fisiopatologia: [5], clinica: [7], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_uci: [5], pronostico: [5]
  },
  'Otras causas de hemorragia alta': {
    definicion: [7], epidemiologia: [7], clinica: [7], criterios_dx: [7], tx_intervencionista: [1, 7], criterios_uci: [7]
  },
  'Hemorragia digestiva baja: evaluación inicial': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Hematoquecia grave con sangrado activo': {
    definicion: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_intervencionista: [2], criterios_uci: [2], pronostico: [2]
  },
  'Hemorragia diverticular': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [2], pronostico: [2]
  },
  'Angiectasias del colon': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Sangrado pospolipectomía': {
    definicion: [2], clinica: [2], criterios_dx: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Hemorragia digestiva con un anticoagulante': {
    definicion: [2, 3], epidemiologia: [2], criterios_dx: [3], laboratorio: [2], tx_medico: [2, 4], tx_farmacologico: [2, 3, 8], criterios_trasplante: [2, 4]
  },
  'Hemorragia digestiva con un antiagregante': {
    definicion: [2, 3], fisiopatologia: [3], criterios_dx: [2, 3], laboratorio: [2, 3], tx_medico: [3], tx_farmacologico: [2, 3, 4], criterios_tips: [2], pronostico: [2]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Vómito en posos de café y melena', p: 'Hemorragia alta', desc: 'Reanimar, Glasgow-Blatchford y endoscopia en 24 horas.' },
  { s: 'Hematoquecia con hipotensión', p: 'Puede ser una hemorragia alta', desc: 'Endoscopia alta si hay úlcera previa, hepatopatía, aspirina o una relación nitrógeno ureico/creatinina mayor de 30.' },
  { s: 'Hematemesis con ascitis y arañas vasculares', p: 'Hemorragia variceal', desc: 'Vasoactivo y ceftriaxona antes de la endoscopia.' },
  { s: 'Heces negras con hemoglobina normal en quien toma hierro o bismuto', p: 'Falsa melena', desc: 'El hierro y el bismuto tiñen las heces sin sangrado.' },
  { s: 'Melena en un paciente con una prótesis aórtica', p: 'Fístula aortoentérica', desc: 'Puede ser el aviso de una hemorragia masiva: buscarla de inmediato.' },
  { s: 'Vaso visible sin sangrado en una úlcera', p: 'Estigma de alto riesgo', desc: 'Tratamiento endoscópico e IBP a dosis alta 3 días.' },
  { s: 'Úlcera de base limpia', p: 'Estigma de bajo riesgo', desc: 'Sin tratamiento endoscópico; IBP a dosis estándar y alta temprana.' },
  { s: 'Hematoquecia indolora y abundante en un paciente mayor', p: 'Hemorragia diverticular', desc: 'Suele ceder sola: colonoscopia sin urgencia.' },
  { s: 'Ferropenia sin sangrado visible en un anciano anticoagulado', p: 'Angiectasias del colon', desc: 'Colonoscopia; argón plasma si hay datos de sangrado.' },
  { s: 'Hematoquecia tras una polipectomía', p: 'Sangrado pospolipectomía', desc: 'Colonoscopia y clip si continúa.' },
  { s: 'Hemorragia baja al poco tiempo de empezar un anticoagulante', p: 'Posible cáncer colorrectal', desc: 'Colonoscopia: el anticoagulante puede descubrir la lesión.' }
];

export const escalaRefs = {
  'Glasgow-Blatchford: ¿puede irse a casa? (calculadora disponible)': [1],
  'Oakland: ¿puede irse a casa? (calculadora disponible)': [2],
  'Úlcera sangrante según su aspecto endoscópico (calculadora disponible)': [1],
  'Antitrombóticos: suspender, revertir y reanudar (calculadora disponible)': [2, 3],
  'Umbral de transfusión de concentrado eritrocitario': [1, 2, 4]
};

export const escalaCalc = {
  'Glasgow-Blatchford: ¿puede irse a casa? (calculadora disponible)': 'glasgowBlatchford',
  'Oakland: ¿puede irse a casa? (calculadora disponible)': 'oakland',
  'Úlcera sangrante según su aspecto endoscópico (calculadora disponible)': 'ulceraSangrante',
  'Antitrombóticos: suspender, revertir y reanudar (calculadora disponible)': 'antitromboticoHemorragia'
};

export const compGroups = [
  { title: 'Hemorragia digestiva alta', items: ['Hemorragia digestiva alta: de la llegada a la endoscopia', 'Úlcera péptica sangrante', 'Úlcera que vuelve a sangrar o no se controla', 'Hemorragia variceal: las primeras horas', 'Otras causas de hemorragia alta'] },
  { title: 'Hemorragia digestiva baja', items: ['Hemorragia digestiva baja: evaluación inicial', 'Hematoquecia grave con sangrado activo', 'Hemorragia diverticular', 'Angiectasias del colon', 'Sangrado pospolipectomía'] },
  { title: 'Con antitrombóticos', items: ['Hemorragia digestiva con un anticoagulante', 'Hemorragia digestiva con un antiagregante'] }
];

export const complicacionesIntro = 'Doce fichas en tres grupos. Hemorragia alta: las horas previas a la endoscopia, la úlcera, la úlcera que resangra, la variceal y las demás causas. Hemorragia baja: la evaluación inicial, la hematoquecia grave, el divertículo, las angiectasias y el sangrado pospolipectomía. Con antitrombóticos: qué suspender, qué revertir y cuándo reanudar.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo reanudar o cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero la estabilidad, después el origen. La hematemesis y la melena apuntan a un origen alto; la hematoquecia, a uno bajo, salvo que haya inestabilidad. El puntaje de Glasgow-Blatchford y el de Oakland dicen quién puede irse a casa. En los demás, endoscopia alta en 24 horas si es alta; y si es baja, angiotomografía cuando el sangrado grave sigue activo o colonoscopia sin urgencia cuando ya cedió.';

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
  root: { title: 'Hemorragia digestiva', color: '#9a3b2f', target: 'definicion' },
  branches: [
    { title: 'Alta', sub: 'Endoscopia en 24 horas', color: '#a8562a', target: 'complicaciones', leaves: [
      { title: 'Úlcera', sub: 'Endoscopia, IBP y H. pylori', color: '#a8562a', target: 'complicaciones' },
      { title: 'Variceal', sub: 'Vasoactivo y antibiótico ya', color: '#6b2e4a', target: 'complicaciones' }
    ] },
    { title: 'Baja', sub: 'Origen en el colon o el recto', color: '#2e5a6b', target: 'complicaciones', leaves: [
      { title: 'Sigue activa y grave', sub: 'Angiotomografía', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Ya cedió', sub: 'Colonoscopia sin urgencia', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿A casa?', sub: 'Puntajes de riesgo', color: '#8a6d3b', target: 'clasificacion', leaves: [
      { title: 'Glasgow-Blatchford', sub: 'Alta: 0 a 1', color: '#8a6d3b', target: 'clasificacion' },
      { title: 'Oakland', sub: 'Baja: 8 o menos', color: '#8a6d3b', target: 'clasificacion' }
    ] },
    { title: 'Antitrombóticos', sub: 'Suspender no es revertir', color: '#3a5a7a', target: 'complicaciones', leaves: [
      { title: 'Anticoagulante', sub: 'Revertir si amenaza la vida', color: '#3a5a7a', target: 'complicaciones' },
      { title: 'Aspirina secundaria', sub: 'No suspenderla', color: '#5a6b2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 7], laboratorio: [1, 2, 4, 5], no_invasivos: [1, 2], imagen: [1, 2, 5] };
export const clasificacionCite = [1, 2, 3, 5, 7];
export const seguimientoCite = [1, 2, 3, 4, 5];
export const figurasDefinicion = [];
export const figurasClasificacion = ['ulcera-estigmas'];

// La figura repite la conducta de la figura 3 de la guía ACG 2021, con dibujo propio. La letra de Forrest viene de [7].
const cajaUlcera = (y, dibujo, nombre, forrest, endo, ibp, color) => `
  <rect x="6" y="${y}" width="470" height="66" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="66" rx="2" fill="${color}"/>
  <path d="M24 ${y + 26} H34 Q40 ${y + 50} 62 ${y + 50} Q84 ${y + 50} 90 ${y + 26} H100" fill="none" stroke="var(--ink-dim)" stroke-width="2.5" stroke-linejoin="round"/>
  <g transform="translate(-16 0)">${dibujo}</g>
  <text x="112" y="${y + 29}" font-size="15.5" font-weight="700" fill="var(--ink)">${nombre}</text>
  <text x="112" y="${y + 49}" font-size="13.5" fill="var(--ink-dim)">${forrest}</text>
  <text x="250" y="${y + 38}" font-size="14.5" fill="var(--ink)">${endo}</text>
  <text x="368" y="${y + 38}" font-size="14" fill="var(--ink)">${ibp}</text>`;

const SANGRE = '#8c3a34';

export const figuras = {
  'ulcera-estigmas': {
    titulo: 'La úlcera sangrante: su aspecto decide el tratamiento',
    fuente: 'Adaptado de Laine L, et al. Guía ACG 2021, figura 3. Clasificación de Forrest según Antunes C, et al. StatPearls 2024.',
    html: `<svg viewBox="0 0 482 402" role="img" aria-labelledby="hd-ulc-title hd-ulc-desc" style="display:block;width:100%;max-width:640px;margin:0 auto;height:auto;font-family:inherit;">
  <title id="hd-ulc-title">Conducta según el aspecto endoscópico de la úlcera sangrante</title>
  <desc id="hd-ulc-desc">Sangrado activo en chorro o en capa, Forrest Ia y Ib, y vaso visible, Forrest IIa: tratamiento endoscópico e inhibidor de la bomba de protones a dosis alta. Coágulo adherido, Forrest IIb: la guía no se pronuncia sobre el tratamiento endoscópico; dosis alta. Mancha plana, Forrest IIc, y base limpia, Forrest III: sin tratamiento endoscópico y dosis estándar.</desc>
  <text x="112" y="20" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Aspecto</text>
  <text x="250" y="20" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Por endoscopia</text>
  <text x="368" y="20" font-size="13.5" font-weight="700" fill="var(--ink-dim)">IBP</text>
  ${cajaUlcera(30, `<path d="M78 78 Q74 58 84 42" fill="none" stroke="${SANGRE}" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="40" r="3" fill="${SANGRE}"/><circle cx="97" cy="46" r="2.5" fill="${SANGRE}"/>`, 'Sangrado activo', 'Forrest Ia y Ib', 'Tratar', 'Dosis alta 3 días', '#8c3a34')}
  ${cajaUlcera(104, `<circle cx="78" cy="149" r="6" fill="${SANGRE}"/>`, 'Vaso visible', 'Forrest IIa', 'Tratar', 'Dosis alta 3 días', '#8c3a34')}
  ${cajaUlcera(178, `<path d="M60 224 Q64 206 80 208 Q98 208 97 224 Q80 232 60 224Z" fill="${SANGRE}"/>`, 'Coágulo adherido', 'Forrest IIb', 'Tratar o no tratar', 'Dosis alta 3 días', '#8a5a1a')}
  ${cajaUlcera(252, `<path d="M70 302 H86" stroke="${SANGRE}" stroke-width="4" stroke-linecap="round"/>`, 'Mancha plana', 'Forrest IIc', 'No tratar', 'Dosis estándar', '#3f6b52')}
  ${cajaUlcera(326, '', 'Base limpia', 'Forrest III', 'No tratar', 'Dosis estándar', '#3f6b52')}
</svg>`
  }
};
