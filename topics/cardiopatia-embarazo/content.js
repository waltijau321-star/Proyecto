// topics/cardiopatia-embarazo/content.js - Cardiopatía y embarazo para el internista: riesgo antes, síntomas durante, y parto y puerperio.
//
// Alcance: consejo previo, clase de riesgo, fármacos, síntomas de alarma, insuficiencia cardiaca, miocardiopatía periparto, infarto, disección,
//   arritmias, paro, válvulas nativas y mecánicas, hipertensión pulmonar, aorta, congénitas, parto, anestesia con anticoagulante y puerperio.
//   Fuera, porque tienen su tema: preeclampsia, eclampsia y HELLP (complicaciones-embarazo), estudio del embolismo pulmonar
//   (enfermedad-tromboembolica-venosa), detalle de cada congénita (cardiopatias-congenitas-adulto) y de cada válvula (valvulopatias).
//
// Fuentes: [1] posicionamiento de la Sociedad Brasileña de Cardiología 2020, [2] aval y ajustes de la sociedad holandesa 2026,
//   [3] JACC 2021 parte 2 (congénitas, aorta, hipertensión pulmonar, válvulas), [4] JACC 2021 parte 3 (enfermedades adquiridas),
//   [5] revisión de periparto 2024, [6] listas de triaje de la SMFM 2025, [7] validación de puntajes 2026.
//
// Avisos de lectura:
//   - La guía ESC 2025 no se leyó de forma directa. [2] la resume con sus propios ajustes; solo se usa el texto de [2]. Su tabla de la
//     clasificación OMS 2.0 no se reproduce: la clasificación de este tema es la de [1], tabla 47.
//   - Warfarina a dosis baja en el primer trimestre: [2] la acepta; [1] sostiene que 5 mg o menos no protege al feto. Se muestran las dos.
//   - Anti-Xa con válvula mecánica: [1] pide 0.6 a 1.2; [3] pide 0.8 a 1.2. Se usa [3], por ser la meta más estricta.
//   - Estenosis mitral grave: [1] usa 1.0 cm2 o menos; [3] menos de 1.5. Se usa [3], que coincide con el tema Valvulopatías.
//   - Cesárea en Marfan: [3] con más de 40 mm; [1] con más de 45. Se muestran las dos.
//   - Sotalol, estatinas y espironolactona en lactancia: las fuentes no coinciden y así se dice.
//   - Levosimendán: [1] escribe una vez mcg/kg/h y en su tabla 43 mcg/kg/min. Se usa la tabla.
//   - Presión: [2] pide menos de 140/90 en el embarazo; [4] fija 140 a 150 / 90 a 100 solo para el control agudo de la crisis.
//   - Endocarditis: [1] menciona clindamicina en alergia; no se copia, porque otras guías la retiraron. Queda como hueco.
//   - Anestesia en hipertensión pulmonar: [1] prefiere la general. Es opinión de expertos: se deja al centro de referencia.
export const meta = {
  id: 'cardiopatia-embarazo',
  titulo: 'Cardiopatía y embarazo',
  accent: '#a0455a'
};

export const definicionText = `<p style="margin:0 0 14px;">En el embarazo el corazón bombea entre 30 y 50 % más sangre. El máximo llega al inicio del tercer trimestre. En el parto sube todavía más, y durante las 24 a 72 horas siguientes la sangre del útero regresa a la circulación. <strong>Ese es el momento de mayor riesgo de edema pulmonar.</strong></p>
<p style="margin:0 0 14px;">Casi nunca se sabía que estaba enferma. En una serie de 64 muertes cardiacas, solo 3 % tenía el diagnóstico antes del embarazo, y 48 % se diagnosticó después de morir. El error típico es llamar «normal» a la falta de aire de una mujer que acaba de parir.</p>
<p style="margin:0;">El internista participa en tres momentos. <strong>Antes:</strong> medir el riesgo, cambiar fármacos y ofrecer anticoncepción. <strong>Durante:</strong> reconocer el síntoma que no es del embarazo. <strong>Después:</strong> vigilar los primeros días, cuando más se descompensa.</p>`;
export const definicionCite = [1, 6];

export const bibliografia = [
  'Avila WS, Alexandre ERG, de Castro ML, de Lucena AJG, Marques-Santos C, Freire CMV, et al. Posicionamento da Sociedade Brasileira de Cardiologia para Gravidez e Planejamento Familiar na Mulher Portadora de Cardiopatia - 2020. Arq Bras Cardiol. 2020;114(5):849-942. doi:10.36660/abc.20200406',
  'van der Zwaan HB, Kalkman DN, Broekman MJ, Evers ACC, Stegeman BH, Kiès P, et al. 2025 European Society of Cardiology guidelines for the management of cardiovascular disease and pregnancy. Neth Heart J. 2026;34(11):388-398. doi:10.1007/s12471-026-02085-z',
  'Lindley KJ, Merz CNB, Asgar AW, Bello NA, Chandra S, Davis MB, et al. Management of Women With Congenital or Inherited Cardiovascular Disease From Pre-Conception Through Pregnancy and Postpartum: JACC Focus Seminar 2/5. J Am Coll Cardiol. 2021;77(14):1778-1798. doi:10.1016/j.jacc.2021.02.026',
  'Park K, Merz CNB, Bello NA, Davis M, Duvernoy C, Elgendy IY, et al. Management of Women With Acquired Cardiovascular Disease From Pre-Conception Through Pregnancy and Postpartum: JACC Focus Seminar 3/5. J Am Coll Cardiol. 2021;77(14):1799-1812. doi:10.1016/j.jacc.2021.01.057',
  'Sigauke FR, Ntsinjana H, Tsabedze N. Peripartum cardiomyopathy: a comprehensive and contemporary review. Heart Fail Rev. 2024;29(6):1261-1278. doi:10.1007/s10741-024-10435-5',
  'Combs CA, Atallah F, Kern-Goldberger A, Chavan NR. Society for Maternal-Fetal Medicine Special Statement: Checklists for triage and work-up of persons with symptoms suggestive of cardiovascular disease in pregnancy and postpartum. Pregnancy. 2025;1(6):e70120. doi:10.1002/pmf2.70120',
  'Houri O, Iluz-Freundlich D, Orbach-Zinger S, Vikhorova Y, Azem K, Fein S, et al. Maternal cardiac risk stratification in contemporary practice: external validation of mWHO, CARPREG II and ZAHARA in a 14-year tertiary cohort. Open Heart. 2026;13(2):e004326. doi:10.1136/openhrt-2026-004326'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Bandera roja: valorar hoy', tituloB: 'Puede ser del embarazo, si no avanza',
      compensada: 'Falta de aire en reposo. Dormir sentada o con 4 almohadas o más. Dolor de pecho en reposo. Desmayo sin explicación o repetido. Palpitaciones varias veces al día. Cansancio que no la deja con su vida diaria. Frecuencia de 120 o más, sistólica de 160 o más, 30 respiraciones o más, o saturación de 94 % o menos. Soplo intenso o diastólico. Estertores.',
      descompensada: 'Falta de aire solo con esfuerzo grande. Palpitaciones de pocos segundos, sin mareo. Mareo solo al pararse rápido. Ardor que cede con antiácido. Hinchazón de pies. Soplo sistólico suave, que desaparece alrededor de 1 semana después del parto. Lo normal es leve y estable; lo cardiaco avanza.'
    },
    laboratorio: [
      { prueba: 'BNP o NT-proBNP', utilidad: 'En toda la que necesite estudio. BNP menor de 100 o NT-proBNP menor de 300 pg/mL hace poco probable la insuficiencia cardiaca. La obesidad da falsos normales.' },
      { prueba: 'Troponina', utilidad: 'Con dolor de pecho, o con sudor o falta de aire sin explicación.' },
      { prueba: 'Biometría, química, función hepática y TSH', utilidad: 'Buscan lo que imita o descompensa: anemia, preeclampsia, falla renal o hipertiroidismo.' },
      { prueba: 'Dímero D', utilidad: 'No está validado en el embarazo. Un valor normal orienta más que uno alto. El estudio de embolia está en el tema Enfermedad tromboembólica venosa.' }
    ],
    no_invasivos: [
      { metodo: 'Bandera roja', interpretacion: 'Una sola basta', cutoff: 'Valorar hoy o internar' },
      { metodo: 'Tres categorías', interpretacion: 'Al menos un dato en síntomas, en factores de riesgo y en exploración', cutoff: 'Estudiar en 1 semana o menos' },
      { metodo: 'Suma de datos', interpretacion: '4 o más en total', cutoff: 'Estudiar en 1 semana o menos' },
      { metodo: 'Electrocardiograma', interpretacion: 'Normal en el embarazo: eje algo a la izquierda y T invertida en DIII, V1 y V2', cutoff: 'Un trazo normal no descarta miocardiopatía' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma', hallazgos: 'El estudio central. Sin radiación. Pedirlo con péptido o troponina altos, soplo, arritmia, saturación de 94 % o menos, o sospecha de insuficiencia cardiaca.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Dosis mínima para el feto. Con falta de aire sin causa, tos, dolor o estertores.' },
      { modalidad: 'Angiotomografía', hallazgos: 'Si se sospecha disección o embolia, se hace. El feto recibe mucho menos de 50 mGy en la de arterias pulmonares.' },
      { modalidad: 'Resonancia sin gadolinio', hallazgos: 'Para seguir la aorta o estudiar el músculo. Sin radiación.' },
      { modalidad: 'Coronariografía', hallazgos: 'Con infarto o sospecha fuerte. No se retrasa por el embarazo.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Primero va la clase de la OMS, que depende de la enfermedad. El puntaje CARPREG II afina el riesgo. Ninguno sustituye al equipo: en una serie de 2026, los tres puntajes más usados predijeron más complicaciones de las que hubo.',
    escalas: [
      { nombre: '¿Molestia del embarazo o corazón? (calculadora disponible)', componentes: 'Síntomas, factores de riesgo y exploración.', formula: 'Una bandera roja, un dato en cada categoría, o 4 datos en total.', interpretacion: 'Cualquiera de las tres obliga a estudiar el corazón.' },
      { nombre: 'Clase de riesgo de la OMS modificada (calculadora disponible)', componentes: 'La cardiopatía y su gravedad.', formula: 'I, II, II a III, III y IV.', interpretacion: 'Desde II a III participa un equipo especializado. En IV el embarazo está contraindicado.' },
      { nombre: 'CARPREG II (calculadora disponible)', componentes: 'Diez datos, de 1 a 3 puntos.', formula: '0 a 1: 5 %. 2: 10 %. 3: 15 %. 4: 22 %. Más de 4: 41 %.', interpretacion: 'Hoy suele exagerar el riesgo. Sirve para afinar, no para prohibir.' },
      { nombre: 'Fármaco del corazón: embarazo y lactancia (calculadora disponible)', componentes: 'Fármaco que toma.', formula: 'Seguir, cambiar o suspender.', interpretacion: 'Revisarlo antes del embarazo, y otra vez antes del alta.' },
      { nombre: 'Válvula mecánica: anticoagulante por etapa (calculadora disponible)', componentes: 'Etapa, dosis de warfarina, anti-Xa y posición.', formula: 'Primer trimestre: depende de la dosis. Hasta la 36: warfarina. Después: heparina.', interpretacion: 'Nunca dejarla sin anticoagulante.' },
      { nombre: 'Aorta dilatada y embarazo (calculadora disponible)', componentes: 'Enfermedad, diámetro y antecedentes.', formula: 'Clase IV: Marfan más de 45 mm; bicúspide más de 50 mm; Loeys-Dietz más de 40 mm; Turner más de 25 mm/m².', interpretacion: 'Dolor de pecho: descartar disección, con cualquier diámetro.' },
      { nombre: 'Miocardiopatía periparto: primeras decisiones (calculadora disponible)', componentes: 'Momento, fracción de expulsión, diámetro, trombo y presión.', formula: 'Fracción menor de 45 % sin otra causa.', interpretacion: 'Peor pronóstico con fracción menor de 30 % o diámetro de 60 mm o más.' },
      { nombre: 'Heparina y bloqueo espinal: cuánto esperar (calculadora disponible)', componentes: 'Esquema y horas desde la última dosis.', formula: 'Enoxaparina: 12 horas la profiláctica y 24 la terapéutica.', interpretacion: 'La heparina no fraccionada exige además TTPa normal.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Consejo antes del embarazo', color: '#3f6b52',
      definicion: 'La consulta que más muertes evita. Se ofrece a toda mujer con cardiopatía en edad fértil, desde la adolescencia, aunque no lo pregunte.',
      factores_riesgo: ['Insuficiencia cardiaca, embolia o arritmia previas', 'NYHA III o IV, o cianosis', 'Obstrucción del lado izquierdo', 'Fracción de expulsión baja', 'Válvula mecánica'],
      clinica: '¿Desea un embarazo, y cuándo? ¿Qué usa para evitarlo? ¿Qué fármacos toma? ¿Hay muerte súbita o cardiopatía en la familia?',
      criterios_dx: 'Se define la clase de riesgo con historia, exploración, electrocardiograma y ecocardiograma. En valvulopatía o congénita se suma prueba de esfuerzo; en enfermedad de la aorta, resonancia.',
      laboratorio: 'BNP o NT-proBNP basal: sirve para comparar si después hay síntomas.',
      tx_medico: 'Corregir antes lo corregible: válvula estrecha, aorta dilatada, coartación. Ofrecer consejo genético si la enfermedad se hereda.',
      tx_farmacologico: 'Cambiar antes: inhibidor de la enzima, ARA-II, sacubitril, espironolactona, atenolol, gliflozina, anticoagulante oral directo y estatina.',
      criterios_tips: 'No decir solo «usted no puede embarazarse». Dar el riesgo con números, las opciones y el método anticonceptivo.',
      criterios_trasplante: 'Equipo de corazón y embarazo, desde la clase II a III.',
      algoritmo: ['¿Desea embarazo?', 'Clase de riesgo', 'Corregir lesiones', 'Cambiar fármacos', 'Plan o anticoncepción']
    },
    {
      nombre: 'Clase de riesgo de la OMS', color: '#6b4a7a', figura: 'clases',
      definicion: 'Ordena la cardiopatía por el riesgo de la madre. Es la clasificación más aceptada.',
      epidemiologia: 'En una serie de 2026 hubo complicación cardiaca en 1.6 % de la clase I, 3.5 % de la II y 13 % de la III.',
      criterios_dx: 'Clase IV: hipertensión arterial pulmonar, fracción menor de 30 % o NYHA III o IV, estenosis mitral grave, estenosis aórtica grave con síntomas, periparto con función aún baja, aorta muy dilatada, Ehlers-Danlos vascular y coartación grave.',
      complementarios: 'Suben el riesgo dentro de cada clase: arritmia compleja, insuficiencia cardiaca, embolia o endocarditis previas.',
      tx_medico: 'Clase I: cardiología una vez. Clase II: cada trimestre. Clases III y IV: tercer nivel, con revisión cada 2 a 4 semanas.',
      criterios_tips: 'No usar la clase para obligar. En la IV se habla de interrumpir como opción, con apoyo psicológico, y se respeta su decisión.',
      criterios_trasplante: 'Tercer nivel: clases III y IV, siempre.',
      algoritmo: ['Diagnóstico exacto', 'Clase', 'Antecedentes que suben el riesgo', '¿Dónde se atiende?', 'Plan escrito']
    },
    {
      nombre: 'Anticoncepción en la cardiópata', color: '#3f6b52',
      definicion: 'El método más seguro es el que evita un embarazo peligroso. El estrógeno es el problema, no la hormona en general.',
      criterios_dx: 'Sin estrógeno: hipertensión, válvula mecánica o valvulopatía complicada, fibrilación auricular, cianosis, Eisenmenger, hipertensión pulmonar, infarto o embolia cerebral previos y disfunción ventricular.',
      tx_medico: 'De elección: implante o dispositivo intrauterino. No dependen de acordarse y fallan muy poco.',
      tx_farmacologico: 'Implante de etonogestrel o dispositivo con levonorgestrel. La inyección trimestral es segunda opción, y se evita con hipertensión sin control.',
      tx_intervencionista: 'Con hipertensión pulmonar, Fontan o cianosis, colocar el dispositivo en hospital: el dolor puede dar una reacción vagal grave.',
      complementarios: 'Bosentán reduce la eficacia de las pastillas anticonceptivas.',
      criterios_tips: 'No bastan el preservativo ni el ritmo en clases III y IV. No negar todos los métodos por miedo: el embarazo es más riesgoso.',
      seguimiento_ambulatorio: 'Dejarlo resuelto antes del alta por el parto.',
      algoritmo: ['Clase de riesgo', '¿Estrógeno contraindicado?', 'Implante o dispositivo', 'Colocar antes del alta']
    },
    {
      nombre: 'Fármacos: qué cambiar', color: '#8c2e3a', figura: 'farmacos',
      definicion: 'La regla corta: betabloqueador, hidralazina y heparina sí. Inhibidor de la enzima, ARA-II, espironolactona y anticoagulante oral directo, no.',
      clinica: 'Preguntar por embarazo posible antes de recetar. Un retraso menstrual obliga a revisar la receta ese día.',
      criterios_dx: 'Contraindicados en el embarazo: inhibidor de la enzima, ARA-II, sacubitril, espironolactona, atenolol, ivabradina, gliflozina, anticoagulante oral directo, bosentán y riociguat.',
      laboratorio: 'Ajustar con la respuesta: en el embarazo cambian el volumen y el aclaramiento, y pueden hacer falta más dosis o tomas más cercanas.',
      tx_farmacologico: 'Cambios útiles: enalapril por hidralazina con nitrato, atenolol por metoprolol o labetalol, y apixabán por enoxaparina.',
      complementarios: 'Lactancia: enalapril, captopril, warfarina, heparina, metoprolol y nifedipino son compatibles.',
      dx_diferencial: 'Estatina: la revisión de 2021 la contraindica; la guía holandesa de 2026 permite continuarla en riesgo muy alto. Lo decide cardiología.',
      criterios_tips: 'No suspender un betabloqueador o un anticoagulante sin sustituto. No prohibir la lactancia por costumbre.',
      algoritmo: ['Lista completa', '¿Contraindicado?', 'Cambiar el mismo día', 'Revisar otra vez para lactancia']
    },
    {
      nombre: 'Síntoma: ¿normal o corazón?', color: '#8c2e3a', figura: 'alarma',
      definicion: 'La falta de aire leve es común en el embarazo. La que avanza, aparece en reposo o impide acostarse, no lo es.',
      epidemiologia: 'Entre 64 mujeres que murieron, 34 % recibió el diagnóstico en el posparto y 48 % en la autopsia.',
      factores_riesgo: ['40 años o más', 'Obesidad con IMC de 35 o más', 'Hipertensión crónica o del embarazo', 'Diabetes previa', 'Tabaco, alcohol o cocaína', 'Quimioterapia previa'],
      clinica: '¿Con cuántas almohadas duerme? ¿Qué ya no puede hacer? ¿Va peor que la semana pasada? Tomar siempre los cinco signos vitales y oír el tórax.',
      criterios_dx: 'Se estudia con una bandera roja, con un dato en cada categoría (síntoma, factor y exploración) o con 4 datos en total.',
      laboratorio: 'BNP o NT-proBNP a todas las que se estudian. Troponina si hay dolor o falta de aire sin explicación.',
      imagen: 'Ecocardiograma con cualquier resultado alterado. Radiografía con tos, dolor o estertores.',
      dx_diferencial: 'Embolia pulmonar, preeclampsia con edema pulmonar, asma, neumonía, anemia e hipertiroidismo.',
      criterios_uci: 'Saturación de 94 % o menos, 30 respiraciones o más, o sistólica de 160 o más.',
      criterios_tips: 'No llamar «ansiedad» ni «cansancio de mamá» a una falta de aire nueva sin medir saturación y péptido.',
      algoritmo: ['Signos vitales', '¿Bandera roja?', 'Contar datos', 'ECG y BNP', 'Ecocardiograma']
    },
    {
      nombre: 'Insuficiencia cardiaca aguda', color: '#a0455a',
      definicion: 'Es la complicación más frecuente que lleva a la muerte materna en la cardiópata. Cerca de 60 % ocurre después del parto.',
      factores_riesgo: ['Estenosis mitral o aórtica', 'Miocardiopatía previa', 'Preeclampsia', 'Líquidos intravenosos en exceso', 'Infección, anemia o arritmia'],
      clinica: 'Ortopnea, tos, estertores y venas del cuello llenas. El edema de piernas solo no la define.',
      criterios_dx: 'BNP mayor de 100 o NT-proBNP mayor de 300 pg/mL apoyan el diagnóstico. El ecocardiograma dice la causa.',
      laboratorio: 'Péptido, troponina, electrolitos, función renal, TSH, biometría y marcadores de infección.',
      dx_diferencial: 'Donde hay fiebre reumática, una estenosis mitral puede debutar así en el segundo trimestre. También infarto, embolia, miocarditis y periparto.',
      tx_medico: 'Sentada, oxígeno si la saturación es menor de 90 %, y ventilación no invasiva si no mejora. Acostarla del lado izquierdo, no boca arriba.',
      tx_farmacologico: 'Furosemida 20 a 40 mg intravenosa. Con sistólica mayor de 110: nitroglicerina, 10 a 20 mcg/min, y subir cada 15 minutos hasta 200. Choque: noradrenalina.',
      criterios_uci: 'Sistólica menor de 90, necesidad de ventilación, o saturación que no sube.',
      criterios_tips: 'No dar inhibidor de la enzima si sigue embarazada. No bajar la presión de golpe: cae el flujo a la placenta.',
      criterios_trasplante: 'Cardiología, obstetricia, anestesia y neonatología, desde el primer momento. El parto puede ser parte del tratamiento.',
      algoritmo: ['Sentarla y oxígeno', 'Furosemida', 'Nitroglicerina si la presión lo permite', 'Ecocardiograma', '¿Parto?']
    },
    {
      nombre: 'Miocardiopatía periparto', color: '#a0455a', figura: 'periparto',
      definicion: 'Insuficiencia cardiaca nueva al final del embarazo o en los meses siguientes, con fracción de expulsión menor de 45 % y sin otra causa.',
      epidemiologia: 'Cerca de 1 en 2000 partos, con grandes diferencias entre países. Tres de cada cuatro se diagnostican en el primer mes después del parto; 45 %, en la primera semana.',
      factores_riesgo: ['Preeclampsia o hipertensión', 'Embarazo gemelar', 'Edad mayor', 'Varios partos', 'Ascendencia africana', 'Tabaco', 'Familiar con miocardiopatía'],
      clinica: 'Falta de aire que avanza, tos nocturna y ortopnea. A veces empieza con una embolia o una arritmia.',
      criterios_dx: 'Fracción menor de 45 %, momento compatible y exclusión de otra causa. El electrocardiograma está alterado en más de 90 %, pero ninguno es típico.',
      laboratorio: 'BNP menor de 100 o NT-proBNP menor de 300 la hace improbable. NT-proBNP mayor de 900 se asocia a peor recuperación.',
      imagen: 'Ecocardiograma: fracción, diámetro y trombo en la punta.',
      dx_diferencial: 'Miocarditis, infarto, Takotsubo, embolia pulmonar o amniótica, preeclampsia grave y valvulopatía no conocida.',
      tx_farmacologico: 'Embarazada: furosemida si hay congestión, metoprolol e hidralazina con nitrato, que puede bajar mucho la presión. Después del parto: el tratamiento completo de fracción baja. Heparina al menos profiláctica con fracción de 35 % o menos.',
      tx_medico: 'Bromocriptina: 2.5 mg cada 12 horas por 2 semanas y luego 2.5 mg al día por 6 semanas. Puede sumarse en casos moderados o graves, siempre con heparina. Falta un ensayo grande.',
      complementarios: 'Se propone estudio genético. La bromocriptina corta la lactancia y puede causar espasmo coronario.',
      criterios_uci: 'Hipotensión, bajo gasto o arritmia ventricular. Usar levosimendán antes que dobutamina.',
      seguimiento_ambulatorio: 'Mantener el tratamiento al menos 12 meses después de recuperarse por completo.',
      pronostico: 'Cerca de la mitad se recupera, un cuarto queda igual y un cuarto empeora. Va peor con fracción menor de 30 % o diámetro de 60 mm o más. En una serie de 34 mujeres con otro embarazo, 53 % recayó y 12 % murió.',
      algoritmo: ['Péptido y ecocardiograma', 'Excluir otra causa', 'Fármacos según embarazo o posparto', 'Heparina', 'Anticoncepción']
    },
    {
      nombre: 'Infarto y disección coronaria', color: '#8c2e3a',
      definicion: 'La causa más frecuente no es la placa: es la disección espontánea de una coronaria. Más de dos tercios de las disecciones del embarazo ocurren en el posparto.',
      epidemiologia: 'En una revisión: disección 43 %, placa 27 %, trombosis 17 % y coronarias normales 9 %. Muere 4.5 % en el hospital.',
      factores_riesgo: ['Edad mayor', 'Tabaco', 'Hipertensión o preeclampsia', 'Diabetes', 'Tratamiento de fertilidad', 'Varios partos', 'Cocaína'],
      clinica: 'Dolor de pecho o falta de aire súbita. En una mujer sin factores de riesgo, pensar en disección coronaria.',
      criterios_dx: 'Igual que fuera del embarazo: síntomas, troponina, electrocardiograma y ecocardiograma. La coronariografía confirma la causa.',
      laboratorio: 'Troponina elevada: es del corazón hasta demostrar lo contrario. El embarazo no la explica.',
      imagen: 'Coronariografía si está indicada. Por debajo de 50 mGy no se han descrito malformaciones, y el estudio casi siempre queda muy por debajo.',
      dx_diferencial: 'Disección de aorta, embolia pulmonar, miocarditis y espasmo por ergonovina, terbutalina o bromocriptina.',
      tx_medico: 'Disección coronaria estable: conservador. Al identificarla se retira la heparina.',
      tx_farmacologico: 'Aspirina a dosis baja y metoprolol. Clopidogrel si hay stent. Evitar prasugrel y ticagrelor.',
      tx_intervencionista: 'Infarto con elevación del ST o inestable: angioplastia primaria. Trombólisis solo si no hay sala: puede extender una disección.',
      criterios_tips: 'No dar ergonovina ni metilergonovina para el sangrado posparto a una mujer con enfermedad coronaria.',
      seguimiento_ambulatorio: 'La disección coronaria recurrió en cerca de 15 % de 32 embarazos posteriores. Anticoncepción sin estrógeno.',
      algoritmo: ['ECG en 10 minutos', 'Troponina', 'Hemodinamia', '¿Disección coronaria?', 'Retirar heparina']
    },
    {
      nombre: 'Disección de aorta', color: '#8c2e3a',
      definicion: 'Dolor intenso y súbito en pecho, cuello o espalda. Es más frecuente en el tercer trimestre y el posparto temprano.',
      factores_riesgo: ['Marfan, Loeys-Dietz o Ehlers-Danlos vascular', 'Aorta bicúspide dilatada', 'Turner', 'Hipertensión', 'Disección en la familia'],
      clinica: 'Tomar pulsos y presión en los dos brazos. Buscar soplo diastólico y déficit neurológico.',
      criterios_dx: 'Toda mujer embarazada o en posparto con dolor de pecho la tiene en su lista de causas.',
      imagen: 'Angiotomografía con contraste o resonancia sin contraste, de inmediato.',
      dx_diferencial: 'Infarto, embolia pulmonar, neumotórax y perforación.',
      tx_medico: 'Bajar presión y frecuencia mientras se traslada.',
      tx_intervencionista: 'Tipo A: cirugía urgente en cualquier trimestre. Si el feto es viable, cesárea justo antes. Tipo B sin complicación: tratamiento médico.',
      criterios_uci: 'Siempre.',
      criterios_tips: 'No esperar una troponina ni evitar la tomografía por el embarazo.',
      pronostico: 'Muere 8.6 % de las madres y cerca de la mitad de los fetos.',
      algoritmo: ['Sospechar', 'Tomografía ya', 'Presión y frecuencia', 'Tipo A: cirugía', '¿Feto viable?']
    },
    {
      nombre: 'Arritmias', color: '#8a6a2e',
      definicion: 'Las palpitaciones son comunes, y solo cerca de 10 % corresponde a una arritmia. Una arritmia nueva obliga a buscar daño estructural.',
      clinica: '¿Empiezan y terminan de golpe? ¿Hay desmayo? ¿Muerte súbita en la familia?',
      criterios_dx: 'Electrocardiograma durante el síntoma o Holter, y ecocardiograma.',
      laboratorio: 'Potasio, magnesio, TSH y biometría.',
      tx_medico: 'Inestable: cardioversión eléctrica sincronizada. Es segura en todo el embarazo. Vigilar al feto.',
      tx_farmacologico: 'Taquicardia supraventricular estable: maniobras vagales y adenosina 6 mg, luego 12. Después, metoprolol y, si no basta, verapamilo.',
      complementarios: 'Fibrilación auricular: controlar la frecuencia con metoprolol o digoxina y anticoagular con heparina. Los puntajes de embolia no están validados en el embarazo.',
      tx_intervencionista: 'Ablación solo si es refractaria, después del primer trimestre y con mínima radiación. El desfibrilador implantado no impide el embarazo.',
      criterios_tips: 'No dar amiodarona de primera línea, ni anticoagulante oral directo.',
      algoritmo: ['¿Estable?', 'ECG de 12 derivaciones', 'Vagales y adenosina', 'Betabloqueador', 'Ecocardiograma']
    },
    {
      nombre: 'Paro cardiaco en el embarazo', color: '#8c2e3a',
      definicion: 'Se reanima igual que a cualquier adulto, con tres añadidos: desplazar el útero, vía venosa por arriba del diafragma y cesárea pronta.',
      clinica: 'Útero a la altura del ombligo o por arriba: comprime la vena cava y la aorta.',
      criterios_dx: 'Buscar la causa: sangrado, anestesia, embolia, infarto, disección, magnesio, sepsis y eclampsia.',
      tx_medico: 'Una persona desplaza el útero a la izquierda, con las manos, durante toda la reanimación.',
      tx_farmacologico: 'Mismos fármacos y mismas dosis que en cualquier adulto.',
      tx_intervencionista: 'Desfibrilar sin demora y con la energía habitual. Si no hay pulso a los 4 minutos, cesárea en el mismo sitio, sin trasladarla.',
      criterios_tips: 'No detener las compresiones para oír al feto. No poner la vía en la pierna.',
      pronostico: 'La cesárea busca salvar a la madre: libera la vena cava. No la daña.',
      algoritmo: ['Compresiones', 'Útero a la izquierda', 'Desfibrilar', 'Pedir obstetricia al minuto cero', 'Cesárea a los 4 minutos']
    },
    {
      nombre: 'Estenosis mitral', color: '#6b4a7a',
      definicion: 'La lesión reumática que peor tolera el embarazo. Más frecuencia cardiaca es menos tiempo para llenar el ventrículo, y la sangre se queda en el pulmón.',
      epidemiologia: 'La fiebre reumática causa cerca de la mitad de las cardiopatías del embarazo en Brasil. Muchas mujeres no sabían que la tenían.',
      clinica: 'Debuta con edema pulmonar o fibrilación auricular en el segundo trimestre. El soplo diastólico es suave: hay que buscarlo acostada del lado izquierdo.',
      criterios_dx: 'Grave, clase IV: área menor de 1.5 cm². La forma leve ya es clase III, porque puede descompensarse.',
      laboratorio: 'Biometría y TSH: la anemia y el hipertiroidismo aceleran el corazón y la descompensan.',
      tx_medico: 'Reposo relativo, menos sal y tratar anemia o infección. Seguir la penicilina benzatínica: 1.2 millones cada 21 días.',
      tx_farmacologico: 'Metoprolol para bajar la frecuencia y furosemida si hay congestión. Heparina si hay fibrilación auricular, trombo, embolia previa o estenosis grave.',
      tx_intervencionista: 'Si sigue en NYHA III o IV: valvuloplastia con balón, de preferencia en el segundo trimestre, sin trombo ni insuficiencia mitral grave.',
      criterios_tips: 'No tratar la taquicardia con líquidos. La fibrilación auricular aguda mal tolerada se cardiovierte.',
      seguimiento_ambulatorio: 'Vigilar 72 horas o más después del parto: suele necesitar diurético.',
      algoritmo: ['Ecocardiograma', 'Bajar la frecuencia', 'Diurético', '¿Anticoagular?', 'Balón si no cede']
    },
    {
      nombre: 'Estenosis aórtica e insuficiencias', color: '#6b4a7a',
      definicion: 'Las válvulas estrechas empeoran con el embarazo. Las que fugan se toleran mejor, porque bajan las resistencias.',
      clinica: 'Estenosis aórtica: angina, desmayo o falta de aire. En la insuficiencia, el aviso es la falta de aire después del parto.',
      criterios_dx: 'Estenosis aórtica de clase IV: área menor de 1.0 cm² o gradiente máximo mayor de 50 mmHg. Prueba de esfuerzo antes del embarazo si no tiene síntomas.',
      laboratorio: 'Péptido natriurético basal y en cada cambio de síntomas.',
      tx_farmacologico: 'Diurético con cuidado si hay congestión y control de la frecuencia. En la insuficiencia: diurético e hidralazina.',
      tx_intervencionista: 'Estenosis aórtica con desmayo o insuficiencia cardiaca que no cede: valvuloplastia con balón, como puente hasta el parto.',
      complementarios: 'Insuficiencia con síntomas o función baja: operar antes del embarazo.',
      criterios_tips: 'En la estenosis aórtica, evitar la hipotensión: anestesia regional lenta y nada de vasodilatador de prisa.',
      criterios_trasplante: 'Tercer nivel toda válvula grave, con o sin síntomas.',
      algoritmo: ['¿Estrecha o fuga?', 'Gravedad', 'Síntomas', 'Diurético y frecuencia', 'Balón si no cede']
    },
    {
      nombre: 'Válvula mecánica', color: '#8a6a2e', figura: 'valvula',
      definicion: 'Clase III. La madre necesita anticoagulante todo el embarazo y ningún esquema es seguro para los dos.',
      epidemiologia: 'Trombosis o embolia: 2.7 % con warfarina todo el embarazo, 5.8 % con heparina solo en el primer trimestre y 8.7 % con enoxaparina todo el embarazo. Nacidos vivos: 64.5, 79.9 y 92 %.',
      criterios_dx: 'Primer trimestre: con dosis alta de warfarina, cambiar a heparina. Con dosis baja, una guía acepta continuarla; otra advierte que el riesgo fetal persiste.',
      laboratorio: 'INR cada 1 a 2 semanas: 2.5 a 3.0 en aórtica y 3.0 a 3.5 en mitral. Anti-Xa cada semana: 0.8 a 1.2 a las 4 a 6 horas.',
      tx_farmacologico: 'Semanas 13 a 35: warfarina. Desde la 36: enoxaparina 1 mg/kg cada 12 horas o heparina en infusión.',
      tx_intervencionista: 'Parto programado desde la semana 37. En trabajo de parto con warfarina, o suspendida hace menos de 15 días: cesárea, por el riesgo de sangrado del feto.',
      criterios_uci: 'Falta de aire, dolor de pecho, hipotensión o datos de embolia: descartar trombosis de la válvula.',
      criterios_tips: 'No usar enoxaparina a dosis fija sin medir anti-Xa. No usar anticoagulante oral directo.',
      seguimiento_ambulatorio: 'Heparina a las 6 horas del parto vaginal o a las 12 de la cesárea. Warfarina a las 48 horas. Puede lactar.',
      algoritmo: ['Prueba de embarazo temprana', 'Dosis de warfarina', 'Elegir con ella', 'Internar en la 36', 'Reiniciar tras el parto']
    },
    {
      nombre: 'Trombosis de la válvula mecánica', color: '#8c2e3a',
      definicion: 'Urgencia que mata. Ocurre sobre todo al cambiar de warfarina a heparina.',
      factores_riesgo: ['Cambio reciente de anticoagulante', 'INR o anti-Xa por debajo de la meta', 'Posición mitral', 'Fibrilación auricular'],
      clinica: 'Falta de aire, dolor de pecho o hipotensión.',
      criterios_dx: 'Ecocardiograma transesofágico: es el estudio de referencia.',
      laboratorio: 'INR, anti-Xa o TTPa, según el anticoagulante que use.',
      tx_farmacologico: 'Sin obstrucción y estable: heparina a dosis plena, con control por imagen. Trombólisis si está crítica y no hay cirugía, o si es derecha. En una serie de embarazadas se usó alteplasa 25 mg en 6 horas, sin bolo ni heparina a la vez, y repetida: ninguna madre murió.',
      tx_intervencionista: 'Obstrucción con NYHA III o IV: cirugía urgente.',
      criterios_uci: 'Siempre.',
      criterios_tips: 'No esperar al ecocardiograma del día siguiente.',
      algoritmo: ['Sospechar', 'Heparina', 'Transesofágico hoy', '¿Obstruye?', 'Cirugía o trombólisis']
    },
    {
      nombre: 'Hipertensión pulmonar', color: '#8c2e3a',
      definicion: 'Clase IV. El ventrículo derecho no puede con más volumen. El embarazo está contraindicado.',
      epidemiologia: 'Mortalidad materna cercana a 30 % en las series que cita la guía brasileña. La mayoría muere en el primer mes después del parto.',
      clinica: 'Falta de aire, síncope, edema y segundo ruido fuerte. El síncope indica gravedad.',
      criterios_dx: 'El ecocardiograma estima la presión. El cateterismo derecho confirma el tipo. No confundir con la causada por una válvula izquierda, que se trata distinto.',
      laboratorio: 'BNP seriado y saturación.',
      tx_medico: 'Hablar pronto de la opción de interrumpir. Si continúa: revisión semanal desde la semana 16 e internar desde la 28, en un centro especializado.',
      tx_farmacologico: 'Permitidos: sildenafil, epoprostenol, treprostinil e iloprost. Contraindicados: bosentán, ambrisentán, macitentán y riociguat.',
      criterios_uci: 'Terapia intensiva varios días después del parto. Profilaxis de trombosis.',
      criterios_tips: 'No suspender de golpe el vasodilatador pulmonar. No sobrecargar de líquidos.',
      criterios_trasplante: 'Centro de hipertensión pulmonar, el mismo día del diagnóstico.',
      algoritmo: ['Confirmar el tipo', 'Consejo honesto', 'Cambiar fármacos teratógenos', 'Tercer nivel', 'Vigilar 1 mes después']
    },
    {
      nombre: 'Aorta dilatada', color: '#7a4a2f',
      definicion: 'Las hormonas debilitan la pared y el gasto la estira. El riesgo depende de la enfermedad más que del número.',
      epidemiologia: 'En Marfan, la disección ocurre en cerca de 10 % con más de 40 mm y en 1 % o menos por debajo.',
      factores_riesgo: ['Disección propia o en la familia', 'Crecimiento rápido', 'Hipertensión', 'Insuficiencia aórtica'],
      criterios_dx: 'Clase IV: Marfan más de 45 mm, bicúspide más de 50, Loeys-Dietz más de 40, Turner más de 25 mm/m² y todo Ehlers-Danlos vascular.',
      imagen: 'Antes del embarazo, toda la aorta. Durante: cada trimestre, o cada 4 a 8 semanas si mide más de 40 mm. Seguir hasta 6 meses después.',
      tx_medico: 'Presión menor de 140/90.',
      tx_farmacologico: 'Betabloqueador durante todo el embarazo y el posparto. Metoprolol o labetalol; atenolol no.',
      tx_intervencionista: 'Crece más de 5 mm: decidir entre cirugía y parto. Vía de parto: cesárea en clase IV. Entre 40 y 45 mm con Marfan, las fuentes difieren.',
      criterios_uci: 'Dolor de pecho o espalda: descartar disección, mida lo que mida.',
      complementarios: 'Marfan, Loeys-Dietz y Ehlers-Danlos vascular se heredan en 50 %.',
      algoritmo: ['Enfermedad', 'Diámetro', 'Operar antes si toca', 'Betabloqueador', 'Imagen seriada']
    },
    {
      nombre: 'Cardiopatía congénita', color: '#3d5a73',
      definicion: 'La mayoría puede tener un embarazo con buen final. El riesgo depende de lo que quedó sin resolver.',
      epidemiologia: 'En un registro internacional murió 0.2 %. Hubo insuficiencia cardiaca en 5 % de las formas simples o moderadas y en 13 % de las complejas.',
      criterios_dx: 'Riesgo alto: cianosis, Fontan, ventrículo derecho sistémico, obstrucción izquierda grave, función baja e hipertensión pulmonar.',
      clinica: 'Tomar saturación en cada visita. Fontan: arritmia, trombosis y pérdida del embarazo.',
      laboratorio: 'Fontan: pruebas de hígado y riñón al inicio.',
      imagen: 'Ecocardiograma al inicio y entre las semanas 28 y 32 si hay lesión residual. Coartación: resonancia de aorta y de cráneo.',
      tx_farmacologico: 'Coartación: valorar aspirina a dosis baja desde el segundo trimestre, por el riesgo de preeclampsia.',
      tx_medico: 'Cortocircuito sin cerrar: filtro en las vías venosas, para evitar una embolia paradójica.',
      complementarios: 'Ecocardiograma fetal entre las semanas 18 y 22. El riesgo de cardiopatía en el hijo es de 3 a 5 %, y mayor en algunos síndromes.',
      seguimiento_ambulatorio: 'Coartación: la presión sube más entre los días 3 y 8 después del parto.',
      criterios_tips: 'No prohibir el embarazo a toda mujer «operada del corazón».',
      algoritmo: ['Reporte de su cirugía', 'Lesión residual', 'Clase', 'Equipo de congénitas', 'Eco fetal']
    },
    {
      nombre: 'Miocardiopatía hipertrófica y QT largo', color: '#3d5a73',
      definicion: 'Dos enfermedades heredadas que suelen tolerar bien el embarazo si no se suspende el betabloqueador.',
      clinica: 'Hipertrófica: desmayo o falta de aire si se deshidrata o sangra. QT largo: desmayo con ruido, susto o alarma.',
      criterios_dx: 'Hipertrófica: embarazo contraindicado con función muy baja u obstrucción grave con síntomas. QT largo: el riesgo dura hasta 9 meses después del parto, sobre todo en el tipo 2.',
      laboratorio: 'QT largo: potasio y magnesio normales, siempre.',
      imagen: 'Hipertrófica: ecocardiograma cada trimestre, y ante cualquier hipotensión.',
      tx_farmacologico: 'Betabloqueador en el embarazo, el parto y la lactancia. En la hipertrófica, verapamilo o diltiazem son la alternativa.',
      tx_medico: 'Hipertrófica: si baja la presión, dar líquidos con cuidado y acostarla del lado izquierdo.',
      tx_intervencionista: 'Hipertrófica: evitar la raquídea de una sola dosis; mejor epidural lenta.',
      criterios_tips: 'QT largo: no dar fármacos que lo alarguen. Revisar el antiemético y el antibiótico.',
      criterios_trasplante: 'Genética, para la familia.',
      algoritmo: ['No suspender el betabloqueador', 'Hidratar', 'Eco o QT cada trimestre', 'Epidural lenta', 'Vigilar 9 meses']
    },
    {
      nombre: 'Parto en la cardiópata', color: '#a0455a',
      definicion: 'La vía preferida es la vaginal, con buena analgesia. Sangra menos, infecta menos y trombosa menos que la cesárea.',
      epidemiologia: 'En el registro europeo, la cesárea programada no mejoró a la madre y empeoró el resultado del recién nacido.',
      criterios_dx: 'Cesárea por el corazón: insuficiencia cardiaca aguda, aorta muy dilatada o disección, obstrucción izquierda grave, coartación grave, o trabajo de parto con warfarina.',
      tx_medico: 'Plan escrito y a la vista desde la semana 28. Valorar inducción entre las semanas 39 y 40. Acostada del lado izquierdo y con pocos líquidos.',
      tx_farmacologico: 'Oxitocina en infusión lenta, nunca en bolo rápido: baja la presión de golpe.',
      tx_intervencionista: 'Expulsivo corto, con fórceps o vacío, en obstrucción, aorta o Fontan. Desfibrilador implantado: dejar activa solo la zona de fibrilación ventricular durante el parto, y reprogramar después.',
      criterios_uci: 'Clases III y IV: de 24 a 48 horas después del parto.',
      criterios_tips: 'No usar ergonovina ni metilergonovina: causan espasmo coronario e hipertensión. No frenar el parto con terbutalina.',
      algoritmo: ['Plan en la semana 28', 'Vaginal con epidural', 'Pocos líquidos', 'Oxitocina lenta', 'Vigilar 48 horas']
    },
    {
      nombre: 'Anestesia y anticoagulante', color: '#2f6f73',
      definicion: 'El dolor acelera el corazón: la epidural ayuda. El riesgo es un hematoma espinal si se coloca demasiado pronto tras la heparina.',
      epidemiologia: 'El hematoma espinal ocurre en cerca de 1 en 200 000 partos.',
      criterios_dx: 'Esperar 12 horas tras enoxaparina profiláctica y 24 tras la terapéutica. Heparina no fraccionada: de 4 a 6 horas con 5000 U, 12 con dosis intermedia y 24 con dosis alta.',
      laboratorio: 'Con heparina no fraccionada, TTPa normal o anti-Xa indetectable antes del bloqueo.',
      tx_farmacologico: 'La aspirina a dosis baja no impide el bloqueo. Clopidogrel: suspender 7 días antes.',
      tx_medico: 'Consulta con anestesia desde el segundo trimestre en clases altas.',
      dx_diferencial: 'Debilidad de piernas que no se quita, dolor de espalda o retención de orina: hematoma espinal. Resonancia urgente.',
      criterios_tips: 'No reiniciar la heparina sin hablar con quien puso el catéter.',
      criterios_trasplante: 'Anestesiología con experiencia en cardiopatía.',
      algoritmo: ['¿Qué heparina?', 'Hora de la última dosis', 'TTPa si aplica', 'Bloqueo', 'Hora de reinicio']
    },
    {
      nombre: 'Primeros días después del parto', color: '#a0455a', figura: 'puerperio',
      definicion: 'La sangre del útero vuelve a la circulación en 24 a 72 horas. Es la ventana del edema pulmonar.',
      factores_riesgo: ['Clases III y IV', 'Estenosis mitral o aórtica', 'Preeclampsia', 'Cesárea', 'Hemorragia o transfusión'],
      clinica: 'Preguntar cada día: ¿puede dormir acostada?, ¿sube un piso?, ¿tose de noche? Pesarla y medir líquidos.',
      criterios_dx: 'Falta de aire nueva después del parto: péptido y ecocardiograma, no solo observación.',
      laboratorio: 'BNP o NT-proBNP si hay síntomas. Biometría si sangró.',
      tx_farmacologico: 'Diurético temprano si retiene líquido. Heparina profiláctica según el riesgo. Iniciar enalapril si lo necesita y ya no está embarazada.',
      tx_medico: 'Movilizar pronto y limitar líquidos intravenosos.',
      criterios_uci: 'Saturación de 94 % o menos, taquicardia que no cede o presión de 160/110 o más.',
      seguimiento_ambulatorio: 'Presión en las primeras 72 horas y otra vez antes de 10 días. Anticoncepción antes del alta.',
      criterios_tips: 'No dar de alta con «es normal que se canse» si no se midió saturación caminando.',
      pronostico: 'Preeclampsia, diabetes gestacional o parto prematuro aumentan su riesgo cardiovascular a largo plazo: necesita control de por vida.',
      algoritmo: ['Peso y líquidos', 'Preguntar por ortopnea', 'Diurético temprano', 'Presión días 3 a 6', 'Cita pronta']
    },
    {
      nombre: 'Presión alta con cardiopatía', color: '#8a6a2e',
      definicion: 'Una presión de 160/110 o más que dura más de 15 minutos es una urgencia: puede sangrar el cerebro.',
      criterios_dx: 'Hipertensión: 140/90 o más. Meta de tratamiento en el embarazo: menos de 140/90.',
      clinica: 'Dolor de cabeza, luces, dolor en la boca del estómago o falta de aire: pensar en preeclampsia, también después del parto.',
      laboratorio: 'Biometría, plaquetas, creatinina, enzimas hepáticas y proteína en orina.',
      tx_farmacologico: 'Crisis: labetalol 10 a 20 mg intravenoso, hidralazina 5 mg intravenosa o nifedipino 10 a 20 mg por boca. De sostén: labetalol, nifedipino de liberación prolongada o metildopa.',
      tx_medico: 'Meta de la crisis: 140 a 150 / 90 a 100. No bajar más de prisa.',
      complementarios: 'Hidralazina sola acelera el corazón: mala idea en estenosis mitral o enfermedad coronaria.',
      dx_diferencial: 'El detalle de preeclampsia, eclampsia y HELLP está en Complicaciones graves del embarazo.',
      seguimiento_ambulatorio: 'La presión sube de nuevo entre los días 3 y 6. Medirla antes de 72 horas y otra vez antes de 10 días.',
      criterios_tips: 'Diastólica de 80 o menos: reducir el fármaco. Bajarla de más quita flujo a la placenta.',
      algoritmo: ['Repetir en 15 minutos', '¿160/110?', 'Fármaco ya', 'Buscar preeclampsia', 'Cita en 72 horas']
    },
    {
      nombre: 'Endocarditis', color: '#7a4a2f',
      definicion: 'Rara, pero muere cerca de una de cada tres madres. La fiebre sin foco en una mujer con válvula protésica es endocarditis hasta demostrar lo contrario.',
      factores_riesgo: ['Prótesis valvular', 'Cardiopatía con cianosis', 'Endocarditis previa', 'Drogas intravenosas'],
      clinica: 'Fiebre, soplo nuevo y embolias. Revisar dientes y encías.',
      criterios_dx: 'Igual que fuera del embarazo: hemocultivos y ecocardiograma, con transesofágico si hay prótesis.',
      tx_farmacologico: 'Prevención en procedimiento dental de riesgo: amoxicilina 2 g por boca, 1 hora antes, solo en las de alto riesgo. En el parto es controvertida: decide el equipo.',
      tx_medico: 'Cuidado dental en todo el embarazo: es la medida que más protege.',
      criterios_trasplante: 'Centro con cirugía cardiaca.',
      criterios_tips: 'No dar antibiótico «por si acaso» a una febril con prótesis sin tomar hemocultivos.',
      algoritmo: ['Fiebre y prótesis', 'Hemocultivos', 'Ecocardiograma', 'Antibiótico', 'Equipo quirúrgico']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lista breve para cuando una mujer con cardiopatía, conocida o sospechada, se interna durante el embarazo o las semanas después del parto.',
    parametros: [
      'Clase de la OMS, semanas de embarazo y ¿feto viable?',
      'Presión, frecuencia, respiración y saturación, sentada y al caminar',
      'Peso diario y balance de líquidos',
      'Lista de fármacos: qué está contraindicado hoy',
      'Anticoagulante: esquema, hora de la última dosis y laboratorio',
      'Electrocardiograma, péptido y ecocardiograma reciente',
      'Plan de parto escrito y teléfonos del equipo',
      'Anticoncepción acordada antes del alta'
    ],
    criterios_uci_general: 'Falta de aire en reposo. Saturación de 94 % o menos. Sistólica menor de 90, o presión de 160/110 o más. Arritmia sostenida. Dolor de pecho. Toda clase III o IV en las 24 a 48 horas después del parto.',
    criterios_tips_general: 'No retrasar una tomografía, una cardioversión o una angioplastia por el embarazo. No dejarla boca arriba en la segunda mitad. No pasar líquidos de rutina.',
    criterios_trasplante_general: 'Hoy: hipertensión pulmonar, disección, trombosis de válvula, periparto con hipotensión o estenosis grave con síntomas. En la semana: toda clase II a III o mayor que aún no tenga equipo.',
    prevencion: '<strong>Antes:</strong> consejo y anticoncepción. <strong>Durante:</strong> vacunas, hierro si falta, cuidado dental y pocos kilos de más. <strong>Después:</strong> presión en los primeros 10 días, y control cardiovascular a largo plazo si hubo preeclampsia.'
  }
};

export const compCites = {
  'Consejo antes del embarazo': { definicion: [3], factores_riesgo: [7], criterios_dx: [1, 3], laboratorio: [4], tx_medico: [1, 3], tx_farmacologico: [1, 5], criterios_trasplante: [2] },
  'Clase de riesgo de la OMS': { definicion: [1], epidemiologia: [7], criterios_dx: [1], complementarios: [1], tx_medico: [1], criterios_tips: [2], criterios_trasplante: [1] },
  'Anticoncepción en la cardiópata': { criterios_dx: [1, 3], tx_medico: [1, 3], tx_farmacologico: [1, 3], tx_intervencionista: [1], complementarios: [3], criterios_tips: [1], seguimiento_ambulatorio: [1] },
  'Fármacos: qué cambiar': { criterios_dx: [1, 3, 5], laboratorio: [2], tx_farmacologico: [1, 5], complementarios: [1, 3, 4], dx_diferencial: [2, 4], criterios_tips: [4] },
  'Síntoma: ¿normal o corazón?': { definicion: [1, 6], epidemiologia: [6], factores_riesgo: [6], criterios_dx: [6], laboratorio: [6], imagen: [6], criterios_uci: [6] },
  'Insuficiencia cardiaca aguda': { definicion: [1], factores_riesgo: [1], clinica: [4], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Miocardiopatía periparto': { definicion: [1, 2], epidemiologia: [5], factores_riesgo: [1, 5], clinica: [1], criterios_dx: [1, 5], laboratorio: [5], imagen: [5], dx_diferencial: [1], tx_farmacologico: [1, 5], tx_medico: [1, 2, 4], complementarios: [1, 2], criterios_uci: [1, 5], seguimiento_ambulatorio: [2], pronostico: [1, 5] },
  'Infarto y disección coronaria': { definicion: [1, 4], epidemiologia: [1, 4], factores_riesgo: [1, 4], criterios_dx: [1], laboratorio: [1], imagen: [4], dx_diferencial: [1], tx_medico: [4], tx_farmacologico: [1, 2, 4], tx_intervencionista: [4], criterios_tips: [1], seguimiento_ambulatorio: [4] },
  'Disección de aorta': { definicion: [1, 3], factores_riesgo: [1, 3], criterios_dx: [1], imagen: [3], tx_medico: [1], tx_intervencionista: [3], pronostico: [3] },
  'Arritmias': { definicion: [1], criterios_dx: [1], laboratorio: [1, 4], tx_medico: [1], tx_farmacologico: [1], complementarios: [1, 4], tx_intervencionista: [4], criterios_tips: [1] },
  'Paro cardiaco en el embarazo': { definicion: [1], clinica: [1], criterios_dx: [1], tx_medico: [1, 4], tx_farmacologico: [1], tx_intervencionista: [1], pronostico: [1] },
  'Estenosis mitral': { definicion: [3], epidemiologia: [1], clinica: [1], criterios_dx: [3], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 3], tx_intervencionista: [1, 3], criterios_tips: [1], seguimiento_ambulatorio: [3] },
  'Estenosis aórtica e insuficiencias': { definicion: [1], clinica: [1, 3], criterios_dx: [3], laboratorio: [4], tx_farmacologico: [1, 3], tx_intervencionista: [1], complementarios: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Válvula mecánica': { definicion: [1], epidemiologia: [3], criterios_dx: [1, 2], laboratorio: [1, 3], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [2], seguimiento_ambulatorio: [1, 3] },
  'Trombosis de la válvula mecánica': { definicion: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1] },
  'Hipertensión pulmonar': { definicion: [1, 3], epidemiologia: [1, 3], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 3], criterios_uci: [3] },
  'Aorta dilatada': { definicion: [1], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [1, 3], imagen: [3], tx_medico: [3], tx_farmacologico: [1, 3], tx_intervencionista: [1, 3], criterios_uci: [1], complementarios: [3] },
  'Cardiopatía congénita': { definicion: [3], epidemiologia: [3], criterios_dx: [1, 3], clinica: [3], laboratorio: [3], imagen: [3], tx_farmacologico: [3], tx_medico: [3], complementarios: [3], seguimiento_ambulatorio: [3] },
  'Miocardiopatía hipertrófica y QT largo': { criterios_dx: [4], laboratorio: [4], imagen: [4], tx_farmacologico: [4], tx_intervencionista: [4] },
  'Parto en la cardiópata': { definicion: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [2, 3], tx_farmacologico: [1], tx_intervencionista: [2, 3], criterios_uci: [1], criterios_tips: [1] },
  'Anestesia y anticoagulante': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 4], tx_medico: [2], criterios_tips: [1] },
  'Primeros días después del parto': { definicion: [1], criterios_dx: [6], laboratorio: [4, 6], tx_farmacologico: [1, 3, 4], tx_medico: [1], seguimiento_ambulatorio: [1, 4], pronostico: [2] },
  'Presión alta con cardiopatía': { definicion: [4], criterios_dx: [2], clinica: [4], laboratorio: [4], tx_farmacologico: [2, 4], tx_medico: [4], complementarios: [4], seguimiento_ambulatorio: [4], criterios_tips: [1] },
  'Endocarditis': { definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], tx_medico: [1], criterios_trasplante: [1] }
};

export const estigmasTitulo = 'Lo que te dicen en consulta';
export const estigmas = [
  { s: '«Desde que nació el bebé tengo que dormir sentada»', p: 'Miocardiopatía periparto', desc: 'Saturación, péptido y ecocardiograma hoy. No es cansancio.' },
  { s: '«Sentí un desgarro en el pecho que se fue a la espalda»', p: 'Disección de aorta', desc: 'Angiotomografía de inmediato, con cualquier edad gestacional.' },
  { s: '«Dejé la warfarina en cuanto supe del embarazo»', p: 'Válvula mecánica sin protección', desc: 'Urgencia: heparina hoy y revisar la válvula.' },
  { s: '«Me falta el aire y antes subía las escaleras bien»', p: 'Estenosis mitral no conocida', desc: 'Buscar soplo diastólico y pedir ecocardiograma.' },
  { s: '«Me dijeron que por mi corazón no puedo usar nada»', p: 'Falta de anticoncepción', desc: 'Implante o dispositivo: son seguros. El embarazo es lo riesgoso.' },
  { s: '«Me salió positiva y tomo enalapril»', p: 'Fármaco contraindicado', desc: 'Cambiarlo hoy por hidralazina, labetalol o nifedipino, según la causa.' }
];

export const escalaRefs = {
  '¿Molestia del embarazo o corazón? (calculadora disponible)': [6],
  'Clase de riesgo de la OMS modificada (calculadora disponible)': [1, 2],
  'CARPREG II (calculadora disponible)': [7],
  'Fármaco del corazón: embarazo y lactancia (calculadora disponible)': [1, 2, 3, 4, 5],
  'Válvula mecánica: anticoagulante por etapa (calculadora disponible)': [1, 2, 3],
  'Aorta dilatada y embarazo (calculadora disponible)': [1, 3],
  'Miocardiopatía periparto: primeras decisiones (calculadora disponible)': [1, 2, 5],
  'Heparina y bloqueo espinal: cuánto esperar (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Molestia del embarazo o corazón? (calculadora disponible)': 'cyeTriaje',
  'Clase de riesgo de la OMS modificada (calculadora disponible)': 'cyeOms',
  'CARPREG II (calculadora disponible)': 'cyeCarpreg',
  'Fármaco del corazón: embarazo y lactancia (calculadora disponible)': 'cyeFarmaco',
  'Válvula mecánica: anticoagulante por etapa (calculadora disponible)': 'cyeValvula',
  'Aorta dilatada y embarazo (calculadora disponible)': 'cyeAorta',
  'Miocardiopatía periparto: primeras decisiones (calculadora disponible)': 'cyePeriparto',
  'Heparina y bloqueo espinal: cuánto esperar (calculadora disponible)': 'cyeHeparina'
};
export const compGroups = [
  { title: 'Antes del embarazo', items: ['Consejo antes del embarazo', 'Clase de riesgo de la OMS', 'Anticoncepción en la cardiópata', 'Fármacos: qué cambiar'] },
  { title: 'Síntomas y urgencias', items: ['Síntoma: ¿normal o corazón?', 'Insuficiencia cardiaca aguda', 'Miocardiopatía periparto', 'Infarto y disección coronaria', 'Disección de aorta', 'Arritmias', 'Paro cardiaco en el embarazo'] },
  { title: 'Cardiopatía ya conocida', items: ['Estenosis mitral', 'Estenosis aórtica e insuficiencias', 'Válvula mecánica', 'Trombosis de la válvula mecánica', 'Hipertensión pulmonar', 'Aorta dilatada', 'Cardiopatía congénita', 'Miocardiopatía hipertrófica y QT largo'] },
  { title: 'Parto y después', items: ['Parto en la cardiópata', 'Anestesia y anticoagulante', 'Primeros días después del parto', 'Presión alta con cardiopatía', 'Endocarditis'] }
];

export const complicacionesIntro = 'Veinticuatro fichas en cuatro grupos. Si solo hay tiempo para tres: síntoma normal o del corazón, miocardiopatía periparto y válvula mecánica.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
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
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'El embarazo normal da falta de aire, palpitaciones e hinchazón. La tarea es separar lo leve y estable de lo que avanza.';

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
  root: { title: 'Corazón y embarazo', color: '#a0455a', target: 'definicion' },
  branches: [
    { title: 'Antes', sub: 'Cardiopatía conocida', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'Clase de la OMS', sub: 'De I a IV', color: '#6b4a7a', target: 'clasificacion' },
      { title: 'Fármacos', sub: 'Cambiar los que dañan', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Durante', sub: 'Síntoma nuevo', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Bandera roja', sub: 'Valorar hoy', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'ECG, BNP y eco', sub: 'En 1 semana o menos', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: 'Después', sub: 'Parto y puerperio', color: '#a0455a', target: 'seguimiento', leaves: [
      { title: 'Primeras 72 horas', sub: 'Edema pulmonar', color: '#a0455a', target: 'complicaciones' },
      { title: 'Antes del alta', sub: 'Anticoncepción y cita', color: '#3f6b52', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 6], laboratorio: [1, 5, 6], no_invasivos: [1, 6], imagen: [1, 3, 4, 6] };
export const clasificacionCite = [1, 7];
export const seguimientoCite = [1, 2, 3, 6];
export const figurasDefinicion = ['carga'];
export const figurasClasificacion = ['clases'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#6b4a7a', ROSA = '#a0455a';
const columnas = (cols, h, y0 = 8) => cols.map(([x, t, s, c, xs]) => `
      <rect x="${x}" y="${y0}" width="148" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="${y0 + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 74}" y="${y0 + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${s}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${y0 + 82 + i * 25}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('');
export const figuras = {
  'carga': {
    titulo: 'Tres momentos de mayor carga para el corazón',
    fuente: 'Sociedad Brasileña de Cardiología, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="cye-c-t cye-c-d">
      <title id="cye-c-t">Tres momentos de mayor carga para el corazón</title>
      <desc id="cye-c-d">Embarazo: el gasto cardiaco sube de 30 a 50 por ciento, con máximo al inicio del tercer trimestre. Parto: en la expulsión sube de 60 a 80 por ciento sobre el valor previo al embarazo. Primeras 24 a 72 horas: la sangre del útero regresa y hay riesgo de edema pulmonar.</desc>
      ${columnas([[6, 'Embarazo', 'Tercer trimestre', AZUL, ['Bombea de', '30 a 50 % más', '', 'Se descubren', 'las válvulas']], [166, 'Parto', 'Expulsión', AMBAR, ['Bombea de', '60 a 80 % más', '', 'Dolor y pujo:', 'epidural']], [326, 'Después', '24 a 72 horas', ROJO, ['Regresa la', 'sangre del útero', '', 'Riesgo de', 'edema pulmonar']]], 212)}
    </svg>`
  },
  'clases': {
    titulo: 'Clase de la OMS: ¿dónde se atiende?',
    fuente: 'Sociedad Brasileña de Cardiología, 2020, y guía holandesa de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="cye-o-t cye-o-d">
      <title id="cye-o-t">Clase de la OMS: dónde se atiende</title>
      <desc id="cye-o-d">Clase I: hospital habitual, como extrasístoles o comunicación reparada. Clase II: cardiología cada trimestre, como Fallot reparado. Clase II a III: equipo de corazón y embarazo, como miocardiopatía hipertrófica. Clase III: tercer nivel, como válvula mecánica o Fontan. Clase IV: embarazo contraindicado, como hipertensión pulmonar o fracción menor de 30 por ciento.</desc>
      ${[['I', 'Su hospital', 'Extrasístoles, CIA reparada', VERDE], ['II', 'Cardiología cada trimestre', 'Fallot reparado, arritmia común', AZUL], ['II-III', 'Equipo especializado', 'Hipertrófica, coartación corregida', AMBAR], ['III', 'Tercer nivel', 'Válvula mecánica, Fontan', ROSA], ['IV', 'Embarazo contraindicado', 'Hipertensión pulmonar, FEVI < 30 %', ROJO]].map(([n, a, b, c], i) => `
      <rect x="6" y="${8 + i * 57}" width="78" height="49" rx="10" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2"/>
      <text x="45" y="${39 + i * 57}" font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle">${n}</text>
      <text x="98" y="${28 + i * 57}" font-size="16" font-weight="700" fill="var(--ink)">${a}</text>
      <text x="98" y="${49 + i * 57}" font-size="15" fill="var(--ink-dim)">${b}</text>`).join('')}
    </svg>`
  },
  'farmacos': {
    titulo: 'Fármacos del corazón en el embarazo',
    fuente: 'Sociedad Brasileña de 2020, JACC de 2021 y revisión de 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="cye-f-t cye-f-d">
      <title id="cye-f-t">Fármacos del corazón en el embarazo</title>
      <desc id="cye-f-d">Se pueden usar: metoprolol, labetalol, nifedipino, hidralazina, digoxina y heparina. Con cuidado: furosemida, clopidogrel, warfarina, sotalol, y amiodarona solo como último recurso. No usar: inhibidores de la enzima, ARA-II, espironolactona, atenolol, anticoagulantes orales directos y gliflozinas.</desc>
      ${columnas([[6, 'Sí', 'Los preferidos', VERDE, ['Metoprolol', 'Labetalol', 'Nifedipino', 'Hidralazina', 'Digoxina', 'Heparina']], [166, 'Con cuidado', 'Con un motivo claro', AMBAR, ['Furosemida', 'Clopidogrel', 'Warfarina', 'Sotalol', 'Amiodarona:', 'último recurso']], [326, 'No', 'Cambiar hoy', ROJO, ['Enalapril', 'Losartán', 'Espironolactona', 'Atenolol', 'Apixabán', 'Gliflozinas']]], 238)}
    </svg>`
  },
  'alarma': {
    titulo: 'Normal del embarazo o bandera roja',
    fuente: 'Sociedad de Medicina Materno-Fetal, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="cye-a-t cye-a-d">
      <title id="cye-a-t">Normal del embarazo o bandera roja</title>
      <desc id="cye-a-d">Suele ser normal: falta de aire con esfuerzo grande, palpitaciones de segundos, pies hinchados y soplo suave, con saturación de 97 por ciento o más. Bandera roja: falta de aire en reposo, dormir sentada, desmayo sin causa, estertores, frecuencia de 120 o más y saturación de 94 por ciento o menos.</desc>
      ${[[6, 'Suele ser normal', VERDE, ['Se agita con gran esfuerzo', 'Palpitaciones de segundos', 'Pies hinchados', 'Soplo sistólico suave', 'Frecuencia menor de 90', 'Saturación de 97 % o más']], [246, 'Bandera roja', ROJO, ['Falta de aire en reposo', 'Duerme sentada', 'Desmayo sin causa', 'Estertores', 'Frecuencia de 120 o más', 'Saturación de 94 % o menos']]].map(([x, t, c, xs]) => `
      <rect x="${x}" y="8" width="228" height="212" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 114}" y="38" font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, i) => `<text x="${x + 114}" y="${70 + i * 27}" font-size="15.5" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('')}
      <text x="240" y="252" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Una sola bandera roja basta para actuar hoy</text>
    </svg>`
  },
  'periparto': {
    titulo: 'Miocardiopatía periparto: el parto cambia los fármacos',
    fuente: 'Sociedad Brasileña de 2020, revisión de 2024 y guía holandesa de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 250" role="img" aria-labelledby="cye-p-t cye-p-d">
      <title id="cye-p-t">Miocardiopatía periparto: el parto cambia los fármacos</title>
      <desc id="cye-p-d">Durante el embarazo: metoprolol, hidralazina con nitrato, furosemida si hay congestión y heparina. Después del parto: metoprolol, enalapril, espironolactona, furosemida, heparina y, en algunos casos, bromocriptina con heparina.</desc>
      ${[[6, 'Embarazada', AZUL, ['Metoprolol', 'Hidralazina y nitrato', 'Furosemida si hay congestión', 'Heparina si FEVI ≤ 35 %', 'Nada de enalapril']], [246, 'Después del parto', ROSA, ['Metoprolol', 'Enalapril', 'Espironolactona', 'Heparina si FEVI ≤ 35 %', 'Bromocriptina: algunos casos']]].map(([x, t, c, xs]) => `
      <rect x="${x}" y="8" width="228" height="190" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 114}" y="38" font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, i) => `<text x="${x + 114}" y="${72 + i * 28}" font-size="15.5" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('')}
      <text x="240" y="230" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Toda bromocriptina va con heparina</text>
    </svg>`
  },
  'valvula': {
    titulo: 'Válvula mecánica: anticoagulante por etapa',
    fuente: 'Sociedad Brasileña de 2020, JACC de 2021 y guía holandesa de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 250" role="img" aria-labelledby="cye-v-t cye-v-d">
      <title id="cye-v-t">Válvula mecánica: anticoagulante por etapa</title>
      <desc id="cye-v-d">Semanas 1 a 12: con dosis alta de warfarina, cambiar a heparina; con dosis baja, decidir con ella. Semanas 13 a 35: warfarina con INR en meta. Desde la semana 36: internar y heparina. Después del parto: heparina a las 6 o 12 horas y warfarina a las 48 horas.</desc>
      ${columnas([[6, 'Semanas 1 a 12', 'Depende de la dosis', AMBAR, ['Alta: cambiar', 'a heparina', 'Baja: decidir', 'con ella']], [166, 'Semanas 13 a 35', 'Warfarina', AZUL, ['INR cada', '1 a 2 semanas', 'Meta según', 'la posición']], [326, 'Desde la 36', 'Heparina', ROJO, ['Internar', 'Parto desde', 'la semana 37', 'Programado']]], 176)}
      <text x="240" y="212" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Después del parto</text>
      <text x="240" y="236" font-size="15" fill="var(--ink)" text-anchor="middle">Heparina a las 6 o 12 horas. Warfarina a las 48 horas.</text>
    </svg>`
  },
  'puerperio': {
    titulo: 'Después del parto: qué vigilar y cuándo',
    fuente: 'Sociedad Brasileña de 2020, JACC de 2021 y revisión de 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 190" role="img" aria-labelledby="cye-u-t cye-u-d">
      <title id="cye-u-t">Después del parto: qué vigilar y cuándo</title>
      <desc id="cye-u-d">De 1 a 3 días, edema pulmonar. De 3 a 6 días, la presión vuelve a subir. En el primer mes, miocardiopatía periparto y falla del ventrículo derecho en hipertensión pulmonar. Hasta 9 meses, arritmia en el QT largo.</desc>
      <line x1="60" y1="60" x2="420" y2="60" stroke="var(--line)" stroke-width="4"/>
      ${[[60, '1-3', 'días', 'Edema', 'pulmonar', ROJO], [180, '3-6', 'días', 'Sube la', 'presión', AMBAR], [300, '1', 'mes', 'Miocardiopatía', 'periparto', ROSA], [420, '9', 'meses', 'Arritmia', 'en QT largo', MORADO]].map(([x, n, u, a, b, c]) => `
      <circle cx="${x}" cy="60" r="32" fill="var(--panel)" stroke="${c}" stroke-width="4"/>
      <text x="${x}" y="68" font-size="22" font-weight="700" fill="var(--ink)" text-anchor="middle">${n}</text>
      <text x="${x}" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${u}</text>
      <text x="${x}" y="138" font-size="15" fill="var(--ink)" text-anchor="middle">${a}</text>
      <text x="${x}" y="158" font-size="15" fill="var(--ink)" text-anchor="middle">${b}</text>`).join('')}
    </svg>`
  }
};
