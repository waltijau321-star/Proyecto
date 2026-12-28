// topics/paracentesis-toracocentesis-puncion-lumbar/content.js - los tres procedimientos de cabecera del residente.
//
// Alcance: a quién puncionar, dónde, qué corregir antes, qué enviar, cuándo parar y qué complicaciones buscar.
//   Fuera, porque tienen su tema: criterios de Light, derrame paraneumónico, tubo de tórax y neumotórax (patologia-pleural), tratamiento
//   de la peritonitis bacteriana (cirrosis-hepatica), interpretación completa del líquido cefalorraquídeo y antibióticos
//   (meningoencefalitis-infecciosa), cefalea pospunción a fondo (cefaleas) y artrocentesis (osteoartritis-artritis-septica).
//
// Fuentes: [1] y [2] Society of Hospital Medicine 2019 (paracentesis y punción lumbar); de estas dos solo se leyeron las recomendaciones
//   numeradas del resumen, y solo eso se les atribuye. [3] guía británica de ascitis 2021; [4] AASLD 2021; [5] KASL 2026;
//   [6] coagulación en paracentesis y toracocentesis 2025; [7] sangrado tras paracentesis 2014; [8] BTS 2023; [9] toracocentesis con
//   ultrasonido 2024; [10] complicaciones de la toracocentesis 2016; [11] metaanálisis 2022; [12] consenso europeo de punción lumbar 2017;
//   [13] revisión de punción lumbar 2022; [14] BMJ 2018 (agujas); [15] IDSA 2004; [16] cohorte danesa 2020 (resumen); [17] plaquetas 2023;
//   [18] antiagregantes 2024.
//
// Avisos de lectura:
//   - Albúmina: 8 g por litro [3]; de 6 a 8 [4]. Se dicen las dos.
//   - Plaquetas para la punción lumbar: más de 40,000 [12]; más de 50,000 [13, 17]; 20,000 según radiología intervencionista, citada por [17].
//   - Reposo tras la punción lumbar: [13] dice que suele recomendarse de 4 a 8 horas; [12] y los subgrupos de [14] no le encuentran beneficio. Se sigue [12].
//   - Anestesia local: [12] y [13] la dan como opcional porque no cambia las molestias posteriores; sí ayuda con el miedo.
//   - Volumen en toracocentesis: 1.5 L viene de guías previas [9]. [10] dice que pesa más la presión que el volumen.
//   - Paracentesis en la línea media: [6] la admite 2 cm debajo del ombligo; [7] documenta sangrados ahí. Se prefiere el cuadrante inferior izquierdo [3, 5].
export const meta = {
  id: 'paracentesis-toracocentesis-puncion-lumbar',
  titulo: 'Paracentesis, toracocentesis y punción lumbar',
  accent: '#3b6a78'
};

export const definicionText = `<p style="margin:0 0 14px;">Son los tres procedimientos que más hace el residente de medicina interna. Los tres siguen el mismo orden: <strong>una pregunta clara, revisar el riesgo, elegir el sitio, enviar los tubos correctos y vigilar después</strong>.</p>
<p style="margin:0 0 14px;">Tres ideas evitan los errores más comunes. <strong>La ascitis del paciente que ingresa se punciona el mismo día</strong>, aunque tenga el INR alto. <strong>La toracocentesis se hace con ultrasonido.</strong> <strong>La sospecha de meningitis se trata antes de la tomografía</strong>, no después.</p>
<p style="margin:0;">El riesgo de sangrar no es igual en los tres. En el abdomen y el tórax es bajo y casi nunca hay que transfundir. En la columna un hematoma puede dejar parálisis: ahí sí se revisan plaquetas, INR y anticoagulantes.</p>`;
export const definicionCite = [3, 6, 8, 12, 15];

export const bibliografia = [
  'Cho J, Jensen TP, Reierson K, Mathews BK, Bhagra A, Franco-Sadud R, et al. Recommendations on the Use of Ultrasound Guidance for Adult Abdominal Paracentesis: A Position Statement of the Society of Hospital Medicine. J Hosp Med. 2019;14:E7-E15. doi:10.12788/jhm.3095',
  'Soni NJ, Franco-Sadud R, Kobaidze K, Schnobrich D, Salame G, Lenchus J, et al. Recommendations on the Use of Ultrasound Guidance for Adult Lumbar Puncture: A Position Statement of the Society of Hospital Medicine. J Hosp Med. 2019;14(10):591-601. doi:10.12788/jhm.3197',
  'Aithal GP, Palaniyappan N, China L, Härmälä S, Macken L, Ryan JM, et al. Guidelines on the management of ascites in cirrhosis. Gut. 2021;70(1):9-29. doi:10.1136/gutjnl-2020-321790',
  'Biggins SW, Angeli P, Garcia-Tsao G, Ginès P, Ling SC, Nadim MK, et al. Diagnosis, Evaluation, and Management of Ascites, Spontaneous Bacterial Peritonitis and Hepatorenal Syndrome: 2021 Practice Guidance by the American Association for the Study of Liver Diseases. Hepatology. 2021;74(2):1014-1048. doi:10.1002/hep.31884',
  'Song DS, Yoo JJ, Song JE, Kang SH, Shin SK, Han SK, et al. KASL clinical practice guidelines for liver cirrhosis: Ascites and related complications 2026. Clin Mol Hepatol. 2026;32(3):961-1028. doi:10.3350/cmh.2026.0281',
  'Bartal C, Sikuler E, Tsenter P, Perski V, Dvorkin V, Pairous R, et al. Proposed Clinical Practice Guidance for Large-Volume Abdominal and Pleural Paracentesis with Emphasis on Coagulopathy Management. J Clin Med. 2025;14(23):8287. doi:10.3390/jcm14238287',
  'Sharzehi K, Jain V, Naveed A, Schreibman I. Hemorrhagic complications of paracentesis: a systematic review of the literature. Gastroenterol Res Pract. 2014;2014:985141. doi:10.1155/2014/985141',
  'Roberts ME, Rahman NM, Maskell NA, Bibby AC, Blyth KG, Corcoran JP, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42. doi:10.1136/thorax-2022-219784',
  'Boccatonda A, Baldini C, Rampoldi D, Romani G, Corvino A, Cocco G, et al. Ultrasound-Assisted and Ultrasound-Guided Thoracentesis: An Educational Review. Diagnostics (Basel). 2024;14(11):1124. doi:10.3390/diagnostics14111124',
  'Cantey EP, Walter JM, Corbridge T, Barsuk JH. Complications of thoracentesis: incidence, risk factors, and strategies for prevention. Curr Opin Pulm Med. 2016;22(4):378-385. doi:10.1097/MCP.0000000000000285',
  'Martinez-Zayas G, Molina S, Ost DE. Sensitivity and complications of thoracentesis and thoracoscopy: a meta-analysis. Eur Respir Rev. 2022;31(166):220053. doi:10.1183/16000617.0053-2022',
  'Engelborghs S, Niemantsverdriet E, Struyfs H, Blennow K, Brouns R, Comabella M, et al. Consensus guidelines for lumbar puncture in patients with neurological diseases. Alzheimers Dement (Amst). 2017;8:111-126. doi:10.1016/j.dadm.2017.04.007',
  'Kim KT. Lumbar puncture: considerations, procedure, and complications. Encephalitis. 2022;2(4):93-97. doi:10.47936/encephalitis.2022.00045',
  'Rochwerg B, Almenawer SA, Siemieniuk RAC, Vandvik PO, Agoritsas T, Lytvyn L, et al. Atraumatic (pencil-point) versus conventional needles for lumbar puncture: a clinical practice guideline. BMJ. 2018;361:k1920. doi:10.1136/bmj.k1920',
  'Tunkel AR, Hartman BJ, Kaplan SL, Kaufman BA, Roos KL, Scheld WM, et al. Practice guidelines for the management of bacterial meningitis. Clin Infect Dis. 2004;39(9):1267-1284. doi:10.1086/425368',
  'Bodilsen J, Mariager T, Vestergaard HH, Christiansen MH, Kunwald M, Lüttichau HR, et al. Association of Lumbar Puncture With Spinal Hematoma in Patients With and Without Coagulopathy. JAMA. 2020;324(14):1419-1428. doi:10.1001/jama.2020.14895',
  'Kozak M, Hallan DR, Stoltzfus M, Rizk E. Lumbar Puncture in Thrombocytopenia: The Floor Is Not Firm. Cureus. 2023;15(7):e42019. doi:10.7759/cureus.42019',
  'Stichaller L, Krajnc N, Leutmezer F, Stögmann E, Zimprich F, Zrzavy T, et al. Antiplatelet therapy is not associated with increased risk of complications after lumbar puncture. J Neurol. 2024;272(1):88. doi:10.1007/s00415-024-12864-6'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede programarse',
      tituloB: 'Se hace hoy',
      compensada: 'Ascitis tensa conocida, sin fiebre ni dolor. Derrame pleural estable en estudio. Punción lumbar por demencia o esclerosis múltiple.',
      descompensada: 'Cirrosis con ascitis que ingresa por cualquier causa. Ascitis con fiebre, dolor, encefalopatía, sangrado o creatinina en aumento. Derrame con fiebre o con mucha falta de aire. Sospecha de meningitis.'
    },
    laboratorio: [
      { prueba: 'Líquido ascítico: cuenta con diferencial, albúmina y proteína', utilidad: 'Con la albúmina en sangre del mismo día. Es el mínimo en toda primera paracentesis.' },
      { prueba: 'Cultivo en frascos de hemocultivo', utilidad: 'Se inoculan junto a la cama, antes del antibiótico. Vale para ascitis y para pleura infectada.' },
      { prueba: 'Líquido pleural: proteína, DHL, pH, glucosa y citología', utilidad: 'El pH decide si se pone tubo cuando hay sospecha de infección.' },
      { prueba: 'Plaquetas e INR', utilidad: 'Antes de la punción lumbar. No se piden de rutina para una paracentesis.' },
      { prueba: 'Líquido cefalorraquídeo: células, glucosa, proteína y cultivo', utilidad: 'Con glucosa en sangre del mismo momento.' }
    ],
    no_invasivos: [
      { metodo: 'Neutrófilos en ascitis', interpretacion: 'Define peritonitis bacteriana espontánea.', cutoff: 'Más de 250 por mm³' },
      { metodo: 'Gradiente de albúmina', interpretacion: 'Albúmina en sangre menos la del líquido. Alto: hipertensión portal.', cutoff: '1.1 g/dL o más' },
      { metodo: 'pH del líquido pleural', interpretacion: 'Con sospecha de infección, decide el tubo.', cutoff: '7.2 o menos: drenar' },
      { metodo: 'Grosor del derrame por ultrasonido', interpretacion: 'Con menos líquido, el riesgo de tocar el pulmón es alto.', cutoff: 'Menos de 15 mm: no puncionar' },
      { metodo: 'Plaquetas antes de la punción lumbar', interpretacion: 'El corte cambia según la guía.', cutoff: 'Más de 40,000 a 50,000 por µL' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido abdominal', hallazgos: 'Dónde hay más líquido, qué grosor tiene la pared y si hay vasos en el trayecto.' },
      { modalidad: 'Ultrasonido de tórax', hallazgos: 'Diafragma, líquido, tabiques y profundidad del pulmón. Mejor que la radiografía para ver derrame.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Antes de la punción lumbar solo si hay un dato de riesgo. Busca masa o desviación.' },
      { modalidad: 'Resonancia de columna', hallazgos: 'Urgente si hay debilidad, dolor intenso o falla de esfínteres después de una punción lumbar.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Riesgo de sangrado bajo:</strong> paracentesis y toracocentesis con aguja o catéter fino. Se siguen haciendo con INR alto por cirrosis y con plaquetas desde 20,000. <strong>Riesgo mayor por sus consecuencias:</strong> punción lumbar. Se piden plaquetas e INR, y se suspende el anticoagulante si se puede. <strong>No es lo mismo un tubo de tórax, una biopsia pleural o un catéter tunelizado:</strong> para esos se pide más de 50,000 plaquetas.',
    escalas: [
      { nombre: 'Plaquetas e INR antes de puncionar (calculadora disponible)', componentes: 'Procedimiento · plaquetas · INR · fármacos', formula: 'Guías de ascitis, revisión de 2025 y consenso de punción lumbar 2017.', interpretacion: 'Seguir, valorar o corregir.' },
      { nombre: 'Albúmina después de la paracentesis (calculadora disponible)', componentes: 'Litros extraídos · riesgo', formula: '8 g por litro si se sacan más de 5 litros.', interpretacion: 'Gramos y frascos.' },
      { nombre: 'Cómo leer el líquido ascítico (calculadora disponible)', componentes: 'Albúmina en sangre y líquido · proteína · neutrófilos', formula: 'Gradiente: albúmina en sangre menos la del líquido.', interpretacion: 'Causa probable e infección.' },
      { nombre: '¿Tomografía antes de la punción lumbar? (calculadora disponible)', componentes: 'Seis datos de riesgo', formula: 'IDSA 2004. Basta uno.', interpretacion: 'Tomografía primero o punción directa.' },
      { nombre: 'Punción lumbar con sangre: leucocitos esperados (calculadora disponible)', componentes: 'Células en líquido y en sangre', formula: '1 leucocito por cada 1,000 eritrocitos, o la proporción de la biometría.', interpretacion: 'Orienta; no decide sola.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Antes de cualquier punción', color: '#3b6a78',
      definicion: 'La mayor parte de los problemas se evita antes de abrir el equipo.',
      clinica: 'Preguntar por anticoagulantes, antiagregantes, alergias, cirugías previas en el sitio y si puede quedarse quieto. Mirar la piel: con celulitis o herpes se busca otro lugar.',
      criterios_dx: 'Escribir en una frase qué se busca. Si el resultado no va a cambiar nada, no se punciona.',
      complementarios: 'Tubos rotulados y contados antes de empezar. Hablar al laboratorio si la muestra es escasa o urgente.',
      tx_medico: 'Explicar el motivo, los riesgos y las opciones, y pedir consentimiento por escrito. Si es una urgencia y no puede decidir, se anota en el expediente. Posición cómoda para el paciente y para quien punciona.',
      tx_intervencionista: 'Piel limpia, campo y guantes estériles. En la punción lumbar, también cubrebocas. Marcar el sitio con ultrasonido justo antes. <strong>El paciente ya no se mueve entre la marca y la punción.</strong>',
      criterios_tips: 'No usar una marca hecha en otro momento o en otra posición: el líquido se mueve.',
      seguimiento_ambulatorio: 'Nota: hora, sitio, número de intentos, volumen, aspecto, tubos enviados, complicaciones y quién lee el resultado.',
      algoritmo: ['¿Qué pregunta responde?', 'Fármacos, plaquetas y piel', 'Consentimiento', 'Tubos rotulados', 'Ultrasonido y marca', 'Puncionar', 'Nota y vigilancia']
    },
    {
      nombre: 'Plaquetas e INR: cuándo corregir', color: '#8c2e3a', figura: 'riesgo',
      definicion: 'El INR se inventó para vigilar la warfarina. En la cirrosis sale alto, pero no predice quién sangrará.',
      epidemiologia: 'Sangrado grave en menos de 1 % de las paracentesis y toracocentesis, también con pruebas alteradas.',
      criterios_dx: '<strong>Abdomen y tórax:</strong> seguir con 20,000 plaquetas o más, sin importar el INR de la cirrosis. <strong>Punción lumbar:</strong> INR menor de 1.5 y más de 40,000 plaquetas según el consenso europeo; otras guías piden 50,000.',
      laboratorio: 'No pedir INR ni plaquetas de rutina para la paracentesis. Pedirlos antes de la punción lumbar. Fibrinógeno si se sospecha coagulación intravascular diseminada.',
      tx_farmacologico: 'Plasma: no se da para «mejorar» el INR de la cirrosis; agrega volumen y puede dañar el pulmón. Plaquetas: valorar con menos de 20,000. INR mayor de 3.5 por warfarina: suspenderla y valorar vitamina K.',
      criterios_uci: 'Coagulación intravascular diseminada o fibrinógeno menor de 100 a 120 mg/dL: corregir antes de puncionar.',
      criterios_tips: 'No retrasar una paracentesis urgente por un INR de 2.',
      dx_diferencial: 'Tubo de tórax, biopsia pleural y catéter tunelizado no son de bajo riesgo: se pide más de 50,000 plaquetas.',
      algoritmo: ['¿Columna, tórax o abdomen?', '¿Coagulación intravascular o sangrado por varios sitios?', 'Plaquetas', 'INR y su causa', 'Seguir o corregir']
    },
    {
      nombre: 'Anticoagulantes y antiagregantes', color: '#6b4a6e',
      definicion: 'Suspender también tiene riesgo. La decisión sale de comparar trombosis, sangrado y prisa.',
      criterios_dx: '<strong>Abdomen y tórax, urgente:</strong> no esperar. <strong>Programado:</strong> valorar omitir el anticoagulante directo desde 24 horas antes, o más si el riñón falla. Con enoxaparina, omitir la dosis de 12 horas antes en el abdomen y las de 24 horas antes en el tórax. <strong>Punción lumbar:</strong> el anticoagulante la contraindica, salvo que el beneficio supere el riesgo.',
      laboratorio: 'Creatinina si toma un anticoagulante directo, sobre todo dabigatrán. INR si toma warfarina.',
      tx_farmacologico: '<strong>Aspirina sola:</strong> se continúa en los tres. <strong>Aspirina con clopidogrel, punción lumbar programada:</strong> seguir la aspirina y suspender el clopidogrel de 1 a 2 semanas, si el riesgo de trombosis lo permite. <strong>Reinicio del anticoagulante directo:</strong> de 6 a 8 horas después de la punción lumbar, según el consenso; al día siguiente de una toracocentesis.',
      tx_medico: 'Anotar la hora de la última dosis y la hora del reinicio. En un caso publicado hubo sangrado grave tras una paracentesis grande poco después de tomar apixabán, con falla de hígado y riñón.',
      pronostico: 'En una cohorte de 2024, los antiagregantes no aumentaron las complicaciones de la punción lumbar. Hubo pocos pacientes con dos.',
      criterios_tips: 'No hacer puente con heparina en pausas cortas. No suspender el doble antiagregante de un stent reciente sin hablar con cardiología.',
      algoritmo: ['¿Qué toma y a qué hora?', '¿Es urgente?', '¿Es la columna?', 'Función renal', 'Hora de reinicio escrita']
    },
    {
      nombre: 'Paracentesis diagnóstica: a quién', color: '#8a6a2e',
      definicion: 'Sacar una muestra de ascitis para saber la causa y descartar infección. En la cirrosis, la infección puede no dar síntomas.',
      epidemiologia: 'Cerca de 10 % de los hospitalizados con cirrosis y ascitis tiene peritonitis bacteriana espontánea. En un estudio, cada hora de retraso se asoció con 3.3 % más muertes en el hospital.',
      criterios_dx: 'Ascitis nueva. Todo paciente con cirrosis y ascitis que ingresa por una urgencia. Fiebre, dolor, choque, sangrado digestivo, encefalopatía, o empeora el hígado o el riñón.',
      laboratorio: 'Cuenta con diferencial, albúmina, proteína total y cultivo. Albúmina en sangre del mismo día.',
      tx_medico: 'Hacerla en las primeras 12 a 24 horas del ingreso, y antes del antibiótico.',
      tx_farmacologico: 'Con más de 250 neutrófilos por mm³ se inicia antibiótico sin esperar el cultivo. El esquema está en el tema de cirrosis.',
      criterios_uci: 'Abdomen agudo quirúrgico o coagulación intravascular diseminada: no puncionar.',
      dx_diferencial: 'Con cautela en el embarazo y con asas muy dilatadas.',
      criterios_tips: 'No esperar a que tenga fiebre. No esperar plaquetas ni plasma.',
      algoritmo: ['¿Hay ascitis?', 'Ultrasonido', 'Muestra hoy', 'Neutrófilos', '¿Más de 250? Antibiótico']
    },
    {
      nombre: 'Paracentesis: sitio y técnica', color: '#3f6b52', figura: 'abdomen',
      definicion: 'El cuadrante inferior izquierdo suele tener la pared más delgada y más líquido.',
      criterios_dx: 'Punto sin ultrasonido: al menos 8 cm por fuera de la línea media y 5 cm por arriba de la sínfisis del pubis. Así se evita la arteria epigástrica inferior.',
      imagen: 'Ultrasonido para medir el líquido y la pared, ver las asas y el bazo, y buscar vasos con Doppler. Con poco líquido, guiar la aguja en tiempo real.',
      tx_farmacologico: 'Anestesia local de la piel al peritoneo.',
      tx_intervencionista: 'Boca arriba. Anestesiar por planos. Desplazar la piel antes de entrar (técnica en Z) puede reducir la fuga, aunque la evidencia es limitada. Avanzar aspirando hasta obtener líquido.',
      dx_diferencial: 'La línea media no es tan segura como se decía: en la hipertensión portal hay venas dilatadas cerca del ombligo y hay sangrados publicados.',
      criterios_tips: 'No puncionar sobre una cicatriz, una vena visible ni piel infectada.',
      algoritmo: ['Vaciar la vejiga', 'Ultrasonido con Doppler', 'Marcar', 'Anestesia por planos', 'Entrar aspirando', 'Tubos']
    },
    {
      nombre: 'Líquido ascítico: qué pedir y cómo leerlo', color: '#a0622d',
      definicion: 'Tres datos responden casi todo: neutrófilos, gradiente de albúmina y proteína.',
      criterios_dx: '<strong>Más de 250 neutrófilos por mm³:</strong> peritonitis bacteriana espontánea, si no hay un foco quirúrgico. <strong>Gradiente de 1.1 g/dL o más:</strong> hipertensión portal. <strong>Con proteína de 2.5 g/dL o más:</strong> corazón o Budd-Chiari temprano; <strong>con menos:</strong> cirrosis.',
      laboratorio: 'Según la sospecha: amilasa (páncreas), adenosina desaminasa (tuberculosis; menos de 40 UI/mL la hace poco probable), citología (cáncer) y triglicéridos si es lechoso (200 mg/dL o más: quilosa).',
      clinica: 'Turbio: infección o cáncer. Lechoso: quilo. Café oscuro: bilis. Negro: necrosis del páncreas o melanoma.',
      dx_diferencial: '<strong>Peritonitis secundaria:</strong> varios gérmenes, neutrófilos muy altos, dolor localizado o falta de mejoría. Pide tomografía y cirujano.',
      tx_medico: 'Cultivo positivo con menos de 250 neutrófilos: repetir la paracentesis. Si el paciente tiene síntomas de infección, no esperar.',
      seguimiento_ambulatorio: 'Repetir a las 48 horas si no mejora. Si los neutrófilos bajan menos de 25 %, pensar en resistencia o en un foco quirúrgico.',
      pronostico: 'Proteína menor de 1.5 g/dL: más riesgo de infección en el futuro.',
      criterios_tips: 'No usar tiras reactivas para descartar infección: fallan. No pedir CA 125: sube con cualquier ascitis.',
      algoritmo: ['Neutrófilos', 'Gradiente', 'Proteína', 'Pruebas según la sospecha', '¿Coincide con el paciente?']
    },
    {
      nombre: 'Paracentesis de gran volumen y albúmina', color: '#5a6b2f',
      definicion: 'Sacar más de 5 litros. Alivia la ascitis a tensión. Sin albúmina, la circulación puede fallar y dañar el riñón.',
      criterios_dx: 'Ascitis tensa, o que ya no responde a diuréticos o no los tolera.',
      laboratorio: 'Creatinina, sodio y potasio antes y en los días siguientes. Enviar siempre una muestra para cuenta de neutrófilos.',
      tx_farmacologico: '<strong>Más de 5 litros:</strong> albúmina al 20 o 25 %, 8 g por cada litro extraído, al terminar. La guía estadounidense acepta de 6 a 8 g. Ejemplo: 7 litros, 56 g. <strong>5 litros o menos:</strong> solo si hay falla aguda sobre crónica o riesgo alto de lesión renal.',
      tx_intervencionista: 'Drenar en una sola sesión, en 1 a 4 horas, moviendo al paciente con cuidado. No conviene repetir drenajes pequeños.',
      criterios_uci: 'Con más de 8 litros sube el riesgo de disfunción circulatoria. Mareo, presión baja, menos orina o creatinina en aumento: revisar volumen y sangrado.',
      criterios_tips: 'No dejar el catéter puesto por días. No contar solo los litros que pasan de 5: se cuentan todos.',
      seguimiento_ambulatorio: 'Dieta con poca sal y diurético según el tema de cirrosis. Si necesita drenajes repetidos: valorar derivación portosistémica (TIPS) o trasplante.',
      algoritmo: ['Ascitis tensa', 'Drenar en 1 a 4 horas', 'Medir los litros', '¿Más de 5? Albúmina', 'Creatinina y sodio']
    },
    {
      nombre: 'Paracentesis: fuga, sangrado y perforación', color: '#8c3a4a',
      definicion: 'Son raras. La fuga es la más común. El sangrado puede tardar días en notarse.',
      epidemiologia: 'En más de 12,000 procedimientos: fuga 2.6 %, sangrado de 0.3 a 0.7 % y perforación 0.2 %. Muertes: 0.02 % en una serie de 4,729 pacientes.',
      factores_riesgo: ['Lesión renal aguda o creatinina alta', 'MELD o Child-Pugh altos', 'Punción a ciegas', 'Cirugías abdominales previas'],
      clinica: 'Hematoma o masa en la pared. Presión baja, dolor o caída de la hemoglobina, hasta varios días después. Líquido claro que se vuelve rojo durante el drenaje.',
      criterios_dx: 'Sospechar sangrado si baja la hemoglobina o la presión sin otra causa. Sospechar perforación si sale gas o materia fecal, o aparece peritonitis.',
      laboratorio: 'Hemoglobina seriada, grupo y pruebas cruzadas. Si se sospecha perforación: cultivo para aerobios y anaerobios.',
      imagen: 'Angiotomografía si está estable. Busca sangrado activo de la epigástrica o de una várice del mesenterio.',
      tx_medico: 'Fuga: vendaje de presión y acostarlo 2 horas sobre el lado contrario. Si sigue, un punto de sutura alrededor.',
      tx_intervencionista: 'Sangrado de la arteria epigástrica: embolización. Perforación con peritonitis: cirugía.',
      algoritmo: ['¿Mareo, dolor o hemoglobina baja?', 'Reanimar', 'Angiotomografía', 'Embolizar u operar']
    },
    {
      nombre: 'Toracocentesis: a quién', color: '#3d5a73',
      definicion: 'Sacar líquido de la pleura para saber la causa o para aliviar la falta de aire.',
      criterios_dx: 'Derrame nuevo sin causa clara. Sospecha de infección, cáncer o tuberculosis. Falta de aire por un derrame grande.',
      laboratorio: 'Si se sospecha infección, el pH se mide de inmediato. Con 7.2 o menos se pone tubo, si el ultrasonido muestra un sitio seguro. Sin pH disponible, glucosa menor de 3.3 mmol/L (60 mg/dL).',
      imagen: 'Ultrasonido siempre: confirma que es líquido, mide el grosor y muestra tabiques. Un pulmón blanco en la radiografía puede ser consolidación.',
      dx_diferencial: 'Insuficiencia cardiaca con derrame en ambos lados y sin fiebre ni dolor: puede tratarse primero y puncionar si no mejora.',
      criterios_uci: 'No puncionar con menos de 15 mm de líquido, sin sitio seguro en el ultrasonido o si el paciente no acepta.',
      tx_medico: 'Con ventilador no hay más riesgo en varios estudios, pero un neumotórax ahí es más grave.',
      criterios_tips: 'No puncionar solo con la radiografía.',
      algoritmo: ['¿Causa clara?', 'Ultrasonido', '¿15 mm o más?', 'Muestra', 'pH si hay fiebre']
    },
    {
      nombre: 'Toracocentesis: sitio y técnica', color: '#2f6f73', figura: 'torax',
      definicion: 'La aguja entra por arriba de la costilla. El paquete de vena, arteria y nervio va por debajo de la costilla de arriba.',
      criterios_dx: 'Sentado, entre la línea axilar posterior y la media escapular, y nunca por debajo del octavo espacio. Si está acostado: triángulo de seguridad, en la axila.',
      imagen: 'Marcar el diafragma al final de la espiración. Medir la distancia al líquido y al pulmón: esa segunda medida no se rebasa. Buscar vasos con Doppler.',
      epidemiologia: 'A 3 cm de la columna, la costilla cubre la arteria en 17 % de los casos. A 6 cm, en 97 %.',
      tx_farmacologico: 'Lidocaína al 1 o 2 %, justo arriba del borde superior de la costilla, hasta la pleura.',
      tx_intervencionista: 'Sentado, inclinado hacia adelante y abrazando una almohada. Avanzar aspirando. Llave de tres vías para que no entre aire. Retirar al terminar y cubrir.',
      criterios_tips: 'No entrar a menos de 6 cm de la columna, sobre todo en adultos mayores: sus arterias son más tortuosas.',
      algoritmo: ['Posición', 'Ultrasonido y marca', 'Lidocaína', 'Borde superior de la costilla', 'Llave de tres vías', 'Tubos']
    },
    {
      nombre: 'Líquido pleural: qué enviar', color: '#4b5a8a',
      definicion: 'Una muestra pequeña o mal guardada da resultados falsos.',
      criterios_dx: 'Exudado o trasudado: criterios de Light, en el tema de patología pleural. Aquí importa que la muestra llegue bien.',
      laboratorio: '<strong>Siempre:</strong> proteína, DHL y glucosa, con proteína y DHL en sangre. <strong>Infección:</strong> pH, y cultivo en frasco simple y en frascos de hemocultivo, con 5 a 10 mL en cada uno. <strong>Cáncer:</strong> citología con 25 a 50 mL.',
      complementarios: 'El pH va en jeringa de gasometría, sin aire, sin exceso de heparina y sin lidocaína. La lidocaína y la heparina lo bajan; el aire y la demora lo suben.',
      pronostico: 'La citología detecta cerca de 64 % de los derrames por cáncer: una negativa no lo descarta.',
      dx_diferencial: 'Si la citología es negativa y la sospecha sigue: enviar más volumen o pedir biopsia pleural.',
      criterios_tips: 'No enviar 3 mL para citología si se pueden sacar 50. Si solo hay poco, se envía y se advierte.',
      algoritmo: ['pH sin aire', 'Frascos de cultivo', 'Proteína, DHL y glucosa', '25 a 50 mL a citología', 'Muestra de sangre']
    },
    {
      nombre: 'Toracocentesis: cuánto sacar y cuándo parar', color: '#8a5a2b',
      definicion: 'Al sacar líquido baja la presión en la pleura. Si baja mucho, el pulmón se daña.',
      clinica: 'Opresión en el pecho, tos que no cede o dolor en el cuello o el hombro avisan que la presión bajó.',
      criterios_dx: 'Parar con el primero de estos: ya no sale líquido, aparecen síntomas o se llega a 1.5 litros.',
      tx_medico: 'Drenar despacio, por gravedad o con jeringa. Evitar el frasco de vacío. Si hay manómetro, parar antes de −20 cm H₂O.',
      dx_diferencial: 'El límite de 1.5 litros es una regla prudente. Varios estudios indican que importa más la presión que el volumen.',
      criterios_tips: 'No insistir en «dejarlo seco» si el paciente ya siente opresión.',
      seguimiento_ambulatorio: 'Radiografía solo si salió aire, hubo varios intentos, dolor, falta de aire o usa ventilador. Con ultrasonido, ver que el pulmón se deslice.',
      algoritmo: ['Drenar lento', '¿Tos u opresión?', '¿1.5 litros?', 'Parar', 'Revisar deslizamiento']
    },
    {
      nombre: 'Neumotórax después de la toracocentesis', color: '#b04a2f',
      definicion: 'La complicación más común. No todo aire en la radiografía es una herida del pulmón.',
      epidemiologia: 'Cerca de 2.5 % en el metaanálisis de 2022. Con operador experto y ultrasonido, 0.6 %.',
      factores_riesgo: ['Más de un intento', 'Operador con poca experiencia', 'Índice de masa corporal menor de 18', 'Derrame pequeño', 'Sacar más de 1.5 litros'],
      clinica: 'Dolor súbito, falta de aire o aire en la jeringa. Presión baja y cuello ingurgitado: a tensión.',
      criterios_dx: 'Ultrasonido: si hay deslizamiento, no hay neumotórax en ese punto. El punto pulmonar lo confirma. Radiografía si hay duda.',
      dx_diferencial: '<strong>Neumotórax por vacío (ex vacuo):</strong> el pulmón no puede expandirse y el aire ocupa el lugar del líquido. Suele no necesitar tubo.',
      tx_medico: 'Pequeño y sin síntomas: oxígeno si lo requiere, vigilar y repetir la imagen.',
      tx_intervencionista: 'Con síntomas o en aumento: drenaje. A tensión: descomprimir sin esperar la radiografía.',
      algoritmo: ['¿Inestable? Descomprimir', 'Ultrasonido', '¿Síntomas?', 'Vigilar o drenar']
    },
    {
      nombre: 'Hemotórax y edema por reexpansión', color: '#7a2f3d',
      definicion: 'Dos complicaciones raras y graves. Una es sangre en la pleura; la otra, líquido en el pulmón que se acaba de expandir.',
      epidemiologia: 'Sangrado: 1 % o menos. Edema con síntomas: menos de 1 %.',
      clinica: '<strong>Hemotórax:</strong> presión baja, hemoglobina en descenso o derrame que reaparece rápido. <strong>Edema:</strong> falta de aire, tos y oxígeno bajo en las primeras 24 horas.',
      criterios_dx: '<strong>Hemotórax:</strong> líquido nuevo en el ultrasonido y caída de la hemoglobina. <strong>Edema:</strong> opacidades nuevas del lado drenado, con hipoxemia.',
      laboratorio: 'Hemoglobina, grupo y pruebas cruzadas, y gasometría si baja la saturación.',
      tx_medico: 'Edema: oxígeno y apoyo ventilatorio. La sombra en la radiografía sin síntomas no se trata.',
      tx_intervencionista: 'Hemotórax: tubo grueso, reanimar y llamar a cirugía de tórax. Embolización si el sangrado sigue.',
      criterios_uci: 'Choque, saturación que no sube con oxígeno o sangrado activo por el tubo.',
      algoritmo: ['Falta de aire tras drenar', 'Ultrasonido y radiografía', '¿Líquido o pulmón?', 'Tubo o apoyo respiratorio']
    },
    {
      nombre: 'Punción lumbar: a quién y cuándo pedir tomografía', color: '#5a4b7a',
      definicion: 'La tomografía busca una masa que pueda causar herniación. La mayoría no la necesita.',
      criterios_dx: 'Tomografía antes si hay uno de estos: inmunosupresión, enfermedad previa del sistema nervioso, convulsión nueva en la última semana, papiledema, alteración del estado de alerta o déficit focal.',
      laboratorio: 'Hemocultivos antes del antibiótico. Plaquetas e INR, sin retrasar el tratamiento de una meningitis.',
      imagen: 'No puncionar si hay desviación de la línea media, masa en la fosa posterior o malformación de Chiari.',
      tx_farmacologico: 'Si se sospecha meningitis bacteriana y la punción se retrasa: dexametasona y antibiótico de inmediato, antes de la tomografía. Las dosis están en el tema de meningitis.',
      dx_diferencial: 'Con infección en la piel del sitio no se punciona ahí.',
      criterios_tips: 'No mandar al paciente a tomografía sin su primera dosis de antibiótico.',
      criterios_trasplante: 'Radiología o anestesia si hay deformidad, cirugía de columna o médula anclada: guía por imagen.',
      algoritmo: ['Hemocultivos', '¿Uno de los seis datos?', 'Sí: tratar y luego tomografía', 'No: puncionar ya', 'Tratar']
    },
    {
      nombre: 'Punción lumbar: posición, sitio y aguja', color: '#3a5f8a', figura: 'lumbar',
      definicion: 'La médula termina entre T12 y L3. Por eso se entra en L3-L4 o L4-L5.',
      criterios_dx: 'La línea entre las crestas iliacas cruza cerca de L4-L5. Al tacto se acierta el nivel en 30 a 60 %; el error común es quedar un espacio más arriba.',
      imagen: 'Ultrasonido si no se palpan los espacios o hay obesidad: marca la línea media, el espacio y la profundidad. Reduce intentos.',
      tx_medico: 'De lado, rodillas al pecho y espalda vertical. Es la única posición válida para medir la presión. Sentado sale más rápido el líquido.',
      tx_intervencionista: '<strong>Aguja atraumática</strong> (punta de lápiz): menos cefalea y el mismo éxito. El consenso prefiere 25G; para medir presión se necesita 22G o más gruesa. Entrar en la línea media, hacia el ombligo, con el mandril puesto. Máximo cuatro intentos.',
      tx_farmacologico: 'Anestesia local: opcional. No cambia las molestias posteriores, pero ayuda con el miedo.',
      criterios_tips: 'Con aguja cortante, el bisel va paralelo a la columna. No avanzar sin mandril.',
      algoritmo: ['De lado', 'Crestas iliacas o ultrasonido', 'L3-L4 o L4-L5', 'Aguja atraumática', 'Mandril puesto', 'Líquido']
    },
    {
      nombre: 'Punción lumbar: presión y muestra', color: '#2d6b6b',
      definicion: 'La presión se mide al inicio, antes de sacar líquido. Después ya no sirve.',
      criterios_dx: 'Medir con el paciente de lado, relajado, sin pujar. No se mide sentado.',
      laboratorio: 'Células con diferencial, glucosa, proteína, Gram y cultivo. Glucosa en sangre del mismo momento. Lo demás, según la sospecha. Guardar un tubo extra.',
      tx_intervencionista: 'Dejar que gotee solo: aspirar con jeringa aumenta la cefalea y puede causar sangrado. Hasta 30 mL se tolera bien. <strong>Regresar el mandril antes de sacar la aguja.</strong>',
      dx_diferencial: 'Si no sale líquido: avanzar un poco más, con el mandril puesto. Si toca hueso: regresar bajo la piel y cambiar el ángulo.',
      seguimiento_ambulatorio: 'Puede levantarse: el reposo no evitó la cefalea en el estudio europeo. Explicar a qué síntomas debe regresar.',
      criterios_tips: 'No enviar un solo tubo con 1 mL para todo.',
      algoritmo: ['De lado y relajado', 'Presión', 'Goteo libre', 'Tubos', 'Mandril', 'Retirar']
    },
    {
      nombre: 'Punción lumbar con sangre', color: '#8a3d5a',
      definicion: 'La aguja rompe una vena y mezcla sangre con el líquido. Ocurre en 10 a 16 % de los casos.',
      criterios_dx: 'Regla rápida: 1 leucocito por cada 1,000 eritrocitos. Más preciso: usar la proporción de leucocitos y eritrocitos de la biometría.',
      laboratorio: 'Centrifugar y buscar xantocromía. Con menos de 2,000 eritrocitos por mm³ y sin xantocromía se puede descartar hemorragia subaracnoidea.',
      dx_diferencial: 'Hemorragia subaracnoidea frente a punción traumática. Si la cefalea fue súbita e intensa, no culpar a la aguja sin más estudio.',
      factores_riesgo: ['INR alto', 'Plaquetas bajas', 'Obesidad', 'Poca experiencia', 'Aguja gruesa'],
      tx_medico: 'Si se sospecha meningitis, tratar: ninguna fórmula basta para descartarla. Repetir la punción en los días siguientes, en otro espacio y con aguja nueva.',
      criterios_tips: 'No restar leucocitos para justificar que no se da antibiótico.',
      algoritmo: ['¿Sale con sangre?', 'Xantocromía', 'Leucocitos esperados', '¿Sobran? Tratar', 'Repetir']
    },
    {
      nombre: 'Cefalea después de la punción lumbar', color: '#6a5a3a',
      definicion: 'El líquido se sigue fugando por el orificio. Duele al sentarse o pararse y mejora al acostarse.',
      epidemiologia: 'Hasta 35 % con aguja cortante. La atraumática baja el riesgo 60 %.',
      factores_riesgo: ['Edad joven', 'Mujer menor de 40 años', 'Cefalea previa', 'Aguja cortante o gruesa', 'Miedo al procedimiento'],
      criterios_dx: 'Cefalea que cambia con la postura, en los primeros días. Puede haber rigidez de cuello.',
      dx_diferencial: 'Fiebre: meningitis. Ya no cambia con la postura, somnolencia o focalidad: hematoma subdural o trombosis venosa. Pide imagen.',
      tx_medico: 'Más de 85 % se quita sola. Líquidos por boca, analgésico y acostarse si alivia.',
      tx_farmacologico: 'Cafeína: ayuda a algunos, con evidencia débil.',
      tx_intervencionista: 'Intensa o que no cede: parche de sangre epidural, con 20 a 30 mL. Funciona en 70 a 98 % si se hace después de 24 horas. Se puede repetir.',
      criterios_tips: 'No indicar reposo prolongado para prevenirla. No poner parche preventivo.',
      algoritmo: ['¿Cambia con la postura?', '¿Fiebre o focalidad?', 'Analgésico y cafeína', 'Parche después de 24 horas']
    },
    {
      nombre: 'Hematoma espinal y herniación', color: '#9c2f2f',
      definicion: 'Lo más grave de la punción lumbar. Son raros, pero el tiempo define si queda daño.',
      epidemiologia: 'Hematoma espinal: 0.20 % sin alteración de la coagulación y 0.23 % con ella, en 83,711 punciones danesas. Los médicos pudieron evitar a los de más riesgo, así que no prueba que sea seguro en todos.',
      clinica: '<strong>Hematoma:</strong> dolor de espalda intenso que no cede, dolor hacia las piernas, debilidad, adormecimiento o falla para orinar. <strong>Herniación:</strong> baja el estado de alerta o cambia una pupila en las horas siguientes.',
      criterios_dx: 'Resonancia de columna de urgencia ante debilidad o falla de esfínteres. Tomografía de cráneo si baja el estado de alerta.',
      laboratorio: 'Plaquetas, INR y hora de la última dosis del anticoagulante.',
      tx_medico: 'Suspender y revertir el anticoagulante. Exploración neurológica cada hora mientras llega la imagen.',
      tx_intervencionista: 'Neurocirugía de inmediato: el hematoma que comprime la médula puede requerir descompresión.',
      criterios_uci: 'Herniación: elevar la cabecera, asegurar la vía aérea y tratar la presión intracraneal.',
      criterios_tips: 'No atribuir la debilidad de piernas a la anestesia o al cansancio.',
      algoritmo: ['Dolor intenso o debilidad', 'Revertir', 'Resonancia hoy', 'Neurocirugía']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El procedimiento termina cuando alguien leyó el resultado y revisó al paciente. Esto es lo que se deja indicado.',
    parametros: [
      'Presión, frecuencia y saturación al terminar y en las horas siguientes',
      'Paracentesis: apósito, orina, creatinina y sodio al día siguiente si salieron más de 5 litros',
      'Albúmina: gramos, hora de inicio y quién la pasa',
      'Toracocentesis: dolor, tos y falta de aire en las primeras 24 horas',
      'Punción lumbar: fuerza en las piernas, sensibilidad y si logró orinar',
      'Anticoagulante: hora exacta del reinicio, escrita en las indicaciones',
      'Resultados: quién los busca hoy y a quién se los entrega si cambia el turno'
    ],
    criterios_uci_general: 'Presión baja, caída de la hemoglobina, saturación que no sube, debilidad nueva de piernas o cambio del estado de alerta después de una punción.',
    criterios_tips_general: 'No dar plasma por rutina antes de una paracentesis. No repetir intentos sin ultrasonido. No dejar la muestra en la estación de enfermería.',
    criterios_trasplante_general: 'Pedir ayuda después de dos intentos fallidos con cada operador, si el derrame está tabicado, si hay cirugía previa en el sitio o si no hay ventana segura.',
    prevencion: '<strong>Ultrasonido:</strong> menos sangrado, menos neumotórax y menos intentos. <strong>Práctica:</strong> simulación y supervisión antes de hacerlo solo; para la paracentesis se han propuesto 10 supervisadas. <strong>Aguja atraumática:</strong> menos cefalea. <strong>Lista de verificación:</strong> sitio, fármacos, tubos y consentimiento.'
  }
};

export const compCites = {
  'Antes de cualquier punción': { clinica: [9, 12], criterios_dx: [12], tx_medico: [3, 13], tx_intervencionista: [1, 2, 9, 12], criterios_tips: [1, 2, 8] },
  'Plaquetas e INR: cuándo corregir': { definicion: [6], epidemiologia: [6], criterios_dx: [6, 12, 13, 17], laboratorio: [3, 6, 12], tx_farmacologico: [4, 6], criterios_uci: [5, 6], criterios_tips: [3, 6], dx_diferencial: [6] },
  'Anticoagulantes y antiagregantes': { criterios_dx: [6, 9, 12], laboratorio: [6, 9], tx_farmacologico: [6, 9, 12], tx_medico: [5], pronostico: [18], criterios_tips: [6] },
  'Paracentesis diagnóstica: a quién': { epidemiologia: [3], criterios_dx: [3, 4, 5], laboratorio: [3, 4], tx_medico: [4, 5], tx_farmacologico: [3, 4], criterios_uci: [5], dx_diferencial: [5], criterios_tips: [3, 4] },
  'Paracentesis: sitio y técnica': { definicion: [3, 5], criterios_dx: [3], imagen: [1], tx_farmacologico: [6], tx_intervencionista: [6], dx_diferencial: [7], criterios_tips: [6] },
  'Líquido ascítico: qué pedir y cómo leerlo': { criterios_dx: [3, 4, 5], laboratorio: [3, 5], clinica: [5], dx_diferencial: [3, 6], tx_medico: [3, 4], seguimiento_ambulatorio: [3, 4], pronostico: [3], criterios_tips: [3] },
  'Paracentesis de gran volumen y albúmina': { definicion: [4, 6], criterios_dx: [3, 4], laboratorio: [3, 4], tx_farmacologico: [3, 4], tx_intervencionista: [3], criterios_uci: [4, 6], seguimiento_ambulatorio: [3, 4] },
  'Paracentesis: fuga, sangrado y perforación': { epidemiologia: [5], factores_riesgo: [3, 6], clinica: [6, 7], criterios_dx: [6, 7], laboratorio: [6], tx_medico: [3, 6], tx_intervencionista: [6, 7] },
  'Toracocentesis: a quién': { criterios_dx: [6, 9], laboratorio: [8], imagen: [8, 9], criterios_uci: [9], tx_medico: [10] },
  'Toracocentesis: sitio y técnica': { definicion: [10], criterios_dx: [9, 10], imagen: [9, 10], epidemiologia: [10], tx_farmacologico: [9], tx_intervencionista: [9], criterios_tips: [10] },
  'Líquido pleural: qué enviar': { criterios_dx: [6, 8], laboratorio: [8], complementarios: [8], pronostico: [11], dx_diferencial: [8], criterios_tips: [8] },
  'Toracocentesis: cuánto sacar y cuándo parar': { definicion: [10], clinica: [10], criterios_dx: [9], tx_medico: [9, 10], dx_diferencial: [10], seguimiento_ambulatorio: [9, 10] },
  'Neumotórax después de la toracocentesis': { definicion: [10], epidemiologia: [10, 11], factores_riesgo: [10], criterios_dx: [9], dx_diferencial: [9, 10] },
  'Hemotórax y edema por reexpansión': { epidemiologia: [6, 10], clinica: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [10] },
  'Punción lumbar: a quién y cuándo pedir tomografía': { definicion: [12, 15], criterios_dx: [15], laboratorio: [12, 15], imagen: [12], tx_farmacologico: [15], dx_diferencial: [12, 13], criterios_tips: [15], criterios_trasplante: [12] },
  'Punción lumbar: posición, sitio y aguja': { definicion: [13], criterios_dx: [13], imagen: [2], tx_medico: [12, 13], tx_intervencionista: [12, 13, 14], tx_farmacologico: [12, 13], criterios_tips: [12, 13] },
  'Punción lumbar: presión y muestra': { criterios_dx: [12, 13], laboratorio: [15], tx_intervencionista: [12, 13], dx_diferencial: [12, 13], seguimiento_ambulatorio: [12] },
  'Punción lumbar con sangre': { definicion: [13], criterios_dx: [13], laboratorio: [13], factores_riesgo: [13, 16], tx_medico: [13] },
  'Cefalea después de la punción lumbar': { definicion: [13, 14], epidemiologia: [14], factores_riesgo: [12, 14], criterios_dx: [13], dx_diferencial: [13], tx_medico: [12], tx_farmacologico: [12], tx_intervencionista: [12], criterios_tips: [12, 13] },
  'Hematoma espinal y herniación': { epidemiologia: [16], clinica: [13, 15], criterios_dx: [13], laboratorio: [12], criterios_tips: [13] }
};

export const estigmasTitulo = 'Lo que te dicen en la guardia';
export const estigmas = [
  { s: '«Tiene cirrosis y ascitis, pero no hay fiebre; la puncionamos mañana»', p: 'Infección que no da síntomas', desc: 'Paracentesis hoy, al ingreso.' },
  { s: '«El INR es de 2.1; hay que pasar plasma antes de la paracentesis»', p: 'INR alto por cirrosis', desc: 'No corregir. Puncionar con ultrasonido.' },
  { s: '«Sigue saliendo líquido, pero le aprieta el pecho»', p: 'Presión pleural muy baja', desc: 'Parar el drenaje, aunque falte líquido.' },
  { s: '«Está confuso y con fiebre; ya va a tomografía»', p: 'Meningitis sin tratar', desc: 'Hemocultivos, dexametasona y antibiótico antes de que salga.' },
  { s: '«Me duele la cabeza al pararme desde la punción»', p: 'Cefalea por fuga de líquido', desc: 'Analgésico y cafeína. Parche si es intensa.' },
  { s: '«Desde la punción no siento bien las piernas»', p: 'Hematoma espinal', desc: 'Resonancia y neurocirugía ahora.' }
];

export const escalaRefs = {
  'Plaquetas e INR antes de puncionar (calculadora disponible)': [5, 6, 12, 13, 17],
  'Albúmina después de la paracentesis (calculadora disponible)': [3, 4],
  'Cómo leer el líquido ascítico (calculadora disponible)': [3, 4, 5],
  '¿Tomografía antes de la punción lumbar? (calculadora disponible)': [12, 15],
  'Punción lumbar con sangre: leucocitos esperados (calculadora disponible)': [13]
};
export const escalaCalc = {
  'Plaquetas e INR antes de puncionar (calculadora disponible)': 'punCoag',
  'Albúmina después de la paracentesis (calculadora disponible)': 'punAlbumina',
  'Cómo leer el líquido ascítico (calculadora disponible)': 'punAscitis',
  '¿Tomografía antes de la punción lumbar? (calculadora disponible)': 'punTc',
  'Punción lumbar con sangre: leucocitos esperados (calculadora disponible)': 'punTrauma'
};
export const compGroups = [
  { title: 'Antes de puncionar', items: ['Antes de cualquier punción', 'Plaquetas e INR: cuándo corregir', 'Anticoagulantes y antiagregantes'] },
  { title: 'Paracentesis', items: ['Paracentesis diagnóstica: a quién', 'Paracentesis: sitio y técnica', 'Líquido ascítico: qué pedir y cómo leerlo', 'Paracentesis de gran volumen y albúmina', 'Paracentesis: fuga, sangrado y perforación'] },
  { title: 'Toracocentesis', items: ['Toracocentesis: a quién', 'Toracocentesis: sitio y técnica', 'Líquido pleural: qué enviar', 'Toracocentesis: cuánto sacar y cuándo parar', 'Neumotórax después de la toracocentesis', 'Hemotórax y edema por reexpansión'] },
  { title: 'Punción lumbar', items: ['Punción lumbar: a quién y cuándo pedir tomografía', 'Punción lumbar: posición, sitio y aguja', 'Punción lumbar: presión y muestra', 'Punción lumbar con sangre', 'Cefalea después de la punción lumbar', 'Hematoma espinal y herniación'] }
];

export const complicacionesIntro = 'Veinte fichas en cuatro grupos. Si solo hay tiempo para tres: plaquetas e INR, paracentesis diagnóstica y cuándo pedir tomografía.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Cuidados de la muestra',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Técnica',
  criterios_uci: 'Señales de alarma',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Antes de abrir el equipo: qué se busca, qué tubos hacen falta y qué riesgo tiene este paciente.';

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
  root: { title: '¿Dónde está el líquido?', color: '#3b6a78', target: 'definicion' },
  branches: [
    { title: 'Abdomen', sub: 'Puncionar al ingreso', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Más de 250 neutrófilos', sub: 'Antibiótico hoy', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'Más de 5 litros', sub: 'Albúmina, 8 g por litro', color: '#5a6b2f', target: 'clasificacion' }
    ] },
    { title: 'Pleura', sub: 'Siempre con ultrasonido', color: '#2f6f73', target: 'complicaciones', leaves: [
      { title: 'pH de 7.2 o menos', sub: 'Tubo', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'Opresión o 1.5 litros', sub: 'Parar', color: '#8a5a2b', target: 'complicaciones' }
    ] },
    { title: 'Columna', sub: 'Revisar plaquetas e INR', color: '#5a4b7a', target: 'clasificacion', leaves: [
      { title: 'Un dato de riesgo', sub: 'Tratar y tomografía', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'Debilidad después', sub: 'Resonancia urgente', color: '#9c2f2f', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [3, 4, 15], laboratorio: [3, 8, 12], no_invasivos: [3, 8, 9, 12, 13], imagen: [1, 9, 13, 15] };
export const clasificacionCite = [6, 12];
export const seguimientoCite = [3, 10, 13];
export const figurasDefinicion = ['riesgo'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const col = (x, y, w, h, c, titulo, sub, xs, paso = 25) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + w / 2}" y="${y + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${titulo}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${sub}</text>` : ''}
      ${xs.map((q, i) => `<text x="${x + w / 2}" y="${y + (sub ? 80 : 58) + i * paso}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
export const figuras = {
  'riesgo': {
    titulo: 'Qué exige cada punción antes de empezar',
    fuente: 'Guía británica de ascitis 2021, revisión de 2025 y consenso de punción lumbar 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="pun-r-t pun-r-d">
      <title id="pun-r-t">Qué exige cada punción antes de empezar</title>
      <desc id="pun-r-d">Abdomen: seguir con 20,000 plaquetas o más; el INR de la cirrosis no importa y no se piden pruebas de rutina. Tórax: seguir con 20,000 plaquetas o más, siempre con ultrasonido. Columna: más de 40,000 a 50,000 plaquetas, INR menor de 1.5 y sin anticoagulante.</desc>
      ${col(6, 8, 148, 206, VERDE, 'Abdomen', 'Riesgo bajo', ['Plaquetas', '20,000 o más', 'INR de cirrosis:', 'no corregir', 'Ultrasonido'], 27)}
      ${col(166, 8, 148, 206, AZUL, 'Tórax', 'Riesgo bajo', ['Plaquetas', '20,000 o más', '15 mm de líquido', 'como mínimo', 'Ultrasonido'], 27)}
      ${col(326, 8, 148, 206, ROJO, 'Columna', 'Puede paralizar', ['Plaquetas', '&gt; 40 a 50 mil', 'INR &lt; 1.5', 'Suspender', 'anticoagulante'], 27)}
      ${pie(238, 'Aspirina sola: se continúa en los tres')}
      ${pie(259, 'Coagulación intravascular: corregir antes', false)}
    </svg>`
  },
  'abdomen': {
    titulo: 'Paracentesis: dónde entrar',
    fuente: 'Guía británica de ascitis 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="pun-a-t pun-a-d">
      <title id="pun-a-t">Paracentesis: dónde entrar</title>
      <desc id="pun-a-d">Abdomen visto de frente. El punto de entrada está en el cuadrante inferior izquierdo del paciente, al menos 8 cm por fuera de la línea media y 5 cm por arriba de la sínfisis del pubis. La arteria epigástrica inferior sube entre ese punto y la línea media.</desc>
      <path d="M120 14 Q84 120 96 200 Q104 262 150 300 L330 300 Q376 262 384 200 Q396 120 360 14" fill="${AMBAR}" fill-opacity=".08" stroke="var(--ink-dim)" stroke-width="2.5"/>
      <line x1="240" y1="14" x2="240" y2="290" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="6 5"/>
      <circle cx="240" cy="120" r="6" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <path d="M210 288 Q240 300 270 288" stroke="var(--ink)" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M304 288 Q284 220 280 110" stroke="${ROJO}" stroke-width="4" fill="none"/>
      <path d="M176 288 Q196 220 200 110" stroke="${ROJO}" stroke-width="4" fill="none"/>
      <circle cx="340" cy="212" r="12" fill="${VERDE}"/>
      <line x1="240" y1="212" x2="326" y2="212" stroke="${VERDE}" stroke-width="2.5"/>
      <line x1="340" y1="226" x2="340" y2="288" stroke="${VERDE}" stroke-width="2.5"/>
      ${rot(262, 203, '8 cm', 'middle', true)}
      ${rot(396, 262, '5 cm', 'start', true)}
      <path d="M392 257 L346 257" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(396, 208, 'Entrada', 'start', true)}
      <path d="M392 204 L354 210" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(8, 150, 'Arteria')}
      ${rot(8, 168, 'epigástrica')}
      <path d="M88 158 L194 158" stroke="${ROJO}" stroke-width="1.2"/>
      ${rot(8, 230, 'Derecha', 'start')}
      ${rot(396, 100, 'Izquierda', 'start')}
      ${pie(322, 'Con ultrasonido se confirma o se cambia el punto')}
    </svg>`
  },
  'torax': {
    titulo: 'Toracocentesis: por arriba de la costilla',
    fuente: 'Revisión de complicaciones de 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="pun-x-t pun-x-d">
      <title id="pun-x-t">Toracocentesis: por arriba de la costilla</title>
      <desc id="pun-x-d">Corte del espacio entre dos costillas. La vena, la arteria y el nervio corren debajo de la costilla de arriba. La aguja entra pegada al borde superior de la costilla de abajo hasta el líquido, sin llegar al pulmón.</desc>
      <rect x="110" y="8" width="26" height="250" fill="${AMBAR}" fill-opacity=".22"/>
      <rect x="136" y="8" width="66" height="250" fill="${ROJO}" fill-opacity=".10"/>
      <rect x="202" y="8" width="140" height="250" fill="${AZUL}" fill-opacity=".20"/>
      <rect x="342" y="8" width="130" height="250" fill="${VERDE}" fill-opacity=".16"/>
      <ellipse cx="169" cy="52" rx="24" ry="34" fill="var(--ink-dim)" fill-opacity=".45" stroke="var(--ink)" stroke-width="2"/>
      <ellipse cx="169" cy="212" rx="24" ry="34" fill="var(--ink-dim)" fill-opacity=".45" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="162" cy="94" r="6" fill="${AZUL}"/><circle cx="174" cy="102" r="6" fill="${ROJO}"/><circle cx="164" cy="112" r="6" fill="${AMBAR}"/>
      <line x1="30" y1="168" x2="258" y2="168" stroke="var(--ink)" stroke-width="5"/>
      <path d="M258 163 L276 168 L258 173 Z" fill="var(--ink)"/>
      <rect x="8" y="158" width="30" height="20" rx="4" fill="var(--ink)"/>
      ${rot(6, 98, 'Vena, arteria')}
      ${rot(6, 116, 'y nervio')}
      <path d="M100 100 L154 100" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(6, 146, 'Aguja', 'start', true)}
      ${rot(6, 48, 'Costilla')}
      <path d="M66 44 L144 48" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(272, 60, 'Líquido', 'middle', true)}
      ${rot(407, 60, 'Pulmón', 'middle', true)}
      ${rot(272, 214, '15 mm', 'middle')}
      ${rot(272, 234, 'o más', 'middle')}
      ${pie(280, 'Medir antes la distancia al pulmón: no rebasarla')}
    </svg>`
  },
  'lumbar': {
    titulo: 'Punción lumbar: qué espacio usar',
    fuente: 'Revisión de punción lumbar 2022 y consenso de 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 350" role="img" aria-labelledby="pun-l-t pun-l-d">
      <title id="pun-l-t">Punción lumbar: qué espacio usar</title>
      <desc id="pun-l-d">Columna lumbar vista desde atrás, de L1 a L5. La médula suele terminar cerca de L1 a L2, con variación hasta L3. La línea entre las crestas iliacas cruza cerca de L4 a L5. Se entra en L3-L4 o en L4-L5.</desc>
      <path d="M232 6 L232 92 Q240 116 248 92 L248 6 Z" fill="${AMBAR}" fill-opacity=".85"/>
      ${['L1', 'L2', 'L3', 'L4', 'L5'].map((t, i) => `
      <rect x="196" y="${14 + i * 58}" width="88" height="38" rx="8" fill="var(--ink-dim)" fill-opacity=".22" stroke="var(--ink)" stroke-width="1.8"/>
      <text x="184" y="${39 + i * 58}" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="end">${t}</text>`).join('')}
      <path d="M60 330 Q58 236 118 236 M420 330 Q422 236 362 236" stroke="var(--ink)" stroke-width="3.5" fill="none"/>
      <line x1="112" y1="236" x2="368" y2="236" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="6 5"/>
      <circle cx="240" cy="178" r="10" fill="${VERDE}"/><circle cx="240" cy="236" r="10" fill="${VERDE}"/>
      ${rot(300, 60, 'Fin de la médula', 'start', true)}
      ${rot(300, 80, 'De T12 a L3')}
      <path d="M296 62 L250 82" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(300, 176, 'Entrar aquí', 'start', true)}
      ${rot(300, 196, 'L3-L4 o L4-L5')}
      <path d="M296 176 L254 178" stroke="${VERDE}" stroke-width="1.5"/>
      ${rot(8, 206, 'Línea de las')}
      ${rot(8, 224, 'crestas iliacas')}
      ${pie(338, 'Al tacto es común quedar un espacio más arriba')}
    </svg>`
  }
};
