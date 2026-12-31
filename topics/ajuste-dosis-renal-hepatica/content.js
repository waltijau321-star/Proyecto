// topics/ajuste-dosis-renal-hepatica/content.js - Ajuste de dosis en falla renal y hepática, en adultos. Guía práctica, no un vademécum.
// Fuentes (los números son los de bibliografia[]). Todas son abiertas y se leyó el pasaje de cada cifra.
//   [1] KDIGO 2024, capítulo 4 (págs. S246 a S253). [2] KDIGO 2022, figura 27 (metformina). [3] TFG absoluta y Cockcroft-Gault.
//   [4] reglas de peso. [5] antibióticos en lesión aguda. [7] 218 recomendaciones en cirrosis (tabla 2). [8] IBP. [9] acuerdos entre guías (tablas 6 a 8).
// Desacuerdos entre las fuentes:
//   - Fórmula: [1] prefiere la TFG estimada (CKD-EPI); muchas fichas técnicas siguen en Cockcroft-Gault [3]. Se explica cuándo toca cada una.
//   - Morfina en cirrosis: de bajar a la mitad a evitarla [9]; [7] la acepta con ajuste.
//   - Paracetamol en cirrosis: sin ajuste, 2 a 3 g o 2 g según la guía [9]. Se usa 2 g [10], la más prudente.
//   - Enoxaparina para prevenir con depuración < 30: 30 mg en Estados Unidos, 20 mg en Reino Unido [15].
//   - Baclofeno en diálisis: hay quien acepta 2,5 mg; [14] concluye que es mejor evitarlo.
// Sin cifra a propósito: aciclovir (la fuente dice ajustar, no cuánto) y enoxaparina de tratamiento.
// No se incluyó la duloxetina en cirrosis: [10] la menciona, pero su ficha advierte de daño hepático y no se pudo contrastar.
// Los anticoagulantes directos no repiten dosis: están en «Fibrilación Auricular».

export const meta = {
  id: 'ajuste-dosis-renal-hepatica',
  titulo: 'Ajuste de dosis en falla renal y hepática',
  accent: '#3d5a73'
};

export const definicionText = `<p style="margin:0 0 14px;">Ajustar es <strong>cambiar la dosis, el intervalo o el fármaco</strong> porque el riñón o el hígado ya no lo eliminan igual.</p>
<p style="margin:0 0 14px;">Hay dos errores opuestos. <strong>Dar de más</strong> intoxica: confusión, sangrado, hipoglucemia. <strong>Dar de menos</strong> también daña: una infección grave sin tratar.</p>
<p style="margin:0;">En el riñón hay un número que ayuda: la función renal. En el hígado no existe uno igual: se usa la <strong>clase de Child-Pugh</strong> y se empieza bajo.</p>`;
export const definicionCite = [1, 7];

export const bibliografia = [
  'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 Clinical Practice Guideline for Diabetes Management in Chronic Kidney Disease. Kidney Int. 2022;102(5S):S1-S127.',
  'Dworakowska AM, Małyszko J, Bujalska-Zadrożny M. Renal dose adjustment in European primary care: clinical nuances and practical challenges. J Clin Med. 2026;15(12):4737. doi:10.3390/jcm15124737',
  'Brown AR, Lavelle RI, Gerlach AT. Discordance of renal drug dosing using estimated creatinine clearance and measured urine creatinine clearance in hospitalized adults: a retrospective cohort study. Int J Crit Illn Inj Sci. 2020;10(Suppl 1):1-5. doi:10.4103/IJCIIS.IJCIIS_61_19',
  'Tee C, Ngai M, See KC. Antimicrobial dosing considerations in critically ill patients with acute kidney injury: a review. World J Nephrol. 2025;14(3):102667. doi:10.5527/wjn.v14.i3.102667',
  'Awdishu L, Connor AI, Bouchard J, Macedo E, Chertow GM, Mehta RL. Use of estimating equations for dosing antimicrobials in patients with acute kidney injury not receiving renal replacement therapy. J Clin Med. 2018;7(8):211. doi:10.3390/jcm7080211',
  'Weersink RA, Bouma M, Burger DM, Drenth JPH, Harkes-Idzinga SF, Hunfeld NGM, et al. Evidence-based recommendations to improve the safe use of drugs in patients with liver cirrhosis. Drug Saf. 2018;41(6):603-613. doi:10.1007/s40264-017-0635-x',
  'Weersink RA, Bouma M, Burger DM, Drenth JPH, Harkes-Idzinga SF, Hunfeld NGM, et al. Safe use of proton pump inhibitors in patients with cirrhosis. Br J Clin Pharmacol. 2018;84(8):1806-1820. doi:10.1111/bcp.13615',
  'Karsten Dafonte K, Weber L, Chmielewski F, Böhmer AM, Lutz P, Hartmann G, et al. Dose recommendations for common drugs in patients with liver cirrhosis: a systematic literature review. Clin Drug Investig. 2023;43(7):475-502. doi:10.1007/s40261-023-01289-0',
  'Holman A, Parikh N, Clauw DJ, Williams DA, Tapper EB. Contemporary management of pain in cirrhosis: toward precision therapy for pain. Hepatology. 2023;77(1):290-304. doi:10.1002/hep.32598',
  'Raouf M, Atkinson TJ, Crumb MW, Fudin J. Rational dosing of gabapentin and pregabalin in chronic kidney disease. J Pain Res. 2017;10:275-278. doi:10.2147/JPR.S130942',
  'Wilderman I, Sarzetto F, Wijetillake B, Verdun S. The present and future of pain management in patients with chronic kidney disease: a narrative review. Cureus. 2025;17(12):e100490. doi:10.7759/cureus.100490',
  'Taylor J, Gunter HM, Cohen K. Cefepime-induced neurotoxicity. S Afr J Infect Dis. 2025;40(1):704. doi:10.4102/sajid.v40i1.704',
  'Varma PP, Bajpai G. Baclofen-induced neurotoxicity in chronic kidney disease: is there a safe dose? Indian J Nephrol. 2022;32(1):87-89. doi:10.4103/ijn.IJN_330_20',
  'Karaoui LR, Tawil S, Salameh P, Chamoun N. Enoxaparin 20 mg for thromboprophylaxis in severe renal impairment. J Int Med Res. 2019;47(1):225-234. doi:10.1177/0300060518799896',
  'Bausson J, Keller N, Von Hunolstein JJ, Sacrez M, Michel B, Gourieux B, et al. Safety and efficacy of colchicine in crystal-induced arthritis flare in 54 patients with severe chronic kidney disease. RMD Open. 2024;10(1):e003872. doi:10.1136/rmdopen-2023-003872',
  'Muanda FT, Blake PG, Weir MA, Ahmadi F, McArthur E, Sontrop JM, et al. Low-dose methotrexate and serious adverse events among older adults with chronic kidney disease. JAMA Netw Open. 2023;6(11):e2345132. doi:10.1001/jamanetworkopen.2023.45132',
  'Stamp LK, Chapman PT, Barclay M, Horne A, Frampton C, Tan P, et al. The effect of kidney function on the urate lowering effect and safety of increasing allopurinol above doses based on creatinine clearance: a post hoc analysis of a randomized controlled trial. Arthritis Res Ther. 2017;19(1):283. doi:10.1186/s13075-017-1491-x',
  'Aboelezz A, Mahmoud SH. The role of metabolites in acyclovir-induced neurotoxicity and nephrotoxicity. Medicines (Basel). 2026;13(1):6. doi:10.3390/medicines13010006',
  'Chartwell RX. Colchicine tablets, film coated: prescribing information. DailyMed, National Library of Medicine. Revised October 2023.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Preguntas que cambian la dosis',
      tituloB: 'Señales de que un fármaco se acumula',
      compensada: '¿El riñón está estable o cambió esta semana? ¿Tiene cirrosis y de qué clase? ¿Cuánto pesa y mide? ¿Qué toma por su cuenta, incluidos antiinflamatorios y hierbas?',
      descompensada: 'Confusión nueva, somnolencia, sacudidas musculares, caídas, sangrado o hipoglucemia. Antes de pedir más estudios, revisar la lista de fármacos y la creatinina de hoy.'
    },
    laboratorio: [
      { prueba: 'Creatinina de hoy y la previa', utilidad: 'Una sola cifra engaña. Si está subiendo, el riñón filtra menos de lo que dice la fórmula.' },
      { prueba: 'TFG estimada (CKD-EPI)', utilidad: 'Sirve para dosificar en la mayoría de las personas.' },
      { prueba: 'Cistatina C', utilidad: 'Ayuda cuando la creatinina no es fiable: poca masa muscular, peso extremo o cirrosis.' },
      { prueba: 'Nivel del fármaco', utilidad: 'Vancomicina, aminoglucósidos, litio, digoxina. Si se puede medir, medirlo.' },
      { prueba: 'Bilirrubina, albúmina e INR', utilidad: 'Junto con ascitis y encefalopatía dan la clase de Child-Pugh. Las transaminasas no dicen cuánto fármaco elimina el hígado.' },
      { prueba: 'Potasio', utilidad: 'A las 2 a 4 semanas de empezar o subir un IECA o un ARA-II.' }
    ],
    no_invasivos: [
      { metodo: 'Peso, talla y masa muscular', interpretacion: 'Un anciano delgado con creatinina normal puede tener un riñón muy reducido.', cutoff: 'Calcular la depuración siempre' },
      { metodo: 'Diuresis por hora', interpretacion: 'Cambia antes que la creatinina.', cutoff: 'Oliguria: no confiar en la fórmula' },
      { metodo: 'Electroencefalograma', interpretacion: 'Con confusión y cefepima, busca un estado epiléptico sin convulsiones.', cutoff: 'Pedirlo si no hay otra causa clara' }
    ],
    imagen: [
      { modalidad: 'Ecografía renal', hallazgos: 'Si la función baja sin explicación, descartar obstrucción antes de solo ajustar dosis.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Son dos caminos. En el <strong>riñón</strong> se usa un número en mL/min y, si está cambiando, el juicio clínico. En el <strong>hígado</strong> se usa la clase de Child-Pugh: A, B o C.',
    escalas: [
      { nombre: 'Depuración para dosificar (calculadora disponible)', componentes: 'Edad · sexo · peso · talla · creatinina', formula: '(140 − edad) × peso ÷ (72 × creatinina), por 0,85 en la mujer.', interpretacion: 'Elige el peso por ti: real, ideal o ajustado.' },
      { nombre: 'TFG sin indexar (calculadora disponible)', componentes: 'TFG del laboratorio · peso · talla', formula: 'TFG × superficie corporal ÷ 1,73.', interpretacion: 'Importa en personas muy pequeñas o muy grandes.' },
      { nombre: 'Fármaco y riñón (calculadora disponible)', componentes: 'Fármaco · función renal', formula: 'Dieciséis fármacos de uso diario, por tramos.', interpretacion: 'Dice la dosis máxima, o si conviene cambiar de fármaco.' },
      { nombre: 'Fármaco e hígado (calculadora disponible)', componentes: 'Fármaco · clase de Child-Pugh', formula: 'Usar, bajar o evitar.', interpretacion: 'La evidencia es escasa: empezar bajo y revisar pronto.' },
      { nombre: 'Antibiótico y lesión renal aguda (calculadora disponible)', componentes: 'Tiempo de evolución · tipo de antibiótico', formula: 'Primeras 48 horas: no bajar los de margen amplio.', interpretacion: 'Evita dar de menos en la sepsis.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cinco preguntas antes de ajustar', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Las cinco preguntas' },
      definicion: 'Un orden fijo para no olvidar nada en el pase de visita.',
      epidemiologia: 'Hasta 37 % de los pacientes ambulatorios con enfermedad renal crónica recibe una prescripción inadecuada.',
      criterios_dx: '1. ¿Lo elimina el riñón o el hígado? 2. ¿La función está estable? 3. ¿El margen es estrecho? 4. ¿Qué es peor aquí: quedarse corto o pasarse? 5. ¿Hay otro fármaco que no necesite ajuste?',
      tx_medico: 'Revisar toda la lista al ingreso, en cada cambio de función y al alta. Pedir ayuda a farmacia clínica si la hay.',
      criterios_tips: 'No copiar la dosis de casa. No tratar con otro fármaco un síntoma que causó el primero.',
      algoritmo: ['¿Riñón o hígado?', '¿Estable?', '¿Margen estrecho?', '¿Qué es peor?', '¿Hay alternativa?', 'Anotar cuándo se revisa']
    },
    {
      nombre: 'Qué fórmula usar para el riñón', color: '#3d5a73',
      figura: 'dos-formulas',
      modalLabels: { criterios_dx: 'Cuál toca', laboratorio: 'Cuando la creatinina engaña' },
      definicion: 'CKD-EPI estima la filtración. Cockcroft-Gault estima la depuración de creatinina. No dan el mismo número.',
      criterios_dx: 'CKD-EPI para la mayoría de los fármacos. Cockcroft-Gault si la ficha técnica lo pide así, y siempre con los anticoagulantes directos. En pesos extremos, la TFG sin indexar.',
      laboratorio: 'Si hace falta precisión, usar creatinina con cistatina C o medir la filtración. Vale para márgenes estrechos, poca masa muscular o cirrosis.',
      tx_medico: 'La TFG del laboratorio viene ajustada a una superficie de 1,73 m². Para dosificar en alguien muy pequeño o muy grande hay que deshacer ese ajuste.',
      criterios_tips: 'No usar ninguna de las dos si la creatinina está cambiando. Cerca de un corte, pensar en un intervalo y no en un número exacto.',
      algoritmo: ['¿Creatinina estable?', '¿Qué pide la ficha?', '¿Peso extremo?', 'Calcular', '¿Cerca de un corte?', 'Decidir por el riesgo']
    },
    {
      nombre: 'Qué peso poner en la fórmula', color: '#3d5a73',
      figura: 'pesos',
      modalLabels: { criterios_dx: 'Regla práctica' },
      definicion: 'Cockcroft-Gault depende del peso. Elegir mal mueve el resultado más que una décima de creatinina.',
      criterios_dx: 'Si pesa menos que su ideal: el real. Si está cerca del ideal: el ideal. Si pesa 20 % más o mayor: el ajustado. Con anticoagulantes directos: siempre el real.',
      clinica: 'El peso con edema o ascitis no sirve. Preguntar cuánto pesaba antes de hincharse.',
      tx_medico: 'Ideal: 50 kg en el hombre o 45,5 en la mujer, más 2,3 kg por cada pulgada sobre 5 pies. Ajustado: ideal más 40 % de lo que sobra. La calculadora lo hace.',
      criterios_tips: 'No hay una regla validada para todos. En la obesidad, el peso real sobrestima; en la persona frágil, puede quedarse corto.',
      algoritmo: ['Medir talla y peso', '¿Edema?', 'Calcular el ideal', 'Elegir el peso', 'Comparar con el real']
    },
    {
      nombre: 'Dosis de carga y dosis de mantenimiento', color: '#4a5a8c',
      figura: 'carga',
      modalLabels: { criterios_dx: 'Qué se ajusta' },
      definicion: 'La carga llena el cuerpo. El mantenimiento repone lo que se elimina.',
      fisiopatologia: 'La carga depende del volumen donde se reparte el fármaco, no del riñón. En la sepsis ese volumen crece.',
      criterios_dx: 'La carga casi nunca se reduce. El mantenimiento sí: bajando la dosis, alargando el intervalo o las dos cosas.',
      tx_farmacologico: 'Vancomicina, aminoglucósidos y colistina necesitan la carga completa aunque el riñón falle. Fluconazol: carga completa y mitad de mantenimiento con depuración de 50 o menos.',
      tx_medico: 'Alargar el intervalo conviene si importa el pico. Repartir o infundir despacio conviene en los betalactámicos.',
      criterios_tips: 'El error frecuente es bajar la primera dosis del antibiótico «por el riñón».',
      algoritmo: ['Carga completa', '¿Importa el pico?', 'Sí: más espacio', 'No: menos dosis', 'Medir nivel si existe']
    },
    {
      nombre: 'Lesión renal aguda: la fórmula no sirve', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Cómo decidir sin fórmula', laboratorio: 'Laboratorio' },
      definicion: 'Las fórmulas suponen que la creatinina está quieta. En la lesión aguda va con retraso.',
      fisiopatologia: 'La creatinina tarda en acumularse. El primer día puede parecer casi normal con un riñón que ya no filtra.',
      criterios_dx: 'Mirar la tendencia y la diuresis. Creatinina que sube: el riñón está peor que el número. Creatinina que baja: está mejor. Las fórmulas habituales sobrestiman la función en el paciente crítico.',
      laboratorio: 'Creatinina diaria y diuresis por hora. Si es posible, depuración medida en orina de varias horas.',
      tx_medico: 'Suspender lo que daña y lo que no hace falta. Volver a decidir cada dosis todos los días, también cuando el riñón mejora.',
      tx_farmacologico: 'Con margen estrecho, guiarse por niveles. Con margen amplio y una infección grave, no quedarse corto.',
      criterios_tips: 'No dejar una dosis reducida cuando el riñón ya se recuperó.',
      algoritmo: ['¿Sube o baja?', '¿Cuánto orina?', 'Quitar nefrotóxicos', '¿Margen estrecho? Niveles', 'Revisar mañana']
    },
    {
      nombre: 'Antibióticos: no bajar demasiado pronto', color: '#2f6b5a',
      modalLabels: { criterios_dx: 'Cuándo reducir' },
      definicion: 'En la sepsis con lesión renal, el riesgo mayor de los primeros dos días es quedarse corto.',
      epidemiologia: 'Más de la mitad de los pacientes con lesión renal al ingreso se recupera en menos de 48 horas.',
      criterios_dx: 'Betalactámicos: esperar a que la lesión pase de 48 horas. Vancomicina y aminoglucósidos: ajustar desde la segunda dosis, con niveles.',
      tx_farmacologico: 'Carga completa y dosis plena de betalactámico las primeras 24 a 48 horas. Después, según la función real. Fluconazol: mitad de mantenimiento con depuración de 50 o menos.',
      tx_medico: 'En terapia continua se elimina mucho antibiótico: usar la dosis para esa terapia. Está en «Terapias de reemplazo renal continuas».',
      dx_diferencial: 'Equinocandinas, voriconazol y anfotericina casi no salen por el riñón: no bajar su dosis por la depuración.',
      criterios_tips: 'No olvidar subir la dosis cuando la creatinina baja.',
      algoritmo: ['Carga completa', '¿Menos de 48 horas?', 'Betalactámico: dosis plena', 'A las 48 horas: decidir', 'Revisar cada día']
    },
    {
      nombre: 'Cefepima, aciclovir y baclofeno: el cerebro avisa', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Cuándo sospecharlo', laboratorio: 'Estudios' },
      definicion: 'Tres fármacos que se acumulan en el riñón enfermo y se presentan como confusión.',
      epidemiologia: 'Cefepima: 80 % de los casos publicados tenía daño renal y 48 % recibió una dosis excesiva. Uno de cada cinco tenía el riñón normal.',
      clinica: 'Confusión, dificultad para hablar, sacudidas en la cara y convulsiones. Con baclofeno, somnolencia a las pocas horas.',
      criterios_dx: 'Encefalopatía nueva en alguien con daño renal que recibe uno de los tres. El aciclovir suele avisar hacia el tercer día.',
      laboratorio: 'Creatinina de hoy y electroencefalograma. Con aciclovir, sedimento y diuresis: también puede dañar el riñón.',
      dx_diferencial: 'Uremia, sepsis, ictus, estado epiléptico y, con aciclovir, la propia encefalitis por herpes.',
      tx_farmacologico: 'Suspender el fármaco. Cefepima de 2 g cada 8 horas pasa a 2 g cada 12 (30 a 60 mL/min), cada 24 (11 a 29) o 1 g cada 24 (menos de 11). Baclofeno: evitarlo en la enfermedad renal.',
      tx_intervencionista: 'La hemodiálisis elimina los tres. Pensar en ella si el coma es profundo o el riñón no funciona.',
      algoritmo: ['Confusión nueva', '¿Toma uno de los tres?', '¿Creatinina de hoy?', 'Suspender', 'Electroencefalograma', '¿Diálisis?']
    },
    {
      nombre: 'Gabapentina y pregabalina', color: '#5a3a6b',
      figura: 'gabapentinoides',
      modalLabels: { criterios_dx: 'Desde cuándo ajustar' },
      definicion: 'Salen casi enteras por la orina. Son de los fármacos que más se olvidan de ajustar.',
      clinica: 'Sueño, mareo, temblor, sacudidas y caídas. Más en ancianos.',
      criterios_dx: 'Ajustar con depuración menor de 60 mL/min. En hemodiálisis hay más confusión y caídas, incluso con dosis bajas.',
      tx_farmacologico: 'Gabapentina, máximo: 700 mg cada 12 horas (30 a 59), 700 mg al día (15 a 29) o 300 mg al día (menos de 15). Pregabalina, máximo al día: 300, 150 y 75 mg en esos mismos tramos.',
      tx_medico: 'Empezar por debajo del máximo y subir según alivio y sueño.',
      criterios_tips: 'No juntarlas con opioides ni benzodiacepinas: se suma la depresión respiratoria.',
      algoritmo: ['Calcular depuración', 'Buscar el tramo', 'Empezar bajo', 'Revisar en una semana', '¿Sueño o sacudidas? Bajar']
    },
    {
      nombre: 'Dolor en la enfermedad renal', color: '#a8562a',
      modalLabels: { criterios_dx: 'Cómo elegir' },
      definicion: 'El paracetamol es la base. Los antiinflamatorios dañan el riñón y algunos opioides se acumulan.',
      criterios_dx: 'Dolor leve: paracetamol. Neuropático: gabapentinoide ajustado o amitriptilina a dosis baja. Intenso: un opioide que no acumule metabolitos.',
      tx_farmacologico: 'Evitar morfina y codeína. Preferir fentanilo, buprenorfina, metadona o hidromorfona, a dosis baja. Tramadol y oxicodona: dolor moderado y dosis reducida.',
      tx_medico: 'Si un antiinflamatorio es inevitable: 5 días o menos, y solo con enfermedad renal leve. El gel daña menos, pero no es inocuo.',
      criterios_tips: 'No empezar con liberación prolongada ni parches en quien nunca tomó opioides.',
      criterios_uci: 'Respiración lenta con un opioide: ventilar y naloxona. Con morfina y riñón malo, puede repetirse horas después.',
      algoritmo: ['¿Qué tipo de dolor?', 'Paracetamol primero', '¿Neuropático?', '¿Opioide? No morfina', 'Dosis baja', 'Laxante']
    },
    {
      nombre: 'Anticoagulantes y riñón', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Antes de elegir la dosis' },
      definicion: 'Aquí los dos errores matan: sangrado si sobra, ictus o embolia si falta.',
      criterios_dx: 'Calcular Cockcroft-Gault con el peso real. Comprobar los criterios propios de cada anticoagulante, no solo la creatinina.',
      tx_farmacologico: 'Directos: usar la calculadora de «Fibrilación Auricular». Enoxaparina para prevenir trombosis: 40 mg al día; con menos de 30 mL/min, de 20 a 30 mg al día según el país.',
      dx_diferencial: 'Apixabán a 2,5 mg exige dos de tres: 80 años o más, 60 kg o menos, creatinina de 1,5 mg/dL o más. Uno solo no basta.',
      pronostico: 'Con enoxaparina de 20 mg y depuración menor de 30, 5,6 % tuvo trombosis y 10 % un sangrado mayor en una serie de 160 pacientes.',
      criterios_tips: 'No bajar un anticoagulante directo «por si acaso».',
      criterios_trasplante: 'Con menos de 15 mL/min o en diálisis, decidir con nefrología y cardiología: casi no hay ensayos.',
      algoritmo: ['Peso real', 'Cockcroft-Gault', 'Criterios del fármaco', 'Dosis completa si no los cumple', 'Revisar cada 3 a 6 meses']
    },
    {
      nombre: 'Diabetes: metformina e inhibidores de SGLT2', color: '#2f6b5a',
      modalLabels: { criterios_dx: 'Cortes que recordar' },
      definicion: 'Los dos se deciden con la TFG del laboratorio.',
      criterios_dx: 'Metformina: vigilar desde 60, mitad de dosis por debajo de 45 y suspender por debajo de 30. Inhibidor de SGLT2: iniciar con 20 o más.',
      tx_farmacologico: 'Metformina con TFG de 45 a 59: misma dosis, salvo riesgo de mala perfusión o hipoxia. De 30 a 44: la mitad. Inhibidor de SGLT2: si ya lo toma y baja de 20, puede seguir hasta la diálisis.',
      laboratorio: 'TFG al menos cada año; cada 3 a 6 meses si es menor de 60. Vitamina B12 después de 4 años de metformina.',
      criterios_tips: 'Pausar el inhibidor de SGLT2 en ayuno prolongado, cirugía o enfermedad grave, por la cetoacidosis.',
      algoritmo: ['TFG del laboratorio', '¿Menos de 30? Sin metformina', '30 a 44: mitad', '¿20 o más? iSGLT2', 'Avisar qué pausar si enferma']
    },
    {
      nombre: 'Gota y metotrexato con riñón enfermo', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Lo que cambia' },
      definicion: 'Tres fármacos con mala fama en el riñón, y no por las mismas razones.',
      criterios_dx: 'Colchicina: con depuración menor de 30, dosis reducida y vigilancia. Alopurinol: empezar bajo, pero subir hasta la meta. Metotrexato semanal: el riesgo grave se duplica con TFG menor de 60.',
      tx_farmacologico: 'Colchicina en el brote: en una serie con daño renal grave, 3 de cada 4 cursos usaron 0,5 mg al día o menos y ninguno pasó de 1 mg. Con claritromicina o ciclosporina y daño renal está contraindicada: puede ser mortal. Alopurinol: 100 mg al día o menos para empezar; con depuración de 60 o menos, subir de 50 en 50 mg cada mes.',
      laboratorio: 'Biometría y creatinina antes y después de empezar metotrexato. Ácido úrico cada mes mientras se sube el alopurinol.',
      dx_diferencial: 'Para el brote, un corticoide evita el problema. Los antiinflamatorios no son opción.',
      pronostico: 'Metotrexato: 3,55 % de eventos graves en 90 días frente a 1,73 % con hidroxicloroquina. Con TFG menor de 45, el riesgo casi se triplica.',
      criterios_tips: 'No dejar el alopurinol en 100 mg para siempre «por el riñón».',
      algoritmo: ['¿Brote o prevención?', 'Colchicina baja o corticoide', 'Alopurinol: subir a la meta', 'Metotrexato: ¿otra opción?', 'Biometría']
    },
    {
      nombre: 'Nefrotóxicos y días de enfermedad', color: '#8c2e3a',
      figura: 'dias-enfermedad',
      modalLabels: { criterios_dx: 'Qué revisar' },
      definicion: 'A veces no hay que ajustar la dosis, sino quitar el fármaco.',
      epidemiologia: 'Cada año, casi 1 de cada 5 personas con enfermedad renal moderada o grave recibe un nefrotóxico inadecuado.',
      criterios_dx: 'Buscar antiinflamatorios, aminoglucósidos, vancomicina, trimetoprim-sulfametoxazol, litio, inhibidores de la bomba de protones y hierbas.',
      tx_medico: 'Con vómito, diarrea o fiebre alta, valorar pausar: sulfonilurea, IECA, diurético, metformina, ARA-II, antiinflamatorio e inhibidor de SGLT2. Escribir cuándo se reinician.',
      laboratorio: 'Creatinina y potasio 2 a 4 semanas después de empezar o subir un IECA o ARA-II. Seguir si la creatinina sube 30 % o menos.',
      criterios_tips: 'El fallo más común es no reiniciarlos. Dejar sin IECA o ARA-II para siempre se asocia con más eventos cardiacos y muerte.',
      pronostico: 'La evidencia de los «días de enfermedad» es débil. Solo ayudan si el paciente sabe qué parar y cuándo volver.',
      algoritmo: ['Revisar la lista', 'Quitar lo que daña', '¿Está deshidratado?', 'Pausar', 'Fecha de reinicio', 'Laboratorio']
    },
    {
      nombre: 'Diálisis: qué dar después de la sesión', color: '#4a5a8c',
      modalLabels: { criterios_dx: 'Quién se va con la diálisis' },
      definicion: 'La sesión también se lleva fármacos. La hora de la dosis importa tanto como la cantidad.',
      criterios_dx: 'Sale con la diálisis lo pequeño, soluble en agua y poco unido a proteínas: gabapentina, pregabalina, fluconazol y aciclovir.',
      tx_farmacologico: 'Después de la sesión: gabapentina, 100 a 300 mg; pregabalina, 75 a 150 mg; fluconazol, dosis completa; aciclovir, su dosis. El fluconazol también puede darse a la mitad cada día.',
      tx_medico: 'Escribir en la receta «después de la hemodiálisis» y los días que le toca.',
      dx_diferencial: 'En terapia continua la eliminación no para: las dosis suelen ser mayores que en la hemodiálisis de tres días.',
      criterios_tips: 'No dar el antibiótico justo antes de conectarlo.',
      algoritmo: ['¿Qué día se dializa?', '¿El fármaco sale?', 'Dar después', 'Escribir el horario', 'Medir nivel si existe']
    },
    {
      nombre: 'Cirrosis: por qué cambia la dosis', color: '#7a5a2e',
      figura: 'semaforo',
      modalLabels: { criterios_dx: 'Cómo medirlo', laboratorio: 'Laboratorio' },
      definicion: 'El hígado cicatrizado deja pasar más fármaco a la sangre y lo elimina más despacio.',
      epidemiologia: 'Casi 30 % de las personas con cirrosis sufre una reacción adversa, y 80 % de ellas quizá se podría evitar.',
      fisiopatologia: 'Se pierde el primer paso por el hígado y bajan las enzimas. Además, el cerebro y el riñón son más sensibles.',
      criterios_dx: 'Usar la clase de Child-Pugh. En general se baja la dosis si la exposición es más del doble. Una hepatitis sin cirrosis no obliga a lo mismo.',
      laboratorio: 'Bilirrubina, albúmina e INR. La creatinina sobrestima el riñón en la cirrosis: pensar en cistatina C.',
      tx_medico: 'Empezar bajo, subir despacio y revisar en días. Preferir fármacos evaluados en cirrosis. De 218 recomendaciones, casi un tercio pide bajar la dosis.',
      criterios_tips: 'No guiarse por las transaminasas.',
      algoritmo: ['Child-Pugh', '¿Ascitis o encefalopatía?', 'Buscar el fármaco', 'Empezar bajo', 'Revisar pronto', '¿Y el riñón?']
    },
    {
      nombre: 'Dolor en la cirrosis', color: '#a8562a',
      modalLabels: { criterios_dx: 'Cómo elegir' },
      definicion: 'Es al revés de lo que muchos creen: el paracetamol es el más seguro y el antiinflamatorio, el peligroso.',
      criterios_dx: 'Primero paracetamol. Dolor localizado: gel de diclofenaco o parche de lidocaína. Neuropático: nortriptilina o gabapentina a dosis baja. Opioide solo si es agudo e intenso.',
      tx_farmacologico: 'Paracetamol: 500 mg cada 6 horas, máximo 2 g al día. Oxicodona: 2,5 mg cada 6 a 8 horas. Hidromorfona: 1 mg cada 6 horas. Gabapentina: empezar con 300 mg al día.',
      tx_medico: 'Con cualquier opioide, laxante desde el primer día: el estreñimiento favorece la encefalopatía.',
      dx_diferencial: 'Morfina: unas guías bajan a la mitad y otras la evitan. Codeína: el hígado enfermo la activa mal.',
      criterios_tips: 'Ningún antiinflamatorio por boca. Cinco dosis de naproxeno ya redujeron la función renal y la respuesta a la furosemida.',
      criterios_trasplante: 'Dolor que no cede o encefalopatía previa: hepatología y clínica del dolor.',
      algoritmo: ['Paracetamol, 2 g', '¿Localizado? Tópico', '¿Neuropático? Dosis baja', '¿Opioide? Pocos días', 'Laxante', 'Vigilar encefalopatía']
    },
    {
      nombre: 'Protector gástrico en la cirrosis', color: '#3f6b52',
      modalLabels: { criterios_dx: 'Primero: ¿lo necesita?' },
      definicion: 'Los inhibidores de la bomba de protones se acumulan, y no todos igual.',
      criterios_dx: 'Confirmar una indicación real. Se asocian con infecciones y encefalopatía, aunque la causa no está probada.',
      tx_farmacologico: 'Clases A y B: esomeprazol a dosis habitual, omeprazol hasta 20 mg o rabeprazol 10 mg. Clase C: solo esomeprazol, máximo 20 mg al día.',
      dx_diferencial: 'Pantoprazol y lansoprazol: la exposición sube de 4 a 8 veces. Un panel holandés aconseja no usarlos en ninguna clase.',
      pronostico: 'El consejo se basa sobre todo en estudios de concentraciones, con pocos pacientes en clase C.',
      criterios_tips: 'No dejarlo «de por vida» tras una ligadura o un ingreso.',
      algoritmo: ['¿Indicación real?', 'No: suspender', 'A o B: 20 mg', 'C: esomeprazol', 'Poner fecha de fin']
    },
    {
      nombre: 'Corazón y presión en la cirrosis', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Por clase' },
      definicion: 'La presión ya es baja y el riñón depende de ella. Aquí pesa más el efecto que la concentración.',
      criterios_dx: 'Clase C: evitar IECA, ARA-II, metoprolol, verapamilo y clopidogrel. Clases A y B: dosis baja y vigilancia.',
      tx_farmacologico: 'Propranolol y carvedilol: empezar bajo. Amlodipino: dosis baja. Furosemida y espironolactona: se pueden usar. Diltiazem: la mitad.',
      dx_diferencial: 'Estatinas: la lista holandesa desaconseja la atorvastatina y ajusta las demás según la clase.',
      tx_medico: 'Revisar creatinina, sodio y potasio en la primera semana de cualquier cambio.',
      criterios_tips: 'Presión baja o creatinina en ascenso: suspender antes de ajustar.',
      criterios_trasplante: 'Endoprótesis reciente, várices o ascitis: decidir con cardiología y hepatología.',
      algoritmo: ['Presión de hoy', 'Child-Pugh', '¿Clase C? Evitar', 'Empezar bajo', 'Laboratorio en 1 semana']
    },
    {
      nombre: 'Sedantes, antidepresivos y náusea en la cirrosis', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Regla general' },
      definicion: 'Un cerebro que ya tolera mal el amonio tolera peor un sedante.',
      criterios_dx: 'Antes de sedar, buscar la causa de la agitación: encefalopatía, sangrado, infección o abstinencia. Si hace falta un fármaco, la mitad de la dosis.',
      tx_farmacologico: 'Diazepam y mirtazapina: la mitad. Fluoxetina: la mitad o en días alternos. Paroxetina, venlafaxina, amitriptilina y ondansetrón: dosis reducida. Carbamazepina: evitarla.',
      tx_medico: 'Un solo cambio a la vez, y volver a ver al paciente en días.',
      criterios_tips: 'No sumar benzodiacepina con opioide.',
      criterios_trasplante: 'Psiquiatría o hepatología si necesita más de un psicofármaco.',
      algoritmo: ['¿Encefalopatía?', 'Tratar la causa', '¿Aún lo necesita?', 'Mitad de la dosis', 'Revisar en días']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Ajustar una vez no basta. La función cambia, y la dosis tiene que cambiar con ella, también hacia arriba.',
    parametros: [
      'Creatinina y potasio, cada día si hay lesión aguda',
      'Diuresis',
      'Conciencia, temblor y sacudidas',
      'Sangrado si recibe anticoagulante',
      'Glucosa si recibe insulina o sulfonilurea',
      'Nivel de vancomicina, aminoglucósido, litio o digoxina',
      'Ascitis, peso y encefalopatía en la cirrosis'
    ],
    criterios_uci_general: 'Encefalopatía por un fármaco, respiración lenta, sangrado grave, potasio muy alto o necesidad de diálisis para eliminar un tóxico.',
    criterios_tips_general: 'No fiarse de una sola creatinina, no reducir la carga y no dejar la dosis baja cuando el riñón ya mejoró.',
    criterios_trasplante_general: 'Farmacia clínica ante varios ajustes a la vez. Nefrología con TFG menor de 30 o diálisis. Hepatología en clase C.',
    prevencion: '<strong>Al alta</strong>, escribir la función renal del día, qué se ajustó y por qué. Decir qué quedó en pausa y la fecha para reiniciarlo. <strong>En casa</strong>, no tomar antiinflamatorios ni hierbas sin preguntar.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [1] 4.1: "noted to be up to 37% in ambulatory outpatient studies"; 4.2.1, 4.2.3 y 4.3.1. Cascada de prescripción, pág. S251.
  'Cinco preguntas antes de ajustar': { epidemiologia: [1], criterios_dx: [1], tx_medico: [1], criterios_tips: [1] },
  // [1] 4.2.2 a 4.2.5. [3]: "A key exception is DOACs dosing, where the Cockcroft–Gault formula must always use actual body weight".
  'Qué fórmula usar para el riñón': { definicion: [3], criterios_dx: [1, 3], laboratorio: [1, 3], tx_medico: [1], criterios_tips: [1, 3] },
  // [4]: "utilizing the actual body weight if less than the IBW. If ≥ 120% of the IBW, then adjusted body weight is used. All other situations use IBW".
  'Qué peso poner en la fórmula': { criterios_dx: [3, 4], tx_medico: [4, 6], criterios_tips: [3] },
  // [5]: "loading doses should not be altered in patients with renal impairment or those receiving KRT". [11]: intervalo frente a dosis.
  'Dosis de carga y dosis de mantenimiento': { fisiopatologia: [5], criterios_dx: [5, 11], tx_farmacologico: [5], tx_medico: [5, 11] },
  // [6]: "traditional estimating equations (CG, MDRD) significantly overestimate kidney function".
  'Lesión renal aguda: la fórmula no sirve': { criterios_dx: [1, 6], laboratorio: [6], tx_medico: [1], tx_farmacologico: [1, 5] },
  // [5]: "may not be required in the first 48 hours ... should be deferred until > 48 hours later".
  'Antibióticos: no bajar demasiado pronto': { epidemiologia: [5], criterios_dx: [5], tx_farmacologico: [5], tx_medico: [5], dx_diferencial: [5] },
  // [13] tabla 3 y revisión de 135 casos. [14]: "it is prudent to avoid the drug in CKD patients". [19]: inicio medio de 3,1 días.
  'Cefepima, aciclovir y baclofeno: el cerebro avisa': { epidemiologia: [13], clinica: [13, 14], criterios_dx: [13, 14, 19], laboratorio: [13, 19], dx_diferencial: [13, 19], tx_farmacologico: [13, 14], tx_intervencionista: [5, 13, 14] },
  // [11] tabla 1; [3] mismos totales de pregabalina. [12]: caídas y confusión en hemodiálisis incluso a dosis baja.
  'Gabapentina y pregabalina': { definicion: [11], clinica: [12], criterios_dx: [11, 12], tx_farmacologico: [3, 11], criterios_tips: [12] },
  // [12]: "morphine and codeine should be avoided, due to accumulation of toxic metabolites".
  'Dolor en la enfermedad renal': { definicion: [1, 12], criterios_dx: [12], tx_farmacologico: [12], tx_medico: [12], criterios_tips: [12] },
  // [1] figura 43 y nota b. [15]: CrCl < 30, 30 mg en EE. UU. y 20 mg en Reino Unido.
  'Anticoagulantes y riñón': { criterios_dx: [1, 3], tx_farmacologico: [1, 15], dx_diferencial: [1, 3], pronostico: [15], criterios_trasplante: [1] },
  // [2] figura 27 y puntos 4.1.2 a 4.1.4. [1] recomendación 3.7.1 y puntos 3.7.1 y 3.7.2.
  'Diabetes: metformina e inhibidores de SGLT2': { criterios_dx: [1, 2], tx_farmacologico: [1, 2], laboratorio: [2], criterios_tips: [1] },
  // [16] 47 de 62 cursos con 0,5 mg/día o menos. [17] RR 2,05 y 2,79. [18]: subir hasta la meta también con CrCl < 30.
  // [20] apartado 4: "Patients with renal or hepatic impairment should not be given colchicine tablets in
  // conjunction with P-gp or strong CYP3A4 inhibitors"; la tabla 1 nombra ciclosporina y claritromicina.
  'Gota y metotrexato con riñón enfermo': { criterios_dx: [16, 17, 18], tx_farmacologico: [16, 18, 20], laboratorio: [17, 18], dx_diferencial: [1, 16], pronostico: [17], criterios_tips: [18] },
  // [1] tabla 31, 4.1.3, 4.3.2 y 3.6.2 a 3.6.4.
  'Nefrotóxicos y días de enfermedad': { epidemiologia: [1], criterios_dx: [1], tx_medico: [1], laboratorio: [1], criterios_tips: [1], pronostico: [1] },
  // [11] tabla 1 (dosis tras la diálisis). [5]: fluconazol y aciclovir después de la sesión.
  'Diálisis: qué dar después de la sesión': { criterios_dx: [5, 11], tx_farmacologico: [5, 11], dx_diferencial: [5] },
  // [7]: "Almost 30% of patients with liver cirrhosis experience ADRs; 80% ... could probably be prevented"; ajuste "if the AUC was more than doubled".
  'Cirrosis: por qué cambia la dosis': { epidemiologia: [7], fisiopatologia: [7], criterios_dx: [7], laboratorio: [3, 7], tx_medico: [7] },
  // [10]: "up to 2 g per day (500 mg every 6 h)"; hidromorfona, oxicodona y gabapentina. [9] tabla 6: morfina.
  'Dolor en la cirrosis': { criterios_dx: [10], tx_farmacologico: [10], dx_diferencial: [7, 9], criterios_tips: [10] },
  // [8]: "For patients with CTP C cirrhosis, the only PPI advised is esomeprazole at a maximum dosage of 20 mg per day".
  'Protector gástrico en la cirrosis': { definicion: [8], criterios_dx: [8], tx_farmacologico: [8], dx_diferencial: [7, 8], pronostico: [8] },
  // [7] tabla 2 (nota d: insegura en clase C). [9] tablas 7 y 8.
  'Corazón y presión en la cirrosis': { criterios_dx: [7], tx_farmacologico: [7, 9], dx_diferencial: [7] },
  // [9] tablas 7 y 8.
  'Sedantes, antidepresivos y náusea en la cirrosis': { criterios_dx: [9], tx_farmacologico: [9], criterios_tips: [10] }
};

export const estigmasTitulo = 'Señales de que la dosis quedó alta';
export const estigmas = [
  { s: 'Confusión nueva en el hospital', p: 'Cefepima, aciclovir o un sedante', desc: 'Mirar la creatinina de hoy y la lista de fármacos antes de llamarlo delirium.' },
  { s: 'Sacudidas musculares', p: 'Gabapentina, morfina o cefepima', desc: 'Las mioclonías en la cara son típicas de la cefepima.' },
  { s: 'Sueño profundo y respiración lenta', p: 'Opioide acumulado', desc: 'Con morfina y riñón malo puede volver después de la naloxona.' },
  { s: 'Coma tras tratar un hipo', p: 'Baclofeno en diálisis', desc: 'Una sola tableta basta. La hemodiálisis lo elimina.' },
  { s: 'Llagas en la boca y pocas defensas', p: 'Metotrexato', desc: 'Revisar la función renal y si lo tomaba a diario por error.' },
  { s: 'Encefalopatía en un paciente con cirrosis', p: 'Sedante u opioide', desc: 'Buscar también sangrado, infección y estreñimiento.' },
  { s: 'Fiebre que no cede con antibiótico correcto', p: 'Dosis baja de más', desc: 'Quizá se redujo por una creatinina que ya mejoró.' }
];

export const escalaRefs = {
  'Depuración para dosificar (calculadora disponible)': [3, 4, 6],
  'TFG sin indexar (calculadora disponible)': [1, 3],
  'Fármaco y riñón (calculadora disponible)': [1, 2, 5, 11, 12, 13],
  'Fármaco e hígado (calculadora disponible)': [7, 8, 9, 10],
  'Antibiótico y lesión renal aguda (calculadora disponible)': [5]
};
export const escalaCalc = {
  'Depuración para dosificar (calculadora disponible)': 'dosisRenalCG',
  'TFG sin indexar (calculadora disponible)': 'tfgSinIndexar',
  'Fármaco y riñón (calculadora disponible)': 'farmacoRinon',
  'Fármaco e hígado (calculadora disponible)': 'farmacoHigado',
  'Antibiótico y lesión renal aguda (calculadora disponible)': 'antibioticoAki'
};

export const compGroups = [
  { title: 'Antes de recetar', items: ['Cinco preguntas antes de ajustar', 'Qué fórmula usar para el riñón', 'Qué peso poner en la fórmula', 'Dosis de carga y dosis de mantenimiento'] },
  { title: 'Riñón: lo urgente', items: ['Lesión renal aguda: la fórmula no sirve', 'Antibióticos: no bajar demasiado pronto', 'Cefepima, aciclovir y baclofeno: el cerebro avisa', 'Nefrotóxicos y días de enfermedad'] },
  { title: 'Riñón: lo de todos los días', items: ['Gabapentina y pregabalina', 'Dolor en la enfermedad renal', 'Anticoagulantes y riñón', 'Diabetes: metformina e inhibidores de SGLT2', 'Gota y metotrexato con riñón enfermo', 'Diálisis: qué dar después de la sesión'] },
  { title: 'Hígado', items: ['Cirrosis: por qué cambia la dosis', 'Dolor en la cirrosis', 'Protector gástrico en la cirrosis', 'Corazón y presión en la cirrosis', 'Sedantes, antidepresivos y náusea en la cirrosis'] }
];

export const complicacionesIntro = 'Diecinueve fichas: primero cómo calcular, después el riñón y al final el hígado. Son dosis para adultos. No es una lista completa: si el fármaco no está, revisa su ficha técnica.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  fisiopatologia: 'Por qué pasa',
  clinica: 'Qué buscar',
  criterios_dx: 'Qué decidir',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármaco y dosis',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'La pregunta no es solo cuánto vale la creatinina. Es si está <strong>estable</strong>, si encaja con el <strong>cuerpo del paciente</strong> y si hay <strong>cirrosis</strong>.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Valorar' },
  { id: 'clasificacion', label: 'Calculadoras' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Voy a recetar', color: '#3d5a73', target: 'definicion' },
  branches: [
    { title: '¿Falla el riñón?', sub: 'Creatinina de hoy y la previa', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Estable', sub: 'Calcular y buscar el tramo', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Cambiando', sub: 'Tendencia, diuresis y niveles', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: '¿Hay cirrosis?', sub: 'Child-Pugh A, B o C', color: '#7a5a2e', target: 'clasificacion', leaves: [
      { title: 'A o B', sub: 'Empezar bajo', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'C', sub: 'Muchos se evitan', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Infección grave', sub: 'Carga completa siempre', color: '#2f6b5a', target: 'complicaciones', leaves: [
      { title: 'Primeras 48 horas', sub: 'No bajar el betalactámico', color: '#2f6b5a', target: 'complicaciones' }
    ] },
    { title: 'Revisar mañana', sub: 'La dosis también se sube', color: '#4a5a8c', target: 'seguimiento', leaves: [] }
  ]
};

export const diagCites = { laboratorio: [1, 3, 7], no_invasivos: [3, 6, 13] };
export const clasificacionCite = [1, 7];
export const seguimientoCite = [1, 5];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a6b';
const cuadro = (y, t, color, a, b) => `
  <rect x="6" y="${y}" width="468" height="76" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="76" rx="2" fill="${color}"/>
  <text x="22" y="${y + 22}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 44}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="22" y="${y + 64}" font-size="13.5" fill="var(--ink)">${b}</text>`;
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="13.5" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const fila3 = (i, a, b, c) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 40}" width="468" height="40" fill="var(--panel)"/>`}
  <text x="16" y="${75 + i * 40}" font-size="14" fill="var(--ink)">${a}</text>
  <text x="222" y="${75 + i * 40}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${b}</text>
  <text x="394" y="${75 + i * 40}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${c}</text>`;
const LUZ = { u: [VERDE, 'Usar'], b: [AMBAR, 'Bajar'], e: [ROJO, 'Evitar'] };
const luz = (x, y, k) => `
  <rect x="${x}" y="${y}" width="76" height="24" rx="6" fill="${LUZ[k][0]}"/>
  <text x="${x + 38}" y="${y + 17}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${LUZ[k][1]}</text>`;
const SEMAFORO = [
  ['Paracetamol, hasta 2 g', 'uuu'], ['AINE por boca', 'eee'], ['Morfina', 'bbe'], ['Esomeprazol', 'uub'], ['Omeprazol', 'bbe'],
  ['Pantoprazol', 'eee'], ['Propranolol', 'bbb'], ['Metoprolol', 'bbe'], ['IECA o ARA-II', 'ube'], ['Diazepam', 'bbb']
];
const pausa = (i, t, p) => `
  <rect x="6" y="${8 + i * 40}" width="468" height="34" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <text x="20" y="${30 + i * 40}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="462" y="${30 + i * 40}" font-size="13.5" text-anchor="end" fill="var(--ink)">${p}</text>`;

export const figuras = {
  'dos-formulas': {
    titulo: 'Qué número usar',
    fuente: 'KDIGO 2024 y Dworakowska 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 344" role="img" aria-labelledby="df-title df-desc">
      <title id="df-title">Qué estimación de la función renal usar</title>
      <desc id="df-desc">CKD-EPI para la mayoría. Cockcroft-Gault si lo pide la ficha y con anticoagulantes directos. TFG sin indexar en pesos extremos. Ninguna si la creatinina cambia.</desc>
      ${cuadro(6, 'CKD-EPI, la del laboratorio', VERDE, 'La mayoría de los fármacos', 'Metformina e inhibidores de SGLT2')}
      ${cuadro(90, 'Cockcroft-Gault', AZUL, 'Si la ficha técnica la pide', 'Anticoagulantes directos, con el peso real')}
      ${cuadro(174, 'TFG sin indexar', AMBAR, 'Personas muy pequeñas o muy grandes', 'Margen estrecho')}
      ${cuadro(258, 'Ninguna', ROJO, 'La creatinina está subiendo o bajando', 'Tendencia, diuresis y niveles')}
    </svg>`
  },
  pesos: {
    titulo: 'Qué peso va en Cockcroft-Gault',
    fuente: 'Brown 2020, Awdishu 2018 y Dworakowska 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 344" role="img" aria-labelledby="ps-title ps-desc">
      <title id="ps-title">Qué peso usar en la fórmula de Cockcroft-Gault</title>
      <desc id="ps-desc">Menos que el ideal, peso real. Cerca del ideal, peso ideal. Veinte por ciento más o mayor, peso ajustado. Anticoagulante directo, peso real.</desc>
      ${cuadro(6, 'Pesa menos que su ideal', AZUL, 'Peso real', 'Ejemplo: 42 kg con ideal de 50')}
      ${cuadro(90, 'Está cerca de su ideal', VERDE, 'Peso ideal', 'Ejemplo: 58 kg con ideal de 52')}
      ${cuadro(174, 'Pesa 20 % más, o mayor', AMBAR, 'Peso ajustado: ideal + 40 % de lo que sobra', 'Ejemplo: 92 kg con ideal de 52 son 68 kg')}
      ${cuadro(258, 'Anticoagulante directo', ROJO, 'Peso real, siempre', 'Así se hicieron los ensayos')}
    </svg>`
  },
  carga: {
    titulo: 'Con carga y sin carga',
    fuente: 'Tee 2025 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="cg-title cg-desc">
      <title id="cg-title">Nivel del fármaco con dosis de carga y sin ella</title>
      <desc id="cg-desc">Con carga, el nivel llega a la zona eficaz desde la primera dosis. Sin carga y con el riñón fallando, tarda días.</desc>
      <rect x="44" y="52" width="426" height="62" fill="${VERDE}" opacity="0.16"/>
      <text x="462" y="70" font-size="13" text-anchor="end" fill="var(--ink)">Zona eficaz</text>
      <line x1="44" y1="14" x2="44" y2="216" stroke="var(--ink-dim)" stroke-width="1.5"/>
      <line x1="44" y1="216" x2="470" y2="216" stroke="var(--ink-dim)" stroke-width="1.5"/>
      <path d="M44 216 L58 62 C95 78 120 90 144 98 L152 68 C190 82 220 92 246 98 L254 68 C292 82 322 92 348 98 L356 68 C394 82 440 96 470 100" fill="none" stroke="${VERDE}" stroke-width="3.5"/>
      <path d="M44 216 L58 178 C95 184 120 188 144 190 L152 156 C190 162 220 166 246 168 L254 136 C292 142 322 146 348 148 L356 118 C394 122 440 126 470 128" fill="none" stroke="${ROJO}" stroke-width="3.5" stroke-dasharray="8 5"/>
      <text x="96" y="42" font-size="14" font-weight="700" fill="var(--ink)">Con carga completa</text>
      <text x="262" y="192" font-size="14" font-weight="700" fill="var(--ink)">Sin carga</text>
      <text x="257" y="238" font-size="13" text-anchor="middle" fill="var(--ink)">Días de tratamiento</text>
      <text x="22" y="118" font-size="13" text-anchor="middle" transform="rotate(-90 22 118)" fill="var(--ink)">Nivel</text>
      <text x="257" y="260" font-size="13" text-anchor="middle" fill="var(--ink-dim)">El riñón no cambia la primera dosis.</text>
    </svg>`
  },
  gabapentinoides: {
    titulo: 'Dosis máxima al día',
    fuente: 'Raouf 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 218" role="img" aria-labelledby="gp-title gp-desc">
      <title id="gp-title">Dosis máxima diaria de gabapentina y pregabalina según la depuración</title>
      <desc id="gp-desc">De 30 a 59: gabapentina 1400 y pregabalina 300 miligramos al día. De 15 a 29: 700 y 150. Menos de 15: 300 y 75. Tras la hemodiálisis: 100 a 300 y 75 a 150.</desc>
      ${cabeza(6, 132, 'mL/min', AZUL)}${cabeza(142, 160, 'Gabapentina', MORADO)}${cabeza(306, 168, 'Pregabalina', MORADO)}
      ${fila3(0, '30 a 59', '1400 mg', '300 mg')}
      ${fila3(1, '15 a 29', '700 mg', '150 mg')}
      ${fila3(2, 'Menos de 15', '300 mg', '75 mg')}
      ${fila3(3, 'Tras diálisis', '100 a 300 mg', '75 a 150 mg')}
    </svg>`
  },
  'dias-enfermedad': {
    titulo: 'Vómito o diarrea: qué valorar pausar',
    fuente: 'KDIGO 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 322" role="img" aria-labelledby="de-title de-desc">
      <title id="de-title">Fármacos que se valora pausar en una enfermedad con deshidratación</title>
      <desc id="de-desc">Sulfonilurea, IECA, diurético, metformina, ARA-II, antiinflamatorio e inhibidor de SGLT2, con el riesgo de cada uno. Siempre con fecha para reiniciar.</desc>
      ${pausa(0, 'Sulfonilurea', 'Hipoglucemia')}
      ${pausa(1, 'IECA y ARA-II', 'Presión baja, daño renal')}
      ${pausa(2, 'Diurético', 'Más deshidratación')}
      ${pausa(3, 'Metformina', 'Acidosis láctica')}
      ${pausa(4, 'Antiinflamatorio', 'Daño renal')}
      ${pausa(5, 'Inhibidor de SGLT2', 'Cetoacidosis')}
      <rect x="6" y="254" width="468" height="60" rx="7" fill="${VERDE}"/>
      <text x="240" y="280" font-size="15" font-weight="700" text-anchor="middle" fill="#fff">Escribir la fecha para reiniciar</text>
      <text x="240" y="302" font-size="13.5" text-anchor="middle" fill="#fff">El error más común es no volver a darlos</text>
    </svg>`
  },
  semaforo: {
    titulo: 'Cirrosis: usar, bajar o evitar',
    fuente: 'Weersink 2018, Dafonte 2023 y Holman 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 ${54 + SEMAFORO.length * 34}" role="img" aria-labelledby="sm-title sm-desc">
      <title id="sm-title">Diez fármacos según la clase de Child-Pugh</title>
      <desc id="sm-desc">${SEMAFORO.map(([t, c]) => `${t}: ${[...c].map((k, i) => `${'ABC'[i]} ${LUZ[k][1].toLowerCase()}`).join(', ')}`).join('. ')}.</desc>
      ${cabeza(6, 200, 'Child-Pugh', AZUL)}${cabeza(212, 84, 'A', AZUL)}${cabeza(300, 84, 'B', AZUL)}${cabeza(388, 84, 'C', AZUL)}
      ${SEMAFORO.map(([t, c], i) => `${i % 2 ? '' : `<rect x="6" y="${50 + i * 34}" width="468" height="34" fill="var(--panel)"/>`}<text x="14" y="${72 + i * 34}" font-size="14" fill="var(--ink)">${t}</text>${[...c].map((k, j) => luz(216 + j * 88, 55 + i * 34, k)).join('')}`).join('')}
    </svg>`
  }
};
