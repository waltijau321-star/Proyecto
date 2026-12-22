// topics/lepra/content.js - Lepra (módulo 136, Infectología, "Infecciones tropicales, zoonosis y parasitosis");
// cubre el ítem del temario "Lepra".
//
// Fuentes, leídas antes de escribir. Solo [1] es una guía con grados (GRADE, "fuerte/condicional"); [4] es una
// revisión sistemática de la que se leyó el resumen, y [2] y [3] son revisiones narrativas que no gradúan.
//   [1] OMS 2018, guía de diagnóstico, tratamiento y prevención de la lepra (Oficina Regional para Asia Sudoriental,
//       CC BY-NC-SA 3.0 IGO), en el repo, leídos el resumen, el fondo, las tres preguntas clínicas y sus evidencias.
//       La propia guía se declara válida "until at least 2022"; no hay en el repo una edición posterior. Pasajes:
//         - Signos cardinales: "(i) definite loss of sensation in a pale (hypopigmented) or reddish skin patch; (ii)
//           thickened or enlarged peripheral nerve with loss of sensation and/or weakness of the muscles supplied by
//           that nerve; or (iii) presence of acid-fast bacilli in a slit-skin smear."
//         - PB: "1 to 5 skin lesions, without demonstrated presence of bacilli in a skin smear"; MB: "more than five
//           skin lesions; or with nerve involvement (pure neuritis, or any number of skin lesions and neuritis); or
//           with the demonstrated presence of bacilli in a slit-skin smear, irrespective of the number of skin lesions."
//         - "The GDG recommends the same 3-drug regimen with rifampicin, dapsone and clofazimine for all leprosy
//           patients, with a duration of treatment of 6 months for PB leprosy and of 12 months for MB leprosy
//           (conditional recommendation, very low-quality evidence)." Tabla 3, con las dosis de adulto, de 10 a 14
//           años y de menores de 10 años o de 40 kg.
//         - Resistencia: tabla 4 (condicional, opinión de expertos); "should be investigated for signs and symptoms
//           of TB"; "electrocardiographic monitoring, due to the risk of QT interval prolongation".
//         - Contactos: "SDR as preventive treatment for contacts of leprosy patients (adults and children 2 years of
//           age and above), after excluding leprosy and TB disease" (condicional, moderada); tabla 5 con las dosis.
//   [2] Chen 2022, revisión de epidemiología, diagnóstico y manejo (J Trop Med, CC BY), leída entera en PMC9273393.
//       Sostiene el espectro de Ridley-Jopling, la descripción de las reacciones y del fenómeno de Lucio y el
//       rendimiento de las pruebas (su tabla 2). Sus dosis pediátricas de clofazimina (6 mg/kg al mes y 1 mg/kg al
//       día) y su rifampicina profiláctica de 25 mg/kg NO coinciden con las tablas 3 y 5 de [1]: no se usan.
//   [3] Froes Junior 2025, revisión de mecanismos, diagnóstico y tratamiento (Rev Inst Med Trop Sao Paulo, CC BY),
//       leída entera en PMC12591272. Sostiene el manejo de las reacciones, que toma del protocolo brasileño:
//         - "Prednisone is typically initiated at 1 mg/kg/day, with gradual tapering of approximately 10 mg every 15
//           days. Once the dose reaches 20 mg/day, it should be reduced by 5 mg every 15 days. Upon reaching 5 mg/day,
//           this dose is maintained for 15 days, followed by 5 mg on alternate days for another 15 days. Corticosteroid
//           therapy should be maintained for a minimum average duration of six months".
//         - Antes del corticoide, "albendazole 400 mg/day for three consecutive days or a single dose of ivermectin
//           at 200 mcg/kg".
//         - Reacción tipo 2: "Thalidomide is the primary treatment ... The initial dose ranges from 100 to 400 mg/day";
//           pentoxifilina y corticoides como alternativas. No da la dosis del corticoide en la tipo 2, y el tema no la da.
//       Dos frases suyas contradicen a [1] y no se usan: atribuye a la OMS "a uniform six-month regimen for all cases"
//       (la OMS recomienda 6 meses para la PB y 12 para la MB), y define la PB con "involvement of only one nerve
//       trunk" (es la clasificación brasileña; para la OMS cualquier afectación de nervio es MB).
//   [4] Van Veen 2016, revisión Cochrane de los corticoides para el daño neural (Cochrane Database Syst Rev): PMC no
//       entrega el texto completo, así que se usa solo el resumen. Cinco ensayos, 576 personas; prednisolona frente a
//       placebo sin diferencia en la función nerviosa a los 12 meses en el daño leve o de 6 a 24 meses; "significant
//       benefit from a five-month steroid regimen over a three-month regimen".
//
// Fuera, y declarado: el grado de discapacidad de la OMS (0, 1, 2), que ninguna de las cuatro fuentes define; la
// dosis del corticoide en la reacción tipo 2; los esquemas del programa de Estados Unidos, más largos, que [2] menciona;
// y la rehabilitación y la cirugía de las secuelas.

export const meta = {
  id: 'lepra',
  titulo: 'Lepra',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#7a4a3a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>lepra</strong>, o enfermedad de Hansen, es una infección crónica por <strong>Mycobacterium leprae</strong> (y, con menos frecuencia, M. lepromatosis) que afecta sobre todo la piel y los nervios periféricos. El daño de los nervios causa la pérdida sensitiva y motora, las deformidades y la discapacidad, y con ellas el estigma. La enfermedad es un espectro que depende de la respuesta inmunitaria: en un extremo, la forma <strong>tuberculoide</strong>, con inmunidad celular fuerte, pocas lesiones y pocos bacilos; en el otro, la <strong>lepromatosa</strong>, sin inmunidad celular eficaz, con lesiones difusas y muchos bacilos. Para tratar, la OMS la reduce a dos grupos, <strong>paucibacilar</strong> y <strong>multibacilar</strong>, que reciben los mismos tres fármacos durante 6 o 12 meses. Las <strong>reacciones leprosas</strong>, episodios inflamatorios agudos antes, durante o después del tratamiento, son la causa principal del daño neural.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 13 y 15 (piel y nervios, estigma, dos grupos, tres fármacos, 6 o 12 meses), y 3 (espectro inmunitario, M. lepromatosis y reacciones).
export const definicionCite = [1, 3];
export const bibliografia = [
  'World Health Organization, Regional Office for South-East Asia. Guidelines for the diagnosis, treatment and prevention of leprosy. New Delhi: WHO SEARO; 2018. ISBN 978-92-9022-638-3',
  'Chen KH, Lin CY, Su SB, Chen KT. Leprosy: a review of epidemiology, clinical diagnosis, and management. J Trop Med. 2022;2022:8652062. doi:10.1155/2022/8652062',
  'Froes Junior LAR, Sotto MN, Trindade MAB. Leprosy in the 21st century: a comprehensive review of immunological mechanisms, diagnosis, and treatment. Rev Inst Med Trop Sao Paulo. 2025;67:e74. doi:10.1590/S1678-9946202567074',
  'Van Veen NH, Nicholls PG, Smith WC, Richardus JH. Corticosteroids for treating nerve damage in leprosy. Cochrane Database Syst Rev. 2016;(5):CD005491. doi:10.1002/14651858.CD005491.pub3'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en lepra',
      tituloB: 'Lo que hace pensar en una reacción leprosa',
      compensada: 'Una mancha hipopigmentada o rojiza con pérdida definida de sensibilidad; un nervio periférico engrosado con pérdida sensitiva o debilidad de los músculos que inerva. En la forma tuberculoide, pocas lesiones bien delimitadas con hipoestesia, alopecia y falta de sudor; en la lepromatosa, máculas, pápulas, nódulos y placas múltiples con infiltración difusa de las zonas frías: cara, orejas y extremidades. Preguntar por el origen o los viajes a una zona endémica y por casos en la familia.',
      descompensada: 'Lesiones que ya tenía y que se inflaman, con eritema y edema, junto con dolor intenso de un nervio y pérdida rápida de su función, en una forma limítrofe: reacción tipo 1. Nódulos subcutáneos dolorosos que aparecen en brotes, con fiebre y malestar, en un lepromatoso, a menudo en el primer año de tratamiento: eritema nodoso leproso. Máculas rojas que se vuelven ampollas, infartos hemorrágicos y úlceras necróticas en una lepromatosa difusa sin tratar: fenómeno de Lucio.'
    },
    laboratorio: [
      { prueba: 'Baciloscopia (frotis por raspado dérmico)', utilidad: 'De los lóbulos de las orejas, los codos y las lesiones, con tinción de Ziehl-Neelsen modificada; el índice bacteriológico va de 0 a 6+. Solo es positiva en la multibacilar, y cualquier positivo clasifica el caso como multibacilar. Sensibilidad de 50 % y especificidad de 100 %: negativa no descarta la lepra ni define la paucibacilar.' },
      { prueba: 'Biopsia de piel', utilidad: 'Del borde activo de la lesión más reciente, con toda la dermis y algo de grasa, y tinción de Fite-Faraco. Ubica el caso en el espectro de Ridley-Jopling y reconoce las reacciones. Sensibilidad de 49 a 70 % y especificidad de 70 a 72 %.' },
      { prueba: 'Biopsia de nervio', utilidad: 'La prueba confirmatoria de la lepra neural pura, cuando se sospecha la enfermedad y no hay lesiones de piel.' },
      { prueba: 'Anticuerpos anti-PGL-1 (ELISA, flujo lateral)', utilidad: 'Títulos altos en la multibacilar y poca utilidad en la paucibacilar; para la OMS no aportan una ventaja clara sobre el diagnóstico clínico. Pueden quedar positivos indefinidamente tras la curación, así que no sirven para el seguimiento.' },
      { prueba: 'PCR de M. leprae', utilidad: 'Sensibilidad de 87 a 100 % con índice bacteriológico positivo o forma lepromatosa, y de 30 a 83 % con índice negativo o forma tuberculoide. Falta estandarizarla y no hay pruebas comerciales.' },
      { prueba: 'Pruebas en contactos asintomáticos', utilidad: 'Ninguna recomendada para la infección latente (condicional, evidencia baja): de los contactos con prueba positiva, solo 4 % desarrolló la enfermedad.' },
      { prueba: 'Prueba de lepromina (Mitsuda)', utilidad: 'No diagnostica la lepra. Se lee a los 21 días y es positiva con un nódulo de más de 5 mm: positiva en TT y BT, negativa en BL y LL. Sirve para confirmar la clasificación y el pronóstico.' }
    ],
    no_invasivos: [
      { metodo: 'Evaluación neurológica simplificada con monofilamentos de Semmes-Weinstein', interpretacion: 'Sensibilidad, fuerza muscular y signos de neuritis. Barata y factible en el primer nivel; detecta la neuropatía temprana y los cambios de una reacción.', cutoff: 'En el diagnóstico y en cada control, también al terminar el tratamiento' },
      { metodo: 'Electroneuromiografía y conducción nerviosa', interpretacion: 'Desmielinización segmentaria o degeneración axonal, incluso subclínicas: mononeuropatía o mononeuritis múltiple en la tuberculoide, polineuropatía difusa en la multibacilar. La conducción tiene una sensibilidad de 88 % para el diagnóstico.', cutoff: 'Sobre todo en la forma neural pura, en centros de referencia' }
    ],
    imagen: [
      { modalidad: 'Ecografía de nervios periféricos', hallazgos: 'Engrosamiento del nervio, edema intraneural y cambios en la arquitectura de los fascículos. Supera a la serología para el daño neural temprano, sobre todo en la forma neural pura, y en la reacción confirma la neuritis y sigue su evolución.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Clasificación operativa de la OMS (2017), la que decide el tratamiento: paucibacilar, 1 a 5 lesiones de piel sin bacilos en la baciloscopia; multibacilar, más de 5 lesiones, o afectación de nervios (neuritis pura, o cualquier número de lesiones con neuritis), o baciloscopia positiva sea cual sea el número de lesiones. Espectro de Ridley-Jopling: tuberculoide (TT), tuberculoide limítrofe (BT), limítrofe (BB), lepromatosa limítrofe (BL) y lepromatosa (LL), más la indeterminada, la fase temprana. Reacciones: tipo 1 o de reversión, tipo 2 o eritema nodoso leproso, y el fenómeno de Lucio. Brasil define la paucibacilar con afectación de un solo tronco nervioso; el tema sigue a la OMS, para la que cualquier nervio afectado hace el caso multibacilar.',
    escalas: [
      { nombre: 'Lepra: clasificación y poliquimioterapia (calculadora disponible)', componentes: 'Los tres signos cardinales, número de lesiones de piel, afectación de nervios, baciloscopia, edad, peso y resistencia conocida.', formula: 'Diagnóstico: al menos un signo cardinal. Paucibacilar: 1 a 5 lesiones, sin nervio afectado y baciloscopia negativa; todo lo demás, multibacilar. Adulto: rifampicina 600 mg una vez al mes, clofazimina 300 mg una vez al mes y 50 mg al día, dapsona 100 mg al día; 6 meses la PB y 12 la MB.', interpretacion: 'Resistencia a rifampicina: dos fármacos de segunda línea con clofazimina 6 meses y luego dos fármacos 18 meses. Antes de una quinolona, buscar tuberculosis.' },
      { nombre: 'Reacciones leprosas: corticoide y talidomida (calculadora disponible)', componentes: 'Tipo de reacción, peso, neuritis, afectación sistémica, exposición a Strongyloides, mujer en edad fértil y embarazo.', formula: 'Tipo 1: prednisona 1 mg/kg/día, bajando unos 10 mg cada 15 días hasta 20 mg y luego 5 mg cada 15 días, en promedio al menos 6 meses. Tipo 2: talidomida 100 a 400 mg/día; si no se puede, pentoxifilina o corticoide; con neuritis o afectación sistémica, corticoide con talidomida.', interpretacion: 'Antes del corticoide, profilaxis de Strongyloides: albendazol 400 mg al día 3 días o ivermectina 200 µg/kg en dosis única. La talidomida es teratogénica.' },
      { nombre: 'Rifampicina en dosis única para contactos (calculadora disponible)', componentes: 'Edad, peso, lepra y tuberculosis descartadas, consentimiento del caso índice y otras contraindicaciones.', formula: '15 años o más: 600 mg. De 10 a 14 años: 450 mg. De 6 a 9 años con 20 kg o más: 300 mg. Menos de 20 kg, desde los 2 años: 10 a 15 mg/kg.', interpretacion: 'Redujo el riesgo de lepra 57 % a los 2 años y 30 % a los 5 o 6 años. Solo donde el programa maneje bien a los contactos y el caso índice acepte revelar su diagnóstico (condicional, moderada).' },
      { nombre: 'Espectro de Ridley-Jopling', componentes: 'Lesiones, nervios, bacilos e inmunidad.', formula: 'TT: lesión única e infiltrada, baciloscopia negativa, inmunidad Th1 fuerte con granulomas compactos. BT: pocas o muchas lesiones hipopigmentadas de tamaño variable, negativa o 1+. BB, BL y LL: lesiones múltiples, maculopapulares y nodulares, engrosamiento tardío de los nervios y baciloscopia de 2+ o más; en la LL predominan las citocinas Th2 y los macrófagos espumosos (células de Virchow) llenos de bacilos. Indeterminada: mácula hipopigmentada mal delimitada con alteración sensitiva leve.', interpretacion: 'La TT es estable y rara vez contagiosa. La indeterminada puede curar sola o progresar a cualquier polo. Las limítrofes son las que hacen reacciones tipo 1; la LL y la BL, las tipo 2.' },
      { nombre: 'Reacción tipo 1 frente a tipo 2', componentes: 'Mecanismo, formas que afecta, cuándo aparece y clínica.', formula: 'Tipo 1 (reversión): hipersensibilidad celular tipo IV en BT, BB y BL; las lesiones previas se inflaman y hay neuritis; alrededor de 95 % en los 2 primeros años de poliquimioterapia. Tipo 2 (eritema nodoso leproso): inmunocomplejos, tipo III, en LL y a veces BL; nódulos subcutáneos dolorosos con fiebre y afectación de órganos; sobre todo en el primer año, en alrededor de 60 % de los lepromatosos.', interpretacion: 'Tipo 1: corticoide. Tipo 2: talidomida, pentoxifilina o corticoide. Las dos pueden aparecer antes, durante o después del tratamiento.' },
      { nombre: 'Rendimiento de las pruebas diagnósticas', componentes: 'Baciloscopia, biopsia, lepromina, PCR y serología.', formula: 'Baciloscopia: sensibilidad 50 %, especificidad 100 %. Biopsia de piel: 49 a 70 % y 70 a 72 %. PCR: 75,3 % y 94,5 % en el resumen de los estudios. ELISA anti-PGL-1: 63,8 % y 91,0 %. Lepromina a dosis baja: 20 a 25 % y 95 a 100 %.', interpretacion: 'Con los tres signos cardinales presentes, la exactitud clínica llega a 95 %. Frente a la baciloscopia y la biopsia, la clasificación PB/MB de la OMS tuvo una sensibilidad de 63 % y una especificidad de 85 %.' },
      { nombre: 'Lepra resistente: esquemas de segunda línea', componentes: 'Resistencia a rifampicina, con o sin resistencia a ofloxacino.', formula: 'Solo rifampicina: 6 meses diarios de dos entre ofloxacino 400 mg, minociclina 100 mg y claritromicina 500 mg, más clofazimina 50 mg; después, 18 meses de ofloxacino o minociclina con clofazimina. Rifampicina y ofloxacino: claritromicina, minociclina y clofazimina 6 meses, y claritromicina o minociclina con clofazimina 18 meses.', interpretacion: 'El ofloxacino puede cambiarse por levofloxacino 500 mg o moxifloxacino 400 mg. Recomendación condicional basada en opinión de expertos: no hay ensayos.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lepra paucibacilar',
      color: '#8a6a4a',
      definicion: 'Caso de lepra con 1 a 5 lesiones de piel y sin bacilos demostrados en la baciloscopia, según la definición operativa de la OMS de 2017. Corresponde sobre todo a las formas tuberculoide (TT) y tuberculoide limítrofe (BT) de Ridley-Jopling y a la indeterminada, la fase temprana en la que la respuesta inmunitaria aún no se define.',
      fisiopatologia: 'M. leprae tiene tropismo por los macrófagos de la piel y las células de Schwann. En el polo tuberculoide, una respuesta Th1 fuerte (IFN-γ, IL-2, TNF-α) activa los macrófagos y forma granulomas compactos que limitan la multiplicación del bacilo: pocas lesiones y pocos bacilos.',
      epidemiologia: 'Hasta 95 % de los expuestos a M. leprae no enferman, y la incubación va de 2 a 20 años o más. Más de 200 000 casos nuevos en 2016 y 182 815 en 2023; India, Brasil e Indonesia notificaron más de 10 000 cada uno en 2020.',
      factores_riesgo: [
        'Contacto en el hogar con un caso',
        'Vivir en una zona endémica o haber migrado de ella',
        'Armadillos, reservorio natural del bacilo',
        'No haber recibido BCG al nacer'
      ],
      clinica: 'Pocas lesiones bien delimitadas, hipopigmentadas o rojizas, con hipoestesia, alopecia y, a veces, anhidrosis. La indeterminada es una mácula hipopigmentada mal delimitada con alteración sensitiva leve, que puede curar sola o progresar a cualquiera de los polos.',
      criterios_dx: 'Al menos uno de los tres signos cardinales de la OMS: pérdida definida de sensibilidad en una mancha hipopigmentada o rojiza; nervio periférico engrosado con pérdida sensitiva o debilidad de sus músculos; o bacilos ácido-alcohol resistentes en la baciloscopia. Es paucibacilar con 1 a 5 lesiones, sin nervios afectados y con baciloscopia negativa. El diagnóstico es clínico, con o sin baciloscopia o biopsia (condicional, evidencia muy baja).',
      laboratorio: 'Baciloscopia negativa: si es positiva, el caso es multibacilar. La biopsia del borde activo con tinción de Fite-Faraco muestra granulomas de células epitelioides y gigantes de Langhans con escasos bacilos. El ELISA y el flujo lateral rinden poco en la paucibacilar y, para la OMS, no superan al diagnóstico clínico.',
      dx_diferencial: 'Amplio. La pérdida de sensibilidad al pinchazo o al tacto ligero en la lesión es lo que más ayuda a separar la lepra de otras dermatosis; como puede faltar, la biopsia ayuda cuando hay duda.',
      tx_farmacologico: 'Los mismos tres fármacos que en la multibacilar durante 6 meses (condicional, evidencia muy baja): rifampicina 600 mg una vez al mes, clofazimina 300 mg una vez al mes y 50 mg al día, y dapsona 100 mg al día, en blísteres de 28 días. El esquema antiguo era solo rifampicina y dapsona; con la clofazimina, de 10 a 14 pacientes más de cada 100 tienen buena respuesta a los 12 meses y 26 más a los 24, y se reduce el daño de clasificar como paucibacilar a un multibacilar. A quien teme mucho la coloración de la piel por la clofazimina puede ofrecérsele el esquema de dos fármacos. Vigilar la hepatotoxicidad de la rifampicina, la anemia hemolítica de la dapsona, sobre todo con déficit de G6PD, y la hiperpigmentación de la clofazimina.',
      criterios_tips: 'Niños de 10 a 14 años: rifampicina 450 mg una vez al mes, clofazimina 150 mg una vez al mes y 50 mg en días alternos, dapsona 50 mg al día. Menores de 10 años o de 40 kg: rifampicina 10 mg/kg una vez al mes, clofazimina 100 mg una vez al mes y 50 mg dos veces por semana, dapsona 2 mg/kg al día, con presentaciones individuales, porque no hay blíster combinado para ese peso; entre 20 y 40 kg, el manual operativo explica cómo usar en parte el blíster infantil multibacilar.',
      pronostico: 'Con buena adherencia, la poliquimioterapia cura a más de 90 %. Las reacciones pueden aparecer antes, durante o después del tratamiento.',
      algoritmo: [
        'Mancha hipopigmentada o rojiza con pérdida de sensibilidad',
        'Contar las lesiones y palpar los nervios',
        'Baciloscopia y, si hay duda, biopsia',
        '1 a 5 lesiones, sin nervio afectado y baciloscopia negativa',
        'Rifampicina, clofazimina y dapsona durante 6 meses'
      ]
    },
    {
      nombre: 'Lepra multibacilar',
      color: '#6b3a2e',
      definicion: 'Caso de lepra con más de 5 lesiones de piel, o con afectación de nervios (neuritis pura, o cualquier número de lesiones con neuritis), o con bacilos en la baciloscopia sea cual sea el número de lesiones, según la definición operativa de la OMS. Incluye las formas limítrofe (BB), lepromatosa limítrofe (BL) y lepromatosa (LL).',
      fisiopatologia: 'Falla la inmunidad celular contra M. leprae: predominan las citocinas Th2 (IL-4, IL-5, IL-10) y el TGF-β, los macrófagos M2 no matan al bacilo y se llenan de lípidos (células de Virchow), y los anticuerpos abundantes no lo controlan. El bacilo, que se replica muy despacio (cada unos 14 días), persiste dentro de esos macrófagos.',
      epidemiologia: 'De la lepromatosa sale casi todo el eritema nodoso leproso: alrededor de 60 % de estos pacientes lo presenta, a menudo más de una vez. En los niños no vacunados con BCG hubo más formas multibacilares que en los vacunados.',
      factores_riesgo: [
        'Contacto en el hogar con un caso',
        'No haber recibido BCG',
        'Vivir en una zona endémica o haber migrado de ella'
      ],
      clinica: 'Lesiones múltiples y extensas: máculas, pápulas, nódulos y placas, con infiltración difusa de las zonas más frías del cuerpo, como la cara, las orejas y las extremidades. Los nervios se engrosan de forma tardía, y la afectación tiende a ser una polineuropatía difusa.',
      criterios_dx: 'Signos cardinales de la OMS con cualquiera de: más de 5 lesiones, afectación de nervios o baciloscopia positiva. Cualquier baciloscopia positiva hace el caso multibacilar, sea cual sea el número de lesiones.',
      laboratorio: 'Baciloscopia de los lóbulos de las orejas, los codos y las lesiones, con índice bacteriológico de 0 a 6+. Biopsia: infiltrado difuso de macrófagos espumosos llenos de bacilos, con globos y una franja subepidérmica libre (zona de Grenz). Anticuerpos anti-PGL-1 altos y PCR con sensibilidad de 87 a 100 % cuando el índice bacteriológico es positivo.',
      dx_diferencial: 'Las lesiones lepromatosas pueden parecerse a una psoriasis en gotas, un prurigo nodular o un liquen plano hipertrófico.',
      tx_farmacologico: 'Rifampicina 600 mg una vez al mes, clofazimina 300 mg una vez al mes y 50 mg al día, y dapsona 100 mg al día durante 12 meses (condicional, evidencia muy baja). No se acorta a 6 meses: el único ensayo aleatorizado encontró más recaídas con 6 meses (2,2 % frente a 0,3 %), una diferencia imprecisa y no significativa, sin pruebas de beneficio. Vigilar la hepatotoxicidad de la rifampicina, la anemia hemolítica de la dapsona y la hiperpigmentación de la clofazimina.',
      criterios_tips: 'Niños: los mismos fármacos durante 12 meses, con las dosis de 10 a 14 años o, por debajo de 10 años o de 40 kg, por peso (rifampicina 10 mg/kg al mes, dapsona 2 mg/kg al día, clofazimina 100 mg al mes y 50 mg dos veces por semana).',
      pronostico: 'Con buena adherencia, la poliquimioterapia cura a más de 90 %. Clasificar mal a un multibacilar como paucibacilar lo trata de menos y aumenta el riesgo de recaída.',
      algoritmo: [
        'Lesiones múltiples, infiltración difusa o nervio afectado',
        'Baciloscopia con índice bacteriológico',
        'Más de 5 lesiones, nervio afectado o baciloscopia positiva',
        'Rifampicina, clofazimina y dapsona durante 12 meses',
        'Vigilar reacciones y función nerviosa'
      ]
    },
    {
      nombre: 'Lepra neural pura',
      color: '#4e3a2e',
      definicion: 'Lepra que afecta solo los nervios periféricos, sin lesiones de piel. La OMS la clasifica como multibacilar.',
      fisiopatologia: 'M. leprae entra en las células de Schwann al unirse su glucolípido fenólico I (PGL-1) al α-distroglicano: desmielinización, activación de metaloproteinasas, estrés oxidativo y degeneración axonal, que producen las pérdidas sensitivas y motoras y las deformidades.',
      epidemiologia: 'La lepra es la primera causa de neuropatía infecciosa en muchas regiones endémicas, y la afectación de los nervios periféricos explica la mayor parte de su discapacidad.',
      clinica: 'Un nervio periférico engrosado, a veces doloroso, con pérdida de sensibilidad o debilidad de los músculos que inerva, sin manchas en la piel.',
      criterios_dx: 'Nervio periférico engrosado con pérdida sensitiva o debilidad de sus músculos, uno de los signos cardinales de la OMS, sin lesiones cutáneas. Es la forma más difícil de diagnosticar: la biopsia de nervio la confirma cuando se sospecha la lepra y no hay lesiones de piel.',
      laboratorio: 'Baciloscopia negativa. La combinación de electroneuromiografía, anticuerpos anti-PGL-1 y qPCR de ADN de M. leprae tiene una exactitud diagnóstica alta; la conducción nerviosa sola tiene una sensibilidad de 88 %. La ecografía muestra el engrosamiento del nervio y supera a la serología para el daño neural temprano.',
      tx_farmacologico: 'Como multibacilar: rifampicina 600 mg una vez al mes, clofazimina 300 mg una vez al mes y 50 mg al día, y dapsona 100 mg al día durante 12 meses.',
      algoritmo: [
        'Nervio engrosado con déficit sensitivo o motor y sin lesiones de piel',
        'Electroneuromiografía y ecografía del nervio',
        'Anti-PGL-1 y qPCR; biopsia de nervio para confirmar',
        'Clasificarla como multibacilar',
        'Poliquimioterapia de 12 meses'
      ]
    },
    {
      nombre: 'Reacción tipo 1 (reacción de reversión)',
      color: '#a0522d',
      definicion: 'Episodio inflamatorio agudo por un aumento de la inmunidad celular contra M. leprae (hipersensibilidad tipo IV) en las formas limítrofes BT, BB y BL. Puede ocurrir antes, durante o después de la poliquimioterapia; si la forma se desplaza hacia el polo lepromatoso se habla de reacción de degradación.',
      fisiopatologia: 'Citocinas Th1 (IFN-γ, TNF-α, IL-2), macrófagos epitelioides M1 y linfocitos CD4 infiltran la piel y los nervios ya afectados. El granuloma y el edema intersticial comprimen el axón y lo desmielinizan, y sin tratamiento pueden necrosar el nervio. El tratamiento eficaz puede desencadenarla al liberar antígenos de los bacilos destruidos.',
      epidemiologia: 'Alrededor de 95 % ocurre en los 2 primeros años después de empezar la poliquimioterapia. Es la reacción más frecuente en los niños, en quienes la forma más común es la BT.',
      factores_riesgo: [
        'Formas limítrofes: BT, BB y BL',
        'Dos primeros años de poliquimioterapia',
        'Estrés, infecciones intercurrentes y factores hormonales'
      ],
      clinica: 'Las lesiones que ya tenía se inflaman, con eritema, edema e hiperestesia, y después descamación, a veces úlcera; aparecen áreas eritematosas nuevas. Neuritis aguda con dolor intenso y pérdida rápida de la función del nervio.',
      criterios_dx: 'Diagnóstico clínico en un paciente con una forma limítrofe: exacerbación de las lesiones previas, con o sin neuritis. La evaluación neurológica seriada (sensibilidad, fuerza y signos de neuritis) detecta el cambio a tiempo.',
      laboratorio: 'La biopsia muestra una inflamación granulomatosa más intensa, con edema intersticial y a veces necrosis focal, sobre todo alrededor de los fascículos nerviosos.',
      tx_farmacologico: 'Con neuritis aguda, corticoide de inmediato: prednisona 1 mg/kg/día, bajando unos 10 mg cada 15 días hasta 20 mg/día; de ahí, 5 mg cada 15 días; 5 mg/día durante 15 días y 5 mg en días alternos otros 15. Mantenerlo en promedio al menos 6 meses, vigilando la función neural y los efectos adversos. En reacciones tipo 1 graves, un esquema de 5 meses necesitó menos corticoide adicional que uno de 3 meses. Antes del corticoide, profilaxis de la estrongiloidiasis diseminada, sobre todo en zonas endémicas: albendazol 400 mg al día 3 días seguidos o ivermectina 200 µg/kg en dosis única.',
      criterios_tips: 'En los casos refractarios con daño neural persistente se han probado los inhibidores del TNF-α y de JAK, todavía experimentales y con riesgo de reactivar la tuberculosis y otras micobacterias.',
      pronostico: 'Aun con corticoide temprano, la neuritis puede dejar un daño nervioso grave e irreversible.',
      algoritmo: [
        'Lesiones previas inflamadas o neuritis dolorosa en una forma limítrofe',
        'Evaluar sensibilidad y fuerza',
        'Profilaxis de Strongyloides',
        'Prednisona 1 mg/kg/día con descenso lento',
        'En promedio, al menos 6 meses de corticoide'
      ]
    },
    {
      nombre: 'Neuritis y deterioro de la función nerviosa',
      color: '#5a3a5a',
      definicion: 'Daño de los nervios periféricos con pérdida sensitiva o motora, por la invasión directa del bacilo y, sobre todo, por la inflamación de las reacciones tipo 1 y 2. Es la vía por la que la lepra produce deformidades y discapacidad.',
      fisiopatologia: 'La infiltración de macrófagos y linfocitos libera mediadores citotóxicos; la IL-1β y el TNF-α aumentan las especies reactivas de oxígeno, que dañan las mitocondrias de las células de Schwann y degeneran el axón, y la hipoxia local impide la regeneración. En la tuberculoide el granuloma comprime las fibras; en la lepromatosa la infiltración difusa causa una pérdida progresiva.',
      epidemiologia: 'La lepra es la primera causa de neuropatía infecciosa en muchas regiones endémicas. En los niños, el engrosamiento de los nervios eleva a 10 a 30 % el riesgo de deformidades.',
      factores_riesgo: [
        'Reacción tipo 1 o tipo 2',
        'Nervios engrosados al diagnóstico',
        'Diagnóstico tardío'
      ],
      clinica: 'Dolor o engrosamiento del nervio, hipoestesia, pérdida de la sudoración y debilidad en su territorio. Mononeuropatía o mononeuritis múltiple en la tuberculoide, polineuropatía difusa en la multibacilar. Sin tratamiento, daño permanente de la piel, los nervios y las extremidades.',
      criterios_dx: 'Evaluación neurológica seriada: monofilamentos de Semmes-Weinstein para la sensibilidad, prueba de fuerza muscular y búsqueda de dolor o engrosamiento del nervio. El seguimiento detecta tanto la neuropatía temprana como los cambios de una reacción.',
      laboratorio: 'La electroneuromiografía y la conducción muestran desmielinización segmentaria o degeneración axonal, incluso subclínicas. La ecografía muestra engrosamiento, edema intraneural y cambios fasciculares, y confirma la neuritis durante una reacción.',
      tx_farmacologico: 'Corticoide en el daño neural agudo, con el esquema de la reacción tipo 1. La evidencia es limitada: en dos ensayos con placebo, la prednisolona no mejoró más la función nerviosa a los 12 meses, ni en el daño sensitivo leve de menos de 6 meses ni en el de 6 a 24 meses; en reacciones tipo 1 graves, 5 meses de corticoide superaron a 3; y los efectos adversos no fueron más frecuentes que con placebo.',
      criterios_tips: 'Repetir la evaluación neurológica en el diagnóstico, durante y después del tratamiento: las reacciones aparecen en cualquier momento, también al terminar.',
      pronostico: 'El daño puede quedar aunque se trate pronto; la rehabilitación por un equipo multidisciplinario reduce la discapacidad y ayuda a la reintegración.',
      algoritmo: [
        'Dolor o engrosamiento de un nervio, o pérdida reciente de sensibilidad o fuerza',
        'Monofilamentos y prueba de fuerza',
        'Ecografía o electroneuromiografía si están disponibles',
        'Corticoide como en la reacción tipo 1',
        'Seguimiento neurológico durante y después del tratamiento'
      ]
    },
    {
      nombre: 'Eritema nodoso leproso (reacción tipo 2)',
      color: '#8c2e3a',
      definicion: 'Reacción inflamatoria sistémica de las formas multibacilares, la lepromatosa y a veces la lepromatosa limítrofe, mediada por inmunocomplejos (hipersensibilidad tipo III) y neutrófilos. Da nódulos subcutáneos dolorosos con síntomas generales, aparece en cualquier momento, sobre todo en el primer año de poliquimioterapia, y puede repetirse.',
      fisiopatologia: 'Depósito de inmunocomplejos en los tejidos, la sangre y los linfáticos, con TNF-α elevado, citocinas Th2 e IgG e IgM circulantes. Causa vasculitis y paniculitis justamente en los tejidos que el bacilo parasitó, y respeta los que no.',
      epidemiologia: 'Alrededor de 60 % de los pacientes con lepra lepromatosa la presenta, a menudo varias veces a lo largo de la enfermedad.',
      factores_riesgo: [
        'Lepra lepromatosa o lepromatosa limítrofe',
        'Primer año de poliquimioterapia',
        'Estrés físico o mental, embarazo, cirugía y lesiones',
        'Infecciones intercurrentes, vacunas y otros antibióticos'
      ],
      clinica: 'Aparición rápida de nódulos subcutáneos eritematosos y dolorosos que pueden ulcerarse, con fiebre y malestar. La afectación de los nervios es más difusa y prolongada, y puede haber daño de testículos, ojos, riñones, hígado, bazo, médula ósea y orofaringe. En los casos graves, ampollas y úlceras profundas: el eritema nodoso necrosante.',
      criterios_dx: 'Diagnóstico clínico: brotes de nódulos dolorosos con fiebre en un paciente multibacilar.',
      laboratorio: 'La biopsia muestra un infiltrado de neutrófilos con depósito de inmunocomplejos: paniculitis en la grasa, vasculitis en los vasos o neuritis en los nervios.',
      dx_diferencial: 'Fenómeno de Lucio, que se considera una variante del eritema nodoso leproso o un tercer tipo de reacción.',
      tx_farmacologico: 'Talidomida como tratamiento principal: 100 a 400 mg al día según la respuesta, con descenso gradual para evitar la recaída. Es teratogénica: contraindicada en la mujer en edad fértil salvo con anticoncepción estricta. Si no se puede usar, pentoxifilina, con menos efectos graves, o corticoides, eficaces pero con más recaídas al retirarlos. Con afectación neural importante o manifestaciones sistémicas, corticoide con talidomida, o corticoide solo si la talidomida no es opción.',
      criterios_tips: 'En los refractarios se han usado los inhibidores del TNF-α (infliximab, adalimumab) y de JAK (tofacitinib), todavía experimentales y con riesgo de reactivar la tuberculosis y las micobacterias no tuberculosas.',
      criterios_uci: 'Afectación sistémica, que con frecuencia obliga a hospitalizar, y eritema nodoso necrosante.',
      algoritmo: [
        'Nódulos dolorosos con fiebre en un multibacilar',
        'Buscar daño de nervios, ojos, testículos y riñón',
        'Talidomida si no hay posibilidad de embarazo',
        'Pentoxifilina o corticoide si no se puede',
        'Con neuritis o afectación sistémica, corticoide con talidomida'
      ]
    },
    {
      nombre: 'Fenómeno de Lucio',
      color: '#6b2e2e',
      definicion: 'Complicación rara de la lepra lepromatosa difusa no tratada, considerada una variante del eritema nodoso leproso o un tercer tipo de reacción.',
      fisiopatologia: 'Proliferación endotelial y trombosis de los vasos de mediano calibre con infarto de la piel, típicamente sin un infiltrado neutrofílico prominente.',
      epidemiologia: 'Sobre todo en Centroamérica y Sudamérica y en inmigrantes de esas regiones; también se han descrito casos en Europa y Asia.',
      clinica: 'Máculas rojas y congestivas que pasan a ampollas, infartos hemorrágicos y escaras necróticas, y dejan cicatrices atróficas irregulares. Además, alopecia de cejas y pestañas, rinitis destructiva con perforación del tabique nasal, telangiectasias eruptivas, hepatoesplenomegalia y adenopatías.',
      criterios_dx: 'Úlceras e infartos cutáneos de forma irregular en un paciente con lepra lepromatosa difusa sin tratar, con trombosis vascular en la biopsia.',
      laboratorio: 'La biopsia muestra proliferación endotelial y trombosis de vasos de mediano calibre, típicamente sin el infiltrado neutrofílico prominente del eritema nodoso leproso.',
      dx_diferencial: 'Eritema nodoso leproso necrosante, que sí muestra un infiltrado de neutrófilos.',
      tx_farmacologico: 'Las fuentes revisadas no dan un tratamiento propio del fenómeno. Por tratarse de una lepromatosa sin tratar, corresponde la poliquimioterapia multibacilar de 12 meses. Sin tratamiento inmediato, el paciente puede morir por sobreinfección y sepsis.',
      criterios_uci: 'Sobreinfección de las úlceras y sepsis, la causa de muerte sin tratamiento inmediato.',
      algoritmo: [
        'Úlceras necróticas irregulares en una lepromatosa difusa sin tratar',
        'Biopsia: trombosis de vasos medianos',
        'Poliquimioterapia multibacilar',
        'Vigilar la sobreinfección y la sepsis'
      ]
    },
    {
      nombre: 'Recaída y lepra resistente a fármacos',
      color: '#3a4a6b',
      definicion: 'Enfermedad que persiste o reaparece después de la poliquimioterapia. Clasificar como paucibacilar a un multibacilar lo trata de menos y aumenta el riesgo de recaída; la resistencia se debe sobre todo a mutaciones en rpoB (rifampicina), folP1 (dapsona) y gyrA (ofloxacino), y el fracaso puede ocurrir también sin resistencia detectable.',
      fisiopatologia: 'La rifampicina, bactericida y el fármaco central, inhibe la ARN polimerasa del bacilo; la dapsona, bacteriostática, inhibe la dihidropteroato sintasa; la clofazimina se une al ADN, tiene un efecto bactericida leve y además frena las citocinas inflamatorias.',
      epidemiologia: 'Resistencia a rifampicina estimada en 1,4 % de los casos nuevos y 8 % de los que recaen; se han detectado también resistencias a quinolonas, que en la India igualan en número a las de dapsona.',
      factores_riesgo: [
        'Multibacilar clasificado como paucibacilar y tratado de menos',
        'Esquema multibacilar acortado',
        'Uso de quinolonas sin una indicación clara'
      ],
      clinica: 'Lesiones que persisten o reaparecen con baciloscopia positiva. La variante histioide, con pápulas y nódulos de células fusiformes y muchos bacilos, se asoció a la recaída tras la monoterapia con dapsona y hoy aparece en recaídas y en casos nuevos.',
      criterios_dx: 'Sospechar la resistencia ante lesiones persistentes con baciloscopia positiva y confirmarla buscando las mutaciones. Al final del tratamiento se asociaron al fracaso los granulomas espumosos, el infiltrado linfocitario neural o perineural, un índice bacteriológico histológico de 3+ o más y un anti-PGL-I de 3,95 o más; la qPCR positiva en la biopsia se correlacionó fuertemente con infección persistente.',
      laboratorio: 'Detección molecular de mutaciones en rpoB, folP1 y gyrA. La histología ayuda a distinguir fracaso, recaída y cambios residuales. La serología no sirve para el seguimiento, porque puede quedar positiva indefinidamente tras la curación.',
      tx_farmacologico: 'Resistencia a rifampicina: al menos dos de claritromicina 500 mg, minociclina 100 mg o una quinolona (ofloxacino 400 mg, levofloxacino 500 mg o moxifloxacino 400 mg), más clofazimina 50 mg al día durante 6 meses; después, clofazimina con uno de ellos 18 meses más. Con resistencia también a ofloxacino, sin quinolona: claritromicina, minociclina y clofazimina 6 meses, y luego claritromicina o minociclina con clofazimina 18 meses (condicional, opinión de expertos). Quien ya empezó la poliquimioterapia y resulta resistente reinicia un curso completo de segunda línea.',
      criterios_tips: 'Antes de una quinolona, buscar tuberculosis: el fármaco también actúa sobre ella y un esquema inadecuado crearía resistencia. Electrocardiograma por el riesgo de QT largo con claritromicina, minociclina y quinolonas, y notificar el caso. La bedaquilina, 8 semanas en monoterapia, eliminó rápido el bacilo en multibacilares en un estudio de prueba de concepto, con el mismo riesgo de QT largo.',
      algoritmo: [
        'Lesiones persistentes o nuevas con baciloscopia positiva tras la PQT',
        'Buscar mutaciones en rpoB, folP1 y gyrA',
        'Descartar tuberculosis antes de una quinolona',
        'Segunda línea: 6 meses y luego 18 meses',
        'Electrocardiograma y notificación'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La lepra se trata de forma ambulatoria, con la dosis mensual supervisada y los blísteres de 28 días. Se hospitalizan sobre todo el eritema nodoso leproso con afectación sistémica y el fenómeno de Lucio.',
    parametros: [
      'Función nerviosa: monofilamentos, fuerza y dolor del nervio en cada control',
      'Lesiones de piel: reactivación o lesiones nuevas',
      'Efectos de la poliquimioterapia: hepatotoxicidad (rifampicina), anemia hemolítica (dapsona) e hiperpigmentación (clofazimina)',
      'Corticoide prolongado: efectos adversos',
      'Adherencia a las dosis mensuales'
    ],
    criterios_uci_general: 'Eritema nodoso leproso con afectación sistémica o necrosante; fenómeno de Lucio con sobreinfección o sepsis.',
    criterios_tips_general: 'Antes de un corticoide prolongado, profilaxis de Strongyloides. Antes de la talidomida, descartar el embarazo y asegurar la anticoncepción estricta. Antes de una quinolona de segunda línea, buscar tuberculosis.',
    criterios_trasplante_general: 'Lesiones que persisten con baciloscopia positiva al terminar: buscar resistencia. Eritema nodoso que recae al retirar el corticoide: talidomida, o pentoxifilina si no se puede.',
    prevencion: 'Examinar a los convivientes al diagnosticar un caso. Rifampicina en dosis única para los contactos de 2 años o más, tras descartar lepra y tuberculosis y sin otras contraindicaciones (condicional, moderada): redujo el riesgo 57 % a los 2 años y 30 % a los 5 o 6, y previno 4 casos por cada 1000 contactos tratados en 1 a 2 años. Solo donde el programa maneje bien a los contactos y con el consentimiento del caso índice para revelar su diagnóstico; en zonas hiperendémicas puede tratarse a toda la comunidad. La BCG al nacer reduce el riesgo de lepra (55 % en conjunto) y parece potenciar la rifampicina, de 57 a 80 %; la eficacia de revacunar no está clara. Brasil no adoptó la rifampicina en dosis única por dudas sobre su eficacia y el riesgo de resistencia.'
  }
};

export const compCites = {
  'Lepra paucibacilar': {
    definicion: [1, 2, 3], fisiopatologia: [2, 3], epidemiologia: [1, 2, 3], factores_riesgo: [1, 2, 3], clinica: [2, 3], criterios_dx: [1], laboratorio: [1, 2, 3], dx_diferencial: [2], tx_farmacologico: [1, 3], criterios_tips: [1], pronostico: [2, 3]
  },
  'Lepra multibacilar': {
    definicion: [1, 2], fisiopatologia: [3], epidemiologia: [2], factores_riesgo: [1, 2], clinica: [2, 3], criterios_dx: [1], laboratorio: [1, 2, 3], dx_diferencial: [2], tx_farmacologico: [1, 3], criterios_tips: [1], pronostico: [2, 3]
  },
  'Lepra neural pura': {
    definicion: [1], fisiopatologia: [3], epidemiologia: [3], clinica: [1, 3], criterios_dx: [1, 2], laboratorio: [2, 3], tx_farmacologico: [1]
  },
  'Reacción tipo 1 (reacción de reversión)': {
    definicion: [2, 3], fisiopatologia: [2, 3], epidemiologia: [2], factores_riesgo: [2, 3], clinica: [2, 3], criterios_dx: [2, 3], laboratorio: [3], tx_farmacologico: [3, 4], criterios_tips: [3], pronostico: [3]
  },
  'Neuritis y deterioro de la función nerviosa': {
    definicion: [1, 3], fisiopatologia: [3], epidemiologia: [2, 3], factores_riesgo: [2, 3], clinica: [2, 3], criterios_dx: [3], laboratorio: [2, 3], tx_farmacologico: [3, 4], criterios_tips: [3], pronostico: [3]
  },
  'Eritema nodoso leproso (reacción tipo 2)': {
    definicion: [2, 3], fisiopatologia: [2, 3], epidemiologia: [2], factores_riesgo: [2], clinica: [2, 3], criterios_dx: [2, 3], laboratorio: [3], dx_diferencial: [2], tx_farmacologico: [3], criterios_tips: [3], criterios_uci: [3]
  },
  'Fenómeno de Lucio': {
    definicion: [2, 3], fisiopatologia: [3], epidemiologia: [2], clinica: [2, 3], criterios_dx: [2, 3], laboratorio: [3], dx_diferencial: [3], tx_farmacologico: [1, 2, 3], criterios_uci: [2]
  },
  'Recaída y lepra resistente a fármacos': {
    definicion: [2, 3], fisiopatologia: [3], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [1], criterios_tips: [1, 3]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Mancha hipopigmentada o rojiza con pérdida definida de sensibilidad', p: 'Lepra (signo cardinal)', desc: 'Contar las lesiones, palpar los nervios y pedir baciloscopia.' },
  { s: 'Nervio periférico engrosado con debilidad de los músculos que inerva', p: 'Lepra (signo cardinal)', desc: 'Cualquier nervio afectado hace el caso multibacilar.' },
  { s: 'Baciloscopia positiva en un paciente con solo 3 lesiones', p: 'Lepra multibacilar', desc: 'Cualquier positivo es multibacilar: 12 meses de tratamiento.' },
  { s: 'Infiltración difusa de la cara y las orejas con nódulos', p: 'Lepra lepromatosa', desc: 'Baciloscopia con índice alto; poliquimioterapia de 12 meses.' },
  { s: 'Pérdida de sensibilidad y fuerza en una mano sin manchas en la piel', p: 'Lepra neural pura', desc: 'Electroneuromiografía, ecografía y biopsia de nervio; tratar como multibacilar.' },
  { s: 'Lesiones antiguas que se inflaman con un nervio doloroso meses después de iniciar la PQT', p: 'Reacción tipo 1', desc: 'Prednisona 1 mg/kg/día con descenso lento; antes, profilaxis de Strongyloides.' },
  { s: 'Brotes de nódulos subcutáneos dolorosos con fiebre en un lepromatoso', p: 'Eritema nodoso leproso', desc: 'Talidomida si no hay posibilidad de embarazo; si no, pentoxifilina o corticoide.' },
  { s: 'Úlceras necróticas irregulares en una lepromatosa difusa sin tratar', p: 'Fenómeno de Lucio', desc: 'Biopsia con trombosis vascular; vigilar sepsis.' },
  { s: 'Piel que se oscurece durante el tratamiento', p: 'Clofazimina', desc: 'Efecto esperado que puede afectar la adherencia por el estigma.' },
  { s: 'Anemia hemolítica tras iniciar la poliquimioterapia', p: 'Dapsona', desc: 'Sobre todo con déficit de G6PD.' },
  { s: 'Lesiones que persisten con baciloscopia positiva al terminar la PQT', p: 'Fracaso o resistencia', desc: 'Buscar mutaciones en rpoB, folP1 y gyrA.' }
];

export const escalaRefs = {
  'Lepra: clasificación y poliquimioterapia (calculadora disponible)': [1],
  'Reacciones leprosas: corticoide y talidomida (calculadora disponible)': [3, 4],
  'Rifampicina en dosis única para contactos (calculadora disponible)': [1],
  'Espectro de Ridley-Jopling': [2, 3],
  'Reacción tipo 1 frente a tipo 2': [2, 3],
  'Rendimiento de las pruebas diagnósticas': [2],
  'Lepra resistente: esquemas de segunda línea': [1]
};

export const escalaCalc = {
  'Lepra: clasificación y poliquimioterapia (calculadora disponible)': 'lepraPqt',
  'Reacciones leprosas: corticoide y talidomida (calculadora disponible)': 'reaccionLepra',
  'Rifampicina en dosis única para contactos (calculadora disponible)': 'rifampicinaContactos'
};

export const compGroups = [
  { title: 'Enfermedad de Hansen', items: ['Lepra paucibacilar', 'Lepra multibacilar', 'Lepra neural pura'] },
  { title: 'Reacciones y daño neural', items: ['Reacción tipo 1 (reacción de reversión)', 'Neuritis y deterioro de la función nerviosa', 'Eritema nodoso leproso (reacción tipo 2)', 'Fenómeno de Lucio'] },
  { title: 'Tratamiento difícil', items: ['Recaída y lepra resistente a fármacos'] }
];

export const complicacionesIntro = 'Ocho fichas en tres grupos. Enfermedad de Hansen: la paucibacilar, la multibacilar y la neural pura. Reacciones y daño neural: la reacción tipo 1, la neuritis, el eritema nodoso leproso y el fenómeno de Lucio. Tratamiento difícil: la recaída y la lepra resistente.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico es clínico: al menos uno de los tres signos cardinales de la OMS, con o sin baciloscopia o biopsia. Ninguna prueba nueva (ELISA, flujo lateral o PCR) supera hoy a ese estándar, y ninguna diagnostica la infección latente en los contactos. Lo que decide el tratamiento es la clasificación en paucibacilar o multibacilar: cualquier nervio afectado o cualquier baciloscopia positiva hace el caso multibacilar, y clasificar como paucibacilar a un multibacilar lo trata de menos.';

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
  root: { title: 'LEPRA', color: '#7a4a3a', target: 'definicion' },
  branches: [
    { title: 'Diagnóstico', sub: 'Tres signos cardinales', color: '#8a6a4a', target: 'diagnostico', leaves: [
      { title: 'Paucibacilar', sub: '1 a 5 lesiones, sin nervio ni bacilos', color: '#8a6a4a', target: 'complicaciones' },
      { title: 'Multibacilar', sub: 'Más de 5, nervio o bacilos', color: '#6b3a2e', target: 'complicaciones' }
    ] },
    { title: 'Poliquimioterapia', sub: 'Rifampicina, clofazimina y dapsona', color: '#6b3a2e', target: 'clasificacion', leaves: [
      { title: 'Paucibacilar', sub: '6 meses', color: '#8a6a4a', target: 'clasificacion' },
      { title: 'Multibacilar', sub: '12 meses', color: '#6b3a2e', target: 'clasificacion' }
    ] },
    { title: 'Reacciones', sub: 'La causa principal del daño neural', color: '#a0522d', target: 'complicaciones', leaves: [
      { title: 'Tipo 1', sub: 'Prednisona con descenso lento', color: '#a0522d', target: 'complicaciones' },
      { title: 'Tipo 2', sub: 'Talidomida o corticoide', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Prevención', sub: 'Contactos y BCG', color: '#3a4a6b', target: 'seguimiento', leaves: [
      { title: 'Rifampicina en dosis única', sub: 'Contactos de 2 años o más', color: '#3a4a6b', target: 'seguimiento' },
      { title: 'BCG al nacer', sub: 'Reduce el riesgo', color: '#3a4a6b', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3], no_invasivos: [2, 3], imagen: [1, 2, 3] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
