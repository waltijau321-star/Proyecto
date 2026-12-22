// topics/infecciones-neutropenico-trasplantado/content.js - Infecciones en el neutropénico y el trasplantado
// (módulo 128, Infectología, "Huésped inmunocomprometido"); cubre el ítem del temario "Infecciones en el paciente
// neutropénico y trasplantado" y el ítem de Oncología "Neutropenia febril".
//
// La ficha breve de neutropenia febril de `alteraciones-serie-blanca`, las infecciones de `anemia-aplasica`, la
// infección de piel y partes blandas del inmunodeprimido (`infecciones-piel-tejidos-blandos`), el cáncer de piel del
// trasplantado (`cancer-cutaneo-no-melanoma`) y la candidemia (`candidosis`) no se reescriben: se remite a ellas.
//
// Fuentes, leídas antes de escribir. [1], [2], [3] y [4] gradúan sus recomendaciones con letra y número; [5] usa
// GRADE (fuerte o débil, con la calidad); [6] es una revisión.
//   [1] Freifeld 2011, guía IDSA de fiebre y neutropenia (Clin Infect Dis), en el repo, leída: las 52 recomendaciones
//       con su grado, las tablas 1 a 4 y los resúmenes de evidencia de las secciones I a XII. Pasajes:
//         - "signs and symptoms of inflammation typically are attenuated".
//         - "HSCT preparation or induction chemotherapy for AML should be regarded as at high risk and always
//           hospitalized".
//         - MASCC: "the rate of serious medical complications ... was only 5% among 441 ... low risk".
//         - "Ciprofloxacin should not be employed as a solo agent"; "levofloxacin 500 mg daily is probably inadequate,
//           but it may be sufficient at 750 mg daily".
//         - "Fluoroquinolone prophylaxis in a patient strictly precludes the subsequent use of fluoroquinolones for
//           initial empirical therapy".
//         - Fiebre persistente: "noninfectious sources, such as drug-related fever, thrombophlebitis, the underlying
//           cancer itself, or resorption of blood from a large hematoma".
//       PyMuPDF pierde los signos: ".120 min" es >=120 y ",21" es <21 en la MASCC, leídos en el contexto.
//   [2] Tomblyn 2009, guía de prevención de infecciones en el trasplante hematopoyético (Biol Blood Marrow Transplant),
//       en el repo, leídas las fases de riesgo (figura 2 descrita en el texto), CMV, VHS, VZV, Candida, Pneumocystis,
//       Toxoplasma, la tabla 6 de vacunas y el apéndice 1 de dosis. Es anterior al letermovir: la profilaxis de CMV sale
//       de [4], y de [2] solo lo que [4] no contradice (vigilancia semanal, foscarnet si no se tolera el ganciclovir).
//   [3] Dadwal 2021, serie ASTCT 2, aspergilosis en el trasplante hematopoyético (Transplant Cell Ther; PMC9088165),
//       leída entera. Corrige a [1] en un punto: "Piperacillin-tazobactam is no longer associated with false-positive
//       AGM"; se sigue a [3].
//   [4] Piñana 2024, consenso GETH-TC de CMV en el alogénico (Mediterr J Hematol Infect Dis; PMC11385272), leído
//       entero: "Only LMV reduced csCMV-I and all-cause mortality"; letermovir "until day +100 ... extended to at least
//       until day +200 during active GVHD treated with corticosteroids (>0.5 mg/kg/day) (AI)". No da la dosis del
//       letermovir, y la pantalla no la da.
//   [5] Dulek 2019, guía AST de neumonía en el trasplante de órgano sólido (Clin Transplant; PMC7162188), leída en PMC
//       salvo la figura 1 (imagen). No trae dosis ni secciones por germen: remite a la 4.ª edición de las guías AST.
//   [6] Guenette 2019, revisión de las complicaciones infecciosas tras el trasplante de órgano sólido (Crit Care Clin;
//       PMC7127653), leída en PMC; su figura de la línea de tiempo es una imagen y no se usó.
//
// No leído y declarado: las guías AST 2019 de CMV, Pneumocystis, vacunación y hongos en el órgano sólido no están en
// PMC; por eso la duración de la profilaxis de CMV por órgano y por serología no está en el tema. Fuera: la
// neutropenia febril pediátrica, las dosis del letermovir, el CAR-T y el tratamiento de la tuberculosis.

export const meta = {
  id: 'infecciones-neutropenico-trasplantado',
  titulo: 'Infecciones en el neutropénico y el trasplantado',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#4f4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres huéspedes con tres lógicas. En el <strong>neutropénico por quimioterapia</strong> la fiebre puede ser el único signo de una infección grave, porque sin neutrófilos la inflamación se atenúa: el antibiótico es una urgencia, y el riesgo (alto o bajo, con la escala MASCC) decide si va al hospital con un betalactámico intravenoso o a casa con dos fármacos orales. Si la fiebre persiste de 4 a 7 días, el temor pasa a los hongos. En el <strong>trasplante de progenitores hematopoyéticos</strong>, el tiempo desde el trasplante y la enfermedad injerto contra huésped dicen qué gérmenes esperar, y la prevención se escalona por fases; el citomegalovirus se previene con letermovir en el receptor seropositivo. En el <strong>trasplante de órgano sólido</strong> manda el estado neto de inmunosupresión, la suma de todo lo que añade riesgo, y la neumonía se estudia en dos niveles según ese riesgo y la gravedad. Un contraste que conviene fijar: en el trasplante hematopoyético el receptor seropositivo para citomegalovirus es el de mayor riesgo; en el órgano sólido lo es el receptor seronegativo de un órgano seropositivo. La ficha general de neutropenia febril está en el tema de alteraciones de la serie blanca, y la infección de piel y partes blandas del inmunodeprimido, en el de infecciones de piel y tejidos blandos.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 1 a 4 (inflamación atenuada, MASCC, fiebre de 4 a 7 días); 2, p. 9 (fases); 5, resumen (estado neto de inmunosupresión y dos niveles). El letermovir y el contraste de serologías se citan en su ficha.
export const definicionCite = [1, 2, 5];
export const bibliografia = [
  'Freifeld AG, Bow EJ, Sepkowitz KA, Boeckh MJ, Ito JI, Mullen CA, et al. Clinical practice guideline for the use of antimicrobial agents in neutropenic patients with cancer: 2010 update by the Infectious Diseases Society of America. Clin Infect Dis. 2011;52(4):e56-e93. doi:10.1093/cid/cir073',
  'Tomblyn M, Chiller T, Einsele H, Gress R, Sepkowitz K, Storek J, et al. Guidelines for preventing infectious complications among hematopoietic cell transplantation recipients: a global perspective. Biol Blood Marrow Transplant. 2009;15(10):1143-1238. doi:10.1016/j.bbmt.2009.06.019',
  'Dadwal SS, Hohl TM, Fisher CE, Boeckh M, Papanicolaou G, Carpenter PA, et al. American Society of Transplantation and Cellular Therapy Series, 2: Management and Prevention of Aspergillosis in Hematopoietic Cell Transplantation Recipients. Transplant Cell Ther. 2021;27(3):201-211. doi:10.1016/j.jtct.2020.10.003',
  'Piñana JL, Giménez E, Vázquez L, Marcos MÁ, Guerreiro M, Duarte R, et al. Update on Cytomegalovirus Infection Management in Allogeneic Hematopoietic Stem Cell Transplant Recipients. A Consensus Document of the Spanish Group for Hematopoietic Transplantation and Cell Therapy (GETH-TC). Mediterr J Hematol Infect Dis. 2024;16(1):e2024065. doi:10.4084/MJHID.2024.065',
  'Dulek DE, Mueller NJ; AST Infectious Diseases Community of Practice. Pneumonia in solid organ transplantation: Guidelines from the American Society of Transplantation Infectious Diseases Community of Practice. Clin Transplant. 2019;33(9):e13545. doi:10.1111/ctr.13545',
  'Guenette A, Husain S. Infectious Complications Following Solid Organ Transplantation. Crit Care Clin. 2019;35(1):151-168. doi:10.1016/j.ccc.2018.08.004'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una infección grave en el neutropénico',
      tituloB: 'Lo que hace pensar en una infección en el trasplantado',
      compensada: 'Fiebre oral de 38,3 °C o más una vez, o de 38,0 °C o más sostenida durante 1 hora, con menos de 500 neutrófilos/µL o con una caída esperada por debajo de 500 en 48 horas. Sin neutrófilos, los signos de inflamación se atenúan o faltan y la fiebre puede ser lo único. La exploración busca signos sutiles en la piel (sitios de catéter y de aspirado de médula), la boca, el tubo digestivo, los pulmones y el periné. Un neutropénico afebril con signos nuevos de infección se maneja como de alto riesgo. No tomar la temperatura rectal.',
      descompensada: 'En el trasplantado de órgano sólido la neumonía se presenta de forma muy variable y a menudo con síntomas sutiles: todo trasplantado con fiebre inexplicada necesita una evaluación del pulmón, y la sepsis tiende a llegar con falla orgánica y trombocitopenia. En el trasplante hematopoyético, el tiempo desde el trasplante y la enfermedad injerto contra huésped (EICH) deciden qué gérmenes esperar: bacterias y Candida antes del injerto, citomegalovirus, Pneumocystis y Aspergillus hasta el día 100, y varicela-zóster y bacterias encapsuladas después.'
    },
    laboratorio: [
      { prueba: 'Biometría con diferencial, creatinina, BUN, electrolitos, transaminasas y bilirrubina', utilidad: 'En todo neutropénico con fiebre al ingreso (A-III). Una depuración de creatinina menor de 30 mL/min o unas transaminasas más de 5 veces lo normal lo vuelven de alto riesgo.' },
      { prueba: 'Hemocultivos', utilidad: 'Al menos 2 juegos antes del antibiótico: uno de cada luz del catéter central y otro de una vena periférica, o 2 venopunciones si no hay catéter (A-III). En el trasplantado con neumonía, antes del antibiótico (fuerte, baja).' },
      { prueba: 'Tiempo diferencial de positividad', utilidad: 'Si el hemocultivo del catéter se positiviza al menos 120 minutos antes que el periférico tomado a la vez, el catéter es probablemente la fuente (A-II). Pierde fiabilidad una vez iniciado el antibiótico.' },
      { prueba: 'Galactomanano', utilidad: 'Solo detecta Aspergillus. Positivo con un índice de 1,0 o más en suero o en lavado broncoalveolar. Negativo con profilaxis antimoho, o en un paciente no neutropénico con esteroides, no la descarta (A-II).' },
      { prueba: 'Beta-D-glucano', utilidad: 'Detecta Candida, Aspergillus, Pneumocystis y Fusarium, pero no los mucorales ni Cryptococcus. En el lavado no sirve y en suero es poco específico para la aspergilosis; en el trasplante de órgano sólido, la guía AST recomienda no usarlo (fuerte, muy baja).' },
      { prueba: 'PCR cuantitativa de citomegalovirus', utilidad: 'Al menos semanal desde las 2 primeras semanas hasta el día +100 en todo trasplante hematopoyético alogénico (AII), también con letermovir. El ADN en el lavado no diagnostica neumonía por sí solo, pero su ausencia casi la excluye.' },
      { prueba: 'Lavado broncoalveolar', utilidad: 'En el trasplantado con infiltrados que no responden al antibacteriano empírico (fuerte, moderada): cultivos, Pneumocystis, tinciones de hongos, galactomanano y PCR de virus, Legionella, Nocardia, mohos y tuberculosis. Rinde de 39 a 77 %.' },
      { prueba: 'Toxina de Clostridioides difficile', utilidad: 'En el neutropénico hospitalizado con diarrea; el coprocultivo, los leucocitos fecales y los parásitos no hacen falta.' }
    ],
    no_invasivos: [
      { metodo: 'Escala MASCC', interpretacion: 'Suma de siete características favorables, con un máximo de 26. Con 21 o más, bajo riesgo; con menos de 21, alto riesgo (B-I).', cutoff: '21 puntos' },
      { metodo: 'Criterios clínicos de alto riesgo', interpretacion: 'Neutropenia profunda (menos de 100/µL) prevista más de 7 días, inestabilidad hemodinámica, mucositis que impide tragar o diarrea grave, síntomas digestivos, cambio neurológico nuevo, infección del catéter, infiltrado nuevo o hipoxemia, o transaminasas más de 5 veces lo normal o depuración menor de 30 mL/min.', cutoff: 'Uno basta' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax', hallazgos: 'En el neutropénico con síntomas respiratorios; en todo trasplantado con sospecha de neumonía (fuerte, moderada).' },
      { modalidad: 'TC de tórax y de senos paranasales', hallazgos: 'En el neutropénico de alto riesgo con fiebre que persiste, para buscar una infección fúngica oculta. En la aspergilosis, el macronódulo con o sin halo es lo típico al inicio; el halo y la media luna son poco frecuentes y no patognomónicos, y la TC sola no basta para el diagnóstico (A-II).' },
      { modalidad: 'TC de tórax en el trasplantado de órgano sólido', hallazgos: 'Si la presentación es grave o la inmunosupresión neta es alta (débil, baja), y en el segundo nivel si no se hizo (fuerte, alta). Infiltrados difusos: CMV, virus respiratorios, Legionella o Pneumocystis; nódulos: mohos, Nocardia, micobacterias, micosis endémicas o un linfoproliferativo.' },
      { modalidad: 'TC de abdomen', hallazgos: 'En el neutropénico con fiebre que reaparece y dolor abdominal o diarrea, para buscar una enterocolitis neutropénica.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Neutropenia febril: de alto riesgo (neutropenia profunda prevista más de 7 días, comorbilidad clínica, MASCC menor de 21, inducción de una leucemia mieloide aguda o acondicionamiento de un trasplante hematopoyético), que se hospitaliza con un betalactámico intravenoso; y de bajo riesgo (neutropenia breve, sin comorbilidad y con MASCC de 21 o más), candidata a la vía oral y, si se cumplen las condiciones, al manejo ambulatorio. Trasplante hematopoyético: tres fases, preinjerto, postinjerto hasta el día 100 y tardía, cada una con sus gérmenes. Trasplante de órgano sólido: el riesgo lo da el estado neto de inmunosupresión, y la neumonía se maneja en dos niveles según ese riesgo y la gravedad.',
    escalas: [
      { nombre: 'MASCC: riesgo de la neutropenia febril (calculadora disponible)', componentes: 'Carga de la enfermedad febril, presión arterial, EPOC, tipo de tumor e infección fúngica previa, deshidratación, lugar de inicio de la fiebre y edad.', formula: 'Carga sin síntomas o con síntomas leves 5, o con síntomas moderados 3 (no se suman; grave o moribundo 0); sin hipotensión (presión sistólica mayor de 90 mm Hg) 5; sin EPOC 4; tumor sólido, o neoplasia hematológica sin infección fúngica previa, 4; sin deshidratación que requiera líquidos intravenosos 3; ambulatorio al empezar la fiebre 3; menor de 60 años 2. Máximo 26.', interpretacion: '21 o más: bajo riesgo, candidato a la vía oral y quizá al manejo ambulatorio (B-I). Menos de 21: alto riesgo, hospital y betalactámico intravenoso. En la validación, 5 % de 441 pacientes de bajo riesgo tuvo una complicación grave.' },
      { nombre: 'Neutropenia febril: riesgo, lugar y empírico inicial (calculadora disponible)', componentes: 'Criterios clínicos de alto riesgo, MASCC, profilaxis con quinolona, alergia a la penicilina y condiciones del domicilio.', formula: 'Alto riesgo con cualquiera de: neutropenia profunda prevista más de 7 días, inducción de leucemia mieloide aguda o trasplante hematopoyético, inestabilidad, mucositis grave, síntomas digestivos, cambio neurológico, catéter infectado, infiltrado o hipoxemia, disfunción hepática o renal, o MASCC menor de 21. Si no hay ninguno, bajo riesgo.', interpretacion: 'Alto: hospital y cefepima, un carbapenémico o piperacilina-tazobactam intravenosos (A-I). Bajo: primeras dosis en la clínica o el hospital y luego ciprofloxacino más amoxicilina-clavulánico orales (A-I), salvo que reciba profilaxis con quinolona, que obliga a un betalactámico (A-III).' },
      { nombre: 'Bacteriemia asociada a catéter: retirar o conservar (calculadora disponible)', componentes: 'Germen, complicaciones locales y sistémicas, y persistencia de la bacteriemia.', formula: 'Retirar con S. aureus, P. aeruginosa, hongos o micobacterias, y con infección del túnel o del bolsillo, trombosis séptica, endocarditis, sepsis con inestabilidad o bacteriemia que persiste más de 72 horas con el antibiótico apropiado (A-II). Estafilococo coagulasa negativo: puede conservarse con tratamiento sistémico, con o sin sellado antibiótico (B-III).', interpretacion: 'Salvo con el coagulasa negativo, 14 días si se retiró, respondió en 72 horas y no hay complicación. 4 a 6 semanas si es complicada: infección profunda, endocarditis, trombosis séptica o bacteriemia que persiste más de 72 horas tras el retiro (A-II con S. aureus, C-III con otros).' },
      { nombre: 'Indicaciones de vancomicina en la neutropenia febril', componentes: 'Tabla 4 de la guía IDSA.', formula: 'Inestabilidad hemodinámica o sepsis grave; neumonía en la radiografía; hemocultivo con un grampositivo antes de identificarlo; sospecha de infección grave del catéter (escalofríos al infundir, celulitis en el sitio de entrada o salida); infección de piel o partes blandas; colonización por SARM, enterococo resistente a vancomicina o neumococo resistente a penicilina; mucositis grave con profilaxis con quinolona y ceftazidima como empírico.', interpretacion: 'Sin estas indicaciones no forma parte del empírico (A-I) y no se añade por fiebre que persiste. Si se empezó, se suspende a los 2 días si los hemocultivos no dieron un grampositivo (A-II).' },
      { nombre: 'Fases de riesgo tras el trasplante hematopoyético', componentes: 'Tiempo desde el trasplante y enfermedad injerto contra huésped.', formula: 'Fase I, preinjerto (hasta los días 15 a 45): neutropenia y mucosas rotas; bacteriemia, Candida y, si la neutropenia se prolonga, Aspergillus; reactivación del herpes simple. Fase II, postinjerto (días 30 a 100): defecto de la inmunidad celular; CMV, Pneumocystis y Aspergillus. Fase III, tardía (más de 100 días): sobre todo con EICH crónica o donante alternativo; CMV, varicela-zóster y bacterias encapsuladas como el neumococo.', interpretacion: 'Los virus respiratorios amenazan en las tres fases. El riesgo es mayor en el alogénico que en el autólogo y crece con la gravedad de la EICH.' },
      { nombre: 'Riesgo de citomegalovirus según la serología del donante y el receptor', componentes: 'IgG contra CMV del donante (D) y del receptor (R) antes del trasplante.', formula: 'Trasplante hematopoyético alogénico, sin profilaxis: 60 a 70 % de los receptores seropositivos y 20 a 30 % de los seronegativos con donante seropositivo hacen ADNemia; el receptor seropositivo con donante seronegativo tiene más reactivaciones prolongadas o recurrentes y más mortalidad. Órgano sólido: el mayor riesgo es el receptor seronegativo de un órgano seropositivo (D+/R-), el intermedio el receptor seropositivo, y D+/R+ y D-/R- difieren poco.', interpretacion: 'El riesgo se invierte entre los dos trasplantes: el receptor seropositivo es el de mayor riesgo en el hematopoyético y el intermedio en el órgano sólido.' },
      { nombre: 'Galactomanano: puntos de corte EORTC/MSGERC', componentes: 'Índice de galactomanano en suero o plasma y en lavado broncoalveolar.', formula: 'Suero o plasma, una sola muestra: 1,0 o más. Lavado: 1,0 o más. Suero de 0,7 o más si el lavado es de 0,8 o más; lavado de 0,8 o más si el suero es de 0,7 o más.', interpretacion: 'Se interpreta con los factores de riesgo y la probabilidad previa. Con profilaxis antimoho o en el no neutropénico con esteroides, un negativo no descarta (A-II).' },
      { nombre: 'Neumonía en el trasplantado de órgano sólido: patrón radiológico', componentes: 'Patrón en la radiografía o la TC.', formula: 'Infiltrados difusos bilaterales: CMV, virus respiratorios, Mycoplasma, Legionella o Pneumocystis. Vidrio deslustrado o micronódulos: Pneumocystis y CMV. Nódulos: mohos invasores, Nocardia, tuberculosis o micobacterias no tuberculosas, micosis endémicas o neoplasia, incluido el linfoproliferativo. Adenopatía hiliar o mediastínica: tuberculosis y micosis endémicas. Derrame o empiema: bacterias, Cryptococcus y otros hongos, tuberculosis.', interpretacion: 'Orienta, pero no sustituye a la muestra: el empírico habitual no cubre Nocardia, Pneumocystis ni hongos, y un cuadro subagudo o crónico exige lavado o tejido.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Neutropenia febril de alto riesgo',
      color: '#4f4a7a',
      definicion: 'Fiebre (oral de 38,3 °C o más una vez, o de 38,0 °C o más sostenida 1 hora) con menos de 500 neutrófilos/µL, o con una caída esperada por debajo de 500 en 48 horas, en un paciente con neutropenia profunda (menos de 100/µL) prevista por más de 7 días, comorbilidad clínica o MASCC menor de 21. La inducción de una leucemia mieloide aguda y el acondicionamiento de un trasplante hematopoyético son siempre de alto riesgo.',
      fisiopatologia: 'Sin neutrófilos, los signos y síntomas de la inflamación se atenúan o faltan, y la fiebre puede ser la única señal de una infección grave. La mucosa dañada por la quimioterapia y el catéter son las puertas de entrada habituales.',
      epidemiologia: 'La fiebre aparece en 10 a 50 % de los pacientes con tumores sólidos y en más de 80 % de los que tienen una neoplasia hematológica durante al menos un ciclo. Se documenta clínicamente una infección en 20 a 30 % de los episodios y hay bacteriemia en 10 a 25 %. Los estafilococos coagulasa negativos son el aislamiento más frecuente en sangre, y crece la resistencia de los gramnegativos.',
      factores_riesgo: [
        'Neutropenia profunda (menos de 100/µL) prevista más de 7 días',
        'Inducción de una leucemia mieloide aguda',
        'Acondicionamiento de un trasplante hematopoyético',
        'Mucositis grave',
        'Catéter venoso central',
        'Disfunción hepática o renal'
      ],
      clinica: 'La fiebre puede ser el único signo. Marcan el alto riesgo la inestabilidad hemodinámica, el dolor abdominal nuevo, la náusea, el vómito o la diarrea, los cambios neurológicos, la neumonía o la hipoxemia, la mucositis que impide tragar y la infección del catéter, sobre todo la del túnel. Un neutropénico afebril con signos nuevos de infección se maneja igual (B-III).',
      criterios_dx: 'Fiebre oral de 38,3 °C o más una vez, o de 38,0 °C o más sostenida 1 hora, con menos de 500 neutrófilos/µL o una caída esperada por debajo de 500 en 48 horas. Es de alto riesgo con neutropenia profunda prevista más de 7 días, con cualquier comorbilidad clínica de la lista (A-II) o con MASCC menor de 21 (B-I). Evitar la temperatura axilar y no tomar la rectal ni hacer tacto rectal.',
      laboratorio: 'Biometría con diferencial, creatinina, BUN, electrolitos, transaminasas y bilirrubina (A-III). Al menos 2 juegos de hemocultivos antes del antibiótico: uno de cada luz del catéter y otro periférico (A-III). Cultivos de otros sitios según la clínica.',
      imagen: 'Radiografía de tórax si hay síntomas respiratorios. Si la fiebre persiste, TC de tórax y senos (ver la ficha de fiebre persistente).',
      tx_farmacologico: 'Hospitalizar y empezar en monoterapia un betalactámico antipseudomonas intravenoso: cefepima, un carbapenémico (meropenem o imipenem-cilastatina) o piperacilina-tazobactam (A-I). Añadir un aminoglucósido, una quinolona o vancomicina si hay complicaciones, como hipotensión o neumonía, o sospecha de resistencia (B-III). La vancomicina no forma parte del esquema inicial (A-I) salvo sus indicaciones. Riesgo de resistentes: SARM, añadir vancomicina, linezolid o daptomicina; enterococo resistente a vancomicina, linezolid o daptomicina; BLEE, un carbapenémico (B-III); KPC, polimixina-colistina o tigeciclina (C-III). Alergia inmediata a la penicilina (urticaria, broncoespasmo): ciprofloxacino más clindamicina, o aztreonam más vancomicina (A-II).',
      criterios_uci: 'Inestabilidad hemodinámica: ampliar la cobertura a gramnegativos resistentes, grampositivos, anaerobios y hongos (A-III), y añadir vancomicina.',
      criterios_tips: 'La fiebre que persiste en un paciente estable rara vez obliga a cambiar el antibiótico (A-I): la defervescencia tarda una mediana de 5 días en las neoplasias hematológicas y de 2 en los tumores sólidos. Los cambios se guían por la clínica y los cultivos, no por la curva de la fiebre. Los esquemas en monoterapia cubren bien el estreptococo viridans, así que la mucositis sola no obliga a añadir vancomicina.',
      seguimiento_hospitalario: 'Revalorar a los 2 a 4 días. Si se añadió vancomicina, suspenderla a los 2 días si los hemocultivos no dieron un grampositivo (A-II). Paso de intravenoso a oral si está estable y la absorción digestiva es adecuada (A-I). Duración: con infección documentada, la que pida el germen y el sitio, y al menos hasta superar 500 neutrófilos/µL (B-III); con fiebre sin foco, hasta la recuperación medular (B-II), o completar un curso y volver a la profilaxis con quinolona (C-III).',
      algoritmo: [
        'Fiebre con menos de 500 neutrófilos/µL',
        'Hemocultivos de cada luz y periférico, laboratorio',
        'Criterios clínicos o MASCC menor de 21: alto riesgo',
        'Betalactámico antipseudomonas intravenoso en monoterapia',
        'Revalorar a los 2 a 4 días; mantener hasta superar 500'
      ]
    },
    {
      nombre: 'Neutropenia febril de bajo riesgo',
      color: '#4f4a7a',
      definicion: 'Neutropenia febril con neutropenia prevista de menos de 7 días, sin comorbilidad clínica activa ni disfunción hepática o renal importante, y con MASCC de 21 o más. Es candidata al tratamiento oral (A-II) y, si se cumplen las condiciones, al manejo ambulatorio.',
      epidemiologia: 'En la validación de la MASCC, 5 % de los 441 pacientes clasificados de bajo riesgo tuvo una complicación grave durante la neutropenia. En una serie grande de tratamiento oral ambulatorio, 80 % tuvo éxito y 20 % reingresó, sobre todo por fiebre persistente.',
      factores_riesgo: [
        'Predictor de reingreso: edad mayor de 70 años',
        'Predictor de reingreso: mucositis de grado mayor de 2',
        'Predictor de reingreso: mal estado funcional',
        'Predictor de reingreso: menos de 100 neutrófilos/µL al empezar la fiebre'
      ],
      clinica: 'Paciente hemodinámicamente estable, sin mucositis que le impida tragar ni síntomas digestivos, neurológicos o respiratorios nuevos, que tolera la vía oral. Con los neutrófilos en recuperación es mejor candidato que con cifras que bajan.',
      criterios_dx: 'Ningún criterio clínico de alto riesgo, neutropenia prevista de menos de 7 días y MASCC de 21 o más (B-I). La inducción de una leucemia mieloide aguda y el acondicionamiento de un trasplante hematopoyético nunca entran aquí: se hospitalizan siempre.',
      laboratorio: 'La misma evaluación que el alto riesgo: biometría, química, transaminasas, bilirrubina y al menos 2 hemocultivos antes de la primera dosis (A-III). Conocer el estado de los cultivos iniciales es una de las condiciones para el alta.',
      tx_farmacologico: 'Primeras dosis, orales o intravenosas, en la clínica o el hospital (A-I). Oral: ciprofloxacino más amoxicilina-clavulánico (A-I); levofloxacino o ciprofloxacino solos, o ciprofloxacino más clindamicina, están menos estudiados (B-III). El ciprofloxacino no se usa solo por su mala cobertura de grampositivos, y el levofloxacino a 500 mg al día probablemente no basta contra Pseudomonas (750 mg quizá sí). Si recibía profilaxis con quinolona, no dar quinolona empírica (A-III): un betalactámico.',
      criterios_tips: 'Manejo ambulatorio solo tras una estancia breve en la que se inicia el tratamiento, se descarta una infección fulminante, se confirma la estabilidad, se valora el apoyo familiar y se conoce el estado de los cultivos. Exige vigilancia y acceso a atención las 24 horas, idealmente a menos de 1 hora del hospital; la distancia o la falta de cuidador o de transporte lo desaconsejan.',
      criterios_trasplante: 'Fiebre que persiste o reaparece a las 48 horas, o signos nuevos de infección: reingreso, revaloración y betalactámico intravenoso de amplio espectro, como un alto riesgo.',
      pronostico: 'En una serie grande, el tratamiento oral ambulatorio tuvo éxito en 80 %; el 20 % que reingresó lo hizo sobre todo por fiebre persistente.',
      algoritmo: [
        'MASCC de 21 o más y sin criterios clínicos de alto riesgo',
        'Primeras dosis en la clínica o el hospital',
        'Ciprofloxacino más amoxicilina-clavulánico orales',
        'Alta si está estable, con cuidador y a menos de 1 hora',
        'Fiebre a las 48 horas: reingreso y betalactámico intravenoso'
      ]
    },
    {
      nombre: 'Fiebre persistente e infección fúngica en el neutropénico',
      color: '#4f4a7a',
      definicion: 'Fiebre que persiste o reaparece tras 4 a 7 días de antibiótico de amplio espectro en el neutropénico de alto riesgo, en quien se teme una infección fúngica oculta. Las levaduras, sobre todo Candida, y los mohos causan la fiebre persistente o recurrente de la neutropenia prolongada más que la primera fiebre.',
      fisiopatologia: 'Candida coloniza las mucosas y pasa a la sangre cuando la barrera se rompe. Los mohos invasores (Aspergillus, el más frecuente, los mucorales y Fusarium) aparecen casi solo con neutropenia profunda (menos de 100/µL) de más de 10 a 15 días.',
      epidemiologia: 'En la leucemia mieloide aguda la infección por mohos es unas 20 veces más frecuente que en el linfoma o el mieloma. La profilaxis con fluconazol redujo la candidiasis invasora, pero deja abiertos los mohos, contra los que no actúa, y las especies resistentes como C. krusei y C. glabrata.',
      factores_riesgo: [
        'Neutropenia profunda de más de 10 a 15 días',
        'Leucemia mieloide aguda',
        'Aspergilosis previa',
        'Profilaxis solo con fluconazol',
        'Mucositis grave'
      ],
      clinica: 'Fiebre que no cede con el antibacteriano. En la aspergilosis pulmonar, dolor pleurítico, tos seca, roce pleural y, rara vez, hemoptisis; en la sinusitis por mohos, dolor facial, obstrucción nasal, epistaxis o una escara necrótica en la mucosa nasal.',
      criterios_dx: 'Fiebre que persiste tras 4 a 7 días de antibiótico con neutropenia prevista de más de 7 días: búsqueda dirigida con TC de tórax y senos, serología fúngica y cultivos. El enfoque anticipado retiene el antifúngico si el paciente está estable, sin signos clínicos ni en la TC, con serología negativa y sin hongos aislados en ningún sitio (B-II).',
      laboratorio: 'Si la fiebre dura más de 3 días, nuevos hemocultivos y estudios dirigidos por los síntomas. Galactomanano: solo Aspergillus, con sensibilidad de 58 a 65 % en las neoplasias hematológicas, y un negativo con profilaxis antimoho no descarta. Beta-D-glucano: sensibilidad de 63 a 90 % y especificidad mayor de 95 % en la leucemia mieloide aguda y el síndrome mielodisplásico, sin detectar mucorales ni Cryptococcus. Toxina de C. difficile si hay diarrea.',
      imagen: 'TC de tórax y senos en el alto riesgo. En la aspergilosis, el macronódulo con o sin halo es lo típico al inicio y durante la neutropenia; después aparecen lesiones en cuña, múltiples o cavitadas. La TC sola no basta para el diagnóstico (A-II). TC de abdomen si hay dolor abdominal o diarrea, para buscar una enterocolitis neutropénica.',
      dx_diferencial: 'Infecciones bacterianas de brecha, como la diarrea por C. difficile o la infección del catéter. Causas no infecciosas: fiebre por fármacos, tromboflebitis, el propio cáncer o la reabsorción de un hematoma grande.',
      tx_farmacologico: 'Antifúngico empírico si la fiebre persiste de 4 a 7 días y la neutropenia durará más de 7 (A-I): anfotericina B liposomal, caspofungina, voriconazol o itraconazol, sin ventaja de eficacia entre ellas y menos tóxicas que la anfotericina desoxicolato. Si ya recibe profilaxis antimoho, cambiar a un antimoho intravenoso de otra clase (B-III). Aspergilosis documentada tras profilaxis con fluconazol o equinocandina: voriconazol de primera línea (A-II).',
      criterios_tips: 'Bajo riesgo: no dar antifúngico empírico (A-III). Diarrea con cólicos: vancomicina oral o metronidazol empíricos mientras llega la prueba de C. difficile. La fiebre persistente sola, en un paciente estable, no justifica añadir vancomicina: un ensayo con piperacilina-tazobactam no mostró ventaja.',
      criterios_trasplante: 'Aspergilosis que progresa tras al menos 2 semanas de tratamiento apropiado: fracaso. Revalorar con infectología, niveles del azol, lavado o biopsia; si apareció con un triazol antimoho, anfotericina B liposomal (C-III).',
      algoritmo: [
        'Fiebre tras 4 a 7 días de antibiótico, neutropenia de más de 7',
        'Nuevos hemocultivos, TC de tórax y senos, galactomanano',
        'Estable, TC y serología negativas: puede retenerse el antifúngico',
        'Hallazgos o inestabilidad: antifúngico activo contra mohos',
        'Con profilaxis antimoho: cambiar de clase, por vía intravenosa'
      ]
    },
    {
      nombre: 'Bacteriemia asociada a catéter en el neutropénico',
      color: '#4f4a7a',
      definicion: 'Bacteriemia cuyo origen es el catéter venoso central, que junto con el tubo digestivo es la fuente principal de bacteriemia en el neutropénico. La sugiere un hemocultivo del catéter que se positiviza al menos 120 minutos antes que el periférico tomado a la vez.',
      fisiopatologia: 'El conector y la luz del catéter son el sitio principal de colonización y el origen de la bacteriemia: por eso la causan sobre todo los colonizadores de la piel y las mucosas.',
      epidemiologia: 'Los gérmenes más comunes son los estafilococos coagulasa negativos, S. aureus y Candida; menos a menudo, Bacillus, Corynebacterium jeikeium, enterococos (incluido el resistente a vancomicina), micobacterias de crecimiento rápido y bacilos gramnegativos no fermentadores.',
      factores_riesgo: [
        'Catéter venoso central',
        'Inserción sin barrera estéril máxima ni clorhexidina',
        'Colonización de la piel y las mucosas',
        'Neutropenia'
      ],
      clinica: 'Escalofríos o rigidez al infundir por el catéter y celulitis alrededor del sitio de entrada o salida. La infección del túnel o del bolsillo del reservorio obliga a retirarlo.',
      criterios_dx: 'Hemocultivos simultáneos de cada luz del catéter y de una vena periférica antes del antibiótico: un tiempo diferencial de positividad de 120 minutos o más sugiere la bacteriemia asociada al catéter (A-II). Una vez iniciado el antibiótico, el tiempo diferencial puede no ser fiable.',
      laboratorio: 'Hemocultivos de cada luz y periférico antes del antibiótico. La bacteriemia que persiste más de 72 horas con el antibiótico apropiado obliga a retirar el catéter (A-II), y si persiste más de 72 horas tras el retiro, la infección es complicada.',
      imagen: 'Ecocardiograma ante la sospecha de endocarditis: el transtorácico puede ser el único disponible, porque el transesofágico suele diferirse hasta que se resuelvan la neutropenia y la trombocitopenia.',
      tx_farmacologico: 'Antibiótico sistémico según el germen. Estafilococo coagulasa negativo: puede conservarse el catéter con tratamiento sistémico, con o sin sellado antibiótico (B-III), a menudo con vancomicina por la luz infectada. Si el catéter tiene que quedarse por trombocitopenia, falta de accesos o riesgo de reinsertarlo en la neutropenia, prolongar el tratamiento sistémico, sobre todo con S. aureus y bacilos gramnegativos. Duración, para gérmenes distintos del coagulasa negativo: 14 días si se retiró, respondió en 72 horas y no hay complicación; S. aureus quizá más de 2 semanas; 4 a 6 semanas si es complicada (A-II con S. aureus, C-III con otros).',
      tx_intervencionista: 'Retirar el catéter con S. aureus, P. aeruginosa, hongos o micobacterias, con al menos 14 días de tratamiento sistémico (A-II). Retirarlo también con infección del túnel o del bolsillo, trombosis séptica, endocarditis, sepsis con inestabilidad o bacteriemia de más de 72 horas pese al antibiótico apropiado (A-II).',
      criterios_uci: 'Sepsis con inestabilidad hemodinámica: retirar el catéter (A-II) y añadir cobertura contra grampositivos.',
      criterios_tips: 'El sellado antibiótico no se recomienda de rutina para el rescate ni para la profilaxis. Prevención en la inserción: higiene de manos, barrera estéril máxima y antisepsia de la piel con clorhexidina (A-I).',
      algoritmo: [
        'Fiebre con catéter central',
        'Hemocultivos simultáneos de cada luz y periférico',
        'Tiempo diferencial de 120 minutos o más: catéter probable',
        'S. aureus, Pseudomonas, hongos o complicación: retirar',
        'Coagulasa negativo sin complicación: puede conservarse'
      ]
    },
    {
      nombre: 'Profilaxis en la neutropenia por quimioterapia',
      color: '#4f4a7a',
      definicion: 'Prevención antibacteriana, antifúngica y antiviral, factores estimulantes de colonias y medidas del entorno en el paciente que recibe quimioterapia. Se decide por el riesgo previsto, sobre todo por la duración y la profundidad de la neutropenia, y no se da a todos.',
      factores_riesgo: [
        'Neutropenia profunda (menos de 100/µL) prevista más de 7 días',
        'Inducción de una leucemia aguda',
        'Trasplante hematopoyético alogénico',
        'Seropositividad para herpes simple',
        'Aspergilosis previa',
        'Riesgo de neutropenia febril de 20 % o más con el esquema'
      ],
      criterios_dx: 'Quinolona si se prevé neutropenia profunda de más de 7 días (B-I). Profilaxis contra Candida en el trasplante alogénico y en la inducción de una leucemia aguda (A-I). Aciclovir en el seropositivo para herpes simple con trasplante alogénico o inducción de leucemia (A-I). Factor estimulante de colonias si el riesgo de neutropenia febril es de 20 % o más (A-II).',
      laboratorio: 'Serología de herpes simple, que define a quién dar aciclovir. Con posaconazol, nivel valle a los 3 a 8 días, mayor de 0,8 µg/mL en la profilaxis (A-II).',
      tx_farmacologico: 'Antibacteriana: levofloxacino o ciprofloxacino, casi equivalentes, en el alto riesgo (B-I); levofloxacino si la mucositis aumenta el riesgo de estreptococo viridans. No añadir un fármaco contra grampositivos (A-I), y no dar profilaxis al de bajo riesgo con neutropenia de menos de 7 días (A-III). Antifúngica: contra Candida (fluconazol, itraconazol, voriconazol, posaconazol, micafungina o caspofungina) en el alogénico y en la inducción de leucemia aguda (A-I); posaconazol en la quimioterapia intensiva de la leucemia mieloide aguda o el síndrome mielodisplásico en mayores de 13 años (B-I); activa contra mohos con aspergilosis previa (A-III) o neutropenia prevista de 2 semanas o más (C-III); ninguna si la neutropenia dura menos de 7 días (A-III). Antiviral: aciclovir en el seropositivo para herpes simple (A-I). Factor estimulante de colonias profiláctico con riesgo de 20 % o más (A-II), no para tratar la neutropenia febril ya establecida (B-II).',
      criterios_tips: 'La profilaxis con quinolona obliga a un betalactámico si aparece la fiebre. Vacuna inactivada contra la influenza cada año (A-II), idealmente más de 7 días después del último ciclo o más de 2 semanas antes de empezar (B-III); la vacuna atenuada se evita durante la quimioterapia y hasta 6 meses después. Con síntomas respiratorios altos, PCR de virus respiratorios y radiografía (B-III); la influenza se trata con un inhibidor de la neuraminidasa (A-II).',
      seguimiento_hospitalario: 'Higiene de manos para todos (A-II) y precauciones estándar de barrera (A-III). El trasplantado hematopoyético en cuarto individual (B-III) y el alogénico en cuartos con más de 12 recambios de aire por hora y filtro HEPA (A-III). Sin plantas ni flores secas o frescas en la habitación del neutropénico hospitalizado (B-III).',
      algoritmo: [
        '¿Neutropenia profunda prevista de más de 7 días?',
        'Sí: levofloxacino o ciprofloxacino',
        'Alogénico o inducción: anti-Candida, y aciclovir si VHS+',
        'Leucemia mieloide aguda o SMD intensivo: posaconazol',
        'Riesgo de neutropenia febril de 20 % o más: factor estimulante'
      ]
    },
    {
      nombre: 'Citomegalovirus en el trasplante hematopoyético',
      color: '#2e5a6b',
      definicion: 'Infección activa por citomegalovirus (ADNemia) o enfermedad de órgano tras el trasplante alogénico, por reactivación en el receptor seropositivo o por infección primaria en el seronegativo con donante seropositivo. La neumonía y la enfermedad digestiva probadas exigen histopatología con evidencia virológica.',
      fisiopatologia: 'Domina en la fase postinjerto (días 30 a 100), cuando el defecto es de la inmunidad celular, y su peso depende de la EICH y de su tratamiento. El receptor seropositivo con donante seronegativo tiene el mayor riesgo de reactivación prolongada o recurrente y de mortalidad.',
      epidemiologia: 'Sin profilaxis, 60 a 70 % de los receptores seropositivos y 20 a 30 % de los seronegativos con donante seropositivo hacen ADNemia. La enfermedad de órgano requiere al menos 4 semanas de tratamiento.',
      factores_riesgo: [
        'Receptor seropositivo, sobre todo con donante seronegativo',
        'Disparidad HLA, haploidéntico o cordón umbilical',
        'Ciclofosfamida postrasplante',
        'Depleción de linfocitos T',
        'EICH tratada con esteroides',
        'CD4 menores de 50/µL (CMV tardío)'
      ],
      clinica: 'La vigilancia semanal la detecta como ADNemia, antes de que haya enfermedad. Cuando llega a enfermedad de órgano, afecta sobre todo al pulmón y al tubo digestivo.',
      criterios_dx: 'ADNemia por PCR cuantitativa sobre el umbral del centro: entre 2 y 3 log10 UI/mL protegen de forma similar sin profilaxis (BIIr); con letermovir se usa un umbral más alto, por ejemplo 1500 UI/mL en plasma (BII). Neumonía y enfermedad digestiva probadas: histopatología con evidencia virológica; el ADN en el lavado o en las heces no basta, aunque su ausencia en el lavado casi excluye la neumonía.',
      laboratorio: 'PCR cuantitativa al menos semanal desde las 2 primeras semanas hasta el día +100 en todo alogénico (AII), también con letermovir (AI); después, en el alto riesgo (cordón umbilical, tratamiento anticipado previo, letermovir prolongado, EICH moderada o grave, esteroides a dosis altas), hasta retirar la inmunosupresión (AII). Con ganciclovir, neutrófilos 2 veces por semana. Estudio de mutaciones si no negativiza en 3 semanas o sube tras 2 (BII).',
      tx_farmacologico: 'Profilaxis con letermovir en todo receptor seropositivo hasta el día +100, y al menos hasta el +200 con EICH activa tratada con esteroides a más de 0,5 mg/kg/día (AI). Tratamiento anticipado donde no hay profilaxis universal o tras su fallo: ganciclovir intravenoso (AI) o valganciclovir; foscarnet, igual de eficaz y menos mielotóxico, con neutropenia o trombocitopenia (AI); maribavir como alternativa si hay neutropenia (BI). Suspender con PCR negativa tras un mínimo de 15 días. Refractario o resistente: maribavir oral 400 mg c/12 h, sobre todo con toxicidad hematológica o renal (AI), o foscarnet; cidofovir 5 mg/kg por semana si la función renal lo permite (BIIu).',
      criterios_tips: 'Con letermovir no se trata un positivo aislado entre dos negativos (BII): el fármaco deja ADN fragmentado sin replicación verdadera, y la mayoría de esas ADNemias se resuelven solas. Al retirar el letermovir aumentan las infecciones: seguir vigilando al de alto riesgo. Con ganciclovir, si los neutrófilos bajan de 1000/µL, suspenderlo; el foscarnet es la alternativa menos mielotóxica.',
      criterios_trasplante: 'Refractario: ADNemia que no baja más de 1 log o sigue positiva tras más de 21 días de tratamiento. Buscar mutaciones (UL97 da resistencia solo al ganciclovir; UL54, resistencia cruzada con foscarnet y cidofovir) y reducir la inmunosupresión, incluidos los esteroides, si no hay EICH activa (BIII).',
      pronostico: 'La infección refractaria aparece en 29 a 39 % de los trasplantados hematopoyéticos y la resistente genética en 1,7 a 14,5 %. El receptor seropositivo con donante seronegativo tiene más riesgo de reactivación prolongada o recurrente y de mortalidad.',
      algoritmo: [
        'Serología de CMV del donante y del receptor',
        'Receptor seropositivo: letermovir hasta el día +100',
        'PCR semanal hasta el día +100, también con letermovir',
        'ADNemia sobre el umbral: ganciclovir, valganciclovir o foscarnet',
        'Sin negativizar en 3 semanas: mutaciones y maribavir'
      ]
    },
    {
      nombre: 'Aspergilosis invasora en el trasplante hematopoyético',
      color: '#2e5a6b',
      definicion: 'Infección invasora por Aspergillus, el moho invasor más frecuente. Afecta sobre todo los pulmones y los senos paranasales, y puede extenderse al sistema nervioso central, la órbita, la piel o el hueso.',
      epidemiologia: 'Aparición bimodal: temprana, en los primeros 100 días, ligada a la aspergilosis previa, la neutropenia prolongada y la EICH aguda; y tardía, desde el día 180, ligada a la falta de profilaxis antimoho, la reactivación de CMV y la EICH crónica con esteroides prolongados.',
      factores_riesgo: [
        'Aspergilosis previa al trasplante',
        'Alogénico, sobre todo no emparentado con disparidad HLA',
        'Cordón umbilical o haploidéntico',
        'Neutropenia prolongada y acondicionamiento intenso',
        'EICH con prednisolona de 1 mg/kg/día o más, infliximab, ibrutinib o ruxolitinib',
        'Virus respiratorios, obras, jardinería, plantas y marihuana'
      ],
      clinica: 'En el neutropénico, fiebre persistente que no responde al antibacteriano, dolor pleurítico, tos seca, roce y, rara vez, hemoptisis. En los senos, dolor facial, cefalea, obstrucción nasal, epistaxis o escara nasal necrótica. Con esteroides por EICH, los signos clásicos pueden faltar.',
      criterios_dx: 'La TC sola no basta para el diagnóstico (A-II): se completa con lavado broncoalveolar, microbiología y, si hace falta, biopsia. Lo sostienen el galactomanano (1,0 o más en suero o en lavado, con los cortes combinados de la EORTC/MSGERC) y la PCR de Aspergillus, avalada por la EORTC/MSGERC.',
      laboratorio: 'Galactomanano en suero, lavado o LCR, leído con el riesgo; negativo con profilaxis antimoho o en el no neutropénico con esteroides no la descarta (A-II). Beta-D-glucano: no útil en el lavado y poco específico en suero (D-II). Voriconazol: nivel valle a los 5 a 7 días, con objetivo de 2 a 5,5 µg/mL (A-I).',
      imagen: 'TC de tórax ante la sospecha; el nódulo con halo y la media luna son infrecuentes y no patognomónicos, y la TC sola no basta para el diagnóstico (A-II).',
      tx_farmacologico: 'Tras profilaxis con fluconazol o equinocandina: voriconazol de primera línea (A-II); isavuconazol (A-II), posaconazol (A-III) o anfotericina B liposomal (A-II) como alternativas. Sistema nervioso central: voriconazol o isavuconazol (A-II). Brecha con un triazol antimoho: anfotericina B liposomal (C-III); si se sospecha resistencia a los azoles, 5 mg/kg/día mientras llega infectología. Duración: hasta la resolución radiológica y al menos 12 semanas, lo que ocurra después (A-III), y más mientras siga el tratamiento de la EICH.',
      tx_intervencionista: 'Lavado broncoalveolar en la sospecha pulmonar, de bajo riesgo incluso con trombocitopenia. Cirugía ante catástrofe vascular inminente en el pulmón, enfermedad focal que no responde, foco en el sistema nervioso central, afectación de senos u órbita, o lesión cutánea u ósea localizada (A-III).',
      criterios_tips: 'La piperacilina-tazobactam ya no da falsos positivos del galactomanano, lo que corrige a la guía IDSA de 2011. Con profilaxis antimoho o en el no neutropénico con esteroides, un galactomanano negativo no descarta (A-II). La combinación de voriconazol con anidulafungina mejoró el subgrupo diagnosticado por galactomanano (C-I). Como profilaxis secundaria, se continúa el antimoho que controló la infección (B-II).',
      criterios_trasplante: 'Fracaso: progresión clínica o radiológica tras al menos 2 semanas de tratamiento apropiado. Revalorar con infectología, niveles del azol, lavado o biopsia; puede hacer falta cambiar de clase de antifúngico.',
      seguimiento_hospitalario: 'La respuesta se valora por la clínica y una imagen de control no antes de 2 semanas de tratamiento (A-III). Con EICH en tratamiento, el antifúngico sigue hasta que ceda la inmunodepresión (A-III).',
      algoritmo: [
        'Fiebre persistente o nódulo en la TC',
        'Galactomanano, lavado y, si hace falta, biopsia',
        'Voriconazol; alternativas isavuconazol o anfotericina liposomal',
        'TC de control no antes de 2 semanas',
        'Al menos 12 semanas y hasta resolver la imagen'
      ]
    },
    {
      nombre: 'Profilaxis por fases en el trasplante hematopoyético',
      color: '#2e5a6b',
      definicion: 'Prevención escalonada según la fase del trasplante: herpes simple y Candida desde el acondicionamiento, Pneumocystis desde el injerto, varicela-zóster durante el primer año y vacunas desde los meses 3 a 6. El citomegalovirus y los mohos tienen su propia ficha.',
      fisiopatologia: 'Antes del injerto, la neutropenia y la mucosa rota exponen a bacterias, Candida y reactivación del herpes simple; entre los días 30 y 100, el defecto celular expone a CMV, Pneumocystis y Aspergillus; después del día 100, con EICH crónica, a varicela-zóster y bacterias encapsuladas.',
      epidemiologia: 'La toxoplasmosis reactiva en 2 a 6 % de los receptores seropositivos, casi siempre entre las semanas 3 y 26; en una serie española con PCR, la reactivación llegó a 16 %.',
      factores_riesgo: [
        'Trasplante alogénico',
        'EICH aguda o crónica',
        'Inmunosupresión prolongada',
        'Seropositividad para herpes simple, varicela-zóster o Toxoplasma',
        'Cordón umbilical'
      ],
      criterios_dx: 'Aciclovir en todo alogénico seropositivo para herpes simple (AI). Aciclovir el primer año en el seropositivo para varicela-zóster (BI en el alogénico, CII en el autólogo). Cotrimoxazol contra Pneumocystis en todo alogénico (AII) y en el autólogo con neoplasia hematológica, análogos de purinas o esteroides a dosis altas (BIII). Fluconazol preinjerto en el alogénico (AI).',
      laboratorio: 'Serología de CMV antes del trasplante (AII); la de herpes simple y varicela-zóster decide a quién dar aciclovir. PCR de Toxoplasma en el seropositivo de alto riesgo que no recibe cotrimoxazol (BII).',
      tx_farmacologico: 'Herpes simple: aciclovir 400 a 800 mg VO c/12 h o 250 mg/m² IV c/12 h, desde el acondicionamiento hasta el injerto o hasta que cede la mucositis, unos 30 días (AI); valaciclovir 500 mg al día como alternativa (CIII); el ganciclovir para CMV también lo cubre (AII). Varicela-zóster: aciclovir 800 mg VO c/12 h el primer año, y más con EICH crónica o inmunosupresión (BII). Pneumocystis: cotrimoxazol, 1 tableta doble al día, 1 sencilla al día o 1 doble 3 veces por semana, desde el injerto y al menos 6 meses, y más mientras siga la inmunosupresión (AII); dapsona 100 mg al día, atovacuona 1500 mg al día o pentamidina inhalada 300 mg cada 3 a 4 semanas son menos eficaces (CII). Candida: fluconazol preinjerto, sin bajar de 200 mg al día (DII para dosis menores).',
      criterios_tips: 'El cotrimoxazol puede retrasar el injerto, así que no suele darse antes. La dapsona no se da con déficit de glucosa-6-fosfato deshidrogenasa; la desensibilización al cotrimoxazol funciona en cerca de 80 %. Exantema tipo varicela en el acondicionamiento: aciclovir intravenoso hasta 2 días después de que todas las lesiones formen costra (BII). Zóster multidermatomal: precauciones aérea y de contacto (AII). La toxoplasmosis cerebral puede no mostrar el anillo típico en la resonancia.',
      seguimiento_ambulatorio: 'Vacunas: neumocócica conjugada desde los 3 a 6 meses, 3 a 4 dosis (BI); tétanos-difteria con tos ferina acelular, Haemophilus y polio inactivada desde los 6 a 12 meses; influenza inactivada cada año desde los 4 a 6 meses (AII). La triple viral, de virus vivos, se aplaza a los 24 meses y no se da antes, ni con EICH activa ni con inmunosupresión (EIII).',
      algoritmo: [
        'Desde el acondicionamiento: aciclovir si VHS+ y fluconazol',
        'Desde el injerto: cotrimoxazol al menos 6 meses',
        'Primer año: aciclovir si VZV+',
        'Meses 3 a 6: vacuna neumocócica conjugada',
        '24 meses sin EICH ni inmunosupresión: triple viral'
      ]
    },
    {
      nombre: 'Neumonía en el trasplantado de órgano sólido',
      color: '#6b4a2e',
      definicion: 'Infección pulmonar en el receptor de un órgano sólido, cuyo diferencial depende de la edad, el tiempo desde el trasplante, el estado neto de inmunosupresión, el órgano trasplantado, las exposiciones, el lugar de adquisición y el patrón radiológico.',
      fisiopatologia: 'El estado neto de inmunosupresión reúne todo lo que suma riesgo: déficits previos, colonización por resistentes, inmunosupresores, antimicrobianos previos, barreras mucocutáneas, colecciones, neutropenia, linfopenia y coinfecciones virales. El CMV predispone a la aspergilosis.',
      epidemiologia: 'La neumonía nosocomial y la asociada al ventilador predominan al principio, y la comunitaria después; la mayoría de los episodios son tardíos: 50 % después del primer año en el trasplante renal y 70,4 % después de 6 meses en un estudio multicéntrico. En el trasplante pulmonar, la mayoría ocurre en los 2 primeros meses. La neumonía bacteriana temprana afecta a 15 % de los trasplantes cardiacos, 9 % de los hepáticos y 4 a 6 % de los renales.',
      factores_riesgo: [
        'Inmunosupresión neta alta',
        'Trasplante pulmonar',
        'Colonización por gérmenes multirresistentes',
        'Infección por CMV',
        'Sin profilaxis o con profilaxis distinta del cotrimoxazol',
        'Exposiciones: suelo, agua, aves, animales y zonas endémicas'
      ],
      clinica: 'Muy variable: tos, esputo y fiebre obligan a evaluar, pero a menudo predominan síntomas sutiles, y todo trasplantado con fiebre inexplicada necesita una evaluación del pulmón. El inicio es rápido en las bacterianas y virales, y subagudo o crónico con hongos y micobacterias.',
      criterios_dx: 'Enfoque en dos niveles (fuerte, baja). Primero: con menor riesgo de oportunistas, nosocomiales o gérmenes de exposición y una presentación no grave, empírico con vigilancia estrecha. Segundo: el resto, o el que no mejora en 24 a 48 horas, diagnóstico agresivo con lavado broncoalveolar y, si hace falta, biopsia. Las escalas de gravedad como PSI o CURB-65 no sirven aquí (fuerte, muy baja).',
      laboratorio: 'Biometría, electrolitos y pruebas hepáticas (fuerte, baja); hemocultivos antes del antibiótico (fuerte, baja); PCR de influenza en temporada (fuerte, alta); antígeno urinario de Legionella (débil); valorar el riesgo de CMV (fuerte, baja). Segundo nivel: serología o antígeno de micosis endémicas (fuerte, alta), sin beta-D-glucano (fuerte, muy baja). En el lavado: cultivos, Pneumocystis, sobre todo sin profilaxis o con una distinta del cotrimoxazol (fuerte, alta), tinciones de hongos y galactomanano si se sospecha un hongo, y PCR de virus, CMV, Legionella, Nocardia, mohos y tuberculosis. La procalcitonina de la primera semana puede reflejar la cirugía o la timoglobulina.',
      imagen: 'Radiografía en todos (fuerte, moderada). TC de tórax si la presentación es grave o la inmunosupresión neta alta (débil, baja), y en el segundo nivel si no se hizo (fuerte, alta). El patrón orienta: infiltrados difusos hacia CMV, virus, Legionella o Pneumocystis; nódulos hacia mohos, Nocardia, micobacterias o un linfoproliferativo.',
      dx_diferencial: 'Neoplasia, incluido el trastorno linfoproliferativo postrasplante, ante nódulos. Neumonitis por inhibidores de mTOR, que cede al suspenderlos. En el trasplante pulmonar, el rechazo que puede seguir a una infección viral.',
      tx_farmacologico: 'El antibacteriano es la base; el antifúngico empírico rara vez se inicia, salvo sospecha fuerte. Ambulatorio estable de menor riesgo: cubrir la neumonía comunitaria según las guías y la resistencia local, con un betalactámico o una quinolona respiratoria (fuerte, baja), y considerar los atípicos en el adulto (débil, baja), cuidando la interacción de los macrólidos con los inmunosupresores. Hospitalizado: betalactámico, con o sin actividad contra SARM y Pseudomonas, más un fármaco contra Legionella (fuerte, baja); la quinolona es alternativa (fuerte, baja). SARM y Pseudomonas según la resistencia local, la colonización y la presentación, como un absceso (fuerte, baja). Nosocomial o asociada al ventilador: según las guías (fuerte, moderada). En temporada de influenza, antiviral empírico mientras llega la PCR (fuerte, moderada).',
      tx_intervencionista: 'Lavado broncoalveolar ante infiltrados que no responden al antibacteriano sin diagnóstico no invasivo (fuerte, moderada); rinde de 39 a 77 %. Biopsia abierta, toracoscópica o guiada por TC si sigue sin diagnóstico (fuerte, moderada): en una serie de trasplante renal, la abierta fue diagnóstica en 85,1 %, cambió el tratamiento en 53 % y se complicó en 28,7 %.',
      criterios_tips: 'El empírico habitual no cubre bien Nocardia ni Pneumocystis, y no cubre los hongos invasores ni los endémicos: un cuadro subagudo o crónico obliga a pensar en Nocardia, tuberculosis, micobacterias no tuberculosas, micosis endémicas y mohos, y a buscar lavado o tejido. Aislamiento de contacto y respiratorio temprano (fuerte, alta). En el trasplante pulmonar, tener en cuenta la colonización previa por multirresistentes (fuerte, baja).',
      algoritmo: [
        'Fiebre o síntomas respiratorios en un trasplantado',
        'Radiografía, hemocultivos, PCR de influenza y riesgo de CMV',
        'Menor riesgo y no grave: empírico con vigilancia',
        'Grave, alto riesgo o sin mejoría en 24 a 48 h: TC y lavado',
        'Sin diagnóstico: biopsia'
      ]
    },
    {
      nombre: 'Sepsis e infecciones graves en el trasplantado de órgano sólido',
      color: '#6b4a2e',
      definicion: 'Bacteriemia, sepsis e infecciones graves del receptor de un órgano sólido, que exigen un umbral bajo de sospecha. La mortalidad de la bacteriemia y la sepsis llega a 24 %, y a 50 % cuando aparece el choque séptico.',
      fisiopatologia: 'El estado neto de inmunosupresión fija el riesgo. Se asocian con la sepsis la discordancia de CMV con donante positivo y receptor negativo, la enfermedad por CMV, la isquemia fría prolongada, la cirugía prolongada y la transfusión masiva.',
      epidemiologia: 'La infección urinaria supone 45 a 72 % de las infecciones del trasplante renal y 30 % de sus hospitalizaciones por sepsis, casi siempre en los primeros 6 meses. C. difficile alcanza su máximo en los 3 primeros meses, con colitis fulminante hasta en 13 %. Cerca de 14 % de los aislamientos son gramnegativos multirresistentes, y hasta 46 % de las candidemias son resistentes al fluconazol.',
      factores_riesgo: [
        'Discordancia de CMV: donante positivo, receptor negativo',
        'Enfermedad por CMV',
        'Isquemia fría prolongada',
        'Cirugía prolongada',
        'Transfusión masiva',
        'Colonización por gérmenes resistentes'
      ],
      clinica: 'Tiende a presentarse con falla orgánica y trombocitopenia. Por órgano: infección urinaria en el riñón; en el hígado, la colangitis es la infección más frecuente después del primer año; neumonía temprana en el pulmón; diarrea por C. difficile en cualquiera.',
      criterios_dx: 'Umbral bajo de sospecha y evaluación del estado neto de inmunosupresión en cada paciente, con diagnóstico rápido, búsqueda del foco y de los cuadros que imitan una sepsis grave.',
      laboratorio: 'Hemocultivos y cultivos del foco. CMV por PCR en sangre: sensibilidad de 92 % y especificidad de 76 % para la neumonitis; el lavado se interpreta junto con la sangre para separar infección de excreción. Toxina de C. difficile si hay diarrea. La bacteriuria asintomática solo se trata en el trasplante renal durante el primer mes.',
      tx_farmacologico: 'Antibiótico intravenoso inmediato: cobertura contra grampositivos si hay catéter, más amplio espectro contra gramnegativos; el antifúngico empírico no hace falta salvo alta sospecha. Sistema nervioso central: ceftriaxona más vancomicina, con o sin aciclovir. C. difficile: vancomicina oral empírica de primera línea si se sospecha. Enterococo resistente a vancomicina: daptomicina a dosis alta o linezolid. CMV: ganciclovir o valganciclovir; foscarnet o cidofovir si hay resistencia. Infección urinaria: 7 a 21 días según el síndrome. Influenza: oseltamivir.',
      tx_intervencionista: 'Control del foco como parte del manejo de la sepsis. En el trasplante hepático, la fuga biliar (2 a 25 %) y la trombosis de la arteria hepática (hasta 9 % con donante cadavérico) son fuentes de infección.',
      criterios_uci: 'Sepsis: antibiótico intravenoso inmediato, diagnóstico rápido, control del foco, búsqueda activa de cuadros que la imitan y reducción de los inmunosupresores.',
      criterios_tips: 'El ajuste de la inmunosupresión es el eje del tratamiento: en la sepsis y en las infecciones virales respiratorias, se reduce junto con el soporte. El cotrimoxazol profiláctico, que según el centro va de 3 meses a toda la vida, protege contra Pneumocystis, Toxoplasma, Cyclospora, Nocardia y Listeria. Candiduria: tratarla solo si hay neutropenia o un procedimiento urológico.',
      pronostico: 'Mortalidad de la bacteriemia y la sepsis de hasta 24 %, y de hasta 50 % con choque séptico. La aspergilosis invasora llega a 54 %.',
      algoritmo: [
        'Trasplantado con fiebre o falla orgánica',
        'Hemocultivos y cultivos del foco',
        'Antibiótico intravenoso amplio; grampositivos si hay catéter',
        'Control del foco y búsqueda de imitadores',
        'Reducir la inmunosupresión'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El neutropénico de alto riesgo, el trasplantado hematopoyético en sus primeras semanas y el trasplantado de órgano sólido con sepsis o neumonía grave se manejan en el hospital. En la neutropenia febril, la revaloración a los 2 a 4 días de antibiótico decide casi todo; en el trasplante, la vigilancia programada (PCR de CMV, niveles de los azoles y de los inmunosupresores) evita que la infección llegue a enfermedad.',
    parametros: [
      'Neutrófilos hasta superar 500/µL, que marca el fin del antibiótico',
      'Hemocultivos nuevos si la fiebre dura más de 3 días',
      'PCR de CMV semanal hasta el día +100 en el alogénico',
      'Neutrófilos 2 veces por semana con ganciclovir',
      'Valle de voriconazol a los 5 a 7 días: 2 a 5,5 µg/mL',
      'Valle de posaconazol a los 3 a 8 días: más de 0,8 µg/mL'
    ],
    criterios_uci_general: 'Neutropenia febril con inestabilidad: ampliar a gramnegativos resistentes, grampositivos, anaerobios y hongos, y retirar el catéter si es la fuente. Trasplantado de órgano sólido con choque séptico, con mortalidad de hasta 50 %: antibiótico inmediato, control del foco y reducción de la inmunosupresión.',
    criterios_tips_general: 'Remisiones: la ficha general de neutropenia febril, en el tema de alteraciones de la serie blanca; las infecciones de la anemia aplásica, en su tema; la infección de piel y partes blandas del inmunodeprimido, en el de infecciones de piel y tejidos blandos; el cáncer de piel del trasplantado, en el de cáncer cutáneo no melanoma; la candidemia, en el de candidosis.',
    criterios_trasplante_general: 'Fiebre que persiste de 4 a 7 días en el alto riesgo: TC y antifúngico empírico o anticipado. Ambulatorio con fiebre a las 48 horas: reingreso. CMV que no negativiza en 3 semanas: mutaciones y cambio de fármaco. Trasplantado con neumonía que no mejora en 24 a 48 horas: segundo nivel, con lavado.',
    prevencion: 'Higiene de manos para todos; clorhexidina, barrera estéril máxima e higiene de manos al insertar un catéter. El alogénico, en cuarto con filtro HEPA y más de 12 recambios de aire por hora, sin plantas ni flores. Al alta del trasplante hematopoyético, evitar la jardinería, excavar, limpiar alfombras, trabajar la madera, tener plantas vivas en casa y fumar marihuana hasta recuperar la inmunidad. Vacuna anual contra la influenza.'
  }
};

export const compCites = {
  'Neutropenia febril de alto riesgo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], seguimiento_hospitalario: [1]
  },
  'Neutropenia febril de bajo riesgo': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1]
  },
  'Fiebre persistente e infección fúngica en el neutropénico': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [3], criterios_dx: [1], laboratorio: [1], imagen: [1, 3], dx_diferencial: [1], tx_farmacologico: [1, 3], criterios_tips: [1], criterios_trasplante: [3]
  },
  'Bacteriemia asociada a catéter en el neutropénico': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1]
  },
  'Profilaxis en la neutropenia por quimioterapia': {
    definicion: [1], criterios_dx: [1], laboratorio: [1, 3], tx_farmacologico: [1], criterios_tips: [1], seguimiento_hospitalario: [1]
  },
  'Citomegalovirus en el trasplante hematopoyético': {
    definicion: [4, 2], fisiopatologia: [2, 4], epidemiologia: [4], clinica: [2, 4], criterios_dx: [4], laboratorio: [4, 2], tx_farmacologico: [4, 2], criterios_tips: [4, 2], criterios_trasplante: [4], pronostico: [4]
  },
  'Aspergilosis invasora en el trasplante hematopoyético': {
    definicion: [3, 1], epidemiologia: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], imagen: [3], tx_farmacologico: [3], tx_intervencionista: [3], criterios_tips: [3], criterios_trasplante: [3], seguimiento_hospitalario: [3]
  },
  'Profilaxis por fases en el trasplante hematopoyético': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2], tx_farmacologico: [2], criterios_tips: [2], seguimiento_ambulatorio: [2]
  },
  'Neumonía en el trasplantado de órgano sólido': {
    definicion: [5], fisiopatologia: [6, 5], epidemiologia: [5, 6], clinica: [5], criterios_dx: [5], laboratorio: [5], imagen: [5], dx_diferencial: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_tips: [5]
  },
  'Sepsis e infecciones graves en el trasplantado de órgano sólido': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_uci: [6], criterios_tips: [6], pronostico: [6]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Fiebre de 38,5 °C el día 10 de la inducción de una leucemia mieloide aguda', p: 'Neutropenia febril de alto riesgo', desc: 'Hemocultivos de cada luz y periférico; cefepima, un carbapenémico o piperacilina-tazobactam intravenosos.' },
  { s: 'Fiebre estable con MASCC de 23 tras quimioterapia por un tumor sólido', p: 'Neutropenia febril de bajo riesgo', desc: 'Primeras dosis en el hospital; ciprofloxacino más amoxicilina-clavulánico si no recibía profilaxis con quinolona.' },
  { s: 'Escalofríos cada vez que se infunde por el catéter', p: 'Bacteriemia asociada al catéter', desc: 'Hemocultivos simultáneos con tiempo diferencial; es una indicación de vancomicina.' },
  { s: 'Hemocultivo del catéter positivo 3 horas antes que el periférico', p: 'Catéter como fuente', desc: 'Un tiempo diferencial de 120 minutos o más lo sugiere.' },
  { s: 'S. aureus en la sangre de un neutropénico con reservorio', p: 'Bacteriemia por catéter que obliga a retirarlo', desc: 'Retiro y al menos 14 días; 4 a 6 semanas si es complicada.' },
  { s: 'Sigue con fiebre al sexto día de cefepima, con 50 neutrófilos/µL', p: 'Posible infección fúngica oculta', desc: 'TC de tórax y senos, galactomanano; antifúngico empírico o anticipado.' },
  { s: 'Macronódulo con halo en la TC de un neutropénico profundo', p: 'Aspergilosis invasora probable', desc: 'Galactomanano y lavado; voriconazol.' },
  { s: 'ADN de CMV en ascenso al día 45 de un alogénico sin profilaxis', p: 'Indicación de tratamiento anticipado', desc: 'Ganciclovir intravenoso o valganciclovir; foscarnet si hay citopenias.' },
  { s: 'Un ADN de CMV bajo y aislado con letermovir, entre dos negativos', p: 'ADNemia sin replicación verdadera', desc: 'No se trata un positivo aislado; seguir con la PCR semanal.' },
  { s: 'Exantema vesicular durante el acondicionamiento', p: 'Varicela-zóster', desc: 'Aciclovir intravenoso hasta 2 días después de que todo forme costra.' },
  { s: 'Trasplantado renal sin profilaxis con vidrio deslustrado bilateral', p: 'Pneumocystis o CMV', desc: 'Lavado con prueba de Pneumocystis y PCR de CMV.' },
  { s: 'Nódulos pulmonares subagudos en un trasplantado cardiaco', p: 'Nocardia, mohos, micobacterias o linfoproliferativo', desc: 'El empírico habitual no los cubre: lavado o biopsia.' },
  { s: 'Diarrea al mes de un trasplante hepático', p: 'C. difficile', desc: 'Toxina y vancomicina oral empírica.' }
];

export const escalaRefs = {
  'MASCC: riesgo de la neutropenia febril (calculadora disponible)': [1],
  'Neutropenia febril: riesgo, lugar y empírico inicial (calculadora disponible)': [1],
  'Bacteriemia asociada a catéter: retirar o conservar (calculadora disponible)': [1],
  'Indicaciones de vancomicina en la neutropenia febril': [1],
  'Fases de riesgo tras el trasplante hematopoyético': [2],
  'Riesgo de citomegalovirus según la serología del donante y el receptor': [4, 6],
  'Galactomanano: puntos de corte EORTC/MSGERC': [3],
  'Neumonía en el trasplantado de órgano sólido: patrón radiológico': [5]
};

export const escalaCalc = {
  'MASCC: riesgo de la neutropenia febril (calculadora disponible)': 'mascc',
  'Neutropenia febril: riesgo, lugar y empírico inicial (calculadora disponible)': 'rutaNeutropeniaFebril',
  'Bacteriemia asociada a catéter: retirar o conservar (calculadora disponible)': 'cateterNeutropenico'
};

export const compGroups = [
  { title: 'Neutropenia febril', items: ['Neutropenia febril de alto riesgo', 'Neutropenia febril de bajo riesgo', 'Fiebre persistente e infección fúngica en el neutropénico', 'Bacteriemia asociada a catéter en el neutropénico', 'Profilaxis en la neutropenia por quimioterapia'] },
  { title: 'Trasplante de progenitores hematopoyéticos', items: ['Citomegalovirus en el trasplante hematopoyético', 'Aspergilosis invasora en el trasplante hematopoyético', 'Profilaxis por fases en el trasplante hematopoyético'] },
  { title: 'Trasplante de órgano sólido', items: ['Neumonía en el trasplantado de órgano sólido', 'Sepsis e infecciones graves en el trasplantado de órgano sólido'] }
];

export const complicacionesIntro = 'Diez fichas en tres grupos. Neutropenia febril: la de alto riesgo, la de bajo riesgo, la fiebre que persiste con el temor a los hongos, la bacteriemia del catéter y la profilaxis. Trasplante de progenitores hematopoyéticos: el citomegalovirus, la aspergilosis invasora y la profilaxis por fases. Trasplante de órgano sólido: la neumonía y la sepsis. La ficha general de neutropenia febril está en el tema de alteraciones de la serie blanca.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'En el neutropénico con fiebre, al menos 2 hemocultivos (uno de cada luz del catéter y otro periférico), la biometría, la química y la escala MASCC con los criterios clínicos de riesgo, antes de la primera dosis. Si la fiebre persiste, la TC de tórax y senos con el galactomanano. En el trasplante hematopoyético, la PCR semanal de citomegalovirus hasta el día +100. En el trasplantado de órgano sólido con neumonía, radiografía, hemocultivos y PCR de influenza, y lavado si no mejora en 24 a 48 horas.';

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
  root: { title: 'Neutropénico y trasplantado', color: '#4f4a7a', target: 'definicion' },
  branches: [
    { title: 'Neutropenia febril', sub: 'MASCC y criterios clínicos', color: '#4f4a7a', target: 'clasificacion', leaves: [
      { title: 'Alto riesgo', sub: 'Betalactámico intravenoso', color: '#7a2e3d', target: 'complicaciones' },
      { title: 'Bajo riesgo', sub: 'Oral, quizá en casa', color: '#4f4a7a', target: 'complicaciones' }
    ] },
    { title: 'Trasplante hematopoyético', sub: 'Tres fases de riesgo', color: '#2e5a6b', target: 'complicaciones', leaves: [
      { title: 'Citomegalovirus', sub: 'Letermovir y PCR semanal', color: '#2e5a6b', target: 'complicaciones' },
      { title: 'Aspergilosis', sub: 'Voriconazol', color: '#2e5a6b', target: 'complicaciones' }
    ] },
    { title: 'Órgano sólido', sub: 'Estado neto de inmunosupresión', color: '#6b4a2e', target: 'complicaciones', leaves: [
      { title: 'Neumonía', sub: 'Dos niveles de estudio', color: '#6b4a2e', target: 'complicaciones' },
      { title: 'Sepsis', sub: 'Reducir la inmunosupresión', color: '#6b4a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 3, 4, 5], no_invasivos: [1], imagen: [1, 3, 5] };
export const clasificacionCite = [1, 2, 5, 6];
export const seguimientoCite = [1, 2, 3, 4, 6];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
