// topics/prostata-neoplasias-urologicas/content.js - Próstata (hiperplasia, prostatitis crónica, cáncer), riñón y vejiga para el internista.
//
// Alcance: síntomas urinarios del varón, hiperplasia y sus fármacos, prostatitis crónica y absceso, hematuria, cáncer de próstata
//   desde la biopsia hasta la enfermedad resistente, efectos de la terapia hormonal, masa y quiste renal, carcinoma renal, cáncer
//   de vejiga, infección por BCG y vía urinaria alta.
//   Fuera, porque tienen su tema: tamizaje con PSA (tamizaje-oncologico), retención aguda y poliuria tras desobstruir
//   (litiasis-obstructiva), prostatitis aguda (infecciones-tracto-urinario), grupo de riesgo de la microhematuria con su calculadora
//   (glomerulopatias-sindromes-glomerulares), compresión medular y calcio alto (urgencias-oncologicas). Testículo: fuera del título.
//
// Fuentes: [1] AUA hiperplasia, enmienda 2023; [2] guía india de hiperplasia 2021; [3] IPSS 2023; [4] AUA/SUFU microhematuria 2020;
//   [5] absceso 2021; [6] prostatitis crónica 2021; [7] cáncer de próstata, revisión 2025; [8] SEOM próstata avanzada 2020;
//   [9] ACS 2026; [10] consenso italiano de hueso 2024; [11] efectos de la terapia hormonal 2020; [12] SEOM-SOGUG riñón 2022;
//   [13] JAMA riñón 2024; [14] masas renales pequeñas 2025; [15] y [16] Bosniak 2019; [17] SEOM-SOGUG urotelial 2025;
//   [18] infección por BCG 2014.
//
// Avisos de lectura:
//   - Cáncer de próstata: [8] es de 2020. Donde difiere de [7], de 2025, se usa [7].
//   - Hueso: [10] pide antirresortivo con más de 6 meses de terapia hormonal. [7] solo da calcio y vitamina D si dura de 2 a 3 años
//     por enfermedad localizada, y reserva el antirresortivo o la densitometría para la terapia de por vida. Se dicen las dos.
//   - Masa renal vigilada: la AUA propone tratar al pasar de 3 cm; los estudios usaron 4 cm [14]. Se dicen las dos.
//   - Genética en cáncer renal: 46 años o menos [12]; menos de 50 [13]. Se dicen las dos.
//   - Residual para evitar anticolinérgicos: 150 mL viene de [2]. [1] solo pide medirlo antes.
//   - Bandas del IPSS: vienen de [3], porque [1] no las imprime.
//   - Tabla de riesgo de próstata: la de tres grupos de AUA/ASTRO, tal como la reproduce [7]. No se usó la NCCN.
export const meta = {
  id: 'prostata-neoplasias-urologicas',
  titulo: 'Próstata y neoplasias urológicas',
  accent: '#4f6272'
};

export const definicionText = `<p style="margin:0 0 14px;">Este tema reúne lo que el internista ve de la próstata, el riñón y la vejiga: <strong>síntomas urinarios, hematuria, un PSA alto y una masa hallada por casualidad</strong>. Su papel es reconocer, pedir el primer estudio y referir a tiempo. También cuida al paciente que ya recibe tratamiento.</p>
<p style="margin:0 0 14px;">Tres reglas evitan los errores más caros. <strong>La hematuria visible siempre se estudia</strong>, aunque se quite sola y aunque tome anticoagulante. <strong>Con finasterida, el PSA se multiplica por 2.</strong> <strong>No todo cáncer se opera:</strong> el de próstata de bajo riesgo y algunas masas renales pequeñas se vigilan.</p>
<p style="margin:0;">El crecimiento benigno de la próstata no se vuelve cáncer. Pueden coincidir, y dan síntomas parecidos.</p>`;
export const definicionCite = [1, 4, 7, 14];

export const bibliografia = [
  'Sandhu JS, Bixler BR, Dahm P, Goueli R, Kirkby E, Stoffel JT, et al. Management of Lower Urinary Tract Symptoms Attributed to Benign Prostatic Hyperplasia (BPH): AUA Guideline Amendment 2023. J Urol. 2024;211(1):11-19. doi:10.1097/JU.0000000000003698',
  'Sabnis RB, Mulawkar PM, Joshi RN. The Urological Society of India guidelines on management of benign prostatic hyperplasia/benign prostatic obstruction (Executive summary). Indian J Urol. 2021;37(3):210-213. doi:10.4103/iju.iju_121_21',
  'Gewanter RM, Sandhu JS, Tin AL, Gross JP, Mazzarella K, Urban J, et al. Assessment of Patients With Prostate Cancer and Their Understanding of the International Prostate Symptom Score Questionnaire. Adv Radiat Oncol. 2023;8(4):101200. doi:10.1016/j.adro.2023.101200',
  'Barocas DA, Boorjian SA, Alvarez RD, Downs TM, Gross CP, Hamilton BD, et al. Microhematuria: AUA/SUFU Guideline. J Urol. 2020;204(4):778-786. doi:10.1097/JU.0000000000001297',
  'Pishdad R, Sullivan S, Mohammadi O. Prostatic abscess. CMAJ. 2021;193(8):E290. doi:10.1503/cmaj.200470',
  'Khattak AS, Raison N, Hawazie A, Khan A, Brunckhorst O, Ahmed K. Contemporary Management of Chronic Prostatitis. Cureus. 2021;13(12):e20243. doi:10.7759/cureus.20243',
  'Chakrabarti D, Albertsen P, Adkins A, Kishan A, Murthy V, Parker C, et al. The contemporary management of prostate cancer. CA Cancer J Clin. 2025;75(6):552-586. doi:10.3322/caac.70020',
  'González Del Alba A, Méndez-Vidal MJ, Vazquez S, Castro E, Climent MA, Gallardo E, et al. SEOM clinical guidelines for the treatment of advanced prostate cancer (2020). Clin Transl Oncol. 2021;23(5):969-979. doi:10.1007/s12094-021-02561-5',
  'Hoffman RM, Wolf AMD, Etzioni RD, Oeffinger KC, Raoof S, Walter LC, et al. American Cancer Society guideline for the early detection of prostate cancer, 2026. CA Cancer J Clin. 2026;76(6). doi:10.3322/caac.70112',
  'Cursano MC, Valsecchi AA, Pantano F, Di Maio M, Procopio G, Berruti A, et al. Bone health and body composition in prostate cancer: Meet-URO and AIOM consensus about prevention and management strategies. ESMO Open. 2024;9(7):103484. doi:10.1016/j.esmoop.2024.103484',
  'Lam T, Birzniece V, McLean M, Gurney H, Hayden A, Cheema BS. The Adverse Effects of Androgen Deprivation Therapy in Prostate Cancer and the Benefits and Potential Anti-oncogenic Mechanisms of Progressive Resistance Training. Sports Med Open. 2020;6(1):13. doi:10.1186/s40798-020-0242-8',
  'Méndez-Vidal MJ, Lázaro Quintela M, Lainez-Milagro N, Perez-Valderrama B, Suárez Rodriguez C, Arranz Arija JÁ, et al. SEOM SOGUG clinical guideline for treatment of kidney cancer (2022). Clin Transl Oncol. 2023;25(9):2732-2748. doi:10.1007/s12094-023-03276-5',
  'Rose TL, Kim WY. Renal Cell Carcinoma: A Review. JAMA. 2024;332(12):1001-1010. doi:10.1001/jama.2024.12848',
  'Silvestri A, Gavi F, Sighinolfi MC, Assumma S, Panio E, Fettucciari D, et al. Management of Small Renal Masses: Literature and Guidelines Review. Int Braz J Urol. 2025;51(5). doi:10.1590/S1677-5538.IBJU.2025.0203',
  'Zhang Q, Dai X, Li W. Diagnostic performance of the Bosniak classification, version 2019 for cystic renal masses: A systematic review and meta-analysis. Front Oncol. 2022;12:931592. doi:10.3389/fonc.2022.931592',
  'Edney E, Davenport MS, Curci N, Schieda N, Krishna S, Hindman N, et al. Bosniak classification of cystic renal masses, version 2019: interpretation pitfalls and recommendations to avoid misclassification. Abdom Radiol (NY). 2021;46(6):2699-2711. doi:10.1007/s00261-020-02906-8',
  'Puente J, Rodríguez-Vida A, Sevillano E, Estévez SV, Fernández CÁ, Chirivella I, et al. SEOM-SOGUG clinical guideline for urothelial cancer (2025). Clin Transl Oncol. 2025;27(11):4142-4159. doi:10.1007/s12094-025-04045-2',
  'Pérez-Jacoiste Asín MA, Fernández-Ruiz M, López-Medrano F, Lumbreras C, Tejido Á, San Juan R, et al. Bacillus Calmette-Guérin (BCG) infection following intravesical BCG administration as adjunctive therapy for bladder cancer: incidence, risk factors, and outcome in a single-institution series and review of the literature. Medicine (Baltimore). 2014;93(17):236-254. doi:10.1097/MD.0000000000000119'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Consulta programada',
      tituloB: 'No puede esperar',
      compensada: 'Chorro débil, levantarse a orinar o urgencia, sin otros datos. PSA alto sin síntomas. Masa renal pequeña vista en una ecografía. Unos pocos eritrocitos en la orina.',
      descompensada: 'No puede orinar. Orina con coágulos. Fiebre con síntomas urinarios. Creatinina alta con vejiga llena. Cáncer de próstata con dolor de espalda y debilidad de piernas. Fiebre que no cede después de una instilación de BCG.'
    },
    laboratorio: [
      { prueba: 'Examen general de orina con sedimento', utilidad: 'En todo varón con síntomas urinarios. La tira sola no confirma hematuria: se cuentan los eritrocitos.' },
      { prueba: 'PSA', utilidad: 'En síntomas urinarios, solo si el resultado cambia la conducta y vive más de 10 años. Multiplicar por 2 si toma finasterida o dutasterida.' },
      { prueba: 'Creatinina', utilidad: 'Si hay dilatación renal, diabetes, hipertensión o se piensa operar.' },
      { prueba: 'Biometría, calcio y enzimas hepáticas', utilidad: 'En la masa renal: el tumor puede dar anemia, plaquetas altas, calcio alto o enzimas alteradas a distancia.' },
      { prueba: 'Citología de orina', utilidad: 'No va en el primer estudio de la microhematuria. Sí cuando se sospecha tumor de vejiga.' }
    ],
    no_invasivos: [
      { metodo: 'IPSS', interpretacion: 'Mide qué tanto molestan los síntomas. Sirve para decidir y para comparar.', cutoff: '0 a 7 leve · 8 a 19 moderado · 20 a 35 grave' },
      { metodo: 'Orina residual', interpretacion: 'Por ecografía, después de orinar. Importa más la tendencia que un número.', cutoff: 'Grande: más de 300 mL' },
      { metodo: 'Flujo urinario máximo', interpretacion: 'Apoya obstrucción, pero no la confirma.', cutoff: 'Menos de 10 mL/s' },
      { metodo: 'Eritrocitos en el sedimento', interpretacion: 'Define microhematuria. Basta una muestra bien tomada.', cutoff: '3 o más por campo' },
      { metodo: 'PI-RADS en la resonancia de próstata', interpretacion: 'Decide si se hace biopsia.', cutoff: '3 o más: biopsia' }
    ],
    imagen: [
      { modalidad: 'Ecografía de riñón, vejiga y próstata', hallazgos: 'Residual, dilatación, volumen de la próstata y masas. Distingue quiste de sólido.' },
      { modalidad: 'Resonancia de próstata', hallazgos: 'Antes de la biopsia. Evita más de 25 % de biopsias.' },
      { modalidad: 'Urotomografía', hallazgos: 'Hematuria visible o de alto riesgo: riñón, uréteres y vejiga.' },
      { modalidad: 'Cistoscopia', hallazgos: 'Ve la vejiga por dentro. Detecta 98 % de los tumores. Ninguna imagen la sustituye.' },
      { modalidad: 'Tomografía renal en varias fases', hallazgos: 'Masa sólida o quiste con tabiques. Resonancia si no puede recibir contraste yodado o si hay duda de la vena cava.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Próstata:</strong> el riesgo sale del PSA, el grado y la etapa. <strong>Bajo:</strong> PSA menor de 10, grupo 1 y T1 a T2a, los tres. <strong>Intermedio:</strong> PSA de 10 a 20, grupo 2 o 3, o T2b a T2c. <strong>Alto:</strong> PSA mayor de 20, grupo 4 o 5, o T3 en adelante. Basta un dato para subir. <strong>Riñón:</strong> T1a hasta 4 cm, T1b hasta 7, T2 mayor de 7, T3 si llega a la vena o a la grasa y T4 si rebasa la fascia de Gerota. <strong>Vejiga:</strong> la pregunta es si invade el músculo.',
    escalas: [
      { nombre: 'IPSS: síntomas de la próstata (calculadora disponible)', componentes: 'Siete preguntas de 0 a 5 · calidad de vida', formula: 'Suma de 0 a 35.', interpretacion: 'Leve, moderado o grave.' },
      { nombre: 'Hiperplasia: qué tratamiento elegir (calculadora disponible)', componentes: 'IPSS · volumen o PSA · residual · complicaciones · otras enfermedades', formula: 'AUA 2023 y guía india 2021.', interpretacion: 'Vigilar, un fármaco, dos o urología.' },
      { nombre: 'PSA después de operar o radiar (calculadora disponible)', componentes: 'Tratamiento · PSA actual · nadir', formula: 'Revisión de 2025.', interpretacion: 'Sin recaída, repetir o recaída.' },
      { nombre: 'Masa renal: vigilar, tratar o biopsia (calculadora disponible)', componentes: 'Sólida o quiste · tamaño · crecimiento · estado del paciente', formula: 'Revisión de 2025, SEOM 2022 y Bosniak 2019.', interpretacion: 'Primer paso y cada cuánto repetir la imagen.' },
      { nombre: 'IMDC en cáncer renal metastásico (calculadora disponible)', componentes: 'Tiempo · Karnofsky · hemoglobina · calcio · neutrófilos · plaquetas', formula: 'Un punto cada uno.', interpretacion: '0 favorable · 1 a 2 intermedio · 3 a 6 malo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Síntomas urinarios del varón: primera visita', color: '#3d5a73',
      definicion: 'Los de vaciamiento son chorro débil, esfuerzo y goteo. Los de llenado son urgencia, frecuencia y levantarse de noche. La próstata es causa común, no la única.',
      clinica: 'Preguntar cuánto le molesta, qué toma, si hay sangre y cómo está su vida sexual. Hacer tacto rectal. Revisar anticolinérgicos, descongestivos, diuréticos y opioides.',
      criterios_dx: 'Historia, exploración, IPSS y examen de orina. Con eso se puede empezar.',
      laboratorio: 'Orina: azúcar, sangre, proteína e infección. Creatinina si hay dilatación, diabetes, hipertensión o cirugía en puerta. PSA solo si cambia la conducta.',
      imagen: 'Residual por ecografía si se puede. El volumen de la próstata se mide si va a decidir el fármaco o la cirugía. No se pide cistoscopia de rutina.',
      complementarios: 'Diario de orina de 3 días o más si predominan la urgencia o las idas de noche.',
      dx_diferencial: 'Diabetes sin control, infección, estrechez de uretra, vejiga neurológica, tumor de vejiga, apnea del sueño e insuficiencia cardiaca.',
      tx_medico: 'Con síntomas leves o que no molestan: vigilar. A todos: menos líquido antes de dormir, menos café y alcohol, tratar el estreñimiento y entrenar la vejiga.',
      criterios_trasplante: 'Urología: hematuria, retención, falla renal, infecciones repetidas, cálculos en la vejiga, tacto o PSA anormal, o menor de 50 años con síntomas que molestan.',
      algoritmo: ['Historia y fármacos', 'Tacto rectal', 'IPSS', 'Examen de orina', '¿Datos de alarma?', 'Hábitos y revisión en 4 a 12 semanas']
    },
    {
      nombre: 'Hiperplasia: qué fármaco para quién', color: '#2f6f73', figura: 'farmacos',
      definicion: 'El bloqueador alfa relaja y alivia pronto. La finasterida y la dutasterida encogen la próstata y tardan meses. Se elige por el tamaño de la próstata y por lo demás que tiene el paciente.',
      criterios_dx: 'Se trata si el IPSS es de 8 o más y le molesta. Finasterida o dutasterida solo con próstata grande: más de 30 g, PSA mayor de 1.5 o crecimiento al tacto.',
      laboratorio: 'Residual antes de un anticolinérgico. Si es mayor de 150 mL, evitarlo.',
      tx_farmacologico: '<strong>Bloqueador alfa:</strong> tamsulosina 0.4 mg al día. <strong>Próstata grande:</strong> agregar finasterida 5 mg o dutasterida 0.5 mg al día. Juntos bajan el riesgo de progresar 66 %; doxazosina sola, 39 %, y finasterida sola, 34 %. <strong>Urgencia que persiste:</strong> agregar mirabegrón o un anticolinérgico. <strong>Con disfunción eréctil:</strong> tadalafilo 5 mg al día.',
      tx_medico: 'Revisar a las 4 a 12 semanas con otro IPSS. Con finasterida se espera de 3 a 6 meses. Las idas nocturnas al baño son lo que menos mejora: decirlo desde el inicio.',
      dx_diferencial: 'Terazosina y doxazosina bajan más la presión al ponerse de pie. La silodosina la baja menos, pero quita la eyaculación, sobre todo en jóvenes: 46 % en menores de 60 años.',
      criterios_uci: 'Tadalafilo con nitratos: contraindicado. Con bloqueador alfa puede bajar la presión: empezar con cuidado.',
      criterios_tips: 'No iniciar un bloqueador alfa sin preguntar por cirugía de catarata: avisar al oftalmólogo. No recetar palma enana (saw palmetto): no superó al placebo. No dar finasterida si la próstata es pequeña.',
      seguimiento_ambulatorio: 'Bajar 3 puntos en el IPSS se nota poco; 5, de forma moderada; cerca de 9, mucho.',
      algoritmo: ['IPSS de 8 o más y molestia', 'Bloqueador alfa', '¿Próstata grande? Agregar finasterida', '¿Urgencia? Medir residual', 'Revisar en 4 a 12 semanas']
    },
    {
      nombre: 'PSA en quien toma finasterida', color: '#8a6a2e',
      definicion: 'Finasterida y dutasterida bajan el PSA a cerca de la mitad. Quien no lo sabe lee como normal un PSA que no lo es.',
      epidemiologia: 'En una cohorte, quienes las tomaban se diagnosticaron más tarde: PSA corregido de 13.5 frente a 6.4, y más tumores de alto grado (25.2 frente a 17 %).',
      criterios_dx: 'PSA real aproximado: el medido por 2. Si sube mientras la toma, se estudia aunque parezca normal.',
      laboratorio: 'Medir el PSA antes de empezar, si el paciente lo acepta, y anotar en el expediente la fecha de inicio.',
      tx_medico: 'Preguntar por ella también cuando la usa para la calvicie. Explicar los efectos: menos deseo, disfunción eréctil y menos semen.',
      tx_farmacologico: 'Sirve además para el sangrado repetido de origen prostático, después de descartar otras causas.',
      criterios_tips: 'No tranquilizar con un PSA «normal» sin revisar la lista de medicamentos.',
      criterios_trasplante: 'Urología si el PSA corregido es alto o si va en aumento.',
      algoritmo: ['¿Finasterida o dutasterida?', 'PSA por 2', '¿Va en aumento?', 'Estudiar o referir']
    },
    {
      nombre: 'Retención y cuándo operar', color: '#8c2e3a',
      definicion: 'La mayoría mejora con fármacos. La cirugía es para las complicaciones y para quien no mejora o no quiere medicinas.',
      criterios_dx: 'Operar: falla renal por la obstrucción, retención que no se resuelve, infecciones repetidas, cálculos en la vejiga, sangrado visible por la próstata, o síntomas que siguen pese al tratamiento.',
      laboratorio: 'Creatinina y examen de orina. Residual mayor de 300 mL: vigilarlo, y pensar en cirugía si ya da síntomas o daño.',
      imagen: 'Volumen de la próstata antes de operar: define la técnica.',
      tx_farmacologico: 'Tras una retención: bloqueador alfa al menos 3 días antes de quitar la sonda. Con alfuzosina lo lograron 60 % frente a 39 % con placebo.',
      tx_intervencionista: 'Hasta 30 g: incisión. De 30 a 80 g: resección transuretral, la técnica de referencia. De cualquier tamaño: enucleación con láser, que también conviene si hay riesgo de sangrado. Próstata muy grande sin láser: cirugía abierta.',
      tx_medico: 'Hablar antes de los efectos sexuales. La eyaculación seca es frecuente y suele ser permanente.',
      criterios_tips: 'No usar tadalafilo para quitar la sonda: no sirve. No dar por resuelto el problema: la retención puede volver.',
      criterios_trasplante: 'Urología. El manejo de la sonda y de la poliuria está en el tema de litiasis y obstrucción.',
      algoritmo: ['¿Hay complicación?', 'Sonda y bloqueador alfa', 'Quitar la sonda a los 3 días o más', '¿Falla? Urología', 'Volumen y técnica']
    },
    {
      nombre: 'Prostatitis crónica y dolor pélvico', color: '#5a4b7a',
      definicion: 'Dolor pélvico durante 3 de los últimos 6 meses, a menudo con síntomas urinarios. En la mayoría no hay bacteria. Puede venir del piso pélvico y no de la próstata.',
      factores_riesgo: ['Fibromialgia', 'Colon irritable', 'Depresión', 'Estrés'],
      clinica: 'Dolor en periné, bajo vientre, espalda o genitales. En el tacto, distinguir si duele la próstata o el músculo.',
      criterios_dx: 'Bacteriana crónica (tipo II): infecciones repetidas con cultivo positivo. Síndrome de dolor pélvico (tipo III): sin infección demostrada.',
      laboratorio: 'Cultivo de orina antes y después del masaje prostático: la prueba de dos vasos es casi tan buena como la de cuatro. PSA solo si hay riesgo de cáncer.',
      dx_diferencial: 'Prostatitis aguda (fiebre y próstata muy dolorosa: no se masajea), cáncer de vejiga y cistitis intersticial.',
      tx_medico: 'Tratar lo que predomina: dolor, orina, músculo o ánimo. Ejercicio y fisioterapia del piso pélvico.',
      tx_farmacologico: 'Bloqueador alfa si hay síntomas urinarios. Antiinflamatorio por tiempo corto para el dolor. Antibiótico solo con infección demostrada, según el cultivo.',
      criterios_tips: 'No repetir ciclos de antibiótico «por si acaso».',
      pronostico: 'Recurre hasta en la mitad.',
      algoritmo: ['Dolor de 3 meses o más', 'Tacto: ¿próstata o músculo?', 'Dos cultivos de orina', '¿Bacteria? Antibiótico dirigido', 'Si no: tratar lo que predomina']
    },
    {
      nombre: 'Absceso prostático', color: '#7a3b52',
      definicion: 'Pus dentro de la próstata. Se sospecha en una prostatitis que sigue con fiebre después de 48 horas de antibiótico.',
      epidemiologia: 'Aparece en 2.7 % de las prostatitis agudas en una serie; otras lo informan más.',
      factores_riesgo: ['Diabetes', 'Sonda prolongada', 'Manipulación de la próstata', 'Obstrucción', 'Inmunosupresión'],
      clinica: 'Fiebre, dolor rectal, ardor y dificultad para orinar. Al tacto, una zona blanda que cede.',
      criterios_dx: 'Colección en la tomografía con contraste o en la ecografía transrectal.',
      laboratorio: 'Urocultivo y hemocultivos. Lo más común son bacilos gramnegativos y enterococo. Glucosa.',
      tx_farmacologico: 'Antibiótico por vena, ajustado al cultivo. Solo basta si mide menos de 1 cm.',
      tx_intervencionista: 'Aspiración guiada por ecografía. Si mide más de 3 cm suele fallar: se prefiere la resección transuretral.',
      criterios_uci: 'Presión baja, confusión o hemocultivo positivo.',
      criterios_trasplante: 'Urología el mismo día.',
      algoritmo: ['Fiebre tras 48 horas', 'Tomografía con contraste', 'Cultivos', '¿Más de 1 cm? Drenar']
    },
    {
      nombre: 'Hematuria: a quién estudiar', color: '#8c2e3a',
      definicion: 'La visible se estudia siempre. La microscópica se estudia según el riesgo. Ninguna se atribuye al anticoagulante.',
      criterios_dx: 'Microhematuria: 3 eritrocitos o más por campo en el sedimento. <strong>Riesgo alto:</strong> 60 años o más, más de 30 paquetes-año, más de 25 eritrocitos o antecedente de sangre visible.',
      factores_riesgo: ['Tabaco', 'Edad', 'Sexo masculino', 'Aminas aromáticas: tintes, hule, petroquímica', 'Radiación pélvica', 'Ciclofosfamida', 'Síndrome de Lynch', 'Sonda permanente'],
      laboratorio: 'Sedimento, creatinina y proteína. Si hay infección, tratarla y repetir la orina. Sin citología en el primer estudio.',
      imagen: '<strong>Riesgo bajo:</strong> repetir la orina en 6 meses, o cistoscopia con ecografía. <strong>Intermedio:</strong> cistoscopia y ecografía renal. <strong>Alto o visible:</strong> cistoscopia y urotomografía.',
      dx_diferencial: 'Proteína, eritrocitos deformes o cilindros: también nefrología. Eso no quita el estudio urológico.',
      tx_medico: 'Con anticoagulante o antiagregante, el estudio es el mismo.',
      tx_farmacologico: 'Si el estudio completo es negativo y sangra la próstata: finasterida.',
      criterios_uci: 'Coágulos que tapan la vejiga, retención o presión baja.',
      criterios_tips: 'No darla por infección sin cultivo. No repetir antibióticos en una persona mayor que sigue con sangre.',
      criterios_trasplante: 'Urología en todos los de riesgo intermedio o alto. La calculadora del grupo está en el tema de glomerulopatías.',
      algoritmo: ['¿Se ve la sangre?', 'Contar eritrocitos', '¿Infección? Tratar y repetir', 'Grupo de riesgo', 'Cistoscopia e imagen']
    },
    {
      nombre: 'Cáncer de próstata: de la sospecha a la biopsia', color: '#3d6a5a',
      definicion: 'El temprano no da síntomas. Se sospecha por el PSA o por el tacto, y lo confirma la biopsia.',
      epidemiologia: 'Más de 70 % se diagnostica después de los 65 años. Con un familiar de primer grado, el riesgo es del doble.',
      factores_riesgo: ['Edad', 'Ascendencia africana o caribeña', 'Familiar de primer grado', 'BRCA2: riesgo cerca de 8 veces mayor'],
      clinica: 'Nódulo duro o asimetría al tacto. Dolor de huesos o de espalda en el avanzado.',
      criterios_dx: 'Resonancia antes de la biopsia. PI-RADS de 3 o más: biopsia dirigida y sistemática. PI-RADS 1 o 2 con baja sospecha: se puede omitir.',
      laboratorio: 'Repetir el PSA antes de decidir. También sube por crecimiento benigno, prostatitis, trauma y eyaculación.',
      complementarios: 'La biopsia da el grupo de grado: 1 (Gleason 6 o menos), 2 (3+4), 3 (4+3), 4 (Gleason 8) y 5 (Gleason 9 o 10).',
      dx_diferencial: 'Un PSA normal no descarta cáncer. La mayoría de los PSA altos no son cáncer.',
      criterios_tips: 'No dar antibiótico para «bajar el PSA» sin síntomas de infección. No usar la gammagrafía como prueba diagnóstica.',
      criterios_trasplante: 'Urología con PSA alto confirmado o tacto sospechoso. Genética si hay BRCA o varios familiares. El tamizaje tiene su propio tema.',
      algoritmo: ['PSA alto: repetir', 'Resonancia', 'PI-RADS de 3 o más', 'Biopsia', 'Grupo de grado']
    },
    {
      nombre: 'Grupo de riesgo y estudios de extensión', color: '#4b6a7d',
      definicion: 'Antes de tratar se decide qué tan agresivo es y si ya salió de la próstata. En el de bajo riesgo no hace falta buscar metástasis.',
      criterios_dx: '<strong>Bajo:</strong> PSA menor de 10, grupo 1 y T1 a T2a. <strong>Intermedio:</strong> PSA de 10 a 20, grupo 2 o 3, o T2b a T2c. <strong>Alto:</strong> PSA mayor de 20, grupo 4 o 5, o T3 en adelante.',
      laboratorio: 'PSA. Testosterona antes de iniciar terapia hormonal. Estudio genético germinal en todo paciente con metástasis.',
      imagen: '<strong>Bajo:</strong> nada más. <strong>Intermedio con grupo 3:</strong> tomografía o resonancia de abdomen y pelvis, y gammagrafía ósea. <strong>Alto:</strong> PET con PSMA si está disponible; si no, tomografía con tórax y gammagrafía.',
      complementarios: 'El PET se hace antes de iniciar la terapia hormonal: después puede perder sensibilidad. Cerca de 10 % de los tumores no capta PSMA.',
      dx_diferencial: 'Con PSA menor de 7, la gammagrafía sale positiva en menos de 5 %: una lesión única puede ser artrosis o fractura.',
      criterios_tips: 'No pedir estudios de extensión a quien no podría o no quiere recibir tratamiento.',
      algoritmo: ['PSA, grado y etapa', 'Grupo de riesgo', '¿Bajo? Sin más estudios', '¿Alto? PET o tomografía y gammagrafía']
    },
    {
      nombre: 'Cáncer localizado: vigilar, operar o radiar', color: '#5a6b2f',
      definicion: 'La vigilancia activa es un tratamiento, no un abandono: se mide y se actúa si cambia. Es la primera opción en el de bajo riesgo.',
      epidemiologia: 'En el ensayo ProtecT, a 15 años murieron por el cáncer 2.2 % con cirugía, 2.9 % con radiación y 3.1 % con vigilancia: sin diferencia. Hubo más metástasis con vigilancia: 9.4 frente a 4.7 y 5 %.',
      criterios_dx: 'Vigilancia: bajo riesgo y más de 10 años de vida esperada. También en algunos intermedios favorables: grupo 2, poco volumen, PSA menor de 10 y hasta T2.',
      laboratorio: 'PSA cada 6 meses. Que suba solo no obliga a tratar: se repite la resonancia o la biopsia.',
      imagen: 'Resonancia cada 12 a 24 meses. Biopsia a los 18 a 24 meses.',
      tx_intervencionista: 'Cirugía: más incontinencia y disfunción eréctil. Al año, controla la orina de 50 a 70 %. Radiación: más molestias del intestino.',
      tx_farmacologico: 'Con radiación se agrega terapia hormonal: de 4 a 6 meses en el intermedio y de 18 a 36 en el alto. En el de muy alto riesgo, además abiraterona por 2 años.',
      tx_medico: 'Si vive menos de 10 años por otras enfermedades: observar y tratar solo los síntomas.',
      pronostico: 'Con grupo 1, menos de 1 % muere por el cáncer a 10 o 15 años.',
      criterios_tips: 'No dar terapia hormonal sola en el localizado que puede recibir tratamiento curativo.',
      algoritmo: ['Riesgo', 'Años de vida esperada', '¿Bajo? Vigilar', '¿Intermedio o alto? Operar o radiar', 'Hablar de orina, sexo e intestino']
    },
    {
      nombre: 'PSA que sube después del tratamiento', color: '#8a6a2e',
      definicion: 'El PSA avisa de la recaída antes que cualquier síntoma o imagen. El corte cambia según lo que recibió.',
      criterios_dx: '<strong>Tras cirugía:</strong> debe ser menor de 0.1 ng/mL a las 6 a 8 semanas. Recaída: más de 0.2, o dos aumentos seguidos. <strong>Tras radiación:</strong> el valor más bajo que alcanzó más 2 ng/mL.',
      laboratorio: 'Confirmar con otra muestra, en el mismo laboratorio.',
      imagen: 'PET con PSMA desde 0.2 ng/mL. No debe retrasar el tratamiento.',
      tx_intervencionista: 'Tras cirugía: radiación de rescate pronto, con PSA menor de 0.5.',
      tx_farmacologico: 'La terapia hormonal acompaña a la radiación en algunos. La decide oncología.',
      dx_diferencial: 'Tras la radiación, un PSA bajo pero medible es normal: queda próstata.',
      criterios_tips: 'No esperar a que duela. No usar el corte de 4 ng/mL en quien ya fue operado.',
      criterios_trasplante: 'Urología o radiooncología en cuanto se confirme.',
      algoritmo: ['¿Operado o radiado?', 'Corte correcto', 'Repetir', 'PET si está disponible', 'Rescate temprano']
    },
    {
      nombre: 'Cáncer de próstata metastásico', color: '#7a4a5e',
      definicion: 'La base es quitar la testosterona, de por vida. Hoy se agrega otro fármaco desde el inicio en casi todos.',
      epidemiologia: 'De 5 a 15 % ya tiene metástasis al diagnóstico. Las más comunes son óseas.',
      clinica: 'Dolor óseo, cansancio, pérdida de peso. Preguntar por fuerza en las piernas y control de esfínteres.',
      criterios_dx: '<strong>Alto volumen:</strong> metástasis en vísceras, o 4 o más en hueso con al menos una fuera de columna y pelvis. <strong>Resistente a la castración:</strong> progresa con testosterona menor de 50 ng/dL.',
      laboratorio: 'PSA, testosterona, fosfatasa alcalina, biometría y calcio. Genes BRCA y de reparación del ADN.',
      tx_farmacologico: 'Terapia hormonal más abiraterona, enzalutamida, apalutamida o darolutamida. Con alto volumen desde el inicio se valora agregar docetaxel. <strong>Resistente:</strong> no suspender la terapia hormonal; docetaxel, cabazitaxel, radio 223, lutecio con PSMA u olaparib si hay mutación.',
      tx_intervencionista: 'Bajo volumen: radiación también a la próstata.',
      criterios_uci: 'Debilidad de piernas o retención: resonancia de columna urgente. Si hay riesgo de compresión, usar degarelix u orquiectomía. Los agonistas suben la testosterona al inicio.',
      criterios_tips: 'No iniciar un agonista (leuprorelina, goserelina) solo: cubrir con bicalutamida el primer mes. No creer que un PSA bajo descarta progresión: hay formas agresivas que casi no lo producen.',
      criterios_trasplante: 'Oncología. Cuidados paliativos desde temprano si hay dolor.',
      algoritmo: ['¿Compresión medular?', 'Volumen de la enfermedad', 'Terapia hormonal más otro fármaco', 'Genética', 'Cuidar hueso y corazón']
    },
    {
      nombre: 'Terapia hormonal: lo que cuida el internista', color: '#4b5a8a',
      definicion: 'Bajar la testosterona controla el cáncer, pero envejece hueso, músculo y corazón. Estos efectos los trata medicina interna.',
      epidemiologia: 'Al año, la grasa sube de 7 a 10 % y el músculo baja de 2 a 4 %. Se asocia con 60 % más diabetes y 17 % más muerte cardiovascular. Uno de cada 5 informa una fractura a los 5 años.',
      clinica: 'Bochornos, cansancio, ánimo bajo, pérdida del deseo, crecimiento de mamas y caídas. Preguntar por depresión e ideas suicidas.',
      criterios_dx: 'Al empezar: presión, peso, glucosa, lípidos, riesgo cardiovascular, vitamina D, calcio y densitometría.',
      laboratorio: 'Vitamina D (meta de 30 ng/mL o más), calcio y paratohormona al inicio y cada 12 a 18 meses. Con abiraterona: potasio, presión y enzimas hepáticas.',
      imagen: 'Densitometría al inicio y cada 18 meses.',
      tx_farmacologico: '<strong>Hueso:</strong> calcio y vitamina D. Si será de por vida, denosumab 60 mg cada 6 meses o un bifosfonato, como alendronato 70 mg por semana. El consenso italiano lo pide desde los 6 meses; la revisión de 2025, solo calcio y vitamina D si dura 2 o 3 años.',
      tx_medico: 'Ejercicio de fuerza supervisado: es lo que más protege músculo y ánimo. Dejar el tabaco. Revisión dental antes del antirresortivo.',
      dx_diferencial: 'Abiraterona: potasio bajo, presión alta y edema; se da con prednisona, que no se suspende de golpe. Enzalutamida: convulsiones, caídas y confusión. Apalutamida: erupción, hipotiroidismo y fracturas.',
      criterios_tips: 'No dar denosumab mensual para prevenir fracturas por la terapia hormonal: esa dosis es para metástasis. No suspender denosumab sin plan: el hueso se pierde rápido.',
      seguimiento_ambulatorio: 'Cada 3 a 6 meses: presión, peso, glucosa, ánimo y caídas.',
      algoritmo: ['Riesgo cardiovascular', 'Glucosa y lípidos', 'Vitamina D y densitometría', 'Dentista', 'Ejercicio de fuerza', 'Revisar interacciones']
    },
    {
      nombre: 'Masa renal hallada por casualidad', color: '#3d5a73',
      definicion: 'Primera pregunta: ¿es quiste o es sólida? Una masa sólida que capta contraste es cáncer hasta demostrar lo contrario, pero no siempre urge operar.',
      epidemiologia: 'De 20 a 30 % de las menores de 4 cm es benigna. En vigilancia, de 1 a 2 % da metástasis.',
      criterios_dx: 'Tomografía en varias fases o resonancia. Se clasifica por tamaño: hasta 4 cm es T1a.',
      laboratorio: 'Creatinina, examen de orina, biometría, calcio y enzimas hepáticas.',
      imagen: 'Tórax por tomografía si mide más de 4 cm. No se pide PET ni estudio de hueso o cerebro sin síntomas.',
      complementarios: 'Biopsia: antes de una ablación, antes de tratamiento sistémico, o si se sospecha linfoma, metástasis o tumor urotelial.',
      tx_medico: 'Vigilar si mide menos de 2 cm, o si el paciente es frágil y mide hasta 4 cm. Imagen cada 3 a 6 meses el primer año; después, cada 6 a 12.',
      tx_intervencionista: 'Nefrectomía parcial de preferencia, para conservar riñón. Ablación si mide menos de 3 cm y el riesgo quirúrgico es alto.',
      criterios_uci: 'Dejar de vigilar: pasa de 3 cm (AUA) o de 4 cm (estudios), crece más de 5 mm al año, sube de etapa o da síntomas.',
      criterios_tips: 'No quitar todo el riñón por una masa pequeña si se puede quitar solo la masa.',
      criterios_trasplante: 'Urología siempre. Genética si tiene 46 años o menos (algunos piden menos de 50), varias masas o ambos riñones.',
      algoritmo: ['¿Quiste o sólida?', 'Tomografía en fases', 'Medir', '¿Frágil o menor de 2 cm? Vigilar', 'Parcial o ablación']
    },
    {
      nombre: 'Quiste renal: Bosniak', color: '#2f6f73', figura: 'bosniak',
      definicion: 'La mayoría son quistes simples y no necesitan nada. Lo que preocupa es lo que <strong>capta contraste</strong>: paredes, tabiques o nódulos.',
      criterios_dx: '<strong>I y II:</strong> benignos. Un quiste homogéneo, de pared fina y lisa, de -9 a 20 unidades, se da por benigno aun sin contraste. <strong>IIF:</strong> seguir. <strong>III:</strong> dudoso. <strong>IV:</strong> tiene un nódulo que capta.',
      laboratorio: 'Creatinina. No hay un marcador en sangre.',
      epidemiologia: 'Es maligno cerca de 50 % de los III y 90 % de los IV.',
      imagen: 'Tomografía con y sin contraste o resonancia. La resonancia ayuda si el quiste es denso, pequeño o heterogéneo.',
      tx_medico: 'I y II: nada, ni seguimiento. IIF: repetir la imagen.',
      tx_intervencionista: 'III y IV: cirugía. En menores de 2 cm con edad avanzada o poca vida esperada, se puede vigilar.',
      dx_diferencial: 'Muchos quistes en ambos riñones: enfermedad poliquística, que tiene su tema. Absceso si hay fiebre.',
      criterios_tips: 'No repetir ecografías cada año por un quiste simple.',
      criterios_trasplante: 'Urología: IIF, III y IV.',
      algoritmo: ['¿Simple? Terminar', '¿Tabiques o pared gruesa?', 'Estudio con contraste', 'Clase', 'Seguir u operar']
    },
    {
      nombre: 'Carcinoma renal: cómo se presenta', color: '#7a3b52',
      definicion: 'El 60 % se encuentra por casualidad. La tríada de sangre, dolor y masa es tardía. A veces lo primero es un efecto a distancia.',
      epidemiologia: 'La tríada aparece en 6 a 10 %. Los efectos a distancia, en 10 a 40 %.',
      factores_riesgo: ['Tabaco', 'Obesidad', 'Hipertensión', 'Diálisis', 'Enfermedad de von Hippel-Lindau'],
      clinica: 'Fiebre sin causa, anemia, pérdida de peso o presión que se descontrola. Varicocele que no baja al acostarse o edema de ambas piernas: pensar en trombo de la vena cava.',
      criterios_dx: 'Tomografía o resonancia. La pieza quirúrgica da el tipo; el de células claras es el más común.',
      laboratorio: 'Anemia (22 a 52 %), calcio alto, plaquetas altas, hematocrito alto (2 a 4 %) y enzimas hepáticas altas sin metástasis: síndrome de Stauffer (cerca de 3 %).',
      imagen: 'Tomografía de tórax desde T1b. Resonancia si hay duda de trombo en la cava.',
      tx_intervencionista: 'T1: nefrectomía parcial. T2 a T4 sin metástasis: radical.',
      tx_farmacologico: 'Células claras con riesgo de recaída: pembrolizumab por 1 año después de operar.',
      pronostico: 'Supervivencia a 5 años por el cáncer: más de 94 % en T1a, 90 % en etapa II y 63 a 78 % en etapa III. Puede recaer después de 10 años.',
      criterios_tips: 'No olvidar que un dato a distancia que no se quita tras la cirugía sugiere que queda tumor.',
      algoritmo: ['Dato a distancia sin causa', 'Imagen renal', 'Etapa', 'Cirugía', 'Seguimiento largo']
    },
    {
      nombre: 'Carcinoma renal metastásico', color: '#5a4b7a',
      definicion: 'Se trata con inmunoterapia, sola o con un inhibidor de la angiogénesis. La quimioterapia clásica casi no sirve.',
      epidemiologia: 'Va a pulmón (70 %), ganglios (45 %), hueso (32 %), hígado (18 %), suprarrenal (10 %) y cerebro (8 %).',
      criterios_dx: 'El IMDC da un punto por cada dato: menos de 1 año del diagnóstico al tratamiento, Karnofsky menor de 80, hemoglobina baja, calcio corregido alto, neutrófilos altos y plaquetas altas.',
      laboratorio: 'Biometría, calcio corregido, función renal, hepática y tiroidea antes de empezar.',
      tx_farmacologico: '<strong>Intermedio o malo:</strong> ipilimumab con nivolumab, o inmunoterapia con inhibidor de tirosina cinasa. <strong>Favorable:</strong> pembrolizumab con axitinib o con lenvatinib, o nivolumab con cabozantinib.',
      tx_intervencionista: 'Quitar el riñón antes del fármaco ya no es obligado si el riesgo es intermedio o malo. Con una o pocas metástasis se valora extirparlas o radiarlas.',
      tx_medico: 'Con inhibidor de tirosina cinasa: vigilar presión, tiroides y proteína en orina. Con inmunoterapia: diarrea, falta de aire o cansancio extremo pueden ser inflamación por el fármaco.',
      pronostico: 'En la serie original, a 2 años vivía 75 % con riesgo favorable, 53 % con intermedio y 7 % con malo. Con el tratamiento actual es mejor.',
      criterios_tips: 'No atribuir a infección una diarrea con inmunoterapia sin avisar a oncología.',
      criterios_trasplante: 'Oncología. Algunos con riesgo favorable y poco tumor pueden vigilarse primero.',
      algoritmo: ['Confirmar con biopsia', 'IMDC', 'Inmunoterapia combinada', 'Vigilar toxicidad']
    },
    {
      nombre: 'Cáncer de vejiga: sospecha y diagnóstico', color: '#8c2e3a', figura: 'vejiga',
      definicion: 'Sangre en la orina, sin dolor, en una persona que fuma o fumó. Puede quitarse sola y volver meses después.',
      epidemiologia: 'La hematuria está en 85 %. El tabaco explica cerca de la mitad de los casos. Al diagnóstico, 75 % no invade el músculo.',
      factores_riesgo: ['Tabaco', 'Aminas aromáticas', 'Radiación pélvica', 'Ciclofosfamida', 'Esquistosomiasis'],
      clinica: 'También urgencia y ardor con cultivo negativo: puede ser un carcinoma in situ.',
      criterios_dx: 'Cistoscopia y resección transuretral. La muestra debe incluir músculo: sin él no se sabe la etapa.',
      laboratorio: 'Citología de orina: ayuda en los de alto grado. Si sale negativa, no lo descarta. Creatinina: decide si puede recibir cisplatino.',
      imagen: 'Urotomografía: busca otro tumor en uréter o riñón. Una ecografía normal no lo descarta.',
      tx_medico: 'Dejar de fumar.',
      tx_intervencionista: 'La resección diagnostica y a la vez trata al que no invade músculo.',
      criterios_tips: 'No atribuir la sangre al anticoagulante, a la próstata ni a una infección sin haber mirado la vejiga.',
      criterios_trasplante: 'Urología pronto en toda hematuria visible.',
      algoritmo: ['Sangre visible', 'Cistoscopia', 'Urotomografía', 'Resección con músculo', '¿Invade músculo?']
    },
    {
      nombre: 'Vejiga: tumor que no invade el músculo', color: '#8a6a2e',
      definicion: 'Se quita por la uretra. El problema es que vuelve, y a veces avanza. Por eso se dan instilaciones y se revisa por años.',
      criterios_dx: '<strong>Bajo riesgo:</strong> tumor único Ta de bajo grado, menor de 3 cm, sin carcinoma in situ, hasta los 70 años. <strong>Alto y muy alto:</strong> alto grado, T1 o carcinoma in situ, según cuántos factores se sumen.',
      laboratorio: 'Examen de orina antes de cada instilación: con infección se aplaza. Citología en el seguimiento de los de alto grado.',
      tx_farmacologico: '<strong>Bajo:</strong> una dosis de mitomicina, epirubicina o gemcitabina al terminar la resección; la recaída a 5 años baja de 59 a 45 %. <strong>Intermedio y alto:</strong> BCG cada semana por 6 semanas, y después mantenimiento: 1 año en el intermedio y hasta 3 en el alto.',
      tx_intervencionista: 'Segunda resección en las 6 semanas siguientes si es de alto riesgo o quedó incompleta. Muy alto riesgo, o falla a BCG: quitar la vejiga.',
      clinica: 'Tras la BCG es normal tener ardor, frecuencia, febrícula y malestar por 24 a 48 horas.',
      criterios_tips: 'No saltarse las cistoscopias porque ya no sangra.',
      criterios_trasplante: 'Urología de por vida en los de alto riesgo.',
      algoritmo: ['Grado y etapa', 'Grupo de riesgo', 'Instilación única o BCG', 'Cistoscopias', '¿Falla? Cistectomía']
    },
    {
      nombre: 'Fiebre después de la BCG', color: '#7a4a5e',
      definicion: 'La BCG de la vejiga es una micobacteria viva. Puede pasar a la sangre y dar una enfermedad parecida a la tuberculosis miliar.',
      epidemiologia: 'Infección sistémica en 4.3 % de una serie de 256 pacientes, en promedio a los 8 días de la última dosis.',
      factores_riesgo: ['Sondeo traumático', 'Instilación muy pronto tras la resección', 'Infección urinaria al aplicarla'],
      clinica: 'Fiebre de 38 °C o más por más de 72 horas, sudor nocturno, falta de aire o ictericia. También artritis, dolor de espalda, orquitis o aneurisma infectado.',
      criterios_dx: 'Se decide por la sospecha: el cultivo puede salir negativo. La mejor muestra es el tejido: granulomas o el propio bacilo. Encontrarlo solo en la orina no basta.',
      laboratorio: 'Enzimas hepáticas, creatinina, hemocultivos comunes y para micobacterias. Avisar al laboratorio que recibió BCG.',
      imagen: 'Radiografía o tomografía de tórax: patrón miliar.',
      tx_farmacologico: 'Isoniazida y rifampicina por 6 meses, con etambutol los 2 primeros. La pirazinamida no sirve: la BCG es resistente por naturaleza. No hay ensayos que fijen el esquema. En los graves se agrega esteroide.',
      dx_diferencial: 'Febrícula de menos de 48 horas: reacción esperada. Sepsis urinaria por bacterias: cubrirla mientras se aclara.',
      criterios_uci: 'Presión baja, falta de aire o confusión.',
      criterios_tips: 'No poner más BCG. No usar el esquema de cuatro fármacos de rutina sin revisar la pirazinamida.',
      criterios_trasplante: 'Infectología y urología el mismo día.',
      algoritmo: ['¿Más de 72 horas?', 'Tórax y enzimas hepáticas', 'Cultivos con aviso', 'Isoniazida, rifampicina y etambutol', 'Suspender la BCG']
    },
    {
      nombre: 'Vejiga: tumor que invade el músculo o a distancia', color: '#5a5a5a',
      definicion: 'Uno de cada 4. Ya no basta con la resección. Se busca curar con fármacos y cirugía, o con radiación en casos escogidos.',
      criterios_dx: 'Etapa T2 a T4a, sin ganglios ni metástasis: se trata con intención de curar.',
      laboratorio: 'La función renal, la audición, los nervios y el corazón deciden si puede recibir cisplatino.',
      imagen: 'Tomografía de tórax, abdomen y pelvis. En el seguimiento, cada 6 meses hasta el año 3; después, cada año.',
      tx_farmacologico: 'Antes de operar: cisplatino con gemcitabina, y durvalumab antes y después si se dispone de él. <strong>Metastásico:</strong> enfortumab vedotina con pembrolizumab, que casi duplicó la supervivencia (31.5 frente a 16.1 meses). Si no hay: quimioterapia con platino y después avelumab.',
      tx_intervencionista: 'Quitar la vejiga con los ganglios. Si no puede recibir cisplatino, cirugía directa.',
      complementarios: 'Conservar la vejiga (resección, quimioterapia y radiación) si es un tumor único menor de 5 cm, sin carcinoma in situ, sin dilatación renal y con buena vejiga.',
      tx_medico: 'Con la derivación urinaria: vigilar acidosis, función renal, vitamina B12 e infecciones.',
      criterios_tips: 'No dar carboplatino antes de operar en lugar del cisplatino.',
      criterios_trasplante: 'Urología y oncología juntas desde el inicio.',
      algoritmo: ['Músculo invadido', 'Tomografía completa', '¿Puede recibir cisplatino?', 'Fármacos y cistectomía', 'O conservar la vejiga']
    },
    {
      nombre: 'Tumor de uréter y pelvis renal', color: '#4b6a7d',
      definicion: 'Es el mismo tejido de la vejiga, más arriba. Son solo 8 % de los tumores uroteliales, pero 60 % ya invade al diagnóstico.',
      clinica: 'Hematuria en 70 a 80 %. Dolor de costado en 10 a 20 %, por coágulos u obstrucción.',
      factores_riesgo: ['Tabaco', 'Síndrome de Lynch', 'Cáncer de vejiga previo'],
      criterios_dx: 'Urotomografía y ureteroscopia con toma de muestra. <strong>Bajo riesgo:</strong> único, menor de 1 cm, de bajo grado y sin invasión.',
      laboratorio: 'Creatinina antes de decidir: perder un riñón cambia los fármacos que puede recibir. Estudio de inestabilidad de microsatélites.',
      dx_diferencial: 'Cálculo que no se ve en la radiografía, coágulo y papila desprendida.',
      tx_intervencionista: 'Bajo riesgo: láser por endoscopia, para conservar el riñón. Alto: quitar riñón, uréter y un rodete de vejiga.',
      tx_farmacologico: 'Tras operar un tumor avanzado: quimioterapia con platino. Mejoró el tiempo sin recaída: 62 frente a 45 % a 5 años.',
      criterios_trasplante: 'Urología. Genética si hay cáncer de colon o endometrio en la familia.',
      algoritmo: ['Hematuria con vejiga normal', 'Urotomografía', 'Ureteroscopia', 'Riesgo', 'Láser o cirugía']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El paciente se interna por otra cosa y trae una próstata grande, una hematuria o un cáncer en tratamiento. Esto es lo que se revisa.',
    parametros: [
      'Orina por turno. Ecografía de vejiga si orina poco o está agitado',
      'Fármacos que cierran la vejiga: anticolinérgicos, opioides y antihistamínicos',
      'Presión acostado y de pie si toma un bloqueador alfa',
      'Hematuria: color, coágulos y hemoglobina',
      'Creatinina y potasio, sobre todo con abiraterona',
      'Prednisona de quien toma abiraterona: no suspenderla',
      'Dolor de espalda nuevo: fuerza, sensibilidad y esfínteres',
      'Al alta: quién hará la cistoscopia, la imagen o el PSA, y qué día'
    ],
    criterios_uci_general: 'Sepsis urinaria con obstrucción. Hematuria con presión baja. Potasio alto por retención. Fiebre con falta de aire después de la BCG.',
    criterios_tips_general: 'No medir el PSA durante una retención, una infección o recién sondeado: sale alto. No dar anticolinérgicos sin saber el residual. No culpar al anticoagulante de una hematuria.',
    criterios_trasplante_general: 'Hoy: no puede orinar y no pasa la sonda, coágulos, absceso o datos de compresión medular. En días: hematuria visible, masa renal sólida o PSA que sube después del tratamiento.',
    prevencion: '<strong>Tabaco:</strong> dejarlo baja el riesgo de cáncer de vejiga y de riñón. <strong>Peso y presión:</strong> cuidan el riñón. <strong>Exposición laboral:</strong> preguntar por tintes, hule y solventes. <strong>PSA:</strong> decidir con el paciente, antes de la muestra.'
  }
};

export const compCites = {
  'Síntomas urinarios del varón: primera visita': { clinica: [1, 2], criterios_dx: [1], laboratorio: [1, 2], imagen: [1, 2], complementarios: [2], tx_medico: [1, 2], criterios_trasplante: [1, 2] },
  'Hiperplasia: qué fármaco para quién': { definicion: [1, 2], criterios_dx: [1, 3], laboratorio: [1, 2], tx_farmacologico: [1], tx_medico: [1, 2], dx_diferencial: [1], criterios_uci: [1, 2], criterios_tips: [1, 2], seguimiento_ambulatorio: [1] },
  'PSA en quien toma finasterida': { definicion: [1, 7], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1] },
  'Retención y cuándo operar': { criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1, 2], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], tx_medico: [1], criterios_tips: [1] },
  'Prostatitis crónica y dolor pélvico': { definicion: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6], pronostico: [6] },
  'Absceso prostático': { definicion: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5], tx_intervencionista: [5] },
  'Hematuria: a quién estudiar': { definicion: [4], criterios_dx: [4], factores_riesgo: [4], laboratorio: [4], imagen: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [1] },
  'Cáncer de próstata: de la sospecha a la biopsia': { definicion: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7, 9], laboratorio: [7, 9], complementarios: [7], dx_diferencial: [7] },
  'Grupo de riesgo y estudios de extensión': { criterios_dx: [7], laboratorio: [7, 8], imagen: [7], complementarios: [7], dx_diferencial: [7], criterios_tips: [7] },
  'Cáncer localizado: vigilar, operar o radiar': { definicion: [7, 9], epidemiologia: [7], criterios_dx: [7], laboratorio: [7], imagen: [7], tx_intervencionista: [7], tx_farmacologico: [7], pronostico: [7] },
  'PSA que sube después del tratamiento': { criterios_dx: [7], laboratorio: [7], imagen: [7], tx_intervencionista: [7], tx_farmacologico: [7] },
  'Cáncer de próstata metastásico': { definicion: [7], epidemiologia: [7], criterios_dx: [7, 8], laboratorio: [7, 8], tx_farmacologico: [7], tx_intervencionista: [7], criterios_uci: [8], criterios_tips: [8] },
  'Terapia hormonal: lo que cuida el internista': { epidemiologia: [7, 11], clinica: [7], criterios_dx: [10, 11], laboratorio: [7, 10], imagen: [10], tx_farmacologico: [7, 10], tx_medico: [7, 10, 11], dx_diferencial: [7], criterios_tips: [10] },
  'Masa renal hallada por casualidad': { epidemiologia: [14], criterios_dx: [12, 14], laboratorio: [12, 13], imagen: [12], complementarios: [12, 14], tx_medico: [14], tx_intervencionista: [12, 14], criterios_uci: [14], criterios_trasplante: [12, 13] },
  'Quiste renal: Bosniak': { definicion: [16], criterios_dx: [15, 16], laboratorio: [15], epidemiologia: [15], imagen: [16], tx_medico: [15], tx_intervencionista: [15] },
  'Carcinoma renal: cómo se presenta': { definicion: [12, 13], epidemiologia: [12, 13], factores_riesgo: [12, 13], criterios_dx: [12, 13], laboratorio: [12, 13], imagen: [12], tx_intervencionista: [12], tx_farmacologico: [12, 13], pronostico: [12, 13], criterios_tips: [12] },
  'Carcinoma renal metastásico': { epidemiologia: [12, 13], criterios_dx: [12, 13], laboratorio: [12, 13], tx_farmacologico: [12, 13], tx_intervencionista: [12, 13], pronostico: [13] },
  'Cáncer de vejiga: sospecha y diagnóstico': { epidemiologia: [17], factores_riesgo: [17], criterios_dx: [17], laboratorio: [17], imagen: [17], tx_intervencionista: [17] },
  'Vejiga: tumor que no invade el músculo': { criterios_dx: [17], laboratorio: [17, 18], tx_farmacologico: [17], tx_intervencionista: [17], clinica: [18] },
  'Fiebre después de la BCG': { definicion: [18], epidemiologia: [18], factores_riesgo: [18], clinica: [18], criterios_dx: [18], laboratorio: [18], imagen: [18], tx_farmacologico: [18] },
  'Vejiga: tumor que invade el músculo o a distancia': { definicion: [17], criterios_dx: [17], laboratorio: [17], imagen: [17], tx_farmacologico: [17], tx_intervencionista: [17], complementarios: [17], criterios_tips: [17] },
  'Tumor de uréter y pelvis renal': { definicion: [17], clinica: [17], factores_riesgo: [17], criterios_dx: [17], laboratorio: [17], tx_intervencionista: [17], tx_farmacologico: [17] }
};

export const estigmasTitulo = 'Lo que te dicen en consulta';
export const estigmas = [
  { s: '«Oriné sangre una vez, pero ya se quitó»', p: 'Tumor de vejiga', desc: 'Cistoscopia y urotomografía, aunque no haya vuelto.' },
  { s: '«Mi PSA salió normal y tomo algo para el cabello»', p: 'PSA bajo por finasterida', desc: 'Multiplicar por 2 y volver a leerlo.' },
  { s: '«Tomé un antigripal y ya no pude orinar»', p: 'Retención sobre una próstata grande', desc: 'Ecografía de vejiga y sonda hoy.' },
  { s: '«Me duele la espalda y me fallan las piernas»', p: 'Compresión medular por cáncer de próstata', desc: 'Resonancia de toda la columna, urgente.' },
  { s: '«Llevo cinco días con fiebre desde la instilación»', p: 'Infección por BCG', desc: 'Tórax, enzimas hepáticas y tratamiento sin pirazinamida.' },
  { s: '«Me operaron de la próstata y mi PSA es de 0.3; me dijeron que es bajísimo»', p: 'Recaída', desc: 'Tras cirugía debe ser casi cero: confirmar y referir.' }
];

export const escalaRefs = {
  'IPSS: síntomas de la próstata (calculadora disponible)': [1, 3],
  'Hiperplasia: qué tratamiento elegir (calculadora disponible)': [1, 2],
  'PSA después de operar o radiar (calculadora disponible)': [7],
  'Masa renal: vigilar, tratar o biopsia (calculadora disponible)': [12, 14, 15],
  'IMDC en cáncer renal metastásico (calculadora disponible)': [12, 13]
};
export const escalaCalc = {
  'IPSS: síntomas de la próstata (calculadora disponible)': 'proIpss',
  'Hiperplasia: qué tratamiento elegir (calculadora disponible)': 'proHpb',
  'PSA después de operar o radiar (calculadora disponible)': 'proPsaTx',
  'Masa renal: vigilar, tratar o biopsia (calculadora disponible)': 'proMasa',
  'IMDC en cáncer renal metastásico (calculadora disponible)': 'proImdc'
};
export const compGroups = [
  { title: 'Próstata sin cáncer', items: ['Síntomas urinarios del varón: primera visita', 'Hiperplasia: qué fármaco para quién', 'PSA en quien toma finasterida', 'Retención y cuándo operar', 'Prostatitis crónica y dolor pélvico', 'Absceso prostático'] },
  { title: 'Cáncer de próstata', items: ['Cáncer de próstata: de la sospecha a la biopsia', 'Grupo de riesgo y estudios de extensión', 'Cáncer localizado: vigilar, operar o radiar', 'PSA que sube después del tratamiento', 'Cáncer de próstata metastásico', 'Terapia hormonal: lo que cuida el internista'] },
  { title: 'Riñón', items: ['Masa renal hallada por casualidad', 'Quiste renal: Bosniak', 'Carcinoma renal: cómo se presenta', 'Carcinoma renal metastásico'] },
  { title: 'Hematuria, vejiga y vía urinaria', items: ['Hematuria: a quién estudiar', 'Cáncer de vejiga: sospecha y diagnóstico', 'Vejiga: tumor que no invade el músculo', 'Fiebre después de la BCG', 'Vejiga: tumor que invade el músculo o a distancia', 'Tumor de uréter y pelvis renal'] }
];

export const complicacionesIntro = 'Veintidós fichas en cuatro grupos. Si solo hay tiempo para tres: qué fármaco para quién, hematuria y lo que cuida el internista en la terapia hormonal.';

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
  criterios_uci: 'Señales de alarma',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'En todo varón con síntomas urinarios: IPSS, tacto rectal, examen de orina y lista de medicamentos. En toda hematuria visible: mirar la vejiga.';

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
  root: { title: 'Próstata, riñón y vejiga', color: '#4f6272', target: 'definicion' },
  branches: [
    { title: 'Síntomas urinarios', sub: 'IPSS y orina', color: '#2f6f73', target: 'complicaciones', leaves: [
      { title: 'Bloqueador alfa', sub: 'Alivia pronto', color: '#2f6f73', target: 'complicaciones' },
      { title: 'Finasterida', sub: 'Próstata grande', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Sangre en la orina', sub: 'Siempre se estudia', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Cistoscopia', sub: 'Mirar la vejiga', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'Urotomografía', sub: 'Riñón y uréter', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: 'PSA o masa', sub: 'Riesgo antes que cirugía', color: '#5a6b2f', target: 'clasificacion', leaves: [
      { title: 'Vigilar', sub: 'Bajo riesgo o masa pequeña', color: '#5a6b2f', target: 'clasificacion' },
      { title: 'Tratar', sub: 'Y cuidar hueso y corazón', color: '#4b5a8a', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 4, 18], laboratorio: [1, 2, 4, 12, 17], no_invasivos: [1, 3, 4, 7], imagen: [1, 4, 7, 12] };
export const clasificacionCite = [7, 12, 17];
export const seguimientoCite = [1, 4, 7];
export const figurasDefinicion = ['hematuria'];
export const figurasClasificacion = ['riesgo'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TURQ = '#2f6f73';
const col = (x, y, w, h, c, titulo, sub, xs, paso = 25) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + w / 2}" y="${y + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${titulo}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${sub}</text>` : ''}
      ${xs.map((q, i) => `<text x="${x + w / 2}" y="${y + (sub ? 80 : 58) + i * paso}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
export const figuras = {
  'hematuria': {
    titulo: 'Sangre en la orina: qué estudio pedir',
    fuente: 'Guía AUA/SUFU 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="pro-h-t pro-h-d">
      <title id="pro-h-t">Sangre en la orina: qué estudio pedir</title>
      <desc id="pro-h-d">Riesgo bajo: repetir la orina en 6 meses, o cistoscopia con ecografía. Riesgo intermedio: cistoscopia y ecografía renal. Riesgo alto o sangre visible: cistoscopia y urotomografía.</desc>
      ${col(6, 8, 148, 226, VERDE, 'Bajo', 'Todo se cumple', ['Mujer &lt; 50', 'Hombre &lt; 40', 'Casi sin tabaco', '3 a 10 eritrocitos', 'Orina en 6 meses'], 32)}
      ${col(166, 8, 148, 226, AMBAR, 'Intermedio', 'Basta un dato', ['Mujer 50 a 59', 'Hombre 40 a 59', '10 a 30 paq.-año', '11 a 25 eritrocitos', 'Cisto + ecografía'], 32)}
      ${col(326, 8, 148, 226, ROJO, 'Alto', 'Basta un dato', ['60 años o más', '&gt; 30 paq.-año', '&gt; 25 eritrocitos', 'Sangre visible', 'Cisto + uroTC'], 32)}
      ${pie(260, 'El anticoagulante no explica la hematuria')}
      ${pie(280, 'paq.-año: paquetes al día por años de fumar', false)}
    </svg>`
  },
  'riesgo': {
    titulo: 'Cáncer de próstata: grupo de riesgo',
    fuente: 'Tres grupos de AUA/ASTRO según la revisión de 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="pro-r-t pro-r-d">
      <title id="pro-r-t">Cáncer de próstata: grupo de riesgo</title>
      <desc id="pro-r-d">Bajo: PSA menor de 10, grupo de grado 1 y T1 a T2a; se vigila. Intermedio: PSA de 10 a 20, grupo 2 o 3, o T2b a T2c; cirugía o radiación. Alto: PSA mayor de 20, grupo 4 o 5, o T3 en adelante; tratamiento combinado.</desc>
      ${col(6, 8, 148, 190, VERDE, 'Bajo', 'Los tres datos', ['PSA &lt; 10', 'Grupo 1', 'T1 a T2a', 'Vigilar'], 30)}
      ${col(166, 8, 148, 190, AMBAR, 'Intermedio', 'Basta uno', ['PSA 10 a 20', 'Grupo 2 o 3', 'T2b a T2c', 'Operar o radiar'], 30)}
      ${col(326, 8, 148, 190, ROJO, 'Alto', 'Basta uno', ['PSA &gt; 20', 'Grupo 4 o 5', 'T3 o más', 'Combinar'], 30)}
      ${pie(230, 'Vigilancia también en algunos intermedios favorables', false)}
    </svg>`
  },
  'farmacos': {
    titulo: 'Hiperplasia: qué agregar según el paciente',
    fuente: 'Guía AUA 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="pro-f-t pro-f-d">
      <title id="pro-f-t">Hiperplasia: qué agregar según el paciente</title>
      <desc id="pro-f-d">Se empieza con un bloqueador alfa. Próstata grande: agregar finasterida. Urgencia con residual bajo: agregar mirabegrón o anticolinérgico. Disfunción eréctil sin nitratos: tadalafilo.</desc>
      <rect x="6" y="8" width="468" height="70" rx="12" fill="${TURQ}" fill-opacity=".12" stroke="${TURQ}" stroke-width="2"/>
      <text x="240" y="36" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">Bloqueador alfa</text>
      <text x="240" y="60" font-size="15" fill="var(--ink)" text-anchor="middle">Molestia con IPSS de 8 o más. Alivia pronto.</text>
      <path d="M80 80 L80 98 M240 80 L240 98 M400 80 L400 98" stroke="var(--ink-dim)" stroke-width="2.5" fill="none"/>
      ${col(6, 100, 148, 152, AMBAR, 'Próstata grande', '&gt; 30 g o PSA &gt; 1.5', ['Finasterida', 'Tarda de 3 a', '6 meses'])}
      ${col(166, 100, 148, 152, AZUL, 'Urgencia', 'Medir residual', ['Mirabegrón', 'o anticoli-', 'nérgico'])}
      ${col(326, 100, 148, 152, VERDE, 'Erección', 'Sin nitratos', ['Tadalafilo', '5 mg al día'])}
      ${pie(278, 'Con finasterida, el PSA se multiplica por 2')}
    </svg>`
  },
  'bosniak': {
    titulo: 'Quiste renal: de no hacer nada a operar',
    fuente: 'Bosniak 2019 y metaanálisis de 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="pro-q-t pro-q-d">
      <title id="pro-q-t">Quiste renal: de no hacer nada a operar</title>
      <desc id="pro-q-d">Clases I y II: pared fina, benigno, sin seguimiento. IIF: varios tabiques finos que captan, repetir la imagen. III: pared o tabique grueso o irregular, cerca de la mitad es maligno. IV: nódulo que capta, 9 de cada 10 son malignos.</desc>
      ${[[60, VERDE, 'I y II', 'Nada', 1.5, ''], [180, AZUL, 'IIF', 'Repetir', 2, 'M180 34 L180 106 M146 58 L214 82 M146 82 L214 58'], [300, AMBAR, 'III', 'Operar', 7, 'M300 36 L300 104'], [420, ROJO, 'IV', 'Operar', 4, '']].map(([x, c, t, q, g, d]) => `
      <circle cx="${x}" cy="70" r="40" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="${g}"/>
      ${d ? `<path d="${d}" stroke="${c}" stroke-width="${t === 'III' ? 6 : 1.6}" fill="none"/>` : ''}
      ${t === 'IV' ? `<circle cx="438" cy="90" r="15" fill="${c}"/>` : ''}
      <text x="${x}" y="140" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x}" y="164" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}
      <text x="60" y="188" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">Benigno</text>
      <text x="180" y="188" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">Casi siempre</text>
      <text x="300" y="188" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">50 % maligno</text>
      <text x="420" y="188" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">90 % maligno</text>
      <text x="180" y="206" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">benigno</text>
      ${pie(228, 'Lo que cuenta es lo que capta contraste')}
    </svg>`
  },
  'vejiga': {
    titulo: 'Cáncer de vejiga: hasta dónde llega',
    fuente: 'Guía SEOM-SOGUG 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="pro-v-t pro-v-d">
      <title id="pro-v-t">Cáncer de vejiga: hasta dónde llega</title>
      <desc id="pro-v-d">Capas de la pared: urotelio, tejido conectivo, músculo y grasa. Ta queda en el urotelio, T1 llega al tejido conectivo, T2 al músculo y T3 a la grasa. Ta y T1 se tratan con resección e instilaciones. Desde T2, con fármacos y cistectomía.</desc>
      ${[[8, 32, TURQ, 'Urotelio'], [40, 36, AZUL, 'Conectivo'], [76, 58, ROJO, 'Músculo'], [134, 42, AMBAR, 'Grasa']].map(([y, h, c, t]) => `
      <rect x="6" y="${y}" width="468" height="${h}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1"/>
      <text x="14" y="${y + h / 2 + 5}" font-size="14.5" fill="var(--ink)">${t}</text>`).join('')}
      ${[[150, 34, 'Ta'], [240, 66, 'T1'], [330, 116, 'T2'], [420, 164, 'T3']].map(([x, y, t]) => `
      <path d="M${x - 24} 8 L${x + 24} 8 L${x + 13} ${y - 7} Q${x} ${y + 5} ${x - 13} ${y - 7} Z" fill="${ROJO}" fill-opacity=".85"/>
      <text x="${x}" y="198" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`).join('')}
      <line x1="285" y1="4" x2="285" y2="250" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="195" y="222" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">No invade músculo</text>
      <text x="195" y="244" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">Resección e instilaciones</text>
      <text x="380" y="222" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Invade músculo</text>
      <text x="380" y="244" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">Fármacos y cistectomía</text>
    </svg>`
  }
};
