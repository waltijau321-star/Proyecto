// topics/micosis-superficiales/content.js - Micosis superficiales: tiña, pitiriasis versicolor y onicomicosis (Infectología).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Leung 2020: tiña del cuerpo. [2] INTACT 2020, consenso de la India: tiña de la piel lampiña, dosis y seguimiento.
//   [3] Mayser 2026: guía alemana de tiña de la cabeza. [4] Ward 2022: ensayos en tiña del pie. [14] Leung 2023: tiña del pie.
//   [5] y [6] Nail Society of India 2023 y 2024: onicomicosis y grupos especiales. [7] CONSONANCE 2022: diagnóstico, respuesta y referencia.
//   [8] Łabędź 2023, [9] Leung 2022 y [10] Gupta 2015: pitiriasis versicolor.
//   [11] Gupta 2026 (Canadá) y [12] Yryu 2026 (Latinoamérica): Trichophyton indotineae.
//   [13] Pérez-Rodríguez 2023 y [15] Guzmán Pérez 2026: datos de México. [16] Cruz-López 2026: uñas y VIH.
// Lo que el tema resuelve así:
//   - Duración oral en tiña del cuerpo: [1] da de 2 a 4 semanas; [2], escrita en un país con mucha resistencia, 4 o más. Van las dos.
//   - Enzimas hepáticas con terbinafina: [5] solo con sospecha de hepatopatía; [11] recoge la ficha canadiense, basales y a las 4 a 6 semanas. Se dice.
//   - Combinaciones con corticoide: [1] recoge que algunos autores las usan; [2] las rechaza por completo. Manda [2].
//   - Profilaxis de pitiriasis versicolor: 200 mg dos veces en un solo día al mes, como en el ensayo que resumen [9] y [10]. [8] escribe solo 200 mg.
//   - Trichophyton indotineae: [11] y [12] son opinión de expertos; no hay puntos de corte clínicos ni serie mexicana publicada.
//     [11] sospecha con un solo dato de riesgo; [12] prioriza la falla de terbinafina. La calculadora sigue a [12] y lo avisa en pantalla.
//   - La candidosis de piel y uñas vive en candidosis; la celulitis, en infecciones-piel-tejidos-blandos.

export const meta = {
  id: 'micosis-superficiales',
  titulo: 'Micosis superficiales: tiña, pitiriasis versicolor y onicomicosis',
  accent: '#4a6b3a'
};

export const definicionText = `<p style="margin:0 0 14px;">Son infecciones por hongos que viven en la <strong>queratina</strong>: la capa córnea, el pelo y la uña. Casi nunca pasan de ahí. Conviene separar tres:</p>
<p style="margin:0 0 14px;"><strong>Tiña</strong>: la causan los dermatofitos (<em>Trichophyton</em>, <em>Microsporum</em>, <em>Epidermophyton</em>). Se contagia y se nombra por el sitio: cuerpo, ingle, pie, mano, cabeza. <strong>Onicomicosis</strong>: la infección de la uña, casi siempre también por dermatofitos. <strong>Pitiriasis versicolor</strong>: la causa <em>Malassezia</em>, una levadura que ya vive en la piel. No es un dermatofito y no se contagia.</p>
<p style="margin:0;">La diferencia decide el fármaco: la terbinafina oral es la base contra los dermatofitos y <strong>no sirve</strong> en la pitiriasis versicolor. Y una regla vale para todas: <strong>confirmar el hongo antes de dar un tratamiento oral largo, y no poner corticoide encima</strong>.</p>`;
export const definicionCite = [1, 5, 9];

export const bibliografia = [
  'Leung AKC, Lam JM, Leong KF, Hon KL. Tinea corporis: an updated review. Drugs Context. 2020;9:2020-5-6. doi:10.7573/dic.2020-5-6',
  'Rengasamy M, Shenoy MM, Dogra S, et al. Indian Association of Dermatologists, Venereologists and Leprologists (IADVL) Task Force against Recalcitrant Tinea (ITART) consensus on the management of glabrous tinea (INTACT). Indian Dermatol Online J. 2020;11(4):502-519. doi:10.4103/idoj.IDOJ_233_20',
  'Mayser P, Abeck D, Bosshard PP, et al. Consensus-based guideline on tinea capitis. J Dtsch Dermatol Ges. 2026;24(10):e1510-e1522. doi:10.1111/ddg.70395x',
  'Ward H, Parkes N, Smith C, et al. Consensus for the treatment of tinea pedis: a systematic review of randomised controlled trials. J Fungi (Basel). 2022;8(4):351. doi:10.3390/jof8040351',
  'Mahajan K, Grover C, Relhan V, et al. Nail Society of India (NSI) recommendations for pharmacologic therapy of onychomycosis. Indian Dermatol Online J. 2023;14(3):330-341. doi:10.4103/idoj.idoj_355_22',
  'Mahajan K, Grover C, Relhan V, et al. Nail Society of India recommendations for treatment of onychomycosis in special population groups. Indian Dermatol Online J. 2024;15(2):196-204. doi:10.4103/idoj.idoj_578_23',
  'Piraccini BM, Starace M, Rubin AI, et al. Onychomycosis: recommendations for diagnosis, assessment of treatment efficacy, and specialist referral. The CONSONANCE consensus project. Dermatol Ther (Heidelb). 2022;12(4):885-898. doi:10.1007/s13555-022-00698-x',
  'Łabędź N, Navarrete-Dechent C, Kubisiak-Rzepczyk H, et al. Pityriasis versicolor: a narrative review on the diagnosis and management. Life (Basel). 2023;13(10):2097. doi:10.3390/life13102097',
  'Leung AK, Barankin B, Lam JM, et al. Tinea versicolor: an updated review. Drugs Context. 2022;11:2022-9-2. doi:10.7573/dic.2022-9-2',
  'Gupta AK, Foley KA. Antifungal treatment for pityriasis versicolor. J Fungi (Basel). 2015;1(1):13-29. doi:10.3390/jof1010013',
  'Gupta AK, Talukder M, Ung C, et al. Diagnosis and management of Trichophyton indotineae infections in Canada: proposed guideline. J Clin Med. 2026;15(23):9461. doi:10.3390/jcm15239461',
  'Yryu JVTR, Magri MMC, Cavassin FB. The global expansion of Trichophyton indotineae: an emerging diagnostic and therapeutic challenge for Latin America. Mycopathologia. 2026;192(1). doi:10.1007/s11046-026-01131-z',
  'Pérez-Rodríguez A, Duarte-Escalante E, Frías-De-León MG, et al. Phenotypic and genotypic identification of dermatophytes from Mexico and Central American countries. J Fungi (Basel). 2023;9(4):462. doi:10.3390/jof9040462',
  'Leung AK, Barankin B, Lam JM, et al. Tinea pedis: an updated review. Drugs Context. 2023;12:2023-5-1. doi:10.7573/dic.2023-5-1',
  'Guzmán Pérez J, Vite-Garín T, Hernández-Castro R, et al. Tinea capitis in the Americas: epidemiological trends and etiological distribution from a systematic review. Biology (Basel). 2026;15(16):1413. doi:10.3390/biology15161413',
  'Cruz-López S, Albavera-Ramírez EA, Arenas R, et al. Relationship between onychomycosis and HIV: a systematic review. J Fungi (Basel). 2026;12(5):360. doi:10.3390/jof12050360'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sugiere tiña',
      tituloB: 'Hace dudar',
      compensada: 'Placa en anillo con <strong>borde activo, elevado y con escama</strong>, centro más claro y comezón. Crece hacia afuera. Preguntar por mascotas, deportes de contacto, familiares con lesiones y <strong>cremas ya usadas</strong>.',
      descompensada: 'Anillo <strong>sin escama</strong>: granuloma anular. Placas redondas <strong>sin aclaramiento central</strong>: eccema numular. Escama gruesa en codos y rodillas: psoriasis. Anillo que se expande tras una garrapata: eritema migratorio. Lesiones en palmas y plantas: sífilis secundaria. Placa sin borde tras un corticoide: tiña modificada.'
    },
    laboratorio: [
      { prueba: 'Examen directo con hidróxido de potasio', utilidad: 'El primero. Se raspa el <strong>borde activo</strong>, el techo de una vesícula o el material debajo de la uña. En la tiña se ven hifas ramificadas con tabiques; en la pitiriasis versicolor, hifas cortas con levaduras redondas.' },
      { prueba: 'Cultivo', utilidad: 'Da la especie. Tarda de 7 a 14 días y a veces 4 semanas. Pedirlo en la cabeza, la uña, la enfermedad extensa y la que no responde. En la pitiriasis versicolor no se recomienda.' },
      { prueba: 'Uña: directo más cultivo, biología molecular o histología', utilidad: 'Una sola prueba negativa no descarta. Si la sospecha sigue, repetir o mandar un recorte de uña con tinción de ácido peryódico de Schiff.' },
      { prueba: 'Secuenciación del hongo', utilidad: 'La única forma fiable de identificar <em>Trichophyton indotineae</em>: el cultivo lo confunde con otros del mismo grupo.' },
      { prueba: 'Enzimas hepáticas', utilidad: 'Antes del itraconazol, a todos. Antes de la terbinafina, si hay sospecha de hepatopatía; la ficha técnica canadiense las pide a todos, al inicio y a las 4 a 6 semanas.' }
    ],
    no_invasivos: [
      { metodo: 'Lámpara de Wood', interpretacion: 'En la cabeza, verde amarillento apunta a <em>Microsporum</em>. En la pitiriasis versicolor, amarillo o cobrizo, pero solo brilla cerca de un tercio. En la tiña del cuerpo no ayuda. Negativa no descarta.', cutoff: 'Cabeza y pitiriasis versicolor' },
      { metodo: 'Estirar o rascar la mancha', interpretacion: 'En la pitiriasis versicolor aparece una escama fina que a simple vista no se notaba. Si ya no hay escama, está curada aunque quede la mancha.', cutoff: 'Signo de la escama provocada' }
    ],
    imagen: [
      { modalidad: 'Dermatoscopia', hallazgos: 'Ayuda en la uña y en el pelo y elige el sitio del que tomar la muestra. No sustituye al examen micológico. Los estudios de imagen no hacen falta.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas deciden el tratamiento. <strong>¿Llega la crema?</strong> En piel lampiña y con pocas lesiones, sí: tópico. En el pelo y en la uña gruesa, no: oral. <strong>¿Qué hongo es?</strong> Dermatofito: terbinafina. <em>Malassezia</em>: ketoconazol o sulfuro de selenio tópicos, y nunca terbinafina oral.',
    escalas: [
      { nombre: 'Antifúngico oral por sitio (calculadora disponible)', componentes: 'Sitio · corazón · hígado · riñón · embarazo · interacciones', formula: 'Terbinafina 250 mg al día: 2 semanas en el pie, de 2 a 4 o más en el cuerpo, de 4 a 6 en la cabeza, 6 en uñas de la mano y 12 en las del pie.', interpretacion: 'Con insuficiencia cardiaca se evita el itraconazol. Con depuración menor de 50 mL/min, evitar la terbinafina o reducirla.' },
      { nombre: 'Uña: ¿tópico u oral? (calculadora disponible)', componentes: 'Lámina afectada · matriz · grosor · número de uñas · dermatofitoma', formula: 'Oral si es proximal, afecta más de 50 % o la matriz, mide más de 2 mm, son 3 uñas o más, hay dermatofitoma o falló el tópico por más de 6 meses.', interpretacion: 'Antes de cualquier oral, confirmar el hongo.' },
      { nombre: 'Sospecha de T. indotineae (calculadora disponible)', componentes: 'Falla de terbinafina · extensión · corticoide · viaje · contactos', formula: 'Tiña que no cede con terbinafina bien tomada, sobre todo si es extensa.', interpretacion: 'Identificación molecular y dermatología. No repetir terbinafina a ciegas.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Es hongo? Confirmar', color: '#2e5c7a',
      definicion: 'El paso que más se omite. No todo lo redondo es tiña ni toda uña gruesa es hongo: <strong>la mitad de las uñas enfermas tienen otra causa</strong>.',
      fisiopatologia: 'El hongo vive en la queratina y avanza hacia afuera. Por eso está en el borde y no en el centro de la placa, y en la uña está más cerca de la raíz que de la punta.',
      epidemiologia: 'En la tiña del pie, el ojo clínico solo reconoció de 37 a 47 % de los casos; cuando la diagnosticó, casi siempre acertó.',
      factores_riesgo: ['Uso previo de crema con corticoide', 'Antifúngico reciente, que da falsos negativos', 'Muestra tomada del centro de la placa', 'Uña: tomar solo la punta suelta'],
      clinica: 'Mirar toda la piel, los pies, las manos y las uñas. Una mano con escama y los dos pies afectados es un patrón típico de tiña.',
      criterios_dx: 'Hifas en el examen directo, cultivo positivo o prueba molecular. Es <strong>obligado confirmar antes de un tratamiento oral de la uña</strong>, en la cabeza, y si la lesión es extensa, atípica o no responde.',
      laboratorio: 'Raspar el borde con bisturí romo. En la uña, recortar lo suelto y tomar el polvo de debajo, lo más cerca posible de la parte sana. El directo se lee en el día; el cultivo tarda de 7 a 14 días o más.',
      dx_diferencial: 'Pitiriasis rosada, eccema numular, psoriasis, granuloma anular, lupus cutáneo subagudo, eritema migratorio y sífilis secundaria.',
      tx_medico: 'Tiña localizada y típica del cuerpo: se puede empezar el tópico y revisar. Si no mejora en 2 a 4 semanas, tomar muestra en vez de cambiar de crema.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Placa roja, caliente y dolorosa con fiebre: pensar en celulitis, no en tiña.',
      criterios_tips: 'El directo dice que hay hongo, pero no cuál ni si está vivo.',
      criterios_trasplante: 'Directo negativo con sospecha alta: repetirlo.',
      algoritmo: ['Mirar piel, pies, manos y uñas', 'Preguntar qué cremas ha usado', 'Raspar el borde activo', 'Examen directo', 'Cultivo si es cabeza, uña, extensa o rebelde']
    },
    {
      nombre: 'Tiña del cuerpo y de la ingle', color: '#a8562a',
      definicion: 'Infección de la piel lampiña por dermatofitos. En la ingle respeta por lo general el escroto; si lo afecta, pensar también en <em>Candida</em>.',
      fisiopatologia: 'Llega por contacto con otra persona, un animal, ropa o suelo, o desde los propios pies. Incuba de 1 a 3 semanas.',
      epidemiologia: 'El riesgo a lo largo de la vida es de 10 a 20 %. <em>Trichophyton rubrum</em> es la causa más común, también en México: 71 % de los aislamientos en una serie de la capital.',
      factores_riesgo: ['Calor, humedad y sudor', 'Ropa ajustada y obesidad', 'Perro o gato con lesiones (<em>Microsporum canis</em>)', 'Lucha y otros deportes de contacto (<em>Trichophyton tonsurans</em>)', 'Tiña del pie sin tratar', 'Inmunodepresión'],
      clinica: 'Anillo con borde rojo y escamoso, centro claro y comezón. Varias placas pueden juntarse. Revisar pies y uñas: suelen ser el reservorio.',
      criterios_dx: 'Cuadro típico más examen directo del borde. El cultivo se reserva para lesiones extensas, atípicas o que no ceden.',
      laboratorio: 'Hidróxido de potasio al 10 o 20 %. La lámpara de Wood no ayuda aquí. No se piden análisis de sangre si el tratamiento es tópico.',
      dx_diferencial: 'Pitiriasis rosada, eccema numular, psoriasis, granuloma anular, eritema migratorio. En la ingle: candidosis, psoriasis invertida y eritrasma.',
      tx_medico: 'Ropa holgada, secar bien los pliegues, no compartir toallas y tratar a la vez los pies y a los contactos con lesiones.',
      tx_farmacologico: '<strong>Pocas lesiones</strong>: terbinafina, butenafina, clotrimazol u otro azol tópico, 1 o 2 veces al día, hasta 2 cm por fuera del borde, de 2 a 4 semanas; el consenso de la India sigue 2 semanas más tras la curación. <strong>Nistatina no sirve.</strong> <strong>Extensa, recurrente o con inmunodepresión</strong>: terbinafina 250 mg al día o itraconazol de 100 a 200 mg al día. Las revisiones dan de 2 a 4 semanas; el consenso indio, 4 o más con terbinafina y 3 o más con itraconazol.',
      criterios_uci: 'Pústulas, dolor, secreción o fiebre: infección bacteriana agregada.',
      criterios_tips: 'Un brote de vesículas o pápulas con comezón, lejos de la tiña y al iniciar el tratamiento, puede ser una <strong>reacción a distancia</strong> (dermatofítide). No es alergia al fármaco: se sigue tratando.',
      criterios_trasplante: 'Revisar a las 3 semanas. Si no hay respuesta, buscar la causa antes de cambiar de fármaco.',
      algoritmo: ['Anillo con borde escamoso', 'Examen directo del borde', 'Pocas lesiones: tópico', 'Extensa o rebelde: oral', 'Revisar pies, uñas y contactos', 'Control a las 3 semanas']
    },
    {
      nombre: 'Tiña del pie y de la mano', color: '#8a6a2e',
      definicion: 'La más frecuente en el adulto. Tiene tres formas: entre los dedos, en mocasín y con ampollas.',
      fisiopatologia: 'El calzado cerrado mantiene el pie caliente y húmedo. La mano casi siempre se contagia al rascar los pies: por eso se ve una mano afectada con los dos pies.',
      epidemiologia: 'Cerca de 3 % de la población la tiene y hasta 70 % la tendrá alguna vez. De quienes tienen tiña de la mano, 84 % la tiene también en el pie.',
      factores_riesgo: ['Calzado cerrado y sudor', 'Albercas y vestidores sin sandalias', 'Familiar con tiña', 'Diabetes y enfermedad arterial', 'Inmunodepresión', 'Edad de 16 a 45 años y sexo masculino'],
      clinica: '<strong>Entre los dedos</strong>: maceración y grietas, sobre todo entre el cuarto y el quinto. <strong>Mocasín</strong>: escama seca y fina en toda la planta; pica poco y se confunde con piel seca. <strong>Ampollas</strong>: en el arco, con mucha comezón.',
      criterios_dx: 'Examen directo del borde o del techo de una ampolla. Buscar siempre onicomicosis: van juntas con frecuencia.',
      laboratorio: 'Directo con hidróxido de potasio; cultivo si hay duda, si es grave o si no responde. Con mal olor, erosiones y costra, hay bacterias agregadas, incluidas gramnegativas.',
      dx_diferencial: 'Eccema dishidrótico, dermatitis por contacto, psoriasis plantar, candidosis, eritrasma, queratólisis punteada.',
      tx_medico: 'Secar entre los dedos, calcetín de algodón, alternar y desinfectar el calzado. No andar descalzo en vestidores. Queratolítico (urea, ácido salicílico) en la forma en mocasín.',
      tx_farmacologico: '<strong>Tópico de entrada</strong>: terbinafina 1 semana entre los dedos y 4 semanas en la forma en mocasín; los demás, de 2 a 4 semanas. Terbinafina tópica multiplica por 3,9 la curación frente a placebo. <strong>Oral</strong> si es extensa, crónica, falló el tópico, hay onicomicosis o inmunodepresión: terbinafina 250 mg al día por 2 semanas, itraconazol 200 mg cada 12 horas por 1 semana, o fluconazol 150 mg a la semana de 2 a 6 semanas.',
      criterios_uci: 'Pierna roja, caliente y con fiebre: <strong>celulitis</strong>. La grieta entre los dedos es la puerta de entrada.',
      criterios_tips: 'En quien repite celulitis de la pierna, mirar entre los dedos en cada visita. Tratar la tiña es parte de la prevención.',
      criterios_trasplante: 'Persona con diabetes: exploración diaria del pie y tratamiento temprano.',
      algoritmo: ['Mirar entre los dedos, la planta y las uñas', 'Examen directo', 'Tópico de 1 a 4 semanas', 'Oral si es extensa, hay uña afectada o falló', 'Calzado, calcetines y secado', 'Celulitis: tratar ambas']
    },
    {
      nombre: 'Tiña de la cabeza', color: '#8c2e3a',
      definicion: 'Infección del pelo y del cuero cabelludo. Es de niños de 3 a 7 años, pero también del adulto, sobre todo mujeres, hombres jóvenes que se rasuran en barberías y personas con inmunodepresión.',
      fisiopatologia: 'El hongo invade el pelo por dentro o por fuera y lo rompe. Ahí no llega la crema: por eso <strong>siempre se trata por vía oral</strong>.',
      epidemiologia: 'En México predomina <em>Microsporum canis</em>, de gatos y perros, y aumenta <em>Trichophyton tonsurans</em> en las ciudades, que pasa entre personas y en barberías.',
      factores_riesgo: ['Gato o perro en casa', 'Barbería con máquinas sin desinfectar', 'Deportes de contacto', 'Familiar infectado: puede estarlo más de la mitad de la casa', 'Inmunodepresión'],
      clinica: 'Zona sin pelo <strong>con escama</strong>, pelos rotos a ras de piel o puntos negros, y ganglios. <strong>Querion</strong>: masa blanda, dolorosa y con pus. <strong>Favus</strong>: costras amarillas; deja cicatriz.',
      criterios_dx: 'Examen directo y cultivo de escama y pelos arrancados, no cortados. No hay que esperar el cultivo para empezar si el cuadro es claro.',
      laboratorio: 'Wood verde amarillento confirma <em>Microsporum</em>; negativa no descarta. Enzimas hepáticas si hay riesgo de hepatopatía: al inicio y a las 2 a 4 semanas. Repetir la micología desde la cuarta semana.',
      dx_diferencial: 'Alopecia areata (sin escama), dermatitis seborreica, psoriasis, foliculitis, absceso bacteriano y lupus discoide.',
      tx_medico: 'Champú antifúngico de 2 a 4 semanas, dos veces por semana, 5 minutos o más. No hace falta rapar. Revisar y tratar a convivientes y mascotas. <strong>El querion no se corta ni se drena.</strong>',
      tx_farmacologico: '<strong>Adulto</strong>: terbinafina 250 mg al día de 4 a 6 semanas; itraconazol de 100 a 200 mg al día por 4 semanas, o fluconazol 150 mg a la semana de 4 a 8. <strong>Niño</strong>: si es <em>Trichophyton</em>, terbinafina según peso por 4 semanas; si es <em>Microsporum</em>, itraconazol o griseofulvina.',
      criterios_uci: 'Querion extenso, fiebre o caída de pelo que avanza: dermatología en días, por el riesgo de cicatriz.',
      criterios_tips: 'El querion parece un absceso y se drena por error. Pedir micología antes del bisturí.',
      criterios_trasplante: 'La meta es la <strong>cura micológica</strong>, no solo que se vea mejor. Control cada 2 a 4 semanas hasta que salga negativa.',
      algoritmo: ['Zona sin pelo con escama', 'Wood, directo y cultivo', 'Antifúngico oral más champú', 'Revisar convivientes y mascotas', 'Micología desde la semana 4', 'Suspender con prueba negativa']
    },
    {
      nombre: 'Tiña modificada por corticoide', color: '#5a4a7a',
      definicion: 'Tiña que perdió su aspecto porque se trató con corticoide o con un inhibidor de la calcineurina. También se llama tiña incógnita.',
      fisiopatologia: 'El fármaco quita la inflamación y la comezón, pero el hongo sigue creciendo. Al suspenderlo, la lesión rebrota más grande.',
      factores_riesgo: ['Cremas triples de venta libre: antifúngico, antibiótico y corticoide', 'Diagnóstico previo de «eccema» o «alergia» sin examen directo', 'Uso en la cara, la ingle o los pliegues'],
      clinica: 'Placa mal definida, sin borde ni escama, con pápulas o pústulas, o anillos dentro de anillos. La pista está en la historia: <strong>mejora con la crema y vuelve al dejarla</strong>.',
      criterios_dx: 'Sospecha más examen directo, que suele mostrar muchas hifas. Si ya usa antifúngico y sale negativo, repetir.',
      laboratorio: 'Directo y cultivo antes de cambiar el tratamiento. Si además falló la terbinafina, pedir identificación molecular.',
      dx_diferencial: 'Eccema, rosácea, lupus cutáneo, psoriasis, dermatitis por contacto.',
      tx_medico: 'Suspender el corticoide y avisar que puede empeorar unos días. Revisar qué otras cremas hay en casa.',
      tx_farmacologico: 'Casi siempre <strong>oral</strong>. El consenso de la India propone dosis más altas o más largas: terbinafina 250 mg cada 12 horas por 4 semanas o más, o itraconazol 200 mg al día por 4 semanas o más. <strong>No usar combinaciones con corticoide</strong>, ni para la comezón.',
      criterios_uci: 'Estrías, piel adelgazada o datos de exceso de corticoide si el uso fue largo y extenso.',
      criterios_tips: 'Ante un «eccema» que no cede, raspar antes de subir la potencia del corticoide.',
      criterios_trasplante: 'Seguir 4 semanas después de curar: recae con frecuencia.',
      algoritmo: ['Placa rara que usó corticoide', 'Suspender la crema', 'Examen directo y cultivo', 'Antifúngico oral', 'Control a las 3 semanas y 4 después de curar']
    },
    {
      nombre: 'Granuloma de Majocchi', color: '#8c2e3a',
      definicion: 'Tiña que baja por el folículo y se rompe hacia la dermis. Ya no es superficial.',
      fisiopatologia: 'El rasurado, la fricción o un corticoide potente permiten que el hongo entre al folículo. Alrededor se forma un granuloma.',
      factores_riesgo: ['Rasurado y otros traumas de la piel', 'Oclusión del folículo', 'Corticoide tópico sobre una tiña', 'Trasplante y otra inmunodepresión', 'Tiña del pie sin tratar'],
      clinica: 'Pápulas, pústulas o nódulos alrededor de los folículos, en la cara o las extremidades. Con inmunodepresión hay más nódulos y abscesos.',
      criterios_dx: 'Sospecharlo si hay nódulos o pústulas foliculares en una tiña que no cede con crema. Se confirma con biopsia: hongos en el folículo y granuloma.',
      laboratorio: 'El raspado puede ser negativo, porque el hongo está profundo. Mandar la biopsia a patología, con tinción de ácido peryódico de Schiff, y también a cultivo de hongos.',
      dx_diferencial: 'Foliculitis bacteriana, vasculitis, esporotricosis, infección por micobacterias y otras micosis profundas en inmunodepresión.',
      tx_medico: 'Suspender el corticoide tópico y el rasurado de la zona. Comentar con dermatología.',
      tx_farmacologico: 'La crema no llega: requiere <strong>antifúngico oral</strong>, como terbinafina o itraconazol, por más tiempo que en una tiña común y hasta la resolución clínica.',
      criterios_uci: 'Nódulos que se diseminan, fiebre o úlceras en una persona con inmunodepresión: hospital y descartar una micosis profunda.',
      criterios_tips: 'Una «foliculitis» de la pierna que no responde a antibiótico merece un examen micológico.',
      criterios_trasplante: 'Seguimiento hasta que desaparezcan los nódulos, no solo la escama.',
      algoritmo: ['Nódulos foliculares sobre una tiña', 'Biopsia con cultivo', 'Suspender corticoide', 'Antifúngico oral', 'Dermatología']
    },
    {
      nombre: 'Tiña que no responde', color: '#a8562a',
      definicion: '<strong>Crónica</strong>: dura 6 meses o más. <strong>Recurrente</strong>: vuelve después de 4 semanas de terminar un tratamiento que la curó. <strong>Que falle el tratamiento no equivale a resistencia.</strong>',
      fisiopatologia: 'Las causas habituales son otras: diagnóstico equivocado, corticoide, dosis o tiempo cortos, uñas o pies sin tratar y reinfección en casa. La resistencia verdadera es una mutación que cambia la enzima sobre la que actúa la terbinafina.',
      factores_riesgo: ['Tratamiento suspendido al primer alivio', 'Contactos con lesiones sin tratar', 'Onicomicosis no vista', 'Cremas con corticoide', 'Itraconazol tomado en ayunas'],
      clinica: 'Preguntar qué tomó, cuánto tiempo y cómo. Explorar desnuda toda la piel, los pies y las uñas. Preguntar quién más se rasca en casa.',
      criterios_dx: 'Sin respuesta a las 3 semanas de un tratamiento bien tomado. Primero repetir el examen directo; después, cultivo con identificación.',
      laboratorio: 'Directo y cultivo. Identificación molecular si falló una terbinafina adecuada. Glucosa y prueba de VIH si la infección es extensa o inusual.',
      dx_diferencial: 'Psoriasis, eccema, lupus subagudo, linfoma cutáneo. Ante la duda, biopsia.',
      tx_medico: 'Corregir la causa antes de escalar. Tratar el mismo día a todos los contactos con lesiones. No dar dos tópicos a la vez.',
      tx_farmacologico: 'Si el diagnóstico es firme: terbinafina 250 mg cada 12 horas por 4 semanas o más, o cambiar a itraconazol 200 mg al día por 4 semanas o más, después de una comida o con una bebida ácida. Con sospecha de resistencia a terbinafina, no repetirla.',
      criterios_uci: 'Inmunodepresión con lesiones profundas o que se diseminan.',
      criterios_tips: 'Cambiar de antifúngico sin revisar lo anterior suele repetir el fracaso.',
      criterios_trasplante: 'Dermatología si no mejora en 4 a 8 semanas.',
      algoritmo: ['¿Es tiña? Repetir el directo', '¿Tomó dosis y tiempo correctos?', '¿Corticoide, uñas o contactos?', 'Corregir', 'Si persiste: identificar el hongo']
    },
    {
      nombre: 'Trichophyton indotineae', color: '#8c2e3a',
      definicion: 'Dermatofito emergente que da tiñas extensas y suele resistir la terbinafina. Nació en el sur de Asia y ya se ha descrito en muchos países.',
      fisiopatologia: 'Mutaciones del gen de la escualeno epoxidasa impiden que actúe la terbinafina. Pasa de persona a persona, también por contacto sexual y por la ropa.',
      epidemiologia: 'En casos confirmados, <strong>85,3 % resistía a la terbinafina</strong>. En Latinoamérica hay tres casos publicados: uno en Argentina, en alguien que vivió 18 meses en Tulum, y dos en Brasil. México no tiene una serie propia: eso indica que no se ha buscado, no que no exista.',
      factores_riesgo: ['Falla de una terbinafina bien tomada', 'Lesiones extensas o en varios sitios', 'Uso de corticoide tópico', 'Viaje o residencia en el sur de Asia', 'Contacto con lesiones parecidas'],
      clinica: 'Placas grandes, inflamadas y con mucha comezón en ingle, glúteos, tronco o cara. Recaen al suspender.',
      criterios_dx: 'El cultivo no lo distingue. Se confirma con <strong>secuenciación o una prueba molecular específica</strong>. En la práctica, mandar la muestra a un laboratorio de referencia.',
      laboratorio: 'Pedir sensibilidad a terbinafina e itraconazol si está disponible. Todavía no hay puntos de corte clínicos, así que el valor orienta y no decide solo.',
      dx_diferencial: 'Tiña modificada por corticoide, tiña por otro dermatofito mal tratada, psoriasis y eccema.',
      tx_medico: 'Lavar ropa y sábanas a 60 °C o más, no compartir toallas y revisar convivientes y parejas. Evaluar a las 2 a 4 semanas.',
      tx_farmacologico: '<strong>Itraconazol</strong> de 100 a 200 mg al día por 8 semanas o más; en recaída, 400 mg al día de 4 a 8 semanas con vigilancia. Terbinafina solo si se demuestra sensible. No confiar en griseofulvina ni fluconazol. Posaconazol, solo por especialista. Es opinión de expertos.',
      criterios_uci: 'Rara vez grave. Preocupa la infección bacteriana agregada y la toxicidad de tratamientos largos.',
      criterios_tips: 'También se ha descrito resistencia al itraconazol: si no mejora, no basta con alargarlo.',
      criterios_trasplante: 'Meta: cura clínica y micológica. Dermatología desde la sospecha, o a las 4 a 8 semanas sin mejoría.',
      algoritmo: ['Falla con terbinafina adecuada', 'Repetir directo y cultivo', 'Identificación molecular', 'Itraconazol y dermatología', 'Contactos y ropa', 'Control a las 2 a 4 semanas']
    },
    {
      nombre: 'Onicomicosis: reconocerla', color: '#2e5c7a', figura: 'patrones-una',
      definicion: 'Infección de la uña por hongos. Explica cerca de la mitad de las uñas enfermas: <strong>la otra mitad no necesita antifúngico</strong>.',
      fisiopatologia: 'La forma habitual entra por la punta y avanza hacia la raíz, casi siempre desde una tiña del pie. La proximal entra por la cutícula.',
      epidemiologia: 'La distal y lateral representa de 58 a 85 %.',
      factores_riesgo: ['Tiña del pie', 'Edad avanzada', 'Diabetes y enfermedad arterial', 'Inmunodepresión', 'Psoriasis', 'Trauma y calzado apretado'],
      clinica: 'Material grueso debajo de la uña, color amarillo o naranja y uña despegada. <strong>Blanca superficial</strong>: manchas como gis que se raspan. <strong>Proximal</strong>: blanco junto a la cutícula; obliga a pensar en VIH u otra inmunodepresión.',
      criterios_dx: 'Aspecto compatible <strong>más una prueba positiva</strong>: directo, cultivo, molecular o histología. No dar un oral de 3 meses por el aspecto.',
      laboratorio: 'Recortar lo suelto y tomar el polvo de debajo, cerca del borde sano. Directo más cultivo; si son negativos y la sospecha sigue, histología o prueba molecular. Un moho en el cultivo puede ser contaminante: repetir antes de tratarlo.',
      dx_diferencial: 'Psoriasis (hoyuelos, mancha color salmón), trauma repetido, liquen plano, uña gruesa del adulto mayor. Banda negra: descartar <strong>melanoma</strong>.',
      tx_medico: 'Medir con foto cuánta uña está afectada y cuántas uñas son. Buscar y tratar la tiña del pie.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Dolor, pus o úlcera junto a la uña en una persona con diabetes: atención el mismo día.',
      criterios_tips: 'Psoriasis y hongo pueden coincidir en la misma uña. La prueba resuelve la duda.',
      criterios_trasplante: 'Dermatología si la prueba es negativa dos veces, hay banda pigmentada o una sola uña muy alterada sin explicación.',
      algoritmo: ['Uña gruesa, amarilla o despegada', 'Buscar psoriasis, trauma y banda negra', 'Directo y cultivo', 'Negativo con sospecha: histología o molecular', 'Positivo: elegir vía']
    },
    {
      nombre: 'Onicomicosis: tratamiento', color: '#3f6b52',
      definicion: 'Tarda: la uña del pie se renueva en 12 a 18 meses y la de la mano en 4 a 6. El fármaco termina mucho antes de que la uña se vea sana.',
      fisiopatologia: 'La terbinafina y el itraconazol se quedan en la uña semanas después de la última dosis. La laca atraviesa mal una uña gruesa.',
      epidemiologia: 'Con terbinafina en el pie, 70 % logra cura micológica y 38 % cura clínica. Entre 20 y 25 % no cura. Recae de 10 a 53 %, casi todo en los primeros 2 años.',
      factores_riesgo: ['Más de 50 % de la uña o la matriz', 'Grosor mayor de 2 mm', 'Dermatofitoma: banda o mancha amarilla compacta', 'Diabetes, enfermedad arterial', 'Tiña del pie sin tratar'],
      clinica: 'Preguntar qué espera: estética, dolor o prevención de heridas. No tratar también es una opción en una persona frágil sin molestias.',
      criterios_dx: '<strong>Oral</strong>: proximal, más de 50 % de la uña, matriz, más de 2 mm, 3 uñas o más, dermatofitoma o falla de un tópico por más de 6 meses. <strong>Tópico</strong>: menos de 50 % sin matriz, blanca superficial, o si el oral está contraindicado.',
      laboratorio: 'Enzimas hepáticas antes del itraconazol a todos, y antes de la terbinafina si se sospecha hepatopatía. Suspender si suben más de 3 veces. Una uña fea con micología negativa está curada del hongo.',
      dx_diferencial: 'Si no crece uña sana a los 6 meses: diagnóstico equivocado, trauma, psoriasis, moho no dermatofito o resistencia.',
      tx_medico: 'Limar o desbridar la uña gruesa, tratar los pies y cambiar o desinfectar el calzado.',
      tx_farmacologico: '<strong>Primera línea</strong>: terbinafina 250 mg al día, 6 semanas en la mano y 12 en el pie. <strong>Itraconazol</strong>: 200 mg al día por 6 o 12 semanas, o 200 mg cada 12 horas una semana al mes, de 2 a 3 meses en la mano y de 3 a 4 en el pie. <strong>Fluconazol</strong>: 150 a 300 mg a la semana, 6 o 12 meses. <strong>Lacas</strong>: ciclopirox al 8 % diario o amorolfina al 5 % semanal, de 6 a 12 meses. Oral más laca cura más que solo oral.',
      criterios_uci: 'Ictericia, orina oscura, comezón o cansancio intenso con terbinafina: suspender y pedir enzimas hepáticas.',
      criterios_tips: 'Avisar desde el inicio: hasta 10 % queda con la uña alterada aunque el hongo se haya ido.',
      criterios_trasplante: 'Valorar el crecimiento de uña sana cada 3 meses. Para no recaer: calcetines a 60 °C, calzado tratado y familia revisada.',
      algoritmo: ['Hongo confirmado', '¿Más de 50 %, matriz, 3 uñas o proximal?', 'Sí: terbinafina 12 semanas en el pie', 'No: laca de 6 a 12 meses', 'Tratar pies y calzado', 'Valorar el crecimiento sano']
    },
    {
      nombre: 'Onicomicosis en situaciones especiales', color: '#5a4a7a',
      definicion: 'La uña es la misma. Cambia el riesgo del fármaco.',
      fisiopatologia: 'La terbinafina se elimina en parte por el riñón y frena la enzima CYP2D6. El itraconazol frena la CYP3A4 y resta fuerza al corazón.',
      epidemiologia: 'En la persona con diabetes la onicomicosis es de 2,5 a 2,8 veces más frecuente.',
      factores_riesgo: ['Edad avanzada con muchos fármacos', 'Diabetes', 'Insuficiencia cardiaca', 'Hepatopatía crónica', 'Enfermedad renal', 'Embarazo y lactancia', 'Psoriasis'],
      clinica: 'Antes de recetar, cinco preguntas: corazón, hígado, riñón, embarazo y lista de medicamentos.',
      criterios_dx: 'Igual que en cualquier persona: confirmar el hongo. Aquí pesa más, porque el riesgo del oral es mayor.',
      laboratorio: 'Creatinina con depuración estimada si es mayor o tiene enfermedad renal. Enzimas hepáticas si hay hepatopatía. Glucosa si la infección es extensa.',
      dx_diferencial: 'Uña gruesa por edad o por mala circulación, que no mejora con antifúngico.',
      tx_medico: 'Desbridar y usar laca es una estrategia válida cuando el oral no conviene. En diabetes: cuidado diario del pie y podología.',
      tx_farmacologico: '<strong>Diabetes</strong>: terbinafina, más laca y desbridamiento. <strong>Insuficiencia cardiaca</strong>: laca, o terbinafina; <strong>itraconazol contraindicado</strong>. <strong>Enfermedad renal</strong>: laca de preferencia; con depuración menor de 50 mL/min, evitar la terbinafina o dar la mitad. <strong>Hepatopatía crónica</strong>: laca. <strong>Embarazo y lactancia</strong>: ciclopirox tópico o esperar; evitar los orales. <strong>Psoriasis</strong>: se prefiere itraconazol, porque la terbinafina puede encender el brote. <strong>Inmunodepresión</strong>: terbinafina, sin desbridar si hay riesgo de heridas.',
      criterios_uci: 'Disnea o edema nuevo con itraconazol: suspender y valorar el corazón.',
      criterios_tips: 'La terbinafina sube los niveles de tricíclicos, algunos inhibidores de la recaptura de serotonina y betabloqueadores. El itraconazol interactúa con muchos más: revisar la lista completa.',
      criterios_trasplante: 'Persona mayor: empezar con tópico es razonable. Con enfermedad arterial, el tratamiento suele ser más largo.',
      algoritmo: ['Confirmar el hongo', 'Corazón, hígado, riñón, embarazo', 'Revisar interacciones', 'Elegir el oral compatible o la laca', 'Desbridar y cuidar el pie']
    },
    {
      nombre: 'Pitiriasis versicolor', color: '#a8562a',
      definicion: 'Manchas claras u oscuras con escama fina, por <em>Malassezia</em>. <strong>No es tiña y no se contagia.</strong>',
      fisiopatologia: 'La levadura vive en la piel de casi todos. Con calor, sudor y grasa pasa a formar hifas y altera el pigmento.',
      epidemiologia: 'En climas tropicales llega a 40 o 50 % de la población. Sin prevención recae hasta 80 % en 2 años.',
      factores_riesgo: ['Clima cálido y húmedo', 'Adolescencia y juventud', 'Sudor abundante y piel grasa', 'Aceites en la piel', 'Inmunodepresión y corticoides', 'Predisposición familiar'],
      clinica: 'Manchas ovales en tronco, cuello y brazos, que se juntan. Casi no pican. La escama aparece al estirar o raspar la piel.',
      criterios_dx: 'Aspecto más examen directo: hifas cortas y levaduras redondas, la imagen de «espagueti con albóndigas».',
      laboratorio: 'El cultivo no sirve, porque el hongo es habitual en la piel. Wood brilla amarillo o cobrizo solo en cerca de un tercio.',
      dx_diferencial: 'Vitíligo (blanco nítido, sin escama), pitiriasis alba, pitiriasis rosada, hipopigmentación tras inflamación, sífilis secundaria y <strong>lepra</strong> si la mancha perdió sensibilidad.',
      tx_medico: 'Explicar que el color tarda <strong>semanas o meses</strong> en volver. Si ya no hay escama, no hace falta repetir el tratamiento.',
      tx_farmacologico: '<strong>Tópico de entrada</strong>: champú de ketoconazol al 2 %, una vez al día por 3 días; sulfuro de selenio al 2,5 %, 10 minutos al día por 2 semanas; o ketoconazol en crema por 2 semanas. Incluir el cuero cabelludo. <strong>Oral</strong> si es extensa o recae: itraconazol 200 mg al día de 5 a 7 días, o fluconazol 300 mg a la semana por 2 semanas. <strong>Terbinafina y griseofulvina orales no funcionan.</strong> Ketoconazol oral no se usa: daña el hígado.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En el embarazo: ciclopirox o clotrimazol tópicos.',
      criterios_trasplante: 'Si recae mucho: champú una vez al mes en la temporada de calor, o itraconazol 200 mg cada 12 horas <strong>un solo día al mes</strong> por 6 meses. En un ensayo, 88 % siguió libre frente a 57 % con placebo.',
      algoritmo: ['Mancha con escama que aparece al raspar', '¿Siente bien? Si no, estudiar lepra', 'Examen directo', 'Champú o crema', 'Oral si es extensa', 'Prevención mensual si recae']
    },
    {
      nombre: 'Antifúngicos orales: seguridad', color: '#8c2e3a',
      definicion: 'Tres fármacos cubren casi todo: terbinafina, itraconazol y fluconazol. El <strong>ketoconazol oral ya no se usa</strong> en estas infecciones.',
      fisiopatologia: 'La terbinafina frena la escualeno epoxidasa y mata al dermatofito. Los azoles frenan un paso posterior y detienen su crecimiento.',
      factores_riesgo: ['Hepatopatía', 'Insuficiencia cardiaca, para el itraconazol', 'Depuración menor de 50 mL/min, para la terbinafina', 'Intervalo QT largo, para el fluconazol', 'Polifarmacia'],
      clinica: 'Terbinafina: cefalea, náusea y <strong>pérdida del gusto</strong>. Itraconazol: edema, presión alta, potasio bajo. Fluconazol: náusea y cefalea. Todos: exantema y daño hepático.',
      criterios_dx: 'Sospechar daño hepático con ictericia, coluria, comezón o cansancio, sobre todo a las <strong>4 a 6 semanas de terbinafina</strong>.',
      laboratorio: 'Itraconazol: enzimas hepáticas basales a todos. Terbinafina: basales si hay sospecha de hepatopatía; la ficha canadiense las pide a todos, y otra vez a las 4 a 6 semanas. Suspender si suben más de 3 veces.',
      dx_diferencial: 'Hepatitis viral, alcohol, otro medicamento.',
      tx_medico: 'Revisar la lista de medicamentos antes de recetar. Dar por escrito cuándo suspender.',
      tx_farmacologico: '<strong>Terbinafina</strong>: inhibe la CYP2D6 (tricíclicos, algunos antidepresivos, betabloqueadores). <strong>Itraconazol</strong>: inhibe con fuerza la CYP3A4; contraindicado en insuficiencia cardiaca; tomarlo después de comer. <strong>Fluconazol</strong>: segunda línea, con interacciones frecuentes y riesgo de QT largo.',
      criterios_uci: 'Ictericia, erupción con ampollas o mucosas, disnea: suspender y urgencias.',
      criterios_tips: 'Para una tiña pequeña del cuerpo, la crema cura igual sin estos riesgos.',
      criterios_trasplante: 'Tratamiento de más de 4 semanas: cita intermedia para síntomas, adherencia e interacciones.',
      algoritmo: ['¿De verdad hace falta el oral?', 'Corazón, hígado, riñón, embarazo', 'Interacciones', 'Enzimas según el fármaco', 'Señales de alarma por escrito']
    },
    {
      nombre: 'Micosis superficiales y VIH', color: '#5a4a7a',
      definicion: 'En la persona con VIH son más extensas, atípicas y recurrentes. A veces son <strong>el primer signo</strong> de la infección.',
      fisiopatologia: 'La inmunidad celular contiene al dermatofito. Al caer los CD4, el hongo se extiende y entra por sitios poco habituales.',
      epidemiologia: 'La onicomicosis afecta de 15 a 40 %, unas cuatro veces más que en la población general. En una revisión, 52 % de quienes tenían conteo estaba por debajo de 200 CD4.',
      factores_riesgo: ['CD4 bajos', 'Carga viral sin control', 'Uso repetido de fluconazol'],
      clinica: '<strong>Onicomicosis proximal</strong>, blanca cerca de la cutícula. Afección de manos y pies a la vez. Tiña extensa con poca inflamación. Buscar también candidosis oral.',
      criterios_dx: 'Directo y cultivo siempre: hay más levaduras y mohos no dermatofitos. Una onicomicosis proximal o de las cuatro extremidades sin causa: <strong>ofrecer prueba de VIH</strong>.',
      laboratorio: 'Prueba de VIH; si vive con VIH, CD4 y carga viral. Con nódulos o úlceras, biopsia con cultivo de hongos y micobacterias.',
      dx_diferencial: 'Dermatitis seborreica, psoriasis, sífilis secundaria e histoplasmosis cutánea.',
      tx_medico: 'El tratamiento antirretroviral reduce la onicomicosis y a veces la resuelve sola.',
      tx_farmacologico: 'No hay una guía propia. Terbinafina oral es la base contra dermatofitos, a las dosis habituales. Revisar interacciones con los antirretrovirales antes de cualquier oral.',
      criterios_uci: 'Lesiones que se ulceran, fiebre o pérdida de peso: buscar una micosis diseminada.',
      criterios_tips: 'También se ve con CD4 altos: el conteo normal no la descarta.',
      criterios_trasplante: 'Infectología y dermatología si es profunda, recae o aparece un hongo poco común.',
      algoritmo: ['Uña proximal, extensa o atípica', 'Ofrecer prueba de VIH', 'Directo y cultivo', 'Antirretroviral y antifúngico', 'Revisar interacciones']
    },
    {
      nombre: 'Contagio, casa y recaída', color: '#3f6b52',
      definicion: 'Muchas recaídas son <strong>reinfecciones</strong>: la uña, el zapato, el gato o la persona de al lado.',
      fisiopatologia: 'Las esporas sobreviven en ropa, calzado y superficies. Se detectó <em>Trichophyton</em> en el calzado de 47 % de personas con tiña del pie.',
      factores_riesgo: ['Toallas, ropa y calzado compartidos', 'Convivientes con lesiones', 'Mascotas con zonas sin pelo', 'Uñas sin tratar', 'Lucha y otros deportes de contacto'],
      clinica: 'Preguntar por casa, pareja, mascotas, gimnasio y barbería. Explorar a quien vive con el paciente si tiene comezón.',
      criterios_dx: 'Recaída a las pocas semanas de curar con un esquema correcto: buscar un reservorio antes que resistencia.',
      laboratorio: 'Muestra de los contactos con lesiones. En la tiña de la cabeza, revisar también a quien no tiene síntomas. Mascota sospechosa: veterinario.',
      dx_diferencial: 'Resistencia, tratamiento corto o diagnóstico equivocado.',
      tx_medico: 'Ropa, toallas y sábanas a <strong>60 °C</strong>, y secarlas al sol del revés. No compartirlas. Sandalias en regaderas públicas. Tirar o desinfectar el calzado viejo. Deporte de contacto: esperar a la valoración médica.',
      tx_farmacologico: 'Tratar <strong>a la vez</strong> a todos los que tengan lesiones. Sin lesiones no se da antifúngico preventivo; la excepción es la tiña de la cabeza: champú antifúngico a los convivientes por 4 semanas. Tras curar una onicomicosis, la amorolfina cada 2 semanas puede evitar recaídas.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El niño con tiña de la cabeza puede volver a la escuela una vez iniciado el tratamiento. Con una especie que pasa entre personas, se puede esperar una semana.',
      criterios_trasplante: 'Control 4 semanas después de curar la tiña. En la uña, vigilar 2 años.',
      algoritmo: ['Tratar uñas y pies', 'Revisar convivientes y mascotas', 'Lavar a 60 °C', 'Calzado', 'Control a las 4 semanas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Son infecciones de consulta. En la persona hospitalizada importan por tres motivos: la grieta que inicia una celulitis, la uña que delata una inmunodepresión y el antifúngico que choca con otro fármaco.',
    parametros: [
      'Mirar entre los dedos de los pies en toda celulitis de la pierna',
      'Revisar las uñas en la persona con diabetes',
      'Extensión de las placas, con foto y fecha',
      'Cremas en uso, sobre todo con corticoide',
      'Interacciones del antifúngico con los fármacos nuevos',
      'Ictericia, exantema, edema o disnea',
      'Resultado del cultivo, que llega semanas después'
    ],
    criterios_uci_general: 'Estas micosis no llevan por sí mismas a cuidados intensivos. Lo que alarma es otra cosa: celulitis con sepsis, lesiones profundas en inmunodepresión, daño hepático o insuficiencia cardiaca por el fármaco.',
    criterios_tips_general: 'Al alta: nombre del antifúngico, cuántas semanas, cuándo revisar y qué síntomas obligan a suspender. Dejar claro quién recoge el cultivo.',
    criterios_trasplante_general: 'Dermatología: cabeza con querion, uña con banda negra, falla de terbinafina, sospecha de <em>Trichophyton indotineae</em> y lesión profunda.',
    prevencion: '<strong>Pies</strong>: secar entre los dedos, calcetín de algodón, sandalias en regaderas públicas. <strong>Casa</strong>: no compartir toallas, ropa ni calzado; lavar a 60 °C. <strong>Mascotas</strong>: veterinario si tienen zonas sin pelo. <strong>Cremas</strong>: no usar combinaciones con corticoide sin diagnóstico. <strong>Pitiriasis versicolor</strong>: champú mensual en la temporada de calor si recae.'
  }
};

export const compCites = {
  '¿Es hongo? Confirmar': { definicion: [5], epidemiologia: [14], criterios_dx: [5, 7], laboratorio: [1, 7], dx_diferencial: [1], criterios_tips: [14], criterios_trasplante: [14] },
  'Tiña del cuerpo y de la ingle': { fisiopatologia: [1], epidemiologia: [1, 13], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [2], tx_farmacologico: [1, 2], criterios_tips: [1], criterios_trasplante: [2] },
  'Tiña del pie y de la mano': { definicion: [14], fisiopatologia: [14], epidemiologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], laboratorio: [14], dx_diferencial: [14], tx_medico: [14], tx_farmacologico: [4, 14], criterios_uci: [14] },
  'Tiña de la cabeza': { definicion: [3], epidemiologia: [15], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Tiña modificada por corticoide': { definicion: [1, 2], clinica: [1, 14], criterios_dx: [1, 14], laboratorio: [2, 11], tx_farmacologico: [2], criterios_trasplante: [2] },
  'Granuloma de Majocchi': { definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [2], laboratorio: [2], tx_farmacologico: [1, 2] },
  'Tiña que no responde': { definicion: [2], criterios_dx: [2], laboratorio: [2, 11], tx_medico: [2], tx_farmacologico: [2], criterios_trasplante: [11] },
  'Trichophyton indotineae': { definicion: [11, 12], fisiopatologia: [12], epidemiologia: [12], factores_riesgo: [11, 12], criterios_dx: [11, 12], laboratorio: [11], tx_medico: [11], tx_farmacologico: [11], criterios_tips: [11, 12], criterios_trasplante: [11] },
  'Onicomicosis: reconocerla': { definicion: [5], epidemiologia: [5], factores_riesgo: [5, 6], clinica: [5, 7], criterios_dx: [5, 7], laboratorio: [7], dx_diferencial: [7] },
  'Onicomicosis: tratamiento': { definicion: [5, 7], epidemiologia: [5], factores_riesgo: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5], criterios_uci: [5], criterios_tips: [7], criterios_trasplante: [5, 7] },
  'Onicomicosis en situaciones especiales': { epidemiologia: [6], criterios_dx: [5], laboratorio: [6], tx_medico: [6], tx_farmacologico: [5, 6], criterios_tips: [5], criterios_trasplante: [6] },
  'Pitiriasis versicolor': { definicion: [9], fisiopatologia: [8, 9], epidemiologia: [9], factores_riesgo: [8, 9], clinica: [9], criterios_dx: [8, 9], laboratorio: [8, 9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [8, 9, 10], criterios_tips: [8], criterios_trasplante: [9, 10] },
  'Antifúngicos orales: seguridad': { definicion: [1, 14], factores_riesgo: [5, 6, 14], clinica: [14], criterios_dx: [5], laboratorio: [5, 11], tx_farmacologico: [5, 14] },
  'Micosis superficiales y VIH': { definicion: [16], epidemiologia: [16], clinica: [16], criterios_dx: [16], laboratorio: [16], tx_medico: [16], tx_farmacologico: [6, 16], criterios_tips: [16] },
  'Contagio, casa y recaída': { fisiopatologia: [14], factores_riesgo: [1, 14], criterios_dx: [2], laboratorio: [3], tx_medico: [2, 14], tx_farmacologico: [2, 3, 5], criterios_tips: [3], criterios_trasplante: [2, 5] }
};

export const estigmasTitulo = 'Pistas en la exploración';
export const estigmas = [
  { s: 'Anillo con borde escamoso y centro claro', p: 'Tiña del cuerpo', desc: 'Raspar el borde, no el centro.' },
  { s: 'Una mano y los dos pies con escama', p: 'Tiña de mano y pie', desc: 'El eccema suele afectar ambas manos.' },
  { s: 'Zona sin pelo, con escama y pelos rotos', p: 'Tiña de la cabeza', desc: 'Oral, no crema.' },
  { s: 'Masa blanda con pus en el cuero cabelludo de un niño', p: 'Querion', desc: 'No drenar.' },
  { s: 'Blanco junto a la cutícula', p: 'Onicomicosis proximal', desc: 'Ofrecer prueba de VIH.' },
  { s: '«Eccema» que mejora con crema y vuelve más grande', p: 'Tiña modificada por corticoide', desc: 'Suspender y raspar.' },
  { s: 'Mancha clara que descama al estirarla', p: 'Pitiriasis versicolor', desc: 'La terbinafina oral no sirve.' },
  { s: 'Banda negra a lo largo de una uña', p: 'Descartar melanoma', desc: 'Dermatología antes que antifúngico.' }
];

export const escalaRefs = {
  'Antifúngico oral por sitio (calculadora disponible)': [2, 3, 5, 14],
  'Uña: ¿tópico u oral? (calculadora disponible)': [5],
  'Sospecha de T. indotineae (calculadora disponible)': [11, 12]
};
export const escalaCalc = {
  'Antifúngico oral por sitio (calculadora disponible)': 'micosisOral',
  'Uña: ¿tópico u oral? (calculadora disponible)': 'onicomicosisVia',
  'Sospecha de T. indotineae (calculadora disponible)': 'indotineaeSospecha'
};

export const compGroups = [
  { title: 'Antes de tratar', items: ['¿Es hongo? Confirmar'] },
  { title: 'Tiña por sitio', items: ['Tiña del cuerpo y de la ingle', 'Tiña del pie y de la mano', 'Tiña de la cabeza'] },
  { title: 'Tiña difícil', items: ['Tiña modificada por corticoide', 'Granuloma de Majocchi', 'Tiña que no responde', 'Trichophyton indotineae'] },
  { title: 'Uñas', items: ['Onicomicosis: reconocerla', 'Onicomicosis: tratamiento', 'Onicomicosis en situaciones especiales'] },
  { title: 'Pitiriasis versicolor', items: ['Pitiriasis versicolor'] },
  { title: 'Seguridad y prevención', items: ['Antifúngicos orales: seguridad', 'Micosis superficiales y VIH', 'Contagio, casa y recaída'] }
];

export const complicacionesIntro = 'Quince fichas: confirmar el hongo, la tiña por sitio, la que no cede, la uña, la pitiriasis versicolor y la seguridad de los antifúngicos orales.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la cabecera',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La persona hospitalizada',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Raspar el borde y mirar al microscopio tarda minutos y evita meses de tratamiento equivocado. Antes, una pregunta: ¿qué crema se ha puesto?';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Confirmar el hongo' },
  { id: 'clasificacion', label: 'Elegir la vía' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Hospital y casa' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Sospecha de hongo en piel, pelo o uña', color: '#4a6b3a', target: 'definicion' },
  branches: [
    { title: 'Piel lampiña', sub: 'Examen directo del borde', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Pocas lesiones', sub: 'Tópico', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Extensa o rebelde', sub: 'Oral; revisar corticoide y contactos', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Pelo y uña', sub: 'La crema no llega', color: '#2e5c7a', target: 'clasificacion', leaves: [
      { title: 'Cabeza', sub: 'Siempre oral más champú', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Uña', sub: 'Confirmar; oral si es extensa', color: '#2e5c7a', target: 'complicaciones' }
    ] },
    { title: 'Manchas con escama fina', sub: 'Pitiriasis versicolor', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Champú o crema', sub: 'De entrada', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Sin terbinafina oral', sub: 'No funciona', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 5, 7, 11], no_invasivos: [1, 3, 9], imagen: [7] };
export const clasificacionCite = [1, 3, 5, 9];
export const seguimientoCite = [2, 5, 14];
export const figurasDefinicion = ['raspar-borde'];
export const figurasClasificacion = ['duracion-sitio'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', NARANJA = '#a8562a', HONGO = '#c9a227';
const fila = (y, t, s, a, b, color) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="6" y="${y}" width="8" height="54" rx="4" fill="${color}"/>
  <text x="24" y="${y + 23}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="24" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="206" y="${y + 23}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text>
  <text x="206" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${b}</text>`;
// Uña vista de frente: dedo, lámina con la punta arriba y cutícula abajo; `mancha` pinta el hongo dentro de la lámina.
const una = (x, y, id, mancha, t, s1, s2) => `
  <clipPath id="una-${id}"><path d="M${x + 24} ${y + 92} V${y + 34} Q${x + 24} ${y + 14} ${x + 55} ${y + 14} Q${x + 86} ${y + 14} ${x + 86} ${y + 34} V${y + 92} Q${x + 55} ${y + 106} ${x + 24} ${y + 92} Z"/></clipPath>
  <path d="M${x + 8} ${y + 132} V${y + 44} Q${x + 8} ${y + 2} ${x + 55} ${y + 2} Q${x + 102} ${y + 2} ${x + 102} ${y + 44} V${y + 132}" fill="none" stroke="var(--ink-dim)" stroke-width="1.6"/>
  <g clip-path="url(#una-${id})"><rect x="${x + 20}" y="${y + 10}" width="70" height="100" fill="var(--panel)"/>${mancha}</g>
  <path d="M${x + 24} ${y + 92} V${y + 34} Q${x + 24} ${y + 14} ${x + 55} ${y + 14} Q${x + 86} ${y + 14} ${x + 86} ${y + 34} V${y + 92} Q${x + 55} ${y + 106} ${x + 24} ${y + 92} Z" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="${x + 116}" y="${y + 40}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + 116}" y="${y + 62}" font-size="13" fill="var(--ink-dim)">${s1}</text>
  <text x="${x + 116}" y="${y + 80}" font-size="13" fill="var(--ink-dim)">${s2}</text>`;

export const figuras = {
  'raspar-borde': {
    titulo: 'Dónde raspar y qué se ve',
    fuente: 'Leung 2020 y 2022 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="rb-title rb-desc">
      <title id="rb-title">Dónde raspar y qué se ve</title>
      <desc id="rb-desc">En la tiña el hongo está en el borde activo y escamoso, y ahí se raspa. Al microscopio se ven hifas largas, ramificadas y con tabiques. En la pitiriasis versicolor se ven hifas cortas con levaduras redondas.</desc>
      <circle cx="112" cy="90" r="66" fill="none" stroke="${NARANJA}" stroke-width="16" opacity=".8"/>
      <circle cx="112" cy="90" r="75" fill="none" stroke="var(--ink-dim)" stroke-width="2" stroke-dasharray="4 5"/>
      <text x="112" y="87" text-anchor="middle" font-size="13" fill="var(--ink)">Centro claro:</text>
      <text x="112" y="104" text-anchor="middle" font-size="13" fill="var(--ink)">poco hongo</text>
      <line x1="184" y1="66" x2="238" y2="50" stroke="var(--ink)" stroke-width="1.6"/>
      <text x="244" y="46" font-size="14.5" font-weight="700" fill="var(--ink)">Raspar aquí: borde activo</text>
      <text x="244" y="66" font-size="13" fill="var(--ink-dim)">Rojo, elevado y con escama</text>
      <text x="244" y="98" font-size="13" fill="var(--ink-dim)">La crema va hasta 2 cm</text>
      <text x="244" y="116" font-size="13" fill="var(--ink-dim)">por fuera del borde</text>
      <rect x="6" y="184" width="228" height="140" rx="8" fill="var(--panel)" stroke="${VERDE}" stroke-width="1.6"/>
      <text x="120" y="206" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Tiña</text>
      <g fill="none" stroke="${VERDE}" stroke-width="5" stroke-linecap="round"><path d="M28 268 Q80 220 130 246 T214 226"/><path d="M92 238 Q110 270 150 278"/><path d="M150 247 Q180 262 212 262"/></g>
      <g stroke="var(--panel)" stroke-width="2"><path d="M52 246 l6 8 M76 236 l3 9 M106 235 l-2 9 M136 244 l-3 9 M170 238 l3 9 M196 226 l3 9 M112 259 l-6 6 M182 254 l-3 9"/></g>
      <text x="120" y="310" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Hifas largas, con tabiques</text>
      <rect x="246" y="184" width="228" height="140" rx="8" fill="var(--panel)" stroke="${AMBAR}" stroke-width="1.6"/>
      <text x="360" y="206" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Pitiriasis versicolor</text>
      <g fill="none" stroke="${AMBAR}" stroke-width="5" stroke-linecap="round"><path d="M276 234 q12 -8 24 2"/><path d="M320 262 q12 10 26 0"/><path d="M372 228 q14 -6 22 6"/><path d="M414 262 q10 -10 24 -4"/><path d="M284 276 q12 6 22 -2"/></g>
      <g fill="${AMBAR}"><circle cx="326" cy="232" r="6"/><circle cx="339" cy="238" r="6"/><circle cx="331" cy="246" r="6"/><circle cx="382" cy="258" r="6"/><circle cx="394" cy="264" r="6"/><circle cx="381" cy="271" r="6"/><circle cx="430" cy="234" r="6"/><circle cx="442" cy="240" r="6"/></g>
      <text x="360" y="310" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Hifas cortas y levaduras redondas</text>
    </svg>`
  },
  'patrones-una': {
    titulo: 'Cuatro patrones de onicomicosis',
    fuente: 'Nail Society of India 2023 y Cruz-López 2026 (dibujo propio). La punta de la uña está arriba y la cutícula abajo. El amarillo marca dónde está el hongo; la proximal suele verse blanca.',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="pu-title pu-desc">
      <title id="pu-title">Cuatro patrones de onicomicosis</title>
      <desc id="pu-desc">Distal y lateral: empieza en la punta, es la más común. Blanca superficial: manchas blancas que se raspan. Proximal: empieza junto a la cutícula, pensar en VIH. Distrófica total: toda la uña destruida.</desc>
      ${una(2, 6, 'd', `<path d="M20 16 H94 V44 Q72 66 58 50 Q44 40 20 74 Z" fill="${HONGO}"/>`, 'Distal y lateral', 'Desde la punta', 'La más común')}
      ${una(244, 6, 'b', `<g fill="#ffffff" stroke="var(--ink-dim)" stroke-width="1"><circle cx="284" cy="48" r="9"/><circle cx="308" cy="62" r="11"/><circle cx="290" cy="80" r="8"/><circle cx="316" cy="38" r="7"/></g>`, 'Superficial', 'Manchas blancas', 'que se raspan')}
      ${una(2, 150, 'p', `<path d="M20 262 V222 Q57 200 94 222 V262 Z" fill="${HONGO}"/>`, 'Proximal', 'Junto a la cutícula', 'Pensar en VIH')}
      ${una(244, 150, 't', `<rect x="262" y="156" width="74" height="106" fill="${HONGO}"/><g stroke="var(--ink)" stroke-width="1.4" fill="none"><path d="M276 168 l8 22 l-7 20 l9 26"/><path d="M306 164 l-6 26 l9 20 l-6 30"/><path d="M322 176 l-5 24 l6 26"/></g>`, 'Distrófica total', 'Toda la uña', 'Requiere oral')}
    </svg>`
  },
  'duracion-sitio': {
    titulo: 'Terbinafina oral por sitio en el adulto',
    fuente: 'Leung 2020 y 2023, INTACT 2020, guía alemana 2026 y Nail Society of India 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 334" role="img" aria-labelledby="ds-title ds-desc">
      <title id="ds-title">Terbinafina oral por sitio en el adulto</title>
      <desc id="ds-desc">250 miligramos al día. Pie: 2 semanas. Cuerpo e ingle: 2 a 4 semanas o más. Cabeza: 4 a 6 semanas. Uñas: 6 semanas en la mano y 12 en el pie. Pitiriasis versicolor: no funciona.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Sitio</text>
      <text x="206" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">250 mg al día</text>
      ${fila(26, 'Pie', 'Si la crema no basta', '2 semanas', 'Entre los dedos, primero crema', AMBAR)}
      ${fila(88, 'Cuerpo e ingle', 'Extensa o recurrente', 'De 2 a 4 semanas o más', 'Pocas lesiones: crema', NARANJA)}
      ${fila(150, 'Cabeza', 'Siempre oral', 'De 4 a 6 semanas', 'Más champú antifúngico', ROJO)}
      ${fila(212, 'Uñas', 'Hongo confirmado', 'Mano: 6 semanas. Pie: 12', 'La uña sana tarda más en verse', AZUL)}
      ${fila(274, 'Pitiriasis versicolor', 'No es dermatofito', 'No funciona', 'Champú de ketoconazol o selenio', VERDE)}
    </svg>`
  }
};
