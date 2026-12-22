// topics/zoonosis-bacterianas-clasicas/content.js - Brucelosis, fiebre tifoidea, leptospirosis y tétanos (módulo
// 131, Infectología, "Infecciones tropicales, zoonosis y parasitosis"); cubre el ítem del temario "Zoonosis y
// enfermedades bacterianas clásicas (brucelosis, fiebre tifoidea, leptospirosis, tétanos)".
//
// Fuentes, leídas antes de escribir. Ninguna es una guía con grados salvo [4], que gradúa con GRADE su tabla 2;
// lo demás son revisiones y un consenso, y el texto no inventa grados que no traen.
//   [1] Qureshi 2023, revisión de brucelosis (Ann Med, CC BY), en el repo, 24 págs., leída entera. Pasajes:
//         - "Doxycycline and rifampin ... form the basis for treating all types of human brucellosis."
//         - "Rifampicin should be used cautiously and never alone to avoid multidrug-resistant tuberculosis."
//         - Recaídas de 5 a 15 %, "repeated serological testing for one year".
//       Su tabla 4 dice "Doxycycline 500 mg every six hours orally for 6 weeks or 2.2 mg/kg IV every 12 h": es la
//       dosis de la tetraciclina, no de la doxiciclina. Esa fila no se usa; la dosis sale de [2]. Por la misma
//       desconfianza no se usan sus dosis pediátricas ni su fila de profilaxis tras la exposición ("Tetanus toxoid
//       (when indicated) with doxycycline for 6 weeks"), que no se sostiene en el texto.
//   [2] Consenso de Ioannina 2007 (PLoS Med, abierto, PMC2222927), leído entero salvo la tabla 2, que es imagen y
//       no se ve; por eso no se escriben sus grados IDSA. Pasajes:
//         - OMS 1986: "doxycycline, 100 mg twice daily for six weeks combined with either rifampicin, 600-900 mg
//           daily for six weeks, or streptomycin, 1 g daily for 2-3 weeks".
//         - "Gentamicin may be considered an acceptable alternative to streptomycin, while all other
//           regimens/combinations should be considered second-line."
//         - Espondilitis: "the available data support a longer duration of treatment of not less than three months".
//         - Neurobrucelosis: "the paucity of therapeutic data preclude any recommendations".
//   [3] Meiring 2023, Primer de fiebre tifoidea (Nat Rev Dis Primers, manuscrito aceptado), en el repo, 51 págs.
//       Leídos la introducción, la epidemiología, la resistencia, el diagnóstico, la clínica, el portador, la
//       prevención y el manejo. Pasaje: "a seven-to-ten-day course of either ciprofloxacin, ceftriaxone or
//       azithromycin should be considered first-choice treatments for adults and children". [3] NO da dosis, y el
//       tema no las escribe: las fichas lo dicen.
//   [4] Lee 2026, revisión de leptospirosis (Lancet Infect Dis, manuscrito del autor), en el repo, 29 págs. Leídos
//       la clínica, el diagnóstico, el tratamiento, el manejo por órganos y la tabla 2 (recomendaciones
//       condicionales, certeza baja o muy baja).
//   [5] McClain 1984 (Ann Intern Med), ensayo de doxiciclina frente a placebo; leído el resumen en PubMed:
//       "doxycycline, 100 mg orally twice a day, or placebo. Therapy was given for 7 days". Se añade porque la tabla
//       2 de [4] imprime "200 mg loading dose followed by 100 mg/day", que no coincide con el ensayo que cita como
//       su fuente. El tema da el esquema del ensayo y no la dosis de carga.
//   [6] Sudarshan 2025, revisión de tétanos (Lancet Infect Dis, manuscrito CC BY), en el repo, 33 págs., leída
//       entera. No da dosis de antibiótico; sí la de la inmunoglobulina IV en el Reino Unido y la meta del magnesio.
//   [7] Duong 2020 (Am J Trop Med Hyg, abierto, PMC7008337): define los grados III ("severe spasms interfering
//       with breathing") y IV (el III con disautonomía) de Ablett y los criterios clínicos de disautonomía. Ninguna
//       fuente leída define los grados I y II, y el tema no los escribe.
//
// [3] se contradice con su propia referencia: dice que el ensayo de Indonesia usó "high-dose methyl-prednisolone",
// pero el ensayo que cita (Hoffman, N Engl J Med 1984) se titula "... by high-dose dexamethasone". El tema escribe "un
// corticoide en dosis altas" y no nombra el fármaco.
//
// Otro límite: la tabla 2 de [4] da "IV Dexamethasone 200 mg OD (3 days)" para las complicaciones pulmonares, una
// dosis sin paralelo y sin el ensayo a mano para comprobarla. No se escribe.

export const meta = {
  id: 'zoonosis-bacterianas-clasicas',
  titulo: 'Brucelosis, fiebre tifoidea, leptospirosis y tétanos',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#6b4e2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Cuatro infecciones bacterianas clásicas que se adquieren por una exposición concreta. La <strong>brucelosis</strong> es una zoonosis por Brucella, sobre todo de cabras y ovejas, que llega por los lácteos sin pasteurizar o el contacto con animales y da fiebre recurrente con focos en huesos, corazón o sistema nervioso. La <strong>fiebre tifoidea</strong>, por Salmonella Typhi, pasa de persona a persona por agua y comida contaminadas con heces; su problema actual es la resistencia. La <strong>leptospirosis</strong> entra por la piel al contacto con agua o lodo contaminados con orina de roedores, y va del cuadro seudogripal al fallo renal, hepático y pulmonar. El <strong>tétanos</strong> lo causa la toxina de Clostridium tetani que entra por una herida: espasmos y rigidez con la conciencia conservada.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 2 (brucelosis), 3, p. 3 (tifoidea), 4, p. 4 (leptospirosis) y 6, p. 6 y 10 (tétanos).
export const definicionCite = [1, 3, 4, 6];
export const bibliografia = [
  'Qureshi KA, Parvez A, Fahmy NA, et al. Brucellosis: epidemiology, pathogenesis, diagnosis and treatment, a comprehensive review. Ann Med. 2023;55(2):2295398. doi:10.1080/07853890.2023.2295398',
  'Ariza J, Bosilkovski M, Cascio A, Colmenero JD, Corbel MJ, Falagas ME, et al. Perspectives for the treatment of brucellosis in the 21st century: the Ioannina recommendations. PLoS Med. 2007;4(12):e317. doi:10.1371/journal.pmed.0040317',
  'Meiring JE, Khanam F, Basnyat B, et al. Typhoid fever. Nat Rev Dis Primers. 2023;9(1):71. doi:10.1038/s41572-023-00480-z',
  'Lee N, Tanaka T, Koizumi N, et al. Leptospirosis: clinical review and updates on therapeutics. Lancet Infect Dis. 2026;26(8):e294-e307. doi:10.1016/S1473-3099(26)00060-5',
  'McClain JB, Ballou WR, Harrison SM, Steinweg DL. Doxycycline therapy for leptospirosis. Ann Intern Med. 1984;100(5):696-8. doi:10.7326/0003-4819-100-5-696',
  'Sudarshan R, Sayo AR, Renner DR, de Saram S, Godbole G, Warrell C, et al. Tetanus: recognition and management. Lancet Infect Dis. 2025. doi:10.1016/S1473-3099(25)00292-0',
  'Duong HTH, Tadesse GA, Nhat PTH, et al. Heart Rate Variability as an Indicator of Autonomic Nervous System Disturbance in Tetanus. Am J Trop Med Hyg. 2020;102(2):403-7. doi:10.4269/ajtmh.19-0720'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en brucelosis o fiebre tifoidea',
      tituloB: 'Lo que hace pensar en leptospirosis o tétanos',
      compensada: 'Brucelosis: fiebre recurrente con sudoración, artralgias migratorias, adenopatías o hepatoesplenomegalia en quien consume lácteos sin pasteurizar o trabaja con animales o en un laboratorio; la incubación va de 5 días a 6 meses. Fiebre tifoidea: fiebre que sube de forma escalonada, con malestar, dolor abdominal, cefalea y estreñimiento, 10 a 14 días después de la exposición, en una zona endémica, tras un viaje o en el contacto de un caso.',
      descompensada: 'Leptospirosis: fiebre, cefalea y escalofríos con sufusión conjuntival, ictericia de las escleras o mialgia con dolor de pantorrillas, 5 a 14 días después de contacto con agua, lodo o suelo contaminados, sobre todo tras lluvias intensas o inundaciones. Tétanos: trismo, disfagia y espasmos dolorosos con rigidez entre ellos y la conciencia conservada, días a semanas después de una herida que puede parecer banal o estar ya cicatrizada.'
    },
    laboratorio: [
      { prueba: 'Hemocultivos en la brucelosis', utilidad: 'Tomarlos aunque no haya fiebre. Sensibilidad de 10 a 90 %; los sistemas automatizados detectan los casos agudos en unos 3 a 7 días, y en los prolongados se incuba hasta 4 semanas con resiembras ciegas. En la recaída rinden más que la serología. La infección adquirida en el laboratorio es frecuente.' },
      { prueba: 'Serología de Brucella', utilidad: 'Rosa de Bengala para el tamizaje; aglutinación en tubo, que puede ser negativa al principio y no sirve para el seguimiento; 2-mercaptoetanol para seguir el tratamiento; Coombs en la crónica y la recaída; ELISA en la enfermedad focal, crónica y neurológica. Un positivo indica exposición, no necesariamente infección activa.' },
      { prueba: 'Hemocultivo y mielocultivo en la fiebre tifoidea', utilidad: 'Hemocultivo: el estándar práctico, con sensibilidad de 50 a 70 %, mayor en la primera semana y antes del antibiótico. Mielocultivo: más de 90 %, invasivo. El coprocultivo (30 a 40 %) no distingue la enfermedad aguda del portador.' },
      { prueba: 'Widal y pruebas rápidas de tifoidea', utilidad: 'Inespecíficas por la exposición previa y la reactividad cruzada; la mejor del metaanálisis Cochrane (Tubex) tuvo sensibilidad de 78 % y especificidad de 87 %.' },
      { prueba: 'PCR y serología de Leptospira', utilidad: 'PCR, la más sensible al principio (70 %, especificidad 95 %), porque las leptospiras solo circulan en sangre en los primeros días. ELISA IgM desde la primera semana (35 a 72 %). MAT: referencia serológica que necesita un suero de convalecencia. Hemocultivo: tarda hasta 16 semanas.' },
      { prueba: 'Función renal, electrolitos, bilirrubina y plaquetas en la leptospirosis', utilidad: 'Lesión renal con pérdida de potasio y sodio; bilirrubina muy alta con aminotransferasas moderadas; menos de 100 000 plaquetas eleva el riesgo de sangrado y el tiempo de protrombina alargado se asocia a sangrado grave.' },
      { prueba: 'PCR y cultivo de C. tetani; anticuerpos antitoxina', utilidad: 'PCR del gen de la toxina en tejido desbridado o pus: la mejor prueba disponible. Anticuerpos menores de 0,1 UI/mL apoyan el diagnóstico si se toman antes de la inmunoglobulina. Un resultado negativo no descarta el tétanos.' },
      { prueba: 'CK y examen de orina en el tétanos', utilidad: 'Hematuria como dato indirecto de mioglobinuria y CK por rabdomiólisis de los espasmos; calcio para descartar la tetania por hipocalcemia; magnesio durante la infusión.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'En toda sospecha de leptospirosis: las arritmias (12,9 a 35 %) y la miocarditis pasan inadvertidas hasta que aparece un choque refractario.', cutoff: 'Si aparecen síntomas cardiacos, repetirlo con pruebas cardiacas específicas' },
      { metodo: 'Reflejo rotuliano', interpretacion: 'En el tétanos tratado con sulfato de magnesio, donde no hay análisis frecuentes, para ajustar la infusión junto a la cama.', cutoff: 'Alternativa a la meta sérica de 2 a 4 mmol/L' }
    ],
    imagen: [
      { modalidad: 'Resonancia magnética de columna', hallazgos: 'Siempre que se sospeche afectación vertebral en la brucelosis, cualquiera que sea el nivel que parezca afectado.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'En la leptospirosis, infiltrados bilaterales difusos: hemorragia pulmonar o síndrome de dificultad respiratoria, motivo de valorar la UCI.' },
      { modalidad: 'Ecografía abdominal', hallazgos: 'Leptospirosis con dolor epigástrico y lipasa o amilasa de más de 3 veces el límite: datos de pancreatitis.' },
      { modalidad: 'Tomografía de la herida', hallazgos: 'En el tétanos, cuerpos extraños o gas en la herida.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Brucelosis: no complicada, sin foco, o con un foco (espondilitis, neurobrucelosis, endocarditis) que alarga el tratamiento y suma fármacos; la crónica no tiene definición precisa. Fiebre tifoidea: no complicada y ambulatoria, o grave (choque, ictericia, perforación, hemorragia intestinal o encefalopatía); y por la resistencia de la cepa, multirresistente (MDR) o extensamente resistente (XDR). Leptospirosis: leve o grave según haya lesión de algún órgano. Tétanos: generalizado, localizado, cefálico o neonatal, con la gravedad medida por la escala de Ablett.',
    escalas: [
      { nombre: 'Brucelosis: esquema de tratamiento (calculadora disponible)', componentes: 'Edad, embarazo, foco (ninguno, espondilitis, neurobrucelosis o endocarditis), absceso paravertebral o epidural, posibilidad de dar un aminoglucósido parenteral y factores de recaída.', formula: 'Sin foco: doxiciclina 6 semanas con estreptomicina 2 a 3 semanas o con rifampicina 6 semanas. Espondilitis: 3 meses o más, de preferencia con aminoglucósido. Endocarditis y neurobrucelosis: doxiciclina con aminoglucósido y un tercer fármaco, 6 a 8 semanas o más. Embarazo: TMP-SMX con o sin rifampicina.', interpretacion: 'Todo esquema del adulto lleva una tetraciclina; ni monoterapia ni cursos cortos, y la rifampicina nunca sola. Las recaídas (5 a 15 %) suelen ser leves y responden al mismo esquema. Niño menor de 8 años: TMP-SMX con gentamicina o con rifampicina.' },
      { nombre: 'Fiebre tifoidea: caso y elección del antibiótico (calculadora disponible)', componentes: 'Días de fiebre, exposición (zona endémica, viaje o contacto), cultivo, gravedad, región de origen, antibiograma y serovar.', formula: 'Caso sospechoso: fiebre en al menos 3 de 7 días con exposición. Confirmado: S. Typhi o su ADN en un sitio estéril. Primera elección, 7 a 10 días: azitromicina, ceftriaxona o ciprofloxacino según la resistencia; cepa XDR: azitromicina o meropenem.', interpretacion: 'La clínica sola tiene una especificidad menor de 15 %: confirmar con hemocultivo. El ciprofloxacino no sirve en la mayor parte del sur de Asia ni en partes de África subsahariana; en el hospitalizado con resistencia incierta, ceftriaxona. La fuente no da dosis.' },
      { nombre: 'Leptospirosis: gravedad y tratamiento (calculadora disponible)', componentes: 'Ocho datos de lesión de órgano, embarazo, alergia a la penicilina, tolerancia de la vía oral, peso, plaquetas y sangrado.', formula: 'Leve: amoxicilina oral 7 días. Grave (uno o más datos): penicilina G o ceftriaxona IV 7 días. Embarazo: azitromicina. Alergia a la penicilina: doxiciclina.', interpretacion: 'Recomendaciones condicionales con certeza baja o muy baja. Vigilar la reacción de Jarisch-Herxheimer en las 6 horas siguientes al antibiótico. Electrocardiograma en todos; UCI ante infiltrados bilaterales difusos, caída brusca de la hemoglobina o PaO2/FiO2 baja.' },
      { nombre: 'Tétanos: grado de Ablett y medidas (calculadora disponible)', componentes: 'Forma clínica, espasmos que comprometen la respiración, cuatro signos de disautonomía, peso e incubación.', formula: 'Grado III: espasmos graves que interfieren con la respiración. Grado IV: el III con disautonomía (tres o más signos en 12 horas). III y IV: ventilación mecánica. Los grados I y II no se definen en estas fuentes.', interpretacion: 'La escala es subjetiva: considerar la UCI temprano aun en el tétanos llamado leve. Disautonomía: tres o más en 12 horas entre frecuencia cardiaca de más de 100 lpm, sistólica de más de 140 mmHg, presión media mínima de menos de 60 mmHg y temperatura de más de 38 °C sin infección.' },
      { nombre: 'Pruebas serológicas de la brucelosis', componentes: 'Rosa de Bengala, aglutinación en tubo, 2-mercaptoetanol, Coombs, ELISA y PCR.', formula: 'Rosa de Bengala: tamizaje. Aglutinación en tubo: puede ser negativa al principio (anticuerpos bloqueantes, prozona) y no sirve para el seguimiento porque los títulos siguen altos. 2-mercaptoetanol: seguimiento del tratamiento. Coombs: crónica y recaída. ELISA: enfermedad complicada, focal o crónica, neurobrucelosis y B. canis. PCR: un positivo no siempre es infección activa.', interpretacion: 'Ninguna prueba sola identifica a Brucella con certeza: se integran el cultivo y la serología. Un aglutinado positivo indica exposición, no necesariamente infección activa. La serología se repite durante un año.' },
      { nombre: 'Resistencia de Salmonella Typhi', componentes: 'Cloranfenicol, ampicilina, TMP-SMX, fluoroquinolonas, cefalosporinas de tercera generación y azitromicina.', formula: 'MDR: resistente a cloranfenicol, ampicilina y TMP-SMX. XDR: MDR más fluoroquinolonas y cefalosporinas de tercera generación (brote de Pakistán, 2016), sensible a azitromicina y meropenem. Resistencia a azitromicina: rara, menos de 1 %. Paratyphi A: casi siempre resistente a fluoroquinolonas.', interpretacion: 'Cepa XDR: azitromicina oral o meropenem, sin diferencias clínicas entre ellas ni con su combinación. En el sur de Asia, evitar el ciprofloxacino; con resistencia incierta en el hospitalizado, ceftriaxona, salvo que la cepa pueda ser XDR.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Brucelosis aguda no complicada',
      color: '#8a6a2e',
      definicion: 'Infección por Brucella, bacilo gramnegativo que vive dentro de los macrófagos, sin un foco: sin espondilitis, endocarditis ni afectación neurológica. B. melitensis, de cabras y ovejas, es la especie más virulenta y la principal causa de enfermedad humana; le siguen B. abortus (ganado vacuno) y B. suis (cerdos), y B. canis (perros) es rara.',
      fisiopatologia: 'Bacteria intracelular que sobrevive dentro de los macrófagos; no produce exotoxinas clásicas y su virulencia depende del lipopolisacárido y del sistema de secreción tipo IV. Esa vida intracelular y su capacidad de refugiarse en sitios de difícil acceso contribuyen a las recaídas.',
      epidemiologia: '1,6 a 2,1 millones de casos nuevos al año. Endémica en el Mediterráneo, Oriente Medio, Asia central, partes de África y Centro y Sudamérica; en Latinoamérica, México y Perú notifican muchos casos. En California afecta sobre todo a hombres latinos mayores que consumen queso fresco de estilo mexicano sin pasteurizar, con B. melitensis. Los casos aumentan de marzo a junio.',
      factores_riesgo: [
        'Leche y quesos sin pasteurizar',
        'Contacto con animales, sus secreciones vaginales, material de aborto o semen',
        'Oficios expuestos: carniceros, veterinarios, cazadores, trabajadores de rastro',
        'Trabajo de laboratorio con cultivos de Brucella',
        'Rara vez: transfusión, trasplante de médula o transmisión intrauterina'
      ],
      clinica: 'Incubación de 5 días a 6 meses. Fiebre recurrente, sudoración (a veces de olor peculiar), cefalea, artralgias migratorias, mialgias, debilidad, anorexia y fatiga; también vómito, diarrea, dolor abdominal y aborto en la embarazada. A la exploración, adenopatías, esplenomegalia y hepatomegalia. Puede haber uveítis, neuritis óptica o eritema nodoso. La muerte es rara.',
      criterios_dx: 'Cuadro compatible con una exposición, confirmado por el aislamiento de Brucella, la referencia diagnóstica, o apoyado por la serología. Ninguna prueba sola identifica a Brucella con certeza, así que se integran cultivo y serología. Un aglutinado positivo indica exposición, no necesariamente infección activa.',
      laboratorio: 'Hemocultivos aunque no haya fiebre: sensibilidad de 10 a 90 %; los sistemas automatizados detectan los casos agudos en unos 3 a 7 días, y en los prolongados se incuba hasta 4 semanas con resiembras ciegas. MALDI-TOF identifica el aislamiento. Rosa de Bengala para el tamizaje; aglutinación en tubo, que puede salir negativa al principio por anticuerpos bloqueantes o prozona; ELISA. PCR en suero, con la salvedad de que un positivo no siempre es infección activa.',
      tx_farmacologico: 'Seis semanas y siempre con una tetraciclina: doxiciclina 100 mg cada 12 horas durante 6 semanas más estreptomicina 1 g al día durante 2 a 3 semanas, o doxiciclina más rifampicina 600 a 900 mg al día, ambas 6 semanas. La combinación con estreptomicina fue algo superior; la de rifampicina, toda oral, es una primera línea aceptable. La gentamicina es alternativa aceptable a la estreptomicina (7 días en el único ensayo aleatorizado). Las fluoroquinolonas son alternativas, no primera línea, y el TMP-SMX solo entra como tercer fármaco. Ni monoterapia ni cursos cortos, por las recaídas; la rifampicina nunca sola, por el riesgo de tuberculosis resistente.',
      criterios_tips: 'Niños de 8 años o más: el mismo esquema con doxiciclina; los menores de 8 años reciben combinaciones con TMP-SMX y un aminoglucósido o rifampicina. Embarazo: no hay ensayos; las series más amplias usan TMP-SMX solo o con rifampicina, y en la paciente sin factores de recaída ni foco cabe rifampicina sola hasta el parto, con el esquema estándar si recae después. Elegir también según la disponibilidad y la resistencia local.',
      seguimiento_ambulatorio: 'Vigilar la clínica y repetir la serología durante un año: las recaídas son de 5 a 15 %, casi siempre en los primeros 6 meses (hasta 12). Suelen ser leves y responden al mismo esquema. Para seguir la respuesta sirve el 2-mercaptoetanol; la aglutinación en tubo no, porque los títulos siguen altos. Si se sospecha recaída, el cultivo rinde más que la serología, y la prueba de Coombs ayuda.',
      pronostico: 'Con un tratamiento adecuado se espera la curación completa. Predicen recaída la temperatura de 38,3 °C o más, menos de 10 días de síntomas antes del tratamiento y el hemocultivo positivo. Las recaídas se deben al esquema inadecuado o corto, la falta de adherencia y el foco no reconocido; la resistencia es rara.',
      algoritmo: [
        'Preguntar por lácteos sin pasteurizar, animales y oficio',
        'Hemocultivos aunque no haya fiebre, y serología',
        'Buscar un foco: columna, corazón, sistema nervioso',
        'Doxiciclina 6 semanas con estreptomicina o rifampicina',
        'Seguimiento clínico y serológico durante un año'
      ]
    },
    {
      nombre: 'Brucelosis osteoarticular: espondilitis y sacroileítis',
      color: '#7a4e2e',
      definicion: 'Afectación de los huesos y las articulaciones por Brucella: sacroileítis, espondilodiscitis, artritis séptica y osteomielitis, a veces con absceso paravertebral o epidural.',
      clinica: 'Las manifestaciones del foco se suman al cuadro febril, o aparecen como brucelosis crónica: sin una definición precisa de los CDC ni de la OMS, se habla de ella cuando los síntomas pasan de un año, ya sea por un foco o por síntomas persistentes sin signos objetivos.',
      criterios_dx: 'Brucelosis con un foco vertebral, sacroilíaco o articular. Ante la sospecha clínica de afectación de la columna, resonancia magnética siempre, cualquiera que sea el nivel que parezca afectado. En la enfermedad focal y crónica, la serología de elección es el ELISA.',
      laboratorio: 'ELISA, preferido en la enfermedad complicada, focal y crónica; prueba de Coombs en la crónica y la recaída; hemocultivos. Un resultado positivo de la PCR no siempre indica infección activa.',
      tx_medico: 'Inmovilizar la columna, sobre todo si la lesión es cervical, para evitar complicaciones neurológicas graves.',
      tx_farmacologico: 'Tratamiento prolongado, no menos de 3 meses según los datos disponibles: en el metaanálisis, lo que decidió el resultado fue la duración, no el esquema. Varios expertos prefieren un esquema con aminoglucósido (estreptomicina) al de rifampicina.',
      criterios_tips: 'Con espondilitis sola, sin absceso paravertebral ni epidural, algunos autores curan con las 6 semanas del esquema no complicado; con absceso, no. No hay acuerdo sobre si seguir el tratamiento hasta que se normalice la resonancia.',
      algoritmo: [
        'Resonancia de columna ante cualquier sospecha',
        'Inmovilizar si la lesión es cervical',
        'Esquema con aminoglucósido de preferencia',
        'Tratar 3 meses o más',
        'Seguir la clínica y la serología'
      ]
    },
    {
      nombre: 'Brucelosis con endocarditis o afectación neurológica',
      color: '#8c3a34',
      definicion: 'Las dos formas focales que más pesan: la endocarditis por Brucella, poco frecuente pero la principal causa de muerte por brucelosis, y la neurobrucelosis, término que abarca un espectro amplio de manifestaciones del sistema nervioso central.',
      epidemiologia: 'Se han publicado menos de 200 casos de endocarditis brucelar.',
      clinica: 'Al cuadro febril se suman las manifestaciones del foco. Entre las neurológicas raras se han descrito el síndrome de Guillain-Barré y la neuritis óptica.',
      criterios_dx: 'Brucelosis con un foco cardiaco o neurológico. En la neurobrucelosis, la serología de elección es el ELISA.',
      laboratorio: 'ELISA, preferido en la neurobrucelosis y en la enfermedad complicada; hemocultivos.',
      tx_farmacologico: 'Endocarditis: doxiciclina con un aminoglucósido, que matan rápido al microorganismo, más rifampicina o TMP-SMX, durante 8 semanas o más. Neurobrucelosis: como las tetraciclinas y los aminoglucósidos atraviesan mal la barrera hematoencefálica, se añade rifampicina o TMP-SMX a la doxiciclina con estreptomicina, mínimo 6 a 8 semanas. El consenso de Ioannina no da recomendación para la neurobrucelosis por falta de datos.',
      tx_intervencionista: 'Endocarditis: en la mayoría de los casos publicados hizo falta cirugía.',
      pronostico: 'La endocarditis es la principal causa de muerte por brucelosis.',
      algoritmo: [
        'Confirmar la brucelosis y localizar el foco',
        'ELISA si el foco es neurológico',
        'Doxiciclina, aminoglucósido y un tercer fármaco',
        'Endocarditis: valorar la cirugía',
        'Tratar 8 semanas o más'
      ]
    },
    {
      nombre: 'Fiebre tifoidea no complicada',
      color: '#3d5a7a',
      definicion: 'Infección invasora de la sangre y los tejidos reticuloendoteliales por Salmonella entérica serovar Typhi, bacilo gramnegativo exclusivo del ser humano. Con los serovares Paratyphi A, B y C forma la fiebre entérica; Paratyphi A causa cerca de 25 % de los casos en el sur de Asia.',
      fisiopatologia: 'Transmisión fecal-oral, sobre todo indirecta por agua y alimentos contaminados con heces de una persona en fase aguda, convaleciente o portadora. La bacteria cruza el epitelio intestinal y se disemina; la carga en la médula ósea es mucho mayor que en la sangre, donde llega al máximo en la primera semana.',
      epidemiologia: 'En 2017, 10,9 millones de casos y 116 800 muertes, con letalidad global de 0,95 %. El sur de Asia concentra 71,8 % de la fiebre entérica. En las zonas endémicas aparece desde la lactancia y alcanza su pico a los 5 a 9 años. En los países no endémicos casi todos los casos son de viajeros, contactos de un viajero o comida preparada por un portador.',
      factores_riesgo: [
        'Agua sin tratar e higiene deficiente',
        'Manejo inseguro de los desechos',
        'Comer fuera de casa; lácteos, helados, frutas y jugos',
        'Viaje a una zona endémica o contacto con un caso',
        'Sexo oral-anal'
      ],
      clinica: 'Los síntomas aparecen 10 a 14 días después de la exposición: fiebre que sube de forma escalonada en la primera semana, malestar, dolor abdominal, cefalea, mialgias, náuseas, anorexia y estreñimiento; la diarrea es menos frecuente. Dolor abdominal difuso y lengua saburral en 56 a 85 %, hepatoesplenomegalia en 29 a 50 %. Las roséolas, con S. Typhi cultivable, son sobre todo una descripción histórica.',
      criterios_dx: 'Caso confirmado (OMS): S. Typhi en cultivo, o su ADN, de un sitio normalmente estéril. Caso sospechoso: fiebre en al menos 3 de 7 días seguidos en una zona endémica, tras viajar a ella o dentro de los 28 días de convivir con un caso confirmado. La clínica sola no basta: especificidad menor de 15 % y valor predictivo positivo de 10 % o menos.',
      laboratorio: 'Hemocultivo, el estándar práctico: sensibilidad de 50 a 70 %, mayor en la primera semana y antes del antibiótico. Mielocultivo: más de 90 %, pero invasivo. Coprocultivo: 30 a 40 %, y un positivo no distingue la enfermedad aguda de la convalecencia ni del portador. La prueba de Widal es inespecífica; la mejor prueba rápida (Tubex) tuvo sensibilidad de 78 % y especificidad de 87 %. La PCR comparte las limitaciones del hemocultivo.',
      dx_diferencial: 'Otras fiebres indiferenciadas de las mismas regiones: paludismo, dengue y tifus de los matorrales.',
      tx_farmacologico: 'Antibiótico oral y ambulatorio en la primera semana: la lista de medicamentos esenciales de la OMS da como primera elección 7 a 10 días de ciprofloxacino, ceftriaxona o azitromicina. Elegir según la resistencia local: el ciprofloxacino no sirve en la mayor parte del sur de Asia ni en partes de África subsahariana; la azitromicina es una alternativa eficaz; en el hospitalizado, la ceftriaxona parenteral es segura cuando la resistencia es incierta. Cloranfenicol, amoxicilina y TMP-SMX quedaron atrás por la multirresistencia. La fuente no da dosis.',
      criterios_tips: 'Cepa XDR (Pakistán desde 2016, o viajeros que vuelven de allí): resistente a cloranfenicol, ampicilina, TMP-SMX, ciprofloxacino y ceftriaxona; sensible a azitromicina oral y a meropenem, sin diferencias clínicas entre ellas ni con su combinación. Paratyphi A: casi siempre resistente a las fluoroquinolonas. La combinación de azitromicina con cefixima o ceftriaxona acortó el tiempo hasta la defervescencia en un ensayo en Nepal.',
      seguimiento_ambulatorio: 'Con el antibiótico adecuado los síntomas ceden en una semana. Recaída: nuevo cultivo positivo de un sitio estéril dentro del mes siguiente a terminar el tratamiento. Portador convaleciente: excreción en heces 1 a 12 meses después.',
      pronostico: 'Letalidad menor de 1 % con antibiótico, frente a 10 a 30 % sin él. La resistencia se asocia a fracaso del tratamiento, más complicaciones y excreción fecal más larga. Un episodio protege solo de forma moderada: hay reinfecciones.',
      algoritmo: [
        'Fiebre de 3 días o más con exposición',
        'Hemocultivo antes del antibiótico',
        'Elegir el antibiótico según la resistencia local',
        'Azitromicina, ceftriaxona o ciprofloxacino 7 a 10 días',
        'Si no cede, buscar complicaciones y una cepa resistente'
      ]
    },
    {
      nombre: 'Fiebre tifoidea grave y perforación intestinal',
      color: '#2e3a6b',
      definicion: 'Fiebre tifoidea con choque, ictericia, perforación o hemorragia intestinal, o encefalopatía, complicaciones que aparecen cuando el antibiótico se retrasa o es inadecuado. La perforación ocurre sobre todo en el íleon terminal, por necrosis de las placas de Peyer infectadas.',
      epidemiologia: 'Hasta 27 % de los hospitalizados tiene alguna complicación, con letalidad media de 4,45 %. La perforación y el íleo predominan en África subsahariana, donde la mortalidad de la perforación es de 19,7 % frente a 4,6 % en Asia; la perforación es más frecuente después de los 15 años. Aumenta en los brotes y donde crece la resistencia.',
      clinica: 'Choque, ictericia, abdomen agudo por perforación, sangrado digestivo y alteraciones neurológicas: encefalopatía, meningitis y, en un brote en la frontera de Malaui y Mozambique, disartria, ataxia y signos de motoneurona superior.',
      criterios_dx: 'Fiebre tifoidea, confirmada o sospechada, con choque, ictericia, perforación o hemorragia intestinal, o encefalopatía.',
      laboratorio: 'Hemocultivos al ingreso, y de nuevo tras una perforación, porque puede haber bacteriemia secundaria por gérmenes de la luz intestinal.',
      tx_medico: 'Soporte en cuidados intensivos y transfusión si hay hemorragia digestiva.',
      tx_farmacologico: 'Antibiótico parenteral: ceftriaxona cuando la resistencia es incierta, meropenem si la cepa puede ser XDR. Tras una perforación, ampliar el espectro por los gérmenes intestinales. Un ensayo en Indonesia encontró menos mortalidad con un corticoide en dosis altas en la tifoidea grave con alteración de la conciencia y choque, pero sus problemas metodológicos impiden sacar conclusiones. La fuente no da dosis.',
      tx_intervencionista: 'Cirugía de la perforación y la peritonitis; la hospitalización media por perforación es de 18,4 días.',
      criterios_uci: 'Choque, encefalopatía, perforación o hemorragia intestinal: el soporte intensivo es decisivo para el resultado.',
      pronostico: 'La mortalidad de la perforación fue de 10 a 30 % en la mayoría de los estudios africanos (extremos de 4,6 a 75 %). Los retrasos en la atención, el diagnóstico y el tratamiento probablemente contribuyen a la diferencia entre regiones.',
      algoritmo: [
        'Reconocer choque, abdomen agudo o encefalopatía',
        'Hemocultivos y antibiótico parenteral',
        'Cirugía si hay perforación',
        'Tras perforar, repetir hemocultivos y ampliar el espectro',
        'Soporte en la UCI'
      ]
    },
    {
      nombre: 'Portador crónico de Salmonella Typhi',
      color: '#5c5c6b',
      definicion: 'Persona aparentemente sana que excreta S. Typhi en las heces 12 meses o más después de terminar un tratamiento adecuado y de resolverse los síntomas de un episodio confirmado, o que tiene dos muestras de heces positivas separadas por 12 meses.',
      fisiopatologia: 'La bacteria llega a la vía biliar, directamente por un esfínter de Oddi disfuncional o a través del hígado durante la infección sistémica, y forma una biopelícula sobre los cálculos de la vesícula.',
      epidemiologia: 'Entre 2 y 5 % de las infecciones agudas, quizá menos con el uso de antibióticos. Más frecuente en mujeres y con la edad, igual que la enfermedad de la vesícula. En los países no endémicos, los brotes se rastrean a un portador que prepara alimentos.',
      criterios_dx: 'Excreción de S. Typhi en heces (cultivo o PCR) 12 meses o más después del tratamiento, o dos muestras positivas separadas por 12 meses. Entre 1 y 12 meses se habla de portador convaleciente.',
      laboratorio: 'Los coprocultivos seriados son poco fiables porque la excreción es intermitente y escasa. El cultivo de la vesícula es la referencia, posible solo si se opera. Los anticuerpos anti-Vi han servido para el tamizaje en zonas no endémicas, con resultados mixtos en las endémicas.',
      tx_farmacologico: 'Fluoroquinolona durante 28 días si la cepa es sensible: con norfloxacino se erradicó 92 % frente a 11 % con placebo. Ampicilina o amoxicilina durante 4 a 6 semanas logró cerca de 70 %. Todos estos estudios son anteriores a la resistencia actual, y la azitromicina está por estudiar.',
      tx_intervencionista: 'Colecistectomía si fracasa la erradicación, sobre todo con cálculos u otras alteraciones de la vía biliar, sopesando el riesgo quirúrgico.',
      algoritmo: [
        'Sospechar ante un brote ligado a quien prepara comida',
        'Coprocultivos seriados, poco sensibles',
        'Fluoroquinolona 28 días si la cepa es sensible',
        'Colecistectomía si fracasa y hay cálculos'
      ]
    },
    {
      nombre: 'Leptospirosis leve',
      color: '#5e6b3d',
      definicion: 'Zoonosis por espiroquetas patógenas del género Leptospira. Va de la infección asintomática y el cuadro seudogripal al fallo de uno o varios órganos; la forma leve tiene síntomas generales y signos sugestivos, sin datos de enfermedad grave.',
      fisiopatologia: 'Entra por la piel o las mucosas al contacto con agua o suelo contaminados con orina de animales reservorio, sobre todo roedores, que la albergan en los túbulos renales y la excretan durante largos periodos. La transmisión entre personas es rarísima. Las leptospiras circulan en sangre solo al principio y luego se secuestran en los tejidos; el fallo de órganos podría deberse más a la respuesta inmunitaria que al germen.',
      epidemiologia: '1,03 millones de casos y 58 900 muertes al año, más que muchas enfermedades tropicales desatendidas. Frecuente en zonas tropicales lluviosas: la incidencia sube unas 2 semanas después de lluvias intensas e inundaciones. En clima templado se adquiere por el oficio o por actividades recreativas en agua dulce. Más riesgo en barrios sin saneamiento, con roedores y alcantarillas abiertas.',
      factores_riesgo: [
        'Inundaciones y lluvias intensas',
        'Trabajo agrícola, en arrozales, lecherías o aguas residuales',
        'Deportes y recreación en agua dulce',
        'Barrios sin saneamiento y con roedores',
        'Militares y personal de respuesta a desastres'
      ],
      clinica: 'Tras 5 a 14 días (2 a 30), fiebre, malestar, cefalea, escalofríos y vómito. Orientan a leptospirosis la sufusión conjuntival, la ictericia de las escleras, la hepatomegalia y la mialgia con dolor de pantorrillas. La descripción clásica en dos fases no es fiable en la práctica.',
      criterios_dx: 'Sospecha clínica y epidemiológica: fiebre con una exposición de riesgo, porque las pruebas fallan al principio. Confirman el cultivo, la PCR o la serología con sueros pareados por MAT.',
      laboratorio: 'PCR, la más sensible al principio (sensibilidad 70 %, especificidad 95 %). ELISA IgM desde la primera semana (sensibilidad 35 a 72 %); pruebas rápidas de flujo lateral, 68 %. MAT: referencia serológica, poco sensible al principio y con necesidad de un suero de convalecencia. Hemocultivo: definitivo, pero poco sensible, con medio especial y hasta 16 semanas de incubación.',
      dx_diferencial: 'Paludismo, arbovirosis y rickettsiosis en las zonas donde coinciden.',
      tx_farmacologico: 'Amoxicilina oral 2 g al día en tomas divididas durante 7 días. Alergia a la penicilina: doxiciclina oral 7 días; el ensayo frente a placebo usó 100 mg cada 12 horas y acortó la enfermedad 2 días. Embarazo: amoxicilina, o azitromicina oral 1 g de inicio y después 500 mg una vez al día (3 días). Recomendación condicional con certeza muy baja: el metaanálisis Cochrane no pudo demostrar ni descartar el beneficio de los antibióticos.',
      criterios_tips: 'Reacción de Jarisch-Herxheimer: escalofríos, fiebre, exantema y taquicardia, con o sin hipotensión, en las 6 horas siguientes al antibiótico (mediana 4 horas), que ceden en 24 horas; la presentó 21 % de una cohorte tratada con amoxicilina. No es anafilaxia: vigilar y dar soporte.',
      seguimiento_ambulatorio: 'Alrededor de 10 % progresa a enfermedad grave: la ictericia, la lesión renal, la disnea, el sangrado, la alteración neurológica o el dolor epigástrico obligan a reclasificar el cuadro.',
      pronostico: 'La mayoría de los casos leves se recupera sin intervención.',
      algoritmo: [
        'Fiebre tras contacto con agua o lodo contaminados',
        'Buscar sufusión conjuntival y dolor de pantorrillas',
        'PCR temprana; serología pareada',
        'Amoxicilina 7 días; doxiciclina si hay alergia',
        'Vigilar la reacción de Jarisch-Herxheimer'
      ]
    },
    {
      nombre: 'Leptospirosis grave: ictericia, lesión renal y sangrado',
      color: '#8c5a2e',
      definicion: 'Leptospirosis con uno o más datos de lesión o fallo de órgano: ictericia o daño hepático, lesión renal, síndrome de dificultad respiratoria o hemorragia pulmonar, sangrado clínico, meningoencefalitis, disfunción cardiaca, choque o pancreatitis.',
      epidemiologia: 'Mortalidad de 2,2 a 15,4 %, hasta 50 % en algunas series. La lesión renal aguda aparece en 17 a 87 %.',
      clinica: 'La ictericia es frecuente en la forma grave: colestásica, con bilirrubina muy alta y aminotransferasas y fosfatasa alcalina solo moderadas; se resuelve en 2 a 6 semanas y rara vez llega a insuficiencia hepática fulminante. La lesión renal suele ser poliúrica, con pérdida de potasio y sodio (nefritis tubulointersticial); la necrosis tubular explica la anuria de algunos. El sangrado es frecuente. Otras formas: meningitis aséptica, que en el paciente sin ictericia hace pasar por alto el diagnóstico, y pancreatitis.',
      criterios_dx: 'Leptospirosis con al menos un dato de lesión de órgano de los que enumera la definición.',
      laboratorio: 'Creatinina, potasio y sodio; bilirrubina y enzimas hepáticas; plaquetas y tiempo de protrombina (menos de 100 000 plaquetas eleva el riesgo de sangrado y el tiempo de protrombina alargado se asocia a sangrado grave); lipasa y amilasa si hay dolor epigástrico; electrocardiograma.',
      tx_medico: 'Hidratación oral o con cristaloides guiada por la hemodinámica, vigilando la sobrecarga, con meta de diuresis de al menos 0,5 mL/kg/h. Reemplazo renal oportuno ante acidosis metabólica grave, sobrecarga o uremia; la hemodiálisis temprana y diaria podría mejorar la supervivencia. Plaquetas o plasma ante una coagulopatía; el consenso sugiere mantener más de 20 000 plaquetas.',
      tx_farmacologico: 'Penicilina G IV 1,5 millones de unidades cada 6 horas o ceftriaxona IV 1 g al día, 7 días. Alergia a la penicilina: doxiciclina IV u oral. Embarazo: azitromicina oral, con ceftriaxona si hace falta. Ajustar las dosis al filtrado y a la diálisis. Esteroides solo en casos seleccionados y en centros con experiencia: en la trombocitopenia, prednisolona 1 mg/kg/día durante 7 días (condicional, certeza muy baja).',
      seguimiento_ambulatorio: 'La enfermedad renal crónica es una consecuencia reconocida: en una cohorte de Taiwán, tras una lesión renal aguda la enfermedad renal crónica nueva fue más frecuente (HR ajustado de 6,27, y de 8,46 si hubo diálisis). La uveítis puede aparecer semanas o años después (40 % en una revisión sistemática).',
      pronostico: 'La ictericia se asocia a más mortalidad en varias cohortes. La meningoencefalitis suele resolverse en 3 a 6 semanas; el retraso del tratamiento, las convulsiones y la alteración temprana de la conciencia la empeoran (hasta 26 % de mortalidad).',
      algoritmo: [
        'Buscar lesión de órgano en todo caso',
        'Penicilina G o ceftriaxona IV 7 días',
        'Líquidos con meta de diuresis de 0,5 mL/kg/h',
        'Diálisis ante acidosis, sobrecarga o uremia',
        'Plaquetas por encima de 20 000 si sangra'
      ]
    },
    {
      nombre: 'Leptospirosis con hemorragia pulmonar o afectación cardiaca',
      color: '#6b2e3a',
      definicion: 'Las formas que más matan: la hemorragia pulmonar, que puede aparecer sin síndrome de dificultad respiratoria, el propio síndrome de dificultad respiratoria y la afectación cardiaca (arritmias y miocarditis).',
      epidemiologia: 'Mortalidad de la hemorragia pulmonar de 32,3 a 41,2 %; la del síndrome de dificultad respiratoria por leptospirosis fue de 23 % frente a 45 % por otras causas en una serie de Reunión. Arritmias en 12,9 a 35 % y miocarditis hasta en 41 %; con disfunción miocárdica la mortalidad llega a 67 %.',
      clinica: 'Taquipnea, hipoxemia y hemoptisis, que es tardía. La afectación cardiaca suele pasar inadvertida hasta que aparece un choque refractario.',
      criterios_dx: 'Leptospirosis con infiltrados bilaterales difusos en la radiografía, caída brusca de la hemoglobina o PaO2/FiO2 baja (pulmón), o con alteraciones del ritmo o de la función cardiaca (corazón).',
      laboratorio: 'Gasometría arterial con PaO2/FiO2, hemoglobina seriada y electrocardiograma en todos, repetido con pruebas cardiacas específicas si aparecen síntomas.',
      tx_medico: 'Ventilación mecánica protectora (volumen corriente bajo y PEEP alta), como en cualquier síndrome de dificultad respiratoria, aunque faltan ensayos propios. El choque suele ser séptico y responde a líquidos y vasopresores; si parece cardiogénico, añadir dobutamina. La plasmaféresis y la ECMO se han usado sin pruebas concluyentes.',
      tx_farmacologico: 'El antibiótico de la forma grave: penicilina G IV o ceftriaxona IV, 7 días. Los esteroides en las complicaciones pulmonares se usan en algunos centros, con pruebas insuficientes.',
      criterios_uci: 'Valorar en la UCI ante infiltrados bilaterales difusos, caída brusca de la hemoglobina o PaO2/FiO2 baja. En una cohorte australiana la mediana del ingreso a la intubación fue de 12,5 horas.',
      pronostico: 'Con acceso oportuno a una UCI bien dotada, todos los casos de hemorragia pulmonar de una cohorte australiana (17,1 % de los pacientes) sobrevivieron.',
      algoritmo: [
        'Vigilar taquipnea, hipoxemia y hemoglobina',
        'Radiografía y gasometría ante cualquier dato',
        'Valoración temprana en la UCI',
        'Ventilación protectora',
        'ECG en todos; dobutamina si el choque es cardiogénico'
      ]
    },
    {
      nombre: 'Tétanos generalizado',
      color: '#3f6b52',
      definicion: 'Enfermedad neurológica por la toxina de Clostridium tetani, bacilo grampositivo anaerobio que forma esporas. La toxina viaja de forma retrógrada al sistema nervioso central, bloquea la liberación de GABA y glicina de las interneuronas inhibitorias y deja sin freno a las motoneuronas: rigidez y espasmos. La forma generalizada es la más frecuente y la más grave.',
      fisiopatologia: 'Las esporas, que resisten la ebullición, la congelación y el alcohol, germinan en tejido necrótico. La toxina se une a la placa motora, sube por el axón hasta la médula y el tronco encefálico y avanza en sentido craneocaudal. Restaurar la neurotransmisión inhibitoria lleva 4 a 6 semanas.',
      epidemiologia: '21 830 casos notificados a la OMS en 2023, con un subregistro grande: se estiman 30 000 a 50 000 muertes al año, más de 90 % en el sur y sudeste de Asia y en África subsahariana.',
      factores_riesgo: [
        'Vacunación incompleta o desconocida',
        'Edad avanzada y sexo masculino',
        'Heridas domésticas o de jardinería, sobre todo en el pie',
        'Inmunodepresión y diabetes mellitus',
        'Uso de drogas inyectadas'
      ],
      clinica: 'Incubación de 1 a 60 días (mediana 8), rara después de 21; hasta 30 % no tiene herida identificable. Trismo (93 a 98 %), disfagia (83 %), dolor de espalda y abdomen por los espasmos del tronco, rigidez abdominal que persiste entre espasmos y puede imitar un abdomen agudo, y risa sardónica; el opistótonos es tardío. El ruido, la luz y el tacto provocan los espasmos, que llegan al máximo en la segunda semana. La conciencia se conserva; la fiebre alta al inicio es rara y sugiere otra causa o una infección añadida.',
      criterios_dx: 'Diagnóstico clínico. Definición del Hospital de Enfermedades Tropicales de Ho Chi Minh: trismo, disfagia y rigidez o espasmos generalizados continuos, con conciencia normal y sin fiebre al inicio. Las pruebas lo apoyan, pero un resultado negativo no lo descarta.',
      laboratorio: 'Examen de orina (hematuria como dato indirecto de mioglobinuria) y CK por la rabdomiólisis; biometría, proteína C reactiva, función renal y hepática, calcio, magnesio y gasometría. PCR del gen de la toxina en tejido desbridado o pus, la mejor prueba disponible, y cultivo anaerobio. Anticuerpos antitoxina menores de 0,1 UI/mL apoyan el diagnóstico si se toman antes de la inmunoglobulina; títulos mayores no lo descartan. La prueba de la espátula ya no se recomienda por el riesgo de laringoespasmo.',
      dx_diferencial: 'Tetania por hipocalcemia, síndrome neuroléptico maligno, distonía por fármacos, encefalomielitis progresiva con rigidez y mioclonías, síndrome de la persona rígida, paludismo cerebral, infección dental y envenenamiento por estricnina, que es casi indistinguible.',
      tx_medico: 'Cuarto oscuro y silencioso. Vía aérea: alrededor de 50 % de los adultos necesita ventilación mecánica; se recomienda en los grados III y IV de Ablett, y la traqueostomía primaria es preferible a la intubación prolongada. Sonda nasogástrica temprana, sonda vesical, control de la glucemia, tromboprofilaxis farmacológica (la compresión neumática dispara espasmos) y protección gástrica en el ventilado.',
      tx_farmacologico: 'Antibiótico durante 7 a 10 días: metronidazol, ligeramente preferido, o penicilina. Antitoxina IM o IV, que reduce la mortalidad: la equina y la humana dieron el mismo resultado en un ensayo, y la equina se da tras una prueba IM negativa; las dosis del adulto varían de 500 a 10 000 UI, y en el Reino Unido se usa inmunoglobulina IV equivalente a 5000 UI con menos de 50 kg o a 10 000 UI con más de 50 kg. No se recomienda la vía intratecal. Espasmos: benzodiacepinas, a menudo más de 1 mg/kg/día de diazepam y después midazolam en infusión; si no bastan, bloqueo neuromuscular solo en el paciente ventilado y sedado.',
      tx_intervencionista: 'Desbridamiento quirúrgico del tejido necrótico aunque la herida parezca banal; sirve además para tomar muestras.',
      criterios_uci: 'Considerar la UCI temprano aun en el tétanos llamado leve, porque la escala de Ablett es subjetiva. Ventilación en el grado III (espasmos graves que interfieren con la respiración) y en el IV (el III con disautonomía).',
      seguimiento_ambulatorio: 'La enfermedad no deja inmunidad: al recuperarse, esquema completo de vacunación.',
      pronostico: 'Letalidad del adulto de 5 a 50 % según el acceso a cuidados intensivos (2,4 % en un centro de Vietnam, con ventilación mediana de 16 días). Empeoran el pronóstico las edades extremas, la inmunodepresión, la incubación menor de 7 días, el intervalo corto entre el primer síntoma y el primer espasmo, el grado de Ablett alto, la disautonomía y la ventilación mecánica.',
      algoritmo: [
        'Diagnóstico clínico: trismo, disfagia y espasmos',
        'Asegurar la vía aérea; traqueostomía si Ablett III o IV',
        'Desbridar y dar metronidazol',
        'Antitoxina o inmunoglobulina',
        'Benzodiacepinas y magnesio',
        'Vacunación completa al recuperarse'
      ]
    },
    {
      nombre: 'Tétanos localizado y cefálico',
      color: '#4a5a8a',
      definicion: 'Formas en las que la toxina se queda cerca del sitio de entrada. El localizado afecta los músculos alrededor de la herida, casi siempre de un miembro; el cefálico es una variante limitada a la cabeza y el cuello, con trismo, disfagia y parálisis de uno o más pares craneales.',
      fisiopatologia: 'En el cefálico la toxina actúa a la vez en la placa motora facial, que da parálisis flácida, y en el núcleo del facial, que da debilidad espástica, por eso pueden coexistir ambas. Se origina en heridas de cabeza y cuello, infecciones gingivales u otitis media crónica.',
      epidemiologia: 'El localizado es raro y más frecuente en personas parcialmente inmunes, con la vacunación primaria de la infancia y sin refuerzos.',
      clinica: 'Localizado: espasmos y rigidez alrededor de la herida. Cefálico: parálisis facial, disfagia y disartria, con síntomas que fluctúan; puede llegar a urgencias como un ictus o un accidente isquémico transitorio.',
      criterios_dx: 'Pensar en tétanos cefálico ante una o más parálisis de pares craneales con trismo o risa sardónica, y examinar el cuero cabelludo en busca de una herida contaminada. La neuroimagen no muestra lesión aguda del parénquima; el gas en la herida apoya el diagnóstico.',
      laboratorio: 'Las mismas pruebas de apoyo del generalizado: PCR y cultivo del tejido o pus, y anticuerpos antes de la inmunoglobulina; un resultado negativo no lo descarta.',
      dx_diferencial: 'Cefálico: ictus de tronco encefálico, parálisis de Bell, miastenia grave y botulismo.',
      tx_farmacologico: 'Los principios del generalizado: antibiótico durante 7 a 10 días (metronidazol o penicilina), antitoxina y control de los espasmos, con desbridamiento de la herida.',
      pronostico: 'El localizado tiene buen pronóstico, pero puede generalizarse si no se trata pronto. El cefálico se diagnostica tarde, evoluciona peor y también puede generalizarse.',
      algoritmo: [
        'Par craneal con trismo: pensar en tétanos',
        'Buscar la herida en cuero cabelludo y cara',
        'Tratar como el generalizado',
        'Vigilar la generalización'
      ]
    },
    {
      nombre: 'Disautonomía del tétanos',
      color: '#8a3a5a',
      definicion: 'Disfunción del sistema nervioso autónomo por desinhibición de las neuronas autónomas, con liberación desordenada de catecolaminas. Es hoy la complicación más temida del tétanos y la que define el grado IV de Ablett.',
      epidemiologia: 'Inestabilidad cardiovascular en 10 a 30 %. Donde hay ventilación mecánica, los eventos cardiovasculares, sobre todo las arritmias por disautonomía, son ya la principal causa de muerte, en especial en los ancianos.',
      clinica: 'Crisis de taquicardia e hipertensión de minutos a horas que alternan con bradicardia e hipotensión profunda; sudoración profusa, retención urinaria dolorosa, incontinencia fecal y fiebre que puede durar semanas. Antes se pensaba que aparecía a la semana o dos; con monitores portátiles se ve desde el inicio en el neonato y en pocos días en el adulto.',
      criterios_dx: 'Definición clínica del Hospital de Enfermedades Tropicales de Ho Chi Minh: al menos tres de los siguientes en 12 horas: frecuencia cardiaca de más de 100 lpm, presión sistólica de más de 140 mmHg, fluctuación de la presión con presión media mínima de menos de 60 mmHg y temperatura de más de 38 °C sin infección intercurrente.',
      laboratorio: 'Magnesio sérico durante la infusión de sulfato de magnesio.',
      tx_farmacologico: 'Sulfato de magnesio IV, bolo y después infusión hasta una semana, con meta de 2 a 4 mmol/L, o ajustado al reflejo rotuliano donde no hay análisis: en un ensayo de 195 adultos bajó la frecuencia cardiaca y la necesidad de midazolam y pipecuronio, sin cambiar la ventilación, la estancia ni la mortalidad. Opioides de acción corta (fentanilo, morfina). Labetalol para la taquicardia con hipertensión; inotrópicos en el choque refractario y atropina en la bradiarritmia.',
      criterios_uci: 'Todo paciente con disautonomía: es el grado IV de Ablett y lleva ventilación mecánica.',
      criterios_tips: 'La fiebre persistente de la disautonomía confunde la búsqueda de infecciones nosocomiales y contribuye a la rabdomiólisis.',
      pronostico: 'Da mal pronóstico y es difícil de tratar.',
      algoritmo: [
        'Buscar taquicardia, hipertensión, hipotensión y fiebre',
        'Tres o más en 12 horas: disautonomía',
        'Magnesio IV con meta de 2 a 4 mmol/L',
        'Opioides y labetalol',
        'Atropina si hay bradiarritmia'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La brucelosis, la fiebre tifoidea y la leptospirosis no complicadas se tratan en casa, vigilando la aparición de un foco o de una complicación. En la leptospirosis grave se vigilan la diuresis, el potasio, la hemoglobina y la oxigenación; en el tétanos, la vía aérea, los espasmos y la presión arterial.',
    parametros: [
      'Brucelosis: respuesta clínica y aparición de un foco',
      'Fiebre tifoidea: dolor abdominal, sangrado digestivo y estado de conciencia',
      'Leptospirosis: diuresis, potasio y creatinina',
      'Leptospirosis: hemoglobina, plaquetas y PaO2/FiO2',
      'Leptospirosis: electrocardiograma y lipasa si hay dolor epigástrico',
      'Tétanos: espasmos, vía aérea y signos de disautonomía',
      'Tétanos: CK, examen de orina y magnesio sérico'
    ],
    criterios_uci_general: 'Fiebre tifoidea con choque, encefalopatía, perforación o hemorragia intestinal. Leptospirosis con infiltrados pulmonares difusos, caída brusca de la hemoglobina, PaO2/FiO2 baja o choque. Tétanos con espasmos que comprometen la respiración o con disautonomía.',
    criterios_tips_general: 'La rifampicina nunca sola. En la leptospirosis, vigilar la reacción de Jarisch-Herxheimer en las primeras 6 horas del antibiótico. En el tétanos, sin compresión neumática ni prueba de la espátula, y la muestra de anticuerpos antes de la inmunoglobulina.',
    criterios_trasplante_general: 'Brucelosis que recae: el mismo esquema suele bastar. Fiebre tifoidea que no responde: pensar en una cepa resistente, como la XDR, sensible a azitromicina y meropenem.',
    prevencion: 'Brucelosis: cocinar bien la carne y los lácteos y reforzar la seguridad de la cadena láctea; equipo de protección y capacitación para veterinarios, carniceros y personal de laboratorio (Brucella es del grupo de riesgo 3 de la OMS); no hay vacuna humana aprobada, y el control depende de vacunar al ganado. Fiebre tifoidea: agua segura, saneamiento e higiene, y en los países endémicos la vacuna conjugada, una dosis desde los 6 meses de edad, con eficacia de 79 a 85 % y protección de 78 % pasados 4 años. Leptospirosis: profilaxis antibiótica solo en exposiciones de alto riesgo definidas (doxiciclina 200 mg a la semana mientras dura la exposición, o azitromicina 500 mg a la semana desde una semana antes hasta cuatro después; tras un brote o una inundación, doxiciclina 200 mg una vez), recomendación condicional con certeza baja o muy baja. Tétanos: vacunación y cuidado oportuno de las heridas; la profilaxis de la herida se calcula en el tema de vacunación del adulto.'
  }
};

export const compCites = {
  'Brucelosis aguda no complicada': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [2, 1], criterios_tips: [1, 2], seguimiento_ambulatorio: [1, 2], pronostico: [1]
  },
  'Brucelosis osteoarticular: espondilitis y sacroileítis': {
    definicion: [1], clinica: [1], criterios_dx: [2, 1], laboratorio: [1], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2]
  },
  'Brucelosis con endocarditis o afectación neurológica': {
    definicion: [1, 2], epidemiologia: [2], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 2], tx_intervencionista: [2], pronostico: [1]
  },
  'Fiebre tifoidea no complicada': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_farmacologico: [3], criterios_tips: [3], seguimiento_ambulatorio: [3], pronostico: [3]
  },
  'Fiebre tifoidea grave y perforación intestinal': {
    definicion: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], tx_intervencionista: [3], criterios_uci: [3], pronostico: [3]
  },
  'Portador crónico de Salmonella Typhi': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], tx_intervencionista: [3]
  },
  'Leptospirosis leve': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_farmacologico: [4, 5], criterios_tips: [4], seguimiento_ambulatorio: [4], pronostico: [4]
  },
  'Leptospirosis grave: ictericia, lesión renal y sangrado': {
    definicion: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], seguimiento_ambulatorio: [4], pronostico: [4]
  },
  'Leptospirosis con hemorragia pulmonar o afectación cardiaca': {
    definicion: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], criterios_uci: [4], pronostico: [4]
  },
  'Tétanos generalizado': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_uci: [6, 7], seguimiento_ambulatorio: [6], pronostico: [6]
  },
  'Tétanos localizado y cefálico': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_farmacologico: [6], pronostico: [6]
  },
  'Disautonomía del tétanos': {
    definicion: [6, 7], epidemiologia: [6], clinica: [6], criterios_dx: [7], laboratorio: [6], tx_farmacologico: [6], criterios_uci: [6, 7], criterios_tips: [6], pronostico: [6]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Fiebre recurrente y sudoración en quien come queso fresco sin pasteurizar', p: 'Brucelosis', desc: 'Hemocultivos aunque no haya fiebre, y serología.' },
  { s: 'Dolor de columna o sacroilíaco con fiebre en una brucelosis', p: 'Brucelosis osteoarticular', desc: 'Resonancia de columna; tratar 3 meses o más.' },
  { s: 'Fiebre escalonada con lengua saburral y dolor abdominal', p: 'Fiebre tifoidea', desc: 'Hemocultivo antes del antibiótico.' },
  { s: 'Abdomen agudo en un paciente con fiebre tifoidea', p: 'Perforación del íleon terminal', desc: 'Cirugía, nuevos hemocultivos y ampliar el espectro.' },
  { s: 'Fiebre tifoidea en un viajero que vuelve de Pakistán', p: 'Cepa XDR probable', desc: 'Azitromicina o meropenem; la ceftriaxona no sirve.' },
  { s: 'Sufusión conjuntival y dolor de pantorrillas tras una inundación', p: 'Leptospirosis', desc: 'PCR temprana; amoxicilina o penicilina.' },
  { s: 'Ictericia con aminotransferasas solo moderadas y lesión renal con potasio bajo', p: 'Leptospirosis grave', desc: 'Penicilina G o ceftriaxona IV; vigilar la diuresis.' },
  { s: 'Hemoptisis o caída brusca de la hemoglobina en una leptospirosis', p: 'Hemorragia pulmonar', desc: 'UCI y ventilación protectora.' },
  { s: 'Trismo y risa sardónica con la conciencia conservada', p: 'Tétanos', desc: 'Cuarto oscuro, vía aérea, desbridar y antitoxina.' },
  { s: 'Parálisis facial con trismo y una herida en el cuero cabelludo', p: 'Tétanos cefálico', desc: 'Tratar como el generalizado: puede generalizarse.' },
  { s: 'Crisis de taquicardia e hipertensión que alternan con hipotensión en un tétanos', p: 'Disautonomía (Ablett IV)', desc: 'Magnesio IV, opioides y labetalol; UCI.' }
];

export const escalaRefs = {
  'Brucelosis: esquema de tratamiento (calculadora disponible)': [2, 1],
  'Fiebre tifoidea: caso y elección del antibiótico (calculadora disponible)': [3],
  'Leptospirosis: gravedad y tratamiento (calculadora disponible)': [4, 5],
  'Tétanos: grado de Ablett y medidas (calculadora disponible)': [7, 6],
  'Pruebas serológicas de la brucelosis': [1],
  'Resistencia de Salmonella Typhi': [3]
};

export const escalaCalc = {
  'Brucelosis: esquema de tratamiento (calculadora disponible)': 'brucelosis',
  'Fiebre tifoidea: caso y elección del antibiótico (calculadora disponible)': 'tifoidea',
  'Leptospirosis: gravedad y tratamiento (calculadora disponible)': 'leptospirosis',
  'Tétanos: grado de Ablett y medidas (calculadora disponible)': 'tetanos'
};

export const compGroups = [
  { title: 'Brucelosis', items: ['Brucelosis aguda no complicada', 'Brucelosis osteoarticular: espondilitis y sacroileítis', 'Brucelosis con endocarditis o afectación neurológica'] },
  { title: 'Fiebre tifoidea', items: ['Fiebre tifoidea no complicada', 'Fiebre tifoidea grave y perforación intestinal', 'Portador crónico de Salmonella Typhi'] },
  { title: 'Leptospirosis', items: ['Leptospirosis leve', 'Leptospirosis grave: ictericia, lesión renal y sangrado', 'Leptospirosis con hemorragia pulmonar o afectación cardiaca'] },
  { title: 'Tétanos', items: ['Tétanos generalizado', 'Tétanos localizado y cefálico', 'Disautonomía del tétanos'] }
];

export const complicacionesIntro = 'Tres fichas por enfermedad. Brucelosis: la aguda no complicada, la osteoarticular y la que afecta el corazón o el sistema nervioso. Fiebre tifoidea: la no complicada, la grave con perforación intestinal y el portador crónico. Leptospirosis: la leve, la grave con ictericia, lesión renal o sangrado, y la que afecta el pulmón o el corazón. Tétanos: el generalizado, el localizado y cefálico, y la disautonomía.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Las cuatro se sospechan por la exposición: lácteos o animales en la brucelosis, agua o comida contaminadas con heces en la fiebre tifoidea, agua o lodo con orina de roedores en la leptospirosis y una herida en el tétanos. Las tres primeras se confirman en el laboratorio, con pruebas que fallan al principio; el tétanos es un diagnóstico clínico, y las pruebas solo lo apoyan.';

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
  root: { title: 'BACTERIAS CLÁSICAS Y ZOONOSIS', color: '#6b4e2e', target: 'definicion' },
  branches: [
    { title: 'Brucelosis', sub: 'Lácteos y animales', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'No complicada', sub: 'Doxiciclina 6 semanas y un segundo fármaco', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Focal', sub: 'Columna, corazón, sistema nervioso', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Fiebre tifoidea', sub: 'Agua y comida con heces', color: '#3d5a7a', target: 'clasificacion', leaves: [
      { title: 'No complicada', sub: 'Antibiótico según la resistencia', color: '#3d5a7a', target: 'complicaciones' },
      { title: 'Grave', sub: 'Perforación: cirugía', color: '#2e3a6b', target: 'complicaciones' }
    ] },
    { title: 'Leptospirosis', sub: 'Agua o lodo con orina de roedores', color: '#5e6b3d', target: 'complicaciones', leaves: [
      { title: 'Leve', sub: 'Amoxicilina 7 días', color: '#5e6b3d', target: 'complicaciones' },
      { title: 'Grave', sub: 'Penicilina G o ceftriaxona; UCI', color: '#6b2e3a', target: 'complicaciones' }
    ] },
    { title: 'Tétanos', sub: 'Toxina desde una herida', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'Generalizado', sub: 'Vía aérea, antitoxina, espasmos', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Disautonomía', sub: 'Magnesio; Ablett IV', color: '#8a3a5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 3, 4, 6], no_invasivos: [4, 6], imagen: [2, 4, 6] };
export const clasificacionCite = [1, 2, 3, 4, 6, 7];
export const seguimientoCite = [1, 3, 4, 6];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
