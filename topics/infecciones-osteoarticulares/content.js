// topics/infecciones-osteoarticulares/content.js - Infecciones osteoarticulares (módulo 126, Infectología,
// "Infecciones frecuentes por sistema"); cubre el ítem del temario "Infecciones osteoarticulares".
//
// La artritis séptica de articulación nativa, la artrocentesis y la artritis tuberculosa ya están en
// `osteoartritis-artritis-septica` (guía SANJO 2023) y aquí solo se remite a ellas. La brucelosis sistémica está en
// `zoonosis-bacterianas-clasicas` y el tratamiento antituberculoso en `tuberculosis`.
//
// Fuentes, leídas antes de escribir. [1] gradúa sus recomendaciones; [2] es una guía práctica; [3] es una definición
// de consenso; [4] y [5] son revisiones; [6] y [7] son recomendaciones de un grupo internacional de expertos; de [8]
// a [12] solo se leyó el resumen en PubMed.
//   [1] Berbari 2015, guía IDSA de la osteomielitis vertebral nativa del adulto (Clin Infect Dis), en el repo, leída
//       entera: las 38 recomendaciones con su grado, las tablas 2 y 3 de antibióticos y los resúmenes de evidencia.
//       Excluye la infección asociada a un implante espinal, la posterior a un procedimiento y el absceso epidural
//       sin osteomielitis. Pasajes:
//         - "the panel believes that holding antibiotics when feasible for 1-2 weeks is reasonable" antes de la
//           biopsia guiada.
//         - Empírico: "a combination of vancomycin and a third- or fourth-generation cephalosporin"; alternativa
//           "daptomycin and a quinolone"; sin cobertura empírica de anaerobios, hongos, Brucella ni micobacterias.
//         - Duración: "6 weeks of parenteral or highly bioavailable oral antimicrobial therapy" (fuerte, baja) y
//           "3 months ... due to Brucella species" (fuerte, moderada); "Oral beta-lactams should not be prescribed for
//           the initial treatment of NVO given their low bioavailability".
//         - Brucella: estreptomicina 2 a 3 semanas con doxiciclina 3 meses, o doxiciclina con rifampicina 3 meses,
//           con 20 % de fracaso en una serie de 96 pacientes.
//   [2] Schaper 2024, guía práctica IWGDF 2023 del pie diabético (Diabetes Metab Res Rev), en el repo, leídas las
//       páginas 12 a 14: diagnóstico y clasificación de la infección, sonda al hueso, radiografía, resonancia,
//       muestra de tejido y tratamiento; "Consider conservative treatment for osteomyelitis with antibiotics when
//       there is no need for incision and drainage to control infection". No da la duración del antibiótico en la
//       osteomielitis.
//   [3] McNally 2021, definición EBJIS de la infección protésica (Bone Joint J; PMC7954183), leída entera. Su
//       figura 1 es una imagen: los criterios se tomaron del texto. Confirma con "3,000 cells/µl and a percentage of
//       PMNs above 80%" en cadera y rodilla; "infection likely" exige "a clinical sign or raised serum C-reactive
//       protein (CRP), together with another positive test"; no separa aguda de crónica ni indica un tratamiento.
//   [4] Izakovicova 2019, revisión de la infección protésica (EFORT Open Rev; PMC6667982), leída entera. Sus
//       tablas de antibióticos son imágenes: de aquí no sale ninguna dosis.
//   [5] Li 2018, revisión del manejo de la infección protésica (Hip Pelvis; PMC6123506), leída entera: de su tabla 3
//       salen las dosis por germen y la marca de "difícil de tratar". Su tabla 2 usa la definición anterior (2000
//       leucocitos/µL, 70 %): para definir la infección manda [3].
//   [6] Metsemakers 2020, principios generales de la infección relacionada con fractura (Arch Orthop Trauma Surg;
//       PMC7351827), leída entera: tabla 1 de criterios confirmatorios y sugestivos, clasificación por tiempo,
//       estrategias quirúrgicas y seguimiento.
//   [7] Depypere 2020, antibiótico sistémico en la infección relacionada con fractura (J Orthop Trauma;
//       PMC6903362), leída entera. Su tabla 1 de dosis es una imagen: las dosis citadas son las del texto
//       (flucloxacilina 2 g c/6 h, rifampicina 300-450 mg c/12 h o 600-900 mg al día, cotrimoxazol 960 mg c/8 h).
//   [8] Bernard 2015 (Lancet), osteomielitis vertebral, 6 frente a 12 semanas: resumen.
//   [9] Bernard 2021 (N Engl J Med, DATIPO), infección protésica, 6 frente a 12 semanas: resumen.
//   [10] Li 2019 (N Engl J Med, OVIVA), oral frente a IV en las primeras 6 semanas: resumen.
//   [11] Tone 2015 (Diabetes Care), osteomielitis del pie sin cirugía, 6 frente a 12 semanas: resumen.
//   [12] Gariani 2021 (Clin Infect Dis), osteomielitis del pie tras desbridamiento, 3 frente a 6 semanas: resumen.
//
// No leída y declarado: la guía IWGDF/IDSA 2023 de la infección del pie diabético (Senneville) no está en PMC y en su
// sitio solo hay PDF, que no se descargó; por eso la duración en el pie diabético sale de los ensayos [11] y [12].
// Fuera: la osteomielitis hematógena de huesos largos en el niño, la infección de implantes espinales y las dosis
// del tratamiento antituberculoso y antifúngico.

export const meta = {
  id: 'infecciones-osteoarticulares',
  titulo: 'Infecciones osteoarticulares',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#4a5d7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>infecciones osteoarticulares</strong> del adulto que se ven en medicina interna son cuatro: la <strong>osteomielitis vertebral</strong>, que llega por la sangre a una columna sin implantes; la <strong>osteomielitis del pie diabético</strong>, que nace de una úlcera; la <strong>infección de una prótesis articular</strong>; y la <strong>infección relacionada con una fractura</strong> fijada con material. Las dos últimas giran alrededor de la <strong>biopelícula</strong>: las bacterias adheridas al implante maduran en unas 4 semanas y se vuelven hasta 1000 veces más resistentes, de modo que el tiempo desde la cirugía o desde los síntomas decide si el implante se conserva o se cambia. Tres reglas valen para todas: la muestra profunda se toma antes del antibiótico salvo sepsis o compromiso neurológico, el tratamiento es largo (de 6 a 12 semanas según el escenario) y la vía oral, con un fármaco biodisponible y activo, no es peor que la intravenosa. La artritis séptica de articulación nativa está en el tema de osteoartritis y artritis séptica.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 1 y 4 (vía hematógena, muestra antes del antibiótico, 6 semanas); 4 (biopelícula madura en 4 semanas, hasta 1000 veces más resistente, hasta 12 semanas); 10, resumen (vía oral no inferior).
export const definicionCite = [1, 4, 10];
export const bibliografia = [
  'Berbari EF, Kanj SS, Kowalski TJ, Darouiche RO, Widmer AF, Schmitt SK, et al. 2015 Infectious Diseases Society of America (IDSA) clinical practice guidelines for the diagnosis and treatment of native vertebral osteomyelitis in adults. Clin Infect Dis. 2015;61(6):e26-e46. doi:10.1093/cid/civ482',
  'Schaper NC, van Netten JJ, Apelqvist J, Bus SA, Fitridge R, Game F, et al. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3657. doi:10.1002/dmrr.3657',
  'McNally M, Sousa R, Wouthuyzen-Bakker M, Chen AF, Soriano A, Vogely HC, et al. The EBJIS definition of periprosthetic joint infection. Bone Joint J. 2021;103-B(1):18-25. doi:10.1302/0301-620X.103B1.BJJ-2020-1381.R1',
  'Izakovicova P, Borens O, Trampuz A. Periprosthetic joint infection: current concepts and outlook. EFORT Open Rev. 2019;4(7):482-494. doi:10.1302/2058-5241.4.180092',
  'Li C, Renz N, Trampuz A. Management of periprosthetic joint infection. Hip Pelvis. 2018;30(3):138-146. doi:10.5371/hp.2018.30.3.138',
  'Metsemakers WJ, Morgenstern M, Senneville E, Borens O, Govaert GAM, Onsea J, et al. General treatment principles for fracture-related infection: recommendations from an international expert group. Arch Orthop Trauma Surg. 2020;140(8):1013-1027. doi:10.1007/s00402-019-03287-4',
  'Depypere M, Kuehl R, Metsemakers WJ, Senneville E, McNally MA, Obremskey WT, et al. Recommendations for systemic antimicrobial therapy in fracture-related infection: a consensus from an international expert group. J Orthop Trauma. 2020;34(1):30-41. doi:10.1097/BOT.0000000000001626',
  'Bernard L, Dinh A, Ghout I, Simo D, Zeller V, Issartel B, et al. Antibiotic treatment for 6 weeks versus 12 weeks in patients with pyogenic vertebral osteomyelitis: an open-label, non-inferiority, randomised, controlled trial. Lancet. 2015;385(9971):875-882. doi:10.1016/S0140-6736(14)61233-2',
  'Bernard L, Arvieux C, Brunschweiler B, Touchais S, Ansart S, Bru JP, et al. Antibiotic therapy for 6 or 12 weeks for prosthetic joint infection. N Engl J Med. 2021;384(21):1991-2001. doi:10.1056/NEJMoa2020198',
  'Li HK, Rombach I, Zambellas R, Walker AS, McNally MA, Atkins BL, et al. Oral versus intravenous antibiotics for bone and joint infection. N Engl J Med. 2019;380(5):425-436. doi:10.1056/NEJMoa1710926',
  'Tone A, Nguyen S, Devemy F, Topolinski H, Valette M, Cazaubiel M, et al. Six-week versus twelve-week antibiotic therapy for nonsurgically treated diabetic foot osteomyelitis: a multicenter open-label controlled randomized study. Diabetes Care. 2015;38(2):302-307. doi:10.2337/dc14-1514',
  'Gariani K, Pham TT, Kressmann B, Jornayvaz FR, Gastaldi G, Stafylakis D, et al. Three weeks versus six weeks of antibiotic therapy for diabetic foot osteomyelitis: a prospective, randomized, noninferiority pilot trial. Clin Infect Dis. 2021;73(7):e1539-e1545. doi:10.1093/cid/ciaa1758',
  'Rybak MJ, Le J, Lodise TP, Levine DP, Bradley JS, Liu C, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline and review by ASHP, IDSA, PIDS and SIDP. Clin Infect Dis. 2020;71(6):1361-1364. doi:10.1093/cid/ciaa303'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una osteomielitis vertebral',
      tituloB: 'Lo que hace pensar en una infección con implante o en el pie diabético',
      compensada: 'Dolor dorsal o cervical nuevo que no cede con las medidas habituales, con fiebre, con VSG o PCR elevadas, o tras una bacteriemia por S. aureus o una endocarditis. La fiebre falta en más de la mitad y el cuadro se confunde durante meses con un proceso degenerativo. Debilidad, alteración sensitiva o pérdida del control de esfínteres la vuelven una urgencia quirúrgica.',
      descompensada: 'Prótesis dolorosa, sobre todo si se aflojó antes de lo esperado, si la herida tardó en cerrar o tras una bacteriemia; una fístula que comunica con la articulación confirma la infección. Herida con pus, dehiscencia o fístula sobre una osteosíntesis. Úlcera del pie diabético en cuyo fondo se toca el hueso con una sonda metálica estéril.'
    },
    laboratorio: [
      { prueba: 'Hemocultivos', utilidad: 'Dos juegos en toda sospecha de osteomielitis vertebral, antes del antibiótico. Si crece S. aureus, S. lugdunensis o Brucella, no hace falta biopsia.' },
      { prueba: 'PCR y VSG', utilidad: 'En la osteomielitis vertebral, basales y hacia la cuarta semana: elevadas en 94 a 100 %. En la prótesis, una PCR mayor de 10 mg/L sin otra causa se asocia con infección, pero normal no la descarta; la VSG no añade nada.' },
      { prueba: 'Biopsia vertebral guiada por imagen', utilidad: 'Si los hemocultivos y la serología no dieron el germen: cultivo y patología; hongos, micobacterias y Brucella si hay riesgo o el cultivo bacteriano es negativo. Rinde de 36 a 91 %.' },
      { prueba: 'Artrocentesis de la prótesis', utilidad: 'Por debajo de 1500 leucocitos/µL y de 65 % de polimorfonucleares, la infección es improbable; por encima de 3000/µL con más de 80 % en cadera o rodilla, está confirmada. Cultivo en frascos de hemocultivo, incubado 14 días.' },
      { prueba: 'Alfa-defensina sinovial', utilidad: 'La de laboratorio (ELISA) confirma la infección; da falsos positivos con metalosis, gota y artritis inflamatorias. La de flujo lateral es menos sensible: sirve para confirmar, no para descartar.' },
      { prueba: 'Muestras de tejido en la cirugía', utilidad: 'Al menos 5, con instrumentos separados y sin antibiótico en las 2 semanas previas; nunca hisopos. El mismo germen en 2 o más confirma la infección.' },
      { prueba: 'Sonicación del implante retirado', utilidad: 'Más de 50 UFC/mL confirma la infección (200 con técnica de concentración); rinde más que el tejido cuando el paciente recibió antibiótico.' },
      { prueba: 'Histología', utilidad: 'Prótesis: 5 o más neutrófilos en cada uno de 5 campos de gran aumento confirma; en un solo campo, la hace probable. Fractura: más de 5 polimorfonucleares por campo en los casos crónicos o tardíos confirma.' },
      { prueba: 'Cultivo de tejido o hueso del pie diabético', utilidad: 'Por curetaje o biopsia, nunca por hisopo; considerar la biopsia ósea si hay osteomielitis.' }
    ],
    no_invasivos: [
      { metodo: 'Sonda al hueso en la úlcera del pie diabético', interpretacion: 'Tocar el hueso con una sonda metálica estéril, junto con una radiografía anormal, hace probable la osteomielitis.', cutoff: 'Positiva si se toca hueso' },
      { metodo: 'Exploración neurológica en la osteomielitis vertebral', interpretacion: 'Fuerza, sensibilidad y control de esfínteres en todos los pacientes; un déficit nuevo o progresivo lleva a la cirugía inmediata.', cutoff: 'Cualquier déficit nuevo' }
    ],
    imagen: [
      { modalidad: 'Resonancia de columna con gadolinio', hallazgos: 'Primera elección ante la sospecha de osteomielitis vertebral: sensibilidad 97 %, especificidad 93 %. Muestra el absceso epidural o paravertebral; repetirla en 1 a 3 semanas si la primera no es típica.' },
      { modalidad: 'Radiografía simple', hallazgos: 'En la columna tarda 3 a 6 semanas en mostrar destrucción. En el pie diabético, en toda úlcera más profunda que la piel, con gas o cuerpo extraño. En la prótesis, una línea radiolúcida continua de más de 2 mm o una osteólisis focal en los 3 primeros años sugieren infección.' },
      { modalidad: 'Medicina nuclear', hallazgos: 'Columna sin resonancia: galio con tecnecio, TC o PET. Prótesis: una gammagrafía ósea negativa hace improbable la infección (fiable 2 años después de una cadera y 5 después de una rodilla); la gammagrafía con leucocitos y médula ósea tiene una exactitud cercana a 90 %.' },
      { modalidad: 'Resonancia del pie', hallazgos: 'Si la sonda y la radiografía dejan dudas, o para buscar un absceso; si no se puede, gammagrafía o PET.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Infección protésica: aguda, que es la posoperatoria temprana (menos de 4 semanas tras la cirugía) o la hematógena con menos de 3 semanas de síntomas, con biopelícula inmadura; y crónica, que es la posoperatoria diferida (4 semanas o más) o la hematógena con 3 semanas o más, con biopelícula madura. La definición EBJIS no usa el tiempo: clasifica la infección en improbable, probable o confirmada. Infección relacionada con fractura: temprana (menos de 2 semanas tras la fijación), diferida (3 a 10 semanas) y tardía (más de 10), y en su diagnóstico, criterios confirmatorios y sugestivos. Pie diabético: infección leve, moderada o grave según la IWGDF/IDSA, con o sin osteomielitis.',
    escalas: [
      { nombre: 'Osteomielitis vertebral: biopsia y antibiótico empírico (calculadora disponible)', componentes: 'Exploración neurológica, estabilidad hemodinámica, hemocultivos, serología de Brucella y biopsias previas.', formula: 'Déficit neurológico: cirugía inmediata y empírico ya. Sepsis o choque: empírico ya. Hemocultivo con S. aureus, S. lugdunensis o Brucella, o serología de Brucella fuertemente positiva en zona endémica: sin biopsia. Si no: biopsia guiada por imagen antes del antibiótico.', interpretacion: 'Empírico: vancomicina más cefalosporina de tercera o cuarta generación. Primera biopsia no diagnóstica: segunda biopsia, percutánea endoscópica o abierta, con cultivos de anaerobios, hongos, micobacterias y Brucella.' },
      { nombre: 'Infección protésica: definición EBJIS (calculadora disponible)', componentes: 'Clínica, PCR, recuento sinovial, alfa-defensina, cultivos, sonicación, histología y medicina nuclear.', formula: 'Confirmada, con un solo criterio: fístula o prótesis expuesta; más de 3000 leucocitos sinoviales/µL con más de 80 % de polimorfonucleares (cadera y rodilla); alfa-defensina de laboratorio; el mismo germen en 2 o más muestras; sonicación con más de 50 UFC/mL; 5 o más neutrófilos en cada uno de 5 campos; microorganismos en la histología. Probable: un signo clínico o una PCR mayor de 10 mg/L más otra prueba positiva. Improbable: todas negativas, con un recuento por debajo de 1500/µL y 65 % o una gammagrafía ósea negativa.', interpretacion: 'Varias pruebas sugestivas no confirman. La definición no indica un tratamiento ni separa aguda de crónica, y sus cifras sinoviales pueden no servir en otras articulaciones, sobre todo del miembro superior.' },
      { nombre: 'Infección protésica: retener o recambiar (calculadora disponible)', componentes: 'Origen, tiempo desde la cirugía o desde los síntomas, estabilidad de la prótesis, fístula o partes blandas, germen y si el paciente puede operarse.', formula: 'Aguda, con la prótesis estable, sin fístula y con un germen tratable: desbridamiento con retención (DAIR) y recambio de las piezas móviles. Crónica con tejidos sanos y germen conocido y tratable: recambio en un tiempo. Fístula o partes blandas comprometidas: dos tiempos con intervalo de 2 a 4 semanas. Germen desconocido o difícil de tratar: dos tiempos con intervalo largo.', interpretacion: 'El antibiótico dura 12 semanas en total con cualquier estrategia. Sin cirugía solo si el paciente la rechaza o el riesgo es vital, y entonces es supresión.' },
      { nombre: 'Infección protésica: aguda o crónica', componentes: 'Origen de la infección y tiempo transcurrido.', formula: 'Aguda: posoperatoria temprana, menos de 4 semanas tras la cirugía, o hematógena con menos de 3 semanas de síntomas; biopelícula inmadura; gérmenes virulentos como S. aureus y bacilos gramnegativos. Crónica: posoperatoria diferida, 4 semanas o más, o hematógena con 3 semanas o más; biopelícula madura; gérmenes poco virulentos como estafilococos coagulasa negativos y Cutibacterium.', interpretacion: 'Aguda: desbridamiento y retención con recambio de las piezas móviles. Crónica: retiro completo de la prótesis, en uno, dos o más tiempos.' },
      { nombre: 'Infección relacionada con fractura: criterios del consenso', componentes: 'Tabla 1 del consenso internacional.', formula: 'Confirmatorios: fístula, seno, dehiscencia de la herida o pus; el mismo germen en 2 muestras profundas o del implante; microorganismos en el tejido profundo con tinciones; más de 5 polimorfonucleares por campo en los casos crónicos o tardíos. Sugestivos: signos locales o sistémicos, derrame articular nuevo, secreción persistente, creciente o nueva, marcadores elevados, imagen sugestiva y germen en una sola muestra profunda.', interpretacion: 'Un criterio confirmatorio obliga a tratar; los sugestivos obligan a seguir investigando.' },
      { nombre: 'Duración del antibiótico según el escenario', componentes: 'Ensayos aleatorizados y consensos.', formula: 'Osteomielitis vertebral piógena: 6 semanas, que curaron igual que 12. Brucelar: 3 meses. Pie diabético sin cirugía: 6 semanas no fueron peores que 12; tras el desbridamiento, 3 no fueron inferiores a 6 en un ensayo piloto. Prótesis, con DAIR o con recambio: 12 semanas; 6 no demostraron ser no inferiores. Fractura con el implante retenido o recambiado: 12 semanas; retiro con la fractura consolidada: 6 semanas desde el retiro; resección segmentaria completa: 2 pueden bastar.', interpretacion: 'En el ensayo OVIVA, la vía oral en las primeras 6 semanas no fue inferior a la intravenosa y tuvo menos complicaciones del catéter (1,0 % frente a 9,4 %).' },
      { nombre: 'Antibiótico activo frente a la biopelícula', componentes: 'Germen y presencia de un implante.', formula: 'Estafilococos: rifampicina (300 a 450 mg c/12 h o 600 a 900 mg al día) combinada con una quinolona, o con cotrimoxazol, doxiciclina o ácido fusídico. Bacilos gramnegativos: quinolona. Estreptococos: betalactámico; la rifampicina no se recomienda porque no actúa sobre su biopelícula. Sin un fármaco activo frente a la biopelícula, el germen es difícil de tratar.', interpretacion: 'La rifampicina nunca va sola y se inicia con la herida seca y sin drenajes; en la prótesis, después de colocar la definitiva. La quinolona sola no sirve contra el estafilococo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Osteomielitis vertebral piógena',
      color: '#4a5d7a',
      definicion: 'Infección de los cuerpos vertebrales y del disco intervertebral (espondilodiscitis) en una columna sin implantes ni procedimientos previos: la guía IDSA la llama osteomielitis vertebral nativa. La infección asociada a un implante espinal o a un procedimiento sobre la columna, y el absceso epidural sin osteomielitis, quedan fuera de su alcance.',
      fisiopatologia: 'Suele resultar de la siembra hematógena del espacio discal desde un foco a distancia, porque el disco del adulto es avascular. Desde ahí puede extenderse al espacio paravertebral o al epidural y formar un absceso.',
      epidemiologia: 'Es la forma más frecuente de osteomielitis hematógena en los mayores de 50 años y supone 3 a 5 % de todas las osteomielitis. Incidencia de 2,4 por 100 000 habitantes, que sube a 6,5 entre los 50 y los 70 años. S. aureus es el germen principal; le siguen los estreptococos, las enterobacterias y otros bacilos gramnegativos. En Dinamarca, 6 % de las bacteriemias por S. aureus sin foco aparente en mayores de 50 años tenía una osteomielitis vertebral.',
      factores_riesgo: [
        'Edad avanzada',
        'Inmunosupresión',
        'Uso de drogas intravenosas',
        'Catéter venoso central',
        'Bacteriemia, sobre todo por S. aureus, o endocarditis',
        'Infección urinaria o de piel y tejidos blandos como puerta de entrada'
      ],
      clinica: 'Dolor dorsal o cervical localizado que aumenta con la actividad y la percusión, a veces irradiado al abdomen, la cadera, la pierna, el escroto, la ingle o el periné. La fiebre aparece hasta en 45 %. Lo típico es el dolor de espalda que no cede con las medidas conservadoras, con marcadores inflamatorios altos, y el diagnóstico que se retrasa meses porque se maneja como un proceso degenerativo.',
      criterios_dx: 'Sospecharla ante un dolor de espalda o de cuello nuevo con fiebre, con VSG o PCR elevadas, o con bacteriemia o endocarditis (fuerte, baja); también ante fiebre con síntomas neurológicos nuevos y ante un dolor de espalda nuevo tras una bacteriemia reciente por S. aureus (débil, baja). Se confirma con la resonancia y un germen en los hemocultivos, la serología de Brucella o la biopsia.',
      laboratorio: 'Dos juegos de hemocultivos y VSG y PCR basales en toda sospecha (fuerte, baja); los hemocultivos son positivos hasta en 50 % de las causadas por S. aureus. VSG o PCR elevadas tienen una sensibilidad de 94 a 100 %; los leucocitos pueden ser normales hasta en 40 %. En un cuadro subagudo en zona endémica, hemocultivos y serología de Brucella (fuerte, baja); con riesgo, hemocultivos para hongos, y PPD o IGRA si hay riesgo de tuberculosis (débil, baja). Patología en todo tejido obtenido (fuerte, baja).',
      imagen: 'Resonancia de columna (fuerte, baja): sensibilidad 97 %, especificidad 93 %. Su sello es la pérdida del límite entre el disco y la médula vertebral en T1, con hiperseñal del disco y del hueso en T2; el gadolinio muestra el absceso epidural o paravertebral. Si la primera no es típica, repetirla en 1 a 3 semanas. Sin resonancia: galio con tecnecio, TC o PET (débil, baja); un PET negativo la excluye. La radiografía tarda 3 a 6 semanas en mostrar destrucción.',
      dx_diferencial: 'Con un dolor de espalda y una resonancia anormal: neoplasia, hernia discal aguda con colapso del espacio y aplastamiento vertebral osteoporótico. La tuberculosis temprana puede limitarse al cuerpo vertebral y leerse como un tumor. Si la biopsia no aclara, electroforesis de proteínas para buscar un mieloma.',
      tx_farmacologico: 'Con la exploración neurológica normal y estable y la hemodinamia estable, diferir el empírico hasta tener el germen (débil, baja). Empírico, cuando hace falta: vancomicina más cefalosporina de tercera o cuarta generación; alternativa, daptomicina más quinolona. Dirigido: SAMS, cefazolina 1 a 2 g IV c/8 h, oxacilina 1,5 a 2 g IV c/4 a 6 h o ceftriaxona 2 g IV al día; SARM, vancomicina 15 a 20 mg/kg IV c/12 h o daptomicina 6 a 8 mg/kg al día; enterobacterias, cefepima 2 g c/12 h o ertapenem 1 g al día, o ciprofloxacino 500 a 750 mg VO c/12 h; Pseudomonas, cefepima 2 g c/8 a 12 h o meropenem 1 g c/8 h; estreptococo beta, penicilina G 20 a 24 millones de unidades al día o ceftriaxona 2 g. Duración: 6 semanas, parenteral u oral de alta biodisponibilidad (fuerte, baja); en el ensayo de Bernard, 6 semanas curaron igual que 12 (90,9 % en ambos grupos). En el ensayo OVIVA, la vía oral en las primeras 6 semanas no fue inferior a la intravenosa.',
      tx_intervencionista: 'Biopsia por aspiración guiada por imagen si los hemocultivos o la serología no dieron un germen asociado, es decir, S. aureus, S. lugdunensis o Brucella (fuerte, baja); no hace falta si lo dieron (fuerte, baja). Cirugía si hay déficit neurológico progresivo, deformidad progresiva o inestabilidad de la columna (fuerte, baja), o bacteriemia persistente o recurrente sin otra fuente o dolor que empeora pese al tratamiento adecuado (débil, baja).',
      criterios_tips: 'Si el paciente ya recibió antibiótico, suspenderlo 1 a 2 semanas antes de la biopsia es razonable cuando se puede. Los betalactámicos orales no sirven para el tratamiento inicial por su baja biodisponibilidad, y las quinolonas no se usan solas contra el estafilococo. Conviene la valoración por infectología y por cirugía de columna (débil, baja).',
      pronostico: 'Fracasa 10 a 30 % y la mortalidad va de 0 a 11 %. Le va peor con enfermedad de varios discos, absceso epidural, falta de cirugía, S. aureus, edad avanzada y comorbilidad importante.',
      algoritmo: [
        'Dolor de espalda nuevo con fiebre, PCR alta o bacteriemia',
        'Exploración neurológica, 2 hemocultivos, VSG y PCR',
        'Resonancia de columna con gadolinio',
        'Sin germen en sangre: biopsia guiada antes del antibiótico',
        '6 semanas de antibiótico dirigido; PCR hacia la cuarta semana'
      ]
    },
    {
      nombre: 'Osteomielitis vertebral con déficit neurológico o absceso epidural',
      color: '#7a2e3d',
      definicion: 'Osteomielitis vertebral nativa que se extiende al espacio epidural o paravertebral, o que compromete la médula o las raíces: déficit motor o sensitivo, incontinencia fecal o urinaria, o inestabilidad de la columna.',
      clinica: 'Dolor de espalda con debilidad, alteración sensitiva o pérdida del control de los esfínteres, a veces con sepsis. Por eso la exploración neurológica, motora, sensitiva y de esfínteres, forma parte de la evaluación inicial de todos los pacientes (fuerte, baja), junto con la búsqueda de signos de endocarditis.',
      criterios_dx: 'Resonancia con gadolinio que muestra el absceso epidural o paravertebral en un paciente con déficit neurológico nuevo o progresivo, o con inestabilidad o deformidad progresiva de la columna.',
      laboratorio: 'Hemocultivos antes del antibiótico, y VSG y PCR basales. Cuando la cirugía se indica por el absceso o por la complicación neurológica, la biopsia escisional durante la descompresión da el germen sin necesidad de una biopsia guiada previa.',
      imagen: 'Resonancia con gadolinio: es la que mejor muestra la extensión al espacio epidural o paravertebral.',
      tx_farmacologico: 'Antibiótico empírico de inmediato, junto con la cirugía, si hay déficit neurológico, con o sin sepsis o inestabilidad (fuerte, baja), y también con inestabilidad hemodinámica, sepsis, choque séptico o síntomas neurológicos graves o progresivos (débil, baja): vancomicina más cefalosporina de tercera o cuarta generación, o daptomicina más quinolona si hay alergia. Ajustar al germen y completar 6 semanas.',
      tx_intervencionista: 'Cirugía inmediata si hay déficit neurológico, con o sin sepsis (fuerte, baja), y también con deformidad progresiva o inestabilidad (fuerte, baja). Sus fines son retirar el tejido infectado, asegurar la irrigación para que cicatrice y mantener o recuperar la estabilidad. Puede ser anterior o posterior, en uno o varios tiempos, con o sin instrumentación; ninguna se comparó en ensayos.',
      criterios_uci: 'Sepsis, choque séptico o inestabilidad hemodinámica: antibiótico empírico sin esperar la biopsia.',
      pronostico: 'El absceso epidural concomitante se asocia con peor evolución, y un absceso epidural grande no drenado o drenado en parte es uno de los rasgos del paciente con más riesgo de fracaso.',
      algoritmo: [
        'Dolor de espalda con déficit motor, sensitivo o de esfínteres',
        'Resonancia con gadolinio urgente',
        'Hemocultivos y antibiótico empírico de inmediato',
        'Descompresión quirúrgica con biopsia escisional',
        'Ajustar al cultivo y completar 6 semanas'
      ]
    },
    {
      nombre: 'Osteomielitis vertebral sin germen, brucelar o tuberculosa',
      color: '#6b5a2e',
      definicion: 'Osteomielitis vertebral en la que la primera biopsia no da el germen, o causada por microorganismos que no crecen en los cultivos habituales: Brucella, Mycobacterium tuberculosis (mal de Pott), micobacterias no tuberculosas u hongos.',
      epidemiologia: 'La tuberculosis es la causa más frecuente de infección de la columna en el mundo. En los países de baja incidencia, el mal de Pott se ve en mayores de 40 años y en quienes vienen de zonas endémicas; en los de alta incidencia, en niños. La brucelar es frecuente en el Mediterráneo, América Latina, Oriente Medio, partes de África y Asia occidental: en una serie de Turquía, 24 % de las osteomielitis vertebrales fue por Brucella y 32 % por tuberculosis. Los hongos son raros: Aspergillus en el inmunodeprimido, y Candida o Aspergillus con drogas intravenosas o catéteres.',
      factores_riesgo: [
        'Origen o residencia en una zona endémica de brucelosis o de tuberculosis',
        'Inmunosupresión',
        'Drogas intravenosas o catéter venoso permanente',
        'Exposición a hongos endémicos: blastomicosis, coccidioidomicosis, histoplasmosis'
      ],
      clinica: 'Cuadro subagudo de dolor de espalda en quien viene de una zona endémica o tiene un factor de riesgo del huésped. La tuberculosis temprana puede limitarse al cuerpo vertebral y confundirse con un tumor.',
      criterios_dx: 'Brucella: hemocultivos y serología; una serología fuertemente positiva en zona endémica basta y evita la biopsia (fuerte, baja). Tuberculosis: tinción y cultivo de micobacterias en la biopsia, aunque el PPD o el IGRA sean negativos; la necrosis caseosa con células gigantes la apoya. La brucelar da granulomas no caseificantes con Ziehl-Neelsen negativo y cocobacilos gramnegativos en el Gram.',
      laboratorio: 'Primera biopsia guiada no diagnóstica: descartar anaerobios, hongos, Brucella y micobacterias (fuerte, baja); con cultivos bacterianos negativos, cultivos de hongos y micobacterias y amplificación de ácidos nucleicos bacterianos (débil, baja). Si crece un contaminante de la piel (estafilococo coagulasa negativo distinto de S. lugdunensis, Propionibacterium, difteroides) sin bacteriemia, repetir la biopsia (fuerte, baja). El IGRA es más sensible que el PPD (82,8 % frente a 58,6 % en un estudio). Si se sospecha Brucella, avisar al laboratorio por la incubación prolongada y el riesgo de contagio.',
      imagen: 'Orientan a tuberculosis la destrucción de 2 o más vértebras contiguas con sus placas, la extensión por el ligamento longitudinal anterior, la masa o colección paravertebral y la espondilitis que respeta el disco; suele tomar 3 o más cuerpos vertebrales, con abscesos paravertebrales grandes. En la tuberculosa y en la brucelar, las secuencias T1 muestran mejor la inflamación del cuerpo vertebral.',
      dx_diferencial: 'Neoplasia y mieloma (electroforesis de proteínas si la biopsia no aclara). Las micobacterias no tuberculosas, la aspergilosis, la blastomicosis y la coccidioidomicosis también dan granulomas sin caseificación.',
      tx_farmacologico: 'Brucella: 3 meses en total (fuerte, moderada). Los dos esquemas más usados son estreptomicina 2 a 3 semanas con doxiciclina 3 meses, o doxiciclina con rifampicina 3 meses; en una serie de 96 pacientes fracasó 20 %, sin diferencia entre ellos. Tuberculosis y hongos: según sus guías específicas (en esta app, el tema de tuberculosis). No se da cobertura empírica de anaerobios, hongos, Brucella ni micobacterias.',
      tx_intervencionista: 'Segunda biopsia guiada, biopsia percutánea endoscópica del disco o biopsia abierta (débil, baja). La endoscópica dio el germen en 90 % frente a 47 % de la guiada en un estudio. El mayor rendimiento de la biopsia guiada se asoció con obtener más de 2 mL de líquido.',
      algoritmo: [
        'Primera biopsia sin germen o con un contaminante de la piel',
        'Cultivos de anaerobios, hongos, micobacterias y Brucella',
        'Segunda biopsia guiada, endoscópica o abierta',
        'Brucella: doxiciclina con estreptomicina o rifampicina, 3 meses',
        'Tuberculosis u hongos: según su guía'
      ]
    },
    {
      nombre: 'Osteomielitis vertebral que no responde',
      color: '#8a4a1f',
      definicion: 'Osteomielitis vertebral con datos de fracaso pese al tratamiento: dolor persistente o progresivo, síntomas sistémicos, bacteriemia recurrente, déficit neurológico nuevo o fístula, con marcadores que no bajan.',
      epidemiologia: 'El fracaso va de 10 a 30 % en la mayoría de los estudios.',
      factores_riesgo: [
        'Diabetes mellitus',
        'Uso de drogas intravenosas',
        'Absceso epidural grande no drenado o drenado en parte',
        'Enfermedad de varios discos',
        'S. aureus, sobre todo resistente a meticilina',
        'Edad avanzada y comorbilidad importante'
      ],
      clinica: 'El dato más constante es el dolor dorsal intenso que persiste o reaparece. Pero muchos pacientes curados siguen con dolor: el dolor persistente, el déficit residual, los marcadores altos o la imagen, cada uno por sí solo, no definen el fracaso (débil, baja).',
      criterios_dx: 'Sospechar el fracaso si la VSG y la PCR siguen iguales o más altas a las 4 semanas (débil, baja), sobre todo con dolor o síntomas sistémicos. Una reducción de 25 a 33 % a las 4 semanas se asocia con menor riesgo; una VSG mayor de 50 mm/h y una PCR mayor de 2,75 mg/dL a las 4 semanas, con mayor riesgo.',
      laboratorio: 'VSG y PCR hacia la cuarta semana de tratamiento (débil, baja). Ante el fracaso, nuevas muestras por biopsia guiada o en la cirugía (débil, muy baja), con cultivos de hongos, Brucella y micobacterias en casos seleccionados.',
      imagen: 'No pedir resonancia de control si la respuesta clínica es buena (fuerte, baja): antes de las 4 semanas el hueso puede verse peor aunque el paciente mejore. Sí con mala respuesta (débil, baja), mirando sobre todo las partes blandas epidurales y paravertebrales (fuerte, baja): si empeoran a las 4 a 8 semanas, el fracaso llega a 44 %.',
      tx_farmacologico: 'Ajustar al germen de las nuevas muestras. Parte del panel de la guía alarga el tratamiento más de 6 semanas, seguido de 3 meses o más por vía oral, en quien tiene alto riesgo de fracaso (SARM, infección extensa), pero no hay datos que lo respalden y aumenta los efectos adversos, la resistencia y la colitis por C. difficile.',
      tx_intervencionista: 'Valoración conjunta por cirugía de columna e infectología (débil, muy baja). No operar solo porque la imagen ósea empeoró a las 4 a 6 semanas si la clínica y los marcadores mejoran (débil, baja). Sí con bacteriemia persistente o recurrente sin otra fuente, o con dolor que empeora (débil, baja).',
      algoritmo: [
        'Dolor que persiste o reaparece, fiebre o bacteriemia',
        'VSG y PCR a las 4 semanas: ¿iguales o más altas?',
        'Resonancia mirando las partes blandas epidurales y paravertebrales',
        'Nuevas muestras: biopsia guiada o quirúrgica',
        'Cirugía de columna e infectología juntas'
      ]
    },
    {
      nombre: 'Osteomielitis del pie diabético',
      color: '#2e5a4a',
      definicion: 'Infección del hueso del pie en una persona con diabetes, que se busca en toda úlcera infectada o más profunda que la piel. La clasificación IWGDF/IDSA de la infección del pie (leve, moderada o grave) se completa con "con o sin osteomielitis".',
      epidemiologia: 'S. aureus, solo o con otros gérmenes, predomina en las infecciones superficiales. Las crónicas y las graves suelen ser polimicrobianas: bacilos gramnegativos aerobios, sobre todo en climas cálidos, y anaerobios estrictos junto a los cocos grampositivos.',
      factores_riesgo: [
        'Úlcera más profunda que la piel',
        'Enfermedad arterial periférica',
        'Neuropatía con pérdida de la sensibilidad protectora',
        'Úlcera o amputación previa'
      ],
      clinica: 'Infección del pie: 2 o más signos de inflamación (enrojecimiento, calor, induración, dolor o sensibilidad) o secreción purulenta. La neuropatía y la isquemia pueden atenuarlos, y la fiebre y la leucocitosis suelen faltar en la infección leve y en la moderada. Hueso visible o palpable en el fondo de la úlcera.',
      criterios_dx: 'Probable con una sonda al hueso positiva (tocar el hueso con una sonda metálica estéril) junto con una radiografía anormal; la VSG, la PCR o la procalcitonina altas la apoyan. En la duda, resonancia; si no se puede, gammagrafía o PET.',
      laboratorio: 'Muestra de tejido por curetaje o biopsia para cultivo y Gram, nunca por hisopo; considerar la biopsia ósea. VSG, PCR o procalcitonina elevadas apoyan la osteomielitis; unos valores normales no descartan un absceso del pie.',
      imagen: 'Radiografía simple en toda úlcera más profunda que la piel, con gas o con cuerpo extraño. Resonancia si la duda persiste o se sospecha un absceso.',
      tx_farmacologico: 'Infección moderada o grave: antibiótico empírico parenteral de amplio espectro contra grampositivos, gramnegativos y anaerobios estrictos, ajustado después a la respuesta y al cultivo. Considerar el tratamiento de la osteomielitis solo con antibiótico cuando no hace falta incisión ni drenaje para controlar la infección. Duración: sin cirugía, 6 semanas no fueron peores que 12 (remisión de 60 % frente a 70 %, p 0,50, en 40 pacientes) y dieron menos efectos digestivos (15 % frente a 45 %); tras el desbridamiento quirúrgico, 3 semanas no fueron inferiores a 6 (remisión de 84 % frente a 73 %, ensayo piloto de 93 pacientes). En el ensayo OVIVA, la vía oral no fue inferior a la intravenosa en las primeras 6 semanas.',
      tx_intervencionista: 'En la infección moderada o grave, valorar de urgencia la cirugía para retirar el tejido necrótico, incluido el hueso infectado, liberar compartimentos y drenar abscesos. Buscar enfermedad arterial periférica y, si la hay, revascularizar una vez controlada la infección.',
      criterios_uci: 'Infección grave: la que se acompaña de signos sistémicos de sepsis. Amenaza la extremidad y puede requerir hospitalización y amputación de una parte del pie.',
      criterios_tips: 'La infección de partes blandas sin hueso se trata 1 a 2 semanas, más si resuelve despacio o hay isquemia grave. La infección leve se trata por vía oral contra S. aureus y estreptococos beta.',
      pronostico: 'En el ensayo de Tone, 65 % de los tratados sin cirugía logró la remisión, definida como cicatrización completa sin recurrencia ni necesidad de resección o amputación al menos 12 meses después de terminar el antibiótico.',
      algoritmo: [
        'Úlcera infectada o profunda en una persona con diabetes',
        'Sonda al hueso y radiografía simple',
        'Las dos positivas: osteomielitis probable; en duda, resonancia',
        'Cultivo de tejido o biopsia ósea, nunca hisopo',
        'Cirugía si hay que drenar; si no, puede bastar el antibiótico'
      ]
    },
    {
      nombre: 'Infección de prótesis articular aguda',
      color: '#5a4e8a',
      definicion: 'Infección de una prótesis con biopelícula todavía inmadura: la posoperatoria temprana, en las 4 semanas siguientes a la cirugía, o la hematógena con menos de 3 semanas de síntomas. Es la que puede curarse conservando la prótesis.',
      fisiopatologia: 'Dos tercios se adquieren por inoculación durante la cirugía; las demás, por vía hematógena desde un foco a distancia o por contigüidad. Las bacterias se adhieren al implante y forman una biopelícula que madura en unas 4 semanas. El cuerpo extraño reduce más de 100 000 veces la dosis de S. aureus necesaria para infectar, y dentro de la biopelícula las bacterias son hasta 1000 veces más resistentes.',
      epidemiologia: 'Afecta a 1 a 2 % de las artroplastias primarias y a 4 % de las revisiones: menos de 1 % en cadera y hombro, menos de 2 % en rodilla y 1,9 a 10,3 % en codo. La aguda la causan gérmenes virulentos: S. aureus, estreptococos, enterococos y bacilos gramnegativos. Tras una bacteriemia por S. aureus, el riesgo de que se infecte una prótesis llega a 34 %.',
      factores_riesgo: [
        'Problemas de cicatrización tras el implante: secreción prolongada, dehiscencia o infección superficial',
        'Bacteriemia, sobre todo por S. aureus',
        'Revisión previa de la prótesis',
        'Foco infeccioso a distancia: urinario, respiratorio o cutáneo'
      ],
      clinica: 'Dolor articular agudo, fiebre, articulación roja y tumefacta, secreción prolongada o dehiscencia de la herida. La fístula que comunica con la articulación y la prótesis expuesta son los únicos hallazgos clínicos totalmente específicos.',
      criterios_dx: 'Definición EBJIS: confirmada con una fístula o con un solo criterio de laboratorio confirmatorio (más de 3000 leucocitos sinoviales/µL con más de 80 % de polimorfonucleares en cadera o rodilla, alfa-defensina de laboratorio positiva, el mismo germen en 2 o más muestras, sonicación con más de 50 UFC/mL o 5 neutrófilos en cada uno de 5 campos). En las primeras semanas tras la cirugía, la PCR y el recuento sinovial deben leerse con especial cuidado.',
      laboratorio: 'Hemocultivos y artrocentesis antes del antibiótico: recuento, porcentaje de polimorfonucleares y cultivo en frascos de hemocultivo. La alfa-defensina de flujo lateral (sensibilidad 54 %, especificidad 99 %) sirve para confirmar, no para descartar, y ayuda en las 6 primeras semanas, cuando la especificidad del recuento baja a 60 %. En la cirugía, varias muestras de tejido (EBJIS pide al menos 5), sin hisopos ni muestras de la fístula, y sonicación de las piezas retiradas.',
      tx_farmacologico: 'Tras el desbridamiento, empírico IV y luego dirigido, 12 semanas en total, de ordinario 2 IV y el resto por vía oral. Estafilococo sensible a meticilina: cefazolina 2 g IV c/8 h con rifampicina 450 mg c/12 h, y después levofloxacino 500 mg c/12 h (o cotrimoxazol 960 mg c/8 h o doxiciclina 100 mg c/12 h) con rifampicina; resistente: vancomicina 1 g IV c/12 h con rifampicina, y después igual. Estreptococo: penicilina G 5 millones de unidades c/6 h o ceftriaxona 2 g al día 2 semanas, y después amoxicilina 1 g c/8 h. Enterobacterias: ciprofloxacino 750 mg VO c/12 h. La rifampicina nunca va sola y se inicia con la herida seca y sin drenajes. En el ensayo DATIPO, 6 semanas no demostraron ser no inferiores a 12: infección persistente de 18,1 % frente a 9,4 %.',
      tx_intervencionista: 'Desbridamiento con retención de la prótesis (DAIR): desbridamiento radical, sinovectomía, excisión de fístulas, lavado y recambio de las piezas móviles; la artroscopia no se recomienda, y sin cambiar las piezas móviles el fracaso es alto. El éxito supera 80 % si la prótesis está estable, el germen es sensible a un antibiótico activo frente a la biopelícula, no hay fístula ni partes blandas comprometidas y los síntomas llevan menos de 3 semanas; llega a 90 % si es sensible a rifampicina (grampositivos) o a ciprofloxacino (gramnegativos).',
      criterios_tips: 'En la infección hematógena, buscar y eliminar el foco de la bacteriemia.',
      criterios_trasplante: 'Prótesis aflojada, fístula, síntomas de 3 semanas o más o germen difícil de tratar: ya no es candidata a DAIR, sino a recambio.',
      algoritmo: [
        'Prótesis dolorosa, roja o con secreción en las 4 semanas tras la cirugía',
        'O menos de 3 semanas de síntomas tras una bacteriemia',
        'Artrocentesis: recuento, polimorfonucleares y cultivo',
        'Prótesis estable y sin fístula: DAIR con recambio de piezas móviles',
        'Antibiótico activo frente a la biopelícula, 12 semanas en total'
      ]
    },
    {
      nombre: 'Infección de prótesis articular crónica',
      color: '#3d6b8a',
      definicion: 'Infección de una prótesis con biopelícula madura: la posoperatoria diferida, a las 4 semanas o más de la cirugía, o la hematógena con 3 semanas o más de síntomas. Suele ser de bajo grado y obliga a retirar la prótesis.',
      epidemiologia: 'La causan gérmenes poco virulentos, sobre todo estafilococos coagulasa negativos y Cutibacterium, y aparece entre 3 meses y 3 años después de la cirugía. Cutibacterium predomina tras la prótesis de hombro y los gramnegativos tras la de cadera.',
      factores_riesgo: [
        'Aflojamiento temprano de la prótesis',
        'Problemas de cicatrización tras el implante',
        'Revisiones previas de la prótesis'
      ],
      clinica: 'Dolor crónico, a veces sin nada más, aflojamiento temprano de la prótesis o fístula. La fiebre y el eritema son específicos pero poco sensibles; el dolor y la movilidad reducida, sensibles pero comunes al fracaso aséptico. El aflojamiento temprano se debe a una infección oculta con más frecuencia que el tardío.',
      criterios_dx: 'Definición EBJIS de tres niveles. Confirmada con un solo criterio confirmatorio. Probable con un signo clínico o una PCR mayor de 10 mg/L más otra prueba positiva: recuento sinovial mayor de 1500/µL o más de 65 % de polimorfonucleares, un cultivo aislado de un germen virulento, histología con 5 neutrófilos en un campo o gammagrafía con leucocitos positiva. Improbable si todas son negativas. Varias pruebas sugestivas juntas no confirman.',
      laboratorio: 'Una PCR mayor de 10 mg/L sin otra causa se asocia con infección, pero normal no la descarta: con una PCR normal se pierde un tercio de las crónicas de bajo grado. La VSG y el dímero D no añaden nada. Artrocentesis antes de toda revisión de una prótesis dolorosa. En la revisión: al menos 5 muestras de tejido con instrumentos separados, sin antibiótico en las 2 semanas previas (la profilaxis sí se da), incubación de 14 días y sonicación del implante.',
      imagen: 'Radiografías seriadas: una línea radiolúcida continua de más de 2 mm o una osteólisis focal en los 3 primeros años sugieren infección, sin ser sensibles ni específicas. Gammagrafía ósea trifásica: fiable solo 2 años después de una cadera y 5 después de una rodilla, y negativa hace improbable la infección. Gammagrafía con leucocitos y médula ósea: exactitud cercana a 90 %. PET con FDG: sensibilidad de 82 % y especificidad de 87 %.',
      dx_diferencial: 'Fracaso aséptico: aflojamiento, inestabilidad o fractura periprotésica. El recuento sinovial da falsos positivos en la artritis reumatoide, la fractura periprotésica, la luxación y el posoperatorio temprano; la alfa-defensina, en la metalosis, la gota y las artritis inflamatorias. El par metal-metal puede simular pus con un recuento normal.',
      tx_farmacologico: '12 semanas de antibiótico en total con cualquier estrategia, de ordinario 2 IV y luego por vía oral, con los mismos esquemas por germen que en la infección aguda. En el recambio en dos tiempos no se dan "vacaciones" de antibiótico ni se punciona antes de reimplantar; tras la reimplantación, 6 semanas más, 12 en total desde la explantación. La rifampicina se inicia después de colocar la prótesis definitiva, con la herida seca y sin drenajes; en mayores de 75 años, 300 mg c/12 h. En el ensayo DATIPO, 6 semanas dieron más infección persistente que 12.',
      tx_intervencionista: 'Retirar la prótesis. En un tiempo: partes blandas intactas o poco comprometidas, sin fístula, buen hueso, sin revisiones previas y germen conocido que no sea difícil de tratar; éxito de 85 a 90 %. En dos tiempos con intervalo corto de 2 a 4 semanas: fístula o partes blandas comprometidas con un germen conocido y tratable. La reinfección fue parecida en uno y en dos tiempos (8,2 % y 7,9 %). La terapia con presión negativa no se recomienda.',
      pronostico: 'El riesgo de reinfección es alto si hay más de 3 comorbilidades y la VSG o la PCR están altas antes de reimplantar.',
      algoritmo: [
        'Prótesis dolorosa o aflojada antes de lo esperado',
        'PCR y artrocentesis antes de cualquier revisión',
        'Clasificar con la definición EBJIS',
        'Un tiempo si los tejidos están sanos y el germen es tratable; si no, dos',
        '12 semanas de antibiótico en total'
      ]
    },
    {
      nombre: 'Infección de prótesis articular por germen difícil de tratar',
      color: '#7a1f3d',
      definicion: 'Infección protésica causada por un germen sin un antibiótico activo frente a la biopelícula: estafilococo resistente a rifampicina, bacilo gramnegativo resistente a ciprofloxacino, enterococo o Candida. Con la prótesis colocada, la biopelícula no se puede erradicar.',
      criterios_dx: 'Infección protésica confirmada por los criterios EBJIS con un germen cuyo antibiograma no deja un antibiótico activo frente a la biopelícula: resistencia a rifampicina en el estafilococo o a ciprofloxacino en el gramnegativo, o un enterococo o una Candida.',
      laboratorio: 'Antibiograma de cada aislamiento, con la sensibilidad a rifampicina y a ciprofloxacino; sensibilidad a gentamicina de alto nivel en el enterococo antes de combinarla; niveles de vancomicina al menos una vez por semana (área de 24 horas de 400 a 600 mg·h/L si es S. aureus resistente a meticilina); leucocitos, PCR, creatinina y transaminasas 2 veces por semana.',
      tx_farmacologico: 'Estafilococo resistente a rifampicina: vancomicina IV 2 semanas y después supresión durante 1 año o más con cotrimoxazol, doxiciclina o clindamicina según la sensibilidad. Enterococo sensible a penicilina: ampicilina 2 g IV c/6 h con gentamicina (solo si es sensible a alto nivel) 2 a 3 semanas, y después amoxicilina 1 g c/8 h; resistente: vancomicina y después linezolid 600 mg c/12 h, 4 semanas como máximo. Gramnegativo resistente a ciprofloxacino: según la sensibilidad (meropenem, colistina o fosfomicina IV) y después supresión oral. Candida sensible a fluconazol: caspofungina 70 mg el primer día y luego 50 mg al día 2 semanas, y fluconazol 400 mg al día como supresión durante 1 año o más.',
      tx_intervencionista: 'Recambio en dos tiempos con intervalo largo: 8 semanas según una revisión; 4 a 6 según otra, que aconseja no pasar de 8. En el paciente multimórbido sin necesidad funcional, retiro definitivo o fístula estable.',
      criterios_tips: 'El antibiótico sin cirugía solo se acepta si el paciente la rechaza o el riesgo quirúrgico es vital, y entonces es supresión, no curación. La supresión conviene al paciente multimórbido con germen conocido y prótesis sin aflojar; al suspenderla, la recaída pasa de 80 %.',
      pronostico: 'Con el enterococo resistente a vancomicina el plan es individual: retirar el implante o suprimir de por vida.',
      algoritmo: [
        'Infección protésica con antibiograma completo',
        '¿Queda un antibiótico activo frente a la biopelícula?',
        'No: germen difícil de tratar',
        'Recambio en dos tiempos con intervalo largo',
        'Si no se puede operar: supresión oral prolongada'
      ]
    },
    {
      nombre: 'Infección relacionada con fractura',
      color: '#6b4a2e',
      definicion: 'Infección de una fractura tratada con material de fijación. A diferencia de la prótesis, el material busca la consolidación y puede retirarse cuando la fractura cura, lo que elimina la biopelícula; por eso erradicar la infección no siempre es el primer objetivo.',
      epidemiologia: 'Complica de 1 a 30 % de los pacientes de trauma ortopédico. Hasta un tercio es polimicrobiana, con resistencia de hasta 30 % en ese grupo; los cultivos negativos van de 1 a 16 %.',
      factores_riesgo: [
        'Fractura abierta y lesión grave de partes blandas',
        'Tabaquismo',
        'Diabetes y mal control glucémico',
        'Desnutrición u obesidad',
        'Insuficiencia arterial grave'
      ],
      clinica: 'Temprana (menos de 2 semanas tras la fijación): signos locales clásicos y secreción de la herida, a veces con reacción sistémica, por gérmenes virulentos como S. aureus. Diferida (3 a 10 semanas) y tardía (más de 10): biopelícula que madura, necrosis ósea y osteólisis, a menudo con una fractura que no consolida.',
      criterios_dx: 'Confirmatorios, que confirman la infección y obligan a tratar: fístula, seno, dehiscencia de la herida, secreción purulenta o pus; el mismo germen en cultivos de al menos 2 muestras profundas o del implante; microorganismos en el tejido profundo con tinciones; más de 5 polimorfonucleares por campo en los casos crónicos o tardíos. Sugestivos, que obligan a seguir buscando: enrojecimiento, tumefacción o fiebre; derrame articular nuevo; secreción persistente, creciente o nueva; VSG, leucocitos o PCR elevados; imagen sugestiva; germen en una sola muestra profunda.',
      laboratorio: 'Muestras profundas obligatorias en la cirugía, al inicio del procedimiento: de preferencia 5, con instrumentos separados, de los alrededores de la fractura y del implante, para microbiología e histología. Analítica basal (PCR, hemograma, electrolitos, función hepática y renal) y vigilancia al menos semanal con antibiótico IV. Con cultivos negativos, sonicación del implante o PCR molecular.',
      tx_farmacologico: 'Sin antibiótico antes del desbridamiento salvo sepsis; empírico IV justo después de tomar las muestras: lipopéptido o glucopéptido más un agente contra bacilos gramnegativos, ajustado al cultivo. Con el implante retenido solo erradica un antibiótico activo frente a la biopelícula (rifampicina combinada contra estafilococos, quinolona contra gramnegativos): 12 semanas en total. Retiro con la fractura consolidada: 6 semanas desde el retiro, por vía oral en cuanto haya antibiograma. Supresión: hasta que la fractura consolide lo bastante para retirar el implante, y 1 a 2 semanas más. SAMS: flucloxacilina 2 g IV c/6 h; SARM: vancomicina con un área de 24 horas de 400 a 600 mg·h/L; perseguir un valle de 15 a 20 mg/L se asocia a más daño renal. Rifampicina 300 a 450 mg c/12 h o 600 a 900 mg al día, con la herida cerrada; la quinolona sola no sirve contra el estafilococo.',
      tx_intervencionista: 'Dos estrategias: desbridamiento con retención del implante (DAIR), o retiro si la fractura consolidó y recambio, en uno o varios tiempos, si no. La estabilidad de la fractura es clave: si el implante y la fractura están inestables o la reducción no es aceptable, retirar o recambiar. Desbridar hasta el hueso con sangrado puntiforme uniforme, lavar con solución salina a baja presión y sin aditivos, manejar el espacio muerto, considerar el antibiótico local y cubrir las partes blandas cuanto antes; la presión negativa, solo como puente de una semana.',
      criterios_tips: 'Si el primer desbridamiento llega más de 4 semanas después del inicio de los síntomas y el implante no puede retirarse, el antibiótico probablemente suprime y no erradica. Con una resección segmentaria completa del hueso muerto, 2 semanas pueden bastar. Con la infección confirmada y cultivos negativos, cubrir lo más probable; si no se confirmó, observar sin antibiótico.',
      pronostico: 'Puede terminar en pérdida funcional permanente o amputación. Se sigue al menos 12 meses después de terminar la cirugía y el antibiótico, y no hay evidencia suficiente para retirar de rutina el implante tras la consolidación.',
      algoritmo: [
        'Herida con fístula o pus tras una osteosíntesis',
        'Muestras profundas antes del antibiótico, salvo sepsis',
        'Empírico: glucopéptido o lipopéptido más antigramnegativo',
        'Fractura estable: DAIR; consolidada: retirar; inestable: recambiar',
        '12 semanas con retención; 6 desde el retiro si consolidó'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Casi todas empiezan en el hospital: la osteomielitis vertebral para la biopsia o la cirugía, la prótesis y la fractura para el desbridamiento, y el pie diabético con infección moderada o grave. El paso a la vía oral, cuando hay un fármaco biodisponible y activo, no empeora los resultados y evita las complicaciones del catéter.',
    parametros: [
      'Exploración neurológica seriada en la osteomielitis vertebral',
      'VSG y PCR basales y hacia la cuarta semana',
      'Hemograma, PCR, creatinina y transaminasas 1 a 2 veces por semana con antibiótico IV',
      'Niveles de vancomicina semanales: área de 24 horas de 400 a 600 mg·h/L en el S. aureus resistente a meticilina',
      'Linezolid: lactato y hemograma semanales',
      'Herida seca y drenajes retirados antes de iniciar la rifampicina'
    ],
    criterios_uci_general: 'Déficit neurológico o absceso epidural: cirugía inmediata y antibiótico empírico. Sepsis o choque: hemocultivos y empírico sin esperar las muestras de la cirugía. Pie diabético con signos sistémicos: infección grave, con cirugía urgente si hay que drenar.',
    criterios_tips_general: 'La artritis séptica de articulación nativa, la artrocentesis y la artritis tuberculosa están en el tema de osteoartritis y artritis séptica; la brucelosis sistémica, en el de zoonosis bacterianas; el tratamiento antituberculoso, en el de tuberculosis.',
    criterios_trasplante_general: 'Osteomielitis vertebral con marcadores que no bajan a las 4 semanas: resonancia y nuevas muestras. Prótesis aflojada, con fístula o con germen difícil de tratar: recambio, no DAIR. Fractura inestable o sin signos de consolidación: la supresión no funcionará, y hay que retirar o recambiar.',
    prevencion: 'Profilaxis antibiótica 30 a 60 minutos antes de la incisión en la cirugía protésica, que no se suspende en la revisión. En la fractura, dejar de fumar, corregir la desnutrición y la isquemia y mantener la glucemia intraoperatoria entre 140 y 180 mg/dL. Tras una bacteriemia por S. aureus en un portador de prótesis, pensar en la siembra de la prótesis y buscar el foco.'
  }
};

export const compCites = {
  'Osteomielitis vertebral piógena': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1, 8, 10], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Osteomielitis vertebral con déficit neurológico o absceso epidural': {
    definicion: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], pronostico: [1]
  },
  'Osteomielitis vertebral sin germen, brucelar o tuberculosa': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1]
  },
  'Osteomielitis vertebral que no responde': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1]
  },
  'Osteomielitis del pie diabético': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_farmacologico: [2, 11, 12, 10], tx_intervencionista: [2], criterios_uci: [2], criterios_tips: [2], pronostico: [11]
  },
  'Infección de prótesis articular aguda': {
    definicion: [5, 4], fisiopatologia: [4, 5], epidemiologia: [4, 5], clinica: [4, 3], criterios_dx: [3], laboratorio: [3, 4], tx_farmacologico: [5, 4, 9], tx_intervencionista: [4, 5], criterios_tips: [4], criterios_trasplante: [5, 4]
  },
  'Infección de prótesis articular crónica': {
    definicion: [5, 4], epidemiologia: [4, 5], clinica: [3, 4, 5], criterios_dx: [3], laboratorio: [3, 4, 5], imagen: [3, 4], dx_diferencial: [3, 5], tx_farmacologico: [4, 5, 9], tx_intervencionista: [4, 5], pronostico: [5]
  },
  'Infección de prótesis articular por germen difícil de tratar': {
    definicion: [5], criterios_dx: [3, 5], laboratorio: [5, 13], tx_farmacologico: [5], tx_intervencionista: [5, 4], criterios_tips: [5, 4], pronostico: [5]
  },
  'Infección relacionada con fractura': {
    definicion: [6], epidemiologia: [6, 7], clinica: [6], criterios_dx: [6], laboratorio: [6, 7], tx_farmacologico: [7, 6, 13], tx_intervencionista: [6, 7], criterios_tips: [7], pronostico: [6]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Dolor de espalda nuevo con fiebre y PCR alta', p: 'Osteomielitis vertebral', desc: 'Hemocultivos, VSG, PCR y resonancia con gadolinio.' },
  { s: 'Dolor dorsal semanas después de una bacteriemia por S. aureus', p: 'Osteomielitis vertebral', desc: 'Resonancia; si la confirma y los hemocultivos dieron S. aureus, no hace falta biopsia.' },
  { s: 'Dolor de espalda con debilidad de las piernas o retención urinaria', p: 'Absceso epidural', desc: 'Resonancia urgente, antibiótico empírico y cirugía inmediata.' },
  { s: 'Espondilitis subaguda en un paciente de una zona endémica de brucelosis', p: 'Osteomielitis vertebral brucelar', desc: 'Serología y hemocultivos; 3 meses de doxiciclina con estreptomicina o rifampicina.' },
  { s: 'Tres vértebras destruidas con un absceso paravertebral grande y el disco respetado', p: 'Mal de Pott', desc: 'Tinción y cultivo de micobacterias en la biopsia aunque el IGRA sea negativo.' },
  { s: 'VSG y PCR sin cambios a las 4 semanas de tratamiento', p: 'Posible fracaso de la osteomielitis vertebral', desc: 'Resonancia mirando las partes blandas, nuevas muestras, cirugía e infectología.' },
  { s: 'Se toca hueso con la sonda en una úlcera del pie diabético', p: 'Osteomielitis del pie diabético', desc: 'Con una radiografía anormal es probable; cultivo de tejido o biopsia ósea, nunca hisopo.' },
  { s: 'Prótesis de rodilla roja y caliente a las 2 semanas de la cirugía', p: 'Infección protésica aguda', desc: 'Artrocentesis y DAIR con recambio de las piezas móviles si está estable.' },
  { s: 'Fístula que comunica con una prótesis', p: 'Infección protésica confirmada', desc: 'No necesita otra prueba para el diagnóstico, y ya no es candidata a DAIR.' },
  { s: 'Prótesis de cadera que se afloja al año de colocada, con dolor y PCR normal', p: 'Infección protésica crónica de bajo grado', desc: 'La PCR normal no la descarta: artrocentesis antes de la revisión.' },
  { s: 'Estafilococo resistente a rifampicina en una prótesis infectada', p: 'Germen difícil de tratar', desc: 'Recambio en dos tiempos con intervalo largo o supresión prolongada.' },
  { s: 'Secreción purulenta sobre una placa de tibia', p: 'Infección relacionada con fractura', desc: 'Muestras profundas, desbridamiento y empírico después de tomarlas.' }
];

export const escalaRefs = {
  'Osteomielitis vertebral: biopsia y antibiótico empírico (calculadora disponible)': [1],
  'Infección protésica: definición EBJIS (calculadora disponible)': [3],
  'Infección protésica: retener o recambiar (calculadora disponible)': [4, 5],
  'Infección protésica: aguda o crónica': [5],
  'Infección relacionada con fractura: criterios del consenso': [6],
  'Duración del antibiótico según el escenario': [1, 7, 8, 9, 10, 11, 12],
  'Antibiótico activo frente a la biopelícula': [4, 5, 7]
};

export const escalaCalc = {
  'Osteomielitis vertebral: biopsia y antibiótico empírico (calculadora disponible)': 'osteomielitisVertebral',
  'Infección protésica: definición EBJIS (calculadora disponible)': 'ebjisProtesis',
  'Infección protésica: retener o recambiar (calculadora disponible)': 'estrategiaProtesis'
};

export const compGroups = [
  { title: 'Osteomielitis vertebral', items: ['Osteomielitis vertebral piógena', 'Osteomielitis vertebral con déficit neurológico o absceso epidural', 'Osteomielitis vertebral sin germen, brucelar o tuberculosa', 'Osteomielitis vertebral que no responde'] },
  { title: 'Pie diabético', items: ['Osteomielitis del pie diabético'] },
  { title: 'Infección de prótesis articular', items: ['Infección de prótesis articular aguda', 'Infección de prótesis articular crónica', 'Infección de prótesis articular por germen difícil de tratar'] },
  { title: 'Infección relacionada con fractura', items: ['Infección relacionada con fractura'] }
];

export const complicacionesIntro = 'Nueve fichas en cuatro grupos. Osteomielitis vertebral: la piógena, la que compromete la médula o forma un absceso epidural, la que no da germen o es brucelar o tuberculosa, y la que no responde. Pie diabético: la osteomielitis. Infección de prótesis articular: la aguda, la crónica y la causada por un germen difícil de tratar. Y la infección relacionada con fractura. La artritis séptica de articulación nativa está en el tema de osteoartritis y artritis séptica.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'En la columna van primero la resonancia con gadolinio y los hemocultivos, y la biopsia guiada por imagen solo si la sangre no dio el germen. En la prótesis, la artrocentesis antes de cualquier revisión y la definición EBJIS de tres niveles. En la fractura, los criterios confirmatorios del consenso. En el pie diabético, la sonda al hueso con la radiografía. En todas, la muestra profunda se toma antes del antibiótico, salvo que haya sepsis o compromiso neurológico.';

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
  root: { title: 'Infección osteoarticular', color: '#4a5d7a', target: 'definicion' },
  branches: [
    { title: 'Vertebral', sub: 'Hematógena, sin implantes', color: '#4a5d7a', target: 'complicaciones', leaves: [
      { title: 'Piógena', sub: 'Biopsia si la sangre no dio germen', color: '#4a5d7a', target: 'complicaciones' },
      { title: 'Con déficit neurológico', sub: 'Cirugía y antibiótico ya', color: '#7a2e3d', target: 'complicaciones' }
    ] },
    { title: 'Pie diabético', sub: 'Sonda al hueso y radiografía', color: '#2e5a4a', target: 'complicaciones', leaves: [
      { title: 'Sin necesidad de drenaje', sub: 'Puede bastar el antibiótico', color: '#2e5a4a', target: 'complicaciones' },
      { title: 'Moderada o grave', sub: 'Valorar cirugía urgente', color: '#2e5a4a', target: 'complicaciones' }
    ] },
    { title: 'Prótesis', sub: 'Definición EBJIS', color: '#5a4e8a', target: 'clasificacion', leaves: [
      { title: 'Aguda', sub: 'DAIR, 12 semanas', color: '#5a4e8a', target: 'complicaciones' },
      { title: 'Crónica', sub: 'Recambio en uno o dos tiempos', color: '#3d6b8a', target: 'complicaciones' }
    ] },
    { title: 'Fractura', sub: 'Criterios confirmatorios', color: '#6b4a2e', target: 'complicaciones', leaves: [
      { title: 'Fractura estable', sub: 'DAIR, 12 semanas', color: '#6b4a2e', target: 'complicaciones' },
      { title: 'Consolidada', sub: 'Retirar, 6 semanas', color: '#6b4a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3, 4, 6], no_invasivos: [1, 2], imagen: [1, 2, 3, 4] };
export const clasificacionCite = [2, 3, 5, 6];
export const seguimientoCite = [1, 3, 4, 5, 6, 7, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
