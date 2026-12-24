// topics/enfermedad-diverticular/content.js - Enfermedad diverticular del colon: diverticulosis, diverticulitis y sus complicaciones.
// Fuentes, leídas completas (los números son los de bibliografia[]):
//   [1] Peery 2026, guía ACG: solo consulta externa. Tabla 1 (definiciones), tabla 4 (riesgos), tabla 6 (antibiótico sí o no y dosis orales).
//   [2] Sartelli 2020, guía WSES: urgencias, absceso, gas libre, peritonitis, colon derecho e inmunosupresión.
//   [3] Kruis 2022, guía alemana, parte I: imagen, colonoscopia, fístula y clasificación CDD. [4] Parte II: tratamiento y cirugía.
//   [5] Sartelli 2021, vías clínicas de infección intraabdominal: dosis intravenosas y duración.
//   [6] Sengupta 2023, ACG: hemorragia digestiva baja (la misma que usa hemorragia-digestiva).
// Discrepancias que el tema dice en voz alta o resuelve así:
//   - Flemón: [1] lo cuenta como complicada; [4] y los ensayos sin antibiótico lo tratan como no complicada. Se dice en la clasificación.
//   - Absceso: el corte para drenar es de 4 a 5 cm en [2] y de 3 cm en [4].
//   - Colonoscopia: esperar 6 a 8 semanas en [1]; 4 a 6 semanas tras un absceso en [2]. Se usa [1], más nueva y más cauta.
//   - Aspirina: [1] la asocia con un riesgo algo mayor de diverticulitis; [4], no. Se conserva si hay indicación cardiovascular.
//   - Mesalazina: no previene recurrencias ([1] y [4]); [4] la admite como opción en la forma sintomática sin inflamación y en la colitis segmentaria.
//   - Hemorragia: colonoscopia en 12 a 24 h en [3]; [6], posterior, no pide urgencia.

export const meta = {
  id: 'enfermedad-diverticular',
  titulo: 'Enfermedad diverticular del colon',
  accent: '#6b5a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Un <strong>divertículo</strong> del colon es una bolsa de mucosa y submucosa que sale por un punto débil del músculo, justo donde entra una arteria. Tener divertículos sin síntomas es <strong>diverticulosis</strong>: es muy frecuente con la edad y no es una enfermedad.</p>
<p style="margin:0 0 14px;">Hay <strong>enfermedad diverticular</strong> cuando aparecen síntomas, inflamación o sangrado. La <strong>diverticulitis</strong> es la inflamación de un divertículo y del tejido que lo rodea. Es <strong>no complicada</strong> si se queda en la pared y la grasa vecina, y <strong>complicada</strong> si hay absceso, perforación, fístula o estenosis.</p>
<p style="margin:0;">Tres ideas viejas ya no se sostienen. No todos necesitan <strong>antibiótico</strong>. No hay que prohibir las <strong>nueces ni las semillas</strong>. Y el <strong>número de episodios</strong> no decide la cirugía: el riesgo de perforación es mayor en el primero.</p>`;
export const definicionCite = [1, 3, 4];

export const bibliografia = [
  'Peery AF, Strate LL, Stollman N, Mankaney G, Chang JW, Grover S. ACG clinical guideline: colonic diverticulitis. Am J Gastroenterol. 2026;121:1549-1561. doi:10.14309/ajg.0000000000004047',
  'Sartelli M, Weber DG, Kluger Y, Ansaloni L, Coccolini F, Abu-Zidan F, et al. 2020 update of the WSES guidelines for the management of acute colonic diverticulitis in the emergency setting. World J Emerg Surg. 2020;15(1):32. doi:10.1186/s13017-020-00313-4',
  'Kruis W, Germer CT, Böhm S, Dumoulin FL, Frieling T, Hampe J, et al. German guideline diverticular disease/diverticulitis: part I: methods, pathogenesis, epidemiology, clinical characteristics (definitions), natural course, diagnosis and classification. United European Gastroenterol J. 2022;10(9):923-939. doi:10.1002/ueg2.12309',
  'Kruis W, Germer CT, Böhm S, Dumoulin FL, Frieling T, Hampe J, et al. German guideline diverticular disease/diverticulitis: part II: conservative, interventional and surgical management. United European Gastroenterol J. 2022;10(9):940-957. doi:10.1002/ueg2.12313',
  'Sartelli M, Coccolini F, Kluger Y, Agastra E, Abu-Zidan FM, Abbas AES, et al. WSES/GAIS/SIS-E/WSIS/AAST global clinical pathways for patients with intra-abdominal infections. World J Emerg Surg. 2021;16(1):49. doi:10.1186/s13017-021-00387-8',
  'Sengupta N, Feuerstein JD, Jairath V, Shergill AK, Strate LL, Wong RJ, et al. Management of patients with acute lower gastrointestinal bleeding: an updated ACG guideline. Am J Gastroenterol. 2023;118(2):208-231. doi:10.14309/ajg.0000000000002130'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Orienta a no complicada',
      tituloB: 'Orienta a complicada',
      compensada: 'Dolor en la fosa ilíaca izquierda de horas o días, que empeora al moverse, con febrícula y sin vómito. Tolera líquidos y el abdomen es blando fuera de la zona dolorosa. Preguntar por episodios previos, antiinflamatorios, corticoides y la última colonoscopia.',
      descompensada: 'Dolor en todo el abdomen, rigidez, taquicardia, hipotensión o vómito que no cede: pensar en perforación. Fiebre que persiste: absceso. Aire o heces en la orina: fístula. En quien toma corticoides el abdomen puede verse tranquilo con una perforación.'
    },
    laboratorio: [
      { prueba: 'Proteína C reactiva (PCR)', utilidad: 'Es el marcador que mejor separa la forma leve de la grave. Tarda de 6 a 8 horas en subir y llega al máximo a las 48: un valor bajo muy temprano no descarta nada.' },
      { prueba: 'Biometría hemática', utilidad: 'La leucocitosis apoya la infección, pero no distingue si hay perforación.' },
      { prueba: 'Examen general de orina', utilidad: 'Descarta infección urinaria o litiasis. Si hay bacterias una y otra vez, pensar en una fístula a la vejiga.' },
      { prueba: 'Creatinina y electrolitos', utilidad: 'Antes del contraste y para ajustar el antibiótico.' },
      { prueba: 'Prueba de embarazo', utilidad: 'En toda mujer en edad fértil con dolor abdominal bajo, antes de la tomografía.' },
      { prueba: 'Lactato y hemocultivos', utilidad: 'Si hay sepsis o peritonitis.' },
      { prueba: 'Calprotectina fecal', utilidad: 'Opcional, para separar el dolor funcional de una inflamación cuando los síntomas son crónicos.' }
    ],
    no_invasivos: [
      { metodo: 'Tríada clínica (calculadora disponible)', interpretacion: 'Dolor a la palpación solo en la fosa ilíaca izquierda, PCR mayor de 50 mg/L y ausencia de vómito. Con las tres, 97 % tenía diverticulitis. Pero solo 1 de cada 4 sospechosos las reúne.', cutoff: 'Las 3 presentes: diagnóstico muy probable. Si falta alguna, casi la mitad no la tenía' },
      { metodo: 'PCR como aviso de gravedad', interpretacion: 'Por encima de 150 mg/L sube la probabilidad de una forma complicada: tomografía siempre. Por debajo no la descarta.', cutoff: '>150 mg/L' }
    ],
    imagen: [
      { modalidad: 'Tomografía de abdomen con contraste', hallazgos: 'Primera elección, sobre todo en el primer episodio. Muestra pared engrosada, grasa inflamada, absceso, gas y líquido, y descarta otras causas. Sensibilidad de 95 % y especificidad de 96 %.' },
      { modalidad: 'Ultrasonido', hallazgos: 'Buena primera prueba en manos expertas (90 % y 90 %). Si es negativo o dudoso, tomografía. Ve mal el gas libre, los abscesos profundos y al paciente con obesidad.' },
      { modalidad: 'Resonancia', hallazgos: 'En casos escogidos, como el embarazo. Ve mal las burbujas pequeñas de gas.' },
      { modalidad: 'Colonoscopia', hallazgos: 'No se usa para diagnosticar el episodio agudo. Después sí, en quien la necesita: 6 a 8 semanas más tarde.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La tomografía decide el estadio y el estadio decide el tratamiento. La pregunta clave es si la infección <strong>salió del colon</strong>. Las clasificaciones difieren en un punto: la inflamación de la grasa vecina (flemón) cuenta como complicada en la guía estadounidense y como no complicada en la alemana y en los ensayos que evitaron el antibiótico.',
    escalas: [
      { nombre: 'WSES por tomografía (calculadora disponible)', componentes: 'Absceso · gas · líquido libre', formula: '0: pared engrosada y grasa inflamada. 1A: gas o poco líquido junto al colon (a 5 cm o menos). 1B: absceso de hasta 4 cm. 2A: absceso mayor de 4 cm. 2B: gas a más de 5 cm. 3: líquido difuso sin gas distante. 4: líquido difuso con gas distante.', interpretacion: '0 es no complicada. En 1A y 1B, antibiótico. En 2A, antibiótico y drenaje. En 2B, cirujano y vigilancia estrecha. En 3 y 4, cirugía urgente.' },
      { nombre: 'Hinchey modificada', componentes: 'Localización del absceso · tipo de peritonitis', formula: '0: diverticulitis leve. Ia: inflamación o flemón junto al colon. Ib: absceso pericólico o del mesocolon. II: absceso pélvico, intraabdominal o retroperitoneal. III: peritonitis purulenta. IV: peritonitis fecal.', interpretacion: 'De 0 a I suele bastar el tratamiento sin cirugía. Los demás suelen requerir drenaje o cirugía.' },
      { nombre: 'Clasificación alemana (CDD)', componentes: 'Toda la enfermedad, no solo el episodio agudo', formula: 'Tipo 0: diverticulosis. 1a y 1b: no complicada, sin y con flemón. 2a: absceso de hasta 3 cm. 2b: absceso mayor de 3 cm. 2c: perforación libre. 3a: síntomas persistentes. 3b: recurrente sin complicaciones. 3c: recurrente con estenosis o fístula. 4: hemorragia.', interpretacion: 'Es la única que incluye la enfermedad crónica y el sangrado.' },
      { nombre: '¿Necesita antibiótico e ingreso? (calculadora disponible)', componentes: 'Estado general · defensas · vía oral · apoyo en casa', formula: 'Sin antibiótico solo si se cumplen todos los criterios de bajo riesgo.', interpretacion: 'Se aplica después de que la imagen descarte una complicación.' },
      { nombre: 'Después del episodio (calculadora disponible)', componentes: 'Tipo de episodio · tamizaje de cáncer · calidad de vida', formula: 'Decide la colonoscopia y si conviene enviar a cirugía.', interpretacion: 'Colonoscopia tras toda forma complicada. En la no complicada, si hay síntomas de alarma o el tamizaje no está al día.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Diverticulosis asintomática', color: '#3f6b52',
      definicion: 'Divertículos hallados en una colonoscopia o una tomografía, sin síntomas. No es una enfermedad y no se trata.',
      fisiopatologia: 'La mucosa se hernia por el orificio de la arteria recta. Contribuyen la edad, los cambios del tejido conectivo, los nervios y el músculo del colon, y la genética. El estreñimiento ya no se considera la causa.',
      epidemiologia: 'Muy frecuente en adultos mayores de países occidentales, y en aumento en jóvenes. Solo de 1 a 4 % tendrá diverticulitis en 7 años.',
      factores_riesgo: ['Edad', 'Predisposición genética', 'Carne roja y poca fibra', 'Obesidad, sobre todo abdominal', 'Tabaquismo', 'Sedentarismo', 'Alcohol en exceso', 'Antiinflamatorios, corticoides y opioides'],
      clinica: 'Ninguna. Si hay dolor, buscar otra causa antes de culpar a los divertículos.',
      criterios_dx: 'Divertículos en la imagen o la colonoscopia, sin dolor, inflamación ni sangrado.',
      dx_diferencial: 'Síndrome de intestino irritable, cuando hay dolor y los divertículos son un hallazgo casual.',
      tx_medico: 'Explicar que es benigno. Fibra de los alimentos, 30 g al día o más, ejercicio, peso saludable y no fumar. No prohibir nueces, maíz, palomitas ni semillas.',
      tx_farmacologico: 'Ninguno. No dar mesalazina, rifaximina ni probióticos para prevenir.',
      criterios_tips: 'Un estilo de vida sano se asocia con cerca de la mitad del riesgo de diverticulitis, también en quien tiene predisposición genética.',
      criterios_trasplante: 'No requiere vigilancia. La colonoscopia sigue el calendario del tamizaje de cáncer.',
      pronostico: 'Excelente: la mayoría nunca tendrá síntomas.',
      algoritmo: ['Hallazgo casual', '¿Dolor, fiebre o sangrado? No', 'Explicar que no es una enfermedad', 'Fibra, ejercicio, peso y tabaco', 'Tamizaje de cáncer según la edad']
    },
    {
      nombre: 'Sospecha de diverticulitis aguda', color: '#6b5a2e',
      definicion: 'Dolor abdominal bajo agudo en quien puede tener un divertículo inflamado. La clínica sola se equivoca con frecuencia.',
      fisiopatologia: 'La inflamación empieza en el divertículo y se extiende a la pared y a la grasa. Si se perfora, el resultado depende de si el cuerpo logra contener la fuga.',
      epidemiologia: 'Hasta 1 de cada 5 pacientes tiene menos de 50 años: la edad no la descarta.',
      factores_riesgo: ['Episodio previo', 'Mayor edad', 'Obesidad', 'Tabaquismo', 'Antiinflamatorios no esteroideos', 'Corticoides y opioides'],
      clinica: 'Dolor en la fosa ilíaca izquierda que empeora con el movimiento, febrícula y cambios del hábito intestinal. El vómito es poco habitual. El dolor puede ser derecho o suprapúbico.',
      criterios_dx: 'Se confirma con imagen: divertículos, pared engrosada y grasa inflamada. La tríada clínica (dolor solo en la fosa ilíaca izquierda, PCR mayor de 50 mg/L y sin vómito) la hace muy probable, pero no mide la gravedad.',
      laboratorio: 'Biometría, PCR y examen de orina en todos. PCR mayor de 150 mg/L: tomografía siempre. Si el dolor empezó hace menos de 48 horas, repetir la PCR.',
      imagen: 'Tomografía con contraste. Como alternativa, ultrasonido por un experto, y tomografía si no aclara.',
      dx_diferencial: 'Cáncer de colon, apendicitis, cólico renal, infección urinaria, embarazo ectópico, torsión de ovario, enfermedad pélvica inflamatoria, colitis isquémica, enfermedad inflamatoria intestinal y aneurisma aórtico roto.',
      tx_medico: 'Analgesia desde el inicio: no enmascara el diagnóstico. Líquidos por la vía que tolere. Decidir el lugar de atención después de la imagen.',
      tx_farmacologico: 'Paracetamol para el dolor. Evitar los antiinflamatorios no esteroideos. No iniciar un antibiótico por reflejo en el paciente estable: primero la imagen. Con sepsis o peritonitis se inicia de inmediato.',
      criterios_uci: 'Peritonitis, hipotensión o lactato alto: cirujano y antibiótico sin esperar el informe.',
      criterios_tips: 'Sin tomografía disponible y con la tríada completa, puede tratarse como diverticulitis si está estable, con revisión temprana.',
      pronostico: 'Cerca de 88 % son formas no complicadas.',
      algoritmo: ['Dolor abdominal bajo agudo', 'Signos vitales y abdomen: ¿peritonitis?', 'PCR, biometría y orina', 'Tomografía con contraste', 'Asignar el estadio', 'No complicada: ¿bajo riesgo? · Complicada: ingresar']
    },
    {
      nombre: 'Diverticulitis aguda no complicada', color: '#8a6a2e',
      figura: 'antibiotico-si-no',
      definicion: 'Inflamación limitada al divertículo, la pared y la grasa vecina, sin absceso, perforación, fístula ni estenosis.',
      fisiopatologia: 'Se comporta más como una inflamación que se limita sola que como una infección que haya que erradicar. Por eso muchos se curan sin antibiótico.',
      epidemiologia: 'Es la forma habitual: cerca de 88 % de los casos. Alrededor de 5 % se complica en 3 meses, casi siempre en los primeros 10 días.',
      factores_riesgo: ['De complicarse: más de 5 días de síntomas', 'Vómito', 'PCR mayor de 140 mg/L', 'Líquido junto al colon o un segmento inflamado largo (más de 8,6 cm)', 'Otras enfermedades importantes', 'Inmunosupresión'],
      clinica: 'Dolor localizado, febrícula y buen estado general.',
      criterios_dx: 'Tomografía o ultrasonido con pared engrosada y grasa inflamada alrededor de un divertículo, sin absceso ni gas fuera del colon.',
      laboratorio: 'PCR y biometría al inicio. Repetir la PCR a las 48 horas si el cuadro empezó hace poco o si no mejora.',
      imagen: 'No se repite si mejora. Sin mejoría en 2 o 3 días, o con empeoramiento: nueva tomografía.',
      dx_diferencial: 'Cáncer de colon perforado, colitis isquémica, enfermedad de Crohn y apendagitis epiploica.',
      tx_medico: 'En casa si tolera la vía oral, no tiene enfermedades importantes y cuenta con apoyo. Paracetamol. Dieta normal; los líquidos claros unos días son opcionales, si le alivian. Revisión en 48 horas a 7 días, y antes si empeora.',
      tx_farmacologico: 'Sin antibiótico si cumple todos los criterios de bajo riesgo. Si no los cumple, por vía oral de 4 a 7 días: amoxicilina con clavulanato, 875/125 mg cada 12 horas. Alternativas: moxifloxacino, 400 mg al día; o metronidazol, 500 mg cada 8 horas, con trimetoprima-sulfametoxazol, 160/800 mg cada 12 horas, con ciprofloxacino, 500 mg cada 12 horas, o con levofloxacino, 500 mg al día.',
      criterios_uci: 'Ingresar si no tolera la vía oral, si hay sepsis, dolor sin control o nadie que lo acompañe.',
      criterios_tips: 'La amoxicilina con clavulanato fue tan eficaz como una fluoroquinolona con metronidazol, con menos riesgo de Clostridioides difficile.',
      criterios_trasplante: 'Colonoscopia a las 6 a 8 semanas solo si hay síntomas de alarma o si el tamizaje de cáncer no está al día.',
      pronostico: 'La mayoría se recupera en pocas semanas. En cuatro ensayos (1 809 pacientes), el antibiótico no redujo la muerte, las complicaciones, la cirugía ni las recurrencias.',
      algoritmo: ['La imagen descarta una complicación', '¿Cumple todos los criterios de bajo riesgo?', 'Sí: en casa, paracetamol y sin antibiótico', 'No: antibiótico oral de 4 a 7 días, o ingreso', 'Revisión en 48 horas a 7 días', 'Empeora: nueva tomografía']
    },
    {
      nombre: 'Absceso diverticular', color: '#a8562a',
      definicion: 'Colección de pus junto al colon, en el mesocolon, la pelvis o a distancia. Es la complicación más frecuente.',
      fisiopatologia: 'La perforación queda contenida. El antibiótico entra mal en una cavidad grande, y por eso el tamaño decide el drenaje.',
      epidemiologia: 'De 15 a 20 % de los ingresados por diverticulitis tiene un absceso en la tomografía.',
      factores_riesgo: ['Primer episodio', 'Tabaquismo', 'Inmunosupresión y corticoides', 'Más de 5 días de síntomas sin tratamiento'],
      clinica: 'Fiebre y dolor que no ceden en 2 o 3 días. A veces, masa dolorosa, tenesmo o molestias al orinar si es pélvico.',
      criterios_dx: 'Colección con pared que capta contraste en la tomografía. Medir su diámetro mayor y describir el sitio.',
      laboratorio: 'Biometría, PCR, creatinina y hemocultivos si hay fiebre alta. Cultivo del material drenado.',
      imagen: 'Tomografía al inicio. Repetirla si no mejora, o antes de retirar el drenaje en caso de duda.',
      dx_diferencial: 'Cáncer perforado: en una serie, 11 % de los pacientes con absceso tenía un tumor. También absceso apendicular, tuboovárico y enfermedad de Crohn.',
      tx_medico: 'Ingreso siempre, líquidos y valoración por cirugía desde el primer día. Alimentación según tolerancia.',
      tx_farmacologico: 'Antibiótico intravenoso en todos. Ceftriaxona, 2 g cada 24 horas, con metronidazol, 500 mg cada 8 horas. Paciente grave: piperacilina con tazobactam, 6/0,75 g de carga y 4/0,5 g cada 6 horas. Riesgo de bacterias productoras de BLEE: ertapenem, 1 g cada 24 horas. Tras un drenaje adecuado, de 3 a 5 días.',
      tx_intervencionista: 'Hasta 4 a 5 cm, antibiótico solo. Si es mayor, drenaje percutáneo más antibiótico. La guía alemana acepta drenar desde 3 cm. Si no se puede drenar y está estable, antibiótico con vigilancia estrecha.',
      criterios_uci: 'Sepsis, crecimiento del absceso o falta de mejoría: cirugía.',
      criterios_tips: 'El drenaje se retira cuando deja de salir material y el paciente mejora.',
      criterios_trasplante: 'Colonoscopia a las 6 a 8 semanas, por el riesgo de cáncer. Si queda bien y con bajo riesgo quirúrgico, puede ofrecerse una resección electiva unas 6 semanas después de terminar el tratamiento.',
      pronostico: 'El antibiótico solo falla en cerca de 20 % de los abscesos de tamaño limitado. Recurre alrededor de 1 de cada 4.',
      algoritmo: ['Absceso en la tomografía: ingresar', 'Antibiótico intravenoso', '¿Mayor de 4 a 5 cm?', 'No: antibiótico solo · Sí: drenaje percutáneo', 'Sin mejoría: nueva tomografía y cirugía', 'Colonoscopia a las 6 a 8 semanas']
    },
    {
      nombre: 'Gas fuera del colon sin peritonitis', color: '#a8562a',
      definicion: 'Burbujas de gas en la tomografía de un paciente estable y sin abdomen rígido. Lo que importa es a qué distancia del colon están y cuánto gas hay.',
      fisiopatologia: 'Es una microperforación. Junto al colon suele estar sellada. El gas lejano indica una fuga menos contenida.',
      clinica: 'Dolor localizado con buen estado general. El examen del abdomen se repite cada pocas horas las primeras 24 a 48 horas.',
      criterios_dx: 'Gas pericólico: a 5 cm o menos del segmento inflamado. Gas distante: a más de 5 cm. Sin líquido difuso.',
      laboratorio: 'PCR al ingreso y en el control: un valor alto fue el único dato que predijo el fracaso del tratamiento conservador en el gas pericólico.',
      imagen: 'Tomografía. Repetirla ante cualquier empeoramiento.',
      dx_diferencial: 'Úlcera péptica perforada, perforación tras una colonoscopia y cáncer perforado.',
      tx_medico: 'Ingreso y vigilancia con cirugía. En el gas pericólico, tratamiento sin operación. En el distante, solo si está estable, sin líquido libre y con seguimiento estrecho.',
      tx_farmacologico: 'Antibiótico intravenoso contra gramnegativos y anaerobios, con las mismas opciones que en el absceso: ceftriaxona, 2 g cada 24 horas, con metronidazol, 500 mg cada 8 horas.',
      tx_intervencionista: 'Con gas distante que no evoluciona bien: resección con anastomosis si está estable, o Hartmann si está inestable o tiene varias enfermedades.',
      criterios_uci: 'Rigidez abdominal, taquicardia en aumento o líquido libre nuevo: quirófano.',
      criterios_tips: 'En el gas pericólico no es seguro que el antibiótico sea indispensable: en un subanálisis no cambió el fracaso. La guía WSES lo recomienda por prudencia.',
      criterios_trasplante: 'Colonoscopia a las 6 a 8 semanas.',
      pronostico: 'Con gas pericólico, el tratamiento conservador falló en 8 %. Con mucho gas distante, en 57 a 60 %.',
      algoritmo: ['Gas en la tomografía', '¿Rigidez o líquido difuso? Sí: cirugía', 'Medir la distancia al colon', '5 cm o menos: antibiótico y vigilancia', 'Más de 5 cm: cirujano a la cabecera y vigilancia estrecha', 'Empeora: operar']
    },
    {
      nombre: 'Perforación con peritonitis', color: '#8c2e3a',
      definicion: 'Pus o heces libres en el abdomen. Es una urgencia quirúrgica.',
      fisiopatologia: 'La fuga no se contiene. En la purulenta se rompe un absceso o un divertículo ya sellado; en la fecal hay comunicación abierta con el colon.',
      epidemiologia: 'Es poco frecuente y suele ser el primer episodio de la vida, no el tercero ni el cuarto.',
      factores_riesgo: ['Corticoides y otros inmunosupresores', 'Tabaquismo', 'Antiinflamatorios y opioides', 'Primer episodio'],
      clinica: 'Dolor súbito que se generaliza, abdomen rígido, fiebre, taquicardia e hipotensión. En el anciano o el inmunosuprimido los signos pueden faltar.',
      criterios_dx: 'Peritonitis en la exploración, o líquido difuso con o sin gas distante en la tomografía. La tomografía no debe retrasar la cirugía del paciente inestable.',
      laboratorio: 'Lactato, gasometría, biometría, creatinina, coagulación, tipo y cruce, y hemocultivos.',
      imagen: 'Tomografía si está estable. Puede subestimar la gravedad: en una serie, 42 % de las peritonitis purulentas parecían menos graves.',
      dx_diferencial: 'Úlcera perforada, isquemia mesentérica, cáncer perforado, apendicitis perforada y pancreatitis.',
      tx_medico: 'Reanimación, antibiótico en la primera hora y cirugía. Todo a la vez, no uno tras otro.',
      tx_farmacologico: 'Piperacilina con tazobactam, 6/0,75 g de carga y luego 4/0,5 g cada 6 horas. Con choque séptico y riesgo de BLEE: meropenem, 1 g cada 8 horas. Alergia a betalactámicos: ciprofloxacino, 400 mg cada 8 a 12 horas, con metronidazol, 500 mg cada 8 horas. Si el foco se controló bien, 4 días después de la cirugía.',
      tx_intervencionista: 'Estable y sin otras enfermedades: resección con anastomosis primaria, con o sin estoma de protección. Inestable o con varias enfermedades: operación de Hartmann. En extremo grave: control de daños y segunda cirugía. El lavado laparoscópico no es de primera línea.',
      criterios_uci: 'Todos los que tengan choque, falla orgánica o cirugía de control de daños.',
      criterios_tips: 'La guía alemana pide operar en las 6 horas siguientes al diagnóstico.',
      criterios_trasplante: 'Con signos de sepsis después de 5 a 7 días de antibiótico correcto: buscar otro foco. Colonoscopia tras la recuperación.',
      pronostico: 'En un registro murió 7,6 % con Hartmann y 2,9 % con anastomosis e ileostomía; al ajustar por la gravedad, la diferencia desapareció. En un ensayo, a los 12 meses vivía sin estoma 95 % con anastomosis primaria y 72 % con Hartmann.',
      algoritmo: ['Abdomen rígido o líquido difuso', 'Líquidos, antibiótico y lactato', 'Cirujano de inmediato', 'Estable: resección y anastomosis', 'Inestable: Hartmann o control de daños', 'Antibiótico 4 días si el foco quedó controlado']
    },
    {
      nombre: 'Fístula y estenosis', color: '#5a3a5a',
      definicion: 'Complicaciones tardías. La fístula comunica el colon con la vejiga, la vagina u otro órgano. La estenosis es un segmento estrecho por cicatriz.',
      fisiopatologia: 'Un absceso se abre paso hacia un órgano vecino, o la inflamación repetida deja fibrosis.',
      epidemiologia: 'Cerca de 90 % de las fístulas van a la vejiga o la vagina. En la de vejiga, alrededor de 85 % son varones.',
      factores_riesgo: ['Absceso previo', 'Diverticulitis recurrente o persistente', 'Histerectomía previa, para la fístula vaginal'],
      clinica: 'Vejiga: burbujas de aire en la orina e infecciones urinarias que se repiten; hay que preguntarlo, porque el paciente no lo cuenta. Vagina: salida de gas o heces. Estenosis: estreñimiento nuevo o cuadros de obstrucción.',
      criterios_dx: 'Aire en la vejiga sin sondaje previo, junto a un colon inflamado, confirma la fístula. Con síntomas claros y una imagen sugestiva basta para indicar la cirugía.',
      laboratorio: 'Examen de orina y urocultivo: suelen crecer varias bacterias intestinales.',
      imagen: 'La tomografía ve la fístula en cerca de 61 %. La prueba de semillas de amapola la detecta en 95 %: se toman por la noche y se buscan en la orina durante 48 horas.',
      dx_diferencial: 'Cáncer de colon o de vejiga, enfermedad de Crohn y daño por radioterapia.',
      tx_medico: 'Tratar la infección urinaria activa según el urocultivo y preparar la cirugía. Colonoscopia antes de operar, para descartar cáncer.',
      tx_farmacologico: 'No aplica.',
      tx_intervencionista: 'Resección del segmento enfermo en la fístula y en la estenosis con síntomas.',
      criterios_uci: 'Obstrucción completa o urosepsis.',
      criterios_tips: 'La colonoscopia rara vez ve la fístula (menos de 10 %): se pide por el cáncer, no por ella.',
      pronostico: 'Bueno después de la resección.',
      algoritmo: ['Aire en la orina o infecciones repetidas', 'Tomografía: aire en la vejiga', 'Duda: prueba de semillas de amapola', 'Colonoscopia para descartar cáncer', 'Resección electiva']
    },
    {
      nombre: 'Hemorragia diverticular', color: '#8c2e3a',
      definicion: 'Sangrado arterial dentro de un divertículo. Suele ocurrir sin diverticulitis: es raro que las dos coincidan.',
      fisiopatologia: 'La arteria que pasa junto al cuello del divertículo se erosiona y sangra hacia la luz.',
      epidemiologia: 'Es la causa más frecuente de hemorragia digestiva baja. En quien tiene divertículos, el riesgo acumulado fue de 2,2 % a los 5 años y 9,5 % a los 10.',
      factores_riesgo: ['Antiinflamatorios no esteroideos y aspirina', 'Más de 70 años', 'Divertículos en los dos lados del colon', 'Hipertensión'],
      clinica: 'Sangre roja o vinosa abundante, sin dolor, que muchas veces cede sola. Si hay dolor, buscar isquemia o inflamación.',
      criterios_dx: 'Segura: sangrado activo, vaso visible o coágulo adherido en un divertículo. Probable: divertículos sin otra causa en una colonoscopia adecuada.',
      imagen: 'Angiotomografía si el sangrado es grave y activo.',
      dx_diferencial: 'Angiectasias, cáncer, hemorroides, colitis isquémica y hemorragia alta de tránsito rápido.',
      tx_medico: 'Reanimar y transfundir según el protocolo de hemorragia digestiva baja. Colonoscopia durante el ingreso.',
      tx_farmacologico: 'Suspender los antiinflamatorios no esteroideos y la aspirina de prevención primaria. Mantener la aspirina si ya tuvo un evento cardiovascular.',
      tx_intervencionista: 'Con un signo de sangrado visible: ligadura, clip o coagulación. Si persiste: embolización.',
      criterios_uci: 'Choque o sangrado que no cede.',
      criterios_tips: 'La guía alemana pide la colonoscopia en 12 a 24 horas. La ACG de 2023, posterior, no exige urgencia si el sangrado cedió. El manejo completo está en el tema Hemorragia digestiva.',
      pronostico: 'Cede sola en 9 de cada 10. Recurre en 15,7 % a los 5 años.',
      algoritmo: ['Hematoquecia abundante sin dolor', 'Estabilizar', 'Grave y activa: angiotomografía', 'Cede: colonoscopia en el ingreso', 'Retirar antiinflamatorios']
    },
    {
      nombre: 'Diverticulitis en el paciente inmunosuprimido', color: '#4a5a8c',
      definicion: 'Diverticulitis en quien toma corticoides o inmunosupresores, tiene un trasplante, cáncer en tratamiento o enfermedad renal avanzada. Se trata como de alto riesgo desde el principio.',
      fisiopatologia: 'La respuesta inflamatoria es débil: contiene peor la fuga y también da menos síntomas.',
      epidemiologia: 'En una serie, 39 % necesitó cirugía urgente, sobre todo con corticoides crónicos.',
      factores_riesgo: ['Corticoide crónico: el de mayor riesgo', 'Trasplante de órgano', 'Cáncer en tratamiento', 'Enfermedad renal crónica', 'Otros inmunosupresores'],
      clinica: 'Dolor leve, poca fiebre y abdomen blando, incluso con perforación. Desconfiar del examen normal.',
      criterios_dx: 'Tomografía con contraste en todos, con umbral bajo para repetirla.',
      laboratorio: 'Biometría, PCR, creatinina, lactato y hemocultivos. Una PCR baja no tranquiliza.',
      dx_diferencial: 'Colitis por Clostridioides difficile o por citomegalovirus, y enterocolitis neutropénica.',
      tx_medico: 'Ingreso, valoración temprana por cirugía y ajuste de la inmunosupresión con quien la indicó. No suspender de golpe un corticoide crónico.',
      tx_farmacologico: 'Antibiótico siempre, también en la forma no complicada: de 5 a 7 días. Cubrir enterococo en la forma complicada: la piperacilina con tazobactam lo hace; con ceftriaxona y metronidazol, añadir ampicilina, 2 g cada 6 horas.',
      tx_intervencionista: 'Umbral bajo para operar si no mejora.',
      criterios_uci: 'Hipotensión, lactato alto o confusión, aunque el abdomen sea blando.',
      criterios_trasplante: 'Tras un episodio tratado sin cirugía, valorar una resección electiva.',
      pronostico: 'En esa misma serie murió 32 % de los operados de urgencia, y 28 % recurrió tras el tratamiento conservador.',
      algoritmo: ['Inmunosupresión y dolor abdominal', 'Tomografía el mismo día', 'Ingreso y antibiótico siempre', 'Cirugía desde el inicio', 'Al recuperarse: valorar resección electiva']
    },
    {
      nombre: 'Diverticulitis del colon derecho', color: '#3d5a73',
      definicion: 'Inflamación de un divertículo del ciego o del colon ascendente. Imita a la apendicitis.',
      epidemiologia: 'Rara en Occidente y más frecuente que la izquierda en algunas regiones, sobre todo de Asia. Afecta a varones de edad media.',
      clinica: 'Dolor en la fosa ilíaca derecha, muchas veces con varios días de evolución y buen estado general.',
      criterios_dx: 'Tomografía: divertículo inflamado con apéndice normal. El ultrasonido es una buena primera prueba en jóvenes; si es dudoso, tomografía.',
      laboratorio: 'Igual que en la izquierda: biometría, PCR y examen de orina.',
      dx_diferencial: 'Apendicitis, cáncer de ciego, enfermedad de Crohn, embarazo ectópico y torsión de ovario.',
      tx_medico: 'Los mismos principios que en la izquierda. Sin peritonitis se prefiere no operar.',
      tx_farmacologico: 'Se decide con los mismos criterios que en la izquierda.',
      tx_intervencionista: 'Resección con anastomosis primaria en los casos complicados o si no se descarta un cáncer.',
      criterios_tips: 'Reconocerla en la tomografía evita una cirugía por supuesta apendicitis.',
      pronostico: 'Se complica menos que la izquierda.',
      algoritmo: ['Dolor en la fosa ilíaca derecha', 'Imagen: ¿apéndice normal?', 'Divertículo inflamado: tratar como la izquierda', 'Sin peritonitis: no operar', 'Duda de tumor: colonoscopia o resección']
    },
    {
      nombre: 'Recurrencia y decisión de cirugía', color: '#6b5a2e',
      definicion: 'Nuevo episodio después de una recuperación completa. La recurrencia es frecuente; que sea más grave que el primero, no.',
      fisiopatologia: 'Tras un episodio contenido, las adherencias parecen proteger de la perforación libre. Por eso el primero es el más peligroso.',
      epidemiologia: 'Riesgo a 10 años: al menos 22 % después del primer episodio y 55 % después del segundo. Con tres o más sigue siendo alto.',
      factores_riesgo: ['Episodios previos', 'Absceso en el primer episodio', 'Obesidad', 'Tabaquismo', 'Antiinflamatorios no esteroideos'],
      clinica: 'Episodios separados por periodos sin dolor ni inflamación. Si nunca desaparece del todo, es diverticulitis persistente.',
      criterios_dx: 'Confirmar con tomografía, sobre todo antes de proponer una cirugía: muchos dolores posteriores no son diverticulitis.',
      laboratorio: 'PCR y biometría en cada episodio. Una PCR normal con dolor crónico orienta a otra causa.',
      dx_diferencial: 'Dolor funcional después de una diverticulitis, cáncer, estenosis y enfermedad inflamatoria intestinal.',
      tx_medico: 'Dieta rica en frutas, verduras, leguminosas y granos enteros, con poca carne roja. Ejercicio, bajar de peso, no fumar y moderar el alcohol. La fibra en polvo no sustituye a una buena dieta.',
      tx_farmacologico: 'No hay fármaco que prevenga: no dar mesalazina, rifaximina ni probióticos. Evitar los antiinflamatorios no esteroideos de uso regular, salvo una indicación clara. La aspirina cardiovascular se mantiene.',
      tx_intervencionista: 'Enviar a cirugía si las recurrencias dañan la calidad de vida, y decidir con el paciente. No se opera por el número de episodios, por ser joven ni para evitar una urgencia futura.',
      criterios_tips: 'La cirugía baja la recurrencia a 5 años de cerca de 60 % a 15 %, pero no a cero. De 10 a 34 % tuvo una complicación mayor en los ensayos, y el dolor puede continuar.',
      criterios_trasplante: 'Colonoscopia a las 6 a 8 semanas si el episodio fue complicado, hay síntomas de alarma o el tamizaje no está al día.',
      pronostico: 'El riesgo de complicación baja con cada recurrencia. Necesitar una bolsa de colostomía es muy poco probable.',
      algoritmo: ['Episodio confirmado con tomografía', 'Corregir peso, tabaco, dieta y antiinflamatorios', 'Colonoscopia si corresponde', '¿Afecta la calidad de vida?', 'Sí: consulta con cirugía', 'No: seguimiento, sin importar cuántos lleve']
    },
    {
      nombre: 'Diverticulitis persistente', color: '#8a6a2e',
      definicion: 'Inflamación que dura semanas o meses. Mejora con el antibiótico y vuelve al suspenderlo, sin un periodo libre de síntomas.',
      epidemiologia: 'Cerca de 6 % la tenía 6 meses después de un primer diagnóstico.',
      fisiopatologia: 'Se conoce poco. A veces la mantiene un absceso pequeño.',
      clinica: 'Dolor sordo en la fosa ilíaca izquierda, cansancio y febrícula que van y vienen.',
      criterios_dx: 'Nueva tomografía con inflamación en el mismo segmento. Es indispensable: sin inflamación en la imagen, el diagnóstico es otro.',
      laboratorio: 'PCR durante los síntomas.',
      dx_diferencial: 'Diverticulitis recurrente (con intervalo sano), cáncer, enfermedad de Crohn, colitis segmentaria y dolor funcional.',
      tx_medico: 'Buscar un absceso, una fístula o una estenosis. Colonoscopia cuando la inflamación lo permita.',
      tx_farmacologico: 'En la práctica se da un antibiótico más prolongado. No hay ensayos que fijen el fármaco ni la duración.',
      tx_intervencionista: 'Resección del segmento si no cede: puede mejorar la calidad de vida.',
      criterios_trasplante: 'Si los síntomas vuelven después de repetir el tratamiento: consulta con cirugía.',
      pronostico: 'Algunos terminan en resección.',
      algoritmo: ['Los síntomas vuelven al suspender el antibiótico', 'Tomografía: ¿sigue la inflamación?', 'No: buscar otra causa', 'Sí: antibiótico prolongado y colonoscopia', 'No cede: resección']
    },
    {
      nombre: 'Síntomas crónicos: forma no inflamatoria y colitis segmentaria', color: '#3d6b6b',
      definicion: 'Dos cuadros en quien tiene divertículos. La enfermedad sintomática no complicada: dolor y distensión sin inflamación. La colitis segmentaria: mucosa inflamada entre los divertículos, con el recto sano.',
      fisiopatologia: 'En la primera se proponen hipersensibilidad y cambios de la motilidad; hay quien duda de que sea distinta del intestino irritable. La segunda se parece a la enfermedad inflamatoria intestinal, y no está claro si es parte de ella.',
      epidemiologia: 'Más de un tercio tiene molestias 1 a 2 años después de una diverticulitis. La colitis segmentaria aparece en 0,3 a 1,3 % de quienes tienen divertículos.',
      clinica: 'Sin inflamación: dolor que va y viene, distensión y evacuaciones irregulares. Colitis segmentaria: diarrea crónica, sangre y dolor.',
      criterios_dx: 'Sin inflamación: PCR y tomografía normales. Colitis segmentaria: colonoscopia con biopsias, con inflamación solo en el segmento con divertículos y recto normal.',
      laboratorio: 'PCR y calprotectina fecal. Si son normales, apoyan la forma sin inflamación.',
      dx_diferencial: 'Síndrome de intestino irritable, colitis ulcerosa (afecta el recto), enfermedad de Crohn, colitis isquémica y cáncer.',
      tx_medico: 'Explicar que no es una diverticulitis activa: evita antibióticos repetidos. Fibra de los alimentos, aumentada poco a poco.',
      tx_farmacologico: 'Sin inflamación: no dar rifaximina ni probióticos; la guía alemana admite la mesalazina por periodos como opción, con evidencia limitada. Colitis segmentaria: mesalazina oral, por acuerdo de expertos.',
      tx_intervencionista: 'La forma sin inflamación no se opera.',
      criterios_tips: 'La mesalazina puede aliviar estos síntomas, pero no previene la diverticulitis. Son dos preguntas distintas.',
      pronostico: 'Benigno en los dos casos. La colitis segmentaria no suele necesitar tratamiento prolongado.',
      algoritmo: ['Dolor crónico y divertículos', 'PCR, calprotectina e imagen', 'Normales: forma sin inflamación', 'Sangre o diarrea: colonoscopia con biopsias', 'Recto sano e inflamación segmentaria: mesalazina']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Los primeros 10 días deciden: ahí ocurre la mayoría de las complicaciones. Después, el objetivo es descartar un cáncer en quien lo amerita y bajar el riesgo de recurrencia.',
    parametros: [
      'En casa: revisión en 48 horas a 7 días; antes si hay fiebre, vómito o más dolor',
      'Hospitalizado: abdomen y signos vitales varias veces al día, PCR cada 24 a 48 horas',
      'Sin mejoría en 2 o 3 días: nueva tomografía',
      'Antibiótico oral en la no complicada: 4 a 7 días',
      'Tras drenar un absceso: 3 a 5 días. Tras cirugía con foco controlado: 4 días',
      'Colonoscopia a las 6 a 8 semanas, si está indicada'
    ],
    criterios_uci_general: 'Peritonitis, choque, lactato alto o falla de un órgano. En el inmunosuprimido, con umbral más bajo.',
    criterios_tips_general: 'Antes del alta: tolera la vía oral, dolor controlado con paracetamol, fecha de revisión y signos de alarma por escrito.',
    criterios_trasplante_general: 'Colonoscopia tras toda forma complicada. En la no complicada: pérdida de peso, anemia, sangre en las heces, cambio del hábito, dolor que persiste o tamizaje atrasado.',
    prevencion: '<strong>Dieta</strong>: frutas, verduras, leguminosas y granos enteros, con poca carne roja. Aumentar la fibra poco a poco. <strong>Sin prohibiciones</strong>: las nueces, el maíz, las palomitas y las semillas no aumentan el riesgo. <strong>Ejercicio</strong> regular, <strong>peso</strong> saludable y <strong>no fumar</strong>. <strong>Alcohol</strong> con moderación. <strong>Antiinflamatorios</strong>: evitar el uso regular sin una indicación clara; para el dolor, paracetamol. <strong>Mesalazina, rifaximina y probióticos</strong>: no previenen la recurrencia.'
  }
};

export const compCites = {
  'Diverticulosis asintomática': { definicion: [1, 3], fisiopatologia: [1, 3], epidemiologia: [1, 3], factores_riesgo: [1, 3, 4], criterios_dx: [1, 3], tx_medico: [1, 4], tx_farmacologico: [1, 4], criterios_tips: [1, 4], pronostico: [1] },
  'Sospecha de diverticulitis aguda': { definicion: [1, 2], fisiopatologia: [3], epidemiologia: [2], factores_riesgo: [1, 4], clinica: [1, 3], criterios_dx: [1, 2, 3], laboratorio: [2, 3, 4], imagen: [1, 2, 3], tx_farmacologico: [1, 2], pronostico: [1], algoritmo: [1, 2] },
  'Diverticulitis aguda no complicada': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1, 4], criterios_dx: [1, 2], laboratorio: [2, 4], tx_medico: [1, 2, 4], tx_farmacologico: [1], criterios_uci: [2, 4], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1, 2] },
  'Absceso diverticular': { definicion: [1], fisiopatologia: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [5], imagen: [2], dx_diferencial: [2], tx_medico: [4], tx_farmacologico: [5], tx_intervencionista: [2, 4], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [1, 4], pronostico: [2, 4], algoritmo: [2, 5] },
  'Gas fuera del colon sin peritonitis': { criterios_dx: [2], laboratorio: [2, 4], tx_medico: [2], tx_farmacologico: [2, 5], tx_intervencionista: [2], criterios_tips: [2, 4], criterios_trasplante: [1], pronostico: [2], algoritmo: [2] },
  'Perforación con peritonitis': { epidemiologia: [1, 4], factores_riesgo: [1, 3, 4], criterios_dx: [2, 5], laboratorio: [5], imagen: [3], tx_medico: [2, 5], tx_farmacologico: [2, 5], tx_intervencionista: [2, 4], criterios_tips: [4], criterios_trasplante: [1, 2], pronostico: [2, 5], algoritmo: [2, 4] },
  'Fístula y estenosis': { definicion: [1, 3], epidemiologia: [3], clinica: [1, 3], criterios_dx: [3], laboratorio: [3], imagen: [3], tx_medico: [3], tx_intervencionista: [4], criterios_tips: [3], algoritmo: [3, 4] },
  'Hemorragia diverticular': { definicion: [3, 6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [3, 6], clinica: [6], criterios_dx: [3, 6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_tips: [3, 6], pronostico: [3, 6] },
  'Diverticulitis en el paciente inmunosuprimido': { definicion: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [3, 5], tx_farmacologico: [1, 5], criterios_trasplante: [2], pronostico: [2] },
  'Diverticulitis del colon derecho': { definicion: [2], epidemiologia: [2], criterios_dx: [2, 5], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [2] },
  'Recurrencia y decisión de cirugía': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 4], clinica: [1], criterios_dx: [1], laboratorio: [3], tx_medico: [1], tx_farmacologico: [1, 4], tx_intervencionista: [1, 4], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1, 4], algoritmo: [1] },
  'Diverticulitis persistente': { definicion: [1], epidemiologia: [1], fisiopatologia: [1], criterios_dx: [1], laboratorio: [3], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1, 4], pronostico: [1], algoritmo: [1, 4] },
  'Síntomas crónicos: forma no inflamatoria y colitis segmentaria': { definicion: [1, 3, 4], fisiopatologia: [1, 3], epidemiologia: [1, 4], clinica: [1, 4], criterios_dx: [1, 4], laboratorio: [3, 4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [1, 4], pronostico: [4] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Dolor solo en la fosa ilíaca izquierda, PCR >50 mg/L y sin vómito', p: 'Diverticulitis muy probable', desc: 'La tomografía la confirma y mide la gravedad.' },
  { s: 'Fiebre que sigue al tercer día de antibiótico', p: 'Absceso', desc: 'Repetir la tomografía.' },
  { s: 'Burbujas al orinar e infecciones urinarias repetidas', p: 'Fístula a la vejiga', desc: 'Buscar aire en la vejiga. Se opera.' },
  { s: 'Abdomen blando y taquicardia en quien toma prednisona', p: 'Perforación oculta', desc: 'Tomografía el mismo día.' },
  { s: 'Sangrado rojo, abundante y sin dolor', p: 'Hemorragia diverticular', desc: 'Con dolor, pensar en otra causa.' },
  { s: '«Apendicitis» con apéndice normal en la tomografía', p: 'Diverticulitis derecha', desc: 'Sin peritonitis no se opera.' },
  { s: 'El dolor vuelve cada vez que termina el antibiótico', p: 'Diverticulitis persistente', desc: 'Confirmar la inflamación con imagen.' }
];

export const escalaRefs = {
  'WSES por tomografía (calculadora disponible)': [2, 5],
  'Hinchey modificada': [1],
  'Clasificación alemana (CDD)': [3],
  '¿Necesita antibiótico e ingreso? (calculadora disponible)': [1, 2, 4],
  'Después del episodio (calculadora disponible)': [1, 4]
};
export const escalaCalc = {
  'WSES por tomografía (calculadora disponible)': 'diverticulitisTC',
  '¿Necesita antibiótico e ingreso? (calculadora disponible)': 'diverticulitisAntibiotico',
  'Después del episodio (calculadora disponible)': 'diverticulitisDespues'
};

export const compGroups = [
  { title: 'Del divertículo a la inflamación', items: ['Diverticulosis asintomática', 'Sospecha de diverticulitis aguda', 'Diverticulitis aguda no complicada'] },
  { title: 'Cuando se complica', items: ['Absceso diverticular', 'Gas fuera del colon sin peritonitis', 'Perforación con peritonitis', 'Fístula y estenosis', 'Hemorragia diverticular'] },
  { title: 'Situaciones especiales', items: ['Diverticulitis en el paciente inmunosuprimido', 'Diverticulitis del colon derecho'] },
  { title: 'Después del episodio', items: ['Recurrencia y decisión de cirugía', 'Diverticulitis persistente', 'Síntomas crónicos: forma no inflamatoria y colitis segmentaria'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos. Primero, el camino habitual: el hallazgo casual, la sospecha y la forma no complicada. Después, las complicaciones, ordenadas por lo que muestra la tomografía. Siguen dos situaciones que engañan: el paciente inmunosuprimido y el dolor del lado derecho. Al final, lo que pasa después: recurrencias, cirugía electiva y síntomas que no se van.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Después del episodio',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La clínica sugiere, la imagen confirma. Ante un dolor en la fosa ilíaca izquierda, pide PCR y tomografía, sobre todo si es el primer episodio. La tomografía responde lo que decide el tratamiento: si es diverticulitis, si salió del colon y si hay algo que drenar u operar.';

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
  root: { title: 'Enfermedad diverticular', color: '#6b5a2e', target: 'definicion' },
  branches: [
    { title: 'No complicada', sub: 'No sale del colon', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Bajo riesgo', sub: 'En casa y sin antibiótico', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Alto riesgo', sub: 'Antibiótico de 4 a 7 días', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Complicada', sub: 'La tomografía manda', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Absceso', sub: 'Drenar si pasa de 4 a 5 cm', color: '#a8562a', target: 'complicaciones' },
      { title: 'Peritonitis', sub: 'Cirugía urgente', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Fístula', sub: 'Aire en la orina', color: '#5a3a5a', target: 'complicaciones' },
      { title: 'Hemorragia', sub: 'Abundante y sin dolor', color: '#7a1f2e', target: 'complicaciones' }
    ] },
    { title: 'Después', sub: 'A las 6 a 8 semanas', color: '#3d5a73', target: 'seguimiento', leaves: [
      { title: 'Colonoscopia', sub: 'Si fue complicada', color: '#3d5a73', target: 'seguimiento' },
      { title: 'Cirugía electiva', sub: 'Por calidad de vida', color: '#6b5a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [2, 3], no_invasivos: [2], imagen: [1, 2, 3] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 4, 5];
export const figurasDefinicion = ['pared-diverticulo'];
export const figurasClasificacion = ['estadio-conducta'];

// Las tres figuras son dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', NARANJA = '#a8562a', ROJO = '#8c2e3a';

export const figuras = {
  'pared-diverticulo': {
    titulo: 'Por qué se forma un divertículo y por qué sangra',
    fuente: 'Dibujo propio, a partir de las definiciones de Peery et al. ACG 2026 y Kruis et al. 2022.',
    html: `<svg viewBox="0 0 480 312" role="img" aria-labelledby="pd-title pd-desc">
      <title id="pd-title">Pared del colon con un divertículo</title>
      <desc id="pd-desc">Corte de la pared del colon. Abajo está la luz y arriba la grasa. La capa muscular tiene un hueco por donde entra una arteria. La mucosa sale por ese hueco y forma una bolsa sin músculo. La arteria queda pegada a la bolsa: si se erosiona, sangra; si la bolsa se inflama, hay diverticulitis.</desc>
      <text x="6" y="22" font-size="13.5" fill="var(--ink-dim)">Grasa que rodea el colon</text>
      <rect x="6" y="150" width="190" height="46" fill="${ROJO}" opacity="0.32"/>
      <rect x="284" y="150" width="190" height="46" fill="${ROJO}" opacity="0.32"/>
      <text x="22" y="178" font-size="14" font-weight="700" fill="var(--ink)">Músculo</text>
      <text x="458" y="178" text-anchor="end" font-size="14" font-weight="700" fill="var(--ink)">Músculo</text>
      <path d="M6 208 H196 C214 208 216 196 216 176 V150 C216 132 184 128 184 96 C184 62 208 46 240 46 C272 46 296 62 296 96 C296 128 264 132 264 150 V176 C264 196 266 208 284 208 H474" fill="none" stroke="${AMBAR}" stroke-width="9"/>
      <path d="M322 22 C322 60 312 110 278 140 C272 146 274 170 276 200" fill="none" stroke="${ROJO}" stroke-width="4"/>
      <text x="334" y="62" font-size="14" font-weight="700" fill="var(--ink)">Arteria recta</text>
      <text x="334" y="81" font-size="13" fill="var(--ink-dim)">Entra por el hueco:</text>
      <text x="334" y="98" font-size="13" fill="var(--ink-dim)">si se rompe, sangra</text>
      <text x="6" y="62" font-size="14" font-weight="700" fill="var(--ink)">Divertículo</text>
      <text x="6" y="81" font-size="13" fill="var(--ink-dim)">Bolsa sin músculo:</text>
      <text x="6" y="98" font-size="13" fill="var(--ink-dim)">pared delgada</text>
      <text x="22" y="236" font-size="14" font-weight="700" fill="var(--ink)">Mucosa y submucosa</text>
      <text x="458" y="236" text-anchor="end" font-size="13.5" fill="var(--ink-dim)">Luz del colon</text>
      <text x="6" y="274" font-size="13.5" fill="var(--ink)">La mucosa sale por el punto débil donde entra la arteria.</text>
      <text x="6" y="296" font-size="13.5" fill="var(--ink)">Inflamación: diverticulitis. Erosión de la arteria: hemorragia.</text>
    </svg>`
  },
  'estadio-conducta': {
    titulo: 'De la tomografía a la conducta',
    fuente: 'Sartelli et al. WSES 2020 y vías clínicas 2021 (dibujo propio). La guía alemana acepta drenar desde 3 cm.',
    html: `<svg viewBox="0 0 480 392" role="img" aria-labelledby="ec-title ec-desc">
      <title id="ec-title">Estadio por tomografía y tratamiento</title>
      <desc id="ec-desc">Estadio 0, solo pared y grasa: en casa, sin antibiótico si es de bajo riesgo. 1A, gas junto al colon: ingreso y antibiótico. 1B, absceso de hasta 4 cm: antibiótico solo. 2A, absceso mayor de 4 cm: antibiótico y drenaje. 2B, gas a más de 5 cm: cirujano y vigilancia estrecha. 3 y 4, líquido difuso: cirugía urgente.</desc>
      ${caja(4, 58, '0 · Solo pared y grasa', 'En casa. Sin antibiótico si es de bajo riesgo', VERDE)}
      ${caja(69, 58, '1A · Gas junto al colon', 'Ingreso y antibiótico', AMBAR)}
      ${caja(134, 58, '1B · Absceso de hasta 4 cm', 'Ingreso y antibiótico solo', AMBAR)}
      ${caja(199, 58, '2A · Absceso mayor de 4 cm', 'Antibiótico y drenaje percutáneo', NARANJA)}
      ${caja(264, 58, '2B · Gas a más de 5 cm del colon', 'Cirujano y vigilancia estrecha: falla con frecuencia', NARANJA)}
      ${caja(329, 58, '3 y 4 · Líquido en todo el abdomen', 'Cirugía urgente', ROJO)}
    </svg>`
  },
  'antibiotico-si-no': {
    titulo: 'No complicada: ¿con o sin antibiótico?',
    fuente: 'Peery et al. ACG 2026, tabla 6 (dibujo propio).',
    html: `<svg viewBox="0 0 480 424" role="img" aria-labelledby="as-title as-desc">
      <title id="as-title">Criterios para tratar sin antibiótico</title>
      <desc id="as-desc">Sin antibiótico solo si se cumplen todos: defensas normales, sin fiebre, taquicardia ni leucocitosis, no frágil, tolera la vía oral, sin antibiótico reciente, y con apoyo y revisión asegurada. Basta uno de estos para dar antibiótico: inmunosupresión, fragilidad o enfermedad importante, vómito, proteína C reactiva muy alta, líquido o segmento largo en la imagen, o empeoramiento.</desc>
      <rect x="6" y="4" width="468" height="196" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="6" y="4" width="5" height="196" rx="2" fill="${VERDE}"/>
      <text x="22" y="30" font-size="15.5" font-weight="700" fill="var(--ink)">Sin antibiótico: deben cumplirse todos</text>
      ${['Defensas normales y sin fragilidad', 'Sin fiebre, taquicardia ni leucocitosis', 'Estable y sin complicación en la imagen', 'Tolera la vía oral', 'Sin antibiótico reciente', 'Con apoyo en casa y revisión asegurada'].map((s, i) => `<circle cx="28" cy="${52 + i * 25}" r="3.5" fill="${VERDE}"/><text x="42" y="${57 + i * 25}" font-size="14" fill="var(--ink)">${s}</text>`).join('')}
      <rect x="6" y="214" width="468" height="204" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="6" y="214" width="5" height="204" rx="2" fill="${ROJO}"/>
      <text x="22" y="240" font-size="15.5" font-weight="700" fill="var(--ink)">Con antibiótico: basta uno</text>
      ${['Inmunosupresión', 'Fragilidad u otra enfermedad importante', 'Vómito o no tolera la vía oral', 'Proteína C reactiva muy alta', 'Líquido o segmento largo en la imagen', 'Empeora o no mejora'].map((s, i) => `<circle cx="28" cy="${262 + i * 26}" r="3.5" fill="${ROJO}"/><text x="42" y="${267 + i * 26}" font-size="14" fill="var(--ink)">${s}</text>`).join('')}
    </svg>`
  }
};
