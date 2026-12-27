// topics/hemodialisis-dialisis-peritoneal/content.js - Diálisis crónica vista por un internista.
//
// Alcance: cuándo iniciar, cómo elegir la modalidad, manejo conservador, accesos, dosis y líquido, y las urgencias que llegan al hospital:
//   hipotensión, desequilibrio, reacción al filtro, embolia aérea, sangrado, potasio alto, catéter infectado y peritonitis.
//   Fuera, porque tienen su tema: la terapia continua en el paciente crítico, el trasplante, la anemia y el metabolismo óseo.
//
// Fuentes: [1] KDIGO 2024, [2] comentario británico a NICE 2021, [3] KDOQI 2015, [4] hemodiálisis Reino Unido 2019, [5] accesos Reino Unido 2025,
//   [6] hipotensión 2020, [7] desequilibrio 2019, [8] infección del catéter 2026, [9] hiperpotasemia Reino Unido 2023,
//   [10] diálisis peritoneal Reino Unido 2017, [11] ISPD 2020, [12] peritonitis 2020, [13] hemodiafiltración 2025,
//   [14] mortalidad en mayores 2024, [15] manejo conservador 2026, [16] inicio urgente de peritoneal 2022.
//
// Avisos de lectura:
//   - Dos medidas de dosis: KDOQI usa spKt/V (meta 1.4, mínimo 1.2) y el Reino Unido eKt/V (mínimo 1.2). No son iguales: el eKt/V es más bajo.
//   - Peritoneal: el Reino Unido pone Kt/V semanal mínimo de 1.7; ISPD 2020 ya no fija una meta única. Se dicen las dos.
//   - Velocidad de extracción: los cortes de 10 y 13 mL/kg/h son de estudios observacionales.
//   - Filtrado al iniciar sin síntomas: KDIGO dice que suele ocurrir entre 5 y 10; NICE, cerca de 5 a 7.
//   - Bacteriemia: [5] permite conservar el catéter solo con estafilococo coagulasa negativo sin complicación; [8] admite otros gérmenes de baja virulencia.
//   - La guía ISPD 2022 de peritonitis no es de acceso abierto y no se leyó. Las dosis son de [12], que sigue la ISPD 2016.
//   - Las maniobras ante una embolia aérea son práctica aceptada: [5] describe el cuadro, no el tratamiento.
export const meta = {
  id: 'hemodialisis-dialisis-peritoneal',
  titulo: 'Hemodiálisis y diálisis peritoneal',
  accent: '#2f5f73'
};

export const definicionText = `<p style="margin:0 0 14px;">La diálisis limpia la sangre y saca líquido cuando el riñón ya no puede. En la <strong>hemodiálisis</strong>, la sangre pasa por un filtro fuera del cuerpo, casi siempre 3 veces por semana. En la <strong>peritoneal</strong>, se llena el abdomen con un líquido y el peritoneo sirve de filtro, cada día y en casa.</p>
<p style="margin:0 0 14px;">Se inicia por <strong>síntomas, líquido o alteraciones que no ceden</strong>, no por un número. Esto suele pasar con un filtrado de 5 a 10.</p>
<p style="margin:0;">Para la guardia, tres reglas. <strong>Fiebre con catéter: hemocultivos y antibiótico ya.</strong> <strong>Líquido peritoneal turbio: es peritonitis hasta probar lo contrario.</strong> <strong>Faltó a su sesión: electrocardiograma y potasio.</strong></p>`;
export const definicionCite = [1, 4, 8, 9, 12];

export const bibliografia = [
  'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314. doi:10.1016/j.kint.2023.10.018',
  'Kharbanda K, Iyasere O, Caskey F, Marlais M, Mitra S. Commentary on the NICE guideline on renal replacement therapy and conservative management. BMC Nephrol. 2021;22(1):282. doi:10.1186/s12882-021-02461-4',
  'National Kidney Foundation. KDOQI Clinical Practice Guideline for Hemodialysis Adequacy: 2015 update. Am J Kidney Dis. 2015;66(5):884-930. doi:10.1053/j.ajkd.2015.07.015',
  'Ashby D, Borman N, Burton J, Corbett R, Davenport A, Farrington K, et al. Renal Association Clinical Practice Guideline on Haemodialysis. BMC Nephrol. 2019;20(1):379. doi:10.1186/s12882-019-1527-3',
  'Aitken E, Anijeet H, Ashby D, Barrow W, Calder F, Dowds B, et al. UK Kidney Association Clinical Practice Guideline on vascular access for haemodialysis. BMC Nephrol. 2025;26(1):461. doi:10.1186/s12882-025-04374-y',
  'Kanbay M, Ertuglu LA, Afsar B, Ozdogan E, Siriopol D, Covic A, et al. An update review of intradialytic hypotension: concept, risk factors, clinical implications and management. Clin Kidney J. 2020;13(6):981-993. doi:10.1093/ckj/sfaa078',
  'Mistry K. Dialysis disequilibrium syndrome prevention and management. Int J Nephrol Renovasc Dis. 2019;12:69-77. doi:10.2147/IJNRD.S165925',
  'Ge Y, Wang Y, He X, Wang Y, Li X. Comprehensive management of hemodialysis catheter-related bloodstream infections: a narrative review. Front Cell Infect Microbiol. 2026;16:1822898. doi:10.3389/fcimb.2026.1822898',
  'Alfonzo A, Davies A, Fox L, et al. Clinical practice guidelines: treatment of acute hyperkalaemia in adults. UK Kidney Association; 2023.',
  'Woodrow G, Fan SL, Reid C, Denning J, Pyrah AN. Renal Association Clinical Practice Guideline on peritoneal dialysis in adults and children. BMC Nephrol. 2017;18(1):333. doi:10.1186/s12882-017-0687-2',
  'Brown EA, Blake PG, Boudville N, Davies S, de Arteaga J, Dong J, et al. International Society for Peritoneal Dialysis practice recommendations: Prescribing high-quality goal-directed peritoneal dialysis. Perit Dial Int. 2020;40(3):244-253. doi:10.1177/0896860819895364',
  'Al Sahlawi M, Bargman JM, Perl J. Peritoneal Dialysis-Associated Peritonitis: Suggestions for Management and Mistakes to Avoid. Kidney Med. 2020;2(4):467-475. doi:10.1016/j.xkme.2020.04.010',
  'Battaglia Y, Shroff R, Meijers B, Nistor I, Alfano G, Franssen C, et al. Haemodiafiltration versus high-flux haemodialysis: a Consensus Statement from the EuDial Working Group of the ERA. Nephrol Dial Transplant. 2025;40(8):1590-1614. doi:10.1093/ndt/gfaf024',
  'Cheng L, Hu N, Song D, Chen Y. Mortality of Peritoneal Dialysis versus Hemodialysis in Older Adults: An Updated Systematic Review and Meta-Analysis. Gerontology. 2024;70(5):461-478. doi:10.1159/000536648',
  'Scripcariu D, Covic A, Agavriloaei LM, Agavriloaei BD, Joghiu T, Onofriescu M, et al. Dialysis versus conservative kidney management in older adults: why one size does not fit all. Int Urol Nephrol. 2026;58(9):3689-3704. doi:10.1007/s11255-026-05009-3',
  'Pellizzari C, Moraes TP. Urgent-start peritoneal dialysis. J Bras Nefrol. 2022;44(4):464-465. doi:10.1590/2175-8239-JBN-2022-E009en'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pensar en iniciar',
      tituloB: 'Diálisis urgente',
      compensada: 'Náusea y falta de apetito que no ceden. Comezón intensa. Pérdida de peso y de músculo. Hinchazón o presión que no se controlan con diurético. Confusión lenta.',
      descompensada: 'Potasio alto con cambios en el electrocardiograma. Edema pulmonar que no responde. Pericarditis. Convulsiones o estupor por uremia. Acidosis grave que no cede.'
    },
    laboratorio: [
      { prueba: 'Potasio', utilidad: 'Antes de cada sesión, entre 4 y 6 mmol/L. De 6.5 o más: urgencia.' },
      { prueba: 'Bicarbonato', utilidad: 'Antes de la sesión, entre 18 y 26 mmol/L.' },
      { prueba: 'Urea antes y después de la sesión', utilidad: 'Da la dosis de hemodiálisis. Se mide cada mes.' },
      { prueba: 'Hemocultivos', utilidad: 'Fiebre o escalofríos con catéter: del catéter y de una vena periférica, antes del antibiótico.' },
      { prueba: 'Líquido peritoneal', utilidad: 'Células, diferencial y cultivo ante dolor o líquido turbio.' },
      { prueba: 'Volumen de orina', utilidad: 'La función que queda vale mucho. Medirla y cuidarla.' }
    ],
    no_invasivos: [
      { metodo: 'Dosis en hemodiálisis (spKt/V)', interpretacion: 'Cuánta urea se sacó en la sesión.', cutoff: 'Meta 1.4, mínimo 1.2 por sesión' },
      { metodo: 'Velocidad de extracción de líquido', interpretacion: 'Más rápido, más hipotensión y más muertes.', cutoff: 'Procurar 10 mL/kg/h o menos' },
      { metodo: 'Células en líquido peritoneal', interpretacion: 'Con 2 horas o más dentro del abdomen.', cutoff: 'Más de 100 por µL, con más de 50 % de neutrófilos' },
      { metodo: 'Prueba de equilibrio peritoneal', interpretacion: 'Qué tan rápido pasa la creatinina y cuánta agua saca el peritoneo.', cutoff: 'A las 6 semanas y cada año' }
    ],
    imagen: [
      { modalidad: 'Ecografía de vasos', hallazgos: 'Antes de la fístula. Una vena o arteria menor de 2 mm predice malos resultados.' },
      { modalidad: 'Tomografía de abdomen', hallazgos: 'De elección si se sospecha peritonitis esclerosante, o si crecen varias bacterias intestinales.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Líquido pulmonar. Derrame de un solo lado en diálisis peritoneal: puede ser paso de líquido al tórax.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Hay <strong>tres caminos</strong>, y los tres son válidos: trasplante, diálisis y manejo conservador. La hemodiálisis puede ser en centro o en casa. La peritoneal puede ser <strong>manual</strong>, con 3 a 5 recambios al día, o <strong>automática</strong>, con una máquina por la noche.',
    escalas: [
      { nombre: '¿Es momento de iniciar diálisis? (calculadora disponible)', componentes: 'Filtrado · síntomas · líquido · laboratorio', formula: 'Indicaciones de KDIGO 2024.', interpretacion: 'Urgente, planear el inicio o vigilar.' },
      { nombre: 'Dosis de hemodiálisis: spKt/V (calculadora disponible)', componentes: 'Urea antes y después · horas · líquido extraído · peso', formula: 'spKt/V = -ln(R - 0.008 × t) + (4 - 3.5 × R) × UF / peso.', interpretacion: 'Meta 1.4, mínimo 1.2, en 3 sesiones por semana.' },
      { nombre: 'Velocidad de extracción de líquido (calculadora disponible)', componentes: 'Litros · horas · peso', formula: 'mL / kg / h.', interpretacion: 'Más de 10 sube el riesgo; más de 13, evitar.' },
      { nombre: '¿Es peritonitis? (calculadora disponible)', componentes: 'Síntomas · células · cultivo', formula: 'Dos de tres criterios.', interpretacion: 'Cuándo tratar y cuándo buscar otra causa.' },
      { nombre: 'Bacteriemia: ¿retirar el catéter? (calculadora disponible)', componentes: 'Germen · gravedad · respuesta', formula: 'Guía del Reino Unido 2025 y revisión de 2026.', interpretacion: 'Retirar, cambiar o intentar conservar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cuándo iniciar diálisis', color: '#2f5f73',
      definicion: 'Se inicia por síntomas o por lo que ya no se controla con medicinas. Un filtrado bajo, solo, no obliga.',
      factores_riesgo: ['Uremia: náusea, comezón, confusión', 'Pericarditis', 'Líquido o presión sin control', 'Potasio o acidosis que no ceden', 'Desnutrición que avanza'],
      clinica: 'Preguntar qué dejó de hacer: comer, caminar, dormir. La uremia avanza lento y el paciente se acostumbra.',
      criterios_dx: 'Al menos una indicación clínica. Suele aparecer con un filtrado de 5 a 10. Sin síntomas, NICE sugiere considerarlo entre 5 y 7.',
      laboratorio: 'Potasio, bicarbonato, urea, creatinina, calcio, fósforo y hemoglobina.',
      tx_medico: 'Planear 1 año antes. Hablar de trasplante primero: se puede hacer sin pasar por diálisis. Valorarlo con un filtrado menor de 15 a 20.',
      tx_farmacologico: 'Mientras se planea: bicarbonato para la acidosis y un quelante para el potasio. Si no bastan, eso ya es una indicación.',
      tx_intervencionista: 'Referir para fístula si es probable que inicie en 12 meses. El catéter peritoneal se pone de 10 días a 6 semanas antes.',
      criterios_uci: 'Potasio con cambios en el electrocardiograma, edema pulmonar resistente, pericarditis o convulsiones: diálisis hoy.',
      criterios_tips: 'No iniciar solo porque el filtrado llegó a 10. No esperar al edema pulmonar. No poner un catéter subclavio.',
      criterios_trasplante: 'Nefrología con filtrado menor de 30.',
      algoritmo: ['¿Urgencia? Diálisis hoy', '¿Síntomas sin otra causa?', 'Trasplante primero', 'Elegir modalidad', 'Acceso con tiempo']
    },
    {
      nombre: '¿Hemodiálisis o peritoneal?', color: '#3d5a73',
      figura: 'como',
      definicion: 'Las dos funcionan. En la mayoría decide el paciente, según su vida, su casa y quién lo apoya.',
      epidemiologia: 'En mayores, la mortalidad fue algo más alta con peritoneal (razón de riesgos de 1.17). Son estudios sin sorteo: no prueban la causa.',
      criterios_dx: 'Peritoneal: quiere tratarse en casa y puede hacerlo, o alguien le ayuda. Hemodiálisis: no puede hacer los recambios o el peritoneo no sirve.',
      laboratorio: 'Volumen de orina: si aún orina bien, las dos pueden iniciar con dosis menores.',
      complementarios: 'La hemodiafiltración de alto volumen parece mejorar la supervivencia. Los ensayos eligieron pacientes más sanos.',
      dx_diferencial: 'No son impedimento: cirugía abdominal previa, obesidad ni falta de orina. Se exageran como contraindicación.',
      tx_medico: 'Ofrecer las dos, con una visita a cada área. Repetir la plática: se puede cambiar de opinión y de método.',
      tx_farmacologico: 'En la hemodiálisis suele usarse heparina. Si hay riesgo de sangrado, se reduce o se omite. En la peritoneal no hace falta.',
      tx_intervencionista: 'Si llega sin acceso, la peritoneal puede iniciar en los primeros 7 días del catéter. En un estudio de Brasil no hubo más complicaciones.',
      criterios_tips: 'No decidir por el paciente. No descartar la peritoneal por la edad.',
      algoritmo: ['¿Quiere y puede en casa?', '¿Quién le ayuda?', '¿Sirve el peritoneo?', '¿Tiene venas?', 'Decidir juntos']
    },
    {
      nombre: 'Manejo sin diálisis', color: '#4f6b5a',
      definicion: 'Es tratar los síntomas y cuidar la función que queda, sin diálisis. No es abandonar: es una opción con seguimiento.',
      epidemiologia: 'En mayores de 75 años, la mediana de vida fue de 36 meses con diálisis y 25 sin ella. Con muchas enfermedades, la ventaja casi desapareció (26 contra 21).',
      factores_riesgo: ['Más de 75 a 80 años con varias enfermedades', 'Fragilidad avanzada', 'Demencia', 'Vive en un asilo y depende de otros'],
      criterios_dx: 'La persona lo elige, informada, o lo elige su familia si ella no puede. Valorar fragilidad, memoria y metas antes de hablar de sesiones.',
      tx_medico: 'Controlar comezón, náusea, disnea, dolor y ánimo. Cuidados paliativos desde el principio. Dejar por escrito qué hacer en una crisis.',
      tx_farmacologico: 'Comezón: humectante y gabapentina a dosis baja, con ajuste al filtrado. Dolor: por escalones, y opioides con cautela.',
      criterios_tips: 'No decir «ya no hay nada que hacer». No ofrecer la diálisis como la única salida.',
      criterios_trasplante: 'Cuidados paliativos y nefrología juntos.',
      pronostico: 'En residentes de asilos que iniciaron diálisis, 58 % había muerto a los 12 meses y solo 13 % conservó su función.',
      algoritmo: ['Qué le importa', 'Fragilidad', 'Explicar las opciones', 'Tratar síntomas', 'Plan escrito']
    },
    {
      nombre: 'Acceso vascular', color: '#8c2e3a',
      figura: 'tiempos',
      definicion: 'La vía por donde sale y vuelve la sangre. La fístula une una arteria con una vena: es la que más dura y menos se infecta.',
      epidemiologia: 'Cerca de 30 % de las fístulas no llega a servir. Las demás tardan en promedio 10 semanas en madurar.',
      factores_riesgo: ['Vena o arteria menor de 2 mm', 'Catéter o PICC previos', 'Marcapasos'],
      criterios_dx: 'Fístula: expectativa de hemodiálisis larga y buenos vasos. Injerto: vasos malos o necesidad de usarlo pronto. Catéter tunelizado: uso corto, o cuando no hay otra opción.',
      imagen: 'Ecografía de vasos antes de operar.',
      tx_medico: 'Cuidar las venas desde el principio: extraer sangre del dorso de la mano, no del antebrazo. Evitar el PICC con filtrado bajo.',
      tx_intervencionista: 'Revisar la fístula entre las 2 y 6 semanas. Si no madura después de 6, estudiarla. Catéter: yugular interna derecha, con ecografía.',
      criterios_tips: 'No tomar presión, sangre ni vías en el brazo de la fístula. No usar la subclavia: se estrecha y arruina ese brazo.',
      criterios_trasplante: 'Cirugía vascular 12 meses antes, si es posible.',
      seguimiento_ambulatorio: 'Mirar, tocar y escuchar la fístula antes de cada uso. El paciente la toca a diario: debe vibrar.',
      algoritmo: ['Cuidar las venas', 'Referir 12 meses antes', 'Ecografía', 'Fístula lo más distal', 'Revisar a las 6 semanas']
    },
    {
      nombre: 'Dosis y peso seco', color: '#4b5a8a',
      figura: 'velocidad',
      definicion: 'Una buena sesión limpia la sangre y deja al paciente en su peso, sin que se desplome. Falta de tiempo es la falla más común.',
      factores_riesgo: ['Sesiones cortas o faltas', 'Poco flujo por el acceso', 'Mucha sal entre sesiones', 'Perdió músculo y su peso meta quedó alto'],
      criterios_dx: 'Meta: spKt/V de 1.4 por sesión, mínimo 1.2, en 3 sesiones por semana. La mayoría necesita 12 horas por semana o más.',
      laboratorio: 'Urea antes y después, cada mes. La muestra final se toma con la bomba lenta, para no medir sangre ya limpia. Potasio meta de 4 a 6.',
      tx_medico: 'Dosis baja: primero más tiempo, después revisar el acceso y el flujo. Presión alta: primero bajar el peso seco y la sal, después las pastillas.',
      tx_farmacologico: 'Potasio en el líquido de diálisis: de 1 a 3 mmol/L, el más alto que baste. Menos de 2 se asoció con paro cardiaco.',
      complementarios: 'Revisar el peso seco cada mes, y siempre después de hospitalizarse. La bioimpedancia ayuda si hay duda.',
      criterios_tips: 'No sacar 4 litros en 3 horas. No premiar un número de dosis con un paciente que sigue hinchado o desnutrido.',
      algoritmo: ['¿Completa sus horas?', '¿Sirve el acceso?', 'Alargar la sesión', 'Bajar la sal', 'Ajustar el peso seco']
    },
    {
      nombre: 'Hipotensión en la sesión', color: '#8a6a2e',
      definicion: 'El líquido sale del vaso más rápido de lo que regresa de los tejidos. La presión cae y el corazón y el cerebro lo resienten.',
      factores_riesgo: ['Ganar mucho peso entre sesiones', 'Sesión corta', 'Insuficiencia cardiaca', 'Diabetes con daño autonómico', 'Comer durante la sesión', 'Peso seco mal calculado'],
      clinica: 'Mareo, bostezos, náusea, calambres o desmayo. A veces, solo se ve distraído.',
      criterios_dx: 'Baja de la sistólica de 20 mmHg o más, o de la media de 10 o más, con síntomas o con necesidad de actuar.',
      imagen: 'Ecocardiograma si se repite: buscar derrame pericárdico y función del ventrículo.',
      dx_diferencial: 'Infección, arritmia, infarto, sangrado, reacción al filtro y embolia aérea.',
      tx_medico: 'Detener la extracción de líquido y subir las piernas. Si no responde: solución salina isotónica en bolos pequeños.',
      tx_farmacologico: 'Prevenir primero sin fármacos. Midodrina si lo demás falla. Antihipertensivos: revisar horario, sin suspenderlos por rutina.',
      tx_intervencionista: 'Para que no repita: líquido de diálisis a 36 °C o menos, sesión más larga y menos sal. Si sigue: hemodiafiltración o peritoneal.',
      criterios_uci: 'Dolor de pecho, arritmia o presión que no sube al parar la extracción.',
      criterios_tips: 'No subir el sodio del líquido como costumbre: da sed y más peso. No asumir que «siempre se le baja».',
      algoritmo: ['Parar la extracción', 'Subir las piernas', 'Bolo pequeño', 'Buscar otra causa', 'Sesión más larga y fría']
    },
    {
      nombre: 'Síndrome de desequilibrio', color: '#6a3f73',
      definicion: 'La urea baja rápido en la sangre y lento en el cerebro. El agua entra al cerebro y lo inflama.',
      factores_riesgo: ['Primera sesión', 'Urea muy alta', 'Niños y ancianos', 'Lesión cerebral previa', 'Acidosis', 'Sodio o glucosa altos'],
      clinica: 'Dolor de cabeza, náusea, visión borrosa e inquietud, durante la sesión o poco después. Puede llegar a convulsiones y coma.',
      criterios_dx: 'Es un diagnóstico de exclusión: síntomas neurológicos ligados a la sesión, sin otra causa. Ningún estudio lo confirma.',
      laboratorio: 'Glucosa y sodio de inmediato, para descartar otras causas.',
      imagen: 'Tomografía de cráneo si hay déficit focal, convulsión o no despierta: el hematoma subdural se parece.',
      dx_diferencial: 'Hipoglucemia, sodio bajo, evento vascular cerebral, hematoma subdural, crisis hipertensiva e infección.',
      tx_medico: 'Leve: bajar el flujo de sangre y vigilar. Si empeora o es grave: suspender la sesión y proteger la vía aérea.',
      tx_farmacologico: 'Grave: manitol o solución salina hipertónica. La evidencia es escasa.',
      tx_intervencionista: 'Prevenir: primera sesión suave, con filtro pequeño y flujo bajo, para bajar la urea cerca de 40 % en 2 horas. Subir la dosis a lo largo de 3 a 4 días.',
      criterios_uci: 'Convulsión, estupor o coma.',
      criterios_tips: 'No dar una sesión completa de 4 horas a quien inicia con una urea muy alta.',
      algoritmo: ['Primera sesión corta', 'Flujo bajo', '¿Cefalea o confusión?', 'Suspender si es grave', 'Descartar sangrado']
    },
    {
      nombre: 'Urgencias durante la sesión', color: '#a0522d',
      definicion: 'Son raras y rápidas. Reacción al filtro, aire en la sangre y sangrado: las tres empiezan en minutos y se tratan parando la bomba.',
      factores_riesgo: ['Filtro nuevo o de otro tipo', 'Inhibidor de la ECA con algunas membranas', 'Catéter mal cerrado', 'Paciente agitado o confuso', 'Brazo cubierto por la cobija'],
      clinica: 'Reacción: comezón, rubor, broncoespasmo e hipotensión en los primeros minutos. Aire: disnea o déficit neurológico brusco. Aguja zafada: sangre en la cobija, a veces sin alarma.',
      criterios_dx: 'Es clínico. Reacción alérgica: mejora al cambiar de membrana. Dolor de pecho y espalda más tarde y leve: reacción de tipo B.',
      laboratorio: 'Tras la reacción: eosinófilos, triptasa e IgE pueden ayudar. Si bajan las plaquetas: escala 4T, por la heparina.',
      dx_diferencial: 'Bacteriemia, hipovolemia y desequilibrio.',
      tx_medico: 'Parar la bomba y cerrar las líneas. En la reacción grave, no devolver la sangre. En la embolia aérea: oxígeno al 100 %, sobre el lado izquierdo y con la cabeza baja.',
      tx_farmacologico: 'Reacción alérgica grave: tratarla como anafilaxia, con adrenalina intramuscular (ver el tema Anafilaxia). Después: otra membrana y suspender el inhibidor de la ECA. Trombocitopenia por heparina: suspender toda heparina, también la que sella el catéter.',
      tx_intervencionista: 'Sangrado de la fístula: presión directa con un dedo en el punto, y brazo en alto. Si no para, cirugía vascular.',
      criterios_uci: 'Anafilaxia, embolia aérea o choque por sangrado.',
      criterios_tips: 'No cubrir el acceso. No confiar solo en la alarma: no detecta todas las agujas zafadas. No abrir un catéter sin entrenamiento.',
      algoritmo: ['Parar la bomba', 'Cerrar las líneas', 'ABC y oxígeno', 'Tratar la causa', 'Anotar la membrana']
    },
    {
      nombre: 'Potasio alto: faltó a su sesión', color: '#8a3b2e',
      definicion: 'La causa más temible de debilidad o bradicardia en quien se dializa. El riesgo es mayor tras el descanso largo del fin de semana.',
      factores_riesgo: ['Faltó o acortó una sesión', 'Descanso de 3 días', 'Acceso que recircula', 'Estreñimiento', 'Trimetoprima, IECA o espironolactona'],
      clinica: 'Debilidad, palpitaciones o nada. Bradicardia con QRS ancho: es potasio hasta probar lo contrario.',
      criterios_dx: 'Potasio de 6.5 mmol/L o más es grave. Un electrocardiograma normal no lo descarta.',
      laboratorio: 'Potasio en gasometría, para no esperar. Tras la insulina: glucosa a los 30, 60, 90 y 120 minutos, y luego cada hora hasta las 6 horas.',
      dx_diferencial: 'Muestra hemolizada, si no concuerda. Repetir sin retrasar el calcio cuando hay cambios eléctricos.',
      tx_medico: 'Monitor y llamar a diálisis de inmediato. Las medicinas ganan tiempo, no quitan el potasio.',
      tx_farmacologico: 'Cambios eléctricos: gluconato de calcio al 10 %, 30 mL en 10 minutos, aunque la diálisis ya esté lista. Insulina rápida 10 unidades con 25 g de glucosa. Salbutamol nebulizado de 10 a 20 mg.',
      tx_intervencionista: 'Hemodiálisis urgente con 6.5 o más.',
      criterios_uci: 'Cambios eléctricos, bradicardia o paro. En paro: reanimación habitual, y desconectar de la máquina antes de desfibrilar.',
      criterios_tips: 'No esperar el laboratorio si el electrocardiograma lo muestra. No confiar en el diurético si ya no orina.',
      seguimiento_ambulatorio: 'Preguntar por qué faltó: transporte, dinero o ánimo. Quelante de potasio entre sesiones si repite.',
      algoritmo: ['Electrocardiograma', 'Calcio', 'Insulina con glucosa', 'Salbutamol', 'Diálisis']
    },
    {
      nombre: 'Fiebre con catéter', color: '#8c2e3a',
      definicion: 'Fiebre o escalofríos en alguien con catéter de diálisis es bacteriemia hasta probar lo contrario, aunque el sitio se vea limpio.',
      epidemiologia: 'Predominan los estafilococos. Cerca de 36 % son bacterias gramnegativas.',
      factores_riesgo: ['Catéter en lugar de fístula', 'Uso prolongado', 'Infección previa', 'Manejo sin técnica estéril'],
      clinica: 'Escalofrío al conectar el catéter. Buscar dolor de espalda, soplo nuevo o lesiones en piel: S. aureus viaja a hueso y válvulas.',
      criterios_dx: 'El mismo germen en sangre del catéter y periférica. Complicada: fiebre o bacteriemia por más de 72 horas, choque o foco a distancia.',
      laboratorio: 'Hemocultivos pareados antes del antibiótico. Repetirlos si la fiebre sigue a las 72 horas.',
      imagen: 'Ecocardiograma si crece S. aureus (ver el tema Endocarditis infecciosa). Resonancia de columna si hay dolor de espalda.',
      dx_diferencial: 'Neumonía, pie diabético, infección de la fístula y reacción al filtro.',
      tx_medico: 'Antibiótico de inmediato, sin esperar el cultivo. Valorar a las 48 a 72 horas.',
      tx_farmacologico: 'Inicio: vancomicina más cobertura de gramnegativos, según los gérmenes locales. S. aureus sensible a meticilina: cambiar a cefazolina. Duración: al menos 14 días para S. aureus sin complicación, y de 4 a 6 semanas si hay foco profundo.',
      tx_intervencionista: 'Retirar si hay S. aureus, Pseudomonas, Candida, infección del túnel, choque o bacteriemia por más de 72 horas. Con estafilococo coagulasa negativo sin complicación se puede conservar.',
      criterios_uci: 'Choque o falla de un órgano. El catéter se retira ese día.',
      criterios_tips: 'No seguir con vancomicina si es sensible a meticilina. No usar el catéter de diálisis para sueros o muestras de rutina.',
      criterios_trasplante: 'Nefrología e infectología. Planear una fístula para dejar el catéter.',
      algoritmo: ['Hemocultivos pareados', 'Vancomicina más gramnegativos', '¿S. aureus o choque? Retirar', 'Repetir cultivos', 'Buscar foco']
    },
    {
      nombre: 'Acceso que falla', color: '#7a4a2e',
      definicion: 'Una fístula que deja de vibrar o un catéter que no da flujo dejan al paciente sin diálisis. Hay que resolverlo en horas o pocos días.',
      epidemiologia: 'Por año: trombosis en 8.8 % de las fístulas, robo en 1.8 % y aneurisma en 1.5 %.',
      factores_riesgo: ['Estrechez de la vena', 'Presión baja', 'Puncionar siempre el mismo punto', 'Catéter previo en ese lado'],
      clinica: 'Sin vibración: trombosis. Mano fría o con dolor: robo. Brazo hinchado: estrechez de una vena central. Piel fina, brillante o con costra sobre un aneurisma: puede romperse.',
      criterios_dx: 'Catéter: no alcanza 300 mL por minuto. Fístula: exploración anormal más estrechez en la ecografía.',
      laboratorio: 'Potasio, para saber cuánto puede esperar. Hemocultivos si hay fiebre.',
      tx_medico: 'Robo leve, con mano fría pero sin dolor: vigilar. Dolor en reposo o úlcera: cirugía pronto.',
      tx_farmacologico: 'Catéter sin flujo: alteplasa o urocinasa como sello en cada lumen. Infección del orificio sin bacteriemia: antibiótico por 1 a 2 semanas, sin cambiar el catéter.',
      tx_intervencionista: 'Trombosis: rescate por cateterismo o cirugía, y tratar la estrechez. Catéter que no responde: cambiarlo sobre guía.',
      criterios_uci: 'Sangrado de un aneurisma: presión directa y cirugía de urgencia.',
      criterios_tips: 'No tratar una estrechez que no da problemas. No dejar una trombosis para la siguiente semana.',
      algoritmo: ['Mirar, tocar, escuchar', '¿Vibra?', 'Potasio', 'Ecografía', 'Radiología o cirugía']
    },
    {
      nombre: 'Peritonitis en diálisis peritoneal', color: '#8c5a2e',
      figura: 'peritonitis',
      definicion: 'Infección del peritoneo por el catéter o por el intestino. Líquido turbio o dolor obligan a tratar el mismo día.',
      epidemiologia: 'Contribuye a la muerte hasta en 8.6 %, y el tratamiento falla hasta en 25 %.',
      factores_riesgo: ['Error de técnica al conectar', 'Infección del orificio de salida', 'Estreñimiento', 'Endoscopia o trabajo dental sin profilaxis', 'Antibiótico reciente: hongos'],
      clinica: 'Líquido turbio, dolor y a veces fiebre. Revisar siempre el orificio y el túnel.',
      criterios_dx: 'Dos de tres: síntomas o líquido turbio; más de 100 células por µL con más de 50 % de neutrófilos; cultivo positivo. En la automática, con estancias cortas, vale más el porcentaje.',
      laboratorio: 'Células, diferencial y cultivo del líquido, con 2 horas o más de estancia. Varias bacterias intestinales: tomografía.',
      dx_diferencial: 'Pancreatitis, isquemia intestinal, hernia atorada y perforación. Turbio sin infección: eosinófilos, sangre, grasa o tumor.',
      tx_medico: 'Tratar ya: cada hora de retraso subió 5.5 % el riesgo de perder la diálisis peritoneal. Si nadie puede dar el antibiótico por el catéter pronto, usar la vena.',
      tx_farmacologico: 'Dos antibióticos dentro del abdomen: vancomicina o cefazolina, más ceftazidima o un aminoglucósido. Vancomicina cada 4 a 5 días, con nivel mayor de 15. Nistatina oral 500 000 unidades cada 6 horas mientras dure el antibiótico y 1 semana más.',
      tx_intervencionista: 'Retirar el catéter: hongos (en 24 horas), infección que no aclara tras 5 días, recaída, o túnel infectado que no cede.',
      criterios_uci: 'Sepsis: antibiótico por la vena.',
      criterios_tips: 'No esperar el cultivo. No pedir cultivos de rutina: uno positivo sin síntomas y con células normales suele llevar a tratar de más. No retirar el catéter antes de tiempo si las células van bajando.',
      seguimiento_ambulatorio: 'Repetir las células para ver si bajan. Revisar la técnica con el paciente. De 30 a 50 % puede volver a la peritoneal tras perder el catéter.',
      algoritmo: ['Líquido turbio', 'Células y cultivo', 'Dos antibióticos ya', 'Nistatina', '5 días sin aclarar: retirar']
    },
    {
      nombre: 'Peritoneal: líquido que no sale o fuga', color: '#4b6a7d',
      definicion: 'El líquido entra y no regresa, o se va a otro lado. Antes de pensar en cirugía, buscar estreñimiento.',
      factores_riesgo: ['Estreñimiento', 'Catéter recién puesto', 'Hernia previa', 'Mucho volumen de día'],
      clinica: 'Preguntar si falla al entrar, al salir o en ambos. Solo al salir: estreñimiento o catéter fuera de lugar. Hinchazón de genitales o pared: fuga o hernia. Falta de aire con derrame de un lado: paso al tórax.',
      imagen: 'Radiografía de abdomen: materia fecal y posición del catéter. Tomografía si hay duda de hernia o fuga.',
      tx_medico: 'Tratar el estreñimiento. Fuga o hernia: pasar a la máquina nocturna, un tiempo o de forma fija. Dolor con el flujo: dejar siempre un poco de líquido dentro.',
      tx_intervencionista: 'Reparar la hernia. Recolocar el catéter por laparoscopia. Casi siempre se puede evitar pasar a hemodiálisis.',
      criterios_tips: 'No abandonar la peritoneal por un estreñimiento. No poner más volumen a quien tiene una fuga.',
      criterios_trasplante: 'Equipo de peritoneal. Cirugía si hay hernia atorada.',
      algoritmo: ['¿Entra, sale o ambos?', 'Laxante', 'Radiografía', 'Bajar el volumen', 'Laparoscopia']
    },
    {
      nombre: 'Peritoneal: sigue hinchado', color: '#2f6f73',
      definicion: 'El paciente retiene líquido aunque hace sus recambios. Suele ser sal, pérdida de la orina que quedaba o un peritoneo que absorbe rápido la glucosa.',
      factores_riesgo: ['Dejó de orinar', 'Mucha sal', 'Recambios omitidos', 'Peritoneo de transporte rápido', 'Años de glucosa concentrada'],
      clinica: 'Edema, presión alta y peso que sube. Preguntar cuántos recambios hace de verdad.',
      criterios_dx: 'Sin orina y con menos de 750 mL extraídos al día: vigilar de cerca y cambiar la receta. En la prueba con glucosa al 3.86 %, menos de 400 mL en 4 horas es falla de la membrana.',
      laboratorio: 'Orina de 24 horas y líquido extraído, cada 6 meses. Kt/V semanal: el Reino Unido pide 1.7 o más; ISPD 2020 no fija una meta única.',
      tx_medico: 'Menos sal. Revisar la técnica. Transporte rápido: estancias cortas con máquina.',
      tx_farmacologico: 'Furosemida si aún orina. Icodextrina en la estancia larga. IECA o ARA II para cuidar la orina que queda. Evitar la glucosa al 3.86 % de rutina.',
      complementarios: 'Con icodextrina, algunos glucómetros leen glucosa de más y ocultan una hipoglucemia. También baja la amilasa: usar lipasa.',
      criterios_tips: 'No tomar una glucosa capilar normal como segura si usa icodextrina. No dar AINE a quien todavía orina.',
      criterios_trasplante: 'Cambio a hemodiálisis si no se controla.',
      algoritmo: ['¿Hace sus recambios?', '¿Aún orina?', 'Sal y diurético', 'Icodextrina', 'Prueba del peritoneo']
    },
    {
      nombre: 'Peritonitis esclerosante', color: '#5a4a6b',
      definicion: 'El peritoneo se engrosa y envuelve el intestino como una cápsula. Es rara y aparece tras años de peritoneal, a veces cuando ya se dejó.',
      epidemiologia: 'De 0.5 a 3 %. Casi nula en los primeros 3 años.',
      factores_riesgo: ['Más de 5 años en peritoneal', 'Suspensión reciente o trasplante'],
      clinica: 'Dolor, vómito, saciedad temprana, pérdida de peso y cuadros de obstrucción. El líquido puede salir con sangre.',
      criterios_dx: 'Obstrucción intestinal más cápsula en la tomografía. Las dos cosas, no solo una.',
      laboratorio: 'Albúmina y peso, para medir la desnutrición. Ningún análisis la detecta antes de los síntomas.',
      imagen: 'Tomografía: peritoneo grueso, con calcio, y asas agrupadas.',
      tx_medico: 'Nutrición temprana, muchas veces por la vena. Pasar a hemodiálisis, según cada caso.',
      tx_farmacologico: 'Esteroide, inmunosupresor o tamoxifeno se han usado, sin evidencia clara.',
      tx_intervencionista: 'Cirugía para liberar el intestino, en un centro con experiencia.',
      criterios_tips: 'No suspender la peritoneal solo por cumplir 5 años. No hacer tomografías de rutina para buscarla.',
      criterios_trasplante: 'Centro con cirujanos expertos, desde la sospecha.',
      algoritmo: ['Años en peritoneal', 'Vómito y baja de peso', 'Tomografía', 'Nutrición', 'Cirugía experta']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El paciente en diálisis que se hospitaliza por otra causa. Lo que más daño hace es olvidar su sesión, su peso y sus dosis.',
    parametros: [
      'Día y hora de su última sesión, y si fue completa',
      'Peso de hoy y peso seco',
      'Potasio y electrocardiograma al ingreso',
      'Volumen de orina',
      'Acceso: vibración, o sitio del catéter',
      'Dosis de cada fármaco, y si se da después de la sesión'
    ],
    criterios_uci_general: 'Potasio alto con cambios eléctricos. Edema pulmonar. Choque con catéter. Convulsión en la sesión.',
    criterios_tips_general: 'No canalizar el brazo de la fístula. No dar dosis habituales sin revisar: muchos fármacos se acumulan. No pasar litros de suero a quien no orina. No usar el catéter de diálisis para otra cosa.',
    criterios_trasplante_general: 'Avisar a nefrología el día del ingreso, no el día de la sesión. Preguntar si está en lista de trasplante.',
    prevencion: '<strong>Venas:</strong> dorso de la mano, sin PICC. <strong>Sal:</strong> menos sed y menos líquido. <strong>Orina que queda:</strong> sin AINE. <strong>Catéter:</strong> solo personal de diálisis. <strong>Vacunas:</strong> al día (ver el tema Vacunación del adulto).'
  }
};

export const compCites = {
  'Cuándo iniciar diálisis': { definicion: [1, 3], factores_riesgo: [1], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 9], tx_intervencionista: [5, 10], criterios_tips: [3, 5] },
  '¿Hemodiálisis o peritoneal?': { definicion: [2], epidemiologia: [14], criterios_dx: [2, 10], laboratorio: [4, 11], complementarios: [13], dx_diferencial: [10], tx_medico: [2], tx_farmacologico: [4], tx_intervencionista: [10, 16] },
  'Manejo sin diálisis': { definicion: [15], epidemiologia: [15], factores_riesgo: [15], criterios_dx: [2, 15], tx_medico: [1, 15], tx_farmacologico: [1], pronostico: [15] },
  'Acceso vascular': { definicion: [5], epidemiologia: [5], factores_riesgo: [5], criterios_dx: [5], tx_medico: [5], tx_intervencionista: [5], criterios_tips: [5], criterios_trasplante: [5], seguimiento_ambulatorio: [5] },
  'Dosis y peso seco': { criterios_dx: [3, 4], laboratorio: [3, 4], tx_medico: [3, 4], tx_farmacologico: [4], complementarios: [4], criterios_tips: [3, 4] },
  'Hipotensión en la sesión': { definicion: [6], factores_riesgo: [6], criterios_dx: [6], dx_diferencial: [4], tx_medico: [6], tx_farmacologico: [6], tx_intervencionista: [4, 6], criterios_tips: [4] },
  'Síndrome de desequilibrio': { definicion: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], dx_diferencial: [7], tx_medico: [7], tx_farmacologico: [7], tx_intervencionista: [7], criterios_tips: [7] },
  'Urgencias durante la sesión': { definicion: [4, 5], factores_riesgo: [4, 5], clinica: [4, 5], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_farmacologico: [4], criterios_tips: [4, 5] },
  'Potasio alto: faltó a su sesión': { definicion: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [9], criterios_uci: [9], seguimiento_ambulatorio: [9] },
  'Fiebre con catéter': { definicion: [8], epidemiologia: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [5, 8], criterios_tips: [5, 8] },
  'Acceso que falla': { epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], tx_intervencionista: [5] },
  'Peritonitis en diálisis peritoneal': { definicion: [12], epidemiologia: [12], factores_riesgo: [12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [12], tx_medico: [12], tx_farmacologico: [10, 12], tx_intervencionista: [10, 12], criterios_uci: [12], criterios_tips: [12], seguimiento_ambulatorio: [10, 12] },
  'Peritoneal: líquido que no sale o fuga': { tx_medico: [10, 12], tx_intervencionista: [10] },
  'Peritoneal: sigue hinchado': { criterios_dx: [10], laboratorio: [10, 11], tx_medico: [10, 11], tx_farmacologico: [10], complementarios: [10] },
  'Peritonitis esclerosante': { epidemiologia: [10], factores_riesgo: [10], criterios_dx: [10], laboratorio: [10], imagen: [10], tx_medico: [10], tx_farmacologico: [10], tx_intervencionista: [10], criterios_tips: [10], criterios_trasplante: [10] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«El líquido me salió como agua de arroz»', p: 'Peritonitis', desc: 'Células, cultivo y antibiótico hoy.' },
  { s: '«Me da escalofrío cuando me conectan»', p: 'Bacteriemia por catéter', desc: 'Hemocultivos aunque no haya fiebre en ese momento.' },
  { s: '«No fui el viernes y me siento sin fuerza»', p: 'Potasio alto', desc: 'Electrocardiograma antes de pasarlo a la sala de espera.' },
  { s: '«Ya no me zumba la fístula»', p: 'Trombosis del acceso', desc: 'Llamar hoy a radiología o cirugía vascular.' },
  { s: '«Quedé con dolor de cabeza y vómito en mi primera sesión»', p: 'Desequilibrio', desc: 'Siguiente sesión corta y con flujo bajo.' },
  { s: '«La glucosa me sale en 110, pero estoy sudando y confuso»', p: 'Icodextrina y glucómetro', desc: 'Tratar como hipoglucemia y medir en laboratorio.' }
];

export const escalaRefs = {
  '¿Es momento de iniciar diálisis? (calculadora disponible)': [1, 2],
  'Dosis de hemodiálisis: spKt/V (calculadora disponible)': [3],
  'Velocidad de extracción de líquido (calculadora disponible)': [4, 6],
  '¿Es peritonitis? (calculadora disponible)': [12],
  'Bacteriemia: ¿retirar el catéter? (calculadora disponible)': [5, 8]
};
export const escalaCalc = {
  '¿Es momento de iniciar diálisis? (calculadora disponible)': 'dlInicio',
  'Dosis de hemodiálisis: spKt/V (calculadora disponible)': 'dlKtv',
  'Velocidad de extracción de líquido (calculadora disponible)': 'dlUf',
  '¿Es peritonitis? (calculadora disponible)': 'dlPeritonitis',
  'Bacteriemia: ¿retirar el catéter? (calculadora disponible)': 'dlCateter'
};
export const compGroups = [
  { title: 'Decidir', items: ['Cuándo iniciar diálisis', '¿Hemodiálisis o peritoneal?', 'Manejo sin diálisis'] },
  { title: 'Hemodiálisis', items: ['Acceso vascular', 'Dosis y peso seco', 'Hipotensión en la sesión', 'Síndrome de desequilibrio', 'Urgencias durante la sesión'] },
  { title: 'Llega a urgencias', items: ['Potasio alto: faltó a su sesión', 'Fiebre con catéter', 'Acceso que falla'] },
  { title: 'Diálisis peritoneal', items: ['Peritonitis en diálisis peritoneal', 'Peritoneal: líquido que no sale o fuga', 'Peritoneal: sigue hinchado', 'Peritonitis esclerosante'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos. Si solo hay tiempo para tres: potasio alto, fiebre con catéter y peritonitis.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otras medidas',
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
export const diagnosticoIntro = 'Primero, si necesita diálisis hoy. En quien ya se dializa: su última sesión, su peso, su potasio y su acceso.';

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
  root: { title: 'Paciente con diálisis o cerca de ella', color: '#2f5f73', target: 'definicion' },
  branches: [
    { title: 'Aún no se dializa', sub: 'Síntomas, no números', color: '#2f5f73', target: 'diagnostico', leaves: [
      { title: 'Planear', sub: 'Trasplante y acceso', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Urgente', sub: 'Potasio, líquido, uremia', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Hemodiálisis', sub: 'Acceso y sesión', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Fiebre', sub: 'Hemocultivos y antibiótico', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Presión baja', sub: 'Parar la extracción', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Peritoneal', sub: 'Líquido y catéter', color: '#2f6f73', target: 'clasificacion', leaves: [
      { title: 'Líquido turbio', sub: 'Dos antibióticos ya', color: '#8c5a2e', target: 'complicaciones' },
      { title: 'No drena', sub: 'Laxante primero', color: '#4b6a7d', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [4, 8, 11, 12], no_invasivos: [3, 4, 10, 12], imagen: [5, 10, 12] };
export const clasificacionCite = [2, 4, 10];
export const seguimientoCite = [1, 4, 5, 9];
export const figurasDefinicion = ['como'];
export const figurasClasificacion = ['velocidad'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
export const figuras = {
  'como': {
    titulo: 'Las dos formas de dializar',
    fuente: 'Dibujo propio, esquemático.',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="hd-c-t hd-c-d">
      <title id="hd-c-t">Las dos formas de dializar</title>
      <desc id="hd-c-d">Hemodiálisis: la sangre sale del brazo, pasa por un filtro y regresa. Tres veces por semana, cerca de cuatro horas. Peritoneal: un líquido llena el abdomen por un catéter, el peritoneo filtra y el líquido se drena. Cada día, en casa.</desc>
      <text x="115" y="24" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">Hemodiálisis</text>
      <text x="365" y="24" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">Peritoneal</text>
      <line x1="240" y1="10" x2="240" y2="320" stroke="var(--line)" stroke-width="2"/>
      <path d="M24 60 C44 52 60 60 62 84 L70 196 C70 214 40 214 38 196 L24 110 Z" fill="${AMBAR}" opacity=".35" stroke="${AMBAR}" stroke-width="1.5"/>
      <path d="M48 100 L56 180" stroke="${ROJO}" stroke-width="5" stroke-linecap="round"/>
      <rect x="150" y="62" width="44" height="140" rx="12" fill="${AZUL}" opacity=".22" stroke="${AZUL}" stroke-width="2"/>
      ${[162, 172, 182].map(x => `<line x1="${x}" y1="74" x2="${x}" y2="190" stroke="${ROJO}" stroke-width="3.5"/>`).join('')}
      <path d="M56 176 C90 220 120 236 172 230 L172 204" fill="none" stroke="${ROJO}" stroke-width="4"/>
      <path d="M172 60 L172 46 C130 38 90 54 52 100" fill="none" stroke="${ROJO}" stroke-width="4" stroke-dasharray="8 5"/>
      <text x="115" y="136" font-size="14" fill="var(--ink-dim)" text-anchor="middle">filtro</text>
      <path d="M290 50 C280 100 282 150 296 212 L436 212 C450 150 452 100 442 50" fill="${AMBAR}" opacity=".2" stroke="${AMBAR}" stroke-width="2"/>
      <path d="M306 112 C330 104 400 104 426 112 C434 150 430 180 416 198 L316 198 C302 180 298 150 306 112 Z" fill="${AZUL}" opacity=".35" stroke="${AZUL}" stroke-width="2.5"/>
      <path d="M366 160 L366 200 L366 234" stroke="${VERDE}" stroke-width="6" stroke-linecap="round" fill="none"/>
      <text x="366" y="142" font-size="14" fill="var(--ink)" text-anchor="middle">líquido</text>
      <text x="115" y="266" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Sangre por un filtro</text>
      <text x="115" y="288" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">3 veces por semana</text>
      <text x="115" y="308" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">unas 4 horas</text>
      <text x="365" y="266" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">El peritoneo filtra</text>
      <text x="365" y="288" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Cada día, en casa</text>
      <text x="365" y="308" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">a mano o con máquina</text>
    </svg>`
  },
  'tiempos': {
    titulo: 'Con cuánto tiempo se prepara cada acceso',
    fuente: 'Guías del Reino Unido 2025 y 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 216" role="img" aria-labelledby="hd-t-t hd-t-d">
      <title id="hd-t-t">Con cuánto tiempo se prepara cada acceso</title>
      <desc id="hd-t-d">Fístula: madura en unas 10 semanas; referir 12 meses antes. Injerto: de una a dos semanas. Catéter peritoneal: de 10 días a 6 semanas. Catéter tunelizado: se usa el mismo día.</desc>
      ${[['Fístula', '10 semanas', 1, VERDE], ['Catéter peritoneal', '10 días a 6 semanas', 0.6, AZUL], ['Injerto', '1 a 2 semanas', 0.2, AMBAR], ['Catéter tunelizado', 'El mismo día', 0.03, ROJO]].map(([n, t, p, c], i) => `
      <text x="10" y="${30 + i * 50}" font-size="14.5" font-weight="700" fill="var(--ink)">${n}</text>
      <text x="470" y="${30 + i * 50}" font-size="14" fill="var(--ink-dim)" text-anchor="end">${t}</text>
      <rect x="10" y="${37 + i * 50}" width="460" height="12" rx="6" fill="var(--line)" opacity=".5"/>
      <rect x="10" y="${37 + i * 50}" width="${460 * p}" height="12" rx="6" fill="${c}"/>`).join('')}
    </svg>`
  },
  'velocidad': {
    titulo: 'Qué tan rápido se saca el líquido',
    fuente: 'Guía del Reino Unido 2019 (dibujo propio). Datos observacionales.',
    html: `<svg viewBox="0 0 480 176" role="img" aria-labelledby="hd-v-t hd-v-d">
      <title id="hd-v-t">Qué tan rápido se saca el líquido</title>
      <desc id="hd-v-d">Hasta 10 mililitros por kilo por hora: meta. De 10 a 13: el riesgo empieza a subir. Más de 13: evitar, con mortalidad 59 por ciento mayor.</desc>
      <rect x="20" y="50" width="200" height="42" fill="${VERDE}"/><rect x="220" y="50" width="100" height="42" fill="${AMBAR}"/><rect x="320" y="50" width="140" height="42" fill="${ROJO}"/>
      <text x="120" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Meta</text>
      <text x="270" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Cuidado</text>
      <text x="390" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Evitar</text>
      <text x="220" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">10</text>
      <text x="320" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">13</text>
      <text x="400" y="114" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">mL/kg/h</text>
      <text x="240" y="146" font-size="14" fill="var(--ink)" text-anchor="middle">Ejemplo: 3 L en 4 horas, 70 kg = 10.7</text>
      <text x="240" y="168" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Con 5 horas baja a 8.6</text>
    </svg>`
  },
  'peritonitis': {
    titulo: 'Peritonitis: dos de tres',
    fuente: 'Revisión de 2020, que sigue a la ISPD (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="hd-p-t hd-p-d">
      <title id="hd-p-t">Peritonitis: dos de tres</title>
      <desc id="hd-p-d">Uno: dolor o líquido turbio. Dos: más de 100 células por microlitro con más de 50 por ciento de neutrófilos. Tres: cultivo positivo. No se espera el cultivo para tratar.</desc>
      ${[['1', 'Dolor o líquido turbio', 'Lo nota el paciente', AMBAR], ['2', 'Más de 100 células por µL', 'Más de 50 % de neutrófilos', AZUL], ['3', 'Cultivo positivo', 'Llega días después', VERDE]].map(([n, a, b, c], i) => `
      <rect x="10" y="${8 + i * 60}" width="460" height="52" rx="8" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <circle cx="40" cy="${34 + i * 60}" r="16" fill="${c}"/>
      <text x="40" y="${40 + i * 60}" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>
      <text x="70" y="${30 + i * 60}" font-size="15" font-weight="700" fill="var(--ink)">${a}</text>
      <text x="70" y="${50 + i * 60}" font-size="13.5" fill="var(--ink-dim)">${b}</text>`).join('')}
      <text x="240" y="216" font-size="15" font-weight="700" fill="${ROJO}" text-anchor="middle">No se espera el cultivo para tratar</text>
    </svg>`
  }
};
