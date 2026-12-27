// topics/pancreatitis-aguda-cronica/content.js - pancreatitis aguda, sus complicaciones, y pancreatitis crónica y autoinmune.
// Fuentes (los números son los de bibliografia[]):
//   [1] ACG 2024 y [2] iLATAM-AP 2026: base de la aguda.   [3] Guía europea de dolor en la aguda, 2026.   [4] WSES 2019, aguda grave.
//   [5] AGA 2018 (PDF en Bibliografia/).   [6] HaPanEU 2017, crónica (PDF en Bibliografia/).   [7] Guía europea de insuficiencia exocrina 2025.
//   [8] Autoinmune, revisión 2025.   [9] Dolor en la crónica, revisión 2026.
// Decisiones aprobadas por Walter el 27/12/2026:
//   - Líquidos: Ringer lactato 1.5 mL/kg/h y bolo de 10 mL/kg solo con hipovolemia [1, 2].   - CPRE en 24 h solo con colangitis [1, 2].
//   - Sin antibiótico profiláctico en la necrosis [1, 2, 4, 5].   - Epidural: opción donde haya experiencia; [3] se contradice (enunciados 5.1 a 5.3).
//   - Causa no hallada: buscar tumor desde los 40 años [1]; [2] lo pide desde los 50, y se dice.
//   - Triglicéridos y vía biliar: breves; lo demás vive en Dislipidemias y Abdomen agudo.
//   - Las fuentes no traen dosis de analgésicos ni de antibióticos: van los fármacos sin dosis.
// No copiado: la tabla 4 de [1] define mal el SRIS y da la PCR en mg/dL. [4] desaconseja quinolonas por resistencia y [2] las admite: se dice.
// Sin cita, por criterio clínico: parte de «Cuándo es urgente» y de los diferenciales.

export const meta = {
  id: 'pancreatitis-aguda-cronica',
  titulo: 'Pancreatitis aguda y crónica',
  accent: '#a8562a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>pancreatitis aguda</strong> es una inflamación súbita del páncreas. Dos de cada tres casos son leves y se resuelven en días. En el resto aparecen necrosis, colecciones o falla de otros órganos.</p>
<p style="margin:0 0 14px;">Las primeras 72 horas deciden mucho y piden poco: <strong>Ringer lactato a ritmo moderado, quitar el dolor, dar de comer pronto y buscar la causa</strong>. Lo que no ayuda también importa: antibiótico «por si acaso», ayuno prolongado, tomografía al ingreso y CPRE sin colangitis.</p>
<p style="margin:0;">La <strong>pancreatitis crónica</strong> es otra enfermedad: el tejido se cambia por cicatriz. Deja dolor, mala digestión y diabetes. Dejar el alcohol y el tabaco es parte del tratamiento, no un consejo de cortesía.</p>`;
export const definicionCite = [1, 2, 6];

export const bibliografia = [
  'Tenner S, Vege SS, Sheth SG, Sauer B, Yang A, Conwell DL, et al. American College of Gastroenterology Guidelines: Management of Acute Pancreatitis. Am J Gastroenterol. 2024;119(3):419-437. doi:10.14309/ajg.0000000000002645',
  'Cárdenas-Jaén K, Guilabert L, Martínez-Moneo E, Mancilla C, Bispo M, Moutinho-Ribeiro P, et al. AEG-AESPANC-OPGE-SIED-SPG Ibero-Latin American Guidelines on Acute Pancreatitis (iLATAM-AP). United European Gastroenterol J. 2026;14(5):e70190. doi:10.1002/ueg2.70190',
  'Pandanaboyana S, Knoph CS, Kuhlmann L, Forget P, Pogatzki-Zahn E, Huang W, et al. European Interdisciplinary Guidelines on Pain Management in Acute Pancreatitis: UEG, EPC, EDS, ESDO, EAGEN, ESPGHAN, ESGAR, and ESPCG Evidence-Based Recommendations. United European Gastroenterol J. 2026;14(5):e70230. doi:10.1002/ueg2.70230',
  'Leppäniemi A, Tolonen M, Tarasconi A, Segovia-Lohse H, Gamberini E, Kirkpatrick AW, et al. 2019 WSES guidelines for the management of severe acute pancreatitis. World J Emerg Surg. 2019;14:27. doi:10.1186/s13017-019-0247-0',
  'Crockett SD, Wani S, Gardner TB, Falck-Ytter Y, Barkun AN. American Gastroenterological Association Institute Guideline on Initial Management of Acute Pancreatitis. Gastroenterology. 2018;154(4):1096-1101. doi:10.1053/j.gastro.2018.01.032',
  'Löhr JM, Dominguez-Munoz E, Rosendahl J, Besselink M, Mayerle J, Lerch MM, et al. United European Gastroenterology evidence-based guidelines for the diagnosis and therapy of chronic pancreatitis (HaPanEU). United European Gastroenterol J. 2017;5(2):153-199. doi:10.1177/2050640616684695',
  'Dominguez-Muñoz JE, Vujasinovic M, de la Iglesia D, Cahen D, Capurso G, Gubergrits N, et al. European guidelines for the diagnosis and treatment of pancreatic exocrine insufficiency: UEG, EPC, EDS, ESPEN, ESPGHAN, ESDO, and ESPCG evidence-based recommendations. United European Gastroenterol J. 2025;13(1):125-172. doi:10.1002/ueg2.12674',
  'Vemulapalli V, Natha C, Shirwaikar Thomas A. Autoimmune Pancreatitis: A Review. J Clin Med. 2025;14(9):3076. doi:10.3390/jcm14093076',
  'Amakye D, Razjouyan H, Coates MD. Analgesic Management of Chronic Pancreatitis. Dig Dis Sci. 2026;71(6):2525-2531. doi:10.1007/s10620-025-09626-3'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sospecha pancreatitis aguda',
      tituloB: 'Sospecha pancreatitis crónica',
      compensada: 'Dolor <strong>constante e intenso</strong> en epigastrio o hipocondrio izquierdo, que se va a la espalda, con náusea y vómito. El dolor cólico, sordo o en el abdomen bajo apunta a otra cosa. La intensidad no predice la gravedad.',
      descompensada: 'Dolor que vuelve durante meses o años, pérdida de peso, <strong>heces grasosas</strong> difíciles de eliminar y diabetes. Pregunta siempre por alcohol, tabaco, episodios previos y familia. Si empieza antes de los 20 años, piensa en causa genética.'
    },
    laboratorio: [
      { prueba: 'Lipasa', utilidad: 'La preferida. Más de 3 veces el límite. Dura elevada 8 a 14 días. <strong>No se repite</strong>: no mide gravedad ni decide la dieta o el alta.' },
      { prueba: 'Amilasa', utilidad: 'Puede ser normal al ingreso en 1 de cada 5, sobre todo por alcohol o triglicéridos altos.' },
      { prueba: 'ALT, bilirrubina y fosfatasa alcalina', utilidad: 'ALT de 150 U/L o más sugiere cálculos, más aún en mujer mayor de 58 años.' },
      { prueba: 'Triglicéridos y calcio', utilidad: 'Al ingreso, antes de que el ayuno baje los triglicéridos.' },
      { prueba: 'BUN, creatinina y hematocrito', utilidad: 'Marcan el volumen. BUN mayor de 20 mg/dL o hematocrito mayor de 44 %, y sobre todo si suben, anuncian un curso grave.' },
      { prueba: 'Elastasa fecal', utilidad: 'Para la insuficiencia exocrina. En heces formadas.' }
    ],
    no_invasivos: [
      { metodo: 'Proteína C reactiva', interpretacion: 'Tarda 48 a 72 horas en ser útil.', cutoff: '190 mg/L o más: mayor riesgo de gravedad' },
      { metodo: 'Procalcitonina', interpretacion: 'Ayuda a decidir si dar antibiótico.', cutoff: 'En un ensayo se inició con 1 ng/mL o más' },
      { metodo: 'Elastasa fecal', interpretacion: 'Mientras más baja, más probable la insuficiencia. No hay un corte definitivo.', cutoff: 'Menos de 200 µg/g la apoya; más de 500 la descarta' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido abdominal', hallazgos: 'En <strong>todos</strong>, en las primeras 24 a 48 horas: busca cálculos. Si sale negativo y no hay causa, se repite.' },
      { modalidad: 'Tomografía con contraste', hallazgos: 'No al ingreso si el diagnóstico es claro. Sí con duda, o si no mejora a las 48 a 72 horas. En la crónica es la mejor para ver calcificaciones.' },
      { modalidad: 'Colangiorresonancia', hallazgos: 'Cálculos en el colédoco, conducto pancreático y contenido de las colecciones. Útil con alergia al contraste.' },
      { modalidad: 'Ultrasonido endoscópico', hallazgos: 'Encuentra microlitiasis y lesiones pequeñas. El más sensible en la crónica temprana. Mejor 4 a 6 semanas después del episodio.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Leve:</strong> sin falla orgánica ni complicaciones. <strong>Moderadamente grave:</strong> falla orgánica que se resuelve en 48 horas, o complicación local o sistémica. <strong>Grave:</strong> falla orgánica de más de 48 horas. Por la imagen se divide en <strong>edematosa</strong> y <strong>necrosante</strong>. Primero se predice (BISAP, SRIS) y después se clasifica (Atlanta): son dos preguntas distintas.',
    escalas: [
      { nombre: 'Gravedad de la pancreatitis aguda (calculadora disponible)', componentes: 'Falla orgánica y su duración · complicación local · complicación sistémica', formula: 'Clasificación de Atlanta revisada, 2012.', interpretacion: 'Leve, moderadamente grave o grave. Se confirma a las 48 horas.' },
      { nombre: 'BISAP y SRIS al ingreso (calculadora disponible)', componentes: 'BUN mayor de 25 mg/dL · estado mental alterado · SRIS · más de 60 años · derrame pleural', formula: 'Un punto por cada uno, de 0 a 5.', interpretacion: '3 o más: cuidados intermedios. Acierta más cuando dice que será leve.' },
      { nombre: 'Líquidos en las primeras horas (calculadora disponible)', componentes: 'Peso · hipovolemia · sobrecarga', formula: 'Ringer lactato a 1.5 mL/kg/h. Bolo de 10 mL/kg solo con hipovolemia.', interpretacion: 'Da mililitros por hora y volumen del bolo.' },
      { nombre: 'Elastasa fecal y enzimas (calculadora disponible)', componentes: 'Contexto · elastasa · síntomas · unidades por cápsula', formula: '40 000 a 50 000 unidades de lipasa por comida y la mitad por colación.', interpretacion: 'Dice si toca tratar y cuántas cápsulas son.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Pancreatitis aguda: diagnóstico y causa', color: '#a8562a', figura: 'ruta-72',
      definicion: 'Inflamación súbita del páncreas. Va de un dolor que cede en días hasta necrosis y falla de varios órganos.',
      fisiopatologia: 'Un cálculo o un tóxico daña la célula acinar. El calcio dentro de ella sube, las enzimas se activan antes de tiempo y digieren la glándula. Después, la inflamación puede salir del páncreas.',
      epidemiologia: 'Cálculos y alcohol explican la mayoría. En América Latina los cálculos causan de 50 a 83 % de los casos.',
      factores_riesgo: ['Cálculos biliares', 'Alcohol', 'Tabaco', 'Triglicéridos mayores de 500 mg/dL', 'CPRE reciente', 'Azatioprina, mercaptopurina o didanosina', 'Calcio alto'],
      clinica: 'Dolor epigástrico constante e intenso que se va a la espalda, con vómito. Busca ictericia, taquicardia, abdomen distendido y confusión.',
      criterios_dx: 'Dos de tres: dolor típico, lipasa o amilasa <strong>mayor de 3 veces el límite</strong>, o imagen característica. Con los dos primeros no hace falta tomografía.',
      laboratorio: 'Lipasa una sola vez. Al ingreso: pruebas de función hepática, triglicéridos, calcio, BUN, creatinina y hematocrito.',
      dx_diferencial: 'Úlcera perforada, isquemia intestinal, colecistitis, obstrucción, infarto de cara inferior, disección aórtica, cetoacidosis. Varias de ellas también suben la amilasa.',
      tx_medico: 'Ringer lactato a 1.5 mL/kg/h; bolo de 10 mL/kg solo si hay hipovolemia. <strong>Comer en las primeras 24 a 48 horas</strong> si lo tolera, con dieta blanda o sólida baja en grasa. Si no puede a los 3 o 4 días: sonda nasogástrica. La parenteral es el último recurso.',
      tx_farmacologico: 'Dolor leve: paracetamol y antiinflamatorio si el riñón está bien. Dolor intenso: <strong>opioide desde el inicio</strong>, sin retrasarlo por temor, y después bajar. La epidural es una opción donde haya experiencia. Sin antibiótico profiláctico.',
      criterios_uci: 'Falla orgánica que no responde a la reanimación inicial, o que dura más de 48 horas. Confusión, oliguria o necesidad de oxígeno en ascenso.',
      criterios_tips: 'Al ingreso muchos casos graves parecen leves. Lo que avisa es la <strong>evolución</strong>: BUN o hematocrito que suben, y SRIS que no cede.',
      criterios_trasplante: 'No se va a casa sin causa buscada. Falla exocrina y diabetes: revisar a los 3, 6 y 12 meses si hubo necrosis, alcohol o recurrencia.',
      pronostico: 'La mayoría se recupera sin secuelas en días. Con falla orgánica persistente, la mortalidad se acerca a 30 %.',
      algoritmo: ['Dos de tres criterios', 'Ringer lactato y analgesia', 'Ultrasonido, triglicéridos y calcio', 'BUN y hematocrito en 6 horas', 'Comer en 24 a 48 horas', '¿No mejora a las 72 h? Tomografía']
    },
    {
      nombre: 'Gravedad y falla orgánica', color: '#8c2e3a',
      definicion: 'Grave es la que cursa con falla de pulmón, corazón o riñón por más de 48 horas.',
      fisiopatologia: 'La inflamación hace que los vasos dejen escapar líquido. Baja el volumen, se perfunden mal riñón y páncreas, y se llenan de agua pulmón y abdomen.',
      epidemiologia: 'Cerca de un tercio llega a ser moderadamente grave o grave. De los predichos como leves, solo 3 % empeora.',
      factores_riesgo: ['Edad mayor de 55 a 60 años', 'Índice de masa corporal mayor de 30', 'SRIS que persiste más de 48 horas', 'BUN mayor de 20 mg/dL o en ascenso', 'Hematocrito mayor de 44 %', 'Derrame pleural', 'Otras enfermedades'],
      clinica: 'Taquicardia, respiración rápida, oliguria, confusión. Todas pueden aparecer con lipasa ya en descenso.',
      criterios_dx: 'Falla orgánica: presión sistólica menor de 90 mmHg, PaO2 menor de 60 mmHg o creatinina mayor de 2 mg/dL tras hidratar. Se resuelve en 48 horas: moderadamente grave. Dura más: <strong>grave</strong>.',
      laboratorio: 'BUN, hematocrito, creatinina y gasometría al ingreso, en las primeras 6 a 8 horas y después cada día. La proteína C reactiva sirve hasta las 48 a 72 horas.',
      dx_diferencial: 'Colangitis con sepsis, neumonía, sobrecarga de líquidos, abstinencia de alcohol, síndrome compartimental abdominal.',
      tx_medico: 'Soporte del órgano que falla. Mantener líquidos moderados: el esquema agresivo <strong>triplicó la sobrecarga</strong> (20.5 contra 6.3 %) sin mejorar el resultado. Nutrición por boca o por sonda, no parenteral.',
      tx_farmacologico: 'Vasopresor si hay choque. Heparina profiláctica si es moderada o grave y no hay riesgo de sangrado. Ningún fármaco detiene la enfermedad.',
      criterios_uci: 'Falla orgánica persistente o que no responde. BISAP de 3 o más, SRIS persistente o falla que sí responde: cuidados intermedios.',
      criterios_tips: 'Ninguna escala acierta de forma temprana: solo la mitad de los predichos graves lo son. <strong>Sirven más para identificar al leve</strong>.',
      criterios_trasplante: 'Al alta: función renal, peso, glucosa y datos de mala digestión.',
      pronostico: 'La falla persistente y la necrosis infectada se acercan, cada una, a 30 % de mortalidad. Juntas suben más.',
      algoritmo: ['BISAP y SRIS al ingreso', 'Repetir BUN en 6 horas', '¿Falla orgánica?', 'Reanimar y vigilar 48 horas', '¿Persiste? Terapia intensiva', 'Reclasificar cada día']
    },
    {
      nombre: 'Pancreatitis biliar', color: '#3f6b52',
      definicion: 'Pancreatitis por un cálculo que pasa del colédoco al duodeno, o se atora en el camino.',
      fisiopatologia: 'El cálculo tapa el conducto pancreático en el tramo que comparte con la bilis. La mayoría pasa solo al duodeno.',
      epidemiologia: 'Es la causa más frecuente. El cálculo queda en el colédoco en 20 a 50 %, y hasta 80 % de esos casos se resuelven solos.',
      factores_riesgo: ['Mujer mayor de 58 años', 'ALT de 150 U/L o más', 'Cálculos pequeños', 'Episodio previo sin quitar la vesícula'],
      clinica: 'Dolor tras comida grasosa, ictericia, orina oscura. <strong>Fiebre con ictericia es colangitis</strong> hasta demostrar lo contrario.',
      criterios_dx: 'Pancreatitis con cálculos en el ultrasonido, o con enzimas hepáticas elevadas. Si el primero sale negativo, repetirlo sube la detección de 66 a 83 %.',
      laboratorio: 'ALT, bilirrubina, fosfatasa alcalina y hemograma. Bilirrubina mayor de 4 mg/dL, o de 1.75 a 4 con colédoco mayor de 6 mm: buscar cálculo antes de operar.',
      dx_diferencial: 'Colangitis sin pancreatitis, colecistitis, hepatitis aguda, tumor de la cabeza del páncreas.',
      tx_medico: 'Con colangitis: <strong>CPRE en las primeras 24 horas</strong>. Sin colangitis, no urge aunque haya cálculo. En la duda, colangiorresonancia o ultrasonido endoscópico, no CPRE diagnóstica. Leve: quitar la vesícula <strong>en el mismo ingreso</strong>.',
      tx_farmacologico: 'Antibiótico solo si hay colangitis u otra infección. Analgesia y líquidos como en toda pancreatitis.',
      criterios_uci: 'Colangitis con choque, confusión o falla renal: antibiótico y drenaje sin demora.',
      criterios_tips: 'Mandar a casa con la vesícula puesta cuesta caro: <strong>18 % reingresa</strong> por un evento biliar.',
      criterios_trasplante: 'Moderada o grave: vesícula a las 8 semanas del alta, o cuando se resuelvan las colecciones. Si no puede operarse, esfinterotomía.',
      pronostico: 'Quitada la causa, se cura. Con cirugía en el mismo ingreso, los eventos biliares bajan de 17 a 5 %.',
      algoritmo: ['Ultrasonido y ALT', '¿Fiebre e ictericia?', 'Sí: CPRE en 24 horas', 'No: esperar y vigilar bilirrubina', 'Leve: vesícula en este ingreso', 'Con colecciones: vesícula después']
    },
    {
      nombre: 'Pancreatitis alcohólica', color: '#8a6a2e',
      definicion: 'Pancreatitis en alguien con consumo fuerte y prolongado, sin otra causa que la explique.',
      fisiopatologia: 'El alcohol daña la célula acinar y la vuelve sensible a otros golpes. El tabaco suma por su cuenta.',
      epidemiologia: 'Segunda causa en el mundo: cerca de 21 %. Aun así, solo hasta 5 % de quienes beben mucho la presentan.',
      factores_riesgo: ['Más de 50 g de alcohol al día', 'Consumo de más de 5 años', 'Tabaco', 'Predisposición genética'],
      clinica: 'El mismo dolor. Busca datos de abstinencia, desnutrición y enfermedad hepática.',
      criterios_dx: 'Consumo de moderado a fuerte <strong>por más de 5 años</strong> y sin cálculos. Una fiesta aislada no basta: sigue buscando.',
      laboratorio: 'Lipasa: la amilasa puede ser normal. Además triglicéridos, magnesio, fósforo, potasio y pruebas hepáticas.',
      dx_diferencial: 'Brote de pancreatitis crónica, hepatitis alcohólica, cetoacidosis alcohólica, úlcera péptica.',
      tx_medico: 'Manejo general. <strong>Intervención breve sobre el alcohol durante el ingreso</strong>: hablar de consumo, riesgos y metas. También ofrecer dejar el tabaco.',
      tx_farmacologico: 'Analgesia igual que en las demás: si el dolor es intenso, opioide sin retraso. Tiamina antes de la glucosa si hay desnutrición. Benzodiacepina si hay abstinencia, con vigilancia si además recibe opioides.',
      criterios_uci: 'Delirio por abstinencia, convulsiones o encefalopatía de Wernicke, además de la falla orgánica.',
      criterios_tips: 'El consejo breve bajó el consumo unos 41 g por semana en estudios de primer nivel. <strong>No esperes al alta para hablarlo</strong>.',
      criterios_trasplante: 'Cita para el tratamiento del alcohol. Buscar mala digestión y diabetes a los 3, 6 y 12 meses.',
      pronostico: 'Si sigue bebiendo, recurre y puede pasar a crónica.',
      algoritmo: ['Descartar cálculos', 'Cuantificar alcohol y tabaco', 'Vigilar abstinencia', 'Tiamina y electrolitos', 'Intervención breve', 'Cita de seguimiento']
    },
    {
      nombre: 'Idiopática y recurrente', color: '#5f6f8f',
      definicion: 'Idiopática: sin causa tras historia, laboratorio, ultrasonido y al menos un estudio avanzado. Recurrente: dos o más episodios, con más de 3 meses de resolución completa entre ellos.',
      fisiopatologia: 'Muchas veces hay microlitiasis o lodo que el ultrasonido no vio. Otras, un tumor, una variante genética o autoinmunidad.',
      epidemiologia: 'Cerca de 18 % queda sin causa al inicio. De 10 a 30 % recurre después de un primer episodio.',
      factores_riesgo: ['Alcohol y tabaco que continúan', 'Vesícula en su lugar', 'Edad mayor de 40 años, por el tumor', 'Inicio antes de los 35 años o familia afectada, por lo genético'],
      clinica: 'Rehacer la historia desde cero: fármacos, familia, pérdida de peso, diabetes nueva, colitis.',
      criterios_dx: 'No llamarla idiopática sin <strong>ultrasonido endoscópico o colangiorresonancia</strong>. El endoscópico acierta más (64 contra 34 %).',
      laboratorio: 'Repetir triglicéridos un mes después, y calcio. IgG4 solo si recurre o si la imagen lo sugiere. Genética (PRSS1, SPINK1, CFTR, CTRC) si recurre, empezó antes de los 35 o hay familia.',
      dx_diferencial: 'Microlitiasis, tumor de páncreas o de la ampolla, autoinmune, crónica temprana, fármacos.',
      tx_medico: '<strong>Más de 40 años sin causa: buscar tumor</strong> con tomografía de cortes finos o resonancia. La guía iberolatinoamericana lo pide desde los 50, o antes si hay riesgo. En la segunda idiopática, si es apto para cirugía, valorar quitar la vesícula.',
      tx_farmacologico: 'Ninguno previene la idiopática. Retirar el fármaco sospechoso si existe alternativa.',
      criterios_uci: 'Las mismas de toda pancreatitis aguda. La recurrencia no la vuelve más benigna.',
      criterios_tips: 'Quitar la vesícula bajó la recurrencia <strong>de 39 a 11 %</strong> en la idiopática estudiada a fondo.',
      criterios_trasplante: 'Ultrasonido endoscópico a las 4 a 6 semanas. Centro con experiencia si vuelve a ocurrir.',
      pronostico: 'Parte de los recurrentes avanza a pancreatitis crónica. Tabaco y alcohol empujan en esa dirección.',
      algoritmo: ['Segundo ultrasonido y triglicéridos', 'Endoscópico o colangiorresonancia', '¿Más de 40 años? Buscar tumor', '¿Joven o familia? Genética', '¿Recurre? IgG4', 'Valorar quitar la vesícula']
    },
    {
      nombre: 'Por triglicéridos altos', color: '#8a6a1f',
      definicion: 'Pancreatitis con triglicéridos mayores de 1000 mg/dL y sin otra causa. Entre 500 y 1000 se sospecha.',
      fisiopatologia: 'La lipasa rompe los triglicéridos y libera ácidos grasos que dañan el páncreas y sus vasos.',
      epidemiologia: 'Explica 4 a 10 % de los casos. En el embarazo pesa más: hasta 56 %.',
      factores_riesgo: ['Diabetes descontrolada', 'Alcohol', 'Embarazo', 'Estrógenos y otros fármacos', 'Trastorno genético de los lípidos'],
      clinica: 'Suero lechoso, xantomas eruptivos y diabetes descontrolada orientan.',
      criterios_dx: 'Triglicéridos mayores de 1000 mg/dL o suero lechoso, <strong>medidos al ingreso</strong>, sin cálculos ni alcohol.',
      laboratorio: 'Triglicéridos, glucosa, gasometría, cetonas, potasio y calcio. Usar lipasa: la amilasa puede salir normal. El sodio puede salir falsamente bajo.',
      dx_diferencial: 'Triglicéridos elevados por el alcohol o por la diabetes, con otra causa de fondo. Cetoacidosis.',
      tx_medico: 'Ayuno inicial, que por sí solo ya los baja. Meta: menos de 1000 mg/dL. La aféresis se reserva para casos extremos (más de 5000 mg/dL) que no responden, y no ha demostrado mejorar el resultado.',
      tx_farmacologico: 'Insulina IV. En los estudios: 0.1 U/kg/h en quien tiene diabetes, y 1 a 2 U/kg <strong>al día</strong> en quien no la tiene, con glucosa y potasio vigilados. Fibrato en cuanto coma. La heparina no se recomienda de rutina.',
      criterios_uci: 'Infusión de insulina sin vigilancia posible en piso, cetoacidosis o falla orgánica.',
      criterios_tips: 'Cuidado con las unidades: <strong>por hora con diabetes, por día sin diabetes</strong>. Confundirlas causa hipoglucemia grave.',
      criterios_trasplante: 'Triglicéridos al mes. La prevención a largo plazo está en el tema Dislipidemias.',
      pronostico: 'La mitad baja de 1000 mg/dL en unas 36 horas con insulina. Recurre si no se corrige la causa.',
      algoritmo: ['Triglicéridos al ingreso', 'Descartar cálculos', 'Ayuno e insulina', 'Glucosa y potasio cada hora', 'Meta: menos de 1000', 'Fibrato al comer']
    },
    {
      nombre: 'Necrosis estéril e infectada', color: '#8c2e3a',
      definicion: 'Tejido muerto en el páncreas o a su alrededor. Puede quedarse estéril o infectarse.',
      fisiopatologia: 'Lo que no se perfunde muere. Las bacterias llegan después, sobre todo desde el intestino.',
      epidemiologia: 'Se infecta en 20 a 40 % de las graves, con mayor frecuencia de la segunda a la cuarta semana.',
      factores_riesgo: ['Falla orgánica temprana', 'Necrosis extensa', 'Nutrición parenteral', 'Catéteres y estancia larga en terapia'],
      clinica: 'Mejoraba y vuelve la fiebre, el dolor o la falla orgánica. En la primera semana, fiebre y leucocitosis suelen ser solo inflamación.',
      criterios_dx: 'Tomografía con contraste después de 72 horas. <strong>Gas en la necrosis</strong> o deterioro clínico bastan para tratar como infectada. No se punciona de rutina.',
      laboratorio: 'Hemocultivos, procalcitonina y proteína C reactiva. Cultivo de todo material drenado.',
      dx_diferencial: 'Colangitis, infección del catéter, neumonía, orina, inflamación sin infección.',
      tx_medico: 'Estéril: soporte y sin antibiótico. Infectada y estable: antibiótico y <strong>esperar 4 semanas</strong> para drenar. Primero drenaje, de preferencia endoscópico; necrosectomía solo si no basta. La cirugía abierta es lo último.',
      tx_farmacologico: 'Que penetre al páncreas: carbapenémico, piperacilina con tazobactam o cefalosporina de tercera más metronidazol. Las quinolonas penetran, pero la WSES las evita por resistencia. <strong>Los aminoglucósidos no penetran.</strong> Sin antifúngico de rutina.',
      criterios_uci: 'Sepsis o falla orgánica. Inestable a pesar del antibiótico: drenaje percutáneo aunque no se cumplan 4 semanas.',
      criterios_tips: 'El antibiótico profiláctico <strong>no evita</strong> que la necrosis se infecte. Solo selecciona gérmenes resistentes y hongos.',
      criterios_trasplante: 'Tomografía a las 2 a 4 semanas del drenaje. Después, buscar mala digestión y diabetes.',
      pronostico: 'Con falla orgánica muere 35 % si hay infección y 20 % si es estéril. Infectada sin falla orgánica: 1.4 %.',
      algoritmo: ['Tomografía si no mejora', '¿Gas o deterioro?', 'No: soporte sin antibiótico', 'Sí: antibiótico que penetre', 'Esperar 4 semanas si está estable', 'Drenar, y necrosectomía si no basta']
    },
    {
      nombre: 'Colecciones y seudoquiste', color: '#3d5a73', figura: 'colecciones',
      definicion: 'Líquido o tejido muerto junto al páncreas. Se nombran por dos datos: si pasaron 4 semanas y si hay necrosis dentro.',
      fisiopatologia: 'Al inicio no tienen pared. Hacia las 4 semanas el cuerpo forma una cápsula, y entonces se pueden drenar con más seguridad.',
      epidemiologia: 'La mayoría desaparece sola. Hasta 40 % de las necrosis encapsuladas se resuelve sin drenaje.',
      factores_riesgo: ['Pancreatitis necrosante', 'Ruptura del conducto pancreático', 'Pancreatitis crónica', 'Tamaño mayor de 5 cm'],
      clinica: 'Muchas no dan síntomas. Alertan dolor que no cede, vómito por obstrucción, ictericia o fiebre.',
      criterios_dx: 'Tomografía con contraste. La resonancia distingue si el contenido es líquido o sólido, y eso decide el drenaje.',
      laboratorio: 'Amilasa en el líquido drenado. Más de 3 veces la del suero sugiere conducto roto. Cultivo si hay sospecha de infección.',
      dx_diferencial: 'Neoplasia quística: sospéchala si <strong>nunca hubo pancreatitis</strong>. Seudoaneurisma, absceso, divertículo duodenal.',
      tx_medico: 'Sin síntomas: observar. Drenar si hay infección que no responde, dolor persistente, obstrucción o compresión de vasos. Vía endoscópica si toca estómago o duodeno. En la crónica, tratar el seudoquiste mayor de 5 cm que no cede en 3 a 6 meses.',
      tx_farmacologico: 'Antibiótico solo con infección. Los análogos de somatostatina no sirven aquí.',
      criterios_uci: 'Baja súbita de hemoglobina, dolor brusco o sangre por la sonda: <strong>seudoaneurisma roto</strong>. Angiotomografía y embolización.',
      criterios_tips: 'Antes de drenar, buscar un seudoaneurisma en la tomografía. Drenarlo sin verlo puede ser mortal.',
      criterios_trasplante: 'Tomografía a las 2 a 4 semanas del drenaje. El stent metálico no se deja olvidado: retirarlo o cambiarlo a tiempo.',
      pronostico: 'Bueno en la mayoría. Los no tratados mayores de 5 cm se complicaron en 41 %.',
      algoritmo: ['¿Hubo pancreatitis?', '¿Más de 4 semanas?', '¿Líquido o sólido?', '¿Síntomas?', 'No: observar', 'Sí: buscar seudoaneurisma y drenar']
    },
    {
      nombre: 'Síndrome compartimental abdominal', color: '#a0522d',
      definicion: 'Presión dentro del abdomen <strong>mayor de 20 mmHg con falla orgánica nueva</strong>. Desde 12 mmHg ya es hipertensión abdominal.',
      fisiopatologia: 'Edema, íleo, colecciones y exceso de líquidos llenan una cavidad que no cede. Se comprimen riñón, intestino y diafragma.',
      epidemiologia: 'En la moderada o grave: hipertensión en 66 % y síndrome compartimental en 38 %.',
      factores_riesgo: ['Reanimación excesiva', 'Íleo', 'Ascitis o colecciones grandes', 'Obesidad'],
      clinica: 'Abdomen tenso, orina que se detiene, presiones altas en el ventilador. La exploración sola no basta para detectarlo.',
      criterios_dx: 'Medir la presión por la sonda vesical en <strong>todo paciente con pancreatitis en terapia intensiva</strong>.',
      laboratorio: 'Creatinina, lactato y gasometría para vigilar órganos. La perfusión abdominal (presión media menos presión abdominal) debe pasar de 60 mmHg.',
      dx_diferencial: 'Choque por falta de volumen, perforación, sangrado retroperitoneal, falla renal de otra causa.',
      tx_medico: 'Por pasos: sedación y analgesia, sonda nasogástrica y rectal, bajar o suspender la nutrición enteral, quitar líquidos. Si hay líquido libre o colección: drenaje percutáneo. Si persiste: descompresión quirúrgica.',
      tx_farmacologico: 'Relajante muscular, procinético, diurético o hemofiltración según el paso. Vasopresor para sostener la perfusión.',
      criterios_uci: 'Siempre es de terapia intensiva. Falla renal o respiratoria que empeora junto con la presión: cirugía sin demora.',
      criterios_tips: '<strong>Más suero no arregla esta oliguria</strong>: la empeora. Medir la presión antes de otro bolo.',
      criterios_trasplante: 'Cierre de la pared y vigilancia de hernias si requirió abdomen abierto.',
      pronostico: 'Mortalidad cercana a 49 %.',
      algoritmo: ['Medir por sonda vesical', '¿Más de 12? Medidas médicas', 'Restringir líquidos', '¿Más de 20 con falla nueva?', 'Drenar líquido', 'Si persiste: descompresión']
    },
    {
      nombre: 'Trombosis esplácnica', color: '#6a4f63',
      definicion: 'Coágulo en la vena esplénica, la porta o la mesentérica superior, vecinas del páncreas inflamado.',
      fisiopatologia: 'Inflamación y sangre lenta. Si se cierra la esplénica, la sangre del bazo busca salida por el estómago: <strong>várices gástricas sin cirrosis</strong>.',
      epidemiologia: 'Más frecuente en la moderada y grave.',
      factores_riesgo: ['Necrosis, sobre todo infectada', 'Alcohol y tabaco', 'Sexo masculino', 'Presión abdominal alta'],
      clinica: 'Casi siempre es un hallazgo de imagen. Con dolor desproporcionado, pensar en la mesentérica. Con sangrado digestivo y bazo grande, en várices gástricas.',
      criterios_dx: 'Trombo en la vena esplénica, la porta o la mesentérica superior. Se ve en la tomografía con contraste que ya se pidió para buscar complicaciones.',
      laboratorio: 'Hemoglobina, plaquetas, creatinina y lactato antes de anticoagular. Estudio de trombofilia después del episodio agudo.',
      dx_diferencial: 'Cirrosis, tumor de páncreas, neoplasia mieloproliferativa.',
      tx_medico: 'La esplénica aislada y estable se puede vigilar. No hay prueba a favor de ligar várices ni de dar betabloqueador para prevenir sangrado en esta forma.',
      tx_farmacologico: 'Valorar anticoagulación si es porta aguda, afecta varios vasos o la esplénica progresa: heparina de bajo peso y después oral, <strong>3 a 6 meses</strong>. Suspender cuando se resuelva, o si no recanaliza y no hay trombofilia.',
      criterios_uci: 'Isquemia intestinal o sangrado por várices gástricas.',
      criterios_tips: 'Várices gástricas aisladas con hígado normal: <strong>mira la vena esplénica</strong> y el páncreas.',
      criterios_trasplante: 'Endoscopia cada 1 a 2 años es razonable si queda hipertensión portal izquierda.',
      pronostico: 'La anticoagulación parece abrir más vasos. No se ha demostrado que cambie la mortalidad.',
      algoritmo: ['Ver venas en la tomografía', '¿Qué vaso y cuántos?', '¿Colección por drenar o sangrado?', 'Anticoagular si se indica', 'Trombofilia después', 'Reevaluar a los 3 a 6 meses']
    },
    {
      nombre: 'Desconexión del conducto', color: '#5f6f8f',
      definicion: 'La necrosis corta el conducto principal. La cola del páncreas sigue produciendo jugo que ya no llega al intestino.',
      fisiopatologia: 'El segmento aislado drena hacia la colección. Por eso vuelve cada vez que se retira el drenaje.',
      epidemiologia: 'Cerca de 25 % de las necrosantes.',
      factores_riesgo: ['Necrosis del cuello o del cuerpo', 'Colección que recurre', 'Fístula que no cierra'],
      clinica: 'Colección que reaparece, drenaje con mucho gasto, ascitis o derrame ricos en amilasa.',
      criterios_dx: 'Colangiorresonancia, mejor con secretina si existe.',
      laboratorio: 'Amilasa del drenaje mayor de 3 veces la del suero: muy sensible, poco específica.',
      dx_diferencial: 'Fístula parcial, estenosis del conducto, colección mal drenada.',
      tx_medico: 'Drenaje endoscópico al estómago con stents de plástico <strong>de largo plazo</strong>. La CPRE sirve en la ruptura parcial, no en la completa. Cirugía si falla.',
      tx_farmacologico: 'Los análogos de somatostatina no tienen papel. Enzimas si hay mala digestión.',
      criterios_uci: 'Colección infectada, sangrado o fístula con desnutrición grave.',
      criterios_tips: 'Antes de retirar un stent, <strong>colangiorresonancia</strong>. Si el conducto está cortado, el de plástico se queda.',
      criterios_trasplante: 'Diabetes y mala digestión. Metal cambiado por plástico a las 4 semanas.',
      pronostico: 'El drenaje endoscópico funciona en 92 %. En un ensayo recurrió 38 % al retirar el stent y ninguno al dejarlo.',
      algoritmo: ['Colección que vuelve', 'Amilasa del líquido', 'Colangiorresonancia', 'Drenaje endoscópico', 'Plástico de largo plazo', 'Cirugía si falla']
    },
    {
      nombre: 'Pancreatitis posterior a CPRE', color: '#8a6a2e',
      definicion: 'Pancreatitis que aparece después de una CPRE. Es su complicación más común.',
      fisiopatologia: 'Manipular la papila y el conducto pancreático causa edema y presión.',
      epidemiologia: 'Va de 1 a 30 %, según el paciente y el procedimiento.',
      factores_riesgo: ['Colédoco de calibre normal', 'Bilirrubina normal', 'CPRE solo diagnóstica', 'Resección de la ampolla o esfinterotomía'],
      clinica: 'Dolor epigástrico nuevo en las horas siguientes. No atribuirlo al aire insuflado sin revisarlo.',
      criterios_dx: 'Los mismos dos de tres criterios. La lipasa alta sin dolor <strong>no es pancreatitis</strong>.',
      laboratorio: 'Lipasa solo si hay dolor. Hemograma y función hepática. Tomografía si se sospecha perforación.',
      dx_diferencial: 'Perforación duodenal, colangitis, sangrado, distensión por aire.',
      tx_medico: 'Evitar la CPRE diagnóstica: usar colangiorresonancia o ultrasonido endoscópico. En el riesgo alto, stent pancreático además del fármaco. Ya instalada, se trata como cualquier otra.',
      tx_farmacologico: '<strong>Indometacina rectal, 100 mg, dosis única</strong>, antes o justo después. La recomendación fuerte es para riesgo alto; la guía la extiende a todos si no hay contraindicación. Ringer lactato alrededor del procedimiento también ayuda.',
      criterios_uci: 'Abdomen rígido, enfisema subcutáneo o choque: perforación. Cirugía de inmediato.',
      criterios_tips: 'Se olvida: en un estudio de más de 30 000 pacientes, <strong>solo un tercio recibió</strong> la profilaxis rectal.',
      criterios_trasplante: 'Anotar el antecedente en el expediente. Cuenta para la siguiente CPRE.',
      pronostico: 'Casi siempre leve. Algunas son graves y pueden matar.',
      algoritmo: ['¿De verdad necesita CPRE?', 'Medir el riesgo', 'Indometacina rectal', 'Ringer lactato', 'Stent si el riesgo es alto', 'Dolor después: lipasa']
    },
    {
      nombre: 'Pancreatitis crónica: diagnóstico y causas', color: '#a8562a',
      definicion: 'Inflamación que continúa y cambia el páncreas por tejido fibroso.',
      fisiopatologia: 'Golpes repetidos dejan cicatriz, cálculos y conductos estrechos. Con los años se pierden las enzimas y la insulina.',
      epidemiologia: 'En Europa, 5 a 10 casos nuevos por 100 000 al año. La supervivencia mediana ronda los 20 años.',
      factores_riesgo: ['Alcohol, con riesgo que crece con la cantidad', 'Tabaco, por sí solo', 'Variantes en PRSS1, SPINK1, CFTR o CTRC', 'Pancreatitis aguda recurrente', 'Autoinmunidad', 'Obstrucción del conducto'],
      clinica: 'El dolor suele ser lo primero. Luego baja de peso, heces grasosas y diabetes. Algunos llegan sin dolor.',
      criterios_dx: 'Imagen con <strong>calcificaciones, conducto irregular o dilatado y atrofia</strong>. Tomografía para calcio, resonancia para conductos y ultrasonido endoscópico para la forma temprana. Una resonancia normal no descarta la leve.',
      laboratorio: 'Elastasa fecal, glucosa en ayuno, HbA1c, calcio y triglicéridos. La lipasa <strong>puede ser normal</strong>. Cloro en sudor si empezó antes de los 20 años o no hay causa.',
      dx_diferencial: '<strong>Cáncer de páncreas</strong>, neoplasia mucinosa del conducto, autoinmune, úlcera péptica, isquemia mesentérica crónica.',
      tx_medico: 'Suspender alcohol y tabaco. Dieta normal con comidas pequeñas y frecuentes, <strong>sin quitar la grasa</strong>. Estenosis del colédoco con ictericia, colangitis o colestasis de más de un mes: stents temporales, o cirugía.',
      tx_farmacologico: 'Enzimas si hay mala digestión, vitamina D si falta, y analgesia escalonada. Los antioxidantes no se recomiendan de rutina en la guía europea.',
      criterios_uci: 'Sangrado por seudoaneurisma, colangitis por estenosis del colédoco o brote agudo con falla orgánica.',
      criterios_tips: 'Dolor que cambia, ictericia o pérdida de peso con buenas enzimas: <strong>descartar cáncer</strong>, no subir analgésicos.',
      criterios_trasplante: 'Cada año: elastasa, glucosa, HbA1c, peso y vitaminas. Densitometría para buscar osteoporosis. No hay tamizaje de cáncer probado.',
      pronostico: 'Dejar el alcohol puede frenar el avance. El riesgo de cáncer es mayor, sobre todo en la forma hereditaria.',
      algoritmo: ['Dolor, peso y heces', 'Tomografía', '¿Dudosa? Resonancia o endoscópico', 'Elastasa, glucosa y HbA1c', 'Causa: alcohol, tabaco, genes', 'Revisión anual']
    },
    {
      nombre: 'Dolor en pancreatitis crónica', color: '#8c2e3a',
      definicion: 'Dolor constante o por brotes. No depende solo de lo que muestra la imagen.',
      fisiopatologia: 'Se suman presión en el conducto, inflamación de los nervios y un sistema nervioso ya sensibilizado.',
      epidemiologia: 'Es el primer síntoma en la mayoría. No es cierto que se «apague» solo en todos los pacientes.',
      factores_riesgo: ['Seguir bebiendo o fumando', 'Cálculos o estenosis del conducto', 'Seudoquiste', 'Uso prolongado de opioides'],
      clinica: 'Medir intensidad, patrón y cuánto limita la vida. Preguntar por ánimo, sueño y consumo.',
      criterios_dx: 'Buscar primero una causa tratable: seudoquiste, obstrucción del duodeno o del colédoco, úlcera, cáncer. <strong>El dolor que empeora se estudia</strong>.',
      laboratorio: 'Sin marcador del dolor. Pedir función hepática, glucosa y elastasa. Tomografía o resonancia si cambió el patrón.',
      dx_diferencial: 'Úlcera péptica, gastroparesia, estreñimiento por opioides, intestino narcótico, neoplasia.',
      tx_medico: 'Dejar alcohol y tabaco. Terapia cognitivo-conductual. Con conducto dilatado u obstruido: litotricia y endoscopia, con respuesta evaluada a las 6 a 8 semanas. <strong>La cirugía alivia mejor y por más tiempo</strong>, sobre todo antes de 3 años.',
      tx_farmacologico: 'Paracetamol. Antiinflamatorio solo por periodos cortos. Pregabalina como apoyo, con mejoría moderada. Si hace falta opioide, tramadol antes que morfina, a la menor dosis y por tiempo limitado. Las enzimas <strong>no son analgésico</strong>.',
      criterios_uci: 'Dolor súbito con hipotensión: sangrado o perforación. Somnolencia con opioide y gabapentinoide: depresión respiratoria.',
      criterios_tips: 'Si el dolor sube cuando sube el opioide, piensa en <strong>intestino narcótico</strong>: el tratamiento es bajarlo.',
      criterios_trasplante: 'Revisar el beneficio del opioide en cada consulta. Si no alivia, retirarlo de forma gradual.',
      pronostico: 'La cirugía alivia a cerca de 80 %. El bloqueo del plexo celiaco, a 55 a 64 % y por tiempo limitado.',
      algoritmo: ['Buscar causa tratable', 'Alcohol y tabaco', 'Paracetamol y pregabalina', '¿Conducto dilatado?', 'Junta: endoscopia o cirugía', 'Opioide: poco y revisado']
    },
    {
      nombre: 'Insuficiencia exocrina', color: '#3f6b52',
      definicion: 'El páncreas no entrega suficientes enzimas y los alimentos no se digieren bien.',
      fisiopatologia: 'Hay mucha reserva: la grasa en heces aparece cuando queda menos de 10 % de la lipasa. Pero las vitaminas A, D, E y K pueden faltar antes.',
      epidemiologia: 'De 20 a 90 % en la crónica, según el tiempo y la causa. De 27 a 35 % después de una aguda.',
      factores_riesgo: ['Pancreatitis crónica', 'Necrosis extensa', 'Alcohol', 'Cáncer de la cabeza del páncreas', 'Cirugía del páncreas o del estómago', 'Fibrosis quística'],
      clinica: 'Heces voluminosas, fétidas y grasosas, gases, distensión, pérdida de peso. <strong>Puede no haber grasa visible.</strong> También mala visión nocturna, equimosis o fracturas.',
      criterios_dx: 'Se juntan tres datos: síntomas, estado nutricional y prueba de función. Con enfermedad del páncreas y heces grasosas claras, basta. La imagen sola no la diagnostica.',
      laboratorio: 'Elastasa menor de 200 µg/g la apoya; más de 500 la descarta. <strong>En heces líquidas sale falsamente baja.</strong> Además vitaminas A, D y E, tiempo de protrombina, zinc, magnesio, B12 y hierro.',
      dx_diferencial: 'Enfermedad celiaca, sobrecrecimiento bacteriano, diarrea por sales biliares, giardiasis, metformina.',
      tx_medico: 'Siempre se trata. Dieta lo más normal posible, sin restringir grasa y sin exceso de fibra. Nutrición con experiencia.',
      tx_farmacologico: 'Enzimas con cubierta entérica: <strong>40 000 a 50 000 unidades de lipasa por comida</strong> y la mitad por colación, repartidas mientras come. Sin respuesta: revisar cómo las toma, duplicar o triplicar, o agregar inhibidor de la bomba.',
      criterios_uci: 'Desnutrición grave con riesgo de síndrome de realimentación, sangrado por falta de vitamina K o calcio bajo con espasmos.',
      criterios_tips: 'Antes de subir la dosis, confirma que las toma <strong>con la comida y en cada comida</strong>.',
      criterios_trasplante: 'Peso, síntomas y vitaminas cada 6 meses. Densitometría cada 2 años. Tras una aguda, repetir la prueba: puede recuperarse.',
      pronostico: 'Con enzimas mejoran digestión, peso y calidad de vida. En la crónica suele ser de por vida.',
      algoritmo: ['¿Enfermedad del páncreas?', 'Síntomas, peso y vitaminas', 'Elastasa en heces formadas', 'Enzimas con cada comida', '¿Sin respuesta? Revisar la toma', 'Subir dosis o inhibidor de bomba']
    },
    {
      nombre: 'Diabetes pancreatogénica', color: '#3d5a73',
      definicion: 'Diabetes por daño del páncreas. También se llama tipo 3c.',
      fisiopatologia: 'No solo falta insulina: <strong>también falta glucagón</strong>. Sin ese freno, la hipoglucemia es más fácil y más profunda.',
      epidemiologia: 'De 5 a más de 80 % en la crónica, según los años y la causa. Tras una aguda aumenta con el tiempo.',
      factores_riesgo: ['Más años de enfermedad', 'Calcificaciones', 'Tabaco', 'Cirugía, sobre todo pancreatectomía distal', 'Necrosis extensa'],
      clinica: 'Glucosa que sube y baja sin explicación, con pérdida de peso y heces grasosas.',
      criterios_dx: 'Glucosa en ayuno de 126 mg/dL o más, o HbA1c de 6.5 % o más, con enfermedad del páncreas. <strong>Una HbA1c normal no la descarta</strong>: confirmar con glucosa en ayuno.',
      laboratorio: 'Glucosa en ayuno y HbA1c cada año. Elastasa fecal al diagnóstico. Anticuerpos contra la célula beta si hay duda con la tipo 1.',
      dx_diferencial: 'Diabetes tipo 2 en alguien con pancreatitis, tipo 1, y <strong>cáncer de páncreas</strong> si es nueva con pérdida de peso.',
      tx_medico: 'Metas prudentes, comidas regulares, sin alcohol. Enseñar a reconocer la hipoglucemia y a tratarla.',
      tx_farmacologico: 'Leve y sin desnutrición: metformina, salvo consumo activo de alcohol. Con desnutrición o mal control: insulina. Evitar sulfonilurea. Evitar inhibidor de SGLT2 por el riesgo de cetoacidosis con glucosa casi normal. Dar enzimas si hacen falta.',
      criterios_uci: 'Cetoacidosis o hipoglucemia con convulsión o coma.',
      criterios_tips: 'Hasta 25 % tiene diabetes muy inestable. <strong>Corregir la digestión ayuda a estabilizar la glucosa</strong>.',
      criterios_trasplante: 'Retina, riñón y nervios, como en las demás diabetes. HbA1c con glucosa en ayuno cada año.',
      pronostico: 'Daña vasos pequeños con frecuencia similar a otras diabetes. La hipoglucemia grave es el riesgo propio.',
      algoritmo: ['Glucosa y HbA1c cada año', '¿Nueva con pérdida de peso? Cáncer', '¿Leve? Metformina', '¿Desnutrido? Insulina', 'Enzimas si faltan', 'Plan para hipoglucemia']
    },
    {
      nombre: 'Pancreatitis autoinmune', color: '#6a4f63',
      definicion: 'Inflamación por el sistema inmune. <strong>Tipo 1:</strong> parte de la enfermedad por IgG4. <strong>Tipo 2:</strong> limitada al páncreas. <strong>Tipo 3:</strong> por inmunoterapia contra el cáncer.',
      fisiopatologia: 'Tipo 1: linfocitos y plasmocitos con IgG4 infiltran y forman fibrosis. Tipo 2: neutrófilos dañan los conductos. Tipo 3: linfocitos CD8 liberados del freno.',
      epidemiologia: 'Rara. Tipo 1: hombres alrededor de los 60 años. Tipo 2: más jóvenes, sin diferencia por sexo.',
      factores_riesgo: ['Enfermedad por IgG4 en otro órgano', 'Colitis ulcerativa, en el tipo 2', 'Inmunoterapia contra el cáncer, en el tipo 3'],
      clinica: 'Tipo 1: <strong>ictericia sin dolor</strong>, que imita al cáncer. Tipo 2: dolor y pancreatitis aguda. Tipo 3: dos de cada tres no tienen síntomas.',
      criterios_dx: 'Se combinan cinco datos: imagen, IgG4, otros órganos, histología y respuesta a esteroide. Imagen típica: páncreas grande «en salchicha» con halo.',
      laboratorio: 'IgG4 mayor de 135 a 140 mg/dL apoya el tipo 1. Sensibilidad de 64 % y especificidad de 93 %: <strong>ni confirma ni descarta sola</strong>. En el tipo 2 es normal.',
      dx_diferencial: '<strong>Cáncer de páncreas</strong> y colangiocarcinoma. El conducto muy dilatado por arriba de la estenosis favorece al cáncer.',
      tx_medico: 'Tratar si hay síntomas, ictericia, masa persistente u otro órgano afectado. Algunos se resuelven solos. Descartar cáncer con biopsia antes de dar esteroide. Tipo 3: suspender la inmunoterapia.',
      tx_farmacologico: 'Prednisona 0.6 a 0.8 mg/kg al día (30 a 40 mg) por un mes. Después bajar 5 mg por semana hasta 2.5 a 5 mg al día. Si falla o recae en tipo 1: rituximab, o un ahorrador de esteroide.',
      criterios_uci: 'Colangitis, o insuficiencia suprarrenal al bajar el esteroide.',
      criterios_tips: 'Revisar a las 2 a 4 semanas. <strong>Si no responde al esteroide, vuelve a pensar en cáncer.</strong>',
      criterios_trasplante: 'Glucosa, IgG4, función hepática e imagen. Buscar daño en vías biliares, riñón, glándulas salivales y retroperitoneo.',
      pronostico: 'Hasta 90 % entra en remisión. El tipo 1 recae con frecuencia (30 a 60 %) y el tipo 2 poco.',
      algoritmo: ['Ictericia o masa', 'Imagen e IgG4', 'Biopsia: descartar cáncer', 'Prednisona', 'Revisar a las 2 a 4 semanas', '¿Recae? Rituximab']
    }
  ],
  seguimiento_intrahospitalario: {
    monitorizacion: [
      'Signos, diuresis y saturación cada 4 a 6 horas el primer día',
      'BUN, hematocrito y creatinina en las primeras 6 a 8 horas, y luego cada día',
      'Dolor con escala de 0 a 10 y respuesta al analgésico',
      'Tolerancia a la dieta. No esperar a que baje la lipasa',
      'Datos de sobrecarga: oxígeno, edema, crepitantes',
      'Presión abdominal si está en terapia intensiva',
      'Fiebre después de la primera semana: buscar necrosis infectada'
    ],
    criterios_uci_general: 'Falla orgánica que no responde o dura más de 48 horas, necrosis infectada con sepsis, síndrome compartimental y sangrado por seudoaneurisma.',
    criterios_tips_general: 'Gastroenterología y cirugía si hay colangitis, colección con síntomas o necrosis. Centro con endoscopia avanzada si requiere drenaje.',
    criterios_trasplante_general: 'Al alta: causa anotada, vesícula resuelta o con fecha, plan para alcohol y tabaco, y cita para buscar mala digestión y diabetes.',
    prevencion: '<strong>Vesícula en el mismo ingreso si fue leve y biliar.</strong> <strong>Intervención breve sobre alcohol y tabaco.</strong> <strong>Indometacina rectal en la CPRE.</strong> <strong>Triglicéridos controlados.</strong>'
  }
};

export const compCites = {
  'Pancreatitis aguda: diagnóstico y causa': { definicion: [2], fisiopatologia: [2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [2, 3], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [2], pronostico: [1, 2] },
  'Gravedad y falla orgánica': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [1], pronostico: [2] },
  'Pancreatitis biliar': { definicion: [1], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [2], tx_medico: [1, 2], tx_farmacologico: [2], criterios_tips: [1], criterios_trasplante: [1, 2], pronostico: [2] },
  'Pancreatitis alcohólica': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [5], tx_farmacologico: [2, 3], criterios_tips: [5], criterios_trasplante: [2], pronostico: [1] },
  'Idiopática y recurrente': { definicion: [2], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1, 2], pronostico: [1, 2] },
  'Por triglicéridos altos': { definicion: [2], fisiopatologia: [2], epidemiologia: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [2], criterios_trasplante: [1], pronostico: [2] },
  'Necrosis estéril e infectada': { definicion: [1], fisiopatologia: [1, 4], epidemiologia: [4], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1, 2], laboratorio: [2, 4], tx_medico: [1, 2], tx_farmacologico: [2, 4], criterios_uci: [2], criterios_tips: [1, 2], criterios_trasplante: [2], pronostico: [4] },
  'Colecciones y seudoquiste': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 6], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [6], tx_medico: [2, 6], tx_farmacologico: [2], criterios_uci: [6], criterios_tips: [6], criterios_trasplante: [2], pronostico: [2, 6] },
  'Síndrome compartimental abdominal': { definicion: [2], fisiopatologia: [2, 4], epidemiologia: [2], factores_riesgo: [2, 4], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], pronostico: [2] },
  'Trombosis esplácnica': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_trasplante: [2], pronostico: [2] },
  'Desconexión del conducto': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2] },
  'Pancreatitis posterior a CPRE': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1] },
  'Pancreatitis crónica: diagnóstico y causas': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [2, 6], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6], tx_farmacologico: [6], criterios_uci: [6], criterios_trasplante: [6], pronostico: [6] },
  'Dolor en pancreatitis crónica': { definicion: [6], fisiopatologia: [6, 9], epidemiologia: [6], factores_riesgo: [6, 9], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6, 9], tx_farmacologico: [6, 9], criterios_tips: [6], criterios_trasplante: [6], pronostico: [6, 9] },
  'Insuficiencia exocrina': { definicion: [7], fisiopatologia: [6], epidemiologia: [7], factores_riesgo: [7], clinica: [6, 7], criterios_dx: [7], laboratorio: [6, 7], tx_medico: [6, 7], tx_farmacologico: [6, 7], criterios_tips: [7], criterios_trasplante: [7], pronostico: [7] },
  'Diabetes pancreatogénica': { definicion: [6], fisiopatologia: [6], epidemiologia: [2, 6], factores_riesgo: [2, 6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], criterios_uci: [6], criterios_tips: [6], criterios_trasplante: [6], pronostico: [6] },
  'Pancreatitis autoinmune': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [2, 8], dx_diferencial: [8], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Fiebre e ictericia con pancreatitis', p: 'Colangitis', desc: 'Antibiótico y CPRE en 24 horas.' },
  { s: 'BUN que sube a pesar del suero', p: 'Curso grave', desc: 'Buscar hipovolemia y falla orgánica.' },
  { s: 'Abdomen tenso y sin orina', p: 'Síndrome compartimental', desc: 'Medir la presión por la sonda.' },
  { s: 'Fiebre nueva en la tercera semana', p: 'Necrosis infectada', desc: 'Tomografía: buscar gas.' },
  { s: 'Suero lechoso y glucosa muy alta', p: 'Triglicéridos', desc: 'Medirlos al ingreso.' },
  { s: 'Hemoglobina que cae con un seudoquiste', p: 'Seudoaneurisma', desc: 'Angiotomografía y embolización.' },
  { s: 'Ictericia sin dolor y páncreas grande', p: 'Autoinmune o cáncer', desc: 'IgG4 y biopsia.' },
  { s: 'Heces que flotan y pérdida de peso', p: 'Insuficiencia exocrina', desc: 'Elastasa y enzimas con la comida.' }
];

export const escalaRefs = {
  'Gravedad de la pancreatitis aguda (calculadora disponible)': [1, 2, 4],
  'BISAP y SRIS al ingreso (calculadora disponible)': [2, 4],
  'Líquidos en las primeras horas (calculadora disponible)': [1, 2],
  'Elastasa fecal y enzimas (calculadora disponible)': [6, 7]
};
export const escalaCalc = {
  'Gravedad de la pancreatitis aguda (calculadora disponible)': 'gravedadAtlanta',
  'BISAP y SRIS al ingreso (calculadora disponible)': 'bisapPA',
  'Líquidos en las primeras horas (calculadora disponible)': 'liquidosPA',
  'Elastasa fecal y enzimas (calculadora disponible)': 'enzimasPan'
};

export const compGroups = [
  { title: 'Aguda: los primeros días', items: ['Pancreatitis aguda: diagnóstico y causa', 'Gravedad y falla orgánica'] },
  { title: 'Aguda: según la causa', items: ['Pancreatitis biliar', 'Pancreatitis alcohólica', 'Idiopática y recurrente', 'Por triglicéridos altos', 'Pancreatitis posterior a CPRE'] },
  { title: 'Aguda: complicaciones', items: ['Necrosis estéril e infectada', 'Colecciones y seudoquiste', 'Síndrome compartimental abdominal', 'Trombosis esplácnica', 'Desconexión del conducto'] },
  { title: 'Crónica', items: ['Pancreatitis crónica: diagnóstico y causas', 'Dolor en pancreatitis crónica', 'Insuficiencia exocrina', 'Diabetes pancreatogénica'] },
  { title: 'Autoinmune', items: ['Pancreatitis autoinmune'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cinco grupos. Si solo hay tiempo para tres: «Pancreatitis aguda: diagnóstico y causa», «Gravedad y falla orgánica» y «Pancreatitis biliar». Los triglicéridos a largo plazo están en Dislipidemias, y los criterios de colangitis en Abdomen agudo.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Con dolor típico y lipasa alta ya tienes el diagnóstico. Lo siguiente es la causa: ultrasonido, triglicéridos y calcio en todos.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Ordenar el problema' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Pancreatitis', color: '#a8562a', target: 'definicion' },
  branches: [
    { title: '¿Es aguda?', sub: 'Dos de tres criterios', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: '¿Colangitis?', sub: 'CPRE en 24 horas', color: '#3f6b52', target: 'complicaciones' },
      { title: '¿Falla orgánica?', sub: 'Contar 48 horas', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: '¿No mejora?', sub: 'Tomografía', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Necrosis o colección', sub: 'Esperar 4 semanas', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Abdomen tenso', sub: 'Medir la presión', color: '#a0522d', target: 'complicaciones' }
    ] },
    { title: '¿Es crónica?', sub: 'Dolor, heces, diabetes', color: '#6a4f63', target: 'seguimiento', leaves: [
      { title: 'Enzimas y glucosa', sub: 'Sin alcohol', color: '#6a4f63', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 6], laboratorio: [1, 2, 7], no_invasivos: [1, 2, 6], imagen: [1, 2, 6] };
export const clasificacionCite = [1, 2, 4];
export const seguimientoCite = [1, 2, 5];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const T = (x, y, s, t, peso = 400, ancla = 'middle') => `<text x="${x}" y="${y}" text-anchor="${ancla}" font-size="${s}" font-weight="${peso}" fill="var(--ink)">${t}</text>`;
const caja = (x, y, w, h, color, op = 0.28) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-width="2"/>`;
const flecha = (x, y1, y2, color) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 8}" stroke="${color}" stroke-width="3"/><path d="M${x - 8} ${y2 - 10} L${x + 8} ${y2 - 10} L${x} ${y2} Z" fill="${color}"/>`;
const paso = (i, hora, titulo, l1, color) => {
  const y = 8 + i * 88;
  return caja(8, y, 464, 66, color) + T(56, y + 39, 16, hora, 700) + `<line x1="104" y1="${y + 10}" x2="104" y2="${y + 56}" stroke="${color}" stroke-width="2"/>` +
    T(116, y + 28, 15.5, titulo, 700, 'start') + T(116, y + 51, 13.5, l1, 400, 'start') + (i < 3 ? flecha(240, y + 68, y + 87, color) : '');
};
// Colección: óvalo con o sin pared (borde punteado o grueso) y con o sin restos sólidos.
const RESTOS = [[-34, -6, 11], [-6, 9, 14], [26, -8, 10], [38, 12, 7]];
const coleccion = (x, y, pared, necrosis, color) =>
  `<ellipse cx="${x}" cy="${y}" rx="66" ry="34" fill="${color}" fill-opacity="0.25" stroke="${color}" stroke-width="${pared ? 6 : 2}"${pared ? '' : ' stroke-dasharray="6 6"'}/>` +
  (necrosis ? RESTOS.map(([a, b, r]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="${ROJO}" fill-opacity="0.75"/>`).join('') : '');
export const figuras = {
  'ruta-72': {
    titulo: 'Las primeras 72 horas',
    fuente: 'ACG 2024 e iLATAM-AP 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 376" role="img" aria-labelledby="pan-r-title pan-r-desc">
      <title id="pan-r-title">Qué hacer en las primeras 72 horas de una pancreatitis aguda</title>
      <desc id="pan-r-desc">Al ingreso: Ringer lactato a 1.5 mililitros por kilo por hora, analgesia y buscar la causa. A las 6 horas: repetir BUN y hematocrito y ajustar líquidos. De 24 a 48 horas: comer, y CPRE en las primeras 24 horas solo si hay colangitis. A las 72 horas: tomografía solo si no mejora.</desc>
      ${paso(0, 'Ingreso', 'Líquidos, analgesia y causa', 'Ringer 1.5 mL/kg/h. Ultrasonido y triglicéridos', AZUL)}
      ${paso(1, '6 h', 'Repetir BUN y hematocrito', '¿Suben? ¿Hay SRIS o falla orgánica?', AMBAR)}
      ${paso(2, '24 a 48 h', 'Comer', 'CPRE antes de 24 h, solo si hay colangitis', VERDE)}
      ${paso(3, '72 h', '¿No mejora? Tomografía', '¿Leve y biliar? Quitar la vesícula', ROJO)}
      ${T(240, 364, 14, 'Sin antibiótico profiláctico y sin repetir la lipasa', 700)}
    </svg>`
  },
  'colecciones': {
    titulo: 'Cómo se llama cada colección',
    fuente: 'iLATAM-AP 2026, con la clasificación de Atlanta revisada (dibujo propio).',
    html: `<svg viewBox="0 0 480 386" role="img" aria-labelledby="pan-c-title pan-c-desc">
      <title id="pan-c-title">Colecciones pancreáticas según el tiempo y el contenido</title>
      <desc id="pan-c-desc">Antes de 4 semanas, sin pared: solo líquido es colección líquida aguda, y con necrosis es colección necrótica aguda. Después de 4 semanas, con pared: solo líquido es seudoquiste, y con necrosis es necrosis encapsulada. Se drena mejor cuando ya tiene pared.</desc>
      ${T(126, 24, 15.5, 'Antes de 4 semanas', 700)}${T(354, 24, 15.5, 'Después de 4 semanas', 700)}
      ${T(126, 44, 13.5, 'sin pared')}${T(354, 44, 13.5, 'con pared')}
      ${caja(8, 56, 228, 132, AZUL, 0.08)}${caja(244, 56, 228, 132, AZUL, 0.08)}
      ${caja(8, 198, 228, 132, ROJO, 0.08)}${caja(244, 198, 228, 132, ROJO, 0.08)}
      ${coleccion(122, 104, false, false, AZUL)}${coleccion(358, 104, true, false, AZUL)}
      ${coleccion(122, 246, false, true, AMBAR)}${coleccion(358, 246, true, true, AMBAR)}
      ${T(122, 168, 14, 'Colección líquida aguda', 600)}${T(358, 168, 14, 'Seudoquiste', 600)}
      ${T(122, 310, 14, 'Colección necrótica aguda', 600)}${T(358, 310, 14, 'Necrosis encapsulada', 600)}
      ${T(240, 352, 13.5, 'Arriba: solo líquido. Abajo: con tejido muerto (rojo)')}
      ${T(240, 375, 14, 'Con pared se drena con más seguridad', 700)}
    </svg>`
  }
};
